import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { FiArrowUpRight } from "react-icons/fi";

import type { CakeCategory } from "@/constants/categories";
import { cakes } from "@/constants/data";
import {
  formatPrice,
  getDiscountedPrice,
  isCakeDiscounted,
  WEBSITE_DISCOUNT_PERCENTAGE,
} from "@/constants/pricing";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ProductOrderOptions from "@/modules/shop/ui/ProductOrderOptions";
import CakeCard from "@/modules/shop/ui/CakeCard";
import ShopCatalog from "@/modules/shop/ui/ShopCatalog";
import JsonLd from "../../components/JsonLd";
import {
  activeCategories,
  cakeImageAlt,
  cakeMetaDescription,
  categoryMetaDescription,
  getActiveCategory,
  getCakesInCategory,
  getCategoryOfCake,
  getDisplayPrice,
} from "@/lib/cakes";
import { absoluteUrl, BUSINESS, pageMetadata } from "@/lib/site";

// This route serves both category pages (/shop/birthday-cakes) and cake pages (/shop/<cake-slug>).
// lib/cakes.ts fails the build if a category and a cake ever share a slug.
type CakePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...activeCategories, ...cakes].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CakePageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getActiveCategory(slug);

  if (category) {
    const [firstCake] = getCakesInCategory(category);
    return pageMetadata({
      title: category.title,
      description: categoryMetaDescription(category),
      path: `/shop/${category.slug}`,
      image: firstCake.image,
      imageAlt: cakeImageAlt(firstCake),
    });
  }

  const cake = cakes.find((item) => item.slug === slug);

  if (!cake) {
    return { title: "Cake not found", robots: { index: false } };
  }

  return pageMetadata({
    title: cake.name,
    description: cakeMetaDescription(cake),
    path: `/shop/${cake.slug}`,
    image: cake.image,
    imageAlt: cakeImageAlt(cake),
  });
}

export default function CakePage({ params }: CakePageProps) {
  return (
    <Suspense fallback={<p className="grid min-h-[55vh] place-items-center font-[Georgia,Times_New_Roman,serif] text-lg text-muted">Finding your sweet thing...</p>}>
      <CakePageContent params={params} />
    </Suspense>
  );
}

async function CakePageContent({ params }: CakePageProps) {
  const { slug } = await params;
  const activeCategory = getActiveCategory(slug);

  if (activeCategory) {
    return <CategoryPage category={activeCategory} />;
  }

  const cake = cakes.find((item) => item.slug === slug);

  if (!cake) {
    notFound();
  }

  // Filter other cakes by the same category, excluding the current cake, and limit to 4
  const otherCakes = cakes
    .filter((item) => item.category === cake.category && item.slug !== cake.slug)
    .slice(0, 4);
  const hasDiscount = isCakeDiscounted(cake.slug);
  const cakeUrl = absoluteUrl(`/shop/${cake.slug}`);
  const category = getCategoryOfCake(cake);
  const categoryUrl = absoluteUrl(`/shop/${category.slug}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: cake.name,
    image: absoluteUrl(cake.image),
    description: cake.story,
    category: cake.category,
    brand: { "@type": "Brand", name: BUSINESS.name },
    offers: {
      "@type": "Offer",
      url: cakeUrl,
      price: getDisplayPrice(cake),
      priceCurrency: "LKR",
      availability: "https://schema.org/InStock",
      seller: { "@id": absoluteUrl("/#bakery") },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Our cakes", item: absoluteUrl("/shop") },
      { "@type": "ListItem", position: 3, name: category.label, item: categoryUrl },
      { "@type": "ListItem", position: 4, name: cake.name, item: cakeUrl },
    ],
  };

  return (
    <main>
      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Navbar />
      <section className="px-[10.2%] pt-10 pb-[76px] max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pt-[30px] max-[700px]:pb-[54px]">
        <nav className="mb-9 flex flex-wrap items-center gap-[10px] text-[10px] text-[#938680] max-[700px]:mb-[25px] max-[700px]:gap-[7px] max-[700px]:text-[9px] [&_a:hover]:text-rose-dark" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span>
          <Link href="/shop">Our cakes</Link><span>/</span>
          <Link href={`/shop/${category.slug}`}>{category.label}</Link><span>/</span>
          <span aria-current="page">{cake.name}</span>
        </nav>
        <div className="mx-auto grid max-w-[1160px] grid-cols-[1.05fr_.95fr] items-start gap-[clamp(45px,8vw,110px)] max-[1000px]:gap-[38px] max-[700px]:grid-cols-1 max-[700px]:gap-[23px]">
          <div>
            <div className="relative min-h-[500px] overflow-hidden bg-[#f1e8df] max-[1000px]:min-h-[410px] max-[700px]:min-h-[clamp(280px,90vw,460px)]">
              <Image
                src={cake.image}
                alt={cakeImageAlt(cake)}
                fill
                priority
                sizes="(max-width: 700px) 90vw, 55vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-right font-[Georgia,Times_New_Roman,serif] text-xs italic text-[#938680]">A little love, in every layer.</p>
          </div>

          <div className="py-3 max-[700px]:pt-[3px]">
            <p className="eyebrow mb-[15px]"><span /> {cake.category} · baked fresh</p>
            <h1 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(44px,4.8vw,62px)] font-normal leading-[1.05] tracking-[-.055em] max-[700px]:text-[48px]">{cake.name}</h1>
            <p className="mt-3 mb-[18px] font-[Georgia,Times_New_Roman,serif] text-base leading-[1.6] text-[#827671]">{cake.description}</p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {hasDiscount && (
                <del className="font-sans text-sm text-[#938680]">{formatPrice(cake.price)}</del>
              )}
              <strong className="font-[Georgia,Times_New_Roman,serif] text-3xl whitespace-nowrap font-semibold text-rose-dark">
                {formatPrice(getDiscountedPrice(cake.price, hasDiscount))}
              </strong>
              {hasDiscount && (
                <span className="text-[10px] text-[#3f7963]">{WEBSITE_DISCOUNT_PERCENTAGE}% off</span>
              )}
            </div>
            <div className="my-[23px] h-px bg-line" />
            <p className="mb-[25px] text-xs leading-[1.9] text-[#766c68]">{cake.story}</p>

            <div className="mb-5">
              <h2 className="mb-[10px] font-[Georgia,Times_New_Roman,serif] text-[15px] font-normal">Made with</h2>
              <ul className="m-0 flex list-none flex-wrap gap-[7px] p-0">
                {cake.ingredients.map((ingredient) => (
                  <li className="bg-cream px-[10px] py-[7px] text-[9px] text-[#74645f]" key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <ProductOrderOptions cake={cake} />
          </div>
        </div>
      </section>

      <section className="bg-cream px-[10.2%] pt-[68px] pb-[20px] max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pt-[54px] max-[700px]:pb-[65px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-[30px] gap-4">
          <div>
            <p className="eyebrow">
              <span /> There&apos;s always room for one more
            </p>
            <h2 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(38px,4vw,52px)] font-normal tracking-[-.05em] leading-[1.08]">
              More to <em className="font-normal text-rose">fall for.</em>
            </h2>
          </div>

          <Link
            className="group/link text-link text-rose-dark inline-flex items-center gap-2 pb-1 border-b border-line w-fit transition-colors hover:text-ink"
            href={`/shop/${category.slug}`}
          >
            See all {category.label.toLowerCase()}
            <FiArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-8 min-[1001px]:grid-cols-4 md:pb-20 max-[700px]:gap-x-[13px]">
          {otherCakes.map((item, index) => (
            <CakeCard cake={item} index={index} key={item.slug} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function CategoryPage({ category }: { category: CakeCategory }) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Our cakes", item: absoluteUrl("/shop") },
      { "@type": "ListItem", position: 3, name: category.label, item: absoluteUrl(`/shop/${category.slug}`) },
    ],
  };

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <Navbar />
      <ShopCatalog category={category} />
      <Footer />
    </main>
  );
}
