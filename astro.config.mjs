// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// The live address is set in src/data/site.ts, not here.
export default defineConfig({
  output: "static",
  build: { inlineStylesheets: "always" },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Hanken Grotesk",
      cssVariable: "--font-hanken",
      weights: ["400 600"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
