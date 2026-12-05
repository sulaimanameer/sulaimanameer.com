export const site = {
  url: "https://sulaimanameer.com",
  name: "Sulaiman Ameer Khan",
  alternateNames: ["Sulaiman Ameer", "Sulaiman Khan"],
  givenName: "Sulaiman",
  familyName: "Khan",
  jobTitle: "Software Engineer & Product Manager",
  tagline: "Software engineer & product manager · Mountaineer working toward 6,000 m",
  locations: ["Islamabad, Pakistan", "Jeddah, Saudi Arabia"],
  email: "hello@sulaimanameer.com", // TODO: confirm once the mailbox is set up
  image: "/images/sulaiman-ameer-khan.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/sulaimanameer/",
    github: "https://github.com/sulaimanameer",
    instagram: "https://www.instagram.com/sulaimanameer/",
    facebook: "https://www.facebook.com/sulaimanameerkhan",
    tiktok: "https://www.tiktok.com/@sulaimanameerkhan",
    youtube: "https://www.youtube.com/@sulaimanameerkhan",
    x: "https://x.com/sulaimanameerk",
  },
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Convex",
    "Flutter",
    "Product management",
    "Technical pre-sales",
    "Mountaineering",
    "Trail running",
  ],
  worksFor: [
    { name: "EarnTask", url: "https://earntask.io", role: "Technical Lead" },
    { name: "QuickGem Solutions", role: "Co-founder" },
    { name: "InSpace Web", role: "Delivery Manager" },
  ],
} as const;

export type Site = typeof site;
