export type GoogleReview = {
  /** First name and last initial, e.g. "Malmi T.", for the reviewer's privacy. */
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Month it was posted, as "YYYY-MM". Google shows "a week ago": convert that to the month. */
  postedMonth: string;
  /** The review text copied exactly from Google, emojis included. */
  comment: string;
};

/**
 * Real reviews from our Google Business Profile, newest first. Copy new ones in as they arrive,
 * including any that are less than 5 stars, so the rating shown on the site stays honest.
 *
 * Don't add schema.org Review or AggregateRating markup for these: Google doesn't show stars for
 * a business's reviews of itself, and its rules forbid marking up reviews copied from another site.
 */
export const googleReviews: GoogleReview[] = [
  {
    name: "Malmi Tharindi",
    rating: 5,
    postedMonth: "2026-11",
    comment:
      "The perfect cake for every occasion! Beautifully made, incredibly soft, fresh, and absolutely delicious. Highly recommended for anyone looking for a cake that tastes as good as it looks! 💗",
  },
  {
    name: "u gayashan",
    rating: 5,
    postedMonth: "2026-11",
    comment: "The best tasty homemade cake in down south",
  },
  {
    name: "Kushan Udara",
    rating: 5,
    postedMonth: "2026-11",
    comment: "One of the best homemade cakes I've ever tasted. Highly recommended!",
  },
  {
    name: "ishini udara",
    rating: 5,
    postedMonth: "2026-11",
    comment:
      "Excellent service, amazing quality, and stunning cake designs. I'm extremely happy with my order. Fresh, soft, and delicious. Definitely ordering again",
  },
  {
    name: "Shanjit Premkumar",
    rating: 5,
    postedMonth: "2026-11",
    comment:
      "Got a cake delivered was on time. Cake was as shown before and was moist",
  },
];

export const reviewCount = googleReviews.length;

/** Average star rating to one decimal place, e.g. "4.8". Empty when there are no reviews. */
export const averageRating =
  reviewCount === 0
    ? ""
    : (googleReviews.reduce((total, review) => total + review.rating, 0) / reviewCount).toFixed(1);

/** "2026-11" → "November 2026". */
export function formatReviewMonth(postedMonth: string) {
  const [year, month] = postedMonth.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}
