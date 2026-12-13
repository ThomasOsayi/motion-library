// Lightwell: a fictional architecture practice. Every project, person and quote is sample content; photos from Unsplash.

export const BRAND = "LIGHTWELL";

export const NAV = ["Projects", "Team", "Stories", "About", "Contact"] as const;
export type NavId = (typeof NAV)[number];

const img = (n: number) => `/lightwell/p${String(n).padStart(2, "0")}.jpg`;
const thumb = (n: number) => `/lightwell/p${String(n).padStart(2, "0")}-s.jpg`;

type Raw = [name: string, place: string, type: string, years: string, status: string, size: string, n: number, title: string];
const RAW: Raw[] = [
  ["Glass Reed Tower", "Rotterdam, NL", "Office", "2021 - 2025", "Completed", "38,000 m²", 1, "A tower that thins as it rises"],
  ["Slate House", "Bergen, NO", "Residential", "2020 - 2023", "Completed", "640 m²", 2, "Dark stone, warm rooms"],
  ["Harbour Balconies", "Aarhus, DK", "Housing", "2019 - 2024", "Completed", "21,500 m²", 3, "Every home gets the view"],
  ["White Cubes", "Lisbon, PT", "Mixed use", "2022 - 2026", "Under construction", "12,000 m²", 4, "Stacked light, shared terraces"],
  ["Prism Hall", "Basel, CH", "Culture", "2018 - 2022", "Completed", "9,800 m²", 5, "A hall made of daylight"],
  ["North Quarter", "Toronto, CA", "Office", "2020 - 2025", "Completed", "64,000 m²", 6, "Three towers, one public floor"],
  ["Canopy Library", "Ghent, BE", "Culture", "2017 - 2021", "Completed", "14,200 m²", 7, "A roof you can read under"],
  ["Fold Tower", "Frankfurt, DE", "Office", "2023 - 2028", "In design", "52,000 m²", 8, "Facades that turn with the sun"],
  ["Long Corridor", "Malmö, SE", "Workplace", "2021 - 2023", "Completed", "4,600 m²", 9, "A quiet spine for busy teams"],
  ["Mirror Block", "Vienna, AT", "Office", "2019 - 2023", "Completed", "27,000 m²", 10, "Reflecting the old town back"],
  ["Pool Pavilion", "Mallorca, ES", "Residential", "2022 - 2024", "Completed", "480 m²", 11, "Living around the water"],
  ["Black Frame Flats", "Utrecht, NL", "Housing", "2020 - 2024", "Completed", "8,900 m²", 12, "Framed homes on a busy street"],
  ["Ribbon Facade", "Milan, IT", "Mixed use", "2021 - 2026", "Under construction", "31,000 m²", 13, "A facade drawn in one line"],
  ["Meadow Cabin", "Skye, UK", "Residential", "2023 - 2025", "Completed", "90 m²", 14, "Small house, big sky"],
  ["Courtyard Villas", "Seville, ES", "Residential", "2019 - 2022", "Completed", "2,200 m²", 15, "Shade first, then walls"],
  ["Stepped Flats", "Hamburg, DE", "Housing", "2018 - 2022", "Completed", "15,400 m²", 16, "Gardens on every step"],
  ["Glass Corner", "Miami, US", "Office", "2022 - 2027", "Under construction", "44,000 m²", 17, "A corner that opens up"],
  ["Lantern Housing", "Copenhagen, DK", "Housing", "2020 - 2025", "Completed", "18,600 m²", 18, "Lit from within at dusk"],
  ["Terrace House", "Lake Como, IT", "Residential", "2021 - 2024", "Completed", "720 m²", 19, "Floors that slide toward the lake"],
  ["Timber Gable", "Oslo, NO", "Residential", "2022 - 2025", "Completed", "410 m²", 20, "A gable in larch and glass"],
  ["Split Level", "Melbourne, AU", "Residential", "2020 - 2023", "Completed", "380 m²", 21, "Two halves, one garden"],
  ["Stair Hall", "Antwerp, BE", "Interior", "2023 - 2024", "Completed", "1,100 m²", 22, "A stair as the living room"],
  ["Garden Wing", "Haarlem, NL", "Residential", "2019 - 2022", "Completed", "560 m²", 23, "Built around an old oak"],
  ["Blue Water House", "Algarve, PT", "Residential", "2022 - 2025", "Completed", "650 m²", 24, "Cool rooms on a hot coast"],
  ["Cantilever House", "Zurich, CH", "Residential", "2023 - 2026", "Under construction", "520 m²", 25, "Reaching out over the slope"],
  ["Gallery Loft", "Brussels, BE", "Interior", "2021 - 2022", "Completed", "300 m²", 26, "White walls for a collection"],
  ["Night Skyline", "Singapore, SG", "Masterplan", "2024 - 2032", "In design", "220 ha", 27, "A city block that breathes"],
  ["Street Grid", "Eindhoven, NL", "Masterplan", "2020 - 2030", "In progress", "48 ha", 28, "Streets for people first"],
];

export const PROJECTS = RAW.map(([name, place, type, years, status, size, n, title], i) => ({
  id: i,
  name, place, type, years, status, size, title,
  img: img(n),
  thumb: thumb(n),
  more: [img(((n + 6) % 28) + 1), img(((n + 13) % 28) + 1)],
  partner: ["Ines Varga", "Joost Amel", "Maren Holt", "Teo Brandão"][i % 4],
  team: [["Lia Sorensen", "Omar Haddad", "Pim de Wit"], ["Elena Ruiz", "Kasper Moe", "Nadia Okafor"], ["Ruth Lang", "Sami Koski", "Bo Jansen"]][i % 3],
  client: ["Private client", "City housing fund", "Harbour Development Co.", "Arts trust"][i % 4],
}));
export type Project = (typeof PROJECTS)[number];

export const INTRO_COPY = (p: Project) => [
  `${p.name} sits in ${p.place.split(",")[0]} where the brief asked for more than floor area: a building neighbours would be glad to walk past every day.`,
  `We started with light. Where it enters, how it moves through the day and where it is held back shaped the plan, the section and the material long before the facade was drawn.`,
];
export const SECTIONS = (p: Project) => [
  { h: "Generous at street level", body: `The ground floor stays open and public. A deep threshold, shaded seating and a line of planting soften the edge, so the ${p.type.toLowerCase()} programme above reads as part of the street instead of a wall along it.` },
  { h: "Material that ages well", body: "We chose a short palette that weathers rather than wears: brick and timber where hands touch, metal and glass where the building meets the sky. Every joint is designed to be seen." },
];
export const QUOTE = (p: Project) => ({ text: "We wanted the building to give something back to the street before it asks anything of it.", by: `${p.partner}, partner in charge (sample quote)` });

export const PAGES: Record<Exclude<NavId, "Projects">, { label: string; statement: string; cols: string[] }> = {
  Team: { label: "Team", statement: "Around a hundred architects, designers and makers in three studios, working in small teams from first sketch to handover.", cols: ["Partners lead every project personally and stay with it to the end.", "Sample team: the practice and its people are fictional."] },
  Stories: { label: "Stories", statement: "Notes from the studio on materials, cities and the slow work of making buildings people love.", cols: ["Why we draw every stair by hand first.", "What a hundred-year-old oak taught us about a floor plan."] },
  About: { label: "About", statement: "Lightwell designs buildings that bring daylight, shade and a sense of calm into busy places.", cols: ["Founded in 2009. Studios in Rotterdam, Oslo and Lisbon (sample details).", "Housing, workplaces, culture and interiors, in twelve countries."] },
  Contact: { label: "Contact", statement: "Tell us about the place and the people. We reply to every message within a week.", cols: ["hello@lightwell.example", "Wilhelminakade 0, Rotterdam (sample address)"] },
};

export const PROJECTS_STATEMENT = "Our projects are built for the long run: buildings that are calm, generous and quietly beautiful in everyday use.";

export const FOOTNOTE = "Design replica for study, after powerhouse-company.com (Awwwards Site of the Month, April 2020). Lightwell, its projects, people and quotes are fictional sample content; photos from Unsplash.";
