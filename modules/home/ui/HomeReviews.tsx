import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

import { averageRating, googleReviews, reviewCount } from "@/constants/reviews";
import { GoogleReviewLinks, ReviewCard } from "@/modules/reviews/ui/ReviewCard";

/** The three newest Google reviews. Hidden until there is at least one review in constants/reviews.ts. */
export default function HomeReviews() {
  if (reviewCount === 0) return null;

  return (
    <section
      className="border-b border-line px-[10.2%] py-[76px] max-[1000px]:px-[7%] max-[700px]:py-[55px]"
      aria-labelledby="home-reviews-heading"
    >
      <div className="mb-[30px] flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow"><span /> Rated {averageRating} on Google</p>
          <h2
            className="m-0 font-[Georgia,Times_New_Roman,serif] text-[clamp(38px,4vw,52px)] font-normal leading-[1.08] tracking-[-.05em]"
            id="home-reviews-heading"
          >
            Kind words, <em className="font-normal text-rose">shared.</em>
          </h2>
        </div>
        <Link className="text-link w-fit text-rose-dark" href="/reviews">
          Read all {reviewCount} {reviewCount === 1 ? "review" : "reviews"} <BsArrowRight />
        </Link>
      </div>
      <ul className="m-0 grid list-none grid-cols-3 gap-5 p-0 max-[1000px]:grid-cols-2 max-[700px]:grid-cols-1">
        {googleReviews.slice(0, 3).map((review) => (
          <li key={`${review.name}-${review.postedMonth}`}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
      <div className="mt-9">
        <GoogleReviewLinks />
      </div>
    </section>
  );
}
