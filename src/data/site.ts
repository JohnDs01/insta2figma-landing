export const personalPosts = [
  "/posts/personal/01.webp",
  "/posts/personal/02.webp",
  "/posts/personal/03.webp",
  "/posts/personal/04.webp",
  "/posts/personal/05.webp",
  "/posts/personal/06.webp",
  "/posts/personal/07.webp",
  "/posts/personal/08.webp",
  "/posts/personal/09.webp",
] as const;

export const brandPosts = [
  "/posts/brand/01.webp",
  "/posts/brand/02.webp",
  "/posts/brand/03.webp",
  "/posts/brand/04.webp",
  "/posts/brand/05.webp",
  "/posts/brand/06.webp",
  "/posts/brand/07.webp",
  "/posts/brand/08.webp",
] as const;

export const extraPosts = [
  "/posts/extra/04.webp",
  "/posts/extra/05.webp",
  "/posts/extra/06.webp",
] as const;

export const ctaPosts = [
  personalPosts[0],
  extraPosts[0],
  brandPosts[1],
  personalPosts[3],
  extraPosts[1],
  brandPosts[2],
  personalPosts[5],
  extraPosts[2],
  brandPosts[4],
  personalPosts[7],
  brandPosts[5],
  personalPosts[2],
  brandPosts[7],
  personalPosts[1],
  brandPosts[0],
  personalPosts[4],
  brandPosts[3],
  personalPosts[6],
  brandPosts[6],
  personalPosts[8],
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
    images: [personalPosts[0], personalPosts[4], personalPosts[6]],
  },
  {
    code: "A.02",
    title: "Agencies",
    body: "Mock up client feeds in minutes for pitches and approvals.",
    images: [personalPosts[2], personalPosts[3], personalPosts[8]],
  },
  {
    code: "A.03",
    title: "Brands and creators",
    body: "Review the grid before publishing.",
    images: [brandPosts[0], brandPosts[3], brandPosts[6]],
  },
] as const;

export const plans = [
  {
    name: "FREE",
    audience: "For trying it out",
    price: "$0",
    featured: false,
    cta: "START FREE",
    features: [
      "to be defined",
      "Public profiles",
      "Reels and carousel options",
      "Favorites",
    ],
  },
  {
    name: "PRO",
    audience: "For designers and freelancers",
    price: "$30",
    featured: true,
    cta: "GO PRO →",
    features: [
      "1,000 posts per month",
      "Public profiles",
      "Reels and carousel options",
      "Favorites",
    ],
  },
  {
    name: "MAX",
    audience: "For agencies and teams",
    price: "$50",
    featured: false,
    cta: "GO MAX",
    features: [
      "10,000 posts per month",
      "Public profiles",
      "Reels and carousel options",
      "Favorites",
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
    title: "Paste a profile",
    body: "Type the @handle or paste the link of any public Instagram profile. The profile shows up right away.",
  },
  {
    id: 2 as const,
    title: "Pick your posts",
    body: "Choose how many posts, then pick one option: ignore Reels or import every carousel slide.",
  },
  {
    id: 3 as const,
    title: "Import to Figma",
    body: "The grid lands on your canvas as editable layers, carousels included.",
  },
  {
    id: 4 as const,
    title: "Save to Favorites",
    body: "Add the profiles you work with to Favorites and tap a row to load them again.",
  },
];
