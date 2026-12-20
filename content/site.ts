/**
 * ————————————————————————————————————————————————————————————
 *  SITE CONTENT & CONFIGURATION — EDIT THIS FILE FIRST
 * ————————————————————————————————————————————————————————————
 *  All frequently-changed copy, links, and data live here so
 *  the site can be updated without touching component code.
 *
 *  Facts marked VERIFIED come from Cherie's public profiles
 *  (Amazon, Instagram, YouTube). Everything else is starter
 *  copy that is safe to replace with Cherie's own words.
 */

export const site = {
  author: "Cherie Wolfe",
  brand: "Writing With Cherie",
  tagline: "Stories, memories, and a little corner of the world.",
  description:
    "The official home of author Cherie Wolfe — her debut novel Summer of '94, her writing journey, videos, journal, and the Letters from Cherie newsletter.",
  // EDIT: set the live domain once deployed (used for SEO/sitemap/canonicals)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://writingwithcherie.com",
  // EDIT: replace with Cherie's real contact email before launch
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@writingwithcherie.com",
} as const;

export const book = {
  title: "Summer of '94",
  authorAsPrinted: "C. Wolfe",
  isbn: "1960814249",
  // VERIFIED — official Amazon links
  amazonBook: "https://www.amazon.com/dp/1960814249",
  amazonAuthor: "https://www.amazon.com/stores/author/B0H124CG4L",
  // Grounded in the official book description — EDIT freely
  synopsis:
    "Charlotte is approaching the next chapter of her life after graduation. Haunted by questions about her father and her own identity, she sets out on a journey — with her best friend by her side — that will change the way she sees her family, her friendships, and herself.",
  themes: [
    "Summer nostalgia",
    "Friendship",
    "Family secrets",
    "Identity & belonging",
    "Self-discovery",
    "Growing up",
  ],
  tagline: "Some summers stay with us forever.",
} as const;

export const socials = [
  {
    name: "Instagram",
    handle: "@writing.with.cherie",
    url: "https://www.instagram.com/writing.with.cherie/",
    icon: "instagram" as const,
  },
  {
    name: "YouTube",
    handle: "@writingwithcherie",
    url: "https://www.youtube.com/@writingwithcherie",
    icon: "youtube" as const,
  },
  {
    name: "Amazon Author Page",
    handle: "Cherie Wolfe",
    url: "https://www.amazon.com/stores/author/B0H124CG4L",
    icon: "amazon" as const,
  },
];

/**
 * VERIFIED — real videos from youtube.com/@writingwithcherie
 * (titles lightly tidied; IDs are the real ones). Add new videos
 * by copying a video's ID from its YouTube URL.
 */
export type Video = {
  id: string;
  title: string;
  category: string;
};

export const videos: Video[] = [
  { id: "wxUrgOQt3D4", title: "Did My Book Promotion Actually Help? My Latest Debut Author Update", category: "Debut Author Diaries" },
  { id: "rrqw9yUPLPY", title: "Struggling to Make Progress on Your Novel? Write With Me for 45 Minutes", category: "Writing Sessions" },
  { id: "t-BghP3GSHM", title: "Behind the Scenes: What Professional Book Edits Actually Look Like (Ep. 5)", category: "Behind the Scenes" },
  { id: "HNg42wOY0No", title: "2 Years, 10 Covers, 1 Debut Novel (Ep. 8)", category: "Behind the Scenes" },
  { id: "6eAtvGC40Lk", title: "One Month After Publishing Your First Book: What I Actually Earned (Ep. 11)", category: "Publishing Journey" },
  { id: "UbTiMhiB66g", title: "Here's Exactly What I'm Doing to Market My Debut Book (Ep. 10)", category: "Publishing Journey" },
  { id: "zOfamEDOO0Q", title: "How Much Does It Cost to Publish Your First Book? My Full Breakdown (Ep. 6)", category: "Publishing Journey" },
  { id: "xS5Vuko1TZA", title: "Self Publishing vs Traditional vs Hybrid Publishing (Which One Is Right for You?)", category: "Publishing Journey" },
  { id: "wKKDAzRzrsI", title: "Revising an Old Novel? I Cut 30,000 Words of Filler", category: "Editing & Revision" },
  { id: "deitvhqYJo0", title: "I Wrote 50,000 Words of My Second Novel in One Month — Here's What Happened", category: "Editing & Revision" },
  { id: "jTYJcr6_UMI", title: "Stuck on Your Novel? Maybe You're Writing the Wrong Book", category: "Writing Advice" },
  { id: "8Oy3i84y1ac", title: "Hating Your Novel? These Tips Actually Work", category: "Writing Advice" },
];

export const videoCategories = [
  "All",
  ...Array.from(new Set(videos.map((v) => v.category))),
];

/**
 * Starter copy for the About section — written to avoid inventing
 * biographical facts. EDIT: replace with Cherie's real story.
 */
export const aboutCopy = {
  paragraphs: [
    "Cherie Wolfe writes stories about the seasons that shape us — the long golden summers, the friendships that feel like home, and the questions we carry with us into adulthood. Her debut novel, Summer of '94, grew out of a love for warm light, old photographs, and the small moments that quietly turn out to mean everything.",
    "When she isn't lost in a draft, she is sharing the honest, behind-the-scenes reality of life as a working author on her YouTube channel, Writing With Cherie — from messy first drafts and brutal revision sprints to the real numbers behind a debut book launch. For anyone curious about how a book actually gets made, her videos are the next best thing to a seat at her desk.",
    "Summer of '94 is available now on Amazon. She is currently writing her second novel — and documenting every step along the way.",
  ],
  // Fun facts shown on the postcard — EDIT freely
  funFacts: [
    { label: "Currently writing", value: "Novel #2 (50k words in one month — see the video)" },
    { label: "Currently documenting", value: "Every step of the debut-author journey on YouTube" },
    { label: "Currently reading", value: "EDIT: add a favorite book here" },
    { label: "Currently dreaming of", value: "Long drives, warm evenings, and 1994" },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/book", label: "The Book" },
  { href: "/about", label: "About Cherie" },
  { href: "/explore", label: "Explore the Story" },
  { href: "/journal", label: "Writing Journal" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
] as const;
