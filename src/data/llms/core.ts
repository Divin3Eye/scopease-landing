// Static core of llms-full.txt (product, pricing, FAQ). Edited by hand.
export const llmsCoreHead = String.raw`
# Scopease: full reference

> Scopease is scope-locking software for freelancers and small agencies: lock the original scope, get client approval through a private link, turn extra requests into priced change orders, and invoice only approved work.

Canonical site: https://www.scopease.xyz/
App and client approval links: https://app.scopease.xyz/ (approval links look like app.scopease.xyz/a/…)
Contact: support@scopease.xyz
Operator: independent individual proprietor based in India.
`;
export const llmsCore = String.raw`
## The problem

Clients change their minds. That part is normal. The problem is doing the extra work before anyone agrees what it costs. Small requests ("one more page", "add login", "another revision", "connect Mailchimp") pile up, and at invoice time the freelancer either absorbs the cost or argues about what was agreed with no clear record.

## How Scopease works

1. Lock the scope. Write the baseline: deliverables, price, revision allowance. This is the frozen baseline. It never quietly moves.
2. The client approves the scope through a private link. Only your client's email can approve. They sign in with the email you set on the approval link. The approval is timestamped.
3. A new request becomes a change order: the ask in the client's words, the added cost, and the added timeline (for example "+$480, +3 working days").
4. The client approves or declines, optionally with a note. The freelancer is notified. The decision is timestamped.
5. Invoice from approved work: the original approved scope plus approved change orders. Declined or pending changes don't reach the invoice. Every invoice line traces back to the approval that created it.

## Definitions

- Scope creep: the gradual growth of a project's work beyond what was agreed, usually through small unpriced requests.
- Frozen baseline: the approved original scope, which changes only through approved change orders.
- Change order: a written record of a requested change to the agreed scope, with its added price and timeline impact, sent to the client for approval before the work starts.
- Client approval link: a private link where a client reviews a scope or change order and approves or declines it.
- Approved = billable: only approved scope and approved change orders reach the invoice.

## Pricing

Free, $0: 1 project. Archiving a project doesn't free the slot. Includes a locked scope and private client approval link, priced change orders, and invoice from approved work.
Pro, $12 USD per month: unlimited projects, unlimited change orders, full timestamped approval history, invoices from every approved change.
Prices are shown in USD at checkout. No GST or additional taxes are added. Pay with Indian cards + UPI, or international cards (US, UK, Canada and more). Pro is billed monthly through Razorpay; cancellation takes effect at the end of the current billing period. See https://www.scopease.xyz/refunds/ and https://www.scopease.xyz/terms/.

## Payments

Scopease does not collect payments from clients. It locks scope, records every approved change, and builds the invoice from approved work. You collect payment your usual way. Razorpay is only used for the freelancer's own Pro subscription.

## What Scopease is not

Scopease doesn't manage the work: no tasks, sprints, Gantt charts, chat, time tracking, CRM, or backlog. It protects what the work means commercially: scope, changes, approvals, invoice. It doesn't provide legal, accounting, or professional advice; approvals recorded in Scopease are records of a client's decisions, not legal opinions.

## Who it's for

Solo freelancers (developers, designers, writers, marketers, consultants) and small agencies who want lightweight scope management without forcing clients into a full project management system.

## FAQ

Q: What is freelance scope creep software?
A: Freelance scope creep software helps you document the original project scope, collect client approval, price extra requests, and keep invoices tied to approved work. Scopease is built around that simple workflow.

Q: How does Scopease prevent scope creep?
A: Scopease creates a clear baseline before work starts. When a client asks for something new, you can send a change order with the added price and timeline impact before doing the extra work.

Q: What is a client approval link?
A: A client approval link is a private link where your client can review the scope or change request and approve it. It keeps decisions out of scattered WhatsApp and email threads.

Q: Can clients approve or decline change requests?
A: Yes. Scopease lets clients approve or decline extra work with a note, so re-quotes stay professional and both sides understand what changed.

Q: Does Scopease collect payments from my clients?
A: No. Scopease locks scope, records every approved change, and builds the invoice from approved work. You collect payment your usual way. Razorpay is only used for your own Pro subscription.

Q: Who should use Scopease?
A: Scopease is for solo freelancers and small agencies who want lightweight scope management software without forcing clients into a full project management system.

Q: What do I get on the Free plan?
A: One project, with a locked scope, a private client approval link, priced change orders, and an invoice from approved work. Archiving a project doesn't free the slot, so a second project needs Pro.

Q: How much is Pro, and is tax added?
A: Pro is $12 USD a month for unlimited projects. Prices are shown in USD at checkout. No GST or additional taxes are added. International cards are accepted.

Q: What happens if I cancel Pro?
A: Cancel anytime by emailing support@scopease.xyz from your account email. You keep Pro until the end of the paid month, with no fee. All your projects stay fully usable. You just can't start a new one beyond Free's one-project limit.

Q: Is $12 a launch price?
A: It's our current price. If it ever changes, existing subscribers hear by email first and can cancel before it applies.
`;
