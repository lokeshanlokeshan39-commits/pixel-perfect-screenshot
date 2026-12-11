import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Coffee, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, PageHero, SectionHeading } from "@/components/site/section";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "The story behind Brew & Bean Cafe: our passion for coffee and our commitment to quality."),
  component: About,
});

const VALUES = [
  { icon: Coffee, title: "Passion for coffee", text: "We obsess over every variable — grind, temperature, extraction — so every cup tastes just right." },
  { icon: Award, title: "Uncompromising quality", text: "Fresh ingredients, house-made sauces and breads, and beans roasted in small batches every week." },
  { icon: Heart, title: "Warm hospitality", text: "A place where the staff know your order and every guest feels like a regular." },
  { icon: Users, title: "Rooted in community", text: "We source from local farms and host open-mic nights, book clubs and latte-art workshops." },
];
const STATS = [["2016", "Founded"], ["40k+", "Cups each month"], ["12", "Expert baristas"], ["4.9★", "Guest rating"]];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="More than a cafe — a feeling" intro="A neighbourhood coffee house built on great beans, honest food and good company." image={images.interior2} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="grid grid-cols-2 gap-4">
          <img src={images.interior} alt="Inside Brew & Bean Cafe" loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover" />
          <img src={images.beans} alt="Freshly roasted coffee beans" loading="lazy" className="mt-12 aspect-[3/4] w-full rounded-2xl object-cover" />
        </div>
        <div>
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">It all began with a single cup.</h2>
          <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
            <p>In 2016, two friends with a shared love for coffee opened a tiny six-seat espresso bar with a second-hand machine and a big dream: to serve the kind of coffee that makes people stop and smile.</p>
            <p>Years later, Brew &amp; Bean is a home for students, families, creatives and coffee purists alike. We still roast our beans in small batches, still bake our breads every morning, and still believe a great cup can turn an ordinary day into a perfect moment.</p>
            <p>Our commitment is simple — the best ingredients, prepared with care, served with warmth. Every single time.</p>
          </div>
          <Button asChild size="lg" className="mt-8 rounded-full px-8"><Link to="/menu">Taste the difference</Link></Button>
        </div>
      </section>
      <section className="bg-espresso text-espresso-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-16 text-center lg:grid-cols-4 lg:px-8">
          {STATS.map(([n, l]) => <div key={l}><p className="font-display text-5xl font-semibold text-accent">{n}</p><p className="mt-2 text-sm uppercase tracking-widest text-espresso-foreground/65">{l}</p></div>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="What we stand for" title="Our values" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7 shadow-soft transition-transform duration-500 hover:-translate-y-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="h-5 w-5" /></div>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
