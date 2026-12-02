import { cakeCategories, type CakeCategory } from "@/constants/categories";
import { cakes } from "@/constants/data";
import { formatPrice, getDiscountedPrice, isCakeDiscounted } from "@/constants/pricing";

export type Cake = (typeof cakes)[number];

// Category pages share the /shop/[slug] route with cake pages, so fail the build on mistakes
// that would otherwise hide a page or a cake.
for (const category of cakeCategories) {
  if (cakes.some((cake) => cake.slug === category.slug)) {
    throw new Error(`Category slug "${category.slug}" is also used by a cake in constants/data.ts. Rename one of them.`);
  }
}
for (const cake of cakes) {
  if (!cakeCategories.some((category) => category.name === cake.category)) {
    throw new Error(`Cake "${cake.slug}" has category "${cake.category}", which is not listed in constants/categories.ts.`);
  }
}

/** Categories with at least one cake. Only these get a page, a shop filter link and a sitemap entry. */
export const activeCategories = cakeCategories.filter((category) =>
  cakes.some((cake) => cake.category === category.name),
);

export function getActiveCategory(slug: string) {
  return activeCategories.find((category) => category.slug === slug);
}

export function getCakesInCategory(category: CakeCategory) {
  return cakes.filter((cake) => cake.category === category.name);
}

export function getCategoryOfCake(cake: Cake) {
  const category = cakeCategories.find((item) => item.name === cake.category);
  if (!category) throw new Error(`No category named "${cake.category}"`);
  return category;
}

/** Price shown to customers, after the website discount if the cake has one. */
export function getDisplayPrice(cake: Cake) {
  return Math.round(getDiscountedPrice(cake.price, isCakeDiscounted(cake.slug)));
}

/** Lowest and highest price customers pay in a category, after website discounts. */
export function getPriceRange(category: CakeCategory) {
  const prices = getCakesInCategory(category).map(getDisplayPrice);
  return { from: Math.min(...prices), to: Math.max(...prices) };
}

export function getStartingPrice(category: CakeCategory) {
  return getPriceRange(category).from;
}

/** Size and flavour for price lists, e.g. "1kg butter cake": the first part of the cake's description. */
export function cakeSize(cake: Cake) {
  const [size] = cake.description.split("·");
  const trimmed = size.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

/** Descriptive alt text, e.g. "Birthday Motorcycle Cake: 1kg Butter cake, buttericing frosting, motorcycle theme". */
export function cakeImageAlt(cake: Cake) {
  const details = cake.description.split("·").map((part) => part.trim()).filter(Boolean);
  return `${cake.name}: ${details.join(", ")}`;
}

/** Search result snippet for a cake page: what it is, the price and where we deliver. */
export function cakeMetaDescription(cake: Cake) {
  return `${cakeImageAlt(cake)}. From ${formatPrice(getDisplayPrice(cake))}. Baked to order in Ambalangoda, delivered to Galle, Hikkaduwa & nearby towns.`;
}

export function categoryMetaDescription(category: CakeCategory) {
  return `${category.description} From ${formatPrice(getStartingPrice(category))}.`;
}
