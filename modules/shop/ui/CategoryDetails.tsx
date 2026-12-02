import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

import PriceTable from "./PriceTable";

import type { CakeCategory } from "@/constants/categories";
import { formatPrice } from "@/constants/pricing";
import { getCakesInCategory, getPriceRange } from "@/lib/cakes";
import { DELIVERY_TOWNS } from "@/lib/site";

const sectionClass =
  "mt-[54px] grid gap-5 border-t border-line pt-10 md:grid-cols-[1fr_1.2fr] md:gap-10";
const headingClass =
  "m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(28px,3vw,38px)] font-normal leading-[1.1] tracking-[-.04em]";

/** Price list, delivery and questions shown under the cakes on a category page (/shop/<category-slug>). */
export default function CategoryDetails({ category }: { category: CakeCategory }) {
  const { from, to } = getPriceRange(category);
  const priceRange =
    from === to ? formatPrice(from) : `from ${formatPrice(from)} to ${formatPrice(to)}`;

  const faqs = [
    {
      question: `How much do ${category.inlineLabel} cost in Ambalangoda?`,
      answer: `${category.label} at Sweet Wishes cost ${priceRange}, depending on the size and design. These are starting prices for the size shown in the price list above, and delivery is extra.`,
    },
    ...(category.faqs ?? []),
  ];

  return (
    <>
      <section className={sectionClass} aria-labelledby="price-list-heading">
        <div>
          <h2 id="price-list-heading" className={headingClass}>
            {category.label} <em className="font-normal text-rose">price list.</em>
          </h2>
          <p className="mt-4 mb-6 max-w-[340px] text-[11px] leading-[1.8] text-[#827671]">
            Our {category.inlineLabel} cost {priceRange}. Prices are for the size shown, and the
            final price is confirmed with you on WhatsApp.
          </p>
          <Link className="text-link text-rose-dark" href="/cake-price-list">
            Prices for all our cakes <BsArrowRight />
          </Link>
        </div>
        <PriceTable cakes={getCakesInCategory(category)} caption={`${category.label} prices`} />
      </section>

      <section className={sectionClass} aria-labelledby="delivery-heading">
        <h2 id="delivery-heading" className={headingClass}>
          {category.label}, <em className="font-normal text-rose">delivered.</em>
        </h2>
        <div className="space-y-3 text-[11px] leading-[1.8] text-[#827671]">
          <p className="m-0">
            Every cake is baked to order in our Ambalangoda kitchen, so pre-orders are recommended.
            Choose a design above, or send us a photo of your own idea on WhatsApp.
          </p>
          <p className="m-0">
            We deliver to {DELIVERY_TOWNS}. The delivery fee depends on your location: share it with us on
            WhatsApp and we&apos;ll confirm the fee and your final total.
          </p>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="category-faq-heading">
        <h2 id="category-faq-heading" className={headingClass}>
          Good to <em className="font-normal text-rose">know.</em>
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details name="category-faq" className="group py-1" key={faq.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-[Georgia,Times_New_Roman,serif] text-base marker:content-none [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="font-sans text-2xl font-light text-rose-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="m-0 max-w-[600px] pb-5 pr-8 text-[11px] leading-[1.8] text-[#766c68]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
