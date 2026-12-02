// Everything the public website says lives here, so the studio can edit it in one place.
// Photos are Indian-wedding stock images from Unsplash: swap them for the studio's own
// work (Cloudinary URLs work too). Keep the ?w= values as they are — the portfolio
// lightbox and the film strips resize by swapping the width in the URL.

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

/* A phone crops a full-bleed landscape photo hard at the sides — which is exactly
   where the faces tend to sit, so people end up looking at a wall. This asks
   Unsplash for a tall 9:16 cut of the same photo, framed on the faces in it; the
   hero loads it instead of the wide one under 640px. */
const unsplashTall = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop&ar=9:16&crop=faces,center`;

export const STUDIO = {
  name: "Moments Capturing Photography",
  // Short form for tight spots: the studio sidebar and the login wordmark.
  short: "Moments Capturing",
  tagline: "Weddings & Films",
  phone: "+91 79049 87386",
  whatsapp: "917904987386", // country code + number, no spaces
  email: "hello@momentscapturing.com",
  location: "Available across India",
  instagram: "https://instagram.com/",
  youtube: "https://youtube.com/",
};

/* ---------------- Navigation ----------------
   Mirrors the base site: a centred row of pages with one drop-down under
   Portfolio. `children` turns an item into a drop-down. */
export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const SITE_NAV: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/portfolio",
    label: "Portfolio",
    children: [
      { href: "/portfolio/wedding", label: "Wedding" },
      { href: "/portfolio/couples", label: "Couple Shoots" },
      { href: "/portfolio/films", label: "Candid & Films" },
      { href: "/portfolio/corporate", label: "Corporate" },
      { href: "/portfolio/commercial", label: "Commercial" },
      { href: "/portfolio/events", label: "Maternity & Events" },
      { href: "/portfolio/albums", label: "Premium Albums" },
    ],
  },
  { href: "/stories", label: "Stories" },
  { href: "/reviews", label: "Reviews" },
  { href: "/plans", label: "Plans" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book Now" },
];

/* One slide per service the studio shoots, in the order they appear on the hero.
   All seven are Unsplash stock standing in for the studio's own work — swap the
   ids for real photos. Pick landscape frames with the subject near the centre:
   the hero is full-bleed `object-cover`, so a tall photo loses its top and bottom.

   `kicker` is the small spaced line above the title. It names what this slide
   covers, so keep it short — it sits on one line on a phone at about 35 characters. */
/* `imageMobile` is optional: give a slide one whenever the wide frame loses its
   faces on a phone. The studio's own photos live in /public/hero. */
export type HeroSlide = { image: string; imageMobile?: string; title: string; kicker: string; subtitle: string };

export const HERO_SLIDES: HeroSlide[] = [
  { image: unsplash("1741201864879-c5e7f81c98b0", 2400), title: "Weddings", kicker: "Traditional · Candid · Drone", subtitle: "Where every glance becomes a memory" },
  { image: unsplash("1587271636175-90d58cdad458", 2400), title: "Candid & Cinematic", kicker: "Wedding films · Highlights · Reels", subtitle: "Weddings told the way they felt" },
  { image: unsplash("1582688638604-5f3e9b626fb5", 2400), title: "Baby Shower", kicker: "Valaikappu · Seemantham", subtitle: "Blessings for the newest arrival" },
  { image: unsplash("1725659096653-0dd2bac2ef26", 2400), imageMobile: unsplashTall("1725659096653-0dd2bac2ef26"), title: "Age Attainment", kicker: "Half saree · Manjal neerattu", subtitle: "A family milestone, dressed in silk and flowers" },
  // The studio's own photo. The mobile file is a tall crop of the same frame,
  // cut around the child; re-cut it from the full-size original when there is one.
  { image: "/hero/baby-birthday.jpg", imageMobile: "/hero/baby-birthday-mobile.jpg", title: "Baby & Birthday", kicker: "Newborn · Naming day · Birthday", subtitle: "First smiles, first steps, first candles" },
  { image: unsplash("1540575467063-178a50c2df87", 2400), title: "Corporate", kicker: "Conferences · Launches · Portraits", subtitle: "Conferences, launches and the people behind them" },
  { image: unsplash("1545242640-7c9e9cc07d23", 2400), title: "Commercial", kicker: "Products · Brand films · Reels", subtitle: "Products and brand films made for every screen" },
];

export const STORIES = [
  { names: "Anu & Karthik", place: "Wedding · Madurai", image: unsplash("1764286954620-28029fbae9b6", 1000) },
  { names: "Divya & Rahul", place: "Pre-wedding · Ooty", image: unsplash("1774814328175-86c1ed4949e6", 1000) },
  { names: "Meera & Arun", place: "Wedding · Chennai", image: unsplash("1756190564669-215843660e93", 1000) },
  { names: "Kavya & Vikram", place: "Reception · Coimbatore", image: unsplash("1779475559689-a19f9c339352", 1000) },
];

// Shown as big faded numbers that count up. Replace with the studio's real figures.
export const COUNTERS = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 280, suffix: "+", label: "Events captured" },
  { value: 30, suffix: "+", label: "Collaborations" },
  { value: 1, suffix: "M+", label: "Photos delivered" },
];

export const PORTFOLIO = [
  unsplash("1610173827043-9db50e0d8ef9", 900), // bridal portrait — also the inset in the intro section
  unsplash("1621801306185-8c0ccf9c8eb8", 900), // henna hands, bangles
  unsplash("1681717166573-f71589207785", 900), // haldi
  unsplash("1769500809146-953b80aaa98e", 900), // bride between blue windows
  unsplash("1505932794465-147d1f1b2c97", 900), // mehndi hands
  unsplash("1599462616558-2b75fd26a283", 900), // sherwani & lehenga couple
  unsplash("1702378154233-9b870ff8f1b3", 900),
  unsplash("1589463349208-95817c91f971", 900), // marigold hangings
  unsplash("1769500810743-5e5dd4fd5848", 900),
  unsplash("1767790693955-bb886f16dce9", 900),
];

export const PARALLAX_BACKDROP = unsplash("1773745060497-4cc1df774c72", 2400);
export const CONTACT_BACKDROP = unsplash("1745573673416-66e829644ae9", 2400);
// Sits at 20% opacity behind the /plans title — a photographer at work covering a wedding.
export const PLANS_BACKDROP = unsplash("1629756048377-09540f52caa1", 2400);
// The split backdrop behind the package cards: the crew at work. Left is a cameraman
// filming a couple, right is the light man. Both run heavily dimmed, so pick frames
// with a clear subject rather than fine detail.
export const REVIEWS_BACKDROP = unsplash("1589463349208-95817c91f971", 2400);

export const PLANS_CREW = {
  left: unsplash("1766224242540-836020f0c64e", 1600),
  right: unsplash("1601228552459-f648744df0d4", 1600),
};

/* ---------------- Portfolio categories ----------------
   One entry per page under /portfolio. `strip` feeds the drifting strip on the
   home page; `gallery` feeds the grid and lightbox on the category page. */
export type Category = {
  slug: string;
  title: string;
  short: string;
  text: string;
  intro: string;
  cover: string;
  strip: string[];
  gallery: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "wedding",
    title: "Wedding Photography & Videography",
    short: "Wedding",
    text: "Traditional, candid and drone coverage across every ritual of the wedding.",
    intro:
      "A wedding is the one day your whole family stands in the same room. We cover it end to end — muhurtham, reception and everything in between — with a team that knows when to step in and when to stay out of the way. Traditional frames for the album, candid frames for you, and drone coverage where the venue deserves it.",
    cover: unsplash("1587271407850-8d438ca9fdf2", 1600),
    strip: [
      unsplash("1587271407850-8d438ca9fdf2", 900),
      unsplash("1621801306185-8c0ccf9c8eb8", 900),
      unsplash("1599462616558-2b75fd26a283", 900),
      unsplash("1589463349208-95817c91f971", 900),
      unsplash("1610173827043-9db50e0d8ef9", 900),
    ],
    gallery: [
      unsplash("1587271407850-8d438ca9fdf2", 900),
      unsplash("1621801306185-8c0ccf9c8eb8", 900),
      unsplash("1599462616558-2b75fd26a283", 900),
      unsplash("1589463349208-95817c91f971", 900),
      unsplash("1610173827043-9db50e0d8ef9", 900),
      unsplash("1681717166573-f71589207785", 900),
      unsplash("1769500809146-953b80aaa98e", 900),
      unsplash("1505932794465-147d1f1b2c97", 900),
      unsplash("1756190564669-215843660e93", 900),
    ],
  },
  {
    slug: "couples",
    title: "Couple Shoots — Pre & Post Wedding",
    short: "Couple Shoots",
    text: "Pre-wedding and post-wedding shoots, engagements and save-the-dates.",
    intro:
      "A couple shoot is the one time the two of you are not sharing the day with three hundred guests. We pick a location and an hour of good light, keep the crew small, and let you walk and talk and sit about until the pictures stop looking like poses. Pre-wedding for the invitation and the save-the-date, post-wedding when you want the outfits again without the schedule.",
    cover: unsplash("1767333586238-5fe2e8e62b0e", 1600),
    strip: [
      unsplash("1767333586238-5fe2e8e62b0e", 900),
      unsplash("1735052709798-2abcc8c0d6e1", 900),
      unsplash("1743685102554-ef8e4eb11415", 900),
      unsplash("1774814319845-2d056f2aa9fb", 900),
      unsplash("1720105761843-18bf89dbb570", 900),
    ],
    gallery: [
      unsplash("1767333586238-5fe2e8e62b0e", 900),
      unsplash("1735052709798-2abcc8c0d6e1", 900),
      unsplash("1743685102554-ef8e4eb11415", 900),
      unsplash("1774814319845-2d056f2aa9fb", 900),
      unsplash("1720105761843-18bf89dbb570", 900),
      unsplash("1614662002283-540ccac5b0f9", 900),
      unsplash("1715285977818-7bf580da7eeb", 900),
      unsplash("1791138689700-972909ff64b6", 900),
      unsplash("1715285977515-6189c899f181", 900),
    ],
  },
  {
    slug: "films",
    title: "Candid & Cinematic Films",
    short: "Candid & Films",
    text: "Highlight reels and full-length films cut the way the day actually felt.",
    intro:
      "Our films are cut from what actually happened, not from a shot list. A three-minute highlight reel you will share the same week, a longer film with the speeches and the vows intact, and vertical cuts for the reels your friends will watch first.",
    cover: unsplash("1764286954620-28029fbae9b6", 1600),
    strip: [
      unsplash("1764286954620-28029fbae9b6", 900),
      unsplash("1774814328175-86c1ed4949e6", 900),
      unsplash("1756190564669-215843660e93", 900),
      unsplash("1779475559689-a19f9c339352", 900),
      unsplash("1774814319627-6b105a4dbf03", 900),
    ],
    gallery: [
      unsplash("1764286954620-28029fbae9b6", 900),
      unsplash("1774814328175-86c1ed4949e6", 900),
      unsplash("1756190564669-215843660e93", 900),
      unsplash("1779475559689-a19f9c339352", 900),
      unsplash("1774814319627-6b105a4dbf03", 900),
      unsplash("1630526720753-aa4e71acf67d", 900),
      unsplash("1702378154233-9b870ff8f1b3", 900),
      unsplash("1767790693955-bb886f16dce9", 900),
      unsplash("1587271636175-90d58cdad458", 900),
    ],
  },
  {
    slug: "corporate",
    title: "Corporate",
    short: "Corporate",
    text: "Conferences, company events, award nights, team portraits and corporate films.",
    intro:
      "Conferences, annual days, product launches, award nights and leadership portraits. We arrive with a run sheet, stay out of the programme's way, and hand over edited, colour-managed files — often the same week, so your communications team can use them while the event is still news.",
    cover: unsplash("1540575467063-178a50c2df87", 1600),
    strip: [
      unsplash("1540575467063-178a50c2df87", 900),
      unsplash("1517048676732-d65bc937f952", 900),
      unsplash("1523580494863-6f3031224c94", 900),
      unsplash("1573497019940-1c28c88b4f3e", 900),
      unsplash("1551135049-8a33b5883817", 900),
    ],
    gallery: [
      unsplash("1540575467063-178a50c2df87", 900),
      unsplash("1517048676732-d65bc937f952", 900),
      unsplash("1523580494863-6f3031224c94", 900),
      unsplash("1573497019940-1c28c88b4f3e", 900),
      unsplash("1551135049-8a33b5883817", 900),
      unsplash("1561489396-888724a1543d", 900),
      unsplash("1541746972996-4e0b0f43e02a", 900),
      unsplash("1500648767791-00dcc994a43e", 900),
      unsplash("1531058020387-3be344556be6", 900),
      unsplash("1557804506-669a67965ba0", 900),
      unsplash("1573496358961-3c82861ab8f4", 900),
      unsplash("1511578314322-379afb476865", 900),
    ],
  },
  {
    slug: "commercial",
    title: "Commercial",
    short: "Commercial",
    text: "Product shoots, brand films, reels and social content.",
    intro:
      "Product sets, brand films, reels and the social content that keeps them running. We shoot tethered so you can approve frames on the spot, and deliver in every crop your channels need — wide for the site, square for the feed, vertical for reels.",
    cover: unsplash("1545242640-7c9e9cc07d23", 1600),
    strip: [
      unsplash("1545242640-7c9e9cc07d23", 900),
      unsplash("1497015289639-54688650d173", 900),
      unsplash("1611149974482-764b0c2a211a", 900),
      unsplash("1612544409025-e1f6a56c1152", 900),
      unsplash("1603219225728-0c9e319d2373", 900),
    ],
    gallery: [
      unsplash("1545242640-7c9e9cc07d23", 900),
      unsplash("1497015289639-54688650d173", 900),
      unsplash("1611149974482-764b0c2a211a", 900),
      unsplash("1612544409025-e1f6a56c1152", 900),
      unsplash("1603219225728-0c9e319d2373", 900),
      unsplash("1617893604862-2462582254c0", 900),
      unsplash("1594394489098-74ac04c0fc2e", 900),
      unsplash("1631573577668-31fe3f2a01da", 900),
      unsplash("1515634928627-2a4e0dae3ddf", 900),
      unsplash("1655199153917-5f909ea93e99", 900),
      unsplash("1535540878298-a155c6d065ef", 900),
      unsplash("1611784728558-6c7d9b409cdf", 900),
    ],
  },
  {
    slug: "events",
    title: "Maternity, Baby Shower & Events",
    short: "Maternity & Events",
    text: "Soft portraits and candid family moments, from valaikappu to first birthdays.",
    intro:
      "Valaikappu, seemantham, naming days, first birthdays and the quiet maternity sessions before all of it. Smaller crew, softer light, and enough time that nobody feels rushed or posed into something they are not.",
    cover: unsplash("1780329930345-19a7f25e5fc6", 1600),
    strip: [
      unsplash("1780329930345-19a7f25e5fc6", 900),
      unsplash("1784815015307-a62b83f8b949", 900),
      unsplash("1505932794465-147d1f1b2c97", 900),
      unsplash("1769500809146-953b80aaa98e", 900),
      unsplash("1745573673416-66e829644ae9", 900),
    ],
    gallery: [
      unsplash("1780329930345-19a7f25e5fc6", 900),
      unsplash("1784815015307-a62b83f8b949", 900),
      unsplash("1505932794465-147d1f1b2c97", 900),
      unsplash("1769500809146-953b80aaa98e", 900),
      unsplash("1745573673416-66e829644ae9", 900),
      unsplash("1610173827043-9db50e0d8ef9", 900),
      unsplash("1764286954620-28029fbae9b6", 900),
      unsplash("1621801306185-8c0ccf9c8eb8", 900),
      unsplash("1779475559689-a19f9c339352", 900),
    ],
  },
  {
    slug: "albums",
    title: "Premium Albums",
    short: "Premium Albums",
    text: "Hand-designed, archival-printed albums — and album design for other studios.",
    intro:
      "Every album is laid out by hand, page by page, and proofed with you before it goes to print. Archival paper, lay-flat binding and a cover you choose. We also design and print albums for other studios on a white-label basis.",
    cover: unsplash("1767790693955-bb886f16dce9", 1600),
    strip: [
      unsplash("1767790693955-bb886f16dce9", 900),
      unsplash("1769500810743-5e5dd4fd5848", 900),
      unsplash("1630526720753-aa4e71acf67d", 900),
      unsplash("1587271636175-90d58cdad458", 900),
      unsplash("1741201864879-c5e7f81c98b0", 900),
    ],
    gallery: [
      unsplash("1767790693955-bb886f16dce9", 900),
      unsplash("1769500810743-5e5dd4fd5848", 900),
      unsplash("1630526720753-aa4e71acf67d", 900),
      unsplash("1587271636175-90d58cdad458", 900),
      unsplash("1741201864879-c5e7f81c98b0", 900),
      unsplash("1526392195523-1f40e4e78117", 900),
      unsplash("1587271407850-8d438ca9fdf2", 900),
      unsplash("1774814319627-6b105a4dbf03", 900),
      unsplash("1702378154233-9b870ff8f1b3", 900),
    ],
  },
];

// The enquiry form's service drop-down and the home page's category bands both read this.
export const SERVICES = CATEGORIES.map((c) => ({
  slug: c.slug,
  title: c.title,
  text: c.text,
  images: c.strip,
}));

/* ---------------- Pricing plans ----------------
   One shared feature list, shown in full on BOTH cards, so what Standard leaves
   out is as plain to see as what it includes. Per row and per plan:
     true      -> included, worded as `label`
     "a string" -> included, but worded differently for that plan
     false     -> not in that package (shown with a red cross)

   WARNING: the rows below are a reasonable guess at what the two packages hold,
   not something the studio confirmed. Check every line against what is actually
   delivered before this page goes live — a tick here is a promise to a client. */
export type PlanValue = boolean | string;
export type PlanFeature = { label: string; standard: PlanValue; premium: PlanValue };
export type PlanGroup = { title: string; items: PlanFeature[] };

export const PLAN_FEATURES: PlanGroup[] = [
  {
    title: "On the day",
    items: [
      { label: "Photographer", standard: "1 photographer", premium: "2 photographers" },
      { label: "Cinematographer", standard: false, premium: "1 cinematographer" },
      { label: "Traditional & candid photos", standard: true, premium: true },
      { label: "Drone coverage", standard: false, premium: true },
      { label: "Reception / second day cover", standard: false, premium: true },
    ],
  },
  {
    title: "Films",
    items: [
      { label: "Teaser reel for social media", standard: true, premium: true },
      { label: "Highlight film", standard: false, premium: true },
      { label: "Full ceremony film", standard: false, premium: true },
    ],
  },
  {
    title: "After the event",
    items: [
      { label: "Edited photos", standard: "Edited photos in 3 weeks", premium: "Edited photos in 2 weeks" },
      { label: "Online gallery with QR", standard: true, premium: true },
      { label: "Face search in the gallery", standard: false, premium: true },
      { label: "Printed photo album", standard: false, premium: "Premium photo album" },
      { label: "Raw files on a drive", standard: false, premium: true },
    ],
  },
];

// `key` picks this plan's column out of every PLAN_FEATURES row.
export const PLANS = [
  { name: "Standard", text: "Single-day coverage", key: "standard" as const },
  { name: "Premium", text: "Wedding + reception", key: "premium" as const, featured: true },
];

/* ---------------- Reviews ----------------
   WARNING: every review below is SAMPLE TEXT written as a placeholder, the same
   way the Stories couple names and the counters are. None of it came from a real
   client. Replace all of them with genuine reviews before this site goes live —
   publishing invented reviews as real ones misleads people booking a wedding.

   The button on /reviews sends people to GOOGLE_REVIEW_URL to leave a new one. */

// Where the "Write a review" button goes: the studio's own Google listing. The
// trailing !9m1!1b1 opens it on the Reviews tab, where Google's own "Write a
// review" button sits. The ?entry=ttu&g_ep=... params Maps appends to a copied
// link are per-session tracking and go stale, so they are left off here.
export const GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/place/Moments+Capturing+photography/@11.0074278,76.9924933,14z/data=!4m12!1m2!2m1!1sMoments+Capturing+Photography!3m8!1s0x3ba85739ec147a9b:0x733645f9561a9241!8m2!3d11.0074278!4d77.0285422!9m1!1b1!15sCh1Nb21lbnRzIENhcHR1cmluZyBQaG90b2dyYXBoeVofIh1tb21lbnRzIGNhcHR1cmluZyBwaG90b2dyYXBoeZIBFHdlZGRpbmdfcGhvdG9ncmFwaGVy4AEA!16s%2Fg%2F11sh73tbd5";

export type Review = { name: string; event: string; rating: number; text: string };

export const REVIEWS: Review[] = [
  {
    name: "Anu & Karthik",
    event: "Wedding · Madurai",
    rating: 5,
    text: "We barely noticed them on the day. Then the album arrived and every single thing we were afraid of forgetting was in it. My mother cried twice.",
  },
  {
    name: "Divya & Rahul",
    event: "Pre-wedding · Ooty",
    rating: 5,
    text: "They drove up a day early just to look at the light. That tells you everything. The photos look like a film, not a shoot.",
  },
  {
    name: "Meera & Arun",
    event: "Wedding · Chennai",
    rating: 5,
    text: "The QR gallery was the best part for our families. My uncle in Dubai was looking at the muhurtham photos the same night.",
  },
  {
    name: "Kavya & Vikram",
    event: "Reception · Coimbatore",
    rating: 5,
    text: "Three hundred guests, and they still came back with a photo of my grandmother dancing. I do not know how they saw it.",
  },
  {
    name: "Priya S.",
    event: "Baby shower · Trichy",
    rating: 5,
    text: "A small function, but they treated it like a wedding. Gentle with the elders, quick with the children, and done before we noticed.",
  },
  {
    name: "Harish R.",
    event: "Corporate · Chennai",
    rating: 4,
    text: "Professional crew. Arrived with a run sheet, stayed out of the programme, files came back in four days. I would have liked a few more wide shots of the hall.",
  },
  {
    name: "Lakshmi & Suresh",
    event: "Wedding · Madurai",
    rating: 5,
    text: "We booked them after seeing a friend's album. Two years later someone booked them after seeing ours. That is the whole review.",
  },
  {
    name: "Nandhini M.",
    event: "Age attainment · Salem",
    rating: 5,
    text: "My daughter is shy and they had her laughing within ten minutes. Those portraits are the best pictures we have of her.",
  },
];

export const MARQUEE = ["Weddings", "Pre-wedding", "Engagements", "Receptions", "Maternity", "Baby showers", "Birthdays", "Portraits"];

// The three selling points of the online-gallery delivery. The /about section that
// showed these was removed — kept here so the copy is on hand if it comes back.
export const GALLERY_FEATURES = [
  { icon: "qr", title: "Scan at the venue", text: "Guests scan a QR code and your gallery opens on their phone." },
  { icon: "face", title: "Find your own photos", text: "One selfie, and the gallery shows every photo you appear in." },
  { icon: "download", title: "Full-quality downloads", text: "Photos and films saved straight from a private gallery." },
] as const;
