export const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.scopease.xyz/#organization",
      "name": "Scopease",
      "url": "https://www.scopease.xyz/",
      "logo": "https://www.scopease.xyz/icons/apple-touch-icon.png",
      "email": "support@scopease.xyz",
      "description": "Scopease is scope-locking software for freelancers and small agencies: lock the original scope, get client approval through a private link, turn extra requests into priced change orders, and invoice only approved work.",
      "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "email": "support@scopease.xyz", "url": "https://www.scopease.xyz/contact/" }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.scopease.xyz/#website",
      "url": "https://www.scopease.xyz/",
      "name": "Scopease",
      "inLanguage": "en",
      "publisher": { "@id": "https://www.scopease.xyz/#organization" }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.scopease.xyz/#software",
      "name": "Scopease",
      "url": "https://www.scopease.xyz/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Freelance scope management",
      "operatingSystem": "Web",
      "image": "https://www.scopease.xyz/brand/scopease-cover.png",
      "description": "Scopease is scope-locking software for freelancers and small agencies: lock the original scope, get client approval through a private link, turn extra requests into priced change orders, and invoice only approved work.",
      "publisher": { "@id": "https://www.scopease.xyz/#organization" },
      "featureList": [
        "Locked original scope (frozen baseline)",
        "Private client approval links on app.scopease.xyz. Only your client's email can approve. They sign in with the email you set on the approval link.",
        "Priced change orders with timeline impact",
        "Client approve or decline with a note",
        "Timestamped approval history",
        "Invoices built from approved work"
      ],
      "offers": [
        {
          "@type": "Offer",
          "name": "Free",
          "price": "0",
          "priceCurrency": "USD",
          "description": "1 project (archiving a project doesn't free the slot). Locked scope and private client approval link, priced change orders, invoice from approved work.",
          "url": "https://www.scopease.xyz/#pricing",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Pro",
          "price": "12",
          "priceCurrency": "USD",
          "description": "Unlimited projects, unlimited change orders, full timestamped approval history, invoices from every approved change. Billed monthly. Prices are shown in USD at checkout. No GST or additional taxes are added. International cards are accepted.",
          "url": "https://www.scopease.xyz/#pricing",
          "availability": "https://schema.org/InStock",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "12",
            "priceCurrency": "USD",
            "unitText": "MONTH",
            "billingDuration": "P1M"
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.scopease.xyz/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "What is freelance scope creep software?", "acceptedAnswer": { "@type": "Answer", "text": "Freelance scope creep software helps you document the original project scope, collect client approval, price extra requests, and keep invoices tied to approved work. Scopease is built around that simple workflow." } },
        { "@type": "Question", "name": "How does Scopease prevent scope creep?", "acceptedAnswer": { "@type": "Answer", "text": "Scopease creates a clear baseline before work starts. When a client asks for something new, you can send a change order with the added price and timeline impact before doing the extra work." } },
        { "@type": "Question", "name": "What is a client approval link?", "acceptedAnswer": { "@type": "Answer", "text": "A client approval link is a private link where your client can review the scope or change request and approve it. It keeps decisions out of scattered WhatsApp and email threads." } },
        { "@type": "Question", "name": "Can clients approve or decline change requests?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Scopease lets clients approve or decline extra work with a note, so re-quotes stay professional and both sides understand what changed." } },
        { "@type": "Question", "name": "Does Scopease collect payments from my clients?", "acceptedAnswer": { "@type": "Answer", "text": "No. Scopease locks scope, records every approved change, and builds the invoice from approved work. You collect payment your usual way. Razorpay is only used for your own Pro subscription." } },
        { "@type": "Question", "name": "Who should use Scopease?", "acceptedAnswer": { "@type": "Answer", "text": "Scopease is for solo freelancers and small agencies who want lightweight scope management software without forcing clients into a full project management system." } },
        { "@type": "Question", "name": "What do I get on the Free plan?", "acceptedAnswer": { "@type": "Answer", "text": "One project, with a locked scope, a private client approval link, priced change orders, and an invoice from approved work. Archiving a project doesn't free the slot, so a second project needs Pro." } },
        { "@type": "Question", "name": "How much is Pro, and is tax added?", "acceptedAnswer": { "@type": "Answer", "text": "Pro is $12 USD a month for unlimited projects. Prices are shown in USD at checkout. No GST or additional taxes are added. International cards are accepted." } },
        { "@type": "Question", "name": "What happens if I cancel Pro?", "acceptedAnswer": { "@type": "Answer", "text": "Cancel anytime by emailing support@scopease.xyz from your account email. You keep Pro until the end of the paid month, with no fee. All your projects stay fully usable. You just can't start a new one beyond Free's one-project limit." } },
        { "@type": "Question", "name": "Is $12 a launch price?", "acceptedAnswer": { "@type": "Answer", "text": "It's our current price. If it ever changes, existing subscribers hear by email first and can cancel before it applies." } }
      ]
    }
  ]
};
