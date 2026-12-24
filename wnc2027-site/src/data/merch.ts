import type { MerchItem } from "../types";

/**
 * The merch shop. Every design is still TBA, so each card shows a plain silhouette with a "?".
 * When a design is ready: put the picture in public/merch, add `image: "merch/hoodie.webp"` and set `price`.
 * The card then shows the picture and the price, and its "TBA" labels go away by themselves.
 */
export const MERCH: MerchItem[] = [
  { id: "hoodie", name: "Hoodie", price: null },
  { id: "tshirt", name: "T-shirt", price: null },
  { id: "bottle", name: "Water bottle", price: null },
  { id: "wristband", name: "Wristband", price: null },
  { id: "sticker", name: "Sticker", price: null },
  { id: "pin", name: "Pin", price: null },
];
