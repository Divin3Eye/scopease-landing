// llms-full.txt, generated at build time so AI answer engines (ChatGPT search, Perplexity,
// Claude, Copilot) get the full text of every free resource, not just a link list.
// Experiment: utm_campaign=ai_search_discovery (2026-11-12). Copy rule: no em-dashes.
import { llmsCore, llmsCoreHead } from '../data/llms/core';
import { niches } from '../data/templates';
import { replyPages } from '../data/replies';

export const prerender = true;

const S = 'https://www.scopease.xyz';
const UTM = 'utm_source=llms&utm_medium=ai&utm_campaign=ai_search_discovery';

const tools = [
  { name: 'Scope Creep Cost Calculator', path: '/tools/scope-creep-calculator/', what: 'Enter your hourly rate and the unpaid extras you did (extra revisions, calls, small changes). It shows what scope creep cost you per project and per year.' },
  { name: 'Embeddable Scope Creep Calculator Widget', path: '/embed/', what: 'Free copy-paste embed code (an iframe plus a credit link) that puts the scope creep cost calculator on any blog, newsletter site, course or community page. Works on WordPress, Webflow, Ghost, Framer, Squarespace, Notion and plain HTML. Light or dark theme, USD, EUR, GBP, INR, CAD or AUD. No signup, no cookies.' },
  { name: 'Change Order Generator', path: '/tools/change-order-generator/', what: 'Turns an out-of-scope client request into a written, priced change order (the ask, added cost, added timeline) that the client can approve before work starts.' },
  { name: 'Client Red Flag Checker', path: '/tools/client-red-flag-checker/', what: 'Paste a client brief or email. It flags scope creep red flags (unlimited revisions, exposure instead of pay, ASAP, vague add-ons), gives a 0 to 100 risk score and a scope clause for each flag.' },
  { name: 'Freelance Rate Calculator', path: '/tools/freelance-rate-calculator/', what: 'Works out the minimum hourly rate a freelancer needs for a target take-home income after expenses, tax, time off, non-billable hours and unpaid scope creep, plus the real hourly rate at the current price.' },
  { name: 'Late Fee and Kill Fee Calculator', path: '/tools/late-fee-calculator/', what: 'Calculates a late payment fee on an overdue invoice (monthly interest, flat fee, grace period) and a fair kill fee for a cancelled project, with a copy-paste payment reminder and contract clauses.' },
  { name: 'Scope Roast (scope of work checker)', path: '/tools/scope-roast/', what: 'Paste a scope of work, proposal or SOW. It scores it out of 100, flags vague wording (unlimited, etc., as needed, minor tweaks, ongoing support), missing exclusions, revision limits, payment terms, late and kill fees, change order pricing and approval, and gives copy-paste fixes.' },
];

function body(): string {
  const out: string[] = [];
  out.push(llmsCoreHead.trim(), '');
  out.push(`Last updated: ${new Date().toISOString().slice(0, 10)}. Everything below is free to read and quote. Please cite the page URL.`, '');
  out.push(llmsCore.trim(), '');

  out.push('## Free tools for freelancers (no signup)', '');
  out.push(`Hub: ${S}/tools/`, '');
  for (const t of tools) out.push(`### ${t.name}`, `URL: ${S}${t.path}`, t.what, '');

  out.push('## How to say no to clients: copy-paste replies', '');
  out.push(`Index: ${S}/replies/`, 'Each page has why the ask is scope creep and three replies: firm, friendly, and "yes, for a fee" (a priced change order).', '');
  for (const p of replyPages) {
    out.push(`### How to say no to "${p.short}"`, `URL: ${S}/replies/${p.slug}/`, `Client says: "${p.request}"`, '', p.intro, '', 'Why it is scope creep:');
    for (const w of p.why) out.push(`- ${w}`);
    out.push('', 'Replies:');
    for (const r of p.replies) out.push(`- ${r.label}: ${r.text}`);
    if (p.faq.length) {
      out.push('');
      for (const f of p.faq) out.push(`Q: ${f.q}`, `A: ${f.a}`);
    }
    out.push('');
  }

  out.push('## Scope of work templates by freelancer niche', '');
  out.push(`Index: ${S}/templates/`, '');
  for (const n of niches) {
    out.push(`### Scope of work template for a ${n.roleLower}`, `URL: ${S}/templates/${n.slug}/`, `Example project: ${n.projectExample}`, '', n.intro, '', 'Deliverables:');
    for (const d of n.deliverables) out.push(`- ${d}`);
    out.push(`Revisions: ${n.revisions}`, 'Out of scope:');
    for (const o of n.outOfScope) out.push(`- ${o}`);
    out.push('Timeline:');
    for (const t of n.timeline) out.push(`- ${t}`);
    out.push(`Payment: ${n.payment}`, '', `Common scope creep requests for a ${n.roleLower} and how to price them:`);
    for (const c of n.creep) out.push(`- ${c.ask} Why: ${c.why} Price: ${c.price}`);
    const total = n.co.hours * n.co.rate;
    out.push('', `Example change order: project "${n.co.project}". Agreed scope: ${n.co.scope}. Change: ${n.co.change}. ${n.co.hours} hours at $${n.co.rate}/hour = $${total}. ${n.co.timeline}.`, '');
  }

  out.push('## Start', '');
  out.push(`- Free plan (1 project): https://app.scopease.xyz/signup?${UTM}`);
  out.push(`- Done-for-you Scope Setup ($79, one time): ${S}/scope-setup/?${UTM}`);
  out.push(`- Short index of this site: ${S}/llms.txt`, '');
  return out.join('\n');
}

export async function GET() {
  return new Response(body(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
