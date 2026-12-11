import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { MenuCard } from "@/components/site/menu-card";
import { PageHero } from "@/components/site/section";
import { CATEGORIES, MENU } from "@/lib/menu";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => pageHead("Menu", "Hot and cold coffee, tea, burgers, sandwiches, pizza and desserts at Brew & Bean Cafe."),
  component: MenuPage,
});

function MenuPage() {
  const { category } = Route.useSearch();
  const active = CATEGORIES.find((c) => c === category);
  const items = active ? MENU.filter((m) => m.category === active) : MENU;
  const chip = "shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all";
  const on = "border-primary bg-primary text-primary-foreground shadow-soft";
  const off = "border-border bg-card hover:border-primary/50 hover:bg-secondary";

  return (
    <>
      <PageHero eyebrow="Our menu" title="Crafted for every craving" intro="From slow mornings to late-night catch-ups — handcrafted drinks and freshly made food." image={images.pastries} />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Menu categories">
          <Link to="/menu" search={{}} role="tab" aria-selected={!active} className={cn(chip, !active ? on : off)}>All</Link>
          {CATEGORIES.map((c) => (
            <Link key={c} to="/menu" search={{ category: c }} role="tab" aria-selected={active === c} className={cn(chip, active === c ? on : off)}>{c}</Link>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">{items.length} item{items.length === 1 ? "" : "s"}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => <div key={item.id} className="animate-fade-up"><MenuCard item={item} /></div>)}
        </div>
      </section>
    </>
  );
}
