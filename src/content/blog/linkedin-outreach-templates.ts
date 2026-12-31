import type { Post } from "@/lib/blog";
import { zulkefal } from "./authors";

export const linkedinOutreachTemplates: Post = {
  slug: "linkedin-outreach-templates",
  title: "LinkedIn outreach templates for connection requests, welcome messages and follow-ups",
  metaTitle: "LinkedIn Outreach Templates That Get Replies",
  metaDescription:
    "Personal LinkedIn outreach templates for connection requests, welcome messages and follow-ups, with examples to copy. Sent by hand, no bots.",
  date: "2027-01-02",
  author: zulkefal,
  category: "Templates",
  cover: {
    src: "/images/blog-linkedin-outreach-templates.webp",
    alt: "A connection request note with the parts to replace in brackets, between a welcome message and a follow-up",
  },
  summary:
    "Nine LinkedIn outreach message templates you can copy, for connection requests, welcome messages and follow-ups, plus the rules that matter more than any template.",
  intro:
    "Good LinkedIn outreach templates are short, personal and ask one easy question. Write the first line about the person, keep the pitch out of the first message, and send each request by hand within LinkedIn's limits. Below are nine templates to copy, with [brackets] marking what you personalize.",
  body: [
    { type: "h2", text: "Rules before you use any template" },
    {
      type: "p",
      text: "A template gives you structure. The first line is what decides whether someone accepts, and that line has to be about them, not you.",
    },
    {
      type: "ul",
      items: [
        "Personalize the first line. Mention something specific: a post they wrote, news about their company, their role or a group you share.",
        "Keep it short. LinkedIn says a free account can add a note to 3 connection requests a month, up to 200 characters each, while Premium members can personalize every request ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a563153)). A welcome message should fit on a phone screen.",
        "Ask one question, and make it easy to answer.",
        "No pitch in the first message. Earn the conversation before you describe what you sell.",
        "Stay within LinkedIn's limits. LinkedIn limits invitations but does not publish the number, and it can restrict accounts that send many invitations quickly or have many ignored ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a551012)).",
        "Send by hand. LinkedIn's User Agreement does not allow bots or other unauthorized automated methods to send messages ([section 8.2](https://www.linkedin.com/legal/user-agreement)).",
      ],
    },

    { type: "h2", text: "Connection request templates" },
    {
      type: "p",
      text: "Use these as the note on a connection request. Replace everything in [brackets], cut anything that is not true for this person, and keep the finished note within 200 characters.",
    },
    {
      type: "template",
      label: "1. After a post they wrote",
      text: "Hi [First name], I read your post about [topic]. [One point you found useful]. I work with [type of company] on [area]. Happy to connect?",
    },
    {
      type: "template",
      label: "2. Same role or industry",
      text: "Hi [First name], I see you lead [function] at [Company]. I speak with a lot of [job titles] in [industry] about [problem area], and I'd like to connect. Open to it?",
    },
    {
      type: "template",
      label: "3. A shared connection or event",
      text: "Hi [First name], we're both connected to [mutual connection] / we were both at [event]. I'm [your role] at [your company]. Would be good to connect.",
    },

    { type: "h2", text: "Welcome message templates" },
    {
      type: "p",
      text: "Send one of these after someone accepts. It is a thank you and a question, not a sales pitch.",
    },
    {
      type: "template",
      label: "1. Thank you and a question",
      text: "Thanks for connecting, [First name]. Out of curiosity, how does [Company] handle [specific process] today: in-house, or with a partner?",
    },
    {
      type: "template",
      label: "2. Something useful, no pitch",
      text: "Thanks for accepting, [First name]. You mentioned [topic] in [your post / your profile]. I have a short note on how [similar companies] handle it. Want me to send it over?",
    },
    {
      type: "template",
      label: "3. A direct question about fit",
      text: "Good to be connected, [First name]. Quick question: is [problem] something [Company] is working on this year, or not a priority right now?",
    },

    { type: "h2", text: "Follow-up templates" },
    {
      type: "p",
      text: "If there is no reply, one or two follow-ups are enough. Leave a few working days between them.",
    },
    {
      type: "template",
      label: "1. A short nudge",
      text: "Hi [First name], bumping this in case it got buried. Is [topic] relevant for [Company] right now?",
    },
    {
      type: "template",
      label: "2. Add one useful point",
      text: "Hi [First name], one more thought on [topic]: [one specific, useful observation about their market]. If it helps, I can share how [type of company] usually handles it.",
    },
    {
      type: "template",
      label: "3. Close the loop",
      text: "Hi [First name], I won't keep messaging. If [problem] becomes a priority later, I'm here. Either way, good luck with [specific thing at their company].",
    },

    { type: "h2", text: "What not to send" },
    {
      type: "ul",
      items: [
        "A pitch inside the connection request.",
        "Long paragraphs about your company before they have replied.",
        "A calendar link in the first message.",
        "The same message to everyone with only the name changed.",
        "Pretending you have met, or that they asked to hear from you.",
        "Messages sent by bots or automation tools at volume.",
      ],
    },

    { type: "h2", text: "How we use templates at Zulaiz" },
    {
      type: "p",
      text: "When we run [LinkedIn outreach](/services/linkedin-outreach/) for a client, we write the connection request, the welcome message and the follow-ups first, and the client approves them before anything is sent. A person then sends every request by hand from the client's own profile, writes the first line for each prospect, and reports requests, accepts and replies every week.",
    },
    {
      type: "p",
      text: "If you would rather send the messages yourself, start with the right people. Our [B2B prospect lists](/services/prospect-lists/) give you decision-makers researched by hand, each with a verified business email.",
    },
  ],
  faq: [
    {
      q: "How many LinkedIn connection requests should I send per day?",
      a: "LinkedIn does not publish a number. It limits how many invitations you can send and can restrict accounts that send too many or have many ignored, so start slowly, send by hand and keep every note personal. When we run outreach, we agree the number with the client before we start, within LinkedIn's limits, and report it every week.",
    },
    {
      q: "Should I use templates or write every message from scratch?",
      a: "Both. Use a template for the structure, and write the first line for each person. A message where only the name changes reads like a template, and people notice.",
    },
    {
      q: "Will these templates keep my LinkedIn account safe?",
      a: "No template can promise that. What helps is sending by hand, staying within LinkedIn's limits and writing to people who are likely to accept. We do not use bots or automation tools for that reason.",
    },
  ],
  cta: {
    title: "Want these written and sent for you?",
    body: "We start with 5 free leads that match your target. LinkedIn outreach is $7 per hour, and you approve every message before it is sent.",
  },
};
