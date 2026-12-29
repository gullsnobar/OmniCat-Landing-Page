// Every price, credit amount and tool cost on the page comes from this file.

export const costs = {
  seo: 1,
  altText: 1,
  aiReview: 1,
  description: 2,
  adCopy: 3,
  naturalText: 4,
  blogPost: 8,
  removeBackground: 60,
  enhancePhoto: 60,
  removeWatermark: 60,
  logoMaker: 60,
  batchEdit: 60,
  newBackground: 70,
  lifestyleShot: 70,
};

export const hdMultiplier = 3;

export const number = (value: number) => value.toLocaleString("en-US");
export const credits = (value: number) => `${number(value)} ${value === 1 ? "credit" : "credits"}`;

export const freeWeek = { credits: 2000, days: 7 };

export interface Plan {
  name: string;
  price: string;
  credits: number;
  creditsNote: string;
  bulk: string;
  recommended?: boolean;
}

export const bulkLimits = { pro: 500, business: 5000 };

export const plans: Plan[] = [
  {
    name: "Free week",
    price: "$0",
    credits: freeWeek.credits,
    creditsNote: `for ${freeWeek.days} days`,
    bulk: "Bulk optimize is not included.",
  },
  {
    name: "Pro",
    price: "$19 a month",
    credits: 10000,
    creditsNote: "per billing cycle",
    bulk: `Bulk optimize up to ${number(bulkLimits.pro)} products per run.`,
    recommended: true,
  },
  {
    name: "Business",
    price: "$49 a month",
    credits: 30000,
    creditsNote: "per billing cycle",
    bulk: `Bulk optimize up to ${number(bulkLimits.business)} products per run.`,
  },
];

// Worked out from the tool costs, so the examples always match them.
export const planExample = (amount: number) =>
  `Enough for ${number(Math.floor(amount / costs.description))} descriptions or ${number(Math.floor(amount / costs.enhancePhoto))} standard photo enhancements.`;

export const packs = [
  { name: "Starter pack", credits: 2500, price: "$5" },
  { name: "Growth pack", credits: 7500, price: "$15" },
  { name: "Scale pack", credits: 24500, price: "$49" },
];
export const packNote = "Pack credits do not expire while OmniCat is installed.";

export const costTable: { tool: string; unit?: string; cost: number }[] = [
  { tool: "SEO title and description", cost: costs.seo },
  { tool: "Image alt text", unit: "per image", cost: costs.altText },
  { tool: "AI review", cost: costs.aiReview },
  { tool: "Product descriptions", cost: costs.description },
  { tool: "Ad copy", cost: costs.adCopy },
  { tool: "Make text sound natural", cost: costs.naturalText },
  { tool: "Blog posts", cost: costs.blogPost },
  { tool: "Remove background", cost: costs.removeBackground },
  { tool: "Enhance photo", cost: costs.enhancePhoto },
  { tool: "Remove watermark", cost: costs.removeWatermark },
  { tool: "Logo maker", cost: costs.logoMaker },
  { tool: "Batch edit photos", unit: "per photo", cost: costs.batchEdit },
  { tool: "New background", cost: costs.newBackground },
  { tool: "Lifestyle shot with a model", cost: costs.lifestyleShot },
];
export const hdNote = `HD photos use ${hdMultiplier} times the credits shown.`;
