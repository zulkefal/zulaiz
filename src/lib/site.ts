export const site = {
  name: "Zulaiz",
  /*
    Kept under 155 characters. This is the fallback description and the one
    used for Open Graph and Twitter, and Google truncates the snippet around
    that length. The previous copy ran to 173 and was cut mid-clause.
  */
  description:
    "Zulaiz runs B2B LinkedIn outreach, appointment setting and prospect lists, with every request sent by hand. Customer support is our second service.",
  /*
    The one paragraph that says what Zulaiz is, written so a search engine or
    an AI assistant can quote it whole. Shown under the homepage H1 and used
    as the Organization description in the schema. Keep it 40 to 60 words.
  */
  entity:
    "Zulaiz is a LinkedIn lead generation agency that helps B2B companies reach decision-makers through manual LinkedIn outreach, B2B appointment setting and hand-researched prospect lists. Everything is sent by hand, you approve every message before it goes out, and there are no bots and no cold calling.",
  url: "https://zulaiz.com",
  email: "zulkefal@zulaiz.com",
  social: {
    linkedin: "https://www.linkedin.com/company/zulaiz/",
    instagram: "https://www.instagram.com/zulaiz.zulaiz/",
  },
} as const;

/*
  One CTA label per intent. Outreach is the main business, so its offer is
  the site-wide button. Customer support keeps its own free trial wording,
  used only on the support pages and the pricing page.
*/
export const CTA = {
  primary: "Get 5 free leads",
  primaryHref: "/contact",
  secondary: "See how it works",
  secondaryHref: "/#how",
} as const;

export const SUPPORT_CTA = {
  primary: "Start free trial",
  primaryHref: "/contact",
} as const;


export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

/*
  Who a service is for. The site is organised by these four groups. A
  service without a parent is a "door" for its group: ecommerce, rentals and
  courses each have one bundle door, and "everyone" holds the channels any
  business uses (email, live chat) plus Virtual Assistance. The
  ecommerce door lists the detailed pages underneath it as parts, and email
  and live chat appear there too, since a store needs them as much as a
  course creator does.
*/
export type MarketId = "outreach" | "ecommerce" | "rentals" | "courses" | "everyone" | "notaries" | "realestate";
/* `audience` is who the Service schema says it is for, where the label alone does not say it. */
export type Market = { id: MarketId; label: string; audience?: string };
export const markets: Market[] = [
  /* The main business. Every other market is listed under "Other services". */
  { id: "outreach", label: "B2B outreach", audience: "B2B companies" },
  { id: "ecommerce", label: "For ecommerce brands" },
  { id: "rentals", label: "For rental hosts" },
  { id: "courses", label: "For course creators" },
  { id: "everyone", label: "For everyone" },
  { id: "notaries", label: "For notaries and signing agents" },
  { id: "realestate", label: "For real estate agents" },
];

export type Service = {
  slug: string;
  market: MarketId;
  /* A bundle page lists these services as its parts, in this order. */
  parts?: string[];
  /* A part points back at its bundle, for breadcrumbs. */
  parent?: string;
  /*
    Where a door appears besides its own page and the services dropdown.
    Both default to true; a niche landing page can opt out of the homepage
    tiles and the footer column and still be a full page in the menu.
  */
  placement?: { home?: boolean; footer?: boolean };
  /*
    A page with its own rate. Rendered as a pricing section on that page;
    the site-wide pricing page stays as it is.
  */
  pricing?: {
    rate: string;
    unit: string;
    intro: string;
    note: string;
    tiers: {
      name: string;
      monthly: string;
      measure: string;
      equivalent: string;
      badge?: string;
      featured?: boolean;
      suits: string;
    }[];
  };
  /* Short blocks pointing at related pages, shown before the closing CTA. */
  related?: { title: string; body: string; href: string; label: string }[];
  name: string;
  navLabel: string;
  href: string;
  summary: string;
  /*
    Written for the search snippet, not the page. The summary reads as body
    copy mid-scroll, where the brand and the channel are already established;
    a snippet has neither, so it needs the service named in the first few
    words and has to stop under 155 characters.
  */
  metaDescription?: string;
  /*
    The <title> and the Service entity name. The visible heading stays
    short; the title carries the phrase people search for, kept to about 51
    characters so that with " | Zulaiz" it stays near Google's ~60.
  */
  seoTitle?: string;
  /* The visible H1 when it should differ from `name`. */
  h1?: string;
  /*
    The opening paragraph under the H1, when it should differ from the
    summary used on cards. 40 to 60 words, written to be quoted as-is.
  */
  intro?: string;
  /* Heading over the steps, when the default "How it works." is not enough. */
  howTitle?: string;
  /* Heading over the scope, when the default "What is included." is not enough. */
  includedTitle?: string;
  /* The whole pricing copy on a quoteOnly page: the rate, then the quote. */
  quoteDetail?: string;
  /* A "Best for / Not for" block. */
  fit?: { title: string; lead: string; best: string[]; not?: string[] };
  /* Support pages: a short pricing block linking to /pricing. */
  showPricing?: boolean;
  /* A short block of plain paragraphs, such as a comparison. */
  explainer?: { title: string; paragraphs: string[] };
  /* Phosphor icon name, resolved in components/service-icon.tsx */
  icon:
    | "envelope"
    | "chats"
    | "package"
    | "arrows"
    | "star"
    | "house"
    | "graduation"
    | "clipboard"
    | "storefront"
    | "signature"
    | "key"
    | "linkedin"
    | "calendar"
    | "contacts"
    | "armchair"
    | "tag";
  image?: { src: string; alt: string };
  /* Only the ecommerce door has one: the home page bento tile uses a different crop. */
  tileImage?: { src: string; alt: string };
  metrics: { value: string; label: string }[];
  /* Grouped so the detail page never renders a flat list of more than five rows. */
  scope: { group: string; items: string[] }[];
  approach: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  cta?: { title: string; body: string };
  /*
    Names from `tools`, in display order, for the orbit on this service's
    page. The overview at /services shows every tool; a page shows only the
    ones that matter for that job so the section reads as specific, not
    boilerplate. `toolsNote` is the one sentence under the heading there.
  */
  tools?: string[];
  toolsNote?: string;
  featured: boolean;
  /* Rate and quote shown in the page copy, no offer in the schema. Outreach only. */
  quoteOnly?: boolean;
};

/*
  The four steps every outreach page shows, in this order. Declared before
  the services that use them.
*/
const OUTREACH_STEPS: { title: string; body: string }[] = [
      {
        title: "Agree on your ideal customer",
        body: "We agree the job titles, industries, company sizes and locations you want to reach, and you see the people we find before anyone is contacted.",
      },
      {
        title: "You approve the messages",
        body: "We write the connection request, the welcome message and the follow-ups. Nothing is sent until you have approved it.",
      },
      {
        title: "We send by hand every working day",
        body: "Every request is sent by a person from your own profile, within LinkedIn's limits. No bots.",
      },
      {
        title: "You get replies and a weekly report",
        body: "Replies come to you. Each week you get a report of who was contacted, who accepted and who replied.",
      },
    ];

/* Asked on every first call about outreach. The homepage shows these four. */
const outreachFaqBase = [
  {
    q: "Do you guarantee meetings?",
    a: "No. We guarantee the agreed number of people contacted. Who replies and who books a meeting is up to them.",
  },
  {
    q: "Do you use bots?",
    a: "No. Everything is sent by hand.",
  },
  {
    q: "Do I approve the messages?",
    a: "Yes, before anything is sent.",
  },
  {
    q: "Do you do cold calling?",
    a: "No. We only work on LinkedIn and by email.",
  },
];

/*
  The outreach rate, worded once per service. Each page's pricing section
  and its cost FAQ use the same string, word for word, so the two (and the
  FAQ schema built from it) can never drift apart.
*/
const appointmentPrice = "Appointment setting is $7 per hour. We start with 5 free leads that match your target, so you can check our research first. After that, you agree the hours with us and get a written quote for the total before we start.";
const linkedinPrice = "LinkedIn outreach is $7 per hour. We start with 5 free leads that match your target, so you can check our research first. After that, you agree the hours with us and get a written quote for the total before we start.";
const prospectPrice = "B2B prospect lists are researched at $7 per hour. We start with 5 free leads that match your target, so you can check our research first. After that, you agree the hours with us and get a written quote for the total before we start.";

/* The homepage FAQ: the four above, plus price and fit. */
export const outreachFaqs = [
  ...outreachFaqBase,
  {
    q: "How much does it cost?",
    a: "We start with 5 free leads that match your target. LinkedIn outreach and appointment setting are $7 per hour, and customer support and virtual assistance start from $7 an hour. You get a written quote for the total before we start, based on the hours you agree with us.",
  },
  {
    q: "Who is this for, and who is it not for?",
    a: "It is for B2B companies with a clear ideal customer and a deal size worth a personal conversation. It is not for anyone who wants cold calling, mass automation or guaranteed meetings.",
  },
];
export const howItWorks = OUTREACH_STEPS;

/*
  The one case study. Only the facts the client agreed to: the business is a
  furniture company, and its name stays private. It appears on the homepage
  only; every other page stays general to any B2B company. Do not add figures here
  that did not come from the campaign itself.
*/
export const caseStudy = {
  industry: "Furniture business",
  title: "1,000+ connection requests sent by hand. 300 accepted.",
  body: "Every request was sent by hand, and every new connection was messaged.",
  facts: [
    { value: "1,000+", label: "LinkedIn connection requests sent by hand" },
    { value: "300", label: "Accepted" },
    { value: "All 300", label: "New connections messaged" },
  ],
};

/*
  Support FAQs repeated on several pages. Every figure here is already on
  the pricing page; change them there and here together.
*/
const supportCostFaq = {
  q: "How much does it cost?",
  a: "$7 an hour on the Standard and Full time packages, and $8 on Part time. Every channel comes out of the same hours, and the pricing page lists each package.",
};
const supportTrialFaq = {
  q: "Can we try it before committing?",
  a: "Yes. The first five days are free: two hours a day on any service, with no card and nothing to sign.",
};
const supportStartFaq = {
  q: "How fast can we go live?",
  a: "Two days is typical for email and WISMO, covering the audit, voice guide, macros, access and training. Live chat usually follows a few days later, once the agents are confident on your catalogue.",
};

export const services: Service[] = [
  {
    slug: "linkedin-outreach",
    seoTitle: "LinkedIn Outreach Agency, Sent by Hand",
    h1: "A LinkedIn outreach agency that sends every request by hand",
    intro:
      "Zulaiz is a LinkedIn outreach agency for B2B companies that want done-for-you LinkedIn lead generation. As a managed LinkedIn outreach service, we research decision-makers by hand, send personal connection requests from your own profile, follow up with welcome messages, and send you a weekly report of requests, accepts and replies. You approve every message first.",
    howTitle: "How our LinkedIn outreach agency works.",
    includedTitle: "What our LinkedIn outreach services include.",
    quoteDetail: linkedinPrice,
    market: "outreach",
    name: "LinkedIn Outreach",
    navLabel: "LinkedIn Outreach",
    href: "/services/linkedin-outreach",
    summary:
      "We find the decision-makers you want to reach, send a personal connection request to each one by hand from your profile, and message everyone who accepts. You approve every message first.",
    metaDescription:
      "LinkedIn outreach agency for B2B companies. Requests and messages sent by hand from your profile, approved by you first. No bots, no cold calling.",
    icon: "linkedin",
    image: {
      src: "/images/banner-linkedin-outreach.webp",
      alt: "A man at a desk writing a message on his laptop beside a professional profile, with a notebook and coffee",
    },
    metrics: [
      { value: "By hand", label: "Every request sent by a person, from your profile" },
      { value: "Approved", label: "By you, before any message is sent" },
      { value: "Weekly", label: "Report on requests, accepts and replies" },
    ],
    scope: [
      {
        group: "Target research",
        items: [
          "Decision-makers researched to match your ideal customer",
          "You see who we found before anyone is contacted",
        ],
      },
      {
        group: "Connection requests",
        items: [
          "A personal connection request for each person",
          "Sent by hand from your own LinkedIn profile",
          "Kept within LinkedIn's limits every day",
        ],
      },
      {
        group: "Messages",
        items: [
          "A welcome message to everyone who accepts",
          "Follow-ups to people who have not replied",
          "You approve every message before it is sent",
        ],
      },
      {
        group: "Weekly report",
        items: [
          "Requests sent, accepted and replied to, every week",
          "Replies passed to you so you can take the conversation on",
        ],
      },
    ],
    approach: OUTREACH_STEPS,
    /*
      Six questions, the most a page should carry. Bots and approval are
      answered inside the automation-tools question.
    */
    faq: [
      outreachFaqBase[0],
      {
        q: "How is this different from Expandi, HeyReach or other automation tools?",
        a: "Those are software tools that send requests and messages automatically. We do not use bots or automation tools. A person researches each prospect and sends each request and message by hand, after you approve the wording.",
      },
      {
        q: "Do you need access to my LinkedIn profile?",
        a: "Yes. Requests and messages are sent from your own profile, so the conversations stay with you. We agree with you how access is shared before we start.",
      },
      {
        q: "How many connection requests do you send per day?",
        a: "We agree the number with you before we start, within LinkedIn's limits. Your weekly report shows how many were sent, accepted and replied to.",
      },
      {
        q: "Is my LinkedIn account safe?",
        a: "We cannot promise what LinkedIn will do with any account. What we can tell you is how we work: everything is sent by hand, within LinkedIn's limits, and only after you approve the messages.",
      },
      { q: "How much does LinkedIn outreach cost?", a: linkedinPrice },
    ],
    fit: {
      title: "Who it is for.",
      lead: "Our LinkedIn prospecting service suits some companies and not others.",
      best: [
        "B2B companies with a clear ideal customer",
        "Founders and sales leads with a LinkedIn profile buyers will recognize",
        "A deal size that justifies a personal conversation",
      ],
      not: [
        "Anyone who wants cold calling",
        "Mass automation or bulk messaging",
        "Anyone who needs guaranteed meetings",
      ],
    },
    explainer: {
      title: "Manual outreach vs automation tools.",
      paragraphs: [
        "Automation tools send connection requests and messages from software, usually from one template, at whatever volume they are set to.",
        "Our LinkedIn outreach service works the other way. A person researches each decision-maker, sends each request by hand from your profile, and stays within LinkedIn's limits every day.",
        "You approve every message before it is sent, so nothing goes out in your name that you have not seen.",
      ],
    },
    related: [
      {
        title: "Want meetings, not only conversations?",
        body: "We add email, handle the replies and book meetings straight into your calendar.",
        href: "/services/appointment-setting",
        label: "B2B appointment setting services",
      },
      {
        title: "Prefer to do the outreach yourself?",
        body: "Get decision-makers researched by hand, each with a verified business email.",
        href: "/services/prospect-lists",
        label: "B2B prospect lists",
      },
      {
        title: "New to Zulaiz?",
        body: "See all three outreach services, how they work and the questions we get on every first call.",
        href: "/",
        label: "Zulaiz homepage",
      },
    ],
    cta: {
      title: "Tell us who you want to reach.",
      body: "We send you 5 free leads that match your target: name, job title, company, website, location and verified business email.",
    },
    featured: true,
    quoteOnly: true,
  },
  {
    slug: "appointment-setting",
    seoTitle: "B2B Appointment Setting Services & Outsourcing",
    h1: "B2B appointment setting services, by LinkedIn and email",
    intro:
      "Zulaiz offers B2B appointment setting services for companies that want meetings without cold calling. With our appointment setting outsourcing, we contact your target buyers on LinkedIn and by email, with every message sent by hand. We handle the replies and follow-ups, book meetings into your calendar and send you a weekly report.",
    howTitle: "How our outsourced appointment setting works.",
    includedTitle: "What our appointment setting services include.",
    quoteDetail: appointmentPrice,
    market: "outreach",
    name: "B2B Appointment Setting",
    navLabel: "Appointment Setting",
    href: "/services/appointment-setting",
    summary:
      "We contact your target buyers on LinkedIn and by email, handle the replies, follow up, and book meetings straight into your calendar.",
    metaDescription:
      "B2B appointment setting services by LinkedIn and email. We contact buyers by hand and book meetings. Appointment setting is $7 per hour. No cold calling.",
    icon: "calendar",
    image: {
      src: "/images/banner-appointment-setting.webp",
      alt: "A laptop on an oak desk showing a weekly calendar with meetings booked, beside a phone and a cup of coffee",
    },
    metrics: [
      { value: "2", label: "Channels: LinkedIn and email" },
      { value: "By hand", label: "Every request and message sent by a person" },
      { value: "Weekly", label: "Report on contacts, replies and meetings" },
    ],
    scope: [
      {
        group: "Outreach",
        items: [
          "LinkedIn connection requests and messages, sent by hand",
          "Emails to the same buyers",
          "You approve every message before it is sent",
        ],
      },
      {
        group: "Replies and follow-ups",
        items: [
          "We answer replies using the answers you have approved",
          "Follow-ups to people who have not replied",
        ],
      },
      {
        group: "Meetings",
        items: [
          "Meetings booked straight into your calendar",
          "Who the person is and what they asked, sent with each booking",
        ],
      },
      {
        group: "Weekly report",
        items: [
          "People contacted, replies and meetings booked, every week",
        ],
      },
    ],
    approach: OUTREACH_STEPS.map((step, i) =>
      i === 3
        ? {
            ...step,
            body: "Meetings land in your calendar. Each week you get a report of who was contacted, who replied and what was booked.",
          }
        : step,
    ),
    /*
      Six questions, the most a page should carry. Bots, cold calling,
      approval and the calendar are answered inside these rather than as
      questions of their own.
    */
    faq: [
      outreachFaqBase[0],
      {
        q: "How is this different from a call centre or cold calling agency?",
        a: "We do not make phone calls. We contact your buyers on LinkedIn and by email. Every message is written for your target and approved by you, and a person sends each one by hand. No bots.",
      },
      {
        q: "Whose calendar are meetings booked in?",
        a: "Yours. We book straight into your calendar, so you see every meeting as soon as it is set, with a note on who the person is and what they asked.",
      },
      {
        q: "How many people will you contact each week?",
        a: "We agree the number with you before we start, within LinkedIn's limits. You see the exact figures in your weekly report.",
      },
      { q: "How much does outsourced appointment setting cost?", a: appointmentPrice },
      {
        q: "How soon can we start?",
        a: "As soon as we have agreed your ideal customer and you have approved the messages. Nothing is sent before your approval.",
      },
    ],
    fit: {
      title: "Who it is for.",
      lead: "Looking for the best B2B appointment setting services for small teams? Our B2B lead generation and appointment setting services suit some companies and not others.",
      best: [
        "B2B companies with a clear ideal customer",
        "A deal size that justifies a personal, human conversation",
        "Small teams that want meetings booked without cold calling",
      ],
      not: [
        "Anyone who wants cold calling",
        "Mass automation or bulk messaging",
        "Anyone who needs guaranteed meetings",
      ],
    },
    related: [
      {
        title: "Only need the LinkedIn part?",
        body: "Personal connection requests and messages sent by hand from your profile, with a weekly report.",
        href: "/services/linkedin-outreach",
        label: "LinkedIn outreach services",
      },
      {
        title: "Want a list for your own team?",
        body: "Decision-makers researched by hand, each with a verified business email.",
        href: "/services/prospect-lists",
        label: "B2B prospect lists",
      },
      {
        title: "New to Zulaiz?",
        body: "See all three outreach services, how they work and the questions we get on every first call.",
        href: "/",
        label: "Zulaiz homepage",
      },
    ],
    cta: {
      title: "Tell us who you want to meet.",
      body: "We send you 5 free leads that match your target, so you can check our research before you decide.",
    },
    featured: true,
    quoteOnly: true,
  },
  {
    slug: "prospect-lists",
    seoTitle: "B2B Prospect List Building Service",
    h1: "B2B prospect list building service, researched by hand",
    intro:
      "Zulaiz offers a prospect list building service for B2B companies that run their own outreach. A person researches every decision-maker to match your ideal customer, so you get B2B sales lead lists with name, job title, company, website, location and a verified business email. Start with 5 free leads to check the quality.",
    includedTitle: "What our prospect list building service includes.",
    quoteDetail: prospectPrice,
    market: "outreach",
    name: "B2B Prospect Lists",
    navLabel: "Prospect Lists",
    href: "/services/prospect-lists",
    summary:
      "Decision-makers researched by hand to match your target. Each contact comes with name, job title, company, website, location and a verified business email.",
    metaDescription:
      "B2B prospect list building service. Decision-makers researched by hand to match your target, with job title, company, website and verified email.",
    icon: "contacts",
    image: {
      src: "/images/banner-prospect-lists.webp",
      alt: "A man comparing a spreadsheet of contacts on a large monitor with a company website on his laptop",
    },
    metrics: [
      { value: "6", label: "Details on every contact" },
      { value: "By hand", label: "Every contact researched by a person" },
      { value: "5 free", label: "Leads to check our research first" },
    ],
    scope: [
      {
        group: "On every contact",
        items: [
          "Name and job title",
          "Company and website",
          "Location",
          "Verified business email",
        ],
      },
      {
        group: "How the list is built",
        items: [
          "Matched to the ideal customer you agree with us",
          "Decision-makers only, researched by hand",
        ],
      },
    ],
    approach: [
      {
        title: "Agree on your ideal customer",
        body: "We agree the job titles, industries, company sizes and locations you want on the list.",
      },
      {
        title: "We research by hand",
        body: "A person finds each decision-maker and checks they match what we agreed.",
      },
      {
        title: "We verify every email",
        body: "Each contact comes with a verified business email, so you are not writing to dead addresses.",
      },
      {
        title: "You get the list",
        body: "Name, job title, company, website, location and email for every contact, ready for your own outreach.",
      },
    ],
    faq: [
      {
        q: "Do you use bots?",
        a: "No. Every contact is researched by hand.",
      },
      {
        q: "Can I see the quality first?",
        a: "Yes. We send 5 free leads that match your target before you order a list.",
      },
      {
        q: "Do you contact the people on the list?",
        a: "Not with a list on its own. If you want us to reach them, add LinkedIn Outreach or Appointment Setting.",
      },
      {
        q: "Do you do cold calling?",
        a: "No. We only work on LinkedIn and by email.",
      },
      {
        q: "How much does a prospect list cost?",
        a: prospectPrice,
      },
    ],
    fit: {
      title: "Who it is for.",
      lead: "A B2B prospect list is for teams that want to do the outreach themselves.",
      best: [
        "Sales teams that run their own LinkedIn or email outreach",
        "B2B companies with a clear ideal customer",
        "Teams that want every contact checked by a person",
      ],
      not: [
        "Anyone who wants us to contact the people as well. That is LinkedIn Outreach or Appointment Setting",
        "Anyone who needs cold calling lists",
      ],
    },
    related: [
      {
        title: "Want us to reach them too?",
        body: "We send personal connection requests by hand from your profile and message everyone who accepts.",
        href: "/services/linkedin-outreach",
        label: "LinkedIn outreach services",
      },
      {
        title: "Want meetings in your calendar?",
        body: "We contact the people on LinkedIn and by email, handle replies and book the meetings for you.",
        href: "/services/appointment-setting",
        label: "B2B appointment setting services",
      },
    ],
    cta: {
      title: "See 5 leads before you order a list.",
      body: "Tell us who you want to reach. We research 5 matching decision-makers by hand and send them to you, free.",
    },
    featured: true,
    quoteOnly: true,
  },
  {
    slug: "ecommerce-support",
    seoTitle: "Ecommerce Customer Service Outsourcing",
    h1: "Ecommerce customer service outsourcing, run as one team",
    intro:
      "Zulaiz offers ecommerce customer service outsourcing for online stores. One team of named human agents handles email, live chat, where-is-my-order, returns and reviews inside your helpdesk and your Shopify, so a customer gets one answer whichever way they ask. Rates start at $7 an hour, and the first five days are free.",
    includedTitle: "What our ecommerce customer service outsourcing covers.",
    showPricing: true,
    market: "ecommerce",
    parts: ["wismo", "email-support", "live-chat", "returns-and-exchanges", "reviews-and-social"],
    name: "Ecommerce support",
    navLabel: "Ecommerce support",
    href: "/services/ecommerce-support",
    summary:
      "Email, live chat, where-is-my-order, returns and reviews for online stores, run as one team inside your helpdesk and your Shopify, so a customer gets one answer whichever way they ask.",
    metaDescription:
      "Ecommerce customer service outsourcing: email, live chat, WISMO, returns and reviews by one team inside your Shopify and helpdesk. From $7 an hour.",
    icon: "storefront",
    image: {
      src: "/images/banner-ecommerce-support.webp",
      alt: "Two people in a small brand's packing room, one sealing a parcel at a table of tissue paper and boxes while the other checks an order on a laptop",
    },
    tileImage: {
      src: "/images/wismo-tile.webp",
      alt: "A fulfilment warehouse aisle with parcels on a conveyor",
    },
    metrics: [
      { value: "20 min", label: "Median first response across every channel" },
      { value: "Up to 30%", label: "WISMO tickets removed with proactive updates" },
      { value: "One team", label: "Orders, returns, chat and reviews with no handoffs between vendors" },
    ],
    scope: [
      {
        group: "Orders and delivery",
        items: [
          "Where is my order answered with the live tracking status, not a template",
          "Proactive delay alerts before the customer has to ask",
          "Carrier escalations, lost parcels and address changes chased to a resolution",
        ],
      },
      {
        group: "Email and live chat",
        items: [
          "Pre-purchase questions on sizing, stock and shipping that decide the sale",
          "Order edits, cancellations and discount codes applied inside your store",
          "Every reply in your voice guide, from the same named human agents every day",
        ],
      },
      {
        group: "Returns and exchanges",
        items: [
          "Return authorisations and labels issued inside your policy",
          "Exchange offers before refunds, so the revenue stays where it can",
          "Every return reason coded so merchandising can act on it",
        ],
      },
      {
        group: "Reviews and social",
        items: [
          "Product and marketplace reviews answered on your tone",
          "Instagram and Facebook DMs handled as support, not left to marketing",
          "A bad day caught before it becomes a public one",
        ],
      },
    ],
    approach: [
      {
        title: "One queue, one voice",
        body: "Every channel lands in your helpdesk and is answered by the same team from the same voice guide, so a customer who emails, then chats, then leaves a review meets one brand, not three vendors.",
      },
      {
        title: "Fix the drivers, not just the tickets",
        body: "Every ticket is tagged with why they wrote. Once a month you get the top drivers with a recommendation attached: a site fix, a policy change, an automation. Fewer tickets means fewer hours billed, and we would rather shrink the invoice.",
      },
      {
        title: "Peak is a slider",
        body: "Black Friday, a viral video, a delayed container. We staff up in days and back down after, with no severance and no idle seats in January.",
      },
    ],
    faq: [
      {
        q: "Do we have to buy all of it?",
        a: "No. Most stores start with the channel that hurts most, usually WISMO or email, and add live chat, returns and reviews as the team earns it. Every channel comes out of the same hours, so adding one is a conversation, not a new contract.",
      },
      {
        q: "Which stores and helpdesks do you work in?",
        a: "Shopify, WooCommerce, BigCommerce and Etsy on the store side. Gorgias, Zendesk, Freshdesk, Help Scout and plain Gmail or Outlook for the inbox. ParcelPanel and AfterShip for tracking. All of it inside your accounts as named human agents.",
      },
      {
        q: "Can you actually process refunds and edit orders?",
        a: "Yes, inside the policy you set. You define the limits, we work within them and bring anything outside to you with a recommendation. That is the difference between resolving a ticket and relaying it.",
      },
      supportCostFaq,
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "Outsource ecommerce customer service when the inbox has outgrown the people answering it.",
      best: [
        "Shopify, WooCommerce, BigCommerce and Etsy stores",
        "Brands that want email, chat, returns and reviews answered by one team",
        "Stores with peaks like Black Friday that need cover for weeks, not years",
      ],
    },
    related: [
      {
        title: "Only need the inbox?",
        body: "A named team owns your shared inbox and replies in your voice, with a 20 minute median first response.",
        href: "/services/email-support",
        label: "Email support outsourcing",
      },
      {
        title: "Only need chat?",
        body: "Chat staffed for the hours your traffic converts, evenings and weekends included.",
        href: "/services/live-chat",
        label: "Live chat outsourcing",
      },
      {
        title: "Need help behind the scenes too?",
        body: "Product uploads, catalog edits and price and stock changes, from the same hours as support.",
        href: "/services/ecommerce-virtual-assistant",
        label: "Ecommerce virtual assistant",
      },
    ],
    cta: {
      title: "Want the whole inbox handled?",
      body: "Book thirty minutes and send your last three months of tickets. We will tell you how they split across orders, returns, chat and reviews, and what one team to cover all of it costs.",
    },
    tools: ["Shopify", "WooCommerce", "BigCommerce", "Etsy", "Gorgias", "Zendesk", "Freshdesk", "Help Scout", "ParcelPanel", "AfterShip", "Gmail", "Outlook"],
    toolsNote:
      "Your Shopify, WooCommerce or BigCommerce admin, your Gorgias or Zendesk, your ParcelPanel or AfterShip. One team works across all of them as named human agents, so an order question, a return and a review get the same answer.",
    featured: true,
  },
  {
    slug: "wismo",
    seoTitle: "What Is WISMO? Meaning and How to Reduce It",
    h1: "What is WISMO? Where is my order, answered and reduced",
    intro:
      "WISMO stands for \u201cWhere is my order?\u201d. It is the message a customer sends when a parcel is late or the tracking is unclear, and it is often the biggest share of an ecommerce inbox. Our WISMO support answers these tickets in minutes with the live carrier status, then reduces them with proactive delay alerts.",
    includedTitle: "What our WISMO support includes.",
    showPricing: true,
    market: "ecommerce",
    parent: "ecommerce-support",
    name: "WISMO and order tracking",
    navLabel: "WISMO",
    href: "/services/wismo",
    summary:
      "Where is my order is usually half your inbox. We answer it in minutes, then remove it with proactive delay alerts and carrier escalations.",
    metaDescription:
      "WISMO means \u201cWhere is my order?\u201d. See why it fills ecommerce inboxes and how our team answers and reduces WISMO tickets, from $7 an hour.",
    icon: "package",
    image: {
      src: "/images/banner-wismo.webp",
      alt: "Cardboard parcels moving along a sorting conveyor in a fulfilment warehouse",
    },
    metrics: [
      { value: "Up to 30%", label: "WISMO deflection by month three" },
      { value: "Same day", label: "Carrier claims filed for lost parcels" },
      { value: "47%", label: "Median share of an inbox before we start" },
    ],
    scope: [
      {
        group: "Answering",
        items: [
          "Live carrier lookups instead of a pasted tracking link",
          "In-policy reship and refund calls without waiting on your team",
          "Address corrections and delivery reroutes while the parcel moves",
        ],
      },
      {
        group: "Preventing",
        items: [
          "Proactive delay emails sent before the customer thinks to ask",
          "Branded tracking page and post-purchase email sequence review",
          "Weekly carrier performance read by lane and service level",
        ],
      },
    ],
    approach: [
      {
        title: "Answer",
        body: "Every ticket gets a real status pulled live from the carrier, with a next step and a date the customer can plan around.",
      },
      {
        title: "Anticipate",
        body: "We watch shipments in transit and email customers about delays first. That is where most of the deflection comes from.",
      },
      {
        title: "Eliminate",
        body: "Carrier and lane data goes back to your ops team monthly, so the root causes get fixed instead of handled again next week.",
      },
    ],
    faq: [
      {
        q: "Which carriers and platforms do you work with?",
        a: "Shopify, WooCommerce and BigCommerce on the storefront side. USPS, UPS, FedEx, DHL, Royal Mail, Evri and most regional couriers on the delivery side, plus tracking tools like AfterShip and Shippo.",
      },
      {
        q: "Can you issue refunds or reships?",
        a: "Within limits you set. You define the policy and the value thresholds, we execute inside them, and anything outside comes to you with a recommendation attached.",
      },
      {
        q: "What does WISMO mean?",
        a: "WISMO is short for \u201cWhere is my order?\u201d. Stores use it for every ticket asking where a parcel is, whether it has shipped or why tracking has not moved.",
      },
      {
        q: "How do you reduce WISMO tickets?",
        a: "We watch shipments in transit and email customers about delays before they ask. Carrier and lane data goes to your ops team monthly, so the causes get fixed rather than answered again.",
      },
      supportCostFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "WISMO support is for online stores where order tracking questions fill the inbox.",
      best: [
        "Shopify, WooCommerce, BigCommerce and Etsy stores",
        "Brands shipping with USPS, UPS, FedEx, DHL, Royal Mail, Evri or regional couriers",
        "Teams whose week goes on tracking questions instead of growth",
      ],
    },
    related: [
      {
        title: "Want the whole inbox handled?",
        body: "Email, live chat, WISMO, returns and reviews run by one team inside your Shopify and helpdesk.",
        href: "/services/ecommerce-support",
        label: "Ecommerce customer service outsourcing",
      },
      {
        title: "Most WISMO arrives by email.",
        body: "A named team owns your shared inbox and replies in your voice.",
        href: "/services/email-support",
        label: "Email support outsourcing",
      },
      {
        title: "Or on chat, mid-checkout.",
        body: "Chat staffed for the hours your traffic converts, with delivery answers in seconds.",
        href: "/services/live-chat",
        label: "Live chat outsourcing",
      },
    ],
    cta: {
      title: "Want WISMO off your plate?",
      body: "Book thirty minutes. We will read your recent tracking tickets and come back with a deflection estimate.",
    },
    tools: ["Shopify", "WooCommerce", "BigCommerce", "Etsy", "ParcelPanel", "AfterShip", "Gorgias", "Zendesk", "Gmail", "Outlook"],
    toolsNote:
      "Your Shopify orders, your ParcelPanel or AfterShip tracking, your Gorgias or Zendesk inbox. Every reply carries the live tracking status because we answer from inside the tools that hold it.",
    featured: true,
  },
  {
    slug: "email-support",
    seoTitle: "Email Support Outsourcing Services",
    h1: "Email support outsourcing, in your brand's voice",
    intro:
      "Zulaiz provides email support outsourcing for ecommerce brands and online businesses. A named team owns your shared inbox: triage, replies, escalations and reporting, in a voice that sounds like your own team. Median first response is 20 minutes, rates start at $7 an hour, and the first five days are free.",
    includedTitle: "What our email support outsourcing includes.",
    showPricing: true,
    market: "everyone",
    name: "Email support",
    navLabel: "Email support",
    href: "/services/email-support",
    summary:
      "A trained pod owns your shared inbox. Triage, replies, escalations and reporting, in a voice indistinguishable from your own team.",
    metaDescription:
      "Email support outsourcing for ecommerce brands. A named team owns your shared inbox and replies in your voice, with a 20 minute median first response.",
    icon: "envelope",
    image: {
      src: "/images/banner-email-support.webp",
      alt: "Three support specialists at spaced desks in a sunlit open-plan office",
    },
    metrics: [
      { value: "20 min", label: "Median first response across accounts" },
      { value: "79%", label: "Tickets resolved in a single reply" },
      { value: "4.8", label: "Average CSAT out of 5" },
    ],
    scope: [
      {
        group: "The team",
        items: [
          "Named human agents trained on your catalogue, policies and tone",
          "A team lead who owns quality and talks to you directly",
          "Weekly QA against a rubric you can read",
        ],
      },
      {
        group: "The setup",
        items: [
          "Helpdesk build or clean-up in Gorgias, Zendesk, Front or Help Scout",
          "Macro library written from your last 90 days of tickets",
          "Tagging taxonomy so you can see what customers actually complain about",
        ],
      },
    ],
    approach: [
      {
        title: "Audit",
        body: "We read 500 of your recent tickets, map the top contact drivers, and flag the ones that should not exist at all.",
      },
      {
        title: "Build",
        body: "Macros, tags, routing and a written voice guide get approved by you before a single live ticket is touched.",
      },
      {
        title: "Run",
        body: "Your pod works the queue to an agreed SLA and logs every fix that would prevent the next ticket like it.",
      },
    ],
    faq: [
      {
        q: "Do you use our helpdesk or your own?",
        a: "Yours. We work inside your instance as named users, so your history, your data and your reporting never move to a system you cannot audit.",
      },
      {
        q: "How do you keep replies on brand?",
        a: "We write a voice guide with you in the first week. Greetings, sign-offs, how much personality, what we never promise. A sample of replies is scored against it every week.",
      },
      supportStartFaq,
      supportCostFaq,
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "Outsource email support services when replies are slipping and hiring is slow.",
      best: [
        "Ecommerce brands on Gorgias, Zendesk, Freshdesk, Help Scout or plain Gmail",
        "Teams whose shared inbox has no clear owner",
        "Founders who still answer customer emails at night",
      ],
    },
    related: [
      {
        title: "Want chat covered too?",
        body: "Chat staffed for the hours your traffic converts, from the same hours as email.",
        href: "/services/live-chat",
        label: "Live chat outsourcing",
      },
      {
        title: "Run an online store?",
        body: "Email, chat, WISMO, returns and reviews as one team inside your Shopify.",
        href: "/services/ecommerce-support",
        label: "Ecommerce customer service outsourcing",
      },
      {
        title: "Most of your inbox is order tracking?",
        body: "We answer where-is-my-order in minutes, then reduce it with proactive delay alerts.",
        href: "/services/wismo",
        label: "WISMO support",
      },
    ],
    cta: {
      title: "Want your inbox handled properly?",
      body: "Book thirty minutes. We will read 500 of your recent tickets and come back with a pod size and a number.",
    },
    tools: ["Gorgias", "Freshdesk", "Zendesk", "Help Scout", "Gmail", "Outlook", "Slack", "WhatsApp"],
    toolsNote:
      "Your helpdesk, your shared inbox, your macros. We log in as named human agents in Gorgias, Zendesk, Freshdesk, Help Scout or plain Gmail and Outlook, so every reply stays in your history.",
    featured: true,
  },
  {
    slug: "live-chat",
    seoTitle: "Live Chat Outsourcing & Support Services",
    h1: "Live chat outsourcing for the hours that sell",
    intro:
      "Zulaiz offers live chat outsourcing for online stores and service businesses. We staff your chat during the hours your traffic converts, evenings and weekends included, and answer the sizing, stock and delivery questions that decide whether someone buys. Median pickup is 22 seconds, and rates start at $7 an hour.",
    includedTitle: "What our live chat outsourcing includes.",
    showPricing: true,
    market: "everyone",
    name: "Live chat",
    navLabel: "Live chat",
    href: "/services/live-chat",
    summary:
      "Staffed chat during the hours your traffic converts, answering the questions that decide whether someone buys, books or enrols.",
    metaDescription:
      "Live chat outsourcing for online stores. Chat staffed for the hours your traffic converts, evenings and weekends included, with a 22 second pickup.",
    icon: "chats",
    image: {
      src: "/images/banner-live-chat.webp",
      alt: "A shopper using their phone at a kitchen counter in the evening",
    },
    metrics: [
      { value: "22 sec", label: "Median pickup during staffed hours" },
      { value: "17.4%", label: "Lift in chat-assisted conversion" },
      { value: "3 to 4", label: "Concurrent chats per agent" },
    ],
    scope: [
      {
        group: "Coverage",
        items: [
          "Staffed across your peak hours, evenings and weekends included",
          "Proactive triggers on high-intent pages and stalled checkouts",
          "Escalation path to your team for anything outside policy",
        ],
      },
      {
        group: "Quality",
        items: [
          "Pre-sale guidance on sizing, fit, materials, stock and delivery windows",
          "Bot flow tuning so automation handles the repetitive share",
          "Handoff from bot to human without making the customer repeat themselves",
        ],
      },
    ],
    approach: [
      {
        title: "Cover",
        body: "We map traffic and conversion by hour, then staff the windows where a live human actually moves revenue.",
      },
      {
        title: "Convert",
        body: "Human agents work from a real product knowledge base, and are measured on resolution and assisted revenue rather than chat count.",
      },
      {
        title: "Compound",
        body: "Recurring questions become site copy, FAQ entries and bot flows, so the same chat does not happen a thousand more times.",
      },
    ],
    faq: [
      {
        q: "Can you cover nights and weekends?",
        a: "Yes. The team works to your time zone, so evenings, weekends and night cover are a staffing decision rather than an engineering project.",
      },
      {
        q: "Will your human agents actually know our products?",
        a: "Every human agent works from a knowledge base we build with your team, and new launches are briefed before they go live rather than after the first confused customer.",
      },
      supportStartFaq,
      supportCostFaq,
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "Outsource live chat support services when visitors ask questions nobody is there to answer.",
      best: [
        "Online stores where pre-sale questions decide the sale",
        "Brands with evening and weekend traffic",
        "Teams on Gorgias, Zendesk, Freshdesk, Help Scout or Intercom",
      ],
    },
    related: [
      {
        title: "Want email covered too?",
        body: "A named team owns your shared inbox and replies in your voice, from the same hours.",
        href: "/services/email-support",
        label: "Email support outsourcing",
      },
      {
        title: "Run an online store?",
        body: "Email, chat, WISMO, returns and reviews as one team inside your Shopify.",
        href: "/services/ecommerce-support",
        label: "Ecommerce customer service outsourcing",
      },
      {
        title: "Short-term rental host?",
        body: "Airbnb, Booking.com, Vrbo and Expedia messages from inquiry to checkout.",
        href: "/services/guest-communication",
        label: "Guest communication for rental hosts",
      },
    ],
    cta: {
      title: "Want chat staffed when it actually matters?",
      body: "Book thirty minutes. We will map your traffic by hour and tell you which windows are worth covering.",
    },
    tools: ["Gorgias", "Zendesk", "Freshdesk", "Help Scout", "Intercom", "Shopify", "Slack", "WhatsApp"],
    toolsNote:
      "The chat widget stays yours. We staff Gorgias, Zendesk, Freshdesk, Help Scout or Intercom under named logins for each human agent, and hand off in Slack or WhatsApp when a conversation needs an owner.",
    featured: true,
  },
  {
    slug: "returns-and-exchanges",
    market: "ecommerce",
    parent: "ecommerce-support",
    name: "Returns and exchanges",
    navLabel: "Returns",
    href: "/services#returns-and-exchanges",
    summary:
      "Return authorisations, labels, exchange offers and refunds handled inside your policy, with every reason coded so merchandising can act on it.",
    icon: "arrows",
    metrics: [],
    scope: [],
    approach: [],
    faq: [],
    featured: false,
  },
  {
    slug: "guest-communication",
    seoTitle: "Short-Term Rental Guest Communication Service",
    h1: "Short-term rental guest communication, inquiry to checkout",
    intro:
      "Zulaiz handles short-term rental guest communication for Airbnb, Booking.com, Vrbo and Expedia hosts. Named human agents answer every message from first inquiry to checkout inside your PMS, send check-in details on time, coordinate cleaners and protect your reviews. Rates start at $7 an hour, and the first five days are free.",
    includedTitle: "What our short-term rental guest communication covers.",
    showPricing: true,
    market: "rentals",
    name: "Guest communication",
    navLabel: "Guest communication",
    href: "/services/guest-communication",
    summary:
      "Airbnb, Booking.com, Vrbo and Expedia messages from first enquiry to checkout, with review protection and cleaning coordination in between.",
    metaDescription:
      "Short-term rental guest communication for Airbnb, Booking.com, Vrbo and Expedia hosts. Inquiry to checkout, inside your PMS. From $7 an hour.",
    icon: "house",
    image: {
      src: "/images/banner-guest-communication.webp",
      alt: "The entry hall of a bright rental apartment, with a welcome card, a bowl of fruit, keys and a phone on a wooden table and the front door open to morning light",
    },
    metrics: [
      { value: "Each stay", label: "Check-in details, house rules and checkout reminders sent on time" },
      { value: "In policy", label: "Refund and early checkout decisions made without waiting on you" },
      { value: "One inbox", label: "Airbnb, Booking.com, Vrbo and Expedia answered from your PMS" },
    ],
    scope: [
      {
        group: "Before they book",
        items: [
          "Enquiries answered inside the hour that keeps your response rate up",
          "Availability, pricing, pets, parking and house rules explained per listing",
          "Special requests checked with you and confirmed to the guest",
        ],
      },
      {
        group: "During the stay",
        items: [
          "Check-in instructions, Wi-Fi and appliance questions handled from the house manual",
          "Problems escalated to your cleaner, handyman or co-host with the detail they need",
          "Noise, party and late checkout situations handled to your rules",
        ],
      },
      {
        group: "After checkout",
        items: [
          "Review requests and replies, including the difficult ones",
          "Damage and lost property documented and raised within the platform windows",
          "Cleaning confirmed and the next arrival's details sent",
        ],
      },
    ],
    approach: [
      {
        title: "Learn the property",
        body: "A house manual per listing before the first message: the lockbox, the parking, the boiler that needs a reset. Guests ask the same twelve things and every answer should be right the first time.",
      },
      {
        title: "Answer inside your PMS",
        body: "Guesty, Hostaway, Smoobu, Lodgify or Hospitable, with every channel already in one inbox. We work there as named human agents, so the platform's response-rate clock is answered on time and every thread stays on your record.",
      },
      {
        title: "Protect the review",
        body: "Most bad reviews are a slow reply during the stay, not a bad property. Issues get a fast acknowledgement and a real escalation, and every review gets an answer on your tone.",
      },
    ],
    faq: [
      {
        q: "Which platforms do you work in?",
        a: "Guesty, Hostaway, Smoobu, Lodgify, Hospitable and Kross Booking on the PMS side, with Airbnb, Booking.com, Vrbo and Expedia threads inside them. Direct bookings by email or WhatsApp are covered too. All of it inside your accounts, nothing moved to a system of ours.",
      },
      {
        q: "Can you cover a 2am message?",
        a: "Extended hours cover evenings and weekends on the Full time package. True around-the-clock cover needs agents rotating through the night and is quoted rather than listed, as on the pricing page.",
      },
      {
        q: "Do you coordinate cleaners and maintenance?",
        a: "Yes, with the contacts you give us. We message them, confirm the job is done and tell the guest, and anything that needs money spent comes to you first.",
      },
      supportCostFaq,
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "Guest communication is for hosts and property managers who cannot answer every message on time.",
      best: [
        "Airbnb, Booking.com, Vrbo and Expedia hosts",
        "Property managers on Guesty, Hostaway, Smoobu, Lodgify or Hospitable",
        "Hosts whose response rate or reviews suffer from slow replies",
      ],
    },
    related: [
      {
        title: "Listings need updating too?",
        body: "Rental listing updates, calendar sync checks and photo swaps across channels, from the same hours.",
        href: "/services/virtual-assistance",
        label: "Virtual assistant services",
      },
      {
        title: "Guests write by email?",
        body: "A named team owns your shared inbox and replies in your voice.",
        href: "/services/email-support",
        label: "Email support outsourcing",
      },
      {
        title: "Chat on your booking site?",
        body: "Chat staffed for the hours your visitors are deciding.",
        href: "/services/live-chat",
        label: "Live chat outsourcing",
      },
    ],
    cta: {
      title: "Want your guest inbox handled?",
      body: "Book thirty minutes. We will read a month of your guest threads and tell you how many were check-in questions a better house manual would have answered, and how many needed a person.",
    },
    tools: ["Guesty", "Hostaway", "Smoobu", "Lodgify", "Hospitable", "Airbnb", "Booking.com", "Expedia", "WhatsApp", "Gmail"],
    toolsNote:
      "Your Guesty, Hostaway, Smoobu, Lodgify or Hospitable inbox, with the Airbnb, Booking.com and Expedia threads inside it. We work as named human agents in your account, so every guest message and every reply stays on your record.",
    featured: true,
  },
  {
    slug: "student-support",
    seoTitle: "Student Support for Online Course Creators",
    market: "courses",
    name: "Student and member support",
    navLabel: "Student support",
    href: "/services/student-support",
    summary:
      "Enrolment questions, login and access problems, and in-policy refund requests for coaches and course platforms, handled before a stuck student gives up.",
    metaDescription:
      "Student support for coaches and course platforms: enrolment, access problems and refund requests answered inside Teachable, Kajabi, Thinkific or Skool.",
    icon: "graduation",
    image: {
      src: "/images/banner-student-support.webp",
      alt: "A student working through an online course at a kitchen table at night",
    },
    metrics: [
      { value: "Same day", label: "Access and login problems cleared" },
      { value: "In policy", label: "Refund decisions made without waiting on you" },
      { value: "Every launch", label: "Cohort and launch weeks staffed up" },
    ],
    scope: [
      {
        group: "Before they enrol",
        items: [
          "Course content, prerequisites and format questions answered properly",
          "Pricing, payment plan and bundle queries",
          "Cohort dates, time zones and what happens if they fall behind",
        ],
      },
      {
        group: "After they enrol",
        items: [
          "Login, access and video playback problems fixed or escalated same day",
          "Refund and cancellation requests handled inside the window you set",
          "Community moderation in Circle, Discord or Slack to your house rules",
        ],
      },
    ],
    approach: [
      {
        title: "Learn the curriculum",
        body: "Our human agents take the course themselves before answering a single ticket. You cannot answer a question about module four without having seen module four.",
      },
      {
        title: "Clear the blockers",
        body: "Most student tickets are access, not curriculum. We fix what we can inside your platform and escalate the rest with the detail your developer actually needs.",
      },
      {
        title: "Protect the cohort",
        body: "Launch weeks and cohort starts are where the volume lands. We staff those in advance rather than discovering them on the day.",
      },
    ],
    faq: [
      {
        q: "Which platforms do you work in?",
        a: "Teachable, Thinkific, Kajabi, Skool, Podia and Circle, plus Calendly and Zoom for anything with live sessions. As with every other service we work inside your account as named users, so nothing moves to a system you cannot audit.",
      },
      {
        q: "Can you approve refunds?",
        a: "Inside the window and the reasons you set. You define the policy, we execute it, and anything outside comes to you with a recommendation rather than sitting in the queue.",
      },
    ],
    cta: {
      title: "Want your student inbox handled?",
      body: "Book thirty minutes. We will read your recent student tickets and tell you how much of it is access rather than curriculum.",
    },
    tools: ["Teachable", "Thinkific", "Kajabi", "Skool", "Circle", "Discord", "Calendly", "Zoom", "Gmail", "Slack"],
    toolsNote:
      "Your Teachable, Thinkific, Kajabi or Skool admin, your Circle or Discord community, your Calendly and Zoom. We work as named team members inside them, so students never meet a third-party ticket system.",
    featured: true,
  },
  {
    slug: "reviews-and-social",
    market: "ecommerce",
    parent: "ecommerce-support",
    name: "Reviews and social",
    navLabel: "Reviews and social",
    href: "/services#reviews-and-social",
    summary:
      "Product reviews, marketplace messages and Instagram DMs answered on your tone and escalation rules, before a bad day becomes a public one.",
    icon: "star",
    metrics: [],
    scope: [],
    approach: [],
    faq: [],
    featured: false,
  },
  {
    /*
      The store back office: products, prices, stock, orders and reports.
      Ecommerce support is the customer-facing side; Virtual Assistance is
      general admin for any business. This page sits between the two.
    */
    slug: "ecommerce-virtual-assistant",
    seoTitle: "Ecommerce Virtual Assistant Services",
    h1: "Ecommerce virtual assistant for your store's back office",
    intro:
      "Hire an ecommerce virtual assistant from Zulaiz for the store work that never reaches the top of your list. A named assistant handles product uploads, catalog edits, price and stock changes, order edits and supplier research inside your Shopify, WooCommerce, BigCommerce or Etsy admin, with a written handover every day. Rates start at $7 an hour.",
    includedTitle: "What our ecommerce virtual assistant does.",
    howTitle: "How it works.",
    showPricing: true,
    market: "ecommerce",
    placement: { home: false },
    name: "Ecommerce virtual assistant",
    navLabel: "Ecommerce virtual assistant",
    href: "/services/ecommerce-virtual-assistant",
    summary:
      "Product uploads, catalog edits, price and stock changes, order edits and store reports, done by a named assistant inside your store admin.",
    metaDescription:
      "Ecommerce virtual assistant services for Shopify, WooCommerce and Etsy stores. Product uploads, price and stock changes and order edits, from $7 an hour.",
    icon: "storefront",
    image: {
      src: "/images/banner-ecommerce-support.webp",
      alt: "Two people in a small brand's packing room, one sealing a parcel while the other updates the store on a laptop",
    },
    metrics: [
      { value: "Daily", label: "Written handover of what got done and what is waiting" },
      { value: "2 days", label: "From first call to the first task list" },
      { value: "$7/hr", label: "Starting rate, on the same packages as every other service" },
    ],
    scope: [
      {
        group: "Products and catalogue",
        items: [
          "Product uploads and catalog edits in Shopify, WooCommerce, BigCommerce or Etsy",
          "Price and stock changes made on the day you need them",
          "Product data cleaned up, deduplicated and checked against the source",
        ],
      },
      {
        group: "Orders",
        items: [
          "Order edits, cancellations and discount codes applied inside your store",
          "Records moved between your store, your spreadsheets and your CRM",
        ],
      },
      {
        group: "Reports and research",
        items: [
          "Weekly sales and stock reports refreshed on the day you expect them",
          "Supplier, competitor and pricing research written up with sources",
        ],
      },
      {
        group: "Books",
        items: [
          "Invoices logged and expenses coded in QuickBooks or Xero, ready for your accountant",
        ],
      },
    ],
    approach: [
      {
        title: "Start with the list",
        body: "The first call is spent writing down the recurring store work: what, how often, where it lives and what done looks like. Each task gets a short procedure before anyone touches it.",
      },
      {
        title: "Work in your store",
        body: "Named logins with the least access needed, inside your own store admin, spreadsheets and accounting tools. Nothing is copied into a tool of ours.",
      },
      {
        title: "Report every day",
        body: "A short written handover at the end of each day: what got done, what is blocked, what needs a decision from you.",
      },
    ],
    faq: [
      {
        q: "How is this different from your ecommerce customer support?",
        a: "Support faces your customers: email, chat, order tracking and returns. An ecommerce virtual assistant works behind the scenes on your store: products, prices, stock, orders and reports. Both come out of the same hours, so you can split a week between them.",
      },
      {
        q: "Which platforms do you work in?",
        a: "Shopify, WooCommerce, BigCommerce and Etsy, plus Google Sheets, Excel, Airtable, QuickBooks and Xero. We work inside your accounts as named users.",
      },
      {
        q: "How do you handle access and sensitive data?",
        a: "Named logins per assistant, never shared credentials, and only the access the task needs. Two-factor stays on your devices. Every assistant is under a signed confidentiality agreement, and access is removed the day an engagement ends.",
      },
      {
        q: "How soon can an assistant start?",
        a: "About two days from the first call to the first task list.",
      },
      supportCostFaq,
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "A virtual assistant for ecommerce suits stores whose back office keeps falling behind.",
      best: [
        "Shopify, WooCommerce, BigCommerce and Etsy stores",
        "Founders who still upload products and change prices themselves",
        "Stores adding products or running sales faster than the catalogue keeps up",
      ],
    },
    related: [
      {
        title: "Need general admin instead?",
        body: "Data entry, spreadsheets, inbox and calendar, and research for any kind of business.",
        href: "/services/virtual-assistance",
        label: "Virtual assistant services",
      },
      {
        title: "Customers need answers too?",
        body: "Email, live chat, WISMO, returns and reviews by one team inside your Shopify and helpdesk.",
        href: "/services/ecommerce-support",
        label: "Ecommerce customer service outsourcing",
      },
    ],
    tools: ["Shopify", "WooCommerce", "BigCommerce", "Etsy", "Google Sheets", "Excel", "Airtable", "QuickBooks", "Xero"],
    toolsNote:
      "Your Shopify, WooCommerce, BigCommerce or Etsy admin, your Sheets, Excel or Airtable, your QuickBooks or Xero. We work inside them as named users, so the record of the work stays yours.",
    featured: true,
  },
  {
    slug: "virtual-assistance",
    seoTitle: "Virtual Assistant Services from $7 an Hour",
    h1: "Virtual assistant services for the admin you keep putting off",
    intro:
      "Zulaiz provides virtual assistant services for ecommerce brands, rental hosts, course creators and small businesses. A named assistant handles data entry, spreadsheets, inbox and calendar, store and listing updates, and research inside your own tools, with a written handover every day. Rates start at $7 an hour.",
    includedTitle: "What our virtual assistant services include.",
    showPricing: true,
    market: "everyone",
    name: "Virtual Assistance",
    navLabel: "Virtual Assistance",
    href: "/services/virtual-assistance",
    summary:
      "The daily admin that never makes it to the top of your list: data entry, spreadsheets, inbox and calendar, listing updates and research, done by a named assistant inside your own tools.",
    metaDescription:
      "Virtual assistant services for data entry, spreadsheets, inbox, calendar, store listings and research. Named assistants in your tools from $7 an hour.",
    icon: "clipboard",
    image: {
      src: "/images/banner-virtual-assistance.webp",
      alt: "A virtual assistant at a desk working through a spreadsheet on a laptop, with a calendar on a second screen",
    },
    metrics: [
      { value: "Daily", label: "Written handover of what got done and what is waiting" },
      { value: "2 days", label: "From first call to the first task list" },
      { value: "$7/hr", label: "Starting rate, on the same packages as every other service" },
    ],
    scope: [
      {
        group: "Data and spreadsheets",
        items: [
          "Data entry and clean-up in Sheets, Excel or Airtable, checked against the source",
          "Moving records between systems, CRM updates and deduplication",
          "Weekly reports and dashboards refreshed on the day you expect them",
        ],
      },
      {
        group: "Inbox and calendar",
        items: [
          "Your inbox triaged into reply, delegate and ignore, with drafts ready for the first pile",
          "Scheduling, rescheduling and confirmations across time zones",
          "Meeting notes and follow-ups sent the same day",
        ],
      },
      {
        group: "Store and listing admin",
        items: [
          "Product uploads, catalog edits, price and stock changes in Shopify or WooCommerce",
          "Rental listing updates, calendar sync checks and photo swaps across channels",
          "Course platform housekeeping: enrolments, coupons, drip schedules",
        ],
      },
      {
        group: "Research and lists",
        items: [
          "Supplier, competitor and pricing research written up with sources",
          "Prospect and partner lists built to your criteria and verified before you see them",
          "Invoices logged and expenses coded in QuickBooks or Xero, ready for your accountant",
        ],
      },
    ],
    approach: [
      {
        title: "Start with the list",
        body: "The first call is spent writing down the recurring work: what, how often, where it lives and what done looks like. Each task gets a short procedure before anyone touches it, so the second time is as good as the first.",
      },
      {
        title: "Work in your systems",
        body: "Named logins with the least access needed, your two-factor, your Sheets, your Notion. Nothing is copied into a tool of ours, so if we ever part ways nothing needs handing back.",
      },
      {
        title: "Report every day",
        body: "A short written handover at the end of each day: what got done, what is blocked, what needs a decision from you. Questions are batched rather than sent one at a time, so you are interrupted once, not twenty times.",
      },
    ],
    faq: [
      {
        q: "What will a virtual assistant not do?",
        a: "Anything that needs a professional sign-off or your money. We log invoices and code expenses, your accountant closes the books. We prepare payments, you approve them. We draft the reply, you send anything contractual. Everything else on a recurring admin list is fair game.",
      },
      {
        q: "How do you handle access and sensitive data?",
        a: "Named logins per assistant, never shared credentials, and only the access the task needs. Two-factor stays on your devices. Every assistant is under a signed confidentiality agreement, and access is removed the day an engagement ends.",
      },
      {
        q: "Can I mix support and admin hours?",
        a: "Yes. Virtual Assistance hours come out of the same Part time, Standard or Full time package as support, so a brand can split a week between the inbox and the back office and change the split as the month goes.",
      },
      {
        q: "How soon can an assistant start?",
        a: "About two days from the first call to the first task list. The first call is spent writing down the recurring work, and each task gets a short procedure before anyone touches it.",
      },
      supportTrialFaq,
    ],
    fit: {
      title: "Who it is for.",
      lead: "Virtual assistant services suit anyone with recurring admin and no time for it.",
      best: [
        "Small businesses whose data entry and spreadsheets keep slipping",
        "Rental hosts and course creators with listing and platform housekeeping",
        "Founders whose inbox, calendar and spreadsheets keep slipping",
      ],
    },
    cta: {
      title: "Got a list of things you keep not getting to?",
      body: "Send it over or book thirty minutes. We will tell you which of it we can take, how many hours it needs and what it costs, in writing, before you commit to anything.",
    },
    related: [
      {
        title: "Notary or signing agent?",
        body: "There is a page written for you: Notary Cafe, SnapDocs and Pavaso profiles kept current, completion reports filed after every signing, and every appointment invoiced and logged.",
        href: "/services/notary-support",
        label: "Virtual Assistance for notaries",
      },
      {
        title: "Real estate agent?",
        body: "There is a page for you too: listings entered and kept current on the MLS, leads followed up in your CRM, showings scheduled and every transaction's paperwork chased to the finish.",
        href: "/services/real-estate-support",
        label: "Virtual Assistance for real estate agents",
      },
      {
        title: "Run an online store?",
        body: "Product uploads, price and stock changes, order edits and store reports, done inside your store admin.",
        href: "/services/ecommerce-virtual-assistant",
        label: "Ecommerce virtual assistant",
      },
      {
        title: "Customers need answers too?",
        body: "Email, chat, WISMO, returns and reviews as one team, from the same hours as admin.",
        href: "/services/ecommerce-support",
        label: "Ecommerce customer service outsourcing",
      },
    ],
    tools: ["Google Sheets", "Google Docs", "Gmail", "Excel", "Outlook", "Notion", "Airtable", "Trello", "Asana", "ClickUp", "Shopify", "HubSpot", "QuickBooks", "Xero"],
    toolsNote:
      "Your Sheets and Docs, your Excel and Outlook, your Notion, Airtable, Trello or Asana boards, your Shopify admin, your HubSpot, your QuickBooks or Xero. We work inside them as named users, so the record of the work stays yours.",
    featured: true,
  },
  {
    slug: "notary-support",
    seoTitle: "Virtual Assistant for Notary Signing Agents",
    market: "notaries",
    placement: { home: false, footer: false },
    name: "Virtual Assistance for Notaries and Signing Agents",
    navLabel: "Notaries and signing agents",
    href: "/services/notary-support",
    summary:
      "The admin between signings, handled by a named human assistant: your Notary Cafe, SnapDocs and Pavaso profiles kept current, completion reports filed after every signing, and every appointment invoiced and logged.",
    metaDescription:
      "Virtual assistant for notary signing agents: Notary Cafe, SnapDocs and Pavaso profiles, completion reports and invoicing handled. From $6 an hour.",
    icon: "signature",
    image: {
      src: "/images/banner-notary-support.webp",
      alt: "A mobile notary's car parked outside a house at golden hour, a leather folio of signed documents, a stamp, a pen and a phone on the passenger seat",
    },
    metrics: [
      { value: "Same day", label: "Completion reports filed after every signing" },
      { value: "2 days", label: "From first call to your first task list" },
    ],
    scope: [
      {
        group: "Signing platform profiles",
        items: [
          "Notary Cafe, SnapDocs and Pavaso profiles kept current: availability, coverage area and fees",
          "Commission, E&O, background check and certification dates tracked and renewed before they lapse",
          "New platform sign-ups completed with your documents, so you appear where the orders are",
        ],
      },
      {
        group: "Completion reports",
        items: [
          "Completion confirmations submitted to the platform or the hiring party after every signing",
          "Tracking numbers, drop-off times and signing notes recorded where the hiring party expects them",
          "Missing or rejected reports chased the same day, before they hold up your fee",
        ],
      },
      {
        group: "Invoicing and payment logging",
        items: [
          "Every signing invoiced to the client or signing service within 24 hours, at your fee schedule",
          "Payments logged against invoices, and overdue fees chased on a schedule you approve",
          "Mileage, fees and expenses recorded in QuickBooks, Xero or a sheet, ready for your accountant",
        ],
      },
    ],
    approach: [
      {
        title: "Start with your platforms",
        body: "The first call lists every platform you are on, the fee schedule you work to and the documents each one asks for. Your assistant gets a named login where the platform allows it and a written procedure per platform before touching anything.",
      },
      {
        title: "Work the trail after each signing",
        body: "Every signing leaves the same three things behind: a completion report, an invoice and a payment to watch for. Your assistant clears that trail every working day, so you finish one signing and drive to the next.",
      },
      {
        title: "Report every week",
        body: "A short written note each week: signings invoiced, fees outstanding, profiles renewed, dates coming up. Questions are batched, so you are interrupted once, not between every appointment.",
      },
    ],
    faq: [
      {
        q: "Which platforms do you work in?",
        a: "Notary Cafe, SnapDocs and Pavaso for profiles and completion reports, plus whatever the agencies you work with use for confirmations. Invoicing and payments in QuickBooks, Xero, Notary Gadget or a shared sheet, whichever you already run.",
      },
      {
        q: "Do you handle the documents themselves?",
        a: "No. Documents stay with you, and nothing from a signer's file is ever copied into a tool of ours. The assistant works the administrative trail around a signing: profiles, reports, invoices and payment logs.",
      },
      {
        q: "How do you access my platform accounts safely?",
        a: "Where a platform supports team or delegate access, your assistant gets a named login with the least access needed. Where it does not, we agree in writing what is shared and how, two-factor stays on your device, and access is removed the day an engagement ends.",
      },
    ],
    cta: {
      title: "Want the admin between signings handled?",
      body: "Book thirty minutes and tell us which platforms you are on and how many signings you do a week. We will come back with the hours it needs and what it costs, in writing.",
    },
    pricing: {
      rate: "$6",
      unit: "an hour",
      intro: "The same three packages as every other service, at a flat $6 an hour. Hours flex month to month, and the first five days are free if you would rather try it before committing.",
      note: "Prices exclude tax. Three month initial term, then rolling monthly with 30 days notice, and you can move between the three at any point.",
      tiers: [
        {
          name: "Part time",
          monthly: "$240",
          measure: "10 hours a week",
          equivalent: "40 hours a month",
          suits: "One signing agent doing a handful of appointments a week.",
        },
        {
          name: "Standard",
          monthly: "$480",
          measure: "20 hours a week",
          equivalent: "80 hours a month",
          badge: "Most sold",
          featured: true,
          suits: "A busy solo agent, or two agents sharing one assistant.",
        },
        {
          name: "Full time",
          monthly: "$960",
          measure: "40 hours a week",
          equivalent: "160 hours a month",
          suits: "A signing service running a roster of notaries.",
        },
      ],
    },
    tools: ["Notary Cafe", "SnapDocs", "Pavaso", "Notary Gadget", "QuickBooks", "Xero", "Google Sheets", "Google Docs", "Gmail", "Outlook"],
    toolsNote:
      "Your Notary Cafe, SnapDocs and Pavaso profiles, your QuickBooks or Xero, your Sheets and your inbox. Your assistant works inside them as a named user, so the record of every signing stays yours.",
    featured: true,
  },
  {
    slug: "real-estate-support",
    seoTitle: "Virtual Assistant for Real Estate Agents",
    market: "realestate",
    placement: { home: false, footer: false },
    name: "Virtual Assistance for Real Estate Agents",
    navLabel: "Real estate agents",
    href: "/services/real-estate-support",
    summary:
      "The admin between showings, handled by a named human assistant: listings entered and kept current on the MLS, leads followed up in your CRM, showings scheduled, and every transaction's paperwork chased to the finish.",
    metaDescription:
      "Virtual assistant for real estate agents: MLS listings kept current, CRM follow-ups, showings scheduled and transaction paperwork chased. From $7 an hour.",
    icon: "key",
    image: {
      src: "/images/banner-real-estate-support.webp",
      alt: "A real estate agent's open car boot at the kerb outside a listed house at golden hour, with a folded for-sale sign, flyers, a lockbox and a tablet inside",
    },
    metrics: [
      { value: "Same day", label: "Listing changes, price updates and new photos live on the MLS" },
      { value: "$7/hr", label: "Starting rate, on the same packages as every other service" },
      { value: "2 days", label: "From first call to your first task list" },
    ],
    scope: [
      {
        group: "Listings and the MLS",
        items: [
          "New listings entered on your MLS with photos ordered, descriptions written to your voice and every field checked",
          "Price changes, status updates and open house times posted the day you decide them",
          "Zillow, Realtor.com and your own site kept in step with the MLS",
        ],
      },
      {
        group: "Leads and follow-up",
        items: [
          "Every new lead logged in Follow Up Boss, kvCORE or Lofty and answered inside the hour it arrives",
          "Follow-up sequences, past-client check-ins and review requests sent on the schedule you set",
          "Your database cleaned: duplicates merged, stale contacts tagged, birthdays and anniversaries in the calendar",
        ],
      },
      {
        group: "Showings and calendar",
        items: [
          "Showings booked and confirmed through ShowingTime or by phone, with feedback collected after each one",
          "Open houses prepared: sign-in sheets, flyers, neighbour invitations and the follow-up afterwards",
          "Your calendar kept honest, with drive time between appointments and reminders the night before",
        ],
      },
      {
        group: "Transactions and paperwork",
        items: [
          "Contracts, disclosures and addenda sent for signature in DocuSign or Dotloop and chased until they are back",
          "Every deadline in the contract on a shared timeline, with reminders to you and the other side",
          "The file kept complete in SkySlope or Dotloop so your broker's compliance review passes first time",
        ],
      },
    ],
    approach: [
      {
        title: "Start with your systems",
        body: "The first call lists your MLS, your CRM, your transaction platform and how you like a listing written. Your assistant gets a named login where the platform allows it and a written procedure per task before touching anything.",
      },
      {
        title: "Work the day around your appointments",
        body: "Listings, leads and paperwork move while you are in the car or at a showing. Your assistant clears the queue every working day, and anything that needs your decision comes as one batched message, not a call between appointments.",
      },
      {
        title: "Report every week",
        body: "A short written note each week: listings updated, leads answered and where they sit, deadlines coming up, documents still out for signature. Nothing about your business lives only in someone's head.",
      },
    ],
    faq: [
      {
        q: "Which tools do you work in?",
        a: "Follow Up Boss, kvCORE and Lofty for the CRM. Dotloop and SkySlope for transactions, DocuSign for signatures, ShowingTime for showings, and whatever MLS your board uses. Marketing in Mailchimp or your own system. All of it inside your accounts as a named user.",
      },
      {
        q: "Can you enter listings on the MLS for me?",
        a: "Where your MLS allows an assistant login or a licensed assistant, yes, with you reviewing before anything goes live. Where it does not, we prepare every field, photo and description so the entry takes you five minutes instead of an hour.",
      },
      {
        q: "Do you deal with lenders or mortgage paperwork?",
        a: "No. We work the agent's own admin: listings, leads, showings and the contract paperwork you are responsible for. Anything on the financing side stays with the buyer's lender and is not something we handle.",
      },
      {
        q: "Will you talk to my clients?",
        a: "As much or as little as you like. Some agents want every showing confirmation and follow-up to come from the assistant under your name; others want us to prepare and let you send. Either way, the voice guide we write together decides how it sounds.",
      },
    ],
    cta: {
      title: "Want the admin between showings handled?",
      body: "Book thirty minutes and tell us how many active listings and open transactions you carry. We will come back with the hours it needs and what it costs, in writing.",
    },
    tools: ["Follow Up Boss", "kvCORE", "Lofty", "Zillow", "ShowingTime", "Dotloop", "SkySlope", "DocuSign", "Mailchimp", "Google Sheets", "Gmail", "Calendly"],
    toolsNote:
      "Your MLS, your Follow Up Boss or kvCORE, your Dotloop or SkySlope, your DocuSign, your inbox and calendar. Your assistant works inside them as a named user, so every listing, lead and file stays on your record.",
    featured: true,
  },
];

export const featuredServices = services.filter((s) => s.featured);
export const additionalServices = services.filter((s) => !s.featured);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug && s.featured);
}

export const outreachMarket = markets.find((m) => m.id === "outreach")!;
/* Customer support and virtual assistance: everything that is not outreach. */
export const otherMarkets = markets.filter((m) => m.id !== "outreach");

/* The top-level services of a group, in data order: every service in that
   market that is not a part of something else. */
export function doorsFor(market: Market): Service[] {
  return services.filter((s) => s.market === market.id && !s.parent);
}

/* A bundle's parts in its declared order. Empty for a service without any. */
export function partsOf(service: Service): Service[] {
  return (service.parts ?? []).map((slug) => services.find((s) => s.slug === slug)!);
}

/*
  The services menu, shared by the header dropdown, the mobile menu and the
  footer. Outreach first.
  Customer support and virtual assistance sit under "Other services", with
  the support pricing page, the only place the hourly rate is published.
*/
export type MenuItem = {
  href: string;
  label: string;
  icon?: Service["icon"];
  parts?: Service[];
  /* False keeps a niche page out of the footer, as its placement says. */
  footer?: boolean;
};
export type MenuGroup = { label: string; items: MenuItem[] };

export function menuGroups(): MenuGroup[] {
  return [
    {
      label: "B2B outreach",
      items: [
        ...doorsFor(outreachMarket).map((d) => ({ href: d.href, label: d.navLabel, icon: d.icon })),
      ],
    },
    {
      label: "Other services",
      items: [
        ...otherMarkets.flatMap((m) =>
          doorsFor(m).map((d) => ({
            href: d.href,
            label: d.navLabel,
            icon: d.icon,
            parts: partsOf(d),
            footer: d.placement?.footer !== false,
          })),
        ),
        { href: "/pricing", label: "Support pricing", icon: "tag" as const },
      ],
    },
  ];
}

export const headlineStats = [
  { value: "20 min", label: "Median first response" },
  { value: "4.8", label: "Average CSAT out of 5" },
  { value: "Up to 30%", label: "WISMO tickets deflected" },
  { value: "2 days", label: "Kickoff to live queue" },
];

/* Verb labels, not "Step 1 / Step 2". */
export const onboarding = [
  {
    title: "Discovery call",
    body: "Thirty minutes on volume, channels, tooling and the tickets that keep you up at night. You leave with a staffing and cost estimate whether or not you hire us.",
  },
  {
    title: "Ticket audit",
    body: "We read your recent history and return a written plan: pod size, coverage hours, SLAs, and the deflection we think is realistic for your catalogue.",
  },
  {
    title: "Build and train",
    body: "Voice guide, macros, tagging, escalation rules and access. Your pod trains on your products and shadows your team before touching a live ticket.",
  },
  {
    title: "Go live and tune",
    body: "We take the queue and report weekly against SLA. Scale the pod up for peak, back down after, without you hiring or firing anyone.",
  },
];

export const differentiators = [
  {
    title: "A pod, not a call centre",
    body: "The same small team of named human agents every day. They learn your catalogue, your edge cases and your regulars, which is why quality holds when volume triples.",
  },
  {
    title: "We work inside your stack",
    body: "Your helpdesk, your Shopify, your returns platform, your data. Nothing migrates into a black box you cannot audit or take back, and everything we write for you stays yours.",
  },
  {
    title: "We would rather you booked fewer hours",
    body: "Every recurring driver we find becomes a site fix, a policy change or an automation. Fewer tickets means fewer hours billed, and we would rather shrink the invoice than protect it.",
  },
  {
    title: "Peak is a slider",
    body: "Black Friday, a viral video, a delayed container. We staff up in days and back down after, with no severance and no idle seats in January.",
  },
];

/*
  PLACEHOLDER, NOT IN USE. Invented quotes from invented people at invented
  companies. The section that rendered these is disabled. Replace with real,
  permissioned quotes before re-enabling <Voices /> on the home page.
*/
export const testimonials = [
  {
    quote:
      "WISMO was 58% of our inbox and eating the whole ops week. Zulaiz took the queue in two weeks and had proactive delay emails live by month two. It sits at 19% now.",
    name: "Priya Raghunathan",
    role: "Head of Operations",
    company: "Marden Supply",
    seed: "zulaiz-testimonial-priya",
  },
  {
    quote:
      "First team that reads the ticket before answering it. Our CSAT went from 3.9 to 4.8 in a quarter.",
    name: "Marcus Delaney",
    role: "Founder",
    company: "Halstead Goods",
    seed: "zulaiz-testimonial-marcus",
  },
  {
    quote:
      "They cover nights and weekends, which is when half our chat volume actually happens. It paid for itself in the first quarter.",
    name: "Noor Haddad",
    role: "Ecommerce Director",
    company: "Vessel Skincare",
    seed: "zulaiz-testimonial-noor",
  },
];

/*
  The try-before-you-buy offer, quoted wherever pricing is discussed so the
  terms never drift: two hours a day for five working days, on any service,
  no card. It replaced a paid two-week pilot.
*/
export const trial = {
  title: "The first five days are free.",
  short: "Five free days",
  body: "Two hours a day for five working days, on any service, with no card and nothing to sign. At the end you pick a package or walk away with the voice guide and macros we wrote.",
};

export const rate = {
  amount: "$7",
  unit: "an hour",
} as const;

export type Commitment = {
  name: string;
  monthly: string;
  measure: string;
  equivalent: string;
  points: string[];
  suits: string;
  badge?: string;
  featured?: boolean;
};

/*
  Two rates on a four week month, so every figure is exact. Part time bills
  at $8: 10 hrs/wk = 40 hours = $320. Standard and Full time bill at $7:
  20 hrs/wk = 80 hours = $560, 40 hrs/wk = 160 hours = $1,120. No bonus
  hours; the step down in rate is what makes Standard the natural pick.
*/
export const commitments: Commitment[] = [
  {
    name: "Part time",
    monthly: "$320",
    measure: "10 hours a week",
    equivalent: "40 hours a month, at $8 an hour",
    points: [
      "Every channel we run",
      "Business hours in one time zone",
      "One named human agent",
    ],
    suits: "A first pair of hands for a queue that is still small.",
  },
  {
    name: "Standard",
    monthly: "$560",
    measure: "20 hours a week",
    equivalent: "80 hours a month, at $7 an hour",
    points: [
      "Every channel we run",
      "One named human agent who learns your catalogue",
      "The $7 rate starts here",
    ],
    suits: "The one most brands start on: twice the hours of Part time, at the lower rate.",
    badge: "Most sold",
    featured: true,
  },
  {
    name: "Full time",
    monthly: "$1,120",
    measure: "40 hours a week",
    equivalent: "160 hours a month, at $7 an hour",
    points: [
      "Every channel we run",
      "Extended hours, weekends included",
      "Named human agent plus a team lead",
    ],
    suits: "Daily cover for a queue that keeps moving after five.",
  },
];

/* Shown on the pricing page only, under the three commitments. */
export const ticketBundle = {
  name: "500 tickets",
  monthly: "$350",
  measure: "500 tickets a month",
  equivalent: "about 50 hours",
  body: "If you would rather think in tickets than hours, we price the queue instead of the clock. Anything over 500 bills at $7 an hour.",
};

/* No tiers, so this is what every hour includes regardless of commitment. */
export const included = [
  "Named human agents assigned to your brand, not a rotating pool or a bot",
  "We work inside your helpdesk, your Shopify and your returns platform",
  "Every ticket tagged with why they wrote, on a taxonomy built with you",
  "Hours you can split between support and admin, and re-split monthly",
  "The voice guide, macros and procedures we write are yours to keep, even if you leave",
  "Weekly QA against a rubric you can read",
  "Weekly reporting on volume, drivers, CSAT and backlog",
  "A monthly review of the contact drivers worth fixing upstream",
];

/* Shared by the contact page and the contact section on the home page. */
export const callExpectations = [
  "We read who you want to reach and ask about anything that is unclear",
  "You get 5 leads: name, job title, company, website, location and verified business email",
  "If you want more, we send a written quote at $7 per hour. Asking about customer support? Pick it in the form and we reply with hours and cost",
];

export const rateNotes = [
  {
    title: "Every channel, every package",
    body: "Email, live chat, WISMO, returns, guest messaging, student support and admin all come out of the same hours. There is no premium channel and nothing is gated behind a bigger plan.",
  },
  {
    title: "Hours flex month to month",
    body: "Forecast peak with us and add hours for the weeks you need them. Scale back after. You are not carrying a Black Friday headcount into January.",
  },
  {
    title: "One package, inbox and back office",
    body: "Support hours and Virtual Assistance hours come out of the same package. Split a week between the queue and the admin however you like, and change the split as the month goes.",
  },
  {
    title: "Start with five free days",
    body: "Two hours a day for five working days, on any service, with no card and nothing to sign. Then pick a package or walk away with everything we wrote.",
  },
  {
    title: "Why Part time costs a dollar more",
    body: "Ten hours a week carries the same onboarding, QA and reporting as forty, so it bills at $8 an hour. From 20 hours a week the rate drops to $7, which is why most brands start on Standard.",
  },
];

export const faqs = [
  {
    q: "How fast can we go live?",
    a: "Two days is typical for email and WISMO, covering the audit, voice guide, macros, access and training. Live chat usually follows a few days later, once the human agents are confident on the catalogue. If you are mid peak and need cover sooner, say so on the call and we will tell you honestly whether we can do it well.",
  },
  {
    q: "Is everything $7 an hour?",
    a: "Standard and Full time are. Part time is $8, because ten hours a week carries the same setup, QA and reporting as forty. Virtual Assistance for notaries and signing agents is $6 on every package and has its own page.",
  },
  {
    q: "Can we try it before committing?",
    a: "Yes, free. The first five days cost nothing: two hours a day on any service, no card and nothing to sign. At the end you pick a package or walk away with the voice guide and macros we wrote.",
  },
  {
    q: "What happens if we stop?",
    a: "You keep everything we built: the voice guide, the macro library, the tagging taxonomy and every written procedure, all of it already sitting in your own tools. Notice is 30 days after the initial three months, and nothing needs handing back because nothing ever left.",
  },
  {
    q: "Do Virtual Assistance hours cost the same?",
    a: "Yes. Admin work comes out of the same package as support, so you can split a week between the inbox and the back office and move the split as the month goes.",
  },
  {
    q: "Do we have to switch helpdesks?",
    a: "No. We work inside whatever you already run, including Gorgias, Zendesk, Front, Help Scout, Intercom and Re:amaze. If the setup is messy we will tell you what we would change, but switching is your call and never a condition.",
  },
  {
    q: "How is pricing calculated?",
    a: "Two rates. Part time, 10 hours a week, bills at $8 an hour. Standard and Full time, 20 and 40 hours a week, bill at $7. Every package includes every channel and the back office, the first five days are free, and you can move between the three at any point.",
  },
  {
    q: "Who actually answers our tickets?",
    a: "Named human agents assigned to your brand and nobody else's. Part time hours get one; past full time you get a pod of two to six plus a team lead. You meet them, you can reach them in Slack, and they do not rotate between accounts.",
  },
  {
    q: "What happens during peak season?",
    a: "We forecast with you in advance and staff up. Doubling or tripling a pod for eight weeks is routine, and it scales back down after without you carrying the cost into January.",
  },
  {
    q: "How do you handle our customer data?",
    a: "We work as named users in your systems under least privilege access, sign a DPA, and use SSO and two factor on every tool. We do not export customer data, and access is revoked the day a contract ends.",
  },
  {
    q: "Is there a long contract?",
    a: "A three month initial term so the team has time to learn your business properly, then rolling month to month with 30 days notice. Your hours can change every month inside that.",
  },
  {
    q: "What if quality slips?",
    a: "Every pod is scored against a QA rubric weekly and you see the results. If CSAT or SLA misses the agreed target for a month, we fix the staffing at our cost. That is written into the agreement.",
  },
];

/*
  Homepage logo strip. Brand marks in their own colours, served from
  /images/tools like the orbit on /services (Simple Icons files, plus the
  Zoom app icon). Each sits on a white chip so the dark ones stay legible in
  dark mode.
*/
export const integrations = [
  { name: "Shopify", logo: "/images/tools/shopify.svg" },
  { name: "WooCommerce", logo: "/images/tools/woo.svg" },
  { name: "BigCommerce", logo: "/images/tools/bigcommerce.svg" },
  { name: "Etsy", logo: "/images/tools/etsy.svg" },
  { name: "Zendesk", logo: "/images/tools/zendesk.svg" },
  { name: "Help Scout", logo: "/images/tools/helpscout.svg" },
  { name: "Intercom", logo: "/images/tools/intercom.svg" },
  { name: "Gmail", logo: "/images/tools/gmail.svg" },
  { name: "AfterShip", logo: "/images/tools/aftership.svg" },
  { name: "Airbnb", logo: "/images/tools/airbnb.svg" },
  { name: "Booking.com", logo: "/images/tools/bookingdotcom.svg" },
  { name: "Expedia", logo: "/images/tools/expedia.svg" },
  { name: "Trustpilot", logo: "/images/tools/trustpilot.svg" },
  { name: "Circle", logo: "/images/tools/circle.svg" },
  { name: "Calendly", logo: "/images/tools/calendly.svg" },
  { name: "Zoom", logo: "/images/tools/zoom.svg" },
];

/*
  Tools the team works in, grouped for the services page. `logo` points at a
  brand mark in public/images/tools, pulled from each vendor's own site or an
  open logo collection; entries without one render a monogram. `orbit` marks
  the curated 23 of the 72 that fit on the three rings without overlapping.
  The others are still tools we work in, and several appear on the service
  pages, which orbit only the tools relevant to that job.
*/
export type Tool = {
  name: string;
  logo?: string;
  /** Fill colour for a monogram chip, so a tool without a mark still reads as a brand. */
  tone?: string;
  group: string;
  orbit?: boolean;
};

export const tools: Tool[] = [
  // Helpdesks
  { name: "Gorgias", logo: "/images/tools/gorgias.svg", group: "Helpdesks", orbit: true },
  { name: "Freshdesk", logo: "/images/tools/freshdesk.svg", group: "Helpdesks", orbit: true },
  { name: "Zendesk", logo: "/images/tools/zendesk.svg", group: "Helpdesks", orbit: true },
  { name: "Help Scout", logo: "/images/tools/helpscout.svg", group: "Helpdesks", orbit: true },
  { name: "Intercom", logo: "/images/tools/intercom.svg", group: "Helpdesks" },
  { name: "Richpanel", group: "Helpdesks" },
  { name: "Re:amaze", group: "Helpdesks" },
  { name: "Tawk.to", group: "Helpdesks" },
  { name: "Gmail", logo: "/images/tools/gmail.svg", group: "Helpdesks", orbit: true },
  { name: "Outlook", logo: "/images/tools/outlook.svg", group: "Helpdesks", orbit: true },
  // Storefronts. Off the overview orbit, which is support tooling, but on
  // the WISMO and live chat pages where the order data lives.
  { name: "Shopify", logo: "/images/tools/shopify.svg", group: "Storefronts" },
  { name: "WooCommerce", logo: "/images/tools/woo.svg", group: "Storefronts" },
  { name: "BigCommerce", logo: "/images/tools/bigcommerce.svg", group: "Storefronts" },
  { name: "Etsy", logo: "/images/tools/etsy.svg", group: "Storefronts" },
  // Tracking
  { name: "ParcelPanel", logo: "/images/tools/parcelpanel.svg", group: "Tracking", orbit: true },
  { name: "Track123", group: "Tracking" },
  { name: "AfterShip", logo: "/images/tools/aftership.svg", group: "Tracking", orbit: true },
  { name: "17Track", group: "Tracking" },
  // Rentals
  { name: "Guesty", logo: "/images/tools/guesty.svg", group: "Rentals", orbit: true },
  { name: "Hostaway", logo: "/images/tools/hostaway.png", group: "Rentals", orbit: true },
  { name: "Smoobu", logo: "/images/tools/smoobu.png", group: "Rentals", orbit: true },
  { name: "Lodgify", logo: "/images/tools/lodgify.svg", group: "Rentals", orbit: true },
  { name: "Hospitable", logo: "/images/tools/hospitable.png", group: "Rentals", orbit: true },
  { name: "Kross Booking", group: "Rentals" },
  // Booking channels. Off the overview orbit; on the guest communication page.
  { name: "Airbnb", logo: "/images/tools/airbnb.svg", group: "Booking channels" },
  { name: "Booking.com", logo: "/images/tools/bookingdotcom.svg", group: "Booking channels" },
  { name: "Expedia", logo: "/images/tools/expedia.svg", group: "Booking channels" },
  // Coaching and courses
  { name: "Teachable", logo: "/images/tools/teachable.png", group: "Coaching and courses", orbit: true },
  { name: "Thinkific", logo: "/images/tools/thinkific.svg", group: "Coaching and courses", orbit: true },
  { name: "Kajabi", logo: "/images/tools/kajabi.svg", group: "Coaching and courses", orbit: true },
  { name: "Skool", logo: "/images/tools/skool.svg", group: "Coaching and courses", orbit: true },
  { name: "Podia", group: "Coaching and courses" },
  { name: "Circle", logo: "/images/tools/circle.svg", group: "Coaching and courses", orbit: true },
  { name: "Calendly", logo: "/images/tools/calendly.svg", group: "Coaching and courses", orbit: true },
  { name: "Zoom", logo: "/images/tools/zoom.svg", group: "Coaching and courses", orbit: true },
  // Admin and back office. Off the overview orbit; shown on the virtual
  // assistant page.
  { name: "Google Sheets", logo: "/images/tools/googlesheets.svg", group: "Admin and back office" },
  { name: "Google Docs", logo: "/images/tools/googledocs.svg", group: "Admin and back office" },
  { name: "Excel", logo: "/images/tools/excel.svg", group: "Admin and back office" },
  { name: "Notion", logo: "/images/tools/notion.svg", group: "Admin and back office" },
  { name: "Airtable", logo: "/images/tools/airtable.svg", group: "Admin and back office" },
  { name: "Trello", logo: "/images/tools/trello.svg", group: "Admin and back office" },
  { name: "Asana", logo: "/images/tools/asana.svg", group: "Admin and back office" },
  { name: "ClickUp", logo: "/images/tools/clickup.svg", group: "Admin and back office" },
  { name: "HubSpot", logo: "/images/tools/hubspot.svg", group: "Admin and back office" },
  { name: "QuickBooks", logo: "/images/tools/quickbooks.svg", group: "Admin and back office" },
  { name: "Xero", logo: "/images/tools/xero.svg", group: "Admin and back office" },
  // Notary platforms. Off the overview orbit; on the notary page. Notary
  // Cafe and Pavaso have no usable mark yet and render as filled monograms
  // in the colours of their own favicons: coffee brown and navy.
  { name: "Notary Cafe", tone: "#5b3a29", group: "Notary platforms" },
  { name: "SnapDocs", logo: "/images/tools/snapdocs.svg", group: "Notary platforms" },
  { name: "Pavaso", tone: "#1f3b73", group: "Notary platforms" },
  { name: "Notary Gadget", logo: "/images/tools/notarygadget.png", group: "Notary platforms" },
  // Real estate. Off the overview orbit; on the real estate page.
  { name: "Follow Up Boss", logo: "/images/tools/followupboss.png", group: "Real estate" },
  { name: "kvCORE", logo: "/images/tools/kvcore.png", group: "Real estate" },
  { name: "Lofty", logo: "/images/tools/lofty.png", group: "Real estate" },
  { name: "Zillow", logo: "/images/tools/zillow.svg", group: "Real estate" },
  { name: "Dotloop", logo: "/images/tools/dotloop.png", group: "Real estate" },
  { name: "SkySlope", logo: "/images/tools/skyslope.png", group: "Real estate" },
  { name: "ShowingTime", logo: "/images/tools/showingtime.png", group: "Real estate" },
  { name: "DocuSign", logo: "/images/tools/docusign.png", group: "Real estate" },
  { name: "Mailchimp", logo: "/images/tools/mailchimp.svg", group: "Real estate" },
  // Working with you
  { name: "Slack", logo: "/images/tools/slack.svg", group: "Working with you", orbit: true },
  { name: "Discord", logo: "/images/tools/discord.svg", group: "Working with you", orbit: true },
  { name: "Lark", group: "Working with you" },
  { name: "WhatsApp", logo: "/images/tools/whatsapp.svg", group: "Working with you", orbit: true },
];

/* Tools by name, in the order given. An unknown name is dropped rather than
   rendered as a monogram, so a typo in a service list cannot ship a blank chip. */
export function toolsNamed(names: string[]): Tool[] {
  return names.flatMap((n) => tools.filter((t) => t.name === n));
}

/* The About page figures. Confirmed by the owner, December 2026. */
export const teamFacts = [
  {
    value: "2019",
    label: "Year Zulaiz started, in customer support",
  },
  {
    value: "2025",
    label: "Year we started LinkedIn outreach",
  },
  {
    value: "9",
    label: "People on the team",
  },
];
