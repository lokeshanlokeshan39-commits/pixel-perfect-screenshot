import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatPrice, type MenuItem } from "@/lib/menu";
import { useCart } from "./cart-context";

export function MenuCard({ item }: { item: MenuItem }) {
  const { add, setOpen } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add({ id: item.id, name: item.name, price: item.price, image: item.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
    toast.success(`${item.name} added to cart`, { action: { label: "View cart", onClick: () => setOpen(true) } });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {item.tag && <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">{item.tag}</span>}
        <span className="absolute bottom-4 right-4 rounded-full bg-espresso px-3.5 py-1.5 text-sm font-semibold text-espresso-foreground">{formatPrice(item.price)}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{item.category}</p>
        <h3 className="font-display text-xl font-semibold">{item.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <Button onClick={onAdd} className="mt-2 w-full rounded-full" variant={added ? "secondary" : "default"} aria-label={`Add ${item.name} to cart`}>
          {added ? <><Check className="h-4 w-4" /> Added</> : <><Plus className="h-4 w-4" /> Add to Cart</>}
        </Button>
      </div>
    </article>
  );
}
