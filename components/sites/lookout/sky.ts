// Bright stars (RA in hours, Dec in degrees, visual magnitude), approximate J2000 values.
export const STARS: Record<string, [number, number, number]> = {
  Sirius: [6.752, -16.72, -1.46], Canopus: [6.4, -52.7, -0.74], Arcturus: [14.261, 19.18, -0.05], Vega: [18.616, 38.78, 0.03],
  Capella: [5.278, 45.99, 0.08], Rigel: [5.242, -8.2, 0.13], Procyon: [7.655, 5.22, 0.34], Betelgeuse: [5.919, 7.41, 0.5],
  Achernar: [1.629, -57.24, 0.46], Altair: [19.846, 8.87, 0.77], Aldebaran: [4.599, 16.51, 0.86], Antares: [16.49, -26.43, 0.96],
  Spica: [13.42, -11.16, 0.97], Pollux: [7.755, 28.03, 1.14], Fomalhaut: [22.961, -29.62, 1.16], Deneb: [20.69, 45.28, 1.25],
  Regulus: [10.139, 11.97, 1.35], Castor: [7.577, 31.89, 1.58], Bellatrix: [5.419, 6.35, 1.64], Elnath: [5.438, 28.61, 1.65],
  Alnilam: [5.603, -1.2, 1.69], Alnitak: [5.679, -1.94, 1.77], Mintaka: [5.533, -0.3, 2.23], Saiph: [5.796, -9.67, 2.09],
  Dubhe: [11.062, 61.75, 1.79], Merak: [11.031, 56.38, 2.37], Phecda: [11.897, 53.69, 2.44], Megrez: [12.257, 57.03, 3.31],
  Alioth: [12.9, 55.96, 1.77], Mizar: [13.399, 54.93, 2.23], Alkaid: [13.792, 49.31, 1.86], Polaris: [2.53, 89.26, 1.98],
  Kochab: [14.845, 74.16, 2.08], Caph: [0.153, 59.15, 2.28], Schedar: [0.675, 56.54, 2.24], Navi: [0.945, 60.72, 2.15],
  Ruchbah: [1.43, 60.24, 2.68], Segin: [1.907, 63.67, 3.37], Sadr: [20.37, 40.26, 2.23], Albireo: [19.512, 27.96, 3.05],
  Gienah: [20.77, 33.97, 2.48], Fawaris: [19.75, 45.13, 2.87], Tarazed: [19.771, 10.61, 2.72], Alshain: [19.922, 6.41, 3.71],
  Adhara: [6.977, -28.97, 1.5], Wezen: [7.14, -26.39, 1.83], Mirzam: [6.378, -17.96, 1.98], Alhena: [6.629, 16.4, 1.93],
  Denebola: [11.818, 14.57, 2.13], Algieba: [10.333, 19.84, 2.08], Zosma: [11.235, 20.52, 2.56], Izar: [14.75, 27.07, 2.37],
  Muphrid: [13.911, 18.4, 2.68], Shaula: [17.56, -37.1, 1.62], Dschubba: [16.006, -22.62, 2.29], Markab: [23.079, 15.21, 2.49],
  Scheat: [23.063, 28.08, 2.42], Algenib: [0.221, 15.18, 2.83], Alpheratz: [0.14, 29.09, 2.06],
};

export const LINES: [string, string][] = [
  ["Betelgeuse", "Bellatrix"], ["Bellatrix", "Mintaka"], ["Mintaka", "Alnilam"], ["Alnilam", "Alnitak"], ["Alnitak", "Saiph"], ["Saiph", "Rigel"], ["Rigel", "Mintaka"], ["Betelgeuse", "Alnitak"],
  ["Dubhe", "Merak"], ["Merak", "Phecda"], ["Phecda", "Megrez"], ["Megrez", "Dubhe"], ["Megrez", "Alioth"], ["Alioth", "Mizar"], ["Mizar", "Alkaid"],
  ["Polaris", "Kochab"], ["Caph", "Schedar"], ["Schedar", "Navi"], ["Navi", "Ruchbah"], ["Ruchbah", "Segin"],
  ["Deneb", "Sadr"], ["Sadr", "Albireo"], ["Gienah", "Sadr"], ["Sadr", "Fawaris"], ["Vega", "Deneb"], ["Deneb", "Altair"], ["Altair", "Vega"],
  ["Tarazed", "Altair"], ["Altair", "Alshain"], ["Sirius", "Mirzam"], ["Sirius", "Adhara"], ["Adhara", "Wezen"], ["Wezen", "Sirius"],
  ["Castor", "Pollux"], ["Pollux", "Alhena"], ["Aldebaran", "Elnath"], ["Regulus", "Algieba"], ["Algieba", "Zosma"], ["Zosma", "Denebola"], ["Denebola", "Regulus"],
  ["Arcturus", "Izar"], ["Arcturus", "Muphrid"], ["Arcturus", "Spica"], ["Antares", "Dschubba"], ["Antares", "Shaula"],
  ["Markab", "Scheat"], ["Scheat", "Alpheratz"], ["Alpheratz", "Algenib"], ["Algenib", "Markab"], ["Procyon", "Betelgeuse"], ["Betelgeuse", "Sirius"], ["Sirius", "Procyon"],
];

const D = Math.PI / 180;
export const julian = (t: number) => t / 86400000 + 2440587.5;

// local sidereal time in degrees for longitude lon (east positive)
export const lst = (jd: number, lon: number) => {
  const d = jd - 2451545;
  return ((280.46061837 + 360.98564736629 * d + lon) % 360 + 360) % 360;
};

export function altAz(raH: number, dec: number, lstDeg: number, lat: number) {
  const ha = (lstDeg - raH * 15) * D, dd = dec * D, la = lat * D;
  const sinAlt = Math.sin(dd) * Math.sin(la) + Math.cos(dd) * Math.cos(la) * Math.cos(ha);
  const alt = Math.asin(sinAlt);
  const az = Math.atan2(-Math.sin(ha) * Math.cos(dd), Math.cos(la) * Math.sin(dd) - Math.sin(la) * Math.cos(dd) * Math.cos(ha));
  return { alt, az };
}

// low-precision sun position (good to about a degree)
export function sunRaDec(jd: number) {
  const n = jd - 2451545;
  const L = 280.46 + 0.9856474 * n, g = (357.528 + 0.9856003 * n) * D;
  const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D, eps = (23.439 - 0.0000004 * n) * D;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
  return { raH: ((ra / D + 360) % 360) / 15, dec: Math.asin(Math.sin(eps) * Math.sin(lam)) / D };
}

// faint background stars, seeded so the sky looks the same on every visit
export function field(n: number) {
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, () => [r() * 24, Math.asin(r() * 2 - 1) / D, 3.5 + r() * 2.5] as [number, number, number]);
}
