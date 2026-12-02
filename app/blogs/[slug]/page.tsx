import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BsArrowRight } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";

import { blogs, type BlogSection } from "@/constants/blogs";
import { GENERAL_WEBSITE_ORDER_MESSAGE } from "@/constants/pricing";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import JsonLd from "../../components/JsonLd";
import RichText from "@/modules/blogs/ui/RichText";
import CakeCard from "@/modules/shop/ui/CakeCard";
import { getBlog, getBlogCakes, getLastModified, getReadingTime, plainText } from "@/lib/blogs";
import { absoluteUrl, BUSINESS, pageMetadata, toIsoDate } from "@/lib/site";

// 👇 Allows the route to block normally during navigation and fixes the params error
export const instant = false;

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

const textClass = "text-xs leading-[1.95] text-[#766c68]";

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) {
    return { title: "Story not found", robots: { index: false } };
  }

  return pageMetadata({
    title: blog.metaTitle ?? blog.title,
    description: blog.metaDescription ?? blog.excerpt,
    path: `/blogs/${blog.slug}`,
    image: blog.image,
    imageAlt: blog.imageAlt,
    type: "article",
    publishedTime: toIsoDate(blog.date),
    modifiedTime: toIsoDate(getLastModified(blog)),
  });
}

function SectionTable({ table }: { table: NonNullable<BlogSection["table"]> }) {
  return (
    <div className="mb-[14px] overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left text-[11px] text-[#766c68]">
        <caption className="sr-only">{table.caption}</caption>
        <thead>
          <tr className="border-b border-line text-[9px] tracking-[.08em] text-[#938680] uppercase">
            {table.headers.map((header, index) => (
              <th scope="col" className="py-3 pr-4 align-bottom font-normal" key={index}>
                {header || <span className="sr-only">Compare</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr className="border-b border-line" key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th scope="row" className="py-3 pr-4 align-top font-[Georgia,Times_New_Roman,serif] text-sm font-normal text-ink max-[700px]:text-[13px]" key={index}>
                    <RichText text={cell} />
                  </th>
                ) : (
                  <td className="py-3 pr-4 align-top leading-[1.6]" key={index}>
                    <RichText text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionList({ items, numbered }: { items: string[]; numbered?: boolean }) {
  const ListTag = numbered ? "ol" : "ul";

  return (
    <ListTag className="mb-[14px] list-none space-y-2.5 p-0">
      {items.map((item, index) => (
        <li className={`relative pl-6 ${textClass}`} key={item}>
          {numbered ? (
            <span className="absolute left-0 top-0 font-[Georgia,Times_New_Roman,serif] text-rose-dark" aria-hidden="true">
              {index + 1}.
            </span>
          ) : (
            <span className="absolute left-1 top-[.85em] h-[5px] w-[5px] rounded-full bg-rose" aria-hidden="true" />
          )}
          <RichText text={item} />
        </li>
      ))}
    </ListTag>
  );
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlog(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = blogs.filter((item) => item.slug !== blog.slug).slice(0, 2);
  const featuredCakes = getBlogCakes(blog);
  const blogUrl = absoluteUrl(`/blogs/${blog.slug}`);
  const lastModified = getLastModified(blog);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription ?? blog.excerpt,
    image: absoluteUrl(blog.image),
    datePublished: toIsoDate(blog.date),
    dateModified: toIsoDate(lastModified),
    articleSection: blog.category,
    inLanguage: "en-LK",
    mainEntityOfPage: blogUrl,
    url: blogUrl,
    author: { "@type": "Organization", name: BUSINESS.name, url: absoluteUrl("/") },
    publisher: { "@id": absoluteUrl("/#bakery") },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blogs") },
      { "@type": "ListItem", position: 3, name: blog.title, item: blogUrl },
    ],
  };

  return (
    <main>
      <JsonLd data={blogPostingJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Navbar />
      <article className="px-[10.2%] pt-[38px] pb-20 max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pt-7 max-[700px]:pb-14">
        <nav className="mb-[45px] flex flex-wrap items-center gap-[10px] text-[10px] text-[#938680] max-[700px]:mb-[30px] max-[700px]:gap-[7px] max-[700px]:text-[9px] [&_a:hover]:text-rose-dark" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span>
          <Link href="/blogs">Blog</Link><span>/</span>
          <span aria-current="page">{blog.title}</span>
        </nav>

        <header className="mx-auto mb-[30px] max-w-[790px] text-center">
          <p className="eyebrow mb-[15px] justify-center"><span /> {blog.category}</p>
          <h1 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(42px,5vw,64px)] font-normal leading-[1.08] tracking-[-.055em] max-[700px]:text-[44px]">{blog.title}</h1>
          <p className="mx-auto mt-[17px] mb-[15px] max-w-[650px] font-[Georgia,Times_New_Roman,serif] text-[15px] leading-[1.7] text-[#827671] max-[700px]:text-sm">{blog.excerpt}</p>
          <p className="m-0 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[9px] text-[#938680]">
            <time dateTime={toIsoDate(blog.date)}>{blog.date}</time>
            {blog.updated && (
              <>
                <span aria-hidden="true" className="text-rose">·</span>
                <span>Updated <time dateTime={toIsoDate(blog.updated)}>{blog.updated}</time></span>
              </>
            )}
            <span aria-hidden="true" className="text-rose">·</span>
            <span>{getReadingTime(blog)}</span>
          </p>
        </header>

        <div className="relative mx-auto flex h-[320px] w-full max-w-[1040px] items-center justify-center overflow-hidden sm:h-[520px] lg:h-[620px]">
          <Image
            src={blog.image}
            alt={blog.imageAlt}
            fill
            priority
            sizes="(max-width: 700px) 90vw, (max-width: 1200px) 86vw, 1040px"
            className="object-contain"
          />
        </div>

        <div className="mx-auto mt-[30px] max-w-[680px] max-[700px]:mt-[30px]">
          {blog.sections.map((section) => (
            <section className="mb-[30px]" key={section.heading}>
              <h2 className="mb-[11px] font-[Georgia,Times_New_Roman,serif] text-[27px] font-normal tracking-[-.025em] max-[700px]:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p className={`mb-[14px] ${textClass}`} key={paragraph}><RichText text={paragraph} /></p>
              ))}
              {section.list && <SectionList items={section.list} numbered={section.numbered} />}
              {section.table && <SectionTable table={section.table} />}
              {section.outro?.map((paragraph) => (
                <p className={`mb-[14px] ${textClass}`} key={paragraph}><RichText text={paragraph} /></p>
              ))}
            </section>
          ))}

          {blog.faqs && blog.faqs.length > 0 && (
            <section className="mb-[30px]" aria-labelledby="blog-faq-heading">
              <h2 id="blog-faq-heading" className="mb-[11px] font-[Georgia,Times_New_Roman,serif] text-[27px] font-normal tracking-[-.025em] max-[700px]:text-2xl">
                Questions we&apos;re often asked
              </h2>
              <div className="divide-y divide-line border-y border-line">
                {blog.faqs.map((faq) => (
                  <details name="blog-faq" className="group py-1" key={faq.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-[Georgia,Times_New_Roman,serif] text-base marker:content-none [&::-webkit-details-marker]:hidden">
                      {plainText(faq.question)}
                      <span className="font-sans text-2xl font-light text-rose-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className={`m-0 pb-5 pr-8 ${textClass}`}><RichText text={faq.answer} /></p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="mb-[30px] flex flex-col gap-4 bg-cream px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="m-0 font-[Georgia,Times_New_Roman,serif] text-xl tracking-[-.02em]">Planning a cake?</p>
              <p className="mt-1 mb-0 text-[11px] leading-[1.8] text-[#827671]">
                Tell us the date, your guest count and your idea, and we&apos;ll help you choose.
              </p>
            </div>
            <a
              className="text-link w-fit shrink-0 text-rose-dark"
              href={`https://wa.me/94716091425?text=${GENERAL_WEBSITE_ORDER_MESSAGE}`}
            >
              Message us on WhatsApp <BsArrowRight />
            </a>
          </div>

          <Link className="text-link mt-1.5 text-rose-dark" href="/blogs">
            <span aria-hidden="true">←</span> Back to all stories
          </Link>
        </div>
      </article>

      {featuredCakes.length > 0 && (
        <section className="px-[10.2%] pb-[85px] max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pb-[62px]" aria-labelledby="blog-cakes-heading">
          <div className="mb-[30px] flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow"><span /> From this guide</p>
              <h2 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(38px,4vw,52px)] font-normal tracking-[-.05em]" id="blog-cakes-heading">
                Cakes in this <em className="font-normal text-rose">story.</em>
              </h2>
            </div>
            <Link
              className="group/link text-link text-rose-dark inline-flex w-fit items-center gap-2 border-b border-line pb-1 transition-colors hover:text-ink"
              href="/shop"
            >
              All cakes
              <FiArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-[38px] min-[1001px]:grid-cols-4 max-[700px]:gap-x-[13px] max-[700px]:gap-y-7 [&_h3]:text-[19px] [&_p]:text-[10px]">
            {featuredCakes.map((cake, index) => (
              <CakeCard cake={cake} index={index} key={cake.slug} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-cream px-[10.2%] pt-[68px] pb-[85px] max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pt-[50px] max-[700px]:pb-[62px]" aria-labelledby="related-stories-heading">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-[30px] gap-4">
          <div>
            <p className="eyebrow"><span /> Keep the sweetness going</p>
            <h2 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(38px,4vw,52px)] font-normal tracking-[-.05em]" id="related-stories-heading">More little <em className="font-normal text-rose">stories.</em></h2>
          </div>
          <Link
            className="group/link text-link text-rose-dark inline-flex items-center gap-2 pb-1 border-b border-line w-fit transition-colors hover:text-ink"
            href="/blogs"
          >
            All stories
            <FiArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-[34px] max-[700px]:grid-cols-1 max-[700px]:gap-7">
          {relatedBlogs.map((item) => (
            <article key={item.slug}>
              <Link className="group relative block aspect-[1.48] w-full overflow-hidden bg-[#f1e8df] max-[700px]:aspect-[1.4]" href={`/blogs/${item.slug}`}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 700px) 90vw, 42vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
                />
              </Link>
              <div className="pt-4">
                <p className="m-0 flex flex-wrap gap-x-[14px] gap-y-2 text-[9px] tracking-[.04em] text-[#938680]">
                  <span className="text-rose-dark uppercase">{item.category}</span>
                  <span>{item.date}</span>
                </p>
                <h3 className="mt-[11px] mb-2 font-[Georgia,Times_New_Roman,serif] text-[25px] font-normal tracking-[-.025em]"><Link href={`/blogs/${item.slug}`}>{item.title}</Link></h3>
                <p className="m-0 text-[11px] leading-[1.8] text-[#827671]">{item.excerpt}</p>
                <Link className="mt-[13px] inline-flex items-center gap-2 text-[10px] text-rose-dark" href={`/blogs/${item.slug}`}>
                  Read the story
                  <FiArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
