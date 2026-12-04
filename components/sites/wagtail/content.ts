export const U = (id: string, w = 1000, extra = "") => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74${extra}`;

/* hero backdrop: crossfading stills in place of a hero video, each with two pre-blurred copies */
export const HERO = ["1544568100-847a948585b9", "1548199973-03cce0bbc87b", "1477884213360-7e9d7dcc1e48"];

export const SERVICES = [
  {
    name: "Checkups & Vaccines", alt: false, cta: "Read more",
    desc: "A good visit starts long before anything is wrong. Yearly exams, a vaccine plan that fits your pet's age and lifestyle, parasite protection and honest advice on food and weight, so small things stay small.",
  },
  {
    name: "Wellness Memberships", alt: true, cta: "See the plans",
    desc: "One monthly amount covers the routine care most pets need in a year: two exams, core vaccines, deworming, a yearly blood panel and nail trims between visits. Spread the cost and stop guessing.",
  },
  {
    name: "Soft Tissue Surgery", alt: false, cta: "Read more",
    desc: "From spays and neuters to lump removals, our surgical room is run by the same people who know your pet from checkups. Warm recovery beds, careful pain plans and a call home the moment they wake up.",
  },
  {
    name: "Teeth & Gums", alt: false, cta: "Read more",
    desc: "Most pets hide mouth pain well. We look, chart and clean under anaesthesia with full monitoring, take dental X-rays where needed and show you exactly what we found, with photos, before anyone goes home.",
  },
];

export const VALUES = [
  { name: "Gentle hands", art: "shield", desc: "Fear-free handling is how every visit runs here. Quiet rooms, treats on the table, no rushing and no scruffing. If your pet needs a break, we take one, and you can stay in the room the whole time." },
  { name: "Fair prices", art: "tag", desc: "Good medicine should not depend on luck. We give a written estimate before treatment, explain the options from essential to ideal, and never add a line to the bill you did not hear about first." },
  { name: "Real warmth", art: "heart", desc: "We remember names, quirks and favourite biscuits. Our team runs a monthly low-cost vaccine morning for neighbours and fosters, and we write back to every message, even the small worried ones." },
];
export const CAT_IMG = "1573865526739-10659fec78a5";

/* sample team: stock portraits, names are invented */
export const TEAM = [
  { name: "Dr. Maren Holt (sample)", img: "1559839734-2b71ea197ec2" },
  { name: "Theo Banks (sample)", img: "1622253692010-333f2da6031d" },
  { name: "Dr. Ana Ruiz (sample)", img: "1594824476967-48c8b964273f" },
  { name: "Priya Sen (sample)", img: "1628009368231-7bb7cfcb0def" },
];

export const PARALLAX = "1450778869180-41d0601e046e";

export const NAV_MAIN = ["Home", "About Us", "Journal", "Team", "Contact"];
export const NAV_SERVICES = ["Teeth & Gums", "Soft Tissue Surgery", "Checkups & Vaccines", "Daycare Drop-Off"];

/* sample hours */
export const HOURS = [
  { t: "8:00 AM–6:00 PM", d: [["Mon"]] },
  { t: "8:00 AM–7:00 PM", d: [["Tue"]] },
  { t: "8:00 AM–5:00 PM", d: [["Wed"], ["Thu"]] },
  { t: "8:00 AM–6:00 PM", d: [["Fri"]] },
  { t: "9:00 AM–2:00 PM", d: [["Sat", " (sample)"]] },
];
