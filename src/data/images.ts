// Every photo on the page. These are stock photos, not OmniCat results, so the
// alt text only describes what is in the picture. Sources are in PHOTO-CREDITS.md.
//
// `ratio` is the shape the photo is cropped to, and `focus` is the part to keep, as
// a CSS object-position value. `small` holds the same two settings for phones.
import type { ImageMetadata } from "astro";
import hero from "../assets/photos/hero.jpg";
import shelf from "../assets/photos/shelf.jpg";

export interface ImageEntry {
  file: ImageMetadata;
  alt: string;
  ratio: string;
  focus?: string;
  small?: { ratio: string; focus: string };
}

const entry = (image: ImageEntry) => image;

export const images = {
  hero: entry({
    file: hero,
    alt: "A bright shop with pink, white and tan handbags on wall shelves, and folded knitwear and flowers on a table in front",
    ratio: "16 / 9",
    focus: "50% 100%",
    small: { ratio: "4 / 3", focus: "19% 50%" },
  }),
  bulk: entry({
    file: shelf,
    alt: "Rows of leather handbags in green, white, blue, tan and red on white shelves, with tan shoes on the shelf below",
    ratio: "2 / 1",
    focus: "50% 16%",
    small: { ratio: "4 / 3", focus: "42% 50%" },
  }),
};

// Catalog health shows text only while this is null. To add the cup photo, save it as
// src/assets/photos/cup.jpg, import it above, and replace null with:
//   { file: cup, alt: "...", ratio: "56 / 66" }
export const catalogPhoto: ImageEntry | null = null;

// The before and after slider in Photo tools is off while this is null.
// To turn it on, add a real pair made with OmniCat:
//   { before: { file: ..., alt: "...", ratio: "16 / 9" }, after: { ...the same shape } }
export const comparePair: { before: ImageEntry; after: ImageEntry } | null = null;
