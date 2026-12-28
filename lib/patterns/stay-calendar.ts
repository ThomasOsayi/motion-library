/* Pattern: stay-calendar (see PATTERNS.md). No dependencies; pure date logic for a React (or any) month grid.
   A holiday-rental availability calendar with a fixed changeover day (Friday by default). It builds Monday-first
   month grids and gives every day its state: past, booked, changeover (clickable), arrival-blocked (a stay starts
   that day, so you can leave but not arrive: right half shaded), departure-blocked (a stay ends that day, so you
   can arrive but not leave: left half shaded), and, for a picked range, start / in-range / end. A range is valid
   only from changeover day to changeover day with no booked night inside it.

   const cal = stayCalendar({ booked: [["2027-01-22","2027-02-05"]], today: "2026-12-28", changeover: 5 });
   cal.month(2027, 0)  // [{ iso, day, weekday, empty, state: Set<"past"|"booked"|"change"|...> }]
   cal.canPick(start, iso); cal.nights(start, end) */

export type DayState = "past" | "booked" | "change" | "arrival-blocked" | "departure-blocked" | "start" | "end" | "range" | "pickable";
export type Day = { iso: string; day: number; weekday: number; empty: boolean; states: Set<DayState> };

const pad = (n: number) => String(n).padStart(2, "0");
export const isoOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dateOf = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };

export function stayCalendar(o: { booked: [string, string][]; today: string; changeover?: number }) {
  const change = o.changeover ?? 5; // 0 Sunday .. 6 Saturday
  const nightBooked = (iso: string) => o.booked.some(([a, b]) => iso >= a && iso < b); // the night after iso
  const startsHere = (iso: string) => o.booked.some(([a]) => a === iso);
  const endsHere = (iso: string) => o.booked.some(([, b]) => b === iso);
  const isChange = (iso: string) => dateOf(iso).getDay() === change;
  const nights = (a: string, b: string) => Math.round((dateOf(b).getTime() - dateOf(a).getTime()) / 864e5);
  const canArrive = (iso: string) => iso > o.today && isChange(iso) && !nightBooked(iso);
  const canPick = (start: string, iso: string) => {
    if (iso <= start || !isChange(iso)) return false;
    for (let d = dateOf(start); isoOf(d) < iso; d.setDate(d.getDate() + 1)) if (nightBooked(isoOf(d))) return false;
    return true;
  };
  const month = (y: number, m: number, sel?: { start?: string | null; end?: string | null; hover?: string | null }) => {
    const first = new Date(y, m, 1);
    const lead = (first.getDay() + 6) % 7;
    const days: Day[] = Array.from({ length: lead }, (_, i) => ({ iso: `e${i}`, day: 0, weekday: i, empty: true, states: new Set() }));
    const count = new Date(y, m + 1, 0).getDate();
    for (let i = 1; i <= count; i++) {
      const d = new Date(y, m, i), iso = isoOf(d), s = new Set<DayState>();
      const past = iso <= o.today;
      if (past) s.add("past");
      const inside = nightBooked(iso) && !startsHere(iso);
      if (inside || (past && !isChange(iso))) s.add("booked");
      if (isChange(iso)) {
        s.add("change");
        if (startsHere(iso) && !endsHere(iso)) s.add("arrival-blocked");
        if (endsHere(iso) && !startsHere(iso)) s.add("departure-blocked");
        if (startsHere(iso) && endsHere(iso)) s.add("booked");
      } else if (nightBooked(iso)) s.add("booked");
      const start = sel?.start, end = sel?.end ?? (start && sel?.hover && canPick(start, sel.hover) ? sel.hover : null);
      if (start && iso === start) s.add("start");
      if (end && iso === end) s.add("end");
      if (start && end && iso > start && iso < end) s.add("range");
      if (!past && (start && !sel?.end ? canPick(start, iso) : canArrive(iso))) s.add("pickable");
      days.push({ iso, day: i, weekday: (d.getDay() + 6) % 7, empty: false, states: s });
    }
    return days;
  };
  return { month, canPick, canArrive, nights };
}
