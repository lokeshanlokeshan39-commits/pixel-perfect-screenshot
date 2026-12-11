import { Link } from "@tanstack/react-router";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/menu";
import { TAX_RATE } from "@/lib/cart-logic";
import { useCart } from "./cart-context";

export function CartSheet() {
  const { lines, open, setOpen, inc, dec, remove, clear, totals } = useCart();
  const [ordered, setOrdered] = useState<string | null>(null);

  const checkout = () => {
    setOrdered(`BB-${Math.floor(1000 + Math.random() * 9000)}`);
    clear();
  };

  return (
    <Sheet open={open} onOpenChange={(o) => { setOpen(o); if (!o) setOrdered(null); }}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-2xl">Your order</SheetTitle>
          <SheetDescription>{ordered ? "Demo checkout complete" : `${totals.count} item${totals.count === 1 ? "" : "s"} in your cart`}</SheetDescription>
        </SheetHeader>

        {ordered ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <CheckCircle2 className="h-16 w-16 text-accent" />
            <h3 className="font-display text-2xl">Thank you!</h3>
            <p className="text-sm text-muted-foreground">
              Demo order <span className="font-semibold text-foreground">{ordered}</span> placed. This is a demonstration — no payment was taken and no real order was sent to the cafe.
            </p>
            <Button className="rounded-full" onClick={() => setOpen(false)}>Continue browsing</Button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary"><ShoppingBag className="h-8 w-8 text-primary" /></div>
            <h3 className="font-display text-xl">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground">Explore our menu and add something delicious.</p>
            <Button asChild className="rounded-full" onClick={() => setOpen(false)}><Link to="/menu">Explore Menu</Link></Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.id} className="flex gap-4 py-4">
                  <img src={l.image} alt={l.name} className="h-20 w-20 shrink-0 rounded-lg object-cover" loading="lazy" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{l.name}</p>
                        <p className="text-sm text-muted-foreground">{formatPrice(l.price)} each</p>
                      </div>
                      <button onClick={() => remove(l.id)} aria-label={`Remove ${l.name}`} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button onClick={() => dec(l.id)} aria-label={`Decrease ${l.name}`} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-semibold" aria-label={`${l.name} quantity`}>{l.qty}</span>
                        <button onClick={() => inc(l.id)} aria-label={`Increase ${l.name}`} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-secondary"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="font-semibold">{formatPrice(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-border bg-muted/50 px-6 py-5">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span data-testid="cart-subtotal">{formatPrice(totals.subtotal)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Taxes ({TAX_RATE * 100}%)</span><span>{formatPrice(totals.tax)}</span></div>
              <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold"><span>Total</span><span data-testid="cart-total">{formatPrice(totals.total)}</span></div>
              <Button size="lg" className="w-full rounded-full" onClick={checkout}>Checkout (demo)</Button>
              <p className="text-center text-xs text-muted-foreground">Demo only — no payment will be taken.</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
