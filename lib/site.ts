export const site = {
  url: "https://sulaimanameer.com",
  name: "Sulaiman Ameer Khan",
  alternateNames: ["Sulaiman Ameer", "Sulaiman Khan"],
  givenName: "Sulaiman",
  familyName: "Khan",
  jobTitle: "Software Engineer & Product Manager",
  tagline: "Software engineer & product manager · Mountaineer working toward 6,000 m",
  /** Site-wide meta description (§5.1): 150–160 chars, contains the full name. */
  description:
    "Sulaiman Ameer Khan is a full stack developer and product manager based in Islamabad and Jeddah, and a mountaineer working toward his first 6,000 m peak.",
  /** Short description used in the Person schema. */
  personDescription:
    "Full stack developer, product manager and mountaineer based in Islamabad and Jeddah.",
  defaultTitle: "Sulaiman Ameer Khan — Software Engineer & Mountaineer",
  twitterHandle: "@sulaimanameerk",
  nationality: "Pakistan",
  locale: "en_US",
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
  /** Approved copy from PROJECT_PLAN §7.1. Use verbatim. */
  bio: {
    social: [
      "Software engineer & product manager",
      "Mountaineer working toward 6,000 m",
      "Islamabad | Jeddah 🇵🇰🇸🇦",
      "sulaimanameer.com",
    ],
    homeHeading: "Hi, I'm Sulaiman Ameer Khan.",
    homeIntro:
      "I build web and mobile products, and spend the rest of my time in the mountains of northern Pakistan.",
    about: [
      "Sulaiman Ameer Khan is a full stack developer and product manager based between Islamabad, Pakistan and Jeddah, Saudi Arabia. He is the technical lead at EarnTask, manages delivery at InSpace Web, a digital agency serving clients in Australia and the US, and is a co-founder of QuickGem Solutions. He builds products with Next.js, React, TypeScript, Convex and Flutter, and his background spans product management, full stack engineering and technical pre-sales.",
      "Outside of work, Sulaiman is a mountaineer and runner. Since his first summit, Makra Peak, in July 2022, he has trekked to Nanga Parbat Base Camp and climbed peaks across northern Pakistan, including Musa ka Musalla, Churko Peak and Sukai Sar (~4,700 m). He ran the Madinah Half Marathon in 2025 and is now preparing for his biggest climb yet, Falak Sar (~5,950 m) in Swat, in 2027.",
      "Here he writes about both: lessons from building software, and reports from the mountains.",
    ],
    /** §5.3: one natural sentence with both name forms. */
    alsoKnownAs:
      "Sulaiman Ameer Khan, known to many as Sulaiman Khan and online as Sulaiman Ameer, is the same person behind every profile linked on this site.",
  },
  worksFor: [
    { name: "EarnTask", url: "https://earntask.io", role: "Technical Lead" },
    { name: "QuickGem Solutions", role: "Co-founder" },
    { name: "InSpace Web", role: "Delivery Manager" },
  ],
} as const;

export type Site = typeof site;
