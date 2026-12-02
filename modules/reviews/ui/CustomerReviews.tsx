import Link from "next/link";

import { GoogleReviewLinks, ReviewCard, ReviewStars } from "./ReviewCard";

import { averageRating, googleReviews, reviewCount } from "@/constants/reviews";

export default function CustomerReviews() {
  return (
    <section
      className="mx-auto max-w-[1160px] px-[10.2%] py-[68px] max-[1000px]:px-[7%] max-[700px]:py-[48px]"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6">
        <div>
          <p className="eyebrow mb-3"><span /> From our Google reviews</p>
          <h2
            className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(34px,4vw,48px)] font-normal tracking-[-.045em]"
            id="customer-reviews-heading"
          >
            Kind words, <em className="font-normal text-rose">shared.</em>
          </h2>
        </div>
        <div className="text-right">
          {reviewCount > 0 ? (
            <div className="flex flex-row items-center gap-4 md:flex-col md:items-end md:gap-0">
              <p className="m-0 flex items-center justify-end gap-2 font-[Georgia,Times_New_Roman,serif] text-xl">
                <ReviewStars rating={Number(averageRating)} />
                {averageRating}
              </p>
              <p className="mt-1 mb-0 text-[10px] text-[#827671]">
                {reviewCount} Google {reviewCount === 1 ? "review" : "reviews"}
              </p>
            </div>
          ) : (
            <p className="m-0 text-[10px] text-[#827671]">Customer stories will appear here</p>
          )}
        </div>
      </div>

      {reviewCount > 0 ? (
        <>
          <ul className="m-0 grid list-none grid-cols-2 gap-5 p-0 max-[700px]:grid-cols-1">
            {googleReviews.map((review) => (
              <li key={`${review.name}-${review.postedMonth}`}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <GoogleReviewLinks />
          </div>
        </>
      ) : (
        <div className="bg-cream px-6 py-14 text-center max-[700px]:px-4 max-[700px]:py-11">
          <span className="font-[Georgia,Times_New_Roman,serif] text-3xl text-rose-dark" aria-hidden="true">“</span>
          <h3 className="mt-2 mb-0 font-[Georgia,Times_New_Roman,serif] text-2xl font-normal">
            Your kind words belong here.
          </h3>
          <p className="mx-auto mt-3 mb-0 max-w-[420px] leading-[1.8] text-[#827671]">
            We don&apos;t have any customer reviews to share just yet.
          </p>
          <Link className="text-link mt-6 text-rose-dark" href="/shop">
            Find your celebration cake
          </Link>
        </div>
      )}
    </section>
  );
}
