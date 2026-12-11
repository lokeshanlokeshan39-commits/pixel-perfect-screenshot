import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { PageHero } from "@/components/site/section";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "Coffee, our cafe interior, desserts, food and guest moments at Brew & Bean Cafe."),
  component: Gallery,
});

const GROUPS = ["All", "Coffee", "Interior", "Desserts", "Food", "Experience"] as const;
const PHOTOS: { src: string; alt: string; group: (typeof GROUPS)[number]; tall?: boolean }[] = [
  { src: images.latteart, alt: "Barista making latte art", group: "Coffee", tall: true },
  { src: images.interior, alt: "Warm cafe interior", group: "Interior", tall: true },
  { src: images.brownie, alt: "Chocolate brownie with ice cream", group: "Desserts" },
  { src: images.customers, alt: "Friends enjoying coffee together", group: "Experience" },
  { src: images.pizza, alt: "Cheese pizza", group: "Food" },
  { src: images.cappuccino, alt: "Cappuccino with heart latte art", group: "Coffee" },
  { src: images.interior2, alt: "Cafe counter and espresso machine", group: "Interior" },
  { src: images.cheesecake, alt: "Blueberry cheesecake", group: "Desserts" },
  { src: images.about, alt: "Barista pouring milk", group: "Experience", tall: true },
  { src: images.vegburger, alt: "Veg burger", group: "Food" },
  { src: images.beans, alt: "Roasted coffee beans", group: "Coffee", tall: true },
  { src: images.pastries, alt: "Fresh pastries", group: "Desserts" },
  { src: images.sandwich, alt: "Club sandwich", group: "Food" },
  { src: images.coldcoffee, alt: "Iced cold coffee", group: "Coffee" },
];

function Gallery() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");
  const [idx, setIdx] = useState<number | null>(null);
  const shown = group === "All" ? PHOTOS : PHOTOS.filter((p) => p.group === group);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (idx === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [idx, step]);

  const current = idx === null ? undefined : shown[idx];

  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments worth savouring" intro="A glimpse into our cups, our kitchen and the people who make Brew & Bean special." image={images.latteart} />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {GROUPS.map((g) => (
            <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g}
              className={cn("rounded-full border px-5 py-2.5 text-sm font-medium transition-all", group === g ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary")}>
              {g}
            </button>
          ))}
        </div>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {shown.map((p, i) => (
            <button key={p.src + p.alt} onClick={() => setIdx(i)} className="group relative mb-5 block w-full overflow-hidden rounded-2xl" aria-label={`Open photo: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", p.tall ? "aspect-[4/5]" : "aspect-[4/3]")} />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/80 to-transparent p-5 text-left text-espresso-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="block text-xs uppercase tracking-widest text-accent">{p.group}</span>
                <span className="font-display text-lg">{p.alt}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
      {current && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/95 p-4" role="dialog" aria-modal="true" aria-label={current.alt} onClick={() => setIdx(null)}>
          <button className="absolute right-5 top-5 rounded-full bg-espresso-foreground/10 p-3 text-espresso-foreground hover:bg-espresso-foreground/20" aria-label="Close"><X className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 rounded-full bg-espresso-foreground/10 p-3 text-espresso-foreground hover:bg-espresso-foreground/20 sm:left-6" aria-label="Previous photo"><ChevronLeft className="h-6 w-6" /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl">
            <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <figcaption className="mt-4 text-center text-espresso-foreground/80">{current.alt}</figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 rounded-full bg-espresso-foreground/10 p-3 text-espresso-foreground hover:bg-espresso-foreground/20 sm:right-6" aria-label="Next photo"><ChevronRight className="h-6 w-6" /></button>
        </div>
      )}
    </>
  );
}
