import { describe, expect, it } from "vitest";
import { addItem, changeQty, removeItem, totals } from "@/lib/cart-logic";

const latte = { id: "latte", name: "Latte", price: 140, image: "" };
const espresso = { id: "espresso", name: "Espresso", price: 90, image: "" };

describe("cart", () => {
  it("adding the same item twice increases quantity", () => {
    const lines = addItem(addItem([], latte), latte);
    expect(lines).toHaveLength(1);
    expect(lines[0]?.qty).toBe(2);
  });
  it("decreasing to zero removes the item", () => {
    expect(changeQty(addItem([], latte), "latte", -1)).toHaveLength(0);
  });
  it("remove drops the line", () => {
    const lines = addItem(addItem([], latte), espresso);
    expect(removeItem(lines, "latte").map((l) => l.id)).toEqual(["espresso"]);
  });
  it("calculates subtotal, 5% tax and total", () => {
    const lines = changeQty(addItem(addItem([], latte), espresso), "latte", 1);
    expect(totals(lines)).toEqual({ subtotal: 370, tax: 19, total: 389, count: 3 });
  });
});
