// Everything the public website says lives here, so the studio can edit it in one place.
// Photos are Unsplash stock standing in for the studio's own work (Cloudinary URLs work
// too). Every one was picked to read as SOUTH INDIAN — Tamil and Kerala weddings, silk
// sarees, jasmine, temple jewellery, veshti, thali. North Indian frames (lehenga and
// dupatta, sherwani and turban, mandap, mehndi) do not belong on this site, so check any
// photo you add by looking at it, not by trusting the search word that found it.
// Keep the ?w= values as they are — the portfolio lightbox and the film strips resize
// by swapping the width in the URL.

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

/* A phone crops a full-bleed landscape photo hard at the sides — which is exactly
   where the faces tend to sit, so people end up looking at a wall. This asks
   Unsplash for a tall 9:16 cut of the same photo, framed on the faces in it; the
   hero loads it instead of the wide one under 640px. */
const unsplashTall = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop&ar=9:16&crop=faces,center`;

/* ---------------- The studio's own photographs ----------------
   Real work, in /public/studio, two sizes of each file: -w900 for the grids and
   the drifting strips, -w2000 for heroes, page backdrops and the lightbox.
   Add a photo by dropping both sizes in that folder and naming it here — the
   build script that made them is in the project notes. */
const studio = (name: string) => `/studio/${name}-w900.jpg`;
const studioBig = (name: string) => `/studio/${name}-w2000.jpg`;

/* The lightbox opens the large copy. Unsplash carries the width in the query
   string, the studio's own files carry it in the file name — this covers both,
   and hands back anything else untouched. */
/* Photographs a grid must not crop upright. These two put the couple at the far
   left and the far right of the frame, so the usual 3:4 cell would cut both of
   them out and leave the empty middle. In the grid they take the whole width of
   a row instead. Add a name here only when an upright crop really does cut the
   subject out — every name costs a row, and a long list would turn a gallery
   into a stack of wide bands. */
/* Where the subject of a photograph actually sits, for the few frames whose
   middle is not the point. A card crops from the centre by default; Ishwarya
   and Dinesh are on a bench at the foot of the bamboo, in the bottom third of
   a tall frame, so a centre crop shows trees and the tops of their heads. The
   value is a CSS object-position, and every card, grid cell and strip cell on
   the site reads it. */
const PHOTO_FOCUS: Record<string, string> = {
  "couple-branches": "center bottom",
};
export const photoFocus = (src: string) =>
  Object.entries(PHOTO_FOCUS).find(([name]) => src.includes(`/${name}-w`))?.[1];

export const WIDE_PHOTOS = ["couple-stage-lights", "couple-banyan-glow"];
export const isWidePhoto = (src: string) => WIDE_PHOTOS.some((name) => src.includes(`/${name}-w`));

export const fullSize = (src: string) =>
  src.includes("w=900") ? src.replace("w=900", "w=2000") : src.replace("-w900.jpg", "-w2000.jpg");

/* The address the site is served from. Everything canonical — the <link rel=
   canonical> on every page, the sitemap, the Open Graph URLs, the structured
   data — is built from this, so a search engine is told one address for each
   page instead of finding the same page under several. Override it with
   NEXT_PUBLIC_SITE_URL when the site runs somewhere else (a staging host).
   No trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://themomentscapturingphotography.in").replace(
  /\/$/,
  "",
);

export const STUDIO = {
  name: "Moments Capturing Photography",
  // Short form for tight spots: the studio sidebar and the login wordmark.
  short: "Moments Capturing",
  tagline: "Weddings & Films",
  phone: "+91 79049 87386",
  whatsapp: "917904987386", // country code + number, no spaces
  email: "hello@momentscapturing.com",
  // Where the studio is based, and how far it travels. The city is in here
  // rather than only in the page copy because the structured data, the page
  // titles and the Google listing all have to agree on it.
  city: "Coimbatore",
  region: "Tamil Nadu",
  country: "IN",
  location: "Coimbatore, Tamil Nadu · available across India",
  // From the studio's own Google Maps listing (GOOGLE_REVIEW_URL below).
  geo: { lat: 11.0074278, lng: 77.0285422 },
  instagram: "https://www.instagram.com/momentscapturing.in",
  facebook: "https://www.facebook.com/share/1CHDJHBAA1/",
};

/* What people type into Google to find a studio like this one. Used for the
   keywords meta and, more importantly, as the list to write real page titles
   and copy against — a keywords tag alone counts for nothing. */
export const SEO_KEYWORDS = [
  "Moments Capturing Photography",
  "Moments Capturing Photography Coimbatore",
  "Moments Capturing",
  "Coimbatore photography",
  "photographers in Coimbatore",
  "wedding photography Coimbatore",
  "wedding photographers in Coimbatore",
  "candid wedding photography Coimbatore",
  "documentary wedding films Coimbatore",
  "wedding videography Coimbatore",
  "pre wedding shoot Coimbatore",
  "baby shower photography Coimbatore",
  "maternity photoshoot Coimbatore",
  "corporate photographers Coimbatore",
  "wedding album design Coimbatore",
  "Tamil Nadu wedding photographer",
];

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
      { href: "/portfolio/documentary", label: "Documentary Films" },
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
   Most are Unsplash stock standing in for the studio's own work — swap the
   ids for real photos. Pick landscape frames with the subject near the centre:
   the hero is full-bleed `object-cover`, so a tall photo loses its top and bottom.

   A slide is the title and the line under it, nothing above: the small spaced
   kicker that used to sit over the title was dropped on the studio's request. */
/* `imageMobile` is optional: give a slide one whenever the wide frame loses its
   faces on a phone. The studio's own photos live in /public/hero. */
export type HeroSlide = { image: string; imageMobile?: string; title: string; subtitle: string };

export const HERO_SLIDES: HeroSlide[] = [
  { image: unsplash("1741201864879-c5e7f81c98b0", 2400), title: "Weddings", subtitle: "Where every glance becomes a memory" },
  { image: studioBig("ring-of-light"), title: "Candid & Cinematic", subtitle: "Weddings told the way they felt" },
  // Stock: the studio has no baby-shower frame in the folder yet.
  { image: unsplash("1788067694849-91b88f7f4bc3", 2400), title: "Baby Shower", subtitle: "Blessings for the newest arrival" },
  { image: unsplash("1725659096653-0dd2bac2ef26", 2400), imageMobile: unsplashTall("1725659096653-0dd2bac2ef26"), title: "Age Attainment", subtitle: "A family milestone, dressed in silk and flowers" },
  // The mobile file is a tall crop of the same frame, cut around the child.
  { image: "/hero/baby-birthday.jpg", imageMobile: "/hero/baby-birthday-mobile.jpg", title: "Baby & Birthday", subtitle: "First smiles, first steps, first candles" },
  { image: unsplash("1768396855390-0728fa9c21e1", 2400), title: "Corporate", subtitle: "Conferences, launches and the people behind them" },
  { image: unsplash("1779518079974-cf5b467d3285", 2400), title: "Commercial", subtitle: "Products and brand films made for every screen" },
];

/* The big photo in the home and about intros. Its own entry, so it cannot end up
   being the same frame as the first story card further down the same page. */
export const INTRO_IMAGE = studio("couple-window-01");

/* Four different shoots, deliberately: the green-doorway pair were two frames of
   the same couple at the same wall, which read as the photo repeated twice. */
export const STORIES = [
  { names: "Nikitha & Prabhu", place: "Wedding · Madurai", image: studio("couple-gold-saree") },
  { names: "Ishwarya & Dinesh", place: "Pre-wedding · Ooty", image: studio("couple-branches") },
  { names: "Hussain & Sherin", place: "Wedding · Chennai", image: studio("couple-seated") },
  { names: "Akash & Nani", place: "Reception · Coimbatore", image: studio("couple-yellow-laugh") },
];

// Shown as big faded numbers that count up. Replace with the studio's real figures.
export const COUNTERS = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 280, suffix: "+", label: "Events captured" },
  { value: 30, suffix: "+", label: "Collaborations" },
  { value: 1, suffix: "M+", label: "Photos delivered" },
];

/* Only PORTFOLIO[0] is on the page — it is the small inset in the home and about
   intros — but the rest are kept here as the shortlist to draw from. All upright. */
export const PORTFOLIO = [
  studio("bride-pink-diamond"), // the inset in the home intro
  studio("bride-jasmine"),
  studio("wedding-rings"),
  studio("groom-tie"),
  studio("maroon-gold-portrait"),
  studio("bride-smile"),
  studio("couple-yellow-laugh"),
  studio("car-silhouette"),
];

// Behind the home-page parallax band: a night reception, moon and all.
export const PARALLAX_BACKDROP = studioBig("couple-moonlight");
export const CONTACT_BACKDROP = studioBig("album-spread-hall");
// Sits faded behind the enquiry form on /book.
export const BOOK_BACKDROP = studioBig("beach-hug");
// Sits at 20% opacity behind the /plans title.
export const PLANS_BACKDROP = studioBig("temple-hands-02");
export const REVIEWS_BACKDROP = unsplash("1785947952622-19c94282372b", 2400);

// The split backdrop behind the package cards: a crew at work. Still stock —
// swap in a photo of your own team on a shoot when there is one.
export const PLANS_CREW = {
  left: unsplash("1766224242540-836020f0c64e", 1600),
  right: unsplash("1775879984670-f69d23951851", 1600),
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
    cover: studioBig("bride-red-ceremony"),
    strip: [
      studio("thali-moment"),
      studio("bride-jasmine"),
      studio("couple-garlands"),
      studio("bride-smile"),
      studio("couple-gold-saree"),
    ],
    /* The three newest frames lead, the two wide ones at the top so the grid
       keeps them in that order rather than filling the row beside them with a
       later photo. bride-mono came out: it was the second of
       two near-identical mono frames of the same bride (bride-eyes is the
       other), and the count has to stay even so the phone's two columns never
       strand a photo on its own. The two landscape frames take a whole row
       each, so neither loses its edges. */
    gallery: [
      studio("couple-stage-lights"),
      studio("couple-banyan-glow"),
      studio("bride-garland-roses"),
      studio("thali-moment"),
      studio("bride-jasmine"),
      studio("couple-garlands"),
      studio("bride-smile"),
      studio("couple-gold-saree"),
      studio("bride-resting"),
      studio("bride-pink-diamond"),
      studio("bride-eyes"),
      studio("groom-tie"),
      studio("bridal-jewellery"),
      studio("bride-green-silk"),
    ],
  },
  {
    slug: "couples",
    title: "Couple Shoots — Pre & Post Wedding",
    short: "Couple Shoots",
    text: "Pre-wedding and post-wedding shoots, engagements and save-the-dates.",
    intro:
      "A couple shoot is the one time the two of you are not sharing the day with three hundred guests. We pick a location and an hour of good light, keep the crew small, and let you walk and talk and sit about until the pictures stop looking like poses. Pre-wedding for the invitation and the save-the-date, post-wedding when you want the outfits again without the schedule.",
    cover: studioBig("beach-hug"),
    strip: [
      studio("couple-grass"),
      studio("couple-branches"),
      studio("couple-green-door"),
      studio("couple-seated"),
      studio("car-silhouette"),
    ],
    gallery: [
      studio("couple-grass"),
      studio("couple-branches"),
      studio("couple-green-door"),
      studio("couple-seated"),
      studio("car-silhouette"),
      studio("beach-frame"),
      studio("couple-wall"),
      studio("couple-window-01"),
      studio("couple-window-02"),
      studio("temple-hands-01"),
      studio("temple-hands-02"),
      studio("beach-hug"),
    ],
  },
  {
    slug: "films",
    title: "Candid & Cinematic Films",
    short: "Candid & Films",
    text: "Highlight reels and full-length films cut the way the day actually felt.",
    intro:
      "Our films are cut from what actually happened, not from a shot list. A three-minute highlight reel you will share the same week, a longer film with the speeches and the vows intact, and vertical cuts for the reels your friends will watch first.",
    cover: studioBig("couple-moonlight"),
    strip: [
      studio("ring-of-light"),
      studio("couple-laugh"),
      studio("couple-yellow-laugh"),
      studio("ceremony-sparkles"),
      studio("car-silhouette"),
    ],
    gallery: [
      studio("ring-of-light"),
      studio("couple-laugh"),
      studio("couple-yellow-laugh"),
      studio("ceremony-sparkles"),
      studio("double-exposure"),
      studio("night-lights"),
      studio("couple-moonlight"),
      studio("bride-mono"),
      studio("couple-gold-saree"),
      studio("car-silhouette"),
    ],
  },
  {
    slug: "documentary",
    title: "Documentary Wedding Films",
    short: "Documentary Films",
    text: "The whole day filmed as it happened — unposed, unscripted, in the order it ran.",
    intro:
      "A documentary film is the day itself, left in its own order. Nothing is re-staged for the camera: no second entry, no vows said again for a better angle, no shot list your family has to perform. We film quietly from the morning preparations to the last send-off, record the vows and the speeches on proper audio, and cut a film that runs the way the day ran. It is the one you will put on years from now to hear your grandfather’s voice again.",
    cover: studioBig("temple-hands-01"),
    strip: [
      studio("ceremony-sparkles"),
      studio("couple-garlands"),
      studio("thali-moment"),
      studio("couple-yellow-laugh"),
      studio("bride-smile"),
    ],
    gallery: [
      studio("ceremony-sparkles"),
      studio("couple-garlands"),
      studio("thali-moment"),
      studio("couple-yellow-laugh"),
      studio("bride-smile"),
      studio("couple-gold-saree"),
      studio("bride-eyes"),
      studio("album-spread-hall"),
      studio("couple-window-02"),
      studio("couple-laugh"),
    ],
  },
  {
    slug: "corporate",
    title: "Corporate",
    short: "Corporate",
    text: "Conferences, company events, award nights, team portraits and corporate films.",
    intro:
      "Conferences, annual days, product launches, award nights and leadership portraits. We arrive with a run sheet, stay out of the programme's way, and hand over edited, colour-managed files — often the same week, so your communications team can use them while the event is still news.",
    cover: unsplash("1768396855390-0728fa9c21e1", 1600),
    strip: [
      unsplash("1768396855390-0728fa9c21e1", 900),
      unsplash("1558008258-3256797b43f3", 900),
      unsplash("1773828755374-0ee802d9f44b", 900),
      unsplash("1762968274962-20c12e6e8ecd", 900),
      unsplash("1571645163064-77faa9676a46", 900),
    ],
    gallery: [
      unsplash("1768396855390-0728fa9c21e1", 900),
      unsplash("1558008258-3256797b43f3", 900),
      unsplash("1773828755374-0ee802d9f44b", 900),
      unsplash("1762968274962-20c12e6e8ecd", 900),
      unsplash("1571645163064-77faa9676a46", 900),
      unsplash("1555725305-e823b44548de", 900),
      unsplash("1565946590329-fc70903f0ba0", 900),
      unsplash("1775113501533-4b28031f836f", 900),
      unsplash("1775113586139-b583cc93517f", 900),
      unsplash("1565946606128-949cfcbebd3e", 900),
      unsplash("1770097317890-e98eb5515975", 900),
      unsplash("1756900737286-af0daa63d40b", 900),
    ],
  },
  {
    slug: "commercial",
    title: "Commercial",
    short: "Commercial",
    text: "Product shoots, brand films, reels and social content.",
    intro:
      "Product sets, brand films, reels and the social content that keeps them running. We shoot tethered so you can approve frames on the spot, and deliver in every crop your channels need — wide for the site, square for the feed, vertical for reels.",
    cover: unsplash("1760786933035-32da5ebb881c", 1600),
    strip: [
      unsplash("1760786933035-32da5ebb881c", 900),
      unsplash("1668236543090-82eba5ee5976", 900),
      unsplash("1758995116383-f51775896add", 900),
      unsplash("1779518079974-cf5b467d3285", 900),
      unsplash("1698657169196-29b4783810c2", 900),
    ],
    gallery: [
      unsplash("1760786933035-32da5ebb881c", 900),
      unsplash("1668236543090-82eba5ee5976", 900),
      unsplash("1758995116383-f51775896add", 900),
      unsplash("1779518079974-cf5b467d3285", 900),
      unsplash("1698657169196-29b4783810c2", 900),
      unsplash("1694849789325-914b71ab4075", 900),
      unsplash("1760786933027-fe2ad82957f9", 900),
      unsplash("1760786933951-ce3791011d1e", 900),
      unsplash("1683533678059-63c6a0e9e3ef", 900),
      unsplash("1786222084052-fb6f27bfb135", 900),
      unsplash("1698657169210-9d6ec3860dc4", 900),
      unsplash("1616756351484-798f37bdffa0", 900),
    ],
  },
  {
    slug: "events",
    title: "Maternity, Baby Shower & Events",
    short: "Maternity & Events",
    text: "Soft portraits and candid family moments, from valaikappu to first birthdays.",
    intro:
      "Valaikappu, seemantham, naming days, first birthdays and the quiet maternity sessions before all of it. Smaller crew, softer light, and enough time that nobody feels rushed or posed into something they are not.",
    cover: unsplash("1788067694844-7fb19b086568", 1600),
    strip: [
      unsplash("1788067694849-91b88f7f4bc3", 900),
      unsplash("1768657892271-df5dd727d053", 900),
      unsplash("1780329935489-b7b4d5d834e4", 900),
      unsplash("1729107748007-c59cfdcd1d2d", 900),
      unsplash("1630305131239-c8df91783f10", 900),
    ],
    gallery: [
      unsplash("1788067694849-91b88f7f4bc3", 900),
      unsplash("1768657892271-df5dd727d053", 900),
      unsplash("1780329935489-b7b4d5d834e4", 900),
      unsplash("1729107748007-c59cfdcd1d2d", 900),
      unsplash("1630305131239-c8df91783f10", 900),
      unsplash("1674279293147-4398a39b1847", 900),
      unsplash("1788067694844-7fb19b086568", 900),
      unsplash("1768657891708-b1500fc5ae78", 900),
      unsplash("1780329926596-ab65a5c8f1d4", 900),
      unsplash("1714595747121-7067706bc557", 900),
    ],
  },
  {
    slug: "albums",
    title: "Premium Albums",
    short: "Premium Albums",
    text: "Hand-designed, archival-printed albums — and album design for other studios.",
    intro:
      "Every album is laid out by hand, page by page, and proofed with you before it goes to print. Archival paper, lay-flat binding and a cover you choose. We also design and print albums for other studios on a white-label basis.",
    cover: studioBig("album-spread-bride"),
    strip: [
      studio("bride-green-silk"),
      studio("bridal-jewellery"),
      studio("bride-resting"),
      studio("double-exposure"),
      studio("bride-mono"),
    ],
    gallery: [
      studio("album-spread-bride"),
      studio("album-spread-windows"),
      studio("album-spread-hall"),
      studio("wedding-rings"),
      studio("double-exposure"),
      /* One wide frame and one close-up of this shoot. The other two frames of
         it (half-saree-02, yellow-silk-01) sat right beside these as the same
         face twice over, so they are out of the grid. */
      studio("half-saree-01"),
      studio("yellow-silk-02"),
      studio("girl-red-lehenga"),
      studio("maroon-gold-portrait"),
      studio("bride-resting"),
    ],
  },];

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
export type PlanFeature = { label: string; standard: PlanValue; premium: PlanValue; luxury: PlanValue };
export type PlanGroup = { title: string; items: PlanFeature[] };

export const PLAN_FEATURES: PlanGroup[] = [
  {
    title: "On the day",
    items: [
      { label: "Photographer", standard: "1 photographer", premium: "2 photographers", luxury: "3 photographers" },
      { label: "Cinematographer", standard: false, premium: "1 cinematographer", luxury: "2 cinematographers" },
      { label: "Traditional & candid photos", standard: true, premium: true, luxury: true },
      { label: "Drone coverage", standard: false, premium: true, luxury: true },
      {
        label: "Reception / second day cover",
        standard: false,
        premium: true,
        luxury: "Every function, start to finish",
      },
      { label: "Pre-wedding / engagement shoot", standard: false, premium: false, luxury: true },
    ],
  },
  {
    title: "Films",
    items: [
      { label: "Teaser reel for social media", standard: true, premium: true, luxury: true },
      { label: "Highlight film", standard: false, premium: true, luxury: true },
      { label: "Full ceremony film", standard: false, premium: true, luxury: true },
      { label: "Vertical cuts for reels", standard: true, premium: true, luxury: true },
      // What the Luxury package is actually for.
      { label: "Documentary wedding film", standard: false, premium: false, luxury: true },
      { label: "Live audio of vows & speeches", standard: false, premium: false, luxury: true },
    ],
  },
  {
    title: "After the event",
    items: [
      {
        label: "Edited photos",
        standard: "Edited photos in 3 weeks",
        premium: "Edited photos in 2 weeks",
        luxury: "Edited photos in 10 days",
      },
      {
        label: "Printed photo album",
        standard: false,
        premium: "Premium photo album",
        luxury: "Premium album + parents' copies",
      },
      { label: "Raw files on a drive", standard: true, premium: true, luxury: true },
      { label: "Framed wall print", standard: false, premium: false, luxury: true },
    ],
  },
];

// `key` picks this plan's column out of every PLAN_FEATURES row.
export const PLANS = [
  { name: "Standard", text: "Single-day coverage", key: "standard" as const },
  { name: "Premium", text: "Wedding + reception", key: "premium" as const, featured: true },
  { name: "Luxury", text: "Documentary coverage", key: "luxury" as const },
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
