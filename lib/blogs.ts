import { blogs, type BlogPost } from "@/constants/blogs";
import { cakes } from "@/constants/data";
import { activeCategories, type Cake } from "@/lib/cakes";
import { toIsoDate } from "@/lib/site";

/** Matches [link text](/path) (groups 1 and 2) and **bold text** (group 3) in blog text. */
export const RICH_TEXT_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Text without the link and bold markup: "[birthday cakes](/shop/birthday-cakes)" becomes "birthday cakes". */
export function plainText(text: string) {
  return text.replace(
    RICH_TEXT_PATTERN,
    (_match, linkText: string | undefined, _href: string | undefined, bold: string | undefined) =>
      linkText ?? bold ?? "",
  );
}

/** Every piece of text in a post, for the reading time and the link check. */
function blogTexts(blog: BlogPost) {
  return [
    blog.excerpt,
    ...blog.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.list ?? []),
      ...(section.table ? [...section.table.headers, ...section.table.rows.flat()] : []),
      ...(section.outro ?? []),
    ]),
    ...(blog.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ];
}

const WORDS_PER_MINUTE = 200;

/** "6 min read", worked out from the post's text. */
export function getReadingTime(blog: BlogPost) {
  const words = plainText(blogTexts(blog).join(" ")).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

export function getBlog(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}

/** Date of the latest change to a post: its update date, or its publication date. */
export function getLastModified(blog: BlogPost) {
  return blog.updated ?? blog.date;
}

/** The cakes a post features, in the order the post lists them. */
export function getBlogCakes(blog: BlogPost): Cake[] {
  return (blog.cakeSlugs ?? []).flatMap((slug) => cakes.filter((cake) => cake.slug === slug));
}

// Fail the build on mistakes that would otherwise publish a broken link or a missing date.
const sitePaths = new Set([
  "/",
  "/shop",
  "/blogs",
  "/reviews",
  ...cakes.map((cake) => `/shop/${cake.slug}`),
  ...activeCategories.map((category) => `/shop/${category.slug}`),
  ...blogs.map((blog) => `/blogs/${blog.slug}`),
]);
const seenSlugs = new Set<string>();

for (const blog of blogs) {
  if (seenSlugs.has(blog.slug)) {
    throw new Error(`Two blog posts in constants/blogs.ts use the slug "${blog.slug}". Rename one of them.`);
  }
  seenSlugs.add(blog.slug);

  for (const date of [blog.date, blog.updated]) {
    if (date !== undefined && !toIsoDate(date)) {
      throw new Error(`The blog post "${blog.slug}" has the date "${date}". Write dates like "December 2, 2026".`);
    }
  }

  for (const slug of blog.cakeSlugs ?? []) {
    if (!cakes.some((cake) => cake.slug === slug)) {
      throw new Error(`The blog post "${blog.slug}" features the cake "${slug}", which is not in constants/data.ts.`);
    }
  }

  for (const text of blogTexts(blog)) {
    for (const match of text.matchAll(RICH_TEXT_PATTERN)) {
      const href = match[2];
      if (href?.startsWith("/") && !sitePaths.has(href.split("#")[0])) {
        throw new Error(`The blog post "${blog.slug}" links to ${href}, which is not a page on the site. Fix the link in constants/blogs.ts.`);
      }
    }
  }
}
