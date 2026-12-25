/**
 * Single source of truth for identity, links, contact and PHOTOS.
 * Swapping a founder photo = changing one path here (files live in /public).
 */

export const site = {
  name: "SneakyPandas",
  tagline: "Built quietly. Shipped loudly.",
  /** Where the site is deployed. On a move, change this and the og: tags in index.html. */
  url: "https://sneakypandas.vercel.app",
  description:
    "SneakyPandas is Nakul and Siddhi — a two-person web development studio building scroll-worthy websites, platforms and motion systems.",
  emails: ["nakulccs@gmail.com", "sidii0080@gmail.com"] as const,
} as const;

export const mailto = (subject = "A new pact") =>
  `mailto:${site.emails.join(",")}?subject=${encodeURIComponent(subject)}`;

export type Founder = {
  id: "nakul" | "siddhi";
  name: string;
  role: string;
  linkedin: string;
  email: string;
  /** personal portfolio, if any */
  portfolio?: string;
};

export const founders: Founder[] = [
  {
    id: "nakul",
    name: "Nakul Bhadade",
    role: "The strategist",
    linkedin: "https://www.linkedin.com/in/nakul-bhadade/",
    email: "nakulccs@gmail.com",
    portfolio: "https://nakul-web.netlify.app/",
  },
  {
    id: "siddhi",
    name: "Siddhi Dhoke",
    role: "The mischief",
    linkedin: "https://www.linkedin.com/in/siddhi-dhoke-53b7b432b/",
    email: "sidii0080@gmail.com",
  },
];

/** The duo photo used on the home page. */
export const duoPhoto = { src: "/people/duo.webp", pos: "50% 35%", alt: "Nakul and Siddhi pulling faces at an evening event" };
