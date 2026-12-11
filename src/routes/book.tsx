import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/site/section";
import { images } from "@/lib/images";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/book")({
  head: () => pageHead("Book a Table", "Reserve a table at Brew & Bean Cafe."),
  component: Book,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().regex(/^[+\d\s-]{7,20}$/, "Enter a valid phone number"),
  date: z.string().min(1, "Choose a date"),
  time: z.string().min(1, "Choose a time"),
  guests: z.coerce.number().int().min(1, "At least 1 guest").max(20, "Up to 20 guests"),
  notes: z.string().max(500).optional(),
});
type Booking = z.infer<typeof schema>;

function Book() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Booking | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(r.data);
  };

  const field = (id: keyof Booking, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...props} aria-invalid={!!errors[id]} />
      {errors[id] && <p className="text-sm text-destructive">{errors[id]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Reservations" title="Book a Table" intro="Reserve your favourite corner for brunch, a date or a catch-up." image={images.interior} />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="mb-6 rounded-xl border border-accent/40 bg-secondary px-4 py-3 text-sm">Demo form: submitting does not make a real reservation.</p>
        {done ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-soft">
            <CalendarCheck className="mx-auto h-14 w-14 text-accent" />
            <h2 className="mt-4 font-display text-3xl font-semibold">Demo booking received</h2>
            <p className="mt-3 text-muted-foreground">Thanks, {done.name}! Table for {done.guests} on {done.date} at {done.time}. This is a demo — no real reservation was made.</p>
            <Button className="mt-6 rounded-full" onClick={() => setDone(null)}>Make another booking</Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft sm:grid-cols-2 sm:p-10">
            {field("name", "Name", { autoComplete: "name" })}
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("phone", "Phone number", { type: "tel", autoComplete: "tel" })}
            {field("guests", "Number of guests", { type: "number", min: 1, max: 20, defaultValue: 2 })}
            {field("date", "Date", { type: "date" })}
            {field("time", "Time", { type: "time" })}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="notes">Special requests</Label>
              <Textarea id="notes" name="notes" maxLength={500} placeholder="Birthday, window seat, allergies…" />
            </div>
            <Button type="submit" size="lg" className="rounded-full sm:col-span-2">Confirm booking (demo)</Button>
          </form>
        )}
      </section>
    </>
  );
}
