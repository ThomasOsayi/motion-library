export const U = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const SLIDES = [
  "1743649978995-c76212449e15", // sim rig
  "1776102669010-0f5ec90bf0a8", // dark garage car
  "1742741591689-87a9accc3450", // garage
  "1706675804518-1c83101c73a3", // night meet
];

export type Detail = {
  key: string; title: string; img: string; icon: string; lead: string;
  h: string; gallery: string[]; points: [string, string][];
};

export const DETAILS: Record<string, Detail> = {
  about: {
    key: "about", title: "What is Paddock 41?", img: "1742740186601-b51a007a212a", icon: "◆",
    lead: "Paddock 41 is a members' club for people who love cars: secure storage, on-demand car care, a simulator room and a lounge, all under one roof, run by enthusiasts for enthusiasts.",
    h: "A home for your car, and for you",
    gallery: ["1742740186543-aab26f205eb4", "1742740186704-b1c71909c9d4", "1699862464645-d9de40a30d13"],
    points: [["Climate-controlled storage", "Heated, monitored bays with battery tenders and 24 hour access."], ["Concierge", "We collect, deliver, fuel and book servicing so the car is ready when you are."], ["Community", "Drives, track days and quiet evenings with people who get it."]],
  },
  social: {
    key: "social", title: "Social Amenities", img: "1615887023516-9b6bcd559e87", icon: "☰",
    lead: "Whether you are watching a race, swapping stories or planning the next drive, the lounge is a place to slow down and share car culture with people like you.",
    h: "Spaces built to bring people together",
    gallery: ["1706675804518-1c83101c73a3", "1611266353853-d370b67187ed", "1578553981438-cebe08c94b4e"],
    points: [["The lounge", "Leather, low light and race weekends on the big screen."], ["The bar", "Coffee from seven, cocktails from five, zero-proof always."], ["Simulator room", "Three full-motion rigs with laser-scanned circuits."]],
  },
  vehicle: {
    key: "vehicle", title: "Vehicle Amenities", img: "1646865352264-20137b146454", icon: "⚙",
    lead: "Everything your car needs between drives, from a weekly wash to a full detail, handled in house by people who treat it like their own.",
    h: "Care that matches the car",
    gallery: ["1633219634388-8d78ce899083", "1742741591611-8f7dc536f992", "1646865114102-0c98df1e41c8"],
    points: [["Detail studio", "Hand wash, paint correction and ceramic coatings."], ["Lifts and tools", "Book a lift and bring your own project."], ["Tyre hotel", "Seasonal swaps and storage for a second set."]],
  },
  car: {
    key: "car", title: "Car of the Month", img: "1633219634388-8d78ce899083", icon: "★",
    lead: "Every month a member's car takes the centre bay, with a short evening where the owner tells its story. This month: a teal coupe with a manual box and a lot of miles left in it.",
    h: "A different car every month",
    gallery: ["1646865352264-20137b146454", "1646865114102-0c98df1e41c8", "1776102669010-0f5ec90bf0a8"],
    points: [["Nominate a car", "Any member can put a car forward."], ["Story night", "First Thursday of the month, in the lounge."], ["Photo session", "The winning car gets a studio shoot."]],
  },
  member: {
    key: "member", title: "Become a Member", img: "1742740186704-b1c71909c9d4", icon: "＋",
    lead: "Membership is limited so the club stays personal. Tell us about yourself and your car, and we will invite you for a tour.",
    h: "How membership works",
    gallery: ["1742740186601-b51a007a212a", "1699862455775-07bd88aa7d55", "1615887023516-9b6bcd559e87"],
    points: [["Tour", "Meet the team, see the bays and the lounge."], ["Choose a plan", "Social only, or social with storage."], ["Move in", "We collect your car and get it settled."]],
  },
  events: {
    key: "events", title: "Upcoming Events", img: "1588287960086-c4a332155b15", icon: "◷",
    lead: "Drives, track days, talks and watch parties. Members get first pick; some evenings are open to guests.",
    h: "On the calendar",
    gallery: ["1593280405106-e438ebe93f5b", "1629008149868-f25b10ba225d", "1571623945489-8fe3524fc905"],
    points: [["Winter tyre clinic", "Saturday mornings in December."], ["Season opener drive", "A mountain loop, first weekend of spring."], ["Endurance watch party", "Twenty four hours, the lounge never closes."]],
  },
  rent: {
    key: "rent", title: "Rent the Space", img: "1742740186543-aab26f205eb4", icon: "⌂",
    lead: "Launches, shoots, private dinners and company nights. The lounge, the gallery floor and the sim room can be booked together or apart.",
    h: "Make it your venue",
    gallery: ["1742740186704-b1c71909c9d4", "1611312752514-9439fdba223d", "1615887023516-9b6bcd559e87"],
    points: [["Up to 180 guests", "Standing, or 70 for a seated dinner."], ["In-house catering", "Our bar team and trusted local kitchens."], ["Cars on the floor", "Drive-in access for launches and shoots."]],
  },
};
