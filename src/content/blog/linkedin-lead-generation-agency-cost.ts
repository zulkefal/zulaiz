import type { Post } from "@/lib/blog";
import { zulkefal } from "./authors";

/*
  Every competitor price here was read on the provider's own page on
  2026-12-31 and is linked to it. These are examples of published starting
  prices, not typical ranges: no independent survey of LinkedIn agency
  pricing exists, and most agencies quote on request. Re-check before
  changing any figure.
*/
export const linkedinLeadGenerationAgencyCost: Post = {
  slug: "linkedin-lead-generation-agency-cost",
  title: "How much does a LinkedIn lead generation agency cost?",
  metaTitle: "How Much Does a LinkedIn Lead Generation Agency Cost?",
  metaDescription:
    "What a LinkedIn lead generation agency costs: monthly retainer, pay per meeting and hourly models compared. Zulaiz is $7 per hour, after 5 free leads.",
  date: "2027-01-01",
  author: zulkefal,
  category: "Pricing",
  cover: {
    src: "/images/blog-linkedin-lead-generation-agency-cost.webp",
    alt: "Monthly cost at $7 per hour: $70 for 10 hours, $140 for 20 hours and $280 for 40 hours, next to three pricing models",
  },
  summary:
    "The three ways LinkedIn lead generation agencies charge, published prices from agencies' own websites, what drives the cost, and the red flags to check before you sign.",
  intro:
    "A LinkedIn lead generation agency charges in one of three ways: a monthly retainer, a fee per meeting, or an hourly rate. Published starting prices we found on agencies' own websites ran from $397 to $3,700 a month for retainers and from $99 to $1,250 per meeting. Zulaiz charges $7 per hour, after 5 free leads.",
  body: [
    { type: "h2", text: "Short answer: published prices by model" },
    {
      type: "table",
      caption: "Published LinkedIn lead generation prices by pricing model, checked 31 December 2026",
      head: ["Pricing model", "Published prices we found", "What you pay for"],
      rows: [
        [
          "Monthly retainer",
          "From $397 a month ([Cleverly](https://www.cleverly.co/faq)) to starting at $3,700 a month ([Lead Cookie Boutique](https://leadcookie.com/))",
          "A campaign for the month, usually with a set number of contacts",
        ],
        [
          "Pay per meeting",
          "From $99 per attended meeting ([ScaliQ](https://scaliq.ai/pay-per-meeting)) to starting at $1,250 per qualified show ([RevSprint](https://revsprint.io/appointment-setting/))",
          "Each meeting that is booked or held, depending on the contract",
        ],
        [
          "Hourly",
          "$7 per hour ([Zulaiz](/services/linkedin-outreach/)); LinkedIn virtual assistant firms from $8.50 an hour ([VA MASTERS](https://vamasters.com/linkedin-marketing-virtual-assistant/))",
          "The time spent researching, sending, replying and reporting",
        ],
      ],
    },
    {
      type: "note",
      text: "These are examples of published starting prices, checked on 31 December 2026. They are not typical ranges or quotes. Most agencies do not publish prices, and we found no independent survey of LinkedIn agency pricing. Prices change, so check each provider's own page.",
    },

    { type: "h2", text: "The three pricing models" },
    { type: "h3", text: "Monthly retainer" },
    {
      type: "p",
      text: "You pay a fixed amount each month for a running campaign. It is easy to budget, but check what the fee includes. Some plans are priced per LinkedIn seat, and some charge extra for handling replies: [ZenMode](https://www.zen-mode.io/pricing), for example, lists reply handling as an add-on to its managed plan.",
    },
    { type: "h3", text: "Pay per meeting" },
    {
      type: "p",
      text: "You pay for each meeting instead of for the work. It sounds safe, but read the definition of a meeting: booked, attended and qualified are three different things. Look for setup fees and minimum packages too. [Belkins](https://belkins.io/pay-per-appointment), for example, lists a one-time setup fee and a minimum of 10 appointments in its starter package.",
    },
    { type: "h3", text: "Hourly" },
    {
      type: "p",
      text: "You pay for the hours worked. You decide how many hours to buy, and the weekly report shows what those hours produced. It needs clear targets, so agree the ideal customer and the messages before anyone starts. This is how Zulaiz charges: $7 per hour for [LinkedIn outreach](/services/linkedin-outreach/) and [B2B appointment setting](/services/appointment-setting/).",
    },

    { type: "h2", text: "What drives the cost" },
    {
      type: "ul",
      items: [
        "Research. Finding the right decision-maker by hand takes longer than exporting a list.",
        "Personalization. A first line written for each person costs more time than a template with the name swapped in.",
        "Volume. More people contacted means more hours, within the limits LinkedIn sets on each account.",
        "Channels. LinkedIn alone costs less than LinkedIn plus email, and phone calls add more again.",
        "Reply handling. Answering replies, following up and booking meetings is real work, and some agencies charge for it separately.",
        "Reporting. A weekly report on who was contacted, who accepted and who replied takes time to prepare.",
        "Tools. Ask whether paid tools such as LinkedIn Sales Navigator are included or billed to you.",
      ],
    },

    { type: "h2", text: "Hidden costs and red flags" },
    {
      type: "ul",
      items: [
        "Guaranteed meetings. Ask how a meeting is defined and what happens if the number is missed. A guarantee can push an agency to book people who are a poor fit.",
        "Bot volume. Ask how requests are sent and whether a person sends each one. LinkedIn's [User Agreement](https://www.linkedin.com/legal/user-agreement) does not allow bots or other unauthorized automated methods to send messages.",
        "No message approval. Everything goes out under your name, so you should approve every message before it is sent.",
        "Setup fees and minimum terms. Check the first invoice and the notice period, not only the monthly figure.",
        "Extras. Reply handling, extra LinkedIn seats and tools can each be billed on top.",
      ],
    },

    { type: "h2", text: "Worked example at $7 per hour" },
    {
      type: "p",
      text: "At Zulaiz, LinkedIn outreach and appointment setting are both $7 per hour. You agree the hours with us and get a written quote for the total before we start.",
    },
    {
      type: "table",
      caption: "Monthly cost of Zulaiz LinkedIn outreach at $7 per hour",
      head: ["Hours a month", "Rate", "Monthly cost"],
      rows: [
        ["10 hours", "$7 per hour", "$70"],
        ["20 hours", "$7 per hour", "$140"],
        ["40 hours", "$7 per hour", "$280"],
      ],
    },
    {
      type: "p",
      text: "The hours cover researching decision-makers, sending connection requests and messages by hand from your profile, handling replies and writing the weekly report. How many people that reaches depends on the targets we agree and on LinkedIn's limits, so we agree it with you before we start rather than promise a number here.",
    },
    {
      type: "p",
      text: "Before you pay anything, we send 5 free leads that match your target. [Tell us who you want to reach](/contact/) and we will start there.",
    },
  ],
  faq: [
    {
      q: "What is the minimum budget for a LinkedIn lead generation agency?",
      a: "It depends on the agency. Among the published prices we checked, the lowest monthly plan started at $397 a month, and pay per meeting plans often add a setup fee or a minimum number of meetings. At Zulaiz you agree the hours with us at $7 per hour and get a written quote for the total before we start.",
    },
    {
      q: "How long are LinkedIn lead generation contracts?",
      a: "It varies. Several agencies we checked say they are month to month, and some ask for an initial term of several months or offer a lower price if you prepay. Ask for the notice period in writing before you sign. At Zulaiz the terms are set out in the written quote before we start.",
    },
    {
      q: "Are the 5 free leads really free?",
      a: "Yes. We research 5 decision-makers that match your target and send you their name, job title, company, website, location and verified business email. If you want more, you get a written quote at $7 per hour.",
    },
  ],
  cta: {
    title: "See the quality before you pay.",
    body: "Tell us who you want to reach. We send 5 free leads that match your target, then a written quote at $7 per hour.",
  },
};
