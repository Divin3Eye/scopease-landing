// Programmatic SEO: "how to say no to [client request]" copy-paste replies.
// Copy rule: peer freelancer voice, no em-dashes, no invented stats or testimonials.

export interface Reply { label: string; tone: 'firm' | 'friendly' | 'paid'; text: string }
export interface ReplyPage {
  slug: string;
  request: string; // what the client says, quoted
  short: string; // short name for links and titles
  intro: string;
  why: string[];
  replies: Reply[];
  faq: { q: string; a: string }[];
}

export const replyPages: ReplyPage[] = [
  {
    slug: 'one-more-small-change',
    request: 'Can you just make one more small change?',
    short: 'one more small change',
    intro: 'The most dangerous word in freelancing is "just". One small change is fine. The problem is it is never one, and it always shows up after the work was approved.',
    why: [
      'Small changes stack. Five "quick" tweaks after sign off is a full extra revision round you never priced.',
      'Every change after approval means re-checking, re-exporting and re-sending. The tweak is 10 minutes, the context switch is not.',
      'If you say yes for free once, the next one is expected to be free too.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], happy to look at it. Quick heads up though: we wrapped the included revision rounds on [date], so anything from here is a change. Send me the full list of what you want adjusted in one message and I'll tell you what it costs and when it can be done." },
      { label: 'Friendly', tone: 'friendly', text: "Hey [Name]! Totally get it, there's always one more thing once you see it live. I want to keep this tidy for both of us, so let's batch it: send me everything you'd like changed and I'll come back with one small quote. If it's genuinely a 5 minute fix I'll just tell you that too." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], sure thing. This one is outside the approved scope, so here's a quick change order: [describe change], [X] hours at [rate], so [price] total. It adds [Y] days to delivery. Reply 'approved' and I'll start on it today." },
    ],
    faq: [
      { q: 'How do I tell a client no more changes without sounding rude?', a: 'Point to the revision rounds you agreed on, say they are used up, and offer a priced option for anything else. You are not saying no to the client, you are saying no to doing it for free.' },
      { q: 'Should I ever do a small change for free?', a: 'Sometimes, on purpose. If you choose to, say it out loud: "This one is on me, anything after this goes on a change order." That way the freebie is a gift, not a precedent.' },
    ],
  },
  {
    slug: 'add-a-quick-feature',
    request: 'Can you add a quick feature while you are in there?',
    short: 'add a quick feature',
    intro: '"While you are in there" assumes the feature is a door you leave open on the way out. It is usually new code, new testing and new stuff that can break.',
    why: [
      'A feature that sounds quick to the client often touches data, edge cases and design you never quoted for.',
      'You own the bugs afterwards. Unquoted features become unpaid support.',
      'It pushes the original deadline, and the client will remember the late date, not the free feature.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], good idea. It's not part of the current build, so I'd rather not squeeze it in and risk the launch date. Let's ship what we agreed first, then I'll scope this as a separate piece with its own price and timeline." },
      { label: 'Friendly', tone: 'friendly', text: "Love that you're already thinking about what's next! Let me finish the agreed version properly first. I'll write up [feature] as a small add-on so you can see exactly what it involves before deciding." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], can do. Here's the change order for [feature]: roughly [X] hours including testing, [price] total, and it moves delivery from [old date] to [new date]. Approve it and I'll fold it into this sprint." },
    ],
    faq: [
      { q: 'How do I price a feature a client calls quick?', a: 'Estimate the build, then add testing, edge cases and a buffer for things it breaks. Quote the total, not just the coding time. If you cannot estimate it yet, charge for a short discovery first.' },
      { q: 'What if the client says it is only 10 minutes of work?', a: 'Then it is a cheap change order. Agree on the number, write it down, get the approval. Clients rarely argue with a small, clear price.' },
    ],
  },
  {
    slug: 'unlimited-revisions',
    request: 'We want unlimited revisions until we are happy.',
    short: 'unlimited revisions',
    intro: 'Unlimited revisions means unlimited project. You are not selling a deliverable any more, you are selling your calendar with no end date.',
    why: [
      'There is no finish line, so there is no final invoice.',
      'Without a limit, feedback stops being considered. Clients send every passing thought because it costs them nothing.',
      'Your effective hourly rate drops with every round, and nobody tells you when it hits zero.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], I don't offer unlimited revisions. My price includes [2] rounds, and in practice that's where projects land when feedback is consolidated. Extra rounds are [price] each, so you're never stuck, you just know the cost up front." },
      { label: 'Friendly', tone: 'friendly', text: "Totally fair to want to be happy with it, I want that too! What works best is [2] solid rounds where you send all the feedback in one go. That keeps it focused and fast. If we need more, extra rounds are available at a fixed price." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], if open-ended revisions matter to you, I can do it as a retainer instead of a fixed price: [price] per month covers up to [X] hours of changes, billed monthly, cancel any time. That way you get the flexibility and I get paid for the time." },
    ],
    faq: [
      { q: 'How many revisions should a freelancer include?', a: 'Most freelancers include 2 or 3 rounds and define a round as one consolidated list of feedback. Pick a number you can deliver at your price and write it into the scope.' },
      { q: 'What do I say if the client insists on unlimited revisions?', a: 'Offer a time based option: hourly or a monthly retainer. Unlimited changes are fine when every hour is paid. What does not work is unlimited changes inside a fixed price.' },
    ],
  },
  {
    slug: 'quick-call',
    request: 'Can you jump on a quick call?',
    short: 'jump on a quick call',
    intro: 'A quick call is never quick. 15 minutes on the calendar is 45 minutes of your day once you count prep, the call running over and getting back into focus.',
    why: [
      'Unscheduled calls break deep work, which is the thing the client actually pays you for.',
      'Calls produce verbal decisions nobody writes down, which is how scope quietly grows.',
      'If calls are free and unlimited, they turn into free consulting.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], I keep calls to our weekly check-in so I can stay heads down on the build. Can you send the questions here? I'll reply by [time]. If it really needs a call, here's my calendar for [day]: [link]." },
      { label: 'Friendly', tone: 'friendly', text: "Happy to help! I'm in the middle of [task] right now. Could you drop the main points in a message or a quick Loom? I usually answer faster in writing, and that way we both have it written down." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], sure. Calls outside our included check-ins are billed at [rate] per 30 minutes. Grab any slot here: [link]. I'll send a short written summary afterwards so nothing gets lost." },
    ],
    faq: [
      { q: 'How do I stop clients calling me all the time?', a: 'Put the number of calls in the scope (for example one 30 minute check-in a week), offer async alternatives like messages or Loom, and price extra calls. Then actually stick to it.' },
      { q: 'Should freelancers charge for calls?', a: 'Kickoff and agreed check-ins are usually part of the price. Extra ad hoc calls, strategy sessions or calls that become consulting are work, and it is normal to bill for them.' },
    ],
  },
  {
    slug: 'rush-it-by-tomorrow',
    request: 'Can you rush this and have it done by tomorrow?',
    short: 'rush it by tomorrow',
    intro: 'Their lack of planning is not your emergency, unless they pay for it to be. Rush work bumps other clients and eats your evenings.',
    why: [
      'Rushing means pushing other paid work or working nights. Both have a cost.',
      'Quality drops when you rush, and you are the one whose name is on it.',
      'If tight deadlines are free, every deadline becomes tight.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], tomorrow isn't doable without cutting corners, and I don't want to hand you something half-done. The earliest I can deliver this properly is [date]." },
      { label: 'Friendly', tone: 'friendly', text: "I hear you, deadlines move! Here's what I can do by tomorrow: [smaller piece]. The rest lands on [date]. Would that cover what you need for [their event]?" },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], I can make tomorrow work as a rush job. Rush delivery is [50]% on top, so [price] total, and I'll need final files and feedback from you by [time] today. Confirm and I'll clear my afternoon." },
    ],
    faq: [
      { q: 'How much should a freelancer charge for rush work?', a: 'Many freelancers add 25 to 100 percent depending on how much they need to move. Pick a rush fee you are happy to work late for and put it in your terms before anyone asks.' },
      { q: 'How do I say no to an urgent deadline?', a: 'Give the earliest real date, explain it protects quality, and offer either a smaller piece by their date or a paid rush option.' },
    ],
  },
  {
    slug: 'redesign-the-logo-too',
    request: 'While you are at it, can you redesign the logo too?',
    short: 'redesign the logo too',
    intro: 'A logo is not a side task. It is a whole branding project hiding inside a website or social media job.',
    why: [
      'Logo work needs its own research, concepts and revision rounds.',
      'A new logo can ripple into everything you already designed: colours, layouts, assets.',
      'It is a separate deliverable with real value. Throwing it in free tells the client your work is cheap.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], a logo redesign is a separate project from the [current project], so it's not included. I'd suggest we finish this with the current logo and look at branding as its own piece afterwards." },
      { label: 'Friendly', tone: 'friendly', text: "Oh, fun! A logo deserves proper attention though, not a quick pass squeezed in at the end. Want me to send a separate quote for a logo refresh? We can keep the current project moving in the meantime." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], happy to. Logo refresh as a change order: [3] concepts, [2] revision rounds, final files in all formats, [price] total, adds [X] days. If it changes colours on the pages already done, updating them is included in that price." },
    ],
    faq: [
      { q: 'Should a logo be included in a website design project?', a: 'Only if it was quoted. Logo design is usually its own project with its own concepts and revisions. If the client wants one mid project, quote it separately.' },
      { q: 'How do I say no to extra design work?', a: 'Name it as a separate deliverable, say it is outside the current scope, and offer a quote. Most clients understand once it is framed as a project, not a favour.' },
    ],
  },
  {
    slug: 'extra-page-on-the-website',
    request: 'Can you add one more page to the website?',
    short: 'extra page on the website',
    intro: '"Just one more page" is how a 5 page site becomes 9. Each page is design, build, mobile layout, content wrangling and testing.',
    why: [
      'A page is not a copy-paste. It needs a layout, responsive checks and usually new components.',
      'More pages means more content the client has not written yet, which means delays you will be blamed for.',
      'Your quote was based on a page count. Changing it changes the price.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], the site was scoped at [5] pages, so a new page is outside the current price. I can add it after launch, or as a change order now. Let me know which you prefer." },
      { label: 'Friendly', tone: 'friendly', text: "Good thinking, a [page name] page makes sense. To keep launch on track I'd add it right after we go live. Send me what you'd want on it and I'll put together a quick price." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], sure. Extra page change order: design and build for [page name], desktop and mobile, [price], adds [X] days. You provide final copy and images by [date]. Approve and I'll slot it in." },
    ],
    faq: [
      { q: 'How much should I charge for an extra website page?', a: 'Use your per page price from the original quote, or estimate the hours for design, build and testing. A reused template page can cost less than a page that needs a new layout.' },
      { q: 'How do I stop clients adding pages mid project?', a: 'List the exact pages in the scope, say anything else is extra, and send a change order the moment a new page comes up.' },
    ],
  },
  {
    slug: 'can-you-also-do-the-copywriting',
    request: 'Can you also write the copy for it?',
    short: 'also do the copywriting',
    intro: 'Designers and devs hear this all the time. Writing is a whole separate skill and job, and "just write something" turns into ten rounds of wordsmithing.',
    why: [
      'Copy needs research, interviews and its own revisions. It is not filler text.',
      'Once you write it, every word becomes your fault. Expect edits on the copy and the design.',
      'It delays everything, because the design depends on the words.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], copywriting isn't part of my scope here. The plan was that you provide final copy by [date]. If that's a problem, I can recommend a copywriter I trust." },
      { label: 'Friendly', tone: 'friendly', text: "Totally understand, writing about your own business is hard! I'm not the best person for final copy, but I can give you a simple outline for each section so you know what to write. Want that?" },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], I can take it on. Copywriting change order: copy for [X] pages, one short questionnaire from you, [2] rounds of edits, [price] total, adds [Y] days. Approve and I'll send the questionnaire today." },
    ],
    faq: [
      { q: 'Should a web designer write the website copy?', a: 'Only if it is in the scope and priced. Many designers make the client responsible for final copy by a set date, and offer copywriting as a paid add-on.' },
      { q: 'What if the client never sends the copy?', a: 'Put a copy deadline in the scope and say late content moves the timeline. You can also offer to write it for a fee, which often makes the copy appear quickly.' },
    ],
  },
  {
    slug: 'friends-and-family-discount',
    request: 'Can I get a friends and family discount?',
    short: 'friends and family discount',
    intro: 'Working for people you know is where boundaries go to die. A discount is fine if you choose it. It is not fine if it gets pulled out of you.',
    why: [
      'Discounted work tends to get the same expectations as full price, plus extra favours.',
      'It is harder to push back on scope with friends, so creep is worse, not better.',
      'Your rent does not get a friends and family discount.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hey [Name], I really appreciate you thinking of me! I keep the same rate for everyone so it stays fair to my other clients. Here's what the project would cost: [price]. Happy to adjust the scope if that's over budget." },
      { label: 'Friendly', tone: 'friendly', text: "I'd love to help! I can't do a discount on my rate, but we can make it smaller: if we drop [item] and do [smaller version], it comes to [lower price]. Would that work?" },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hey [Name], sure, I can do [10]% off for you. That's [price], same scope as written here: [link]. Anything outside that list is billed at my normal rate, so we stay friends at the end of it." },
    ],
    faq: [
      { q: 'How do I say no to a friend asking for a discount?', a: 'Thank them, explain you keep one rate for everyone, and offer a smaller scope that fits their budget. You lower the work, not your price.' },
      { q: 'Should I work for friends and family at all?', a: 'You can, as long as there is a written scope and a price just like any client. It protects the friendship as much as the project.' },
    ],
  },
  {
    slug: 'pay-after-launch',
    request: 'We will pay you once the site launches.',
    short: 'pay after launch',
    intro: 'Payment after launch puts your money on a date you do not control. Launches slip. Sometimes they never happen.',
    why: [
      'Launch depends on the client: content, approvals, their tech team. You could finish and wait months.',
      'You carry all the risk while they get all the work.',
      'Once the work is delivered, your leverage to get paid is gone.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], I don't tie payment to launch, since launch depends on things outside my control. My terms are [50]% to start and [50]% on delivery of the final files. Happy to start as soon as the deposit is in." },
      { label: 'Friendly', tone: 'friendly', text: "Totally understand wanting to see it live first! To keep it fair both ways, let's split it: [40]% to start, [40]% when I hand over the build, [20]% at launch or [30] days after handover, whichever comes first." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], if you'd prefer to pay later, I can do it with deferred terms: the total goes up by [10]% to cover the wait, and the balance is due at launch or by [date], whichever comes first. Deposit of [price] still applies." },
    ],
    faq: [
      { q: 'Should freelancers accept payment after launch?', a: 'It is risky because launch is out of your control. Use deposits and milestone payments, and if any part is tied to launch, add a backstop date.' },
      { q: 'What payment terms protect freelancers?', a: 'A deposit before work starts (often 30 to 50 percent), milestone payments, and the final payment due on delivery, not on a client event.' },
    ],
  },
  {
    slug: 'free-trial-work',
    request: 'Can you do a small test project for free first?',
    short: 'free trial work (spec work)',
    intro: 'Spec work is unpaid work dressed up as an opportunity. Your portfolio is the test. Real clients pay for trials.',
    why: [
      'A free test is still real work they can use, and sometimes they do.',
      'Clients who start by asking for free work rarely become great payers later.',
      'Your past work already shows what you can do.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], thanks for considering me. I don't do unpaid test work, but you can see similar projects here: [portfolio link]. I'm happy to answer any questions about how I'd approach yours." },
      { label: 'Friendly', tone: 'friendly', text: "Totally get wanting to make sure it's a good fit! Instead of a free test, how about a quick 20 minute call where I walk you through how I'd tackle [project]? You'll get a feel for how I work without either of us wasting a week." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], I can do a paid trial: a small piece like [deliverable], [price], delivered by [date]. If we go ahead with the full project, I'll take that amount off the total." },
    ],
    faq: [
      { q: 'How do I politely decline spec work?', a: 'Thank them, say you do not do unpaid tests, and point to relevant portfolio work. Offer a short call or a small paid trial instead.' },
      { q: 'Is a paid trial project a good idea?', a: 'Yes, for both sides. It is small, priced and time boxed. Crediting it against the full project makes it an easy yes for good clients.' },
    ],
  },
  {
    slug: 'change-direction-after-approval',
    request: 'We have rethought it. Can we change the whole direction?',
    short: 'change the whole direction after approval',
    intro: 'A new direction after approval is not a revision. It is a new project that happens to share an invoice with the old one.',
    why: [
      'The approved work is done. Starting again means doing the project twice.',
      'Revisions refine an approved direction. They do not replace it.',
      'Without a clear line, you end up eating the cost of their indecision.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], thanks for flagging this early. The direction was approved on [date], so a new one is a new phase, not a revision. I'll invoice the work done so far and send a quote for the new direction." },
      { label: 'Friendly', tone: 'friendly', text: "Glad you're thinking it through, better now than after launch! Since we're starting fresh, let's treat it as a new round: a quick call to nail the new brief, then I'll send a price and timeline before I touch anything." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], can do. Change order for the new direction: new concepts based on [new brief], [2] revision rounds, [price], new delivery date [date]. The work completed under the original direction is billed as agreed." },
    ],
    faq: [
      { q: 'What do I do when a client changes direction after approving?', a: 'Remind them of the approval date, bill the completed work, and quote the new direction as a new phase with its own price and timeline.' },
      { q: 'How do I prevent clients changing their mind halfway through?', a: 'Get written approval at each stage, and say in the scope that changes to an approved direction are billed as new work.' },
    ],
  },
  {
    slug: 'add-another-platform',
    request: 'Can we have it on iOS too, not just Android?',
    short: 'add another platform (iOS too)',
    intro: 'Another platform is not a checkbox. It is a second build, a second set of tests and a second round of store reviews.',
    why: [
      'Each platform has its own quirks, devices and approval rules.',
      'Even with cross platform tools, testing, builds and releases roughly double.',
      'Long term it also means two things to maintain and support.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], the project is scoped for [Android] only. [iOS] would be a separate phase with its own estimate. I'd recommend we launch on [Android] first and add [iOS] once it's working well." },
      { label: 'Friendly', tone: 'friendly', text: "Makes sense to want both! Launching one first is usually smarter though: you learn what users actually do, and the second platform gets the fixes for free. Want me to scope [iOS] as phase 2?" },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], sure. Change order for [iOS]: build, device testing, App Store setup and submission, [price], adds [X] weeks. Ongoing support for both platforms would be [price] per month after launch." },
    ],
    faq: [
      { q: 'How do I price adding a second platform?', a: 'Estimate the build, testing on real devices, store setup and review, plus the extra maintenance. Even with shared code it is rarely a small add-on.' },
      { q: 'Should I launch on one platform first?', a: 'Often yes. It gets the product in front of users sooner and keeps the budget under control. Put the second platform in a priced phase 2.' },
    ],
  },
  {
    slug: 'weekend-support',
    request: 'Can you be available over the weekend in case something breaks?',
    short: 'weekend support',
    intro: 'Being "available" is work even if nothing breaks. You cannot plan your weekend while on call.',
    why: [
      'On call time is time you cannot use for anything else.',
      'Free weekend availability quickly becomes the expected norm.',
      'Real support needs a scope: what counts as urgent, response times and hours.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], I'm not available on weekends. I'll be back online [Monday] at [time]. Before Friday I'll make sure [item] is tested and you have notes on what to do if [likely issue] happens." },
      { label: 'Friendly', tone: 'friendly', text: "Totally understand wanting peace of mind for launch weekend! I'll do a full check on Friday and send you a short 'what to do if' doc. Anything that comes up, message me and I'll be on it first thing Monday." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], I can do weekend cover. On call [Saturday to Sunday] is [price], which includes up to [2] hours of fixes. Anything beyond that is [rate] per hour, and I'll respond within [2] hours to anything marked urgent." },
    ],
    faq: [
      { q: 'Should freelancers charge for being on call?', a: 'Yes. Availability has a cost even when nothing breaks. A flat on call fee plus an hourly rate for actual fixes is common and easy to explain.' },
      { q: 'How do I say no to working weekends?', a: 'State your working days, say when you will be back, and reduce the risk upfront with testing and a short handover doc. Offer paid cover if they really need it.' },
    ],
  },
  {
    slug: 'more-people-giving-feedback',
    request: 'Can my cousin give feedback too? She has a good eye.',
    short: 'more people giving feedback',
    intro: 'Every new reviewer is a new set of opinions, and nobody told them what was already agreed. The cousin, the co-founder, the CEO who shows up in round 3.',
    why: [
      'More reviewers means conflicting feedback, and you end up being the referee.',
      'New voices late in the project reopen decisions that were already approved.',
      'Your revision rounds were priced for one decision maker.',
    ],
    replies: [
      { label: 'Firm', tone: 'firm', text: "Hi [Name], happy for anyone you like to take a look. I'll need all feedback to come through you as one consolidated list, though, since you're the one approving. Anything that changes approved work counts against our revision rounds." },
      { label: 'Friendly', tone: 'friendly', text: "Of course, fresh eyes can help! To keep it simple, could you collect everyone's thoughts and send me one list with what you've decided to go with? That way I'm not stuck choosing between conflicting notes." },
      { label: 'Yes, for a fee', tone: 'paid', text: "Hi [Name], no problem. If you'd like me to take feedback from [cousin/team] directly, or run a separate review session with them, that's an extra round: [price]. Otherwise send me one combined list and it's covered by our current rounds." },
    ],
    faq: [
      { q: 'How do I handle feedback from too many people?', a: 'Name one decision maker in the scope. All feedback comes through them, in one consolidated list per round.' },
      { q: 'What if a new stakeholder wants to change approved work?', a: 'Treat it as a change: point to the approval date and send a change order. The new person is welcome to an opinion, it just is not free.' },
    ],
  },
];
