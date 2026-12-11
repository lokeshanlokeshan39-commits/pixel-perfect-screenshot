import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addItem, changeQty, removeItem, totals, type CartLine } from "@/lib/cart-logic";

interface CartCtx {
  lines: CartLine[];
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (item: Omit<CartLine, "qty">) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  totals: ReturnType<typeof totals>;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "brew-bean-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore corrupt cart */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((item: Omit<CartLine, "qty">) => setLines((l) => addItem(l, item)), []);
  const inc = useCallback((id: string) => setLines((l) => changeQty(l, id, 1)), []);
  const dec = useCallback((id: string) => setLines((l) => changeQty(l, id, -1)), []);
  const remove = useCallback((id: string) => setLines((l) => removeItem(l, id)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, open, setOpen, add, inc, dec, remove, clear, totals: totals(lines) }),
    [lines, open, add, inc, dec, remove, clear],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
