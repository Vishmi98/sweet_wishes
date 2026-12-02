import { BsArrowRight } from "react-icons/bs";

import { formatReviewMonth, type GoogleReview } from "@/constants/reviews";
import { BUSINESS } from "@/lib/site";

export function ReviewStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          className={rating >= index + 0.5 ? "text-[#c58a46]" : "text-[#d9cec4]"}
          key={index}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </span>
  );
}

export function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="m-0 flex h-full flex-col border border-line bg-white p-5 max-[700px]:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ReviewStars rating={review.rating} />
        <time className="text-[9px] text-[#938680]" dateTime={review.postedMonth}>
          {formatReviewMonth(review.postedMonth)}
        </time>
      </div>
      <blockquote className="m-0 mt-4 flex-1">
        <p className="m-0 text-sm leading-[1.8] text-[#766c68]">{review.comment}</p>
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
        <span className="text-[10px] font-medium text-ink">{review.name}</span>
        <span className="text-[9px] text-[#827671]">Review on Google</span>
      </figcaption>
    </figure>
  );
}

/** "Read all reviews on Google" and "Review us on Google" links. Each is hidden until its link is set in lib/site.ts. */
export function GoogleReviewLinks() {
  const { profileUrl, writeReviewUrl } = BUSINESS.google;
  if (!profileUrl && !writeReviewUrl) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-[26px] gap-y-4">
      {writeReviewUrl && (
        <a className="button button-dark" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">
          Review us on Google <BsArrowRight />
        </a>
      )}
      {profileUrl && (
        <a className="text-link text-rose-dark" href={profileUrl} target="_blank" rel="noopener noreferrer">
          Read all reviews on Google <BsArrowRight />
        </a>
      )}
    </div>
  );
}
