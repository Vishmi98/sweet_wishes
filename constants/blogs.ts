import { cakes } from "./data";
import {
  flowerBouquetOptions,
  formatPrice,
  isCakeDiscounted,
  photoFrameOptions,
  WEBSITE_DISCOUNT_PERCENTAGE,
} from "./pricing";
import { getActiveCategory, getDisplayPrice, getPriceRange } from "@/lib/cakes";
import { DELIVERY_TOWNS } from "@/lib/site";

/*
 * Writing a post
 * - In paragraphs, list items, table cells and FAQ answers, write [link text](/shop/birthday-cakes)
 *   for a link and **text** for bold. Linking to a page that doesn't exist stops the build.
 * - Use cakeLink() and cakePrice() for our cakes, so names and prices stay in step with constants/data.ts.
 * - Newest post first: the first post is the big featured one on /blogs.
 * - Never change a published slug: links and search rankings point at the old URL.
 */

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  /** Bullet points shown after the paragraphs. */
  list?: string[];
  /** Show the list as numbered steps instead of bullets. */
  numbered?: boolean;
  /** A small table shown after the list. The first column is each row's heading. */
  table?: { caption: string; headers: string[]; rows: string[][] };
  /** Paragraphs shown after the list or table. */
  outro?: string[];
};

export type BlogPost = {
  /** The post lives at /blogs/<slug>. */
  slug: string;
  /** Big heading on the page. */
  title: string;
  /** Title in search results, if it should differ from `title`. Aim for under 60 characters; the layout appends " | Sweet Wishes". */
  metaTitle?: string;
  /** Snippet in search results, about 150 characters. The excerpt is used if this is missing. */
  metaDescription?: string;
  category: string;
  /** Publication date, e.g. "December 2, 2026". */
  date: string;
  /** Date of the last real change to the content, same format. Leave it out until the post changes. */
  updated?: string;
  /** Intro under the title and on the blog list. Plain text: no links or bold. */
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: BlogSection[];
  /** Questions answered at the end of the post. */
  faqs?: { question: string; answer: string }[];
  /** Cakes (slugs from constants/data.ts) shown as cards after the post. */
  cakeSlugs?: string[];
};

function findCake(slug: string) {
  const cake = cakes.find((item) => item.slug === slug);
  if (!cake) {
    throw new Error(
      `A blog post in constants/blogs.ts mentions the cake "${slug}", which is not in constants/data.ts. Update the post.`,
    );
  }
  return cake;
}

/** A link to a cake's page using the cake's current name. */
function cakeLink(slug: string) {
  return `[${findCake(slug).name}](/shop/${slug})`;
}

/** What a customer pays today, e.g. "LKR 6,000", noting the website discount when the cake has one. */
function cakePrice(slug: string) {
  const price = formatPrice(getDisplayPrice(findCake(slug)));
  return isCakeDiscounted(slug) ? `${price} with the ${WEBSITE_DISCOUNT_PERCENTAGE}% website discount` : price;
}

/** Price range of a category after website discounts: "from LKR 5,800 to LKR 12,000", or one price. */
function categoryPriceRange(categorySlug: string) {
  const category = getActiveCategory(categorySlug);
  if (!category) {
    throw new Error(
      `A blog post in constants/blogs.ts quotes prices for "${categorySlug}", which has no cakes. Update the post.`,
    );
  }
  const { from, to } = getPriceRange(category);
  return from === to ? formatPrice(from) : `from ${formatPrice(from)} to ${formatPrice(to)}`;
}

function startingPrice(categorySlug: string) {
  return categoryPriceRange(categorySlug).replace(/^from /, "").split(" to ")[0];
}

const framesFrom = formatPrice(Math.min(...photoFrameOptions.map((option) => option.price)));
const bouquetsFrom = formatPrice(Math.min(...flowerBouquetOptions.map((option) => option.price)));

const SIZE_GUIDE = "/blogs/how-many-people-does-a-1kg-cake-serve";
const FROSTING_GUIDE = "/blogs/buttericing-vs-fresh-cream-vs-fondant";

export const blogs: BlogPost[] = [
  {
    slug: "christmas-cake-ideas-sri-lanka",
    title: "Christmas Cake Ideas: Rich Cake or a Decorated Butter Cake?",
    metaTitle: "Christmas Cake Ideas in Sri Lanka: Rich Cake vs Butter Cake",
    metaDescription:
      "Rich cake or a decorated Christmas butter cake? How they differ, which suits your celebration, prices, and when to order in Ambalangoda and nearby towns.",
    category: "Seasonal guide",
    date: "December 2, 2026",
    excerpt:
      "Sri Lankan rich cake is a Christmas tradition, but a decorated butter cake is the one everyone gathers around on the day. Here is how the two differ, which suits your celebration, and how to get a festive cake in time for Christmas.",
    image: "/bl7.png",
    imageAlt:
      "Santa Claus Christmas butter cake in red buttericing with a Santa topper, a Christmas tree, a teddy bear and gift decorations",
    sections: [
      {
        heading: "Rich cake and Christmas butter cake are not the same thing",
        paragraphs: [
          "In Sri Lanka, “Christmas cake” usually means rich cake: a dense, dark cake made with semolina, pumpkin and ginger preserves, cashews, raisins and warm spices, often finished with a layer of marzipan. It is baked weeks ahead, cut into small pieces, wrapped in wax paper and shared with visitors, relatives and neighbours.",
          "A decorated Christmas butter cake is a different treat altogether. It is soft and light, finished in buttericing, and made to be the centrepiece of the table on the day itself: the cake you cut together after Christmas lunch, take to the office party, or set in front of the children.",
          "Plenty of families enjoy both: rich cake pieces for visitors, and a decorated cake for the celebration. At Sweet Wishes we bake the second kind, festive butter cakes decorated by hand and baked fresh to order in Ambalangoda.",
        ],
        table: {
          caption: "Sri Lankan rich cake compared with a decorated Christmas butter cake",
          headers: ["", "Sri Lankan rich cake", "Decorated butter cake"],
          rows: [
            ["Texture", "Dense, moist and fruity", "Soft, light sponge with buttericing"],
            ["When it's made", "Weeks before Christmas", "Fresh, close to your celebration"],
            ["How long it keeps", "Weeks, wrapped and stored", "Best within two to three days"],
            ["How it's served", "Small wrapped pieces", "Slices at the table"],
            ["Best for", "Visitors, gifts and sharing", "Family meals, parties and children"],
          ],
        },
      },
      {
        heading: "Our Christmas butter cakes this season",
        paragraphs: [
          "Each of these is a 1kg butter cake finished in buttericing and decorated by hand. You can see photos and full details on our [Christmas cakes](/shop/christmas-cakes) page.",
        ],
        list: [
          `${cakeLink("christmas-tree-butter-cake")} (${cakePrice("christmas-tree-butter-cake")}): snowy white buttericing with a hand-piped green Christmas tree, a gold star and red and gold sprinkles. A classic for the family table.`,
          `${cakeLink("santa-claus-butter-cake")} (${cakePrice("santa-claus-butter-cake")}): red buttericing with a Santa Claus topper, a little Christmas tree, a teddy bear and wrapped presents. Made for children's parties and family gatherings.`,
          `${cakeLink("christmas-wreath-butter-cake")} (${cakePrice("christmas-wreath-butter-cake")}): soft ivory buttericing with a piped holly wreath, sprinkles and a red bow. Simple and elegant, so it makes a lovely gift.`,
        ],
      },
      {
        heading: "Which Christmas cake suits your celebration?",
        paragraphs: ["Start with who will be sharing the cake and where it will be served."],
        list: [
          "**Christmas lunch or dinner for 6 to 10 people:** a 1kg cake gives everyone a generous slice. The Christmas Tree cake suits a traditional table.",
          "**A children's Christmas party:** the Santa Claus cake. For a big group of children, add a box of [cupcakes](/shop/cupcakes) so everyone has their own.",
          "**An office party or year-end get-together:** cut into smaller party slices, a 1kg cake serves around 12 to 15 people. Ask us about adding your team's name.",
          "**A gift for neighbours, teachers or relatives:** the Wreath cake, perhaps with a flower bouquet added.",
        ],
        outro: [
          `Not sure how much cake you need? Our [cake size guide](${SIZE_GUIDE}) shows how many people each size serves.`,
        ],
      },
      {
        heading: "Make it personal, or make it a gift",
        paragraphs: [
          "A short message turns a festive cake into your cake: “Merry Christmas from the Perera family”, your office team's name, or a child's name beside Santa. Tell us the wording when you order and we'll let you know how it fits on the design.",
          `If the cake is a present, you can add a photo frame (from ${framesFrom}) or a fresh flower bouquet (from ${bouquetsFrom}) on the cake's page before you order. If you choose a frame, send us the photo on WhatsApp.`,
          "Have different colours, or a design you've seen elsewhere, in mind? Send us a photo on WhatsApp and we'll tell you what we can make and confirm the price.",
        ],
      },
      {
        heading: "Order early for Christmas week",
        paragraphs: [
          "Every cake is baked to order, and the days just before Christmas are the busiest of the year for home bakers. Message us as soon as you know your date, rather than a day or two before.",
          "When you order, tell us which cake you'd like, the date, any message, and whether you'll collect it or need it delivered.",
          `We deliver to ${DELIVERY_TOWNS}. Share your location on WhatsApp and we'll confirm the delivery fee and your final total.`,
        ],
      },
      {
        heading: "Keeping your Christmas cake fresh",
        paragraphs: [
          "Buttericing softens quickly in our heat. Keep the cake in the fridge in its box until about 30 minutes before serving, and keep it out of the sun on the day. Put leftovers back in the fridge in an airtight box.",
          `Rich cake keeps for weeks; a decorated butter cake is at its best within two to three days. There are more tips in our guide to [cake frostings and hot weather](${FROSTING_GUIDE}).`,
        ],
      },
    ],
    faqs: [
      {
        question: "Do you make traditional Sri Lankan rich cake?",
        answer:
          "Our Christmas cakes are decorated butter cakes, baked fresh to order. We don't currently offer rich cake on our website.",
      },
      {
        question: "How much is a Christmas cake from Sweet Wishes?",
        answer: `Our 1kg Christmas butter cakes cost ${categoryPriceRange("christmas-cakes")}, with any website discount already included. Delivery is extra and depends on your location.`,
      },
      {
        question: "How many people does a 1kg Christmas cake serve?",
        answer: "About 8 to 10 people with generous slices, or 12 to 15 if you cut smaller party slices.",
      },
      {
        question: "Can I collect my Christmas cake instead of having it delivered?",
        answer: "Yes. Pickup and local delivery are both available. Tell us which you'd prefer when you order.",
      },
    ],
    cakeSlugs: ["christmas-tree-butter-cake", "santa-claus-butter-cake", "christmas-wreath-butter-cake"],
  },
  {
    slug: "birthday-cake-ideas-with-prices",
    title: "Birthday Cake Ideas for Him, Her, Kids and Parents (with Prices)",
    metaTitle: "Birthday Cake Ideas for Him, Her & Kids (with Prices)",
    metaDescription:
      "Birthday cake ideas for husbands, wives, kids, mum and dad, with real prices from our Ambalangoda kitchen and tips for personalising a cake on a budget.",
    category: "Birthday ideas",
    date: "December 2, 2026",
    excerpt:
      "Looking for a birthday cake idea? Here are real cakes from our Ambalangoda kitchen, grouped by who they are for, with current prices and tips for personalising a design and making the most of your budget.",
    image: "/bl6.png",
    imageAlt:
      "Birthday cakes for him, her, kids and parents in different designs and colours.",
    sections: [
      {
        heading: "Start with the person, not the cake",
        paragraphs: [
          "The best birthday cakes look like the person they're for: a favourite colour, a hobby, a joke only the family understands, or simply their name piped neatly on top. Before scrolling through designs, think about three things: what they love, how many people will share the cake, and your budget.",
          `Every cake below was made in our kitchen in Ambalangoda. Prices are today's starting prices for the size shown, and delivery is extra. You'll find our full range on the [birthday cakes](/shop/birthday-cakes) page, starting from ${startingPrice("birthday-cakes")}.`,
        ],
      },
      {
        heading: "Birthday cakes for kids",
        paragraphs: [
          `Children love colour, characters and something to point at. The ${cakeLink("rainbow-princess-birthday-cake")} (${cakePrice("rainbow-princess-birthday-cake")}) is pink buttericing with rainbow decorations and the birthday child's name, made for little princesses.`,
          `For a class party, cupcakes are easier to share than a cake, and nobody waits for the cake to be cut. Our ${cakeLink("panda-theme-cupcakes")} (${cakePrice("panda-theme-cupcakes")} for 12) suit a themed party, and the ${cakeLink("chocolate-biscuits-cupcakes")} (${cakePrice("chocolate-biscuits-cupcakes")} for 6) are a treat for chocolate fans.`,
          "**Tip:** if your child has a favourite character or theme, send us a picture on WhatsApp and we'll let you know what we can make.",
        ],
      },
      {
        heading: "Birthday cakes for him: husband, boyfriend, brother",
        paragraphs: [
          `A man's birthday cake works best when it reflects a passion. The ${cakeLink("birthday-motorcycle-cake")} (${cakePrice("birthday-motorcycle-cake")}) has a detailed motorcycle topper for the bike lover, and the ${cakeLink("23rd-birthday-tattoo-cake")} (${cakePrice("23rd-birthday-tattoo-cake")}, 1.5kg) carries a tattoo-style design with his age.`,
          `For the man who simply loves chocolate, the ${cakeLink("chocolate-cookie-drip-cake")} (${cakePrice("chocolate-cookie-drip-cake")}) is a chocolate cake loaded with ganache, cookies and chocolate bars.`,
        ],
      },
      {
        heading: "Birthday cakes for her: wife, girlfriend, sister",
        paragraphs: [
          `Flowers, soft colours and a touch of gold never go out of style. The ${cakeLink("my-wife-floral-birthday-cake")} (${cakePrice("my-wife-floral-birthday-cake")}) is ivory buttericing with white spray roses and gold lettering that says exactly who it's for.`,
          `The ${cakeLink("lavender-floral-crown-birthday-cake")} (${cakePrice("lavender-floral-crown-birthday-cake")}) adds a gold crown and edible gold leaf, while the ${cakeLink("pink-flower-birthday-cake")} (${cakePrice("pink-flower-birthday-cake")}) keeps it simple with a fresh flower on soft pink.`,
          `To make it a complete gift, add a flower bouquet (from ${bouquetsFrom}) or a photo frame (from ${framesFrom}) on the cake's page before you order.`,
        ],
      },
      {
        heading: "Birthday cakes for mum and dad",
        paragraphs: [
          `A cake that says “Dad” or “Amma” in big letters is a simple way to make a parent feel celebrated. The ${cakeLink("blue-dad-celebration-cake")} (${cakePrice("blue-dad-celebration-cake")}) is rich blue buttericing with a personalised Dad message.`,
          `Celebrating both parents together? The ${cakeLink("dad-mom-half-half-celebration-cake")} (${cakePrice("dad-mom-half-half-celebration-cake")}) is split into blue and pink halves, one for each of them.`,
        ],
      },
      {
        heading: "Milestone birthdays: 18th, 19th, 21st and beyond",
        paragraphs: [
          `Big birthdays deserve a cake with presence. The ${cakeLink("golden-19th-birthday-cake")} (${cakePrice("golden-19th-birthday-cake")}) is a 1.5kg cake with an elegant gold number topper; ask us about the same style with a different age.`,
          `The ${cakeLink("royal-crown-birthday-cake")} (${cakePrice("royal-crown-birthday-cake")}), with its golden crown and butterflies, suits a queen of any age.`,
        ],
      },
      {
        heading: "For chocolate lovers",
        paragraphs: ["If the birthday person would choose chocolate every time, start here:"],
        list: [
          `${cakeLink("chocolates-drip-cake")} (${cakePrice("chocolates-drip-cake")}): chocolate cake with a glossy ganache drip and chocolate toppings.`,
          `${cakeLink("strawberry-chocolate-drip-birthday-cake")} (${cakePrice("strawberry-chocolate-drip-birthday-cake")}): the same rich drip, finished with fresh strawberries and a gold birthday topper.`,
          `${cakeLink("strawberry-basket-celebration-cake")} (${cakePrice("strawberry-basket-celebration-cake")}, 1.5kg): fresh strawberries piled into a chocolate basket, for a bigger celebration.`,
        ],
      },
      {
        heading: "Getting the most from your budget",
        paragraphs: [
          "On our price list, the biggest differences in price come from size and decoration rather than the flavour of the sponge.",
        ],
        list: [
          `**A clean buttericing design with a name and age** is the most affordable way to get a personalised cake. Our birthday cakes start from ${startingPrice("birthday-cakes")}.`,
          "**Toppers, chocolate bars, cookies and fresh strawberries** add to the price, because they add ingredients and decorating time.",
          `**Choose the size for your guest count**, not bigger. Our [cake size guide](${SIZE_GUIDE}) shows how many people 1kg and 1.5kg cakes serve.`,
          `**Look out for website discounts.** Selected cakes have ${WEBSITE_DISCOUNT_PERCENTAGE}% off when you order through our website, shown on the cake's page.`,
        ],
      },
      {
        heading: "How to order your birthday cake",
        paragraphs: ["Ordering takes a few minutes on WhatsApp:"],
        numbered: true,
        list: [
          "Pick a design from our [birthday cakes](/shop/birthday-cakes), or save a photo of a cake you like.",
          "Tap **Order on WhatsApp** on the cake's page, or message us with your photo.",
          "Tell us the name, age and any message, the date, and how many people you're serving.",
          "Share your location if you need delivery, and we'll confirm the fee and your final total.",
        ],
        outro: [
          "Every cake is baked to order, so pre-ordering is recommended, especially for weekends and holidays.",
        ],
      },
    ],
    faqs: [
      {
        question: "What's the most affordable way to get a personalised birthday cake?",
        answer: `Choose a simple buttericing design and add a name, age or short message. Our birthday cakes start from ${startingPrice("birthday-cakes")} for a 1kg cake, and delivery is extra.`,
      },
      {
        question: "Can you make a birthday cake from a photo I send?",
        answer:
          "Yes. Send us the photo on WhatsApp. We'll let you know what we can make and confirm the price with you before you order.",
      },
      {
        question: "Can I add a gift to the birthday cake?",
        answer: `Yes. On each cake's page you can add a photo frame (from ${framesFrom}) or a flower bouquet (from ${bouquetsFrom}) before you order on WhatsApp.`,
      },
    ],
    cakeSlugs: [
      "rainbow-princess-birthday-cake",
      "birthday-motorcycle-cake",
      "my-wife-floral-birthday-cake",
      "dad-mom-half-half-celebration-cake",
    ],
  },
  {
    slug: "how-many-people-does-a-1kg-cake-serve",
    title: "How Many People Does a 1kg Cake Serve? A Simple Cake Size Guide",
    metaTitle: "How Many People Does a 1kg Cake Serve? Cake Size Guide",
    metaDescription:
      "A 1kg cake serves 8–10 people with generous slices, or 12–15 at a party. See our cake size chart, size tips for every occasion and how to cut more slices.",
    category: "Cake guide",
    date: "December 2, 2026",
    excerpt:
      "A 1kg cake serves about 8 to 10 people with generous slices, or 12 to 15 when it is cut into smaller party pieces. Use this simple guide to choose the right size for a family birthday, a children's party or an office celebration.",
    image: "/bl5.png",
    imageAlt: "1kg cake serves how many people",
    sections: [
      {
        heading: "The quick answer",
        paragraphs: [
          "A 1kg cake serves **8 to 10 people** with generous dessert slices, or **12 to 15 people** when it is cut into the smaller slices usual at birthday parties. Cut into small pieces to go with tea, it stretches to around 18 to 20.",
          "A handy rule: allow about 100g of cake per person for a generous slice, and about 70g for a party slice. Multiply by your guest count and round up.",
          "For example, 12 guests with party slices need about 840g, so a 1kg cake is plenty. Twenty guests with generous slices need about 2kg.",
        ],
      },
      {
        heading: "Cake size chart",
        paragraphs: [
          "Use these numbers as a guide rather than a promise: slice size, the shape of the cake and your guests' appetites all make a difference.",
        ],
        table: {
          caption: "How many people a cake serves, by weight and slice size",
          headers: ["Cake weight", "Generous slices (about 100g)", "Party slices (about 70g)", "Small pieces with tea (about 50g)"],
          rows: [
            ["1kg", "8–10", "12–15", "18–20"],
            ["1.5kg", "12–15", "18–21", "27–30"],
            ["2kg", "16–20", "24–28", "36–40"],
            ["3kg", "25–30", "38–42", "54–60"],
          ],
        },
        outro: [
          "Most of our designs are 1kg or 1.5kg cakes; each cake's page lists its size. For a bigger gathering, message us your guest count and we'll suggest the best option.",
        ],
      },
      {
        heading: "Decorations change the count",
        paragraphs: [
          "Some parts of a cake are not sliced like sponge. Chocolate bars, cookies, fresh strawberries and fondant figures add weight but not portions, so a heavily decorated cake usually gives a few fewer slices than a plain one of the same weight.",
          `A dummy tier works the other way round. It is a decorated, non-edible tier that makes a cake look taller and grander without adding any cake to cut. Our ${cakeLink("nippa-shop-opening-celebration-cake")} uses one, so it looks bigger than its 1kg of cake.`,
        ],
      },
      {
        heading: "Choosing a size for your occasion",
        paragraphs: [],
        list: [
          "**Family birthday at home (6 to 10 people):** a 1kg cake. Most of our [birthday cakes](/shop/birthday-cakes) are this size.",
          `**Birthday party with friends and relatives (15 to 20 people):** a 1.5kg cake, such as the ${cakeLink("golden-19th-birthday-cake")} or the ${cakeLink("23rd-birthday-tattoo-cake")}.`,
          "**Children's party or school celebration:** children eat smaller pieces, so a 1kg or 1.5kg cake cut into party slices goes a long way. A box of [cupcakes](/shop/cupcakes) alongside means nobody waits for the cake to be cut.",
          "**Office celebration:** count everyone who will want a piece, then use the party-slice column above. A 1.5kg cake covers most small teams.",
          "**Bridal shower or anniversary dinner:** a 1kg or 1.5kg cake from our [wedding and anniversary cakes](/shop/wedding-anniversary-cakes) suits a small gathering, with leftovers to enjoy the next day.",
        ],
      },
      {
        heading: "Need more servings? Add cupcakes",
        paragraphs: [
          `Cupcakes are an easy way to stretch a cake for a crowd. Our ${cakeLink("chocolate-biscuits-cupcakes")} come six to a box (${cakePrice("chocolate-biscuits-cupcakes")}), and the ${cakeLink("panda-theme-cupcakes")} come in twelves (${cakePrice("panda-theme-cupcakes")}). Plan on one cupcake per guest.`,
          "A 1.5kg cake cut into party slices plus a box of 12 cupcakes covers around 30 people, often for less than a much bigger cake.",
        ],
      },
      {
        heading: "How to cut more (and neater) slices",
        paragraphs: [],
        list: [
          "**Use a long, sharp knife.** Dip it in hot water and wipe it dry between cuts; buttericing and ganache cut far more cleanly.",
          "**For a round cake, skip the wedges.** Cut a circle about 5cm in from the edge, slice the outer ring into pieces, then cut the inner circle the same way. You get many more even slices.",
          "**For a square cake, cut a grid.** Straight lines across in both directions give neat, equal pieces.",
          "**Cut it while it's cool.** In warm weather, slice the cake soon after it comes out of the fridge; it holds its shape far better than a cake that has been sitting in the heat.",
          "**Take off toppers, candles and fresh flowers first.**",
        ],
      },
      {
        heading: "Still not sure? Tell us your guest count",
        paragraphs: [
          "Send us the number of guests and the kind of celebration on WhatsApp, and we'll suggest a size and design that fits your budget. Every cake is baked to order in Ambalangoda, so let us know your date as early as you can.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a 1kg cake enough for 10 people?",
        answer:
          "Yes, for generous slices of about 100g each. If you expect a few extra guests or want leftovers, choose a 1.5kg cake.",
      },
      {
        question: "What size cake do I need for 20 people?",
        answer:
          "A 1.5kg cake cut into party slices serves about 18 to 21 people. For generous slices for 20, plan on about 2kg.",
      },
      {
        question: "What size cake do I need for 30 people?",
        answer:
          "About 2kg cut into party slices, or 3kg for generous slices. A 1.5kg cake plus a box of 12 cupcakes is another way to serve around 30.",
      },
      {
        question: "How many cupcakes should I order per guest?",
        answer: "One cupcake per guest is usually enough, especially when there's a cake as well.",
      },
    ],
    cakeSlugs: [
      "strawberry-basket-celebration-cake",
      "golden-19th-birthday-cake",
      "chocolate-biscuits-cupcakes",
      "panda-theme-cupcakes",
    ],
  },
  {
    slug: "buttericing-vs-fresh-cream-vs-fondant",
    title: "Buttericing, Fresh Cream, Fondant or Ganache? Choosing a Cake for Hot Weather",
    metaTitle: "Buttericing vs Fresh Cream vs Fondant: Which Cake Is Best?",
    metaDescription:
      "How buttericing, fresh cream, fondant and chocolate ganache differ, how each copes with Sri Lanka's heat, and how to store and carry a cake safely.",
    category: "Cake guide",
    date: "December 2, 2026",
    excerpt:
      "Buttericing, fresh cream, fondant and chocolate ganache each taste, look and travel differently, and Sri Lanka's heat tests every one of them. Here is how to choose the right finish for your cake, and how to store and carry it so it looks the way it should when you cut it.",
    image: "/bl4.png",
    imageAlt: "Buttericing, fresh cream, fondant and chocolate ganache cakes compared for hot weather",
    sections: [
      {
        heading: "Why the finish matters as much as the flavour",
        paragraphs: [
          "The frosting is the first thing people see, and the first thing to suffer in the heat. On a hot afternoon in the south, a cake left out for an hour can soften, slide or sweat, whatever it is made of.",
          "Choosing the right finish, and knowing how to look after it, is the difference between a cake that looks like the photo and one that doesn't. Here is how the four most common finishes compare.",
        ],
      },
      {
        heading: "Buttericing",
        paragraphs: [
          `Buttericing is the classic Sri Lankan cake frosting: a smooth, sweet icing made mainly from butter and icing sugar. It takes colour beautifully and holds piped shapes, which is why it is used for roses, borders, names and almost every birthday design. Most of our cakes are finished in it, from the ${cakeLink("pink-flower-birthday-cake")} to the ${cakeLink("lavender-floral-crown-birthday-cake")}.`,
          "**In the heat:** it firms up in the fridge and softens as it warms. Fine piping, such as flowers, is the first thing to droop, so keep a buttericing cake cool until shortly before serving.",
          "**Best for:** personalised birthday cakes, piped flowers, bright colours, and anyone who loves a sweet, classic cake.",
        ],
      },
      {
        heading: "Fresh cream",
        paragraphs: [
          "Fresh whipped cream is light, airy and less sweet than buttericing. It pairs well with fruit and suits people who find buttericing too rich.",
          "**In the heat:** it is the most delicate finish of all. Fresh cream must stay refrigerated and shouldn't sit out for long in warm weather, so it is a poor choice for a cake that has to travel far or wait on a table outdoors.",
          "**Best for:** small gatherings at home, where the cake goes straight from the fridge to the table.",
        ],
      },
      {
        heading: "Fondant",
        paragraphs: [
          `Fondant is a sugar paste rolled out like dough. It gives a smooth, matt finish and can be shaped into figures, letters, bows and toppers. On our cakes you'll mostly see it as decoration: the red hearts on the ${cakeLink("3rd-anniversary-celebration-cake")}, the gold lettering on the ${cakeLink("my-wife-floral-birthday-cake")} and the details on the ${cakeLink("birthday-motorcycle-cake")}.`,
          "**In the heat:** fondant doesn't melt like cream, but it dislikes humidity. When a cold cake meets humid air, moisture condenses on the fondant and it can turn shiny or sticky. Keep the box closed while the cake warms up a little, and don't wipe the surface; the shine usually fades as it dries.",
          "**Best for:** sculpted designs, characters, lettering and toppers that need to hold their shape.",
        ],
      },
      {
        heading: "Chocolate ganache",
        paragraphs: [
          `Ganache is chocolate melted into cream. It sets to a glossy, rich layer and creates the drips on our ${cakeLink("chocolates-drip-cake")} and ${cakeLink("strawberry-chocolate-drip-birthday-cake")}.`,
          "**In the heat:** it sets firm in the fridge and softens as it warms; on a very hot day the drips can start to slide. Keep a ganache cake chilled until shortly before serving.",
          "**Best for:** chocolate lovers, drip cakes, and cakes topped with chocolates, cookies or fresh strawberries.",
        ],
      },
      {
        heading: "Quick comparison",
        paragraphs: [],
        table: {
          caption: "Buttericing, fresh cream, fondant and chocolate ganache compared",
          headers: ["Finish", "Taste and texture", "In hot weather", "Best for"],
          rows: [
            ["Buttericing", "Sweet, creamy, rich", "Keep cool; softens when warm", "Birthday designs, piped flowers, names"],
            ["Fresh cream", "Light, airy, less sweet", "Must stay refrigerated", "Small gatherings at home"],
            ["Fondant", "Very sweet, soft and chewy", "Dislikes humidity", "Figures, lettering, sculpted cakes"],
            ["Chocolate ganache", "Rich, smooth, chocolatey", "Firm when chilled; softens when warm", "Drip cakes, chocolate lovers"],
          ],
        },
      },
      {
        heading: "How to store your cake",
        paragraphs: [],
        list: [
          "**Keep it in the fridge** in its box until about 30 minutes before serving. In our climate, that's the safest place for any frosted cake.",
          "**Keep it out of the sun** and away from the stove on the day. A shady room with a fan is far kinder than a sunny verandah.",
          "**Store leftovers airtight**, in a box or well wrapped, so the sponge doesn't dry out or pick up fridge smells.",
          "**Enjoy it within two to three days.** Cakes with fresh fruit or fresh cream are best within a day or two.",
          "**Remove fresh flowers, toppers and other non-edible decorations** before cutting. Fresh flowers are there to look pretty, not to be eaten.",
        ],
      },
      {
        heading: "How to carry a cake home safely",
        paragraphs: [],
        list: [
          "**Carry the box flat**, never tilted, and support it from underneath.",
          "**In a car, put it on the floor or in a flat boot**, not on a sloping seat or someone's lap, and switch the air conditioning on before the cake goes in.",
          "**Avoid motorbikes and three-wheelers for tall or detailed cakes.** Bumps and sharp corners are hard on decorations; for these cakes, delivery is the safer choice.",
          "**Go straight home.** A cake in a parked car heats up very quickly.",
        ],
        outro: [
          `We deliver to ${DELIVERY_TOWNS}. Share your location on WhatsApp and we'll confirm the delivery fee.`,
        ],
      },
      {
        heading: "So which finish should you choose?",
        paragraphs: [
          "For most birthdays and celebrations in our climate, buttericing is the safest all-rounder: it looks beautiful, travels well when kept cool, and suits almost any design. Choose ganache if the birthday person loves chocolate, and fondant details when you want a character, figure or lettering that holds its shape.",
          "Still unsure? Send us your design idea on WhatsApp and we'll suggest the finish that suits it. You can browse finished cakes on our [birthday cakes](/shop/birthday-cakes) page for ideas.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should a buttericing cake be kept in the fridge?",
        answer:
          "In Sri Lanka's heat, yes. Keep it in the fridge in its box and take it out about 30 minutes before serving so the sponge softens a little.",
      },
      {
        question: "How long does a buttericing cake last?",
        answer: "Kept in the fridge in an airtight box, it's best enjoyed within two to three days.",
      },
      {
        question: "Why is my fondant cake sticky after it comes out of the fridge?",
        answer:
          "That's condensation: humid air meeting a cold cake. Keep the box closed while the cake warms up a little and avoid wiping the surface; the shine usually fades as it dries.",
      },
      {
        question: "Which cake frosting is best for hot weather?",
        answer:
          "Buttericing and ganache both cope well as long as the cake is kept cool until shortly before serving. Fresh cream is the most delicate and needs to stay refrigerated.",
      },
    ],
    cakeSlugs: [
      "chocolates-drip-cake",
      "strawberry-chocolate-drip-birthday-cake",
      "pink-flower-birthday-cake",
      "my-wife-floral-birthday-cake",
    ],
  },
  {
    slug: "making-a-cake-feel-like-you",
    title: "Making a cake feel like you",
    metaDescription:
      "How we design a personalised celebration cake with you in Ambalangoda: choosing flavours you love, finding a design and adding the details that make it yours.",
    category: "Behind the bake",
    date: "October 12, 2026",
    excerpt:
      "The loveliest celebration cakes begin with a conversation. From choosing your favourite flavours to adding the little details that make a moment special, discover how we turn your ideas into a cake made just for you.",
    image: "/bl1.png",
    imageAlt: "A beautifully decorated strawberry cake made for a special celebration",
    sections: [
      {
        heading: "Start with the feeling",
        paragraphs: [
          "Every special cake begins with a little imagination and a conversation. Before we think about flavours, colours, or decorations, we love to understand the occasion behind it. Is it a birthday filled with laughter, a romantic anniversary, a family gathering, or a simple moment you want to make memorable? Every celebration has its own feeling, and we believe the cake should reflect that.",
          "Sometimes customers come to us with a clear picture of exactly what they want. Other times, they have only a few ideas, a favourite colour, or a feeling they would like the cake to capture. Both are wonderful places to start. You do not need to have everything planned before reaching out to us.",
          "Tell us about the person you are celebrating, the colours they love, their favourite flowers, or even a small memory that makes the occasion meaningful. These little details help us understand your vision and turn an ordinary cake into something personal.",
          "Our favourite part is discovering what makes each celebration different. Because a cake should not just look beautiful on the table; it should feel like it belongs to the person and the moment it was made for."
        ],
      },
      {
        heading: "Choose flavours you truly love",
        paragraphs: [
          "A beautiful cake should taste just as wonderful as it looks. That is why choosing the right flavour is one of the most exciting parts of creating a custom cake. There are no strict rules when it comes to cake flavours. The best choice is always something you genuinely enjoy.",
          "Perhaps you love a soft, classic vanilla sponge with a smooth buttercream filling. Maybe rich chocolate is your idea of happiness, or you prefer the freshness of strawberries and other fruity flavours. From timeless favourites to delicious combinations, there are so many ways to make your cake special.",
          "You can also think about the people who will be sharing the cake. For a family celebration, a familiar flavour that everyone enjoys might be perfect. For a smaller gathering, you might choose something a little different that feels more personal.",
          "We are always happy to help you explore flavour combinations and find something that works beautifully together. The sweetness of the sponge, the richness of the filling, and the softness of the frosting should all complement one another.",
          "Every cake is freshly prepared with care and attention, because we believe the experience should be special from the very first slice to the last."
        ],
      },
      {
        heading: "Find a design that tells your story",
        paragraphs: [
          "Once the flavour is decided, it is time for the fun part: bringing your cake to life. Cake design is where your ideas become something you can actually see, and even the smallest design choice can make a big difference.",
          "You might love soft pastel colours, delicate floral decorations, a simple minimalist finish, or something bright and playful. Some cakes are inspired by favourite characters, hobbies, or special interests, while others take inspiration from elegant celebrations, seasonal colours, or beautiful photographs.",
          "If you have a reference picture, feel free to share it with us. It helps us understand the style you have in mind. We can use it as inspiration and adapt the design to create something that suits your occasion, preferred colours, and cake size.",
          "Not sure what design to choose? That is perfectly fine too. We can discuss a few ideas and help you find a style that feels right. Sometimes a simple design with carefully chosen colours and decorations can be just as beautiful as something elaborate.",
          "Our goal is to create a cake that looks lovely, feels thoughtful, and brings a little extra happiness to your celebration."
        ],
      },
      {
        heading: "Add the little details that matter",
        paragraphs: [
          "What makes a cake truly personal is often found in the smallest details. A handwritten-style birthday message, a favourite flower, a meaningful colour combination, or a little decoration inspired by someone's personality can turn a lovely cake into a memorable one.",
          "Think about adding the birthday person's name, their age, a short message, or a special date. For anniversaries and other meaningful occasions, a simple personalised message can make the cake feel even more thoughtful.",
          "You can also include little design elements that represent the person being celebrated. Perhaps they love flowers, enjoy travelling, have a favourite hobby, or simply adore strawberries. These small touches can make the finished cake feel unmistakably theirs.",
          "We believe personalisation does not always need to be grand or complicated. Sometimes, one carefully chosen detail is enough to make someone smile. It is these thoughtful touches that often become part of the memories people carry long after the celebration ends."
        ],
      },
      {
        heading: "Made with care, from our kitchen to your celebration",
        paragraphs: [
          "Behind every finished cake is a little planning, preparation, and plenty of care. Once we have discussed your ideas and confirmed the details, we begin bringing everything together. From preparing the sponge and fillings to decorating the final cake, each step receives attention to detail.",
          "We understand that a celebration cake is more than just dessert. It often becomes the centrepiece of a birthday table, the first thing guests notice, and a part of the photographs you will look back on for years to come.",
          "That is why we put so much thought into making each order special. We want the cake to arrive looking beautiful, tasting delicious, and ready to become part of your happy occasion.",
          "Whether you are planning a small gathering at home or a big celebration with family and friends, we would love to be a little part of your special day."
        ],
      },
      {
        heading: "Let's create something lovely together",
        paragraphs: [
          "You do not need a perfect plan or a finished design to get started. All you need is an occasion to celebrate and a few ideas you would love to bring to life. For inspiration, browse our [birthday cakes](/shop/birthday-cakes) and [custom cakes](/shop/custom-cakes), or read our [birthday cake ideas](/blogs/birthday-cake-ideas-with-prices).",
          "When you contact us, tell us what you are celebrating, your preferred date, the number of people you would like to serve, and any flavours or designs you have in mind. You can also share inspiration pictures, colour ideas, or even a simple description of what you are imagining.",
          "We will take the time to understand what you are looking for and discuss the possibilities with you. Together, we can create a cake that suits your celebration and makes the moment feel a little more special.",
          "Because the best cakes are not simply made to be beautiful. They are made to celebrate people, bring everyone together, and create sweet memories worth keeping.",
          "Have an idea taking shape? We would love to hear about it. Let's make something lovely together."
        ],
      },
    ],
  },
  {
    slug: "a-little-guide-to-cake-and-cream",
    title: "A Little Guide to Cake and Cream",
    metaDescription:
      "How to pair cake flavours with buttercream, whipped cream and ganache, and choose the right combination for birthdays, anniversaries and family gatherings.",
    category: "Sweet notes",
    date: "September 24, 2026",
    excerpt:
      "Discover the art of pairing cakes, creams, and delicious flavours. From light vanilla sponge to rich chocolate and fresh seasonal fruits, find the perfect combination for every occasion and every sweet moment.",

    image: "/bl2.png",
    imageAlt: "Rich chocolate cake finished with a delicate topping",

    sections: [
      {
        heading: "The little secret behind a perfect cake pairing",
        paragraphs: [
          "A truly delicious cake is about more than just its flavour. It is the beautiful balance between the softness of the sponge, the smoothness of the cream, and the little touches that bring everything together. The right combination can turn a simple slice of cake into something truly special.",
          "When choosing a cake, think about how each ingredient complements the others. A rich chocolate sponge pairs beautifully with light whipped cream, while a delicate vanilla sponge can be enhanced with fresh strawberries, silky buttercream, or a hint of fruit filling.",
          "The secret is to create a balance of flavours and textures. You want every bite to feel enjoyable without one ingredient overpowering the rest."
        ]
      },
      {
        heading: "Pair rich flavours with something bright",
        paragraphs: [
          "Chocolate lovers often enjoy deeper, richer combinations. Chocolate sponge with chocolate ganache, salted caramel, or chocolate buttercream creates a wonderfully indulgent experience. These flavours are perfect for celebrations when you want something luxurious and memorable.",
          "However, rich flavours become even more enjoyable when balanced with something fresh. Strawberries, raspberries, blueberries, and citrus fruits add a little freshness that complements the richness of chocolate. A chocolate cake with fresh strawberries and a soft whipped cream filling is a lovely example of this balance.",
          "If you prefer caramel flavours, try pairing salted caramel with vanilla sponge or chocolate cake. The gentle sweetness of caramel and a little hint of salt create a delicious contrast that makes every bite more interesting."
        ]
      },
      {
        heading: "Discover the beauty of light and creamy flavours",
        paragraphs: [
          "Not every occasion calls for a rich and heavy cake. Sometimes, a soft vanilla sponge layered with fresh cream and seasonal fruits is all you need. Light cakes are especially lovely for afternoon gatherings, family celebrations, and warm-weather occasions.",
          "Whipped cream is a wonderful choice when you want a soft, delicate finish. It works beautifully with vanilla, strawberry, coffee, and fruit-flavoured cakes. Fresh fruit fillings can also add natural sweetness and a refreshing texture between the layers.",
          "For a little extra flavour, consider adding strawberry compote, mango filling, or a thin layer of fruit preserve. These small additions can make a simple cake feel special without making it overly sweet."
        ]
      },
      {
        heading: "Buttercream, whipped cream, or ganache?",
        paragraphs: [
          "The type of cream you choose can completely change the character of your cake. Each one has its own flavour, texture, and purpose, so it is worth thinking about the experience you want to create.",
          "Buttercream is smooth, creamy, and versatile. It is a popular choice for birthday cakes, celebration cakes, and beautifully decorated designs. It can be flavoured with vanilla, chocolate, coffee, or fruit-inspired flavours and works particularly well when you want a cake with a decorative finish.",
          "Whipped cream is lighter and softer, making it ideal for cakes with fresh fruits and delicate sponge layers. It gives each slice a fresh, airy feeling and is perfect for those who prefer a less rich dessert.",
          "Chocolate ganache offers a deeper and more luxurious taste. Made with chocolate and cream, it creates a smooth, rich finish that pairs wonderfully with chocolate, coffee, hazelnut, and caramel flavours.",
          "There is no single best option. The perfect choice depends on your cake design, flavour preferences, and the occasion you are celebrating. Our guide to [buttericing, fresh cream, fondant and ganache](/blogs/buttericing-vs-fresh-cream-vs-fondant) explains how each one copes with hot weather."
        ]
      },
      {
        heading: "Let the season inspire your flavours",
        paragraphs: [
          "Some of the most beautiful cake combinations begin with seasonal ingredients. Fresh strawberries bring a lovely sweetness to vanilla sponge, while mango adds a tropical touch that feels bright and refreshing.",
          "For a romantic and delicate combination, consider raspberry with rose, or vanilla with a hint of strawberry. If you enjoy something more comforting, coffee and chocolate make a wonderful pairing, especially for an afternoon celebration.",
          "Seasonal fruits can also make your cake look naturally beautiful. Fresh fruit toppings, colourful fillings, and simple cream decorations add a lovely homemade charm without needing too many extra decorations.",
          "When choosing seasonal flavours, think about freshness, availability, and the people who will be enjoying the cake. Sometimes the simplest ingredients create the most memorable combinations."
        ]
      },
      {
        heading: "Choose the right cake for your occasion",
        paragraphs: [
          "The occasion can be a lovely starting point when deciding which cake to order. For birthdays, classic favourites such as chocolate, vanilla, strawberry, and coffee are always wonderful choices. You can make them even more personal with a favourite filling or a special cake design.",
          "For anniversaries and romantic celebrations, delicate combinations such as vanilla and strawberry, chocolate and raspberry, or white chocolate and berries can create an elegant experience.",
          "For family gatherings, consider choosing familiar flavours that everyone can enjoy. A soft vanilla cake with fresh cream or a classic chocolate cake can be a lovely centrepiece for sharing.",
          "If you are planning a themed party or a special event, you can also match the cake's appearance with its flavour. A beautiful cake should not only look wonderful on the table but taste just as lovely when it is served."
        ]
      },
      {
        heading: "A few simple tips for serving and enjoying cake",
        paragraphs: [
          "Even a beautifully made cake deserves a little care when it comes to serving. If your cake has been refrigerated, allow it to sit at room temperature for a short while before serving, following the storage guidance for its ingredients. This helps soften the sponge and allows the flavours to become more noticeable.",
          "Use a clean, sharp knife to cut neat slices. For cream-filled cakes, wiping the knife between cuts can help keep each slice looking beautiful.",
          "Remember to store cream-based cakes in the refrigerator and avoid leaving them at room temperature for extended periods. Fresh cream, fruit fillings, and other perishable ingredients need proper refrigeration to maintain their quality and safety.",
          "Most importantly, enjoy your cake with the people you love. Sometimes a simple slice shared over a cup of tea becomes one of the sweetest memories."
        ]
      },
      {
        heading: "There is no wrong choice when it comes to cake",
        paragraphs: [
          "At the end of the day, choosing a cake should be a pleasure, not a puzzle. Whether you love rich chocolate, soft vanilla, fresh strawberries, smooth buttercream, or something a little different, the best cake is the one that makes you happy.",
          "Do not be afraid to explore new flavour combinations or return to an old favourite. You might discover that chocolate and raspberry become your new favourite pairing, or that a simple vanilla cake with fresh cream is exactly what you have been looking for.",
          "At Sweet Wishes, we believe every celebration deserves something made with love. If you are unsure which flavour or cream combination would suit your occasion, tell us a little about your plans and preferences. We would love to help you find a cake that makes your special moments even sweeter."
        ]
      }
    ]
  },
  {
    slug: "little-ways-to-make-a-moment-special",
    title: "Little Ways to Make a Moment Special",
    metaDescription:
      "Simple ways to turn an ordinary day into a small celebration: a thoughtful table, an invitation just because, and a cake chosen with someone in mind.",
    category: "Celebrations",
    date: "September 8, 2026",
    excerpt:
      "You do not need a birthday, anniversary, or grand occasion to celebrate life. Discover simple and thoughtful ways to turn ordinary days into beautiful memories with homemade cakes, meaningful conversations, and little moments shared with the people you love.",

    image: "/bl3.png",
    imageAlt: "A beautifully decorated homemade cake ready to share during a special gathering",

    sections: [
      {
        heading: "Everyday moments deserve a little celebration",
        paragraphs: [
          "We often wait for birthdays, anniversaries, holidays, or special milestones before we think about celebrating. But some of the most beautiful memories are made on ordinary days when we least expect them.",
          "A quiet afternoon with family, a long-awaited catch-up with a friend, or simply having everyone together around the table can become something worth remembering. You do not need an elaborate plan or an expensive gift to make someone feel special. Sometimes, the smallest gestures carry the biggest meaning.",
          "A homemade cake, a handwritten note, or a favourite cup of tea can turn an ordinary afternoon into a lovely little celebration. It is not always about what you prepare; it is about the love and thought behind it."
        ]
      },
      {
        heading: "Set a small, thoughtful table",
        paragraphs: [
          "One of the easiest ways to make a moment feel special is to create a welcoming little space. You do not need a beautifully decorated dining room or expensive table accessories. A clean table, a few pretty plates, and some thoughtful details are more than enough.",
          "Bring out the plates you usually save for guests, arrange a few fresh flowers in a small vase, and add a favourite tablecloth. If you have candles or pretty napkins, include them too. These little touches can make even a simple afternoon tea feel like a special occasion.",
          "Place a freshly made cake at the centre of the table, prepare some tea or coffee, and let everyone help themselves. A beautifully presented cake can become the centrepiece of your gathering, bringing everyone together for a sweet little moment.",
          "Remember, perfection is not important. What matters most is creating a comfortable atmosphere where everyone feels welcome and happy to stay a little longer."
        ]
      },
      {
        heading: "Invite someone just because",
        paragraphs: [
          "Sometimes the best reason to invite someone over is that there is no particular reason at all. We all have friends and family members we keep meaning to catch up with, but busy schedules can make it difficult to find the right time.",
          "Instead of waiting for the perfect occasion, send a simple message saying, 'Come over for a slice of cake!' It is a lovely, relaxed way to reconnect without the pressure of planning a big event.",
          "Keep things simple with a favourite cake, a warm drink, and a little time to talk. You could even surprise your guest with their favourite flavour or a small personalised message on the cake. Thoughtful surprises like these show that you remember the little things they love.",
          "You never know how much a simple invitation might mean to someone. Sometimes, a little time together is exactly what a person needs."
        ]
      },
      {
        heading: "Choose a cake that tells a little story",
        paragraphs: [
          "Food has a beautiful way of bringing people together, and cake has always had a special place in celebrations. But choosing a cake does not have to be limited to birthdays and weddings. A cake can simply be a way of saying thank you, congratulations, I miss you, or I am thinking of you.",
          "Think about the person you are sharing it with. Do they love rich chocolate flavours, soft vanilla sponge, fresh strawberries, or something a little different? Choosing a flavour they genuinely enjoy makes the moment feel more personal.",
          "You can also add a little personality through the cake design. A simple floral decoration, a favourite colour, a short handwritten-style message, or a beautiful minimalist design can make an ordinary cake feel meaningful.",
          "The sweetest gifts are often the ones that show how well you know someone. A cake chosen with their favourite flavours and little preferences in mind can become a lovely surprise they will remember."
        ]
      },
      {
        heading: "Celebrate the little milestones, too",
        paragraphs: [
          "Not every achievement needs a big party, but that does not mean it should go unnoticed. Completing a personal goal, starting a new job, finishing an important project, passing an examination, or reaching a small milestone are all wonderful reasons to celebrate.",
          "Sometimes we become so focused on our next goal that we forget to appreciate how far we have already come. Taking a moment to recognise these little achievements can make everyday life feel more positive and meaningful.",
          "Surprise someone with a small cake, prepare their favourite dessert, or organise a simple tea-time gathering. Even a quiet celebration at home can make someone feel appreciated and proud of themselves. A box of [cupcakes](/shop/cupcakes) is just the right size for a small celebration like this.",
          "And remember to celebrate your own little victories, too. You deserve moments of happiness just as much as the people you care about."
        ]
      },
      {
        heading: "Add a personal touch to your surprise",
        paragraphs: [
          "The little details are often what make a surprise unforgettable. A simple cake can become much more meaningful when it includes a personal message, a favourite colour, or a decoration connected to a special memory.",
          "You could write a short note and place it beside the cake, prepare a small gift, or decorate the table with photographs from happy memories. If you are surprising someone, think about what would genuinely make them smile rather than focusing on making everything look perfect.",
          "For a friend who loves flowers, add a few fresh blooms to the table. For someone who enjoys cosy afternoons, prepare their favourite tea or coffee. If children are joining the celebration, include colourful decorations or little treats they can enjoy.",
          "Personal touches do not need to be expensive or complicated. They simply show that you have taken the time to make the moment about someone special."
        ]
      },
      {
        heading: "Make room for the moment",
        paragraphs: [
          "Once everything is ready, the most important thing is to enjoy it. Put your phone away for a while, sit together, cut generous slices of cake, and let the conversation wander wherever it wants to go.",
          "Talk about old memories, share funny stories, ask about each other's day, or simply enjoy a comfortable silence. These little interactions may seem ordinary at the time, but they often become the memories we treasure most.",
          "Try not to worry about capturing every moment perfectly in photographs or making everything look like a social media post. Take a few pictures if you wish, but remember to be present and enjoy the people around you.",
          "After all, the real beauty of a celebration is not in the decorations or the food. It is in the laughter, the conversations, and the feeling of being together."
        ]
      },
      {
        heading: "Create memories, one sweet moment at a time",
        paragraphs: [
          "Life is made up of countless little moments, and we do not always realise how precious they are until they become memories. A simple afternoon spent with family, an unexpected visit from a friend, or a small surprise prepared with love can stay in our hearts for years.",
          "You do not need to wait for the calendar to tell you when it is time to celebrate. Make an ordinary Tuesday feel special. Share a cake with someone you miss. Thank someone who has been there for you. Celebrate a little achievement or simply enjoy a sweet treat with the people who make life beautiful.",
          "At Sweet Wishes, we believe that every little moment deserves a touch of sweetness. Whether you are planning a surprise, sharing a cake with loved ones, or creating a celebration just because, we would love to be part of those happy memories.",
          "Because sometimes, the sweetest celebrations are the ones we create ourselves."
        ]
      }
    ]
  }
];
