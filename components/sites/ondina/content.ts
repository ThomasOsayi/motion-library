export const U = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const NAV_L = ["Rooms", "Dining", "Experiences", "Journal"];
export const NAV_R = ["Celebrations", "Reserve"];

export const SEASONS = {
  summer: { name: "Summer", months: "April to October", hero: "1669501025891-cbe5ead0e3f0" },
  winter: { name: "Winter", months: "November to March", hero: "1764340267454-5a84f1c8ad90" },
};

export const ABOUT = { l: "1731752301975-708299cae151", r: "1561501900-3701fa6a0864" };

export const ROOMS = [
  { t: "Suite", beds: 2, bath: 1, img: "1758448755969-8791367cf5c5", inc: ["Sea view", "Air conditioning", "King bed", "Dressing room", "Wi-Fi", "Espresso bar"] },
  { t: "Deluxe", beds: 1, bath: 1, img: "1761039265583-9489b4246454", inc: ["Garden view", "Balcony", "Queen bed", "Rain shower", "Wi-Fi"] },
  { t: "Garden villa", beds: 3, bath: 2, img: "1592229506151-845940174bb0", inc: ["Private garden", "Plunge pool", "Two king beds", "Kitchenette", "Butler on call"] },
  { t: "Imperial suite", beds: 2, bath: 2, img: "1776763018972-588e27bf6511", inc: ["Panoramic terrace", "Soaking tub", "King bed", "Lounge", "Champagne on arrival", "Wi-Fi"] },
];

export const EXPERIENCES = [
  { t: "Infinity pool", d: "A long blue line that meets the horizon. Loungers, quiet service and the slow rhythm of summer afternoons.", img: "1781511832650-4001a029803a" },
  { t: "Private cove", d: "A sandy bay kept for guests only, with cabanas, beach butlers and nothing louder than the water.", img: "1780312925734-f26eface2691" },
  { t: "Sunset sailing", d: "Golden hour along the coast on a private boat, with chilled wine and a swim stop in a hidden bay.", img: "1781511834788-83ca725282a3" },
  { t: "Fire terrace", d: "A round of low seats around the fire pit above the sea, blankets on the arms and stars overhead.", img: "1782714027564-c3ff30b885bd" },
  { t: "Cocktail bar", d: "Amber light, a marble counter and a short list of house cocktails mixed for the evening.", img: "1771395834098-ded1cc2b297c" },
  { t: "Poolside lunch", d: "Long tables in the shade, grilled fish, cold salads and a jug of something with mint.", img: "1772127822607-2343696cf82e" },
  { t: "Bay view", d: "A slow walk to the headland at first light, when the whole bay is pale gold and silent.", img: "1783936987332-61088a7d5678" },
  { t: "Garden courtyard", d: "A fountain, an old palm and a stone bench for reading through the hottest hour.", img: "1680533352867-73e11bc840d3" },
];

export const DINING = [
  { k: "The kitchen", t: "Ondina Table", d: "Coastal produce, wood fire and a short menu that changes with the morning catch. Dinner on the terrace from seven.", big: "1663530761401-15eefb544889", small: "1775498053538-ec293e32b963" },
  { k: "Cocktails and late hours", t: "Ondina Bar", d: "A low-lit room of marble and brass for a slow aperitivo, rare bottles and soft jazz until the last guest leaves.", big: "1750943079462-87bad58cf43e", small: "1771395834098-ded1cc2b297c" },
  { k: "Afternoons", t: "The Garden Tea", d: "Tiered plates, garden views and a careful list of teas, served daily on the shaded terrace with house pastries.", big: "1775513153018-0c7ac7899751", small: "1686836649028-5e987016e6bc" },
];

export const CELEBRATION = "1787304680825-ad546e725ab8";
export const FLOATS = ["1561501900-3701fa6a0864", "1783599677135-2acf30571ebe", "1596178065887-1198b6148b2b", "1781511816247-006884d259e1"];
export const STRIP = ["Founded MMXXVI", "Coastal luxury", "Mediterranean spirit", "Private concierge", "La dolce vita", "Sample coast, invented villa"];
