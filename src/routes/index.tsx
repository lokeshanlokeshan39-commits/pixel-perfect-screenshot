import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Coffee, Leaf, Quote, Star, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuCard } from "@/components/site/menu-card";
import { Eyebrow, SectionHeading } from "@/components/site/section";
import { FEATURED_IDS, MENU } from "@/lib/menu";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("A Perfect Cup, A Perfect Moment", "Discover handcrafted coffee, delicious food and unforgettable moments at Brew & Bean Cafe."),
  component: Index,
});

const TESTIMONIALS = [
  { name: "Ananya Rao", role: "Regular since 2019", text: "The cappuccino here is the best in the city — silky, balanced and always consistent. It's become my morning ritual." },
  { name: "Rahul Mehta", role: "Food blogger", text: "Gorgeous space, warm staff and a farmhouse pizza that genuinely surprised me. Brew & Bean gets every detail right." },
  { name: "Sarah Thomas", role: "Remote designer", text: "My favourite place to work from. Great Wi‑Fi, cosy corners, and that chocolate brownie is dangerously good." },
];

const FEATURES = [
  { icon: Coffee, title: "Small-batch roasts", text: "Beans roasted every week for peak flavour and aroma." },
  { icon: Leaf, title: "Ethically sourced", text: "Direct trade with estates in Chikmagalur and Coorg." },
  { icon: Wheat, title: "Baked in-house", text: "Breads, pizza bases and desserts made fresh every morning." },
];

function Index() {
  const featured = MENU.filter((m) => FEATURED_IDS.includes(m.id));
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-espresso text-espresso-foreground">
        <img src={images.hero} alt="A steaming cappuccino with latte art" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="mx-auto w-full max-w-7xl px-5 py-24 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow className="animate-fade-up">Brew &amp; Bean Cafe</Eyebrow>
            <h1 className="mt-5 animate-fade-up font-display text-5xl font-semibold leading-[1.02] tracking-tight [animation-delay:120ms] sm:text-7xl">
              A Perfect Cup, <span className="italic text-accent">A Perfect Moment.</span>
            </h1>
            <p className="mt-6 max-w-lg animate-fade-up text-lg leading-relaxed text-espresso-foreground/80 [animation-delay:240ms]">
              Discover handcrafted coffee, delicious food and unforgettable moments.
            </p>
            <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:360ms]">
              <Button asChild size="lg" className="h-13 rounded-full bg-accent px-8 text-base text-accent-foreground hover:bg-accent/90">
                <Link to="/menu">Explore Menu <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-espresso-foreground/40 bg-transparent px-8 text-base text-espresso-foreground hover:bg-espresso-foreground hover:text-espresso">
                <Link to="/book">Book a Table</Link>
              </Button>
            </div>
            <div className="mt-14 flex animate-fade-up items-center gap-6 text-sm text-espresso-foreground/70 [animation-delay:480ms]">
              <div className="flex items-center gap-1 text-accent">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <span>4.9 from 2,400+ happy guests</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-3 lg:px-8">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></div>
              <div><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Our favourites" title="Featured on the menu" intro="Signature drinks and plates our guests come back for, again and again." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => <MenuCard key={item.id} item={item} />)}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full px-8"><Link to="/menu">View full menu <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </section>

      <section className="bg-espresso text-espresso-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <img src={images.about} alt="Barista pouring latte art" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-accent p-6 text-accent-foreground shadow-soft sm:-right-6">
              <p className="font-display text-4xl font-semibold">10+</p>
              <p className="text-sm">years of brewing</p>
            </div>
          </div>
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">Brewed with passion, served with heart.</h2>
            <p className="mt-6 leading-relaxed text-espresso-foreground/75">
              What started as a tiny espresso bar has grown into a neighbourhood home for coffee lovers. Every cup is pulled by trained baristas using beans we roast ourselves.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90"><Link to="/about">Read our story</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="Kind words" title="What our guests say" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-soft transition-transform duration-500 hover:-translate-y-1">
              <Quote className="h-8 w-8 text-accent" />
              <blockquote className="mt-5 flex-1 leading-relaxed text-foreground/85">“{t.text}”</blockquote>
              <div className="mt-6 flex items-center gap-1 text-accent">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <figcaption className="mt-3"><p className="font-semibold">{t.name}</p><p className="text-sm text-muted-foreground">{t.role}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24 lg:px-8">
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
          <img src={images.interior} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">Save your favourite corner</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">Reserve a table for brunch, a date or a catch-up with friends.</p>
          <Button asChild size="lg" className="mt-8 rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90"><Link to="/book">Book a Table</Link></Button>
        </div>
      </section>
    </>
  );
}
