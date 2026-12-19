/* Pattern: a11y-toggles (see PATTERNS.md). React only.
   The two accessibility switches charities and public bodies put in their footer: high contrast and larger
   text. The hook keeps both flags, remembers them per browser (localStorage, wrapped in try/catch so a blocked
   store just means "off") and returns class names for the site root. Style the classes yourself, ideally by
   swapping colour tokens: e.g. .site.is-contrast { --navy: #000; --blue: #000; --ink: #fff; background: #000 }
   and .site.is-large-text { --body-size: 25px } (liver.ca raises body copy from 18 to 25px and leaves headings).

   const a11y = useA11yToggles("hepatica");
   <div className={`site ${a11y.className}`}>  <button aria-pressed={a11y.contrast} onClick={a11y.toggleContrast}>  */

import { useCallback, useEffect, useState } from "react";

export type A11yOpts = { contrastClass?: string; largeClass?: string };

export function useA11yToggles(key: string, o: A11yOpts = {}) {
  const [contrast, setContrast] = useState(false);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    try {
      setContrast(localStorage.getItem(`${key}:contrast`) === "1");
      setLarge(localStorage.getItem(`${key}:large`) === "1");
    } catch { /* storage blocked: stay off */ }
  }, [key]);
  const save = (k: string, v: boolean) => { try { localStorage.setItem(`${key}:${k}`, v ? "1" : "0"); } catch { /* ignore */ } };
  const toggleContrast = useCallback(() => setContrast((v) => { save("contrast", !v); return !v; }), [key]);
  const toggleLarge = useCallback(() => setLarge((v) => { save("large", !v); return !v; }), [key]);
  const className = [contrast ? o.contrastClass ?? "is-contrast" : "", large ? o.largeClass ?? "is-large-text" : ""].filter(Boolean).join(" ");
  return { contrast, large, toggleContrast, toggleLarge, className };
}
