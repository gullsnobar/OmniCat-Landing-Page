// Every photo on the page. These are stock photos, not OmniCat results, so the
// alt text only describes what is in the picture. Sources are in PHOTO-CREDITS.md.
//
// `ratio` is the shape the photo is cropped to, and `focus` is the part to keep, as
// a CSS object-position value. `small` holds the same two settings for phones.
import type { ImageMetadata } from "astro";
import botanicalFlatlay from "../assets/photos/botanical-flatlay.jpg";
import bottleMarble from "../assets/photos/bottle-marble.jpg";
import bottles from "../assets/photos/bottles.jpg";
import creamJar from "../assets/photos/cream-jar.jpg";
import serumBotanical from "../assets/photos/serum-botanical.jpg";
import serumPlinth from "../assets/photos/serum-plinth.jpg";

export interface ImageEntry {
  file: ImageMetadata;
  alt: string;
  ratio: string;
  focus?: string;
  small?: { ratio: string; focus: string };
}

const entry = (image: ImageEntry) => image;

export const images = {
  heroMain: entry({
    file: bottleMarble,
    alt: "White dropper bottle with a gold collar on a marble slab in soft daylight",
    ratio: "4 / 5",
    focus: "19% 50%",
  }),
  heroTop: entry({
    file: serumPlinth,
    alt: "Amber glass dropper bottle on a turned wooden stand, with palm leaf shadows behind it",
    ratio: "1 / 1",
    focus: "50% 50%",
  }),
  heroBottom: entry({
    file: creamJar,
    alt: "Open glass jar of pale scrub on warm stone, with its lid beside it",
    ratio: "1 / 1",
    focus: "50% 48%",
  }),
  catalog: entry({
    file: serumBotanical,
    alt: "Clear dropper bottle of golden oil on a round wooden board, with eucalyptus and white linen",
    ratio: "1 / 1",
    focus: "50% 66%",
  }),
  photoTools: entry({
    file: botanicalFlatlay,
    alt: "Skincare bottles and jars laid out among stones, moss and fern leaves, seen from above",
    ratio: "3 / 2",
  }),
  bulk: entry({
    file: bottles,
    alt: "Three white hair care bottles in a row on a table, beside a potted aloe plant",
    ratio: "3 / 2",
  }),
};

// The before and after slider in Photo tools is off while this is null.
// To turn it on, add a real pair made with OmniCat:
//   { before: { file: ..., alt: "...", ratio: "16 / 9" }, after: { ...the same shape } }
export const comparePair: { before: ImageEntry; after: ImageEntry } | null = null;
