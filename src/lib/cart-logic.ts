export interface CartLine {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export const TAX_RATE = 0.05;

export function addItem(lines: CartLine[], item: Omit<CartLine, "qty">): CartLine[] {
  const existing = lines.find((l) => l.id === item.id);
  if (existing) return lines.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
  return [...lines, { ...item, qty: 1 }];
}

export function changeQty(lines: CartLine[], id: string, delta: number): CartLine[] {
  return lines
    .map((l) => (l.id === id ? { ...l, qty: l.qty + delta } : l))
    .filter((l) => l.qty > 0);
}

export function removeItem(lines: CartLine[], id: string): CartLine[] {
  return lines.filter((l) => l.id !== id);
}

export function totals(lines: CartLine[]) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { subtotal, tax, total: subtotal + tax, count };
}
