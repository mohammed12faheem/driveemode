import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Boxes, Building2, Car, ClipboardCheck, CreditCard, FileText, Globe, Layers, Mail, MapPin, Phone, Rocket, ScanLine, Settings, ShieldCheck, Sparkles, Truck, UserCheck, Users, Wrench, Zap, Factory, Cpu, Activity } from "lucide-react";
import { useRef, useState } from "react";
import factory from "@/assets/factory.jpg.asset.json";
import { Counter, Heading, Reveal, Section } from "./bits";
import { Logo } from "./Nav";
import { NAV } from "./data";
import { cn } from "@/lib/utils";

/** Replace with real details once supplied. Empty email keeps forms honest (no fake success). */
export const CONTACT = { email: "", phone: "[INSERT PHONE]", website: "[INSERT WEBSITE]" };

const OPS = [
  { i: Car, t: "Adding vehicles" }, { i: ScanLine, t: "Vehicle inspection" }, { i: FileText, t: "Documentation" }, { i: ClipboardCheck, t: "Registering the fleet" }, { i: UserCheck, t: "Registering drivers" },
  { i: Truck, t: "Assigning vehicles" }, { i: Zap, t: "Starting a lease" }, { i: Activity, t: "Daily tracking" }, { i: Wrench, t: "Service management" }, { i: CreditCard, t: "Payments & reports" },
];

export function Operations() {
  const [a, setA] = useState(0);
  return (
    <Section id="operations">
      <Heading eyebrow="How Our Operations Work" title={<>From vehicle setup to daily support. <span className="text-brand">Every step covered.</span></>} />
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {OPS.map((o, j) => (
          <li key={o.t}>
            <button onMouseEnter={() => setA(j)} onFocus={() => setA(j)} onClick={() => setA(j)} className={cn("h-full w-full rounded-2xl border p-5 text-left transition-all duration-300", j <= a ? "border-primary bg-accent" : "border-border bg-card")}>
              <o.i className={cn("h-6 w-6", j <= a ? "text-primary-dark" : "text-muted-foreground")} />
              <p className="mt-4 text-xs text-muted-foreground">{String(j + 1).padStart(2, "0")}</p>
              <p className="font-medium leading-snug">{o.t}</p>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted"><motion.div animate={{ width: `${((a + 1) / OPS.length) * 100}%` }} className="h-full bg-brand" /></div>
    </Section>
  );
}

export function Odyssey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section id="odyssey" ref={ref} className="relative scroll-mt-20 overflow-hidden bg-ink py-28 text-ink-foreground md:py-36">
      <motion.img style={{ y }} src={factory.url} alt="Electric scooter assembly line" loading="lazy" className="absolute inset-0 h-[120%] w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Heading dark eyebrow="Execution Experience · Odyssey" title={<>Our Assembly Experience. <span className="text-brand">4,000+ Electric Scooters.</span></>} sub="DriveeMode reported assembling more than 4,000 electric scooters for Odyssey in about 8 months." />
        <div className="grid gap-5 md:grid-cols-3">
          {[{ n: 3000, s: "", l: "Zypp scooters assembled" }, { n: 1000, s: "+", l: "TWE scooters assembled" }, { n: 4000, s: "+", l: "Total reported assembly output" }].map((c, j) => (
            <Reveal key={c.l} delay={j * 0.1}><div className={cn("rounded-3xl p-8", j === 2 ? "bg-brand" : "glass")}><Counter to={c.n} suffix={c.s} className="font-display text-6xl font-bold" /><p className="mt-2 text-ink-foreground/80">{c.l}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-2">{["EV assembly operations", "Team coordination", "Large-scale assembly", "Day-to-day management", "Production support"].map((t) => <span key={t} className="glass rounded-full px-4 py-2 text-sm"><Factory className="mr-2 inline h-4 w-4 text-turquoise" />{t}</span>)}</div>
        <p className="mt-6 text-xs text-ink-foreground/45">Presented as execution experience. Photo is illustrative; replace with actual assembly photographs.</p>
      </div>
    </section>
  );
}

export function Why() {
  const items = [
    { i: MapPin, t: "Two-city operating presence" }, { i: Layers, t: "Multi-brand EV fleet" }, { i: CreditCard, t: "Daily leasing business model" },
    { i: Cpu, t: "Technology-enabled fleet management" }, { i: Settings, t: "One place to manage operations" }, { i: Activity, t: "Vehicle tracking" },
    { i: Wrench, t: "Maintenance management" }, { i: ShieldCheck, t: "Immobilization where supported" }, { i: Factory, t: "Previous EV assembly experience" },
  ];
  return (
    <Section id="why">
      <Heading eyebrow="Why DriveeMode" title={<>Electric Vehicles. <span className="text-brand">Managed with Care.</span></>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x, j) => (
          <Reveal key={x.t} delay={(j % 3) * 0.08}><div className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-glow"><span className="rounded-xl bg-accent p-3 text-primary-dark transition-colors group-hover:bg-brand group-hover:text-primary-foreground"><x.i className="h-5 w-5" /></span><p className="font-medium">{x.t}</p></div></Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Vision() {
  const ops = [{ i: Truck, t: "Fleet expansion" }, { i: Globe, t: "Geographic expansion" }, { i: Cpu, t: "Technology development" }, { i: Sparkles, t: "Operational automation" }, { i: Activity, t: "Improved fleet utilization" }, { i: Wrench, t: "Maintenance network development" }, { i: Building2, t: "Corporate fleet partnerships" }];
  return (
    <Section id="vision" dark className="grid-lines">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-turquoise/20 blur-3xl" />
      <Heading dark center eyebrow="Future Vision" title={<>Growing Our <span className="text-brand">Electric Vehicle Services.</span></>} sub="Our plans for the future. These are goals, not completed projects." />
      <div className="flex flex-wrap justify-center gap-3">
        {ops.map((o, j) => <motion.span key={o.t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: j * 0.07 }} className="glass flex items-center gap-2 rounded-full px-5 py-3"><o.i className="h-4 w-4 text-turquoise" />{o.t}</motion.span>)}
      </div>
    </Section>
  );
}

export function Contact() {
  const [kind, setKind] = useState<"General" | "Partnership">("General");
  return (
    <Section id="contact" dark>
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Heading dark eyebrow="Contact" title={<>Let's Move <span className="text-brand">Forward Together.</span></>} />
          <ul className="grid gap-5">
            <li className="flex gap-4"><Building2 className="h-5 w-5 text-turquoise" />DriveeMode</li>
            <li className="flex gap-4"><MapPin className="h-5 w-5 text-turquoise" />Hyderabad, Telangana · Bangalore, Karnataka</li>
            <li className="flex gap-4"><Mail className="h-5 w-5 text-turquoise" />{CONTACT.email || "[INSERT EMAIL]"}</li>
            <li className="flex gap-4"><Phone className="h-5 w-5 text-turquoise" />{CONTACT.phone}</li>
            <li className="flex gap-4"><Globe className="h-5 w-5 text-turquoise" />{CONTACT.website}</li>
          </ul>
        </div>
        <form className="glass rounded-3xl p-7" onSubmit={(e) => {
          e.preventDefault();
          if (!CONTACT.email) return;
          const f = new FormData(e.currentTarget);
          const body = `Name: ${f.get("name")}\nCompany: ${f.get("company")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
          window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${kind} enquiry`)}&body=${encodeURIComponent(body)}`;
        }}>
          <div className="mb-6 flex flex-wrap gap-2" role="tablist">
            {(["General", "Partnership"] as const).map((k) => <button type="button" role="tab" aria-selected={kind === k} key={k} onClick={() => setKind(k)} className={cn("rounded-full px-4 py-2 text-sm font-medium", kind === k ? "bg-turquoise text-ink" : "text-ink-foreground/70")}>{k} enquiry</button>)}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[["name", "Full name"], ["company", "Company"], ["email", "Email"], ["phone", "Phone"]].map(([n, l]) => (
              <label key={n} className="grid gap-1.5 text-sm"><span className="text-ink-foreground/70">{l}</span><input name={n} type={n === "email" ? "email" : "text"} required={n !== "phone"} className="rounded-xl border border-ink-foreground/15 bg-ink/50 px-4 py-3 text-ink-foreground outline-hidden focus:border-turquoise" /></label>
            ))}
          </div>
          <label className="mt-4 grid gap-1.5 text-sm"><span className="text-ink-foreground/70">{kind === "Partnership" ? "Partnership idea" : "Message"}</span><textarea name="message" rows={4} required className="rounded-xl border border-ink-foreground/15 bg-ink/50 px-4 py-3 text-ink-foreground outline-hidden focus:border-turquoise" /></label>
          <button type="submit" disabled={!CONTACT.email} className="mt-6 w-full rounded-full bg-brand py-3.5 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">Send {kind.toLowerCase()} enquiry</button>
          {!CONTACT.email && <p className="mt-3 text-center text-xs text-ink-foreground/55">Enquiry delivery is not connected yet — messages cannot be sent until a contact email is set up.</p>}
        </form>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-foreground/10 bg-ink py-16 text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3"><Logo /><span className="font-display text-lg font-bold tracking-wider">DRIVEE<span className="text-turquoise">MODE</span></span></div>
          <p className="mt-5 max-w-sm text-ink-foreground/60">Electric vehicle leasing, driver support and fleet management in Hyderabad and Bangalore.</p>
          <p className="mt-6 font-display text-xl text-brand">Driving the Future of Electric Mobility.</p>
        </div>
        <nav aria-label="Footer"><p className="mb-4 text-sm font-semibold">Explore</p><ul className="grid gap-2 text-sm text-ink-foreground/60">{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-turquoise">{n.label}</a></li>)}</ul></nav>
        <div className="text-sm text-ink-foreground/60"><p className="mb-4 font-semibold text-ink-foreground">Locations</p><p>Hyderabad, Telangana</p><p>Bangalore, Karnataka</p>
          <p className="mb-2 mt-6 font-semibold text-ink-foreground">Contact</p><p>{CONTACT.email || "[INSERT EMAIL]"}</p><p>{CONTACT.phone}</p>
          <p className="mt-6 flex gap-3"><Users className="h-4 w-4" />Social links: [INSERT]</p></div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-ink-foreground/40 md:px-8">© {new Date().getFullYear()} DriveeMode. All rights reserved.</p>
    </footer>
  );
}
