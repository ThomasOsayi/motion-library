// Haunted Marrow Flats: a fictional ghost and lights-in-the-sky walking tour in an invented desert
// silver town. Every name, place, date, rating and figure here is a sample written for the replica.

export const NAV = [
  { href: "#mf-about", label: "The walk", note: "Seventy five minutes on foot" },
  { href: "#mf-stories", label: "The strange stuff", note: "Ghosts, dark history & lights" },
  { href: "#mf-taproom", label: "Hollow Pint", note: "Where the night begins" },
  { href: "#mf-plan", label: "Plan your night", note: "Arrival, parking & FAQ" },
];

export const MARQUEE = ["Quiet porches. Restless guests.", "Watch the ridge line.", "Some neighbors never move out."];

export const FACTS = [
  { figure: "75", unit: "", label: "Minutes in the dark" },
  { figure: "¾", unit: "mi", label: "Under a mile on foot" },
  { figure: "ALL", unit: "", label: "Ages welcome" },
];

export const STORIES = [
  {
    id: "ghost",
    eyebrow: "Case file 01 / The ones who stayed",
    lines: ["NOT EVERY", "NEIGHBOR"],
    em: "IS BREATHING.",
    body: "A lantern dog. A parlor piano that plays after closing. Boarders who never settled their bill. Hear why the old end of town keeps its porch lights on late.",
    tag: "Ghost stories & local folklore",
    img: "/marrow/story-ghost.jpg",
    alt: "A crowd walking away down a path under strings of warm lights at night",
    tab: "Ghosts",
  },
  {
    id: "history",
    eyebrow: "Case file 02 / Under the boardwalk",
    lines: ["THE PAST", "KEEPS"],
    em: "SURFACING.",
    body: "Walk the darker side of an old silver camp: the cave-in of 1891, the town's first outlaw, and the claim jumpers who never quite left the hills.",
    tag: "History with a dark side",
    img: "/marrow/story-history.jpg",
    alt: "An old high street at dusk with one shop window still lit",
    tab: "Dark history",
  },
  {
    id: "sky",
    eyebrow: "Case file 03 / Look up",
    lines: ["SOMETHING", "IS OVER"],
    em: "THE RIDGE.",
    body: "Lights that hang above the mesa, a rancher's notebook of sightings, and the summer night half the town saw the same thing. The desert keeps a good secret.",
    tag: "Lights & unexplained encounters",
    img: "/marrow/story-sky.jpg",
    alt: "A pale beam of light and orange haze over a town at night",
    tab: "Lights",
  },
];

export const TOPICS = [
  { id: "mine", title: "THE SILVER MINE", body: "The men who went down the Juniper shaft, and the knocking that still answers back.", img: "/marrow/topic-mine.jpg", pos: "50% 55%" },
  { id: "dog", title: "LANTERN DOG", body: "The black dog that walks the boardwalk with a light no one can find.", img: "/marrow/topic-dog.jpg", pos: "60% 45%" },
  { id: "outlaw", title: "FIRST OUTLAW", body: "How a schoolteacher became the first name in the county jail book.", img: "/marrow/topic-outlaw.jpg", pos: "50% 50%" },
  { id: "lights", title: "MESA LIGHTS", body: "Hovering lights over the ridge and the rancher who logged every one.", img: "/marrow/topic-lights.jpg", pos: "50% 40%" },
  { id: "shaft", title: "SEALED SHAFT", body: "Claim jumpers, a payroll that vanished, and the tunnel the town bricked up.", img: "/marrow/topic-shaft.jpg", pos: "50% 60%" },
  { id: "guests", title: "LATE GUESTS", body: "A silent film actress, a travelling magician and the room they both asked for.", img: "/marrow/topic-guests.jpg", pos: "50% 50%" },
  { id: "meter", title: "GHOST METER", body: "How to turn your own body into a human \u201cGhost\u00a0Meter\u201d", img: "/marrow/topic-meter.jpg", pos: "50% 50%" },
  { id: "cards", title: "CARD SENSE", body: "A hunch about the house that every card player should\u00a0hear", img: "/marrow/topic-cards.jpg", pos: "45% 50%" },
];

export const FAQ: { q: string; a: string[] }[] = [
  { q: "What is the walk like?", a: ["About seventy five minutes and under a mile on flat public sidewalks. An easy pace with long stops for stories."] },
  { q: "Can the whole family come?", a: ["Yes. All ages are welcome on the walk and at Hollow Pint. You do not need to order a drink to join."] },
  { q: "How scary is it?", a: ["Expect eerie stories and a moody setting, with no jump scares. The walk covers ghosts, legends and some darker chapters of the town, so parents can judge what suits their kids."] },
  { q: "Can I bring my dog?", a: ["Of course. Friendly, leashed dogs are welcome on the patio and the walk. Every ghost hunt needs a nose."] },
  { q: "Can I carry a drink on the walk?", a: ["Drinks stay at the taproom. Finish up on the patio and we will save you a seat for afterwards."] },
  { q: "Are wheelchairs and strollers welcome?", a: ["Yes. The route keeps to level sidewalks with curb cuts at every crossing and plenty of rest stops."] },
  { q: "When should I arrive?", a: ["Please arrive fifteen minutes before your start time and check in at the Hollow Pint bar. Street parking on Juniper Avenue is free after six.", "Late arrivals cannot be refunded."] },
  { q: "Can I take photos?", a: ["Photos are welcome. Please keep audio and video recording for your own walk home."] },
  { q: "How do I get tickets?", a: ["Choose Get tickets to see the sample nights. In this design replica nothing is sold or booked."] },
];

export const LOCAL = [
  { index: "01 / Fuel up", title: "MESQUITE & SMOKE BBQ", body: "Brisket and burnt ends before the stories." },
  { index: "02 / Stay out late", title: "THE ASSAY ROOM", body: "Cocktails in the cellar of the old assay office." },
  { index: "03 / More oddities", title: "CURIOSITY CABINET MUSEUM", body: "Relics, taxidermy and questionable artifacts." },
];

export const NIGHTS = [
  { day: "Fri", date: "Jan 08", time: "7:30 pm", left: "9 spots" },
  { day: "Sat", date: "Jan 09", time: "7:30 pm", left: "4 spots" },
  { day: "Sat", date: "Jan 09", time: "9:15 pm", left: "12 spots" },
  { day: "Fri", date: "Jan 15", time: "7:30 pm", left: "15 spots" },
  { day: "Sat", date: "Jan 16", time: "7:30 pm", left: "Sold out" },
];

export const MEDIA = ["NIGHT FILES", "DESERT ONE", "LORE TV", "HIGH PLAINS", "THE ODD HOUR"];
