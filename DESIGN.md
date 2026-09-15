# SCOPEASE — Design System (DESIGN.md)
Distilled from the shipped v2 landing page (`scopease-landing-v2/`). Use this file to
reproduce the Scopease look in other projects. Values are the real implementation
tokens, not aspirations.

## 1. Brand idea
**A living project file.** Every screen is built from tactile project documents —
scope sheets, request slips, change orders, approval seals, archive drawers, invoice
receipts — connected by routes. If the logo were removed, the blue boundary +
orange request + green approval + graphite archive sequence must still identify it.

## 2. Color tokens
```css
--paper: #F4F0E8;          /* warm ivory page */
--paper-clean: #FBF8F2;    /* document surfaces */
--paper-soft: #EEE8DE;     /* soft section fields */
--ink: #17221D;            /* green-tinted near-black text */
--ink-2: #4D5650;          /* secondary copy */
--ink-3: #81877F;          /* metadata, placeholders */
--blue: #315CFF;           /* LOCKED scope / primary actions ONLY */
--blue-soft: #E4E9FF;
--blue-dark: #2447C9;      /* primary hover */
--orange: #FF7A32;         /* NEW requests / attention ONLY */
--orange-soft: #FFE7D7;
--orange-dark: #C85A1D;
--green: #5F8F62;          /* APPROVAL / confirmed ONLY */
--green-soft: #E5EFE5;
--green-dark: #406B43;
--plum: #5B466A;           /* TIME / delivery impact ONLY */
--plum-soft: #ECE6F0;
--archive: #101613;        /* history / serious record ONLY */
--archive-2: #19201C;
--line: rgba(23,34,29,.09);
--line-strong: rgba(23,34,29,.16);
--white: #FFFEFB;
```
**Semantics are law.** Never decorate with blue/orange/green/plum/graphite outside
their meaning. Status = color + icon + text, never color alone.

## 3. Typography
- Primary: **Geist Sans**, fallback Inter, system sans. No serif. No italic headlines.
- Utility: **Geist Mono** — IDs, timestamps, money/time tokens, micro-labels, invoice IDs. Never body copy.
- Weights: 400 / 500 / 600 only. Premium ≠ heavy.
- Hero: `clamp(3.25rem,7vw,6.25rem) / .93 / -.055em / 600`
- H2: `clamp(2.5rem,5vw,4.75rem) / .98 / -.045em / 600`
- H3: `clamp(1.9rem,3vw,3.1rem) / 1.02 / -.035em / 600`
- Body large: `clamp(1.05rem,1.5vw,1.3rem) / 1.55`. Body 16–18px. UI 13–15px. Mono 11–13px.
- Chapter eyebrows: mono 11px, `.2em` tracking, pill (paper surface, hairline border,
  8px blue dot with soft halo). Dark variant: translucent white surface.

## 4. Geometry & depth
- Radii: control 12 · small 16 · card 20 · doc 24 · panel 28 · hero 32 · stage 36 · pill 999. No major surface under 16px.
- Shadows (never colored glows):
  - paper: `0 1px 2px rgba(23,34,29,.04), 0 12px 26px rgba(23,34,29,.06)`
  - document: `0 4px 10px rgba(23,34,29,.05), 0 26px 64px rgba(23,34,29,.11)`
  - hero object: `0 8px 22px rgba(23,34,29,.07), 0 36px 90px rgba(23,34,29,.14)`
- Photo art: `drop-shadow()` (follows transparency), never `box-shadow` on transparent PNGs.
- Borders: 1px `var(--line)` / `var(--line-strong)`. Never solid black.
- Paper grain: inline SVG feTurbulence tile at 2–4% opacity, `multiply`, never animated.
- Blueprint grid: `linear-gradient(rgba(49,92,255,.08) 1px,transparent 1px)` pair, 32px, masked radially. Contour rings: thin orange SVG ellipses at ~20%.

## 5. Buttons (3 families only)
- **Primary:** blue fill, white text, 50px height, 13px radius, 600. Hover: darken + translateY(-1px); arrow slides 3px. Active: scale .985.
- **Secondary:** clean paper + strong border. Hover: border deepens.
- **Tertiary:** text link with arrow (moves 3px on hover).
- Focus always visible: 2px blue outline, 3px offset.

## 6. Navigation
Transparent 72px bar over hero; after ~48px scroll, contained floating bar
(max 1160px, 60px, 20px radius, `rgba(251,248,242,.82)` + 18px blur/saturate,
hairline-strong border, soft deep shadow). Links truly centered, pill hovers,
active link gets blue wash. CTA carries a blue glow shadow.

## 7. Signature components
- **Scope document:** ivory sheet, 24–28px radius, cobalt boundary rule (SVG rect,
  2–2.5px, round caps — size SVG with explicit width/height, never `inset` on
  replaced elements), stacked offset sheets behind for 2.5D depth.
- **Request slip:** orange tactile slip (gradient + inset edge light + folded corner),
  18px radius, dark caption chip attached. Draggable where interactive.
- **Change order:** ivory face + blue backing layer (offset ::before) + orange side tab;
  header mono ID + status right; 24px title; **cost tile** (blue-soft, 26px number)
  + **time tile** (plum-soft) side by side; primary send button footer.
- **Status chips:** 28px pills, tinted bg + dark text + dot (locked blue / approved
  green / pending orange / draft gray / declined muted red).
- **Approval seal:** geometric green seal art; reveals scale .96→1 + timestamp.
- **Archive event:** date mono + title + state chip + tabular amount on a 2px rail
  with glowing nodes; index numbers (`01 —`) prefix dates; hover cross-highlights
  linked invoice rows via shared `data-change-id`.
- **Invoice:** warm receipt, 26px radius, 68px rows (description / status / 110px
  amount), tabular numerals, total steps up per landing (never counts from zero).
- **Folders:** gradient tab + body + peeking sheet; colored top tab per category;
  content swaps with a short rise.
- **Tape:** seamless CSS loop (`translateX(-50%)` over duplicated halves, ~36s),
  edge fade masks, dark gate block with blue baseline; center item scales up with a
  "→ CHANGE TOKEN" flag. Pauses on hover; static wrapped row under reduced motion.
- **Deck carousel:** 470px active sheets, adjacent .92 scale / dimmed, scroll-snap +
  drag + keys + gentle auto-drift (pauses on interact, resumes after 4s idle).

## 8. Motion vocabulary
Verbs only: **route · align · stamp · file · stack · unfold · seal · index ·
reconcile · expand.** Transform + opacity only, GSAP ScrollTrigger scrub 0.6–0.8,
pins 180–260% max, never scroll-jack. Copy reveals: opacity .75→1, y 6→0, once.
Atmosphere <10%. HTML always holds final states (no-JS = complete page).

## 9. Page rhythm
Alternate: immersive hero → focused product → quiet statement → immersive scene →
tactile builder → quiet approval → dark archive → financial payoff → interactive
dossiers → quiet pricing → cinematic close. Centered stages max twice in a row.

## 10. Asset system
Reusable objects live in `/images` as transparent PNGs (WebP when pipeline allows):
scope-stack, request-slip, change-order, approval-seal, folder-set,
project-ledger, archive-drawer. Readable text stays HTML on solid cards over art;
baked lines act as texture. Swap rule: same framing/lighting/palette or reject.
CSS hook classes (`.asset-sheet`, `.asset-curl`, `.tape-strip`, `.perf`,
`.seal-ring`) carry `ASSET-HOOK` comments marking drop-in points.

## 11. Responsive & access
Breakpoints <640 / 640–899 / 900–1199 / 1200+. Mobile: story keeps logic, drops
pins; carousels become snap-scroll; approval 16px margins; min 44px targets;
no hover-only information. Reduced motion: all scrub/travel/drift off, finals shown.
