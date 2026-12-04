export const U = (id: string, w = 1200, bw = false) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72${bw ? "&sat=-100" : ""}`;

export const HERO = ["1761927055615-f59ae714385b", "1545151414-8a948e1ea54f", "1757793976805-dfc0c3b64ac5"];

export const STATS = [["14", "courts"], ["4", "surfaces: clay, hard, grass, padel"], ["6 to 23", "open weekdays, 7 to 22 on weekends"], ["Bayside", "a sample neighbourhood, 60 parking spaces"]];

// scattered photo cloud around the coaches title: [x%, y%, depth, w, img, bw]
export const CLOUD: [number, number, number, number, string, boolean][] = [
  [14, 12, 0.6, 110, "1704223523169-52feeed90365", true], [78, 10, 0.9, 120, "1589860518300-9eac95f784d9", true], [28, 40, 0.4, 90, "1761927055615-f59ae714385b", false],
  [70, 46, 0.7, 100, "1738523686520-5965d77ab471", true], [8, 70, 1, 150, "1758875568932-0eefd3e60090", true], [88, 62, 0.5, 140, "1757793976805-dfc0c3b64ac5", false],
  [40, 80, 0.8, 130, "1750858285407-069e874245d4", false], [60, 22, 0.3, 80, "1646649853703-7645147474ba", false], [52, 68, 0.55, 95, "1738523686879-cc1fc43b4afd", true],
  [22, 22, 0.25, 70, "1574379989050-bfd9e1a8a543", false], [84, 30, 0.35, 90, "1770230901556-4e1c0bacfb09", false], [34, 62, 0.45, 70, "1619361814016-4acc36025fa9", true],
];

export const PROGRAMS = [
  { a: "Indoor", b: "courts", img: "1767128890583-b3f8dc30bdbc" },
  { a: "Outdoor", b: "clay", img: "1758314810669-346173121689" },
  { a: "Padel", b: "glass", img: "1770230901556-4e1c0bacfb09" },
  { a: "Private", b: "coaching", img: "1646651105426-e8c8ee9badde" },
  { a: "Adult", b: "groups", img: "1711290453815-43c5651e8ac8" },
  { a: "Junior", b: "academy", img: "1646649852046-b758d2d573f3" },
];

export const PLANS = [
  { t: "Pay as you play", m: 0, note: "No card on file", d: "Book a free court whenever you feel like playing.", inc: ["Court hours at drop-in rates", "Book up to 3 days ahead", "Balls at the desk", "Open draws as a guest"], cta: "Book a court" },
  { t: "Weekday", m: 99, note: "Billed monthly", d: "For early mornings and lunch breaks before 4 PM.", inc: ["6 court hours a month, before 4 PM", "Book up to 7 days ahead", "10% off coaching", "One guest pass a month"], cta: "Choose weekday" },
  { t: "Club", m: 189, note: "Billed monthly", d: "Play three times a week, at any hour.", inc: ["12 court hours a month, peak included", "20% off coaching and extra hours", "Book up to 14 days ahead", "Member nights and early entry to draws"], cta: "Become a member", hot: true },
  { t: "Family", m: 349, note: "Billed monthly", d: "Two adults and up to two juniors on one plan.", inc: ["20 shared court hours a month", "25% off the junior academy", "Book up to 14 days ahead", "Monthly racket restring"], cta: "Talk to the desk" },
];

export const COURTS = [["Red clay", "Outdoor", "$48", "Peak $64 · Weekend $60"], ["Hard court", "Indoor", "$56", "Peak $72 · Weekend $68"], ["Padel", "Glass", "$40", "Peak $56 · Weekend $52"], ["Grass", "Outdoor", "$62", "Peak $80 · Weekend $76"]];

export const FAQ = [
  ["Can I book without a membership?", "Yes. Pay as you play members book any free court at drop-in rates."],
  ["How does annual billing work?", "Pay for twelve months up front and save fifteen percent on the monthly price."],
  ["Do unused court hours roll over?", "Up to four hours carry into the next month, then they reset."],
  ["Can I pause or cancel?", "Any month, from your account, with no fee."],
];

export const TEXTS = [
  { m: "Met my doubles partner at the Friday mixer. We play twice a week now.", by: "Sample member", when: "Member since spring", tone: "dark" },
  { m: "Rain at 5, moved indoors by 5:10. Didn't even have to call the desk.", by: "Sample member", when: "Wed, 5:14 PM", tone: "dark", right: true },
  { m: "My son just beat me on clay. Thanks, I guess.", by: "Sample parent", when: "Sat, 11:05 AM", tone: "dark" },
  { m: "Padel at 7, the terrace after. Friday sorted.", by: "Sample member", when: "Fri, 9:58 PM", tone: "clay", right: true },
  { m: "Shade on the terrace after a hot hour. Exactly what I needed.", by: "Sample member", when: "Sun, 3:40 PM", tone: "sand" },
];

export const WALL = ["1574379989050-bfd9e1a8a543", "1545151414-8a948e1ea54f", "1646649853517-e2f75cde1908", "1750858287221-e6c72357ce12", "1658723826297-fe4d1b1e6600", "1661881545067-b15c94c6b7cd", "1727837350740-a98cd7a7b70e", "1657704358775-ed705c7388d2", "1634840542403-1a9b1067aaa0", "1567220702454-8e66a99ea5c4", "1646649852033-7e0f3d679f8b", "1587683437362-da7775ffc532"];
export const CTA = "1761927055615-f59ae714385b";
