# SEOSignalX Site Audit repair task

Website: https://zulaiz.com
Detected CMS/framework: nextjs
Active result filter: All issues

## Objective
Fix the crawl and on-page SEO problems in the evidence below. Work only within this website's codebase or platform configuration.

## Platform guidance
Inspect the Next.js App Router or Pages Router, metadata APIs, route handlers, next.config redirects, and generated sitemap/robots files. Keep server and client component boundaries intact.

## Metadata requirements
- Titles must not exceed 55 characters, including spaces and punctuation.
- Meta descriptions must not exceed 155 characters, including spaces and punctuation.
- These are project limits. Include the character count for each proposed title and meta description and revise any value that exceeds its limit.

## Guardrails
- Inspect the relevant source before changing it; do not invent files, routes, or results.
- Preserve working URLs, analytics parameters, forms, authentication, checkout, APIs, and third-party integrations.
- Do not hide errors with blanket redirects, noindex directives, robots.txt blocks, or fabricated canonical URLs.
- Prefer shared templates/components when the same defect affects multiple pages.
- Verify rendered HTML and HTTP behavior after each change.
- Report changed files/settings, tests performed, and anything that still requires manual review.



## Audit scope

All issues

Active issue types: 7

Apply the fixes below to every listed URL. Locate source pages for link changes. Report missing evidence and verify the changes.

### Meta description too long
Write a unique, accurate page summary using verified page-specific details and natural language. Avoid keyword lists, generic boilerplate and invented prices or benefits. Programmatic descriptions must remain readable and distinct. The meta description must not exceed 155 characters, including spaces and punctuation. Count the final description and revise it until it meets this project requirement. Snippets vary by query and device and may come from visible content.

### Missing alt text
Inspect each image in context. Describe meaningful images with concise relevant alt text, avoiding keyword stuffing; decorative images may use empty alt. Fix broken image URLs and make useful images crawlable. Preserve dimensions and optimize delivery without losing necessary quality.

### Noindex follow page
Read each affected page and decide whether it is valuable for search users. Remove the noindex directive only when indexing the page is likely to have a positive impact; otherwise keep it.

### Noindex page
Read each affected page and decide whether it is valuable for search users. Remove the noindex directive only when indexing the page is likely to have a positive impact; otherwise keep it.

### Open Graph tags incomplete
Add the missing social metadata using accurate data from the page.

### Open Graph URL not matching canonical
Review social sharing metadata against actual visible content and canonical URLs. Repair missing or conflicting values in the responsible template. Social card completeness is not a Google indexing requirement; distinguish social preview recommendations from Search requirements.
Check whether pages are actually equivalent before consolidation. Align canonicals, internal links, redirects and sitemap URLs with the preferred accessible page. Do not canonicalize distinct content to unrelated URLs or use robots.txt to choose a canonical.

### Not compressed
Reproduce the measured problem and inspect network and rendering evidence. Optimize the responsible assets, delivery and layout while preserving functionality. Verify mobile usability, HTTPS and Core Web Vitals with appropriate tools; crawler size/time thresholds are diagnostic heuristics, not guarantees of rankings.

## Complete categorized issue evidence (JSON)

```json

[
  {
    "key": "meta-description-too-long",
    "category": "Content",
    "group": "INDEXABLE",
    "title": "Meta description too long",
    "severity": "warning",
    "affected": 1,
    "urls": [
      {
        "url": "https://zulaiz.com/services/student-support/",
        "status": 200,
        "title": "Student Support for Online Course Creators | Zulaiz",
        "metaDescription": "Student support for coaches and course platforms. Enrolment questions, access problems and refund requests answered inside Teachable, Kajabi, Thinkific or Skool.",
        "canonicalUrl": "https://zulaiz.com/services/student-support/",
        "redirectUrl": "",
        "indexable": true
      }
    ]
  },
  {
    "key": "missing-alt-text",
    "category": "Images",
    "group": "",
    "title": "Missing alt text",
    "severity": "warning",
    "affected": 5,
    "urls": [
      {
        "url": "https://zulaiz.com/services/notary-support/",
        "status": 200,
        "title": "Virtual Assistant for Notary Signing Agents | Zulaiz",
        "metaDescription": "Virtual assistant for notary signing agents: Notary Cafe, SnapDocs and Pavaso profiles, completion reports and invoicing handled. From $6 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/notary-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/real-estate-support/",
        "status": 200,
        "title": "Virtual Assistant for Real Estate Agents | Zulaiz",
        "metaDescription": "Virtual assistant for real estate agents: MLS listings kept current, CRM follow-ups, showings scheduled and transaction paperwork chased. From $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/real-estate-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/student-support/",
        "status": 200,
        "title": "Student Support for Online Course Creators | Zulaiz",
        "metaDescription": "Student support for coaches and course platforms. Enrolment questions, access problems and refund requests answered inside Teachable, Kajabi, Thinkific or Skool.",
        "canonicalUrl": "https://zulaiz.com/services/student-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/guest-communication/",
        "status": 200,
        "title": "Airbnb and Vrbo Guest Communication Service | Zulaiz",
        "metaDescription": "Guest communication for short-term rental hosts. Airbnb, Booking.com, Vrbo and Expedia messages, enquiry to checkout. Named human agents from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/guest-communication/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/",
        "status": 200,
        "title": "Outsourced Customer Support Services | Zulaiz",
        "metaDescription": "Customer support for ecommerce brands, rental hosts and course creators, plus Virtual Assistance for the admin. Named human agents in your tools, $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/",
        "redirectUrl": "",
        "indexable": true
      }
    ]
  },
  {
    "key": "noindex-follow-page",
    "category": "Indexability",
    "group": "",
    "title": "Noindex follow page",
    "severity": "warning",
    "affected": 2,
    "urls": [
      {
        "url": "https://zulaiz.com/terms/",
        "status": 200,
        "title": "Terms | Zulaiz",
        "metaDescription": "The terms that govern use of the zulaiz.com website and the customer support services Zulaiz provides to clients.",
        "canonicalUrl": "https://zulaiz.com/terms/",
        "redirectUrl": "",
        "indexable": false
      },
      {
        "url": "https://zulaiz.com/privacy/",
        "status": 200,
        "title": "Privacy | Zulaiz",
        "metaDescription": "How Zulaiz collects, uses and retains personal data from this website and from the client helpdesks we work inside.",
        "canonicalUrl": "https://zulaiz.com/privacy/",
        "redirectUrl": "",
        "indexable": false
      }
    ]
  },
  {
    "key": "noindex-page",
    "category": "Indexability",
    "group": "",
    "title": "Noindex page",
    "severity": "warning",
    "affected": 2,
    "urls": [
      {
        "url": "https://zulaiz.com/terms/",
        "status": 200,
        "title": "Terms | Zulaiz",
        "metaDescription": "The terms that govern use of the zulaiz.com website and the customer support services Zulaiz provides to clients.",
        "canonicalUrl": "https://zulaiz.com/terms/",
        "redirectUrl": "",
        "indexable": false
      },
      {
        "url": "https://zulaiz.com/privacy/",
        "status": 200,
        "title": "Privacy | Zulaiz",
        "metaDescription": "How Zulaiz collects, uses and retains personal data from this website and from the client helpdesks we work inside.",
        "canonicalUrl": "https://zulaiz.com/privacy/",
        "redirectUrl": "",
        "indexable": false
      }
    ]
  },
  {
    "key": "og-tags-incomplete",
    "category": "Social tags",
    "group": "",
    "title": "Open Graph tags incomplete",
    "severity": "warning",
    "affected": 14,
    "urls": [
      {
        "url": "https://zulaiz.com/services/notary-support/",
        "status": 200,
        "title": "Virtual Assistant for Notary Signing Agents | Zulaiz",
        "metaDescription": "Virtual assistant for notary signing agents: Notary Cafe, SnapDocs and Pavaso profiles, completion reports and invoicing handled. From $6 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/notary-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/real-estate-support/",
        "status": 200,
        "title": "Virtual Assistant for Real Estate Agents | Zulaiz",
        "metaDescription": "Virtual assistant for real estate agents: MLS listings kept current, CRM follow-ups, showings scheduled and transaction paperwork chased. From $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/real-estate-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/student-support/",
        "status": 200,
        "title": "Student Support for Online Course Creators | Zulaiz",
        "metaDescription": "Student support for coaches and course platforms. Enrolment questions, access problems and refund requests answered inside Teachable, Kajabi, Thinkific or Skool.",
        "canonicalUrl": "https://zulaiz.com/services/student-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/virtual-assistance/",
        "status": 200,
        "title": "Virtual Assistant Services from $7 an Hour | Zulaiz",
        "metaDescription": "Virtual Assistance for data entry, spreadsheets, inbox and calendar, listing updates and research. Named assistants inside your own tools from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/virtual-assistance/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/live-chat/",
        "status": 200,
        "title": "Outsourced Live Chat Support for Online Stores | Zulaiz",
        "metaDescription": "Live chat support staffed for the hours your traffic converts. Sizing, stock and delivery answers in 22 seconds, evenings and weekends included.",
        "canonicalUrl": "https://zulaiz.com/services/live-chat/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/email-support/",
        "status": 200,
        "title": "Outsourced Email Support for Ecommerce Brands | Zulaiz",
        "metaDescription": "Email support for ecommerce brands. A named pod owns your shared inbox and replies in your voice, with a 20 minute median first response.",
        "canonicalUrl": "https://zulaiz.com/services/email-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/guest-communication/",
        "status": 200,
        "title": "Airbnb and Vrbo Guest Communication Service | Zulaiz",
        "metaDescription": "Guest communication for short-term rental hosts. Airbnb, Booking.com, Vrbo and Expedia messages, enquiry to checkout. Named human agents from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/guest-communication/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/ecommerce-support/",
        "status": 200,
        "title": "Outsourced Ecommerce Customer Support | Zulaiz",
        "metaDescription": "Ecommerce customer support: email, live chat, WISMO, returns and reviews as one team inside your Shopify and helpdesk. Named human agents from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/ecommerce-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/contact/",
        "status": 200,
        "title": "Contact Us: Start a Free Customer Support Trial | Zulaiz",
        "metaDescription": "Start five free days of customer support on any service, or book a thirty-minute consultation. We reply within a few hours with hours, coverage and cost.",
        "canonicalUrl": "https://zulaiz.com/contact/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/wismo/",
        "status": 200,
        "title": "WISMO Support: Order Tracking Tickets Handled | Zulaiz",
        "metaDescription": "WISMO support that answers in minutes and then removes the ticket. Live carrier lookups, proactive delay alerts and same day claims, from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/wismo/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/pricing/",
        "status": 200,
        "title": "Customer Support Outsourcing Pricing from $7/hr | Zulaiz",
        "metaDescription": "$8 an hour for 10 hours a week, $7 from 20 hours a week. From $320 a month, or 500 tickets for $350, every channel included, and the first five days are free.",
        "canonicalUrl": "https://zulaiz.com/pricing/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/about/",
        "status": 200,
        "title": "About Our Human Customer Support Team | Zulaiz",
        "metaDescription": "Zulaiz has answered ecommerce and rental tickets since 2019. Sixty specialists across three time zones, working as named pods inside your own helpdesk.",
        "canonicalUrl": "https://zulaiz.com/about/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/",
        "status": 200,
        "title": "Outsourced Customer Support Services | Zulaiz",
        "metaDescription": "Customer support for ecommerce brands, rental hosts and course creators, plus Virtual Assistance for the admin. Named human agents in your tools, $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/",
        "status": 200,
        "title": "Zulaiz | Customer support for ecommerce, rentals and courses",
        "metaDescription": "Customer support for ecommerce brands, rental hosts and course creators. Email, live chat, WISMO and student enquiries by named human agents, from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/",
        "redirectUrl": "",
        "indexable": true
      }
    ]
  },
  {
    "key": "open-graph-url-not-matching-canonical",
    "category": "Social tags",
    "group": "",
    "title": "Open Graph URL not matching canonical",
    "severity": "warning",
    "affected": 2,
    "urls": [
      {
        "url": "https://zulaiz.com/terms/",
        "status": 200,
        "title": "Terms | Zulaiz",
        "metaDescription": "The terms that govern use of the zulaiz.com website and the customer support services Zulaiz provides to clients.",
        "canonicalUrl": "https://zulaiz.com/terms/",
        "redirectUrl": "",
        "indexable": false
      },
      {
        "url": "https://zulaiz.com/privacy/",
        "status": 200,
        "title": "Privacy | Zulaiz",
        "metaDescription": "How Zulaiz collects, uses and retains personal data from this website and from the client helpdesks we work inside.",
        "canonicalUrl": "https://zulaiz.com/privacy/",
        "redirectUrl": "",
        "indexable": false
      }
    ]
  },
  {
    "key": "not-compressed",
    "category": "Usability and performance",
    "group": "",
    "title": "Not compressed",
    "severity": "warning",
    "affected": 16,
    "urls": [
      {
        "url": "https://zulaiz.com/services/notary-support/",
        "status": 200,
        "title": "Virtual Assistant for Notary Signing Agents | Zulaiz",
        "metaDescription": "Virtual assistant for notary signing agents: Notary Cafe, SnapDocs and Pavaso profiles, completion reports and invoicing handled. From $6 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/notary-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/real-estate-support/",
        "status": 200,
        "title": "Virtual Assistant for Real Estate Agents | Zulaiz",
        "metaDescription": "Virtual assistant for real estate agents: MLS listings kept current, CRM follow-ups, showings scheduled and transaction paperwork chased. From $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/real-estate-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/terms/",
        "status": 200,
        "title": "Terms | Zulaiz",
        "metaDescription": "The terms that govern use of the zulaiz.com website and the customer support services Zulaiz provides to clients.",
        "canonicalUrl": "https://zulaiz.com/terms/",
        "redirectUrl": "",
        "indexable": false
      },
      {
        "url": "https://zulaiz.com/services/student-support/",
        "status": 200,
        "title": "Student Support for Online Course Creators | Zulaiz",
        "metaDescription": "Student support for coaches and course platforms. Enrolment questions, access problems and refund requests answered inside Teachable, Kajabi, Thinkific or Skool.",
        "canonicalUrl": "https://zulaiz.com/services/student-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/virtual-assistance/",
        "status": 200,
        "title": "Virtual Assistant Services from $7 an Hour | Zulaiz",
        "metaDescription": "Virtual Assistance for data entry, spreadsheets, inbox and calendar, listing updates and research. Named assistants inside your own tools from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/virtual-assistance/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/privacy/",
        "status": 200,
        "title": "Privacy | Zulaiz",
        "metaDescription": "How Zulaiz collects, uses and retains personal data from this website and from the client helpdesks we work inside.",
        "canonicalUrl": "https://zulaiz.com/privacy/",
        "redirectUrl": "",
        "indexable": false
      },
      {
        "url": "https://zulaiz.com/services/live-chat/",
        "status": 200,
        "title": "Outsourced Live Chat Support for Online Stores | Zulaiz",
        "metaDescription": "Live chat support staffed for the hours your traffic converts. Sizing, stock and delivery answers in 22 seconds, evenings and weekends included.",
        "canonicalUrl": "https://zulaiz.com/services/live-chat/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/email-support/",
        "status": 200,
        "title": "Outsourced Email Support for Ecommerce Brands | Zulaiz",
        "metaDescription": "Email support for ecommerce brands. A named pod owns your shared inbox and replies in your voice, with a 20 minute median first response.",
        "canonicalUrl": "https://zulaiz.com/services/email-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/guest-communication/",
        "status": 200,
        "title": "Airbnb and Vrbo Guest Communication Service | Zulaiz",
        "metaDescription": "Guest communication for short-term rental hosts. Airbnb, Booking.com, Vrbo and Expedia messages, enquiry to checkout. Named human agents from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/guest-communication/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/ecommerce-support/",
        "status": 200,
        "title": "Outsourced Ecommerce Customer Support | Zulaiz",
        "metaDescription": "Ecommerce customer support: email, live chat, WISMO, returns and reviews as one team inside your Shopify and helpdesk. Named human agents from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/ecommerce-support/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/contact/",
        "status": 200,
        "title": "Contact Us: Start a Free Customer Support Trial | Zulaiz",
        "metaDescription": "Start five free days of customer support on any service, or book a thirty-minute consultation. We reply within a few hours with hours, coverage and cost.",
        "canonicalUrl": "https://zulaiz.com/contact/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/wismo/",
        "status": 200,
        "title": "WISMO Support: Order Tracking Tickets Handled | Zulaiz",
        "metaDescription": "WISMO support that answers in minutes and then removes the ticket. Live carrier lookups, proactive delay alerts and same day claims, from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/wismo/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/pricing/",
        "status": 200,
        "title": "Customer Support Outsourcing Pricing from $7/hr | Zulaiz",
        "metaDescription": "$8 an hour for 10 hours a week, $7 from 20 hours a week. From $320 a month, or 500 tickets for $350, every channel included, and the first five days are free.",
        "canonicalUrl": "https://zulaiz.com/pricing/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/about/",
        "status": 200,
        "title": "About Our Human Customer Support Team | Zulaiz",
        "metaDescription": "Zulaiz has answered ecommerce and rental tickets since 2019. Sixty specialists across three time zones, working as named pods inside your own helpdesk.",
        "canonicalUrl": "https://zulaiz.com/about/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/services/",
        "status": 200,
        "title": "Outsourced Customer Support Services | Zulaiz",
        "metaDescription": "Customer support for ecommerce brands, rental hosts and course creators, plus Virtual Assistance for the admin. Named human agents in your tools, $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/services/",
        "redirectUrl": "",
        "indexable": true
      },
      {
        "url": "https://zulaiz.com/",
        "status": 200,
        "title": "Zulaiz | Customer support for ecommerce, rentals and courses",
        "metaDescription": "Customer support for ecommerce brands, rental hosts and course creators. Email, live chat, WISMO and student enquiries by named human agents, from $7 an hour.",
        "canonicalUrl": "https://zulaiz.com/",
        "redirectUrl": "",
        "indexable": true
      }
    ]
  }
]

```