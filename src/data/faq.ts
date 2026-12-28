import { credits, freeWeek, bulkLimits, number, packNote } from "./pricing";

export const faq: { question: string; answer: string }[] = [
  {
    question: "What is OmniCat?",
    answer: "OmniCat writes product descriptions, ads and blog posts, and edits product photos. It is made for Shopify stores. You approve everything before it reaches your store.",
  },
  {
    question: "Does it work inside Shopify?",
    answer: "Yes. OmniCat works inside your Shopify admin, and plans and packs are billed through Shopify.",
  },
  { question: "Do I need a card to start?", answer: "No. You can start your free week without a card." },
  {
    question: "What is the free week?",
    answer: `You get ${credits(freeWeek.credits)} once, to use in your first ${freeWeek.days} days. All Studio tools are included. Bulk optimize is not. There is one free week per store or account. If you sign up on the website, confirm your email to get the credits.`,
  },
  {
    question: "What happens after the free week?",
    answer: "Unused free credits end with the week. You keep your account and history, but results never applied to your store are deleted after 90 days. To keep creating, choose Pro or Business, or buy a pack.",
  },
  {
    question: "How do credits work?",
    answer: "Each tool costs a set number of credits. You see the cost before every job. If a generation fails, its credits go back automatically.",
  },
  {
    question: "Do unused credits carry over?",
    answer: `Unused plan credits do not carry over to the next billing cycle. ${packNote}`,
  },
  {
    question: "Can I cancel?",
    answer: "Yes, at any time. Your plan and credits stay until the end of the billing cycle. There are no refunds.",
  },
  { question: "Does anything publish automatically?", answer: "No. Nothing goes live without your approval." },
  {
    question: "How does Bulk optimize work?",
    answer: `It writes descriptions for many products in one run. You see the product count and the exact credit total first. Results are saved as drafts. If you cancel, products not written yet cost nothing. Pro covers up to ${number(bulkLimits.pro)} products a run, and Business up to ${number(bulkLimits.business)}.`,
  },
  {
    question: "Which languages are supported?",
    answer: "Blog posts can be written in English, Spanish, French, German, Portuguese and Italian.",
  },
  {
    question: "What happens to my data?",
    answer: "Text and images are processed by OpenAI. Uploaded images are deleted after 30 days. Store data is erased about 48 hours after you uninstall. OmniCat does not store your customers' personal data and never sees card details.",
  },
  { question: "Which photo files can I upload?", answer: "PNG, JPEG or WebP, up to 10 MB." },
  {
    question: "Can I use OmniCat without a Shopify store?",
    answer: "Yes, for the free week. You can sign up on the website and use it there. Plans and packs need a connected Shopify store.",
  },
];
