export const figmaPosts = [
  "/posts/figma/01.webp",
  "/posts/figma/02.webp",
  "/posts/figma/03.webp",
  "/posts/figma/04.webp",
  "/posts/figma/05.webp",
  "/posts/figma/06.webp",
  "/posts/figma/07.webp",
  "/posts/figma/08.webp",
  "/posts/figma/09.webp",
] as const;

export const framerPosts = [
  "/posts/framer/01.webp",
  "/posts/framer/02.webp",
  "/posts/framer/03.webp",
  "/posts/framer/04.webp",
  "/posts/framer/05.webp",
  "/posts/framer/06.webp",
  "/posts/framer/07.webp",
  "/posts/framer/08.webp",
  "/posts/framer/09.webp",
] as const;

export const ctaPosts = [
  figmaPosts[0],
  framerPosts[0],
  figmaPosts[1],
  framerPosts[1],
  figmaPosts[2],
  framerPosts[2],
  figmaPosts[3],
  framerPosts[3],
  figmaPosts[4],
  framerPosts[4],
  figmaPosts[5],
  framerPosts[5],
  figmaPosts[6],
  framerPosts[6],
  figmaPosts[7],
  framerPosts[7],
  figmaPosts[8],
  framerPosts[8],
] as const;

export const features = [
  {
    code: "F.01",
    title: "Real posts, real images",
    body: "Imports the actual images from any public profile.",
    icon: "image",
  },
  {
    code: "F.02",
    title: "Chronological grid",
    body: "Posts arrive in the same order as the feed.",
    icon: "list",
  },
  {
    code: "F.03",
    title: "Skip the Reels",
    body: "Keep only photo posts when you need a clean grid.",
    icon: "skip",
  },
  {
    code: "F.04",
    title: "Full carousels",
    body: "Bring every image of a carousel post.",
    icon: "stack",
  },
  {
    code: "F.05",
    title: "Favorites",
    body: "Save the profiles you import the most.",
    icon: "star",
  },
  {
    code: "F.06",
    title: "Built for Figma",
    body: "Works inside your file, no exports or extra tools.",
    icon: "frame",
  },
] as const;

export const audiences = [
  {
    code: "A.01",
    title: "Social media designers",
    body: "Plan and present the next posts next to the current feed.",
    images: [figmaPosts[0], figmaPosts[3], figmaPosts[6]],
  },
  {
    code: "A.02",
    title: "Agencies",
    body: "Mock up client feeds in minutes for pitches and approvals.",
    images: [framerPosts[0], framerPosts[3], framerPosts[6]],
  },
  {
    code: "A.03",
    title: "Brands and creators",
    body: "Review the grid before publishing.",
    images: [figmaPosts[2], framerPosts[2], figmaPosts[8]],
  },
] as const;

export const plans = [
  {
    name: "FREE",
    audience: "For trying it out",
    yearly: 0,
    monthly: 0,
    featured: false,
    cta: "START FREE",
    features: [
      "50 bonus images on sign-up",
      "Public profiles",
      "Carousel and Reels options",
      "Favorites",
    ],
  },
  {
    name: "PRO",
    audience: "For designers and freelancers",
    yearly: 3,
    monthly: 5,
    featured: false,
    cta: "GO PRO →",
    features: [
      "500 images per month",
      "15 profiles per month",
      "Pagination up to 12",
      "Support in 24h (email and Discord)",
    ],
  },
  {
    name: "MAX",
    audience: "For agencies and teams",
    yearly: 30,
    monthly: 50,
    featured: true,
    cta: "GO MAX",
    features: [
      "5,000 images per month",
      "50 profiles per month",
      "Infinite pagination",
      "Support in 4h (email and Discord)",
    ],
  },
] as const;

export const faqs = [
  {
    code: "Q.01",
    question: "Is Insta2Figma partnered with Instagram or other social networks?",
    answer:
      "No. Insta2Figma is an independent plugin by Mainnet Design. It is not affiliated with, endorsed by, or partnered with Instagram or any other social network.",
  },
  {
    code: "Q.02",
    question: "Can I import private profiles?",
    answer:
      "No. Private accounts stay private. Insta2Figma only imports public profiles.",
  },
  {
    code: "Q.03",
    question: "What counts as a post?",
    answer:
      "Each image that lands in your file counts as one post. A carousel counts as one post, unless you import every slide.",
  },
  {
    code: "Q.04",
    question: "Can I cancel my plan?",
    answer: "Yes. Cancel anytime. Prices are in USD.",
  },
  {
    code: "Q.05",
    question: "Who is responsible for the images?",
    answer:
      "You are. Insta2Figma fetches public posts and downloads images; you are responsible for use that complies with image rights and each platform's terms.",
  },
  {
    code: "Q.06",
    question: "What about privacy?",
    answer:
      "Insta2Figma only imports public profiles you ask for. Private accounts stay private. The images land in your Figma file, and you decide how they are used.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "I mocked up a client feed in under a minute. No more screenshots, no more cropping.",
    name: "Vycki Santos",
    role: "Social media designer",
    photo: "/avatars/vycki.webp",
  },
  {
    quote:
      "Real images make the pitch feel finished. Clients understand the grid right away.",
    name: "Marcus Dutra",
    role: "Agency art director",
    photo: "/avatars/marcus.webp",
  },
  {
    quote:
      "Ignore Reels is the setting I did not know I needed. Clean photo grids every time.",
    name: "Turzin",
    role: "Brand designer",
    photo: "/avatars/djturzin.webp",
  },
  {
    quote:
      "Carousels come in slide by slide, so I can review every frame inside Figma.",
    name: "Benito Xavier",
    role: "Content creator",
    photo: "/avatars/benito.webp",
  },
  {
    quote:
      "We plan the next nine posts right next to the current feed. Approvals got faster.",
    name: "João Vitor Dutra",
    role: "Creative studio lead",
    photo: "/avatars/joao.webp",
  },
  {
    quote: "Paste the @, pick the posts, hit import. It just works.",
    name: "Manu Alentejo",
    role: "Freelance designer",
    photo: "/avatars/manu.webp",
  },
] as const;

export function shouldShowTestimonials() {
  const hasPlaceholders = (testimonials as readonly { name: string }[]).some(
    (item) => item.name === "Name Surname",
  );
  if (!hasPlaceholders) return true;
  if (process.env.NEXT_PUBLIC_PUBLISH_TESTIMONIALS === "true") return true;
  if (process.env.VERCEL_ENV === "preview") return true;
  return process.env.NODE_ENV !== "production";
}

export const howSteps = [
  {
    id: 1 as const,
    title: "Search a profile",
    body: "Type a public @handle and click Search. The photo and @ show up in the header, and the posts load beside it.",
  },
  {
    id: 2 as const,
    title: "Pick your posts",
    body: "Set how many posts, then turn carousels on or skip Reels before you import.",
  },
  {
    id: 3 as const,
    title: "Import to Figma",
    body: "The grid lands on your canvas as editable layers, carousels included.",
  },
  {
    id: 4 as const,
    title: "Save to Favorites",
    body: "Star the profiles you import most. Open Favorites and tap a row to load that feed again.",
  },
];
