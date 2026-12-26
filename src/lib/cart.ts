import { useMemo, useSyncExternalStore } from 'react';
import { menu, type MenuItem } from '../config';

const KEY = 'lucky-cart';
const byName = new Map<string, MenuItem>(menu.flatMap((c) => c.items.map((i) => [i.name, i] as const)));
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const MAX_QTY = 20;

type Qty = Record<string, number>;
const load = (): Qty => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}') as Qty;
    return Object.fromEntries(Object.entries(saved).filter(([n, q]) => byName.has(n) && Number.isInteger(q) && q > 0 && q <= MAX_QTY));
  } catch { return {}; }
};

let cart: Qty = load();
const subs = new Set<() => void>();
const commit = (next: Qty) => {
  cart = next;
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode */ }
  subs.forEach((f) => f());
};

export const setQty = (name: string, q: number) => {
  const next = { ...cart };
  if (q <= 0) delete next[name]; else next[name] = Math.min(q, MAX_QTY);
  commit(next);
};
export const clearCart = () => commit({});

export function useCart() {
  const qty = useSyncExternalStore((f) => { subs.add(f); return () => void subs.delete(f); }, () => cart);
  return useMemo(() => {
    const lines = Object.entries(qty).map(([name, q]) => ({ item: byName.get(name)!, q, sum: byName.get(name)!.price * q }));
    return { qty, lines, count: lines.reduce((a, l) => a + l.q, 0), total: lines.reduce((a, l) => a + l.sum, 0) };
  }, [qty]);
}
