// Thomas Osayi's real portfolio content (from thomasosayi.com), laid into the vandanar.design replica.

export const NAME = ["Thomas", "Osayi"];
export const EMAIL = "thomasosayi@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/thomas-osayi";
export const LINKEDIN_SHORT = "linkedin.com/in/thomas-osayi";
export const CITY = "Los Angeles";

export const ROLES: [string, string][] = [
  ["Full-stack", "developer"],
  ["Software", "engineer"],
  ["Full-stack", "developer"],
  ["Startup", "founder"],
];
export const ROLE_HOLD = [4200, 2600, 4200, 2600];

export const HERO_WHO = ["Founder of SQWAD, CS at LMU", "Los Angeles"];

export const STATEMENT =
  "I’m a CS student at LMU who builds full-stack products and runs a business on the side. Right now I’m building SQWAD, creator program software for Shopify brands.";

export type Project = {
  name: string;
  href: string;
  role: string;
  status?: string;
  roles: string;
  desc: string; // may contain <b>
  cta: string;
  img: string;
};

export const PROJECTS: Project[] = [
  {
    name: "SQWAD",
    href: "https://joinsqwad.com/",
    role: "Founder & Software Engineer",
    status: "Live",
    roles: "product fullstack",
    desc: "UGC creator program software for Shopify brands, with every Meta ad traced back to the creator who made the sale. <b>$500K+</b> in creator revenue tracked.",
    cta: "Visit the site",
    img: "/osayi/sqwad.jpg",
  },
  {
    name: "Guardian MindCare",
    href: "https://www.guardianmindcare.com/",
    role: "Full-Stack Developer",
    roles: "fullstack client",
    desc: "A therapy practice platform that matches clients with licensed therapists who take their insurance, with <b>five role-based portals</b>.",
    cta: "Visit the site",
    img: "/osayi/guardian.jpg",
  },
  {
    name: "TheHoopGang",
    href: "https://thehoopgang.xyz/",
    role: "Software Engineer",
    roles: "fullstack client",
    desc: "Creator portal for a basketball streetwear brand. It manages <b>50+ creators</b>, tracks content and runs refundable gear gifting.",
    cta: "Visit the site",
    img: "/osayi/hoopgang.jpg",
  },
  {
    name: "NOM",
    href: "https://thomasosayi.com/projects",
    role: "Software Engineer",
    roles: "mobile",
    desc: "A food discovery app in React Native, Expo and Firebase, built end to end from an <b>11-screen onboarding flow</b> to camera uploads.",
    cta: "View project",
    img: "/osayi/nom.jpg",
  },
  {
    name: "THG Brain",
    href: "https://thomasosayi.com/projects",
    role: "Software Engineer",
    roles: "data fullstack",
    desc: "Sales, email, ads, support and the creator portal for The Hoop Gang in one place, <b>queryable straight from Claude</b>.",
    cta: "View project",
    img: "/osayi/thgbrain.jpg",
  },
];

export const WORK_INTRO =
  "Software I founded and build, client platforms for a streetwear brand and a therapy practice, a mobile app from LMU and an internal data tool.";

export const FILTERS = [
  { role: "all", label: "All" },
  { role: "fullstack", label: "Full-stack" },
  { role: "product", label: "Founder" },
  { role: "client", label: "Client work" },
  { role: "mobile", label: "Mobile" },
  { role: "data", label: "Data" },
];

export const BAND = ["Full-stack", "Next.js", "React Native", "Creator platforms", "WebGL"];

export const ABOUT_LEAD =
  "I study computer science at Loyola Marymount and graduate in May 2027. I founded SQWAD and write most of its code, ship the creator platform for The Hoop Gang, and built NOM end to end at LMU Tech & Digital Ventures. Next.js, TypeScript and Postgres, designed in Figma first.";
export const ABOUT_SIDE =
  "On the side I run HNO Consulting, building sites and booking, ordering and quote tools for LA businesses.";

export const MENU = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "https://thomasosayi.com/projects" },
  { label: "Contact", href: "#contact" },
];
