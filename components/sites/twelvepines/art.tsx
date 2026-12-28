// Original icons and line art for Twelve Pines: the hooked arrow used on every button, card tag icons,
// how-it-works icons, map clouds and pin, socials, the CTA moon and a furniture line drawing with a lamp.

export function HookArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8c2 6 8 9 14 6" />
      <path d="M14 10l4 4-4 3" />
    </svg>
  );
}

export function Icon({ k, className }: { k: "bed" | "bath" | "ft" | "price" | "sun" | "pin"; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {k === "bed" && <g {...p}><path d="M3 18v-8m0 4h18v4M21 18v-4a3 3 0 0 0-3-3h-7v3" /><circle cx="7" cy="12" r="1.6" /></g>}
      {k === "bath" && <g {...p}><path d="M6 20V6a2 2 0 0 1 4 0" /><path d="M8 9h6" /><path d="M10 13v1M13 13v1M16 13v1M11.5 16v1M14.5 16v1" /></g>}
      {k === "ft" && <g {...p}><path d="M4 8l8-4 8 4v8l-8 4-8-4z" strokeDasharray="2 2" /><path d="M4 8l8 4 8-4M12 12v8" /></g>}
      {k === "price" && <g {...p}><circle cx="12" cy="12" r="9" /><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.6 0-2.5.9-2.5 2s1 1.6 2.5 2 2.5.9 2.5 2-1 2-2.5 2c-1.1 0-2.1-.5-2.6-1.6M12 6.5v1.5M12 16v1.5" /></g>}
      {k === "sun" && <g {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g>}
      {k === "pin" && <g {...p}><path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></g>}
    </svg>
  );
}

export function StepIcon({ k }: { k: string }) {
  const p = { fill: "none", stroke: "#292929", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      {k === "plan" && <g {...p}><rect x="5" y="5" width="30" height="30" rx="2" /><path d="M5 18h12v17M17 5v8M24 18h11M24 18v8" /></g>}
      {k === "heart" && <g {...p}><path d="M20 33S7 25 7 15.5A6.5 6.5 0 0 1 20 12a6.5 6.5 0 0 1 13 3.5C33 25 20 33 20 33z" /><path d="M14 18l4 4 8-8" /></g>}
      {k === "moon" && <g {...p}><path d="M27 30A12 12 0 1 1 22 7a10 10 0 0 0 5 23z" /><circle cx="19" cy="17" r="1.4" /></g>}
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 40" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M12 32h54a9 9 0 0 0-3-17.5A13 13 0 0 0 38 10a10 10 0 0 0-17 6 8 8 0 0 0-9 16z" />
    </svg>
  );
}

export function Social({ k }: { k: "ig" | "fb" | "tt" }) {
  const p = { fill: "none", stroke: "#fff", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {k === "ig" && <g {...p}><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" /></g>}
      {k === "fb" && <g {...p}><path d="M14 21v-7h2.5l.5-3h-3V9.5c0-.9.3-1.5 1.6-1.5H17V5.3A18 18 0 0 0 14.8 5C12.6 5 11 6.4 11 8.9V11H8.5v3H11v7" /></g>}
      {k === "tt" && <g {...p}><path d="M14 4c.4 2.6 2 4.2 4.5 4.4v3a7 7 0 0 1-4.5-1.6V16a5 5 0 1 1-5-5v3a2 2 0 1 0 2 2V4z" /></g>}
    </svg>
  );
}

export function RoomLines({ className }: { className?: string }) {
  const p = { fill: "none", stroke: "#fff", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, opacity: 0.85 };
  return (
    <svg className={className} viewBox="0 0 1400 260" aria-hidden="true">
      <g {...p}>
        <path d="M40 250h1320" />
        {/* bed */}
        <path d="M80 250v-90h300v90M80 200h300M100 160v-40c0-10 8-16 18-16h80c10 0 18 6 18 16v40M230 160v-30c0-8 6-14 14-14h96c8 0 14 6 14 14v30" />
        {/* side table + plant */}
        <path d="M420 250v-70h80v70M420 200h80M460 180v-40M460 140c-20-10-30-30-24-50 16 8 24 26 24 50zm0 0c18-12 34-14 46-6-10 12-28 14-46 6z" />
        {/* desk + chair + laptop */}
        <path d="M600 250v-110h300v110M600 165h300M680 140l20-40h80l20 40M940 250l10-60h60l10 60M955 190v-60h50v60" />
        {/* shelf + books */}
        <path d="M1080 250V60h140v190M1080 120h140M1080 180h140M1100 120V80M1115 120V86M1130 120V78M1160 180v-38M1176 180v-44M1192 180v-34" />
        {/* standing lamp */}
        <path d="M1300 250v-170M1270 250h60M1328 193c-10 10-30 14-44 10l14-34c14 4 26 14 30 24z" />
      </g>
      <g className="tp-lamp-glow">
        <ellipse cx="1312" cy="200" rx="22" ry="14" fill="#ffda55" />
        <ellipse cx="1312" cy="210" rx="60" ry="34" fill="#ffda55" opacity=".18" />
      </g>
    </svg>
  );
}
