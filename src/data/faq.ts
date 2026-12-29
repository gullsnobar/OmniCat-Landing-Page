import { credits, freeWeek, bulkLimits, number, packNote } from "./pricing";

export const faq = [
  {
    question: "Do I need a Shopify store or a card to start?",
    answer: "Neither is needed for the free week. Sign up here and confirm your email to try OmniCat on the website. If you already have OmniCat installed, open it from your Shopify admin.",
  },
  {
    question: "What’s included in the free week?",
    answer: `You get ${credits(freeWeek.credits)} once to use across 4 writing tools and 7 photo tools in your first ${freeWeek.days} days. Bulk optimize requires Pro or Business. Each store or account gets one free week.`,
  },
  {
    question: "What happens when my free week ends?",
    answer: "Unused free credits expire. You keep your account and history. Results you never apply to your store are deleted after 90 days. To keep creating, connect your Shopify store and choose a plan or buy a pack.",
  },
  {
    question: "How do credits work?",
    answer: `Each tool uses a set number of credits. You see the cost before you start. If OmniCat fails to create your text or image, you get those credits back automatically. Monthly credits don’t carry over. ${packNote}`,
  },
  {
    question: "Can I cancel my plan?",
    answer: "Yes, at any time. You keep your plan and credits until the end of the billing cycle. There are no refunds.",
  },
  {
    question: "Will OmniCat publish without my approval?",
    answer: "No. Review your content and photos first. You choose which changes to publish to your store.",
  },
  {
    question: "How does Bulk optimize work?",
    answer: `It drafts descriptions for up to ${number(bulkLimits.pro)} products per run on Pro or ${number(bulkLimits.business)} on Business. You see the product count and total credit cost first. If you stop early, you only pay for descriptions already written.`,
  },
  {
    question: "Which photos can I upload?",
    answer: "Use PNG, JPEG or WebP files up to 10 MB. Only upload photos you have permission to edit.",
  },
  {
    question: "Which languages can I use for blog posts?",
    answer: "OmniCat can write posts in English, Spanish, French, German, Portuguese and Italian.",
  },
  {
    question: "What happens to my store data and photos?",
    answer: "OpenAI processes your text and images. Uploaded images are deleted after 30 days. Store data is erased about 48 hours after you uninstall OmniCat. The key that connects OmniCat to Shopify is encrypted. OmniCat does not store your customers’ personal details. Shopify handles payments, so OmniCat never sees your card details.",
  },
];
