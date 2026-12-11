import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/site/section";
import { CONTACT } from "@/lib/contact";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Address, phone, email and opening hours for Brew & Bean Cafe."),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const r = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    form.reset();
    toast.success("Message received (demo) — not actually sent.");
  };
  const info = [
    { icon: MapPin, label: "Address", value: CONTACT.address },
    { icon: Phone, label: "Phone", value: CONTACT.phone },
    { icon: Mail, label: "Email", value: CONTACT.email },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love to hear from you" intro="Questions, events or feedback — drop us a line." image={images.interior2} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div className="min-w-0"><p className="font-semibold">{label}</p><p className="text-muted-foreground">{value}</p></div>
            </div>
          ))}
          <div className="flex gap-4 rounded-2xl border border-border bg-card p-5">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" />
            <div>{CONTACT.hours.map((h) => <p key={h.days} className="text-muted-foreground"><span className="font-semibold text-foreground">{h.days}:</span> {h.time}</p>)}</div>
          </div>
          <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted text-muted-foreground">
            <MapPin className="h-8 w-8 text-accent" /><p className="mt-2">Google Map will appear here</p>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-10">
          <h2 className="font-display text-3xl font-semibold">Send a message</h2>
          {(["name", "email"] as const).map((f) => (
            <div key={f} className="space-y-2">
              <Label htmlFor={f} className="capitalize">{f}</Label>
              <Input id={f} name={f} type={f === "email" ? "email" : "text"} />
              {errors[f] && <p className="text-sm text-destructive">{errors[f]}</p>}
            </div>
          ))}
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={6} maxLength={1000} />
            {errors["message"] && <p className="text-sm text-destructive">{errors["message"]}</p>}
          </div>
          <Button type="submit" size="lg" className="w-full rounded-full">Send message (demo)</Button>
        </form>
      </section>
    </>
  );
}
