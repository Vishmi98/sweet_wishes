import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

import CakeCard from "./CakeCard";

import type { CakeCategory } from "@/constants/categories";
import { cakes } from "@/constants/data";
import { GENERAL_WEBSITE_ORDER_MESSAGE } from "@/constants/pricing";
import { activeCategories, getCakesInCategory } from "@/lib/cakes";
import { SERVICE_AREAS } from "@/lib/site";

type ShopCatalogProps = {
  /** Show one category (its page at /shop/<slug>). Omit for all cakes on /shop. */
  category?: CakeCategory;
};

const allCakesIntro =
  "From just-because cupcakes to the cake everyone remembers, homemade in Ambalangoda. Find the one that feels like you.";

const deliveryTowns = new Intl.ListFormat("en", { type: "conjunction" }).format(
  SERVICE_AREAS.filter((town) => town !== "Ambalangoda"),
);

export default function ShopCatalog({ category }: ShopCatalogProps) {
  const visibleCakes = category ? getCakesInCategory(category) : cakes;
  const intro = category?.intro ?? allCakesIntro;
  // Filters are links so each category has its own URL that search engines can find.
  const filters = [
    { href: "/shop", label: "All treats", active: !category },
    ...activeCategories.map((item) => ({
      href: `/shop/${item.slug}`,
      label: item.name,
      active: item.slug === category?.slug,
    })),
  ];

  return (
    <section className="min-h-[70vh] px-[10.2%] pt-10 pb-[95px] max-[1000px]:px-[7%] max-[700px]:px-[7%] max-[700px]:pt-[30px] max-[700px]:pb-[68px]">
      <nav className="mb-11 flex items-center gap-[10px] text-[10px] text-[#938680] max-[700px]:mb-[34px] [&_a:hover]:text-rose-dark" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        {category ? (
          <>
            <Link href="/shop">Our cakes</Link><span>/</span>
            <span aria-current="page">{category.label}</span>
          </>
        ) : (
          <span aria-current="page">Our cakes</span>
        )}
      </nav>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-[30px]">
        <div>
          <p className="eyebrow"><span /> {category ? "Baked to order, just for you" : "A little something for every occasion"}</p>
          <h1 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(44px,5.3vw,70px)] font-normal leading-[1.05] tracking-[-.055em] max-[700px]:text-[46px]">
            {category ? (
              <>{category.heading} <em className="font-normal text-rose">{category.headingAccent}</em></>
            ) : (
              <>All the <em className="font-normal text-rose">good things.</em></>
            )}
          </h1>
        </div>
        <p className="hidden md:block mt-0 mb-[5px] max-w-[290px] text-[11px] leading-[1.8] text-[#827671] max-[700px]:mt-0 items-end">
          {intro}
        </p>
        <div className="flex md:hidden items-center justify-between gap-5">
          <p className="mt-0 mb-[5px] max-w-[290px] text-[11px] leading-[1.8] text-[#827671] max-[700px]:mt-0">
            {intro}
          </p>
          <span className="text-[10px] text-[#938680] md:hidden block">
            {String(visibleCakes.length).padStart(2, "0")} little treats
          </span>
        </div>
      </div>
      <div className="mt-[38px] mb-[23px] flex items-center justify-between border-b border-line pb-[14px] max-[700px]:mt-[29px] max-[700px]:items-start max-[700px]:gap-3">
        <nav className="flex gap-[25px] max-[700px]:gap-[14px] max-[390px]:gap-[10px]" aria-label="Cake categories">
          {filters.map((filter) => (
            <Link
              key={filter.href}
              href={filter.href}
              scroll={false}
              aria-current={filter.active ? "page" : undefined}
              className={`relative cursor-pointer pb-[7px] text-sm text-[#92847f] hover:text-ink max-[700px]:text-[9px] ${filter.active ? "text-ink after:absolute after:right-0 after:bottom-[-15px] after:left-0 after:h-px after:bg-rose after:content-['']" : ""}`}
            >
              {filter.label}
            </Link>
          ))}
        </nav>
        <span className="text-[10px] text-[#938680] hidden md:block">
          {String(visibleCakes.length).padStart(2, "0")} little treats
        </span>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-[38px] pb-8 min-[1001px]:grid-cols-4 max-[700px]:gap-x-[13px] max-[700px]:gap-y-7 [&_h3]:text-[19px] [&_p]:text-[10px]">
        {visibleCakes.map((cake) => (
          <CakeCard cake={cake} index={cakes.indexOf(cake)} key={cake.slug} />
        ))}
      </div>
      {category && (
        <div className="mt-[54px] grid gap-5 border-t border-line pt-10 md:grid-cols-[1fr_1.2fr] md:gap-10">
          <h2 className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(28px,3vw,38px)] font-normal leading-[1.1] tracking-[-.04em]">
            {category.label}, <em className="font-normal text-rose">delivered.</em>
          </h2>
          <div className="space-y-3 text-[11px] leading-[1.8] text-[#827671]">
            <p className="m-0">
              Every cake is baked to order in our Ambalangoda kitchen, so pre-orders are recommended.
              Choose a design above, or send us a photo of your own idea on WhatsApp.
            </p>
            <p className="m-0">
              We deliver to {deliveryTowns}. The delivery fee depends on your location: share it with us on
              WhatsApp and we&apos;ll confirm the fee and your final total.
            </p>
          </div>
        </div>
      )}
      <div className="mt-[54px] flex items-center justify-between gap-4 border-t border-line py-5 text-[11px] text-[#827671]">
        <span>Have a special idea in mind?</span>
        <a
          className="text-link text-rose-dark"
          href={`https://wa.me/94716091425?text=${GENERAL_WEBSITE_ORDER_MESSAGE}`}
        >
          Let&apos;s dream it up <BsArrowRight />
        </a>
      </div>
    </section>
  );
}
