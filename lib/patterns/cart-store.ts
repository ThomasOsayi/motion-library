/* Pattern: cart-store (see PATTERNS.md). No dependencies beyond React for the optional hook.
   A tiny client-side cart kept only in memory (lost on reload, nothing is sent anywhere): line items
   with quantities, totals, and a subscribe() hook so any UI (badge, drawer, toast) can follow it.

   const cart = createCart({ maxQty: 9 });
   cart.add({ id: "wash", name: "Body wash", price: 9.4, image: "/x.jpg", meta: "400ml" });
   const state = useCart(cart);            // React: re-renders on every change
   state.lines, state.count, state.subtotal, cart.setQty(id, 3), cart.remove(id), cart.clear()

   Events: cart.onAdd(fn) fires after add() with the line that changed (open a drawer, show a toast). */

import { useSyncExternalStore } from "react";

export type CartProduct = { id: string; name: string; price: number; image?: string; meta?: string };
export type CartLine = CartProduct & { qty: number };
export type CartState = { lines: CartLine[]; count: number; subtotal: number };
export type CartOpts = { maxQty?: number; freeShippingFrom?: number };

const EMPTY: CartState = { lines: [], count: 0, subtotal: 0 };

export function createCart(o: CartOpts = {}) {
  const maxQty = o.maxQty ?? 99;
  let state: CartState = EMPTY;
  const subs = new Set<() => void>();
  const addSubs = new Set<(l: CartLine, qty: number) => void>();
  const commit = (lines: CartLine[]) => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = Math.round(lines.reduce((n, l) => n + l.qty * l.price, 0) * 100) / 100;
    state = { lines, count, subtotal };
    subs.forEach((f) => f());
  };
  const clamp = (q: number) => Math.max(0, Math.min(maxQty, Math.round(q)));
  return {
    get: () => state,
    subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
    onAdd(f: (l: CartLine, qty: number) => void) { addSubs.add(f); return () => { addSubs.delete(f); }; },
    add(p: CartProduct, qty = 1) {
      const i = state.lines.findIndex((l) => l.id === p.id);
      const lines = state.lines.slice();
      if (i >= 0) lines[i] = { ...lines[i], qty: clamp(lines[i].qty + qty) };
      else lines.push({ ...p, qty: clamp(qty) });
      commit(lines);
      const line = lines.find((l) => l.id === p.id)!;
      addSubs.forEach((f) => f(line, qty));
    },
    setQty(id: string, qty: number) {
      const q = clamp(qty);
      commit(q <= 0 ? state.lines.filter((l) => l.id !== id) : state.lines.map((l) => (l.id === id ? { ...l, qty: q } : l)));
    },
    remove(id: string) { commit(state.lines.filter((l) => l.id !== id)); },
    clear() { commit([]); },
    /** Amount still needed for free shipping (0 when reached), if `freeShippingFrom` was given. */
    toFreeShipping() { return o.freeShippingFrom ? Math.max(0, Math.round((o.freeShippingFrom - state.subtotal) * 100) / 100) : 0; },
  };
}

export type Cart = ReturnType<typeof createCart>;

/** React hook: the current cart state, re-rendering on change. */
export function useCart(cart: Cart): CartState {
  return useSyncExternalStore(cart.subscribe, cart.get, () => EMPTY);
}

/** Price formatter with sane defaults (euro, comma decimals like "9,40 €"). */
export function formatPrice(n: number, locale = "el-GR", currency = "EUR") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
}
