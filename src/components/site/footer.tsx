import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { Logo } from "./logo";
import { NAV } from "./header";
import { CONTACT } from "@/lib/contact";

const SOCIAL = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-5">
          <Logo light />
          <p className="text-sm leading-relaxed text-espresso-foreground/65">
            Handcrafted coffee, honest food and a warm corner to slow down. Brewed with love since 2016.
          </p>
          <div className="flex gap-3">
            {SOCIAL.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-foreground/20 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg">Quick links</h3>
          <ul className="mt-5 space-y-3 text-sm text-espresso-foreground/70">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="transition-colors hover:text-accent">{n.label}</Link></li>
            ))}
            <li><Link to="/book" className="transition-colors hover:text-accent">Book a Table</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">Visit us</h3>
          <ul className="mt-5 space-y-4 text-sm text-espresso-foreground/70">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{CONTACT.address}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={CONTACT.phoneHref} className="hover:text-accent">{CONTACT.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${CONTACT.email}`} className="hover:text-accent">{CONTACT.email}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">Opening hours</h3>
          <ul className="mt-5 space-y-3 text-sm text-espresso-foreground/70">
            {CONTACT.hours.map((h) => (
              <li key={h.days} className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span><span className="block text-espresso-foreground">{h.days}</span>{h.time}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-espresso-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-espresso-foreground/50 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Brew &amp; Bean Cafe. All rights reserved.</p>
          <p>Crafted with care, one cup at a time.</p>
        </div>
      </div>
    </footer>
  );
}
