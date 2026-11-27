import {sanitizeCart} from "@/lib/cartStorage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = {
  variantId: string;
  productId: string;
  slug: string;
  name: string;
  size: string | null;
  color: string | null;
  priceCents: number;
  currency: string;
  quantity: number;
};
type CartApi = {
  items: CartLine[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  add: (line: CartLine) => void;
  remove: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};
const Context = createContext<CartApi | null>(null);
const KEY = "mulagoli_cart_v1";
const clamp = (n: number) => Math.max(1, Math.min(99, Number.isFinite(n) ? Math.round(n) : 1));

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [drawerOpen,setDrawerOpen]=useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      setItems(sanitizeCart(saved));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) {try {localStorage.setItem(KEY, JSON.stringify(items));} catch { /* Browsing with storage disabled still supports an in-memory bag. */ }}
  }, [items, loaded]);
  const api = useMemo<CartApi>(
    () => ({
      items, drawerOpen, setDrawerOpen,
      add: (line) => { setDrawerOpen(true);
        setItems((old) => {
          const found = old.find((x) => x.variantId === line.variantId);
          return found
            ? old.map((x) =>
                x.variantId === line.variantId ? { ...x, quantity: clamp(x.quantity + line.quantity) } : x,
              )
            : [...old, { ...line, quantity: clamp(line.quantity) }];
        }); },
      remove: (id) => setItems((old) => old.filter((x) => x.variantId !== id)),
      setQuantity: (id, q) =>
        setItems((old) => old.map((x) => (x.variantId === id ? { ...x, quantity: clamp(q) } : x))),
      clear: () => setItems([]),
      count: items.reduce((n, x) => n + x.quantity, 0),
      subtotal: items.reduce((n, x) => n + x.priceCents * x.quantity, 0),
    }),
    [items,drawerOpen],
  );
  return <Context.Provider value={api}>{children}</Context.Provider>;
}

export function useCart() {
  const v = useContext(Context);
  if (!v) throw new Error("CartProvider missing");
  return v;
}

