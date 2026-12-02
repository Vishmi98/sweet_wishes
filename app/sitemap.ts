import type { MetadataRoute } from "next";

import { blogs } from "@/constants/blogs";
import { cakes } from "@/constants/data";
import { reviewCount } from "@/constants/reviews";
import { getLastModified } from "@/lib/blogs";
import { activeCategories } from "@/lib/cakes";
import { absoluteUrl, toIsoDate } from "@/lib/site";

// /reviews is listed only once it has real reviews; while empty it is marked noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const latestBlogDate = blogs
    .map((blog) => toIsoDate(getLastModified(blog)))
    .filter((date): date is string => Boolean(date))
    .sort()
    .at(-1);

  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/shop"), changeFrequency: "weekly", priority: 0.9 },
    ...(reviewCount > 0
      ? [{ url: absoluteUrl("/reviews"), changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...activeCategories.map((category) => ({
      url: absoluteUrl(`/shop/${category.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...cakes.map((cake) => ({
      url: absoluteUrl(`/shop/${cake.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/blogs"), lastModified: latestBlogDate, changeFrequency: "weekly", priority: 0.6 },
    ...blogs.map((blog) => ({
      url: absoluteUrl(`/blogs/${blog.slug}`),
      lastModified: toIsoDate(getLastModified(blog)),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
