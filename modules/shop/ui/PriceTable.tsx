import Link from "next/link";

import { formatPrice, isCakeDiscounted } from "@/constants/pricing";
import { cakeSize, getDisplayPrice, type Cake } from "@/lib/cakes";

type PriceTableProps = {
  cakes: Cake[];
  /** Read by screen readers, e.g. "Birthday cake prices". */
  caption: string;
};

/** A plain HTML table of cakes and prices, so customers and search engines can read every price at a glance. */
export default function PriceTable({ cakes, caption }: PriceTableProps) {
  return (
    <table className="w-full border-collapse text-left text-[11px] text-[#766c68]">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line text-[9px] tracking-[.08em] text-[#938680] uppercase">
          <th scope="col" className="py-3 pr-4 font-normal">Cake</th>
          <th scope="col" className="py-3 pr-4 font-normal">Size &amp; flavour</th>
          <th scope="col" className="py-3 text-right font-normal">Price</th>
        </tr>
      </thead>
      <tbody>
        {cakes.map((cake) => {
          const hasDiscount = isCakeDiscounted(cake.slug);

          return (
            <tr className="border-b border-line" key={cake.slug}>
              <th scope="row" className="py-3 pr-4 align-top font-[Georgia,Times_New_Roman,serif] text-sm font-normal text-ink max-[700px]:text-[13px]">
                <Link className="transition-colors hover:text-rose-dark" href={`/shop/${cake.slug}`}>
                  {cake.name}
                </Link>
              </th>
              <td className="py-3 pr-4 align-top leading-[1.6]">{cakeSize(cake)}</td>
              <td className="py-3 text-right align-top whitespace-nowrap">
                <span className="flex flex-col items-end gap-0.5 sm:flex-row sm:items-baseline sm:justify-end sm:gap-2">
                  {hasDiscount && (
                    <del className="text-[10px] text-[#938680]">{formatPrice(cake.price)}</del>
                  )}
                  <strong className="font-[Georgia,Times_New_Roman,serif] text-[13px] font-semibold text-rose-dark">
                    {formatPrice(getDisplayPrice(cake))}
                  </strong>
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
