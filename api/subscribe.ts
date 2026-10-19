type NodeReq = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
};

type NodeRes = {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => NodeRes;
  json: (body: unknown) => void;
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const hits = new Map<string, number[]>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function header(req: NodeReq, name: string): string {
  const raw = req.headers[name] ?? req.headers[name.toLowerCase()];
  if (Array.isArray(raw)) return raw[0] ?? "";
  return typeof raw === "string" ? raw : "";
}

function clientIp(req: NodeReq): string {
  const forwarded = header(req, "x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  const real = header(req, "x-real-ip");
  if (real) return real.trim();
  return req.socket?.remoteAddress || "unknown";
}

function allow(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

function isEmail(value: string): boolean {
  return value.length > 3 && value.length <= 254 && EMAIL_RE.test(value);
}

function readBody(req: NodeReq): { email: string; website: string } {
  const body = req.body;
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const rec = body as Record<string, unknown>;
    return {
      email: String(rec.email ?? "").trim(),
      website: String(rec.website ?? rec.company ?? ""),
    };
  }
  if (typeof body === "string") {
    try {
      const parsed = JSON.parse(body) as Record<string, unknown>;
      return {
        email: String(parsed.email ?? "").trim(),
        website: String(parsed.website ?? parsed.company ?? ""),
      };
    } catch {
      const params = new URLSearchParams(body);
      return {
        email: (params.get("email") ?? "").trim(),
        website: params.get("website") ?? params.get("company") ?? "",
      };
    }
  }
  return { email: "", website: "" };
}

async function resend(path: string, init: RequestInit = {}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    const err = new Error("RESEND_API_KEY is not set");
    (err as Error & { expose?: boolean }).expose = false;
    throw err;
  }
  const res = await fetch(`https://api.resend.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers ?? {}),
    },
  });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, json };
}

async function newsletterSegmentId(): Promise<string> {
  const fromEnv = (process.env.RESEND_SEGMENT_ID ?? "").trim();
  if (fromEnv) return fromEnv;

  const listed = await resend("/segments?limit=100");
  if (!listed.ok) throw new Error("Could not list Resend segments");
  const rows = Array.isArray(listed.json.data) ? listed.json.data : [];
  const found = rows.find(
    (row) =>
      row &&
      typeof row === "object" &&
      (row as { name?: string }).name === "Newsletter" &&
      typeof (row as { id?: string }).id === "string",
  ) as { id: string } | undefined;
  if (found) return found.id;

  const created = await resend("/segments", {
    method: "POST",
    body: JSON.stringify({ name: "Newsletter" }),
  });
  if (!created.ok || typeof created.json.id !== "string") {
    throw new Error("Could not create Newsletter segment");
  }
  return created.json.id;
}

function alreadyExists(status: number, json: Record<string, unknown>): boolean {
  if (status === 409) return true;
  const message = String(json.message ?? json.error ?? "").toLowerCase();
  return message.includes("already") || message.includes("exists");
}

async function addContactToNewsletter(email: string, segmentId: string) {
  const created = await resend("/contacts", {
    method: "POST",
    body: JSON.stringify({
      email,
      unsubscribed: false,
      segments: [{ id: segmentId }],
    }),
  });
  if (created.ok) return;

  if (!alreadyExists(created.status, created.json)) {
    throw new Error("Could not create Resend contact");
  }

  const encoded = encodeURIComponent(email);
  const updated = await resend(`/contacts/${encoded}`, {
    method: "PATCH",
    body: JSON.stringify({ unsubscribed: false }),
  });
  if (!updated.ok && updated.status !== 404) {
    throw new Error("Could not update Resend contact");
  }

  const added = await resend(`/contacts/${encoded}/segments/${encodeURIComponent(segmentId)}`, {
    method: "POST",
  });
  if (!added.ok && added.status !== 409) {
    throw new Error("Could not add contact to Newsletter");
  }
}

export default async function handler(req: NodeReq, res: NodeRes) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ ok: false });
    return;
  }

  if (!allow(clientIp(req))) {
    res.status(429).json({ ok: false });
    return;
  }

  const { email, website } = readBody(req);

  // Honeypot: pretend success so bots do not learn the field is watched.
  if (website.trim()) {
    res.status(200).json({ ok: true });
    return;
  }

  if (!isEmail(email)) {
    res.status(400).json({ ok: false });
    return;
  }

  try {
    const segmentId = await newsletterSegmentId();
    await addContactToNewsletter(email.toLowerCase(), segmentId);
    res.status(200).json({ ok: true });
  } catch {
    res.status(500).json({ ok: false });
  }
}
