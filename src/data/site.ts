// Every address the page links to lives here. Replace each TODO before launch.

// TODO: the live address of this landing page, without a slash at the end.
const siteUrl = "https://todo-landing-domain.example";

// TODO: this is the staging app. Change it to the live app address before launch.
// PUBLIC_OMNICAT_APP_URL in a .env file overrides it (see .env.example).
const defaultAppUrl = "https://omnicat.stg.valumatix.com";

const appUrl = (import.meta.env.PUBLIC_OMNICAT_APP_URL || defaultAppUrl).replace(/\/$/, "");

export const site = {
  name: "OmniCat",
  url: siteUrl,
  title: "OmniCat | AI product descriptions and photo editing for Shopify",
  description:
    "Write product descriptions, ads and blog posts and edit photos with AI in Shopify. Review each change before publishing. Try OmniCat free for 7 days without a card.",
  shareImage: "/share.png", // TODO: replace public/share.png with the real 1200 by 630 image.
};

export const links = {
  signup: `${appUrl}/register`,
  login: `${appUrl}/login`,
  help: "https://todo-help-center.example", // TODO: Help Center page
  contact: "https://todo-contact-page.example", // TODO: contact page or mailto address
  privacy: "https://todo-privacy-policy.example", // TODO: Privacy Policy page
  terms: "https://todo-terms.example", // TODO: Terms page
};

export const signupLabel = "Start your free week";

export const nav = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Tools", href: "#tools" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];
