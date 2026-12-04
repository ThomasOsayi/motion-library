// All copy for the Alder Ridge School replica. The school, Hollis Falls, Cedar Bay and every name,
// number, date and story below are invented sample content.

export const img = (n: string) => `/alder/${n}.jpg`;

export const BRAND = {
  name: "Alder Ridge School",
  short: "Alder Ridge",
  est: "Est. 1971",
  town: "Hollis Falls",
  address: ["4120 Ridgeline Road", "Hollis Falls, OR 97000"],
  email: "hello@alderridge.example",
  phone: "(555) 014-2290",
};

export const TOPBAR = [
  { icon: "user", label: "Ridge Portal" },
  { icon: "cal", label: "Calendar" },
  { icon: "mask", label: "Arts" },
  { icon: "ball", label: "Athletics" },
  { icon: "pen", label: "Apply" },
  { icon: "help", label: "Inquire" },
  { icon: "heart", label: "Giving" },
  { icon: "sun", label: "Summer at the Ridge" },
];

export const NAV = [
  { title: "About Alder", links: ["Welcome to Alder", "Belonging at Alder", "Faculty and Staff", "School Leadership", "Annual Review", "Work With Us", "Mission and Values"] },
  { title: "Academics", links: ["How We Teach", "Middle School", "Upper School", "Departments", "Signature Programs"] },
  { title: "Community", links: ["Life at the Ridge", "Arts", "Athletics", "College Counseling", "Student Leadership", "Student Support", "Alumni", "Volunteer"] },
  { title: "Admissions", links: ["Start Your Journey", "Tuition and Aid", "Getting Here", "Inquire", "Visit", "Apply"] },
];

export const QUICK = { left: [["cal", "Calendar"], ["news", "News"], ["sun", "Summer at the Ridge"], ["heart", "Giving"]], right: [["user", "Ridge Portal"], ["group", "Alumni"]] } as const;

export const HERO = {
  eyebrow: "At Alder Ridge, we're all about",
  slides: [
    { h: "Raising curious minds and generous hearts.", img: "campus-walk" },
    { h: "Finding your own trail in a community that knows you by name.", img: "laptop-group" },
    { h: "Being more than a school: a place to wander, build, and belong.", img: "classroom-view" },
    { h: "Taking on big questions, and muddy boots, across 82 acres of forest.", img: "trail-packs" },
    { h: "Growing whole people through challenge, care, and a little wonder.", img: "team-huddle" },
  ],
};

export const ABOUT = {
  eyebrow: "About Alder Ridge",
  title: "We're a school where questions grow wild, friendships run deep, and character takes root.",
  photos: ["study-overhead", "library"],
  building: "ginkgo-hall",
  cols: [
    { h: "Our Purpose", p: "Alder Ridge raises thoughtful makers who learn by doing inside a demanding curriculum, building a lasting drive to improve the world beyond our classrooms and our trails." },
    { h: "Our Promise", p: "Students sit at the center of every decision. We are an academic community with strong arts, athletics and outdoor programs where wellbeing, real relationships and purpose lead the way, ", b: "because learning should feel like an expedition." },
  ],
  cta: "Meet Alder Ridge",
  map: { big: "Cedar Bay", r1: "Hollis Falls", r2: "Marrow Pt" },
};

export const STATS = {
  title: "A Fox's Eye View of Alder Ridge",
  items: [
    { n: 612, pre: "", suf: "", dec: 0, label: "Students in grades 5 to 12, each finding a path of their own", icon: "group", c: "#c4693b" },
    { n: 8, pre: "", suf: ":1", dec: 0, label: "Student to teacher ratio that keeps every class personal", icon: "pie", c: "#1a98b4" },
    { n: 2.1, pre: "$", suf: "M", dec: 1, label: "Need-based aid awarded so more families can say yes", icon: "hand", c: "#f4b41a" },
    { n: 82, pre: "", suf: "", dec: 0, label: "Acres of forest, meadow and creek used as a classroom", icon: "tree", c: "#6fa34a" },
  ],
};

export const CAMPUS = {
  eyebrow: "Our Campus",
  title: "A forest where the alders lean in and the outdoors becomes the classroom.",
  p: ["Walk onto campus and you notice it right away: this place ", "hums", ". Tall alders and firs make quiet corners and invite spur of the moment gatherings, with creekside trails tying every building together. Here, learning is not kept indoors. It spills onto the meadow, where students sketch under branches, argue ideas on the footbridge, and wonder their way through our woods."],
  btn: "Listen to the Ridge",
  main: "schoolhouse",
  pair: ["forest-path", "aerial-campus"],
};

export const MAP = {
  title: "Students find room to grow, explore, and discover at Alder Ridge.",
  p: "The world opens up past our property line. Whether hiking the Cascade foothills, volunteering across the globe, or partnering with neighbors right here in Hollis Falls, this is where students stretch their horizons and find their place. Alder Ridge is rooted in sincerity: asking questions that spark imagination, building friendships that last, and caring for each other and the planet.",
  tabs: ["Local", "Regional", "Global"],
  cards: [
    { h: "82 Acres of Possibility", p: "Ten minutes from downtown Hollis Falls, our wooded campus feels like a world of its own. Trails invite explorers, meadows host gatherings, and every corner offers a place to pause, think or dream. It is a calm, green home for learning that still keeps students close to the energy of the city." },
    { h: "A Region to Explore", p: "From the tide flats of Cedar Bay to the high meadows of the foothills, our week-long field programs take every grade outside the classroom. Students map streams, restore trails and test their ideas against the real world, then bring what they learn back to campus." },
    { h: "Connected to the World", p: "Partner schools on four continents, language exchanges and our spring Project Week mean students build friendships far from home. They return with new questions, new perspectives and a clearer sense of the part they want to play." },
  ],
};

export const UNIQUE = {
  eyebrow: "Only at Alder Ridge",
  title: "Where real, hands-on experiences shape the leaders of tomorrow.",
  items: [
    { h: "Opening doors for every family", s: "Tuition and Aid", p: "We believe the thinkers and builders of tomorrow come from every kind of background. Our aid program helps talented students join us, and this year we awarded $2.1M in need-based support. Affordability is one of our highest priorities.", img: "library" },
    { h: "Learning in the forest classroom", s: "Our Campus", p: "Picture an education framed by towering firs and open meadows. Our grounds are full of possibility, a place where students explore, connect and grow with nature as a working partner.", img: "meadow-hike" },
    { h: "Service with real impact", s: "Community Partnerships", p: "Students roll up their sleeves and make a difference, from neighborhood food programs to watershed projects. They do not just learn about the world, they help shape it.", img: "ridge-hike" },
    { h: "Ideas you can hold", s: "Project Week", p: "For one week each spring the schedule steps aside. Students paint murals, build boats, learn a craft from a local expert or code a game, and the passion they find stays long after.", img: "art-studio" },
    { h: "Growth under open skies", s: "Outdoor Expeditions", p: "Some lessons do not fit at a desk. On overnight trips students hike, cook over a stove, share stories and discover a quiet confidence that only comes from doing hard things outside.", img: "trail-packs" },
    { h: "Life at the Ridge", s: "Clubs and Activities", p: "With more than 45 student-led clubs, everyone finds their people, whether they build robots, publish a zine or test water samples. No club for your passion yet? Start one.", img: "microscopes" },
  ],
};

export const VALUES = {
  eyebrow: "What makes us, us:",
  title: "Alder Ridge is where learning takes root; in every honest question and kind gesture, students are invited to grow into whole people.",
  items: [
    { h: "Kindness", p: "We cheer each other on with empathy and patience, and we know our different stories make the whole community stronger.", img: "laptop-group" },
    { h: "Curiosity", p: "Wonder drives us. We ask deep questions, chase surprising answers and treat mistakes as part of the trail.", img: "study-overhead" },
    { h: "Integrity", p: "We choose the honest path, even when no one is watching, and we own both our wins and our missteps.", img: "atrium" },
    { h: "Belonging", p: "We make room for every voice, build spaces where everyone fits, and work toward fairness for all.", img: "lecture-laptop" },
    { h: "Respect", p: "We listen with more than our ears, value each person and care for the places and people around us.", img: "classroom-view" },
  ],
};

export const QUOTES = [
  { q: "From the first week it felt like there was a spot for me, because everyone here is into something different and nobody thinks that is weird.", who: "Maya, Class of 2029", init: "M" },
  { q: "I used to be nervous about speaking up in class. My advisor noticed, and instead of pushing she kept handing me small chances to lead: reading the morning notes, running a lab group, introducing a guest speaker. By spring I had joined debate, and this year I run the club and actually look forward to the hard rounds.", who: "Theo, Class of 2027", init: "T" },
];

export const PATHS = {
  title: "Find your trail through a forest of possibilities.",
  items: [
    { h: "Learn", p: "Students dive into lessons that spark wonder, where questions lead to discoveries and the classroom walls open to the woods.", img: "classroom-view", c: "#783628" },
    { h: "Experience", p: "Classmates join a lively community where arts, athletics and service turn interests into lifelong passions.", img: "concert-hall", c: "#0b6f85" },
    { h: "Apply", p: "Begin an adventure that feels less like an application and more like the start of a great conversation.", img: "campus-walk", c: "#005829" },
  ],
};

export const EVENTS = {
  title: "Here's what's on the planner at Alder Ridge:",
  items: [
    { m: "Jan", d: "14", h: "Winter Open House", t: "9:00 am, Fern Hall" },
    { m: "Jan", d: "22", h: "Upper School Strings Concert", t: "6:30 pm, Commons" },
    { m: "Feb", d: "03", h: "Admissions Deadline", t: "All day, online" },
  ],
};

export const STRIP = ["forest-path", "ginkgo-hall", "team-huddle", "atrium", "ridge-hike", "valley-view"];

export const NEWS = [
  { h: "Winter Reading List: Faculty Picks for 2026", d: "Nov 24, 2026", img: "library" },
  { h: "Book Swap Brings the Commons to Life", d: "Nov 20, 2026", img: "study-overhead" },
  { h: "Harvest Night Celebrates Culture and Community", d: "Oct 16, 2026", img: "art-studio" },
  { h: "Varsity Soccer Closes a Record Season", d: "Oct 02, 2026", img: "team-huddle" },
  { h: "Strings Ensemble Plays the City Hall", d: "Sep 18, 2026", img: "concert-hall" },
  { h: "Seventh Grade Maps the Hollis Creek Watershed", d: "Sep 04, 2026", img: "meadow-hike" },
];

export const CTA = {
  title: "Start here and watch your child thrive.",
  img: "aerial-wing",
  links: [["help", "Inquire"], ["pin", "Visit"], ["pen", "Apply"]] as const,
};

export const FOOT = {
  note: "Design replica of overlake.org for study. Alder Ridge School is fictional; all names, prices and copy are sample content.",
  legal: "Alder Ridge School welcomes students of every race, color, religion, national or ethnic origin, gender identity, sexual orientation and ability, and does not discriminate in admissions, aid, athletics or any school program.",
};
