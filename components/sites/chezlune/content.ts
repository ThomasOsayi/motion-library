export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const ARCHES = ["1579027989536-b7b1f875659b", "1752852102799-b5e3a3be149f", "1753797981887-822b6e86d02d"];
export const TASTE: Record<string, string[]> = {
  food: ["1720701247887-cab418baa6d6", "1758157835975-1cb4947750df", "1732185664072-845537e75558", "1762631934970-e7752ece77f9", "1600891964092-4316c288032e", "1570263495075-b8258671743f", "1657994670728-a7053698fb82"],
  restaurant: ["1752852102799-b5e3a3be149f", "1654921834734-c7002b177e35", "1729711079394-9177676ef713", "1642946928960-82c8d5899f2c", "1579027989536-b7b1f875659b"],
  drinks: ["1714692571386-0f26dec1bab5", "1753797981887-822b6e86d02d", "1741202624122-0aa510ff554c", "1654921834734-c7002b177e35"],
  "private dining": ["1661954864180-e61dea14208a", "1752852102799-b5e3a3be149f", "1714692571386-0f26dec1bab5"],
  events: ["1649769907398-81cd07ab3298", "1693230408603-4c623cf84ada", "1662646133359-7cf4d2ab932e"],
};
export const COOK = "1763685805275-1845419c01a1";
export const PRIVATE = "1661954864180-e61dea14208a";
export const EVENTS = [
  { d: "24", m: "Sep", t: "Little Martini Nights", p: "Small martinis, a jazz trio and a long midweek evening at the bar. Sample event.", img: "1649769907398-81cd07ab3298" },
  { d: "31", m: "Oct", t: "Halloween at Chez Lune", p: "A little spooky, a little seductive: cocktails, music and a few surprises. Sample event.", img: "1693230408603-4c623cf84ada" },
  { d: "19", m: "Nov", t: "New Vintage Night", p: "The first bottles of the new vintage and a good excuse to gather round the table. Sample event.", img: "1642946928960-82c8d5899f2c" },
];
// Fictional publication names, so nothing suggests a real endorsement.
export const PRESS = ["The Evening Plate", "TABLE TALK", "Gazette", "the Larder", "Supper Club", "MENU"];
