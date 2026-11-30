// Everything the public website says lives here, so the studio can edit it in one place.
// Photos are Indian-wedding stock images from Unsplash: swap them for the studio's own
// work (Cloudinary URLs work too). Keep the ?w= values as they are — the portfolio
// lightbox and the film strips resize by swapping the width in the URL.

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const STUDIO = {
  name: "KR5",
  tagline: "Photography & Films",
  phone: "+91 88385 15246",
  whatsapp: "918838515246", // country code + number, no spaces
  email: "hello@kr5studio.com",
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
      { href: "/portfolio/films", label: "Candid & Films" },
      { href: "/portfolio/corporate", label: "Corporate" },
      { href: "/portfolio/commercial", label: "Commercial" },
      { href: "/portfolio/events", label: "Maternity & Events" },
      { href: "/portfolio/albums", label: "Premium Albums" },
    ],
  },
  { href: "/stories", label: "Stories" },
  { href: "/plans", label: "Plans" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book Now" },
];

export const HERO_SLIDES = [
  { image: unsplash("1741201864879-c5e7f81c98b0", 2400), title: "Timeless", subtitle: "Where every glance becomes a memory" },
  { image: unsplash("1587271636175-90d58cdad458", 2400), title: "Candid", subtitle: "Weddings told the way they felt" },
  { image: unsplash("1630526720753-aa4e71acf67d", 2400), title: "Yours", subtitle: "Stories you will return to for a lifetime" },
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
  { value: 350, suffix: "+", label: "Events captured" },
  { value: 40, suffix: "", label: "Destination weddings" },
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

export const PLANS = [
  { name: "Standard", text: "Single-day coverage", features: ["1 photographer", "Candid & traditional photos", "Online gallery with QR", "Edited photos in 3 weeks"] },
  { name: "Premium", text: "Wedding + reception", features: ["2 photographers + 1 filmmaker", "Highlight film", "Online gallery with face search", "Premium photo album"], featured: true },
  { name: "Luxury", text: "Full wedding story", features: ["Full team across all events", "Pre-wedding shoot", "Cinematic wedding film", "Two premium albums"] },
];

export const MARQUEE = ["Weddings", "Pre-wedding", "Engagements", "Receptions", "Maternity", "Baby showers", "Birthdays", "Portraits"];

// The three selling points of the online-gallery delivery, shown on /about.
export const GALLERY_FEATURES = [
  { icon: "qr", title: "Scan at the venue", text: "Guests scan a QR code and your gallery opens on their phone." },
  { icon: "face", title: "Find your own photos", text: "One selfie, and the gallery shows every photo you appear in." },
  { icon: "download", title: "Full-quality downloads", text: "Photos and films saved straight from a private gallery." },
] as const;
