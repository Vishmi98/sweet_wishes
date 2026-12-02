export type CakeCategory = {
  /** URL slug: the page lives at /shop/<slug>. Must not match any cake's slug. */
  slug: string;
  /** Must match the `category` field of cakes in constants/data.ts exactly. Also used as the shop filter label. */
  name: string;
  /** Sentence-case name for breadcrumbs and links. */
  label: string;
  /** The name as written mid-sentence, e.g. "birthday cakes". Keep proper nouns capitalised ("Christmas cakes"). */
  inlineLabel: string;
  /** Page title without the brand (the layout appends " | Sweet Wishes"). */
  title: string;
  /** Big page heading; `headingAccent` follows it in the rose italic style. */
  heading: string;
  headingAccent: string;
  /** One or two sentences shown under the heading. Keep it unique to this category. */
  intro: string;
  /** Search result snippet, about 130 characters. The starting price is appended automatically. */
  description: string;
  /**
   * Extra questions for the FAQ on the category page. A "How much do ... cost?" question
   * with live prices is always shown first, so don't put prices in these answers.
   */
  faqs?: { question: string; answer: string }[];
};

/**
 * Each category gets its own page at /shop/<slug> once at least one cake in
 * constants/data.ts uses its `name`. Categories with no cakes get no page.
 */
export const cakeCategories: CakeCategory[] = [
  {
    slug: "birthday-cakes",
    name: "Birthday Cakes",
    label: "Birthday cakes",
    inlineLabel: "birthday cakes",
    title: "Birthday Cakes in Ambalangoda with Prices",
    heading: "Birthday cakes",
    headingAccent: "in Ambalangoda.",
    intro:
      "Personalised birthday cakes with names, ages and themes, baked to order in butter or chocolate. Pick a design below or send us your own idea.",
    description:
      "Birthday cake designs with prices: personalised butter and chocolate cakes baked to order in Ambalangoda, delivered to nearby towns.",
    faqs: [
      {
        question: "Can you write a name, age or message on the cake?",
        answer:
          "Yes. Every birthday cake is personalised. Tell us the name, age and any message when you order on WhatsApp, and we'll add it to the design.",
      },
      {
        question: "Which flavours do your birthday cakes come in?",
        answer:
          "Our birthday cakes are baked as butter cake or chocolate cake, then finished with buttericing, fondant decorations or chocolate ganache, depending on the design.",
      },
      {
        question: "Can I order a birthday cake from my own design?",
        answer:
          "Yes. Send us a photo of the design you like, or describe your idea, on WhatsApp. We'll let you know what we can make and confirm the price with you.",
      },
    ],
  },
  {
    slug: "cupcakes",
    name: "Cup Cakes",
    label: "Cupcakes",
    inlineLabel: "cupcakes",
    title: "Cupcakes in Ambalangoda",
    heading: "Cupcakes",
    headingAccent: "in Ambalangoda.",
    intro:
      "Cupcake boxes and bento cake sets for birthdays, parties and gifts, each one decorated by hand in buttericing.",
    description:
      "Cupcake boxes and bento cake sets for birthdays, parties and gifts, baked to order in Ambalangoda with delivery to nearby towns.",
  },
  {
    slug: "wedding-anniversary-cakes",
    name: "Anniversary/ Wedding Cakes",
    label: "Wedding & anniversary cakes",
    inlineLabel: "wedding & anniversary cakes",
    title: "Wedding & Anniversary Cakes in Ambalangoda",
    heading: "Wedding & anniversary cakes",
    headingAccent: "in Ambalangoda.",
    intro:
      "Elegant buttericing cakes for anniversaries, bridal celebrations and weddings, finished with fresh roses, gold toppers and personal messages.",
    description:
      "Wedding, anniversary and bride-to-be cakes baked to order in Ambalangoda, delivered to Galle, Bentota, Hikkaduwa and nearby towns.",
  },
  {
    slug: "custom-cakes",
    name: "Custom Cakes",
    label: "Custom cakes",
    inlineLabel: "custom cakes",
    title: "Custom Cakes in Ambalangoda",
    heading: "Custom cakes",
    headingAccent: "in Ambalangoda.",
    intro:
      "Shop openings, bachelor parties, sculpted designs: tell us the occasion and we'll design a cake around it. Share your idea on WhatsApp to get started.",
    description:
      "Custom and sculpted cakes designed around your idea, baked to order in Ambalangoda. Share your design on WhatsApp for a quote.",
  },
  {
    slug: "christmas-cakes",
    name: "Christmas Cakes",
    label: "Christmas cakes",
    inlineLabel: "Christmas cakes",
    title: "Christmas Cakes in Ambalangoda",
    heading: "Christmas cakes",
    headingAccent: "in Ambalangoda.",
    intro:
      "Festive butter cakes decorated by hand in buttericing, for family tables, office parties and gifts. Order early to have yours delivered before Christmas Day.",
    description:
      "Decorated Christmas butter cakes baked to order in Ambalangoda, delivered to Galle, Hikkaduwa and nearby towns. Order early for Christmas.",
  },
];
