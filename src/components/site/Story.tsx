import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronDown, Cpu, Gauge, MapPin, ShieldCheck, Truck, Car } from "lucide-react";
import { useRef, useState } from "react";
import hero from "@/assets/hero.jpg.asset.json";
import ev from "@/assets/ev.jpg.asset.json";
import { Counter, Heading, Reveal, Section, Tag } from "./bits";
import { FLEET, type City } from "./data";
import { cn } from "@/lib/utils";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const lines = ["DRIVEEMODE", "ELECTRIC VEHICLE LEASING."];
  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-end overflow-hidden bg-ink pb-16 pt-32 text-ink-foreground"
    >
      <motion.img
        style={{ y }}
        src={hero.url}
        alt="DriveeMode electric fleet on a city street at night"
        fetchPriority="high"
        className="absolute inset-0 h-[115%] w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,color-mix(in_oklab,var(--teal)_45%,transparent),transparent_60%)]" />
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-turquoise"
        >
          Electric vehicle leasing in Hyderabad and Bangalore.
        </motion.p>
        <h1 className="font-display text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <motion.span
                className={cn("block", i === 1 && "text-brand")}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.9 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3 }}
          className="mt-8 max-w-2xl text-lg text-ink-foreground/70"
        >
          We lease electric vehicles and manage drivers, vehicle tracking and maintenance in
          Hyderabad and Bangalore.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.45 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
          >
            About DriveeMode <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="glass inline-flex items-center rounded-full px-7 py-3.5 font-semibold transition-colors hover:bg-ink-foreground/10"
          >
            Contact Us
          </a>
        </motion.div>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            { n: 2, s: "", l: "Operating cities" },
            { n: 50, s: "+", l: "Reported vehicles by January 2026" },
            { n: 4000, s: "+", l: "EV scooters assembled for Odyssey" },
          ].map((st) => (
            <div key={st.l} className="glass rounded-2xl p-5">
              <Counter
                to={st.n}
                suffix={st.s}
                className="font-display text-4xl font-bold text-turquoise"
              />
              <p className="mt-1 text-sm text-ink-foreground/65">{st.l}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-foreground/45">
          Figures reflect reported past milestones, not today’s vehicle availability.
        </p>
      </div>
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-ink-foreground/50 md:block"
      >
        <ChevronDown />
      </a>
    </section>
  );
}

export function About() {
  const items = [
    "EV fleet leasing",
    "Vehicle assignments",
    "Driver management",
    "Fleet monitoring",
    "GPS-based vehicle tracking",
    "Vehicle service management",
    "Digital fleet management",
  ];
  const cards = [
    {
      icon: Car,
      t: "Our Electric Vehicles",
      d: "We lease electric vehicles from several brands in two cities.",
    },
    {
      icon: Cpu,
      t: "Vehicle Tracking & Tools",
      d: "An app for drivers and management tools help the team track vehicles and arrange service.",
    },
    {
      icon: Gauge,
      t: "Daily Fleet Support",
      d: "We register drivers, inspect and assign vehicles, and arrange maintenance.",
    },
  ];
  return (
    <Section id="about">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <Heading
            eyebrow="About DriveeMode"
            title={
              <>
                Electric Vehicle Leasing.{" "}
                <span className="text-brand">Daily Support Included.</span>
              </>
            }
            sub="DriveeMode leases electric vehicles in Hyderabad and Bangalore. Our team manages vehicle assignments, driver support, GPS tracking and maintenance."
          />
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {items.map((i) => (
                <li key={i} className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-turquoise" />
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative">
          <img
            src={ev.url}
            alt="Electric vehicle charging"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-glow"
          />
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-ink p-5 text-ink-foreground shadow-glow md:-left-8">
            <p className="font-display text-3xl font-bold text-turquoise">2 cities</p>
            <p className="text-sm text-ink-foreground/60">Hyderabad · Bangalore</p>
          </div>
        </Reveal>
      </div>
      <div className="mt-24 grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 0.1}>
            <div className="group h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
              <div className="mb-6 inline-flex rounded-2xl bg-brand p-3 text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">{c.t}</h3>
              <p className="mt-3 text-muted-foreground">{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const MILESTONES = [
  {
    date: "15 Nov 2025",
    city: "Hyderabad",
    title: "Operations begin",
    n: 4,
    unit: "Citroën ë-C3 vehicles",
    detail: "Started operations with 4 Citroën ë-C3 vehicles.",
  },
  {
    date: "Jan 2026",
    city: "Hyderabad",
    title: "Hyderabad expansion",
    n: 24,
    unit: "vehicles",
    detail: "13 Citroën ë-C3 · 5 Tata Xpres-T EV · 3 BYD e6 · 3 MG ZS EV",
  },
  {
    date: "Jan 2026",
    city: "Bangalore",
    title: "Bangalore launch",
    n: 26,
    unit: "Tata Xpres-T EV",
    detail: "Started operations with 26 Tata Xpres-T EV vehicles.",
  },
  {
    date: "Jan 2026",
    city: "Combined",
    title: "Reported combined fleet",
    n: 50,
    unit: "vehicles",
    detail: "Across Hyderabad and Bangalore.",
  },
];

export function Journey() {
  return (
    <Section id="journey" dark className="grid-lines">
      <Heading
        dark
        eyebrow="Our Journey"
        title={
          <>
            From 4 vehicles to <span className="text-brand">50 in two months.</span>
          </>
        }
        sub="Reported milestones from launch to two-city operations."
      />
      <div className="relative">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-brand lg:block"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="absolute bottom-0 left-6 top-0 w-px origin-top bg-brand lg:hidden"
        />
        <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
          {MILESTONES.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.15}>
              <li className="relative pl-16 lg:pl-0 lg:pt-16">
                <span className="absolute left-3 top-1 grid h-7 w-7 place-items-center rounded-full bg-ink ring-2 ring-turquoise lg:left-0 lg:top-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-turquoise" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-turquoise">
                  {m.date} · {m.city}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{m.title}</h3>
                <p className="mt-4 font-display text-5xl font-bold">
                  <Counter to={m.n} />
                </p>
                <p className="text-sm text-ink-foreground/60">{m.unit}</p>
                <p className="mt-3 text-sm text-ink-foreground/70">{m.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const CITIES = {
  Hyderabad: {
    x: 232,
    y: 300,
    state: "Telangana",
    start: "15 November 2025",
    fleet: "24 vehicles (Jan 2026)",
    mix: "Citroën ë-C3, Tata Xpres-T EV, BYD e6, MG ZS EV",
  },
  Bangalore: {
    x: 205,
    y: 370,
    state: "Karnataka",
    start: "January 2026",
    fleet: "26 vehicles (initial)",
    mix: "Tata Xpres-T EV",
  },
} as const;

export function Locations() {
  const [city, setCity] = useState<City>("Hyderabad");
  const c = CITIES[city];
  return (
    <Section id="locations">
      <Heading
        eyebrow="Our Locations"
        title={
          <>
            Two cities. <span className="text-brand">One fleet team.</span>
          </>
        }
        sub="Electric vehicles in Hyderabad and Bangalore."
      />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <Reveal className="relative rounded-3xl bg-ink p-6">
          <svg
            viewBox="60 40 340 440"
            className="mx-auto h-[440px] w-full"
            role="img"
            aria-label="Illustrative map of India marking Hyderabad and Bangalore"
          >
            <path
              d="M190 60 L240 55 L262 90 L250 120 L300 140 L345 150 L380 165 L370 190 L330 200 L320 230 L300 255 L280 290 L262 330 L245 380 L225 430 L208 460 L192 430 L180 390 L168 345 L150 300 L120 280 L100 250 L110 230 L140 225 L150 200 L170 175 L160 140 L175 110 Z"
              className="fill-charcoal stroke-turquoise/40"
              strokeWidth={1.5}
            />
            <path
              d={`M${CITIES.Hyderabad.x} ${CITIES.Hyderabad.y} Q 240 340 ${CITIES.Bangalore.x} ${CITIES.Bangalore.y}`}
              className="animate-dash fill-none stroke-turquoise"
              strokeWidth={2}
            />
            {(Object.keys(CITIES) as City[]).map((k) => {
              const p = CITIES[k];
              const on = k === city;
              return (
                <g
                  key={k}
                  onClick={() => setCity(k)}
                  onMouseEnter={() => setCity(k)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={k}
                  onKeyDown={(e) => e.key === "Enter" && setCity(k)}
                >
                  <circle cx={p.x} cy={p.y} r={10} className="animate-ring fill-turquoise/50" />
                  <circle cx={p.x} cy={p.y} r={on ? 8 : 6} className="fill-turquoise" />
                  <text
                    x={p.x + 14}
                    y={p.y + 5}
                    className={cn(
                      "fill-ink-foreground text-[13px] font-semibold",
                      !on && "opacity-60",
                    )}
                  >
                    {k}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="text-center text-xs text-ink-foreground/40">
            Illustrative map, not to scale
          </p>
        </Reveal>
        <div>
          <div className="mb-6 inline-flex rounded-full bg-muted p-1">
            {(Object.keys(CITIES) as City[]).map((k) => (
              <button
                key={k}
                onClick={() => setCity(k)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                  k === city ? "bg-ink text-ink-foreground" : "text-muted-foreground",
                )}
              >
                {k}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="rounded-3xl border border-border bg-card p-8"
            >
              <p className="flex items-center gap-2 text-sm text-primary-dark">
                <MapPin className="h-4 w-4" />
                {city}, {c.state}
              </p>
              <dl className="mt-6 grid gap-5">
                {[
                  ["Operations started", c.start],
                  ["Reported fleet", c.fleet],
                  ["Vehicle brands", c.mix],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-border pb-4">
                    <dt className="text-sm text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {city} fleet vehicles
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {FLEET.filter((f) => f.city === city).map((f) => (
                    <div
                      key={f.brand}
                      className="overflow-hidden rounded-xl border border-border bg-muted/50"
                    >
                      <img
                        src={f.image}
                        alt={f.alt}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                      <p className="truncate px-2.5 py-1.5 text-[11px] font-medium text-foreground">
                        {f.brand}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

export function Fleet() {
  const [city, setCity] = useState<"All" | City>("All");
  const [cat, setCat] = useState<"All" | "Passenger EV" | "Commercial / Fleet EV">("All");
  const list = FLEET.filter(
    (f) => (city === "All" || f.city === city) && (cat === "All" || f.category === cat),
  );
  const total = list.reduce((a, f) => a + f.count, 0);
  const Pill = ({
    on,
    onClick,
    children,
  }: {
    on: boolean;
    onClick: () => void;
    children: string;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        on
          ? "border-turquoise bg-turquoise/15 text-turquoise"
          : "border-ink-foreground/15 text-ink-foreground/70 hover:border-ink-foreground/40",
      )}
    >
      {children}
    </button>
  );
  return (
    <Section id="fleet" dark>
      <Heading
        dark
        eyebrow="Our Fleet"
        title={
          <>
            A multi-brand <span className="text-brand">electric fleet.</span>
          </>
        }
        sub="Vehicle counts reported in January 2026. These are historical figures, not live availability."
      />
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {(["All", "Hyderabad", "Bangalore"] as const).map((c) => (
          <Pill key={c} on={city === c} onClick={() => setCity(c)}>
            {c}
          </Pill>
        ))}
        <span className="mx-2 h-6 w-px bg-ink-foreground/15" />
        {(["All", "Passenger EV", "Commercial / Fleet EV"] as const).map((c) => (
          <Pill key={c} on={cat === c} onClick={() => setCat(c)}>
            {c === "All" ? "All types" : c}
          </Pill>
        ))}
        <span className="ml-auto font-display text-lg">
          Showing <span className="text-turquoise">{total}</span> vehicles
        </span>
      </div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((f) => (
            <motion.article
              layout
              key={f.brand + f.city}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group glass relative overflow-hidden rounded-3xl p-7 transition-colors hover:border-turquoise/50"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-turquoise/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-turquoise">{f.city}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{f.brand}</h3>
                </div>
                {f.category === "Passenger EV" ? (
                  <Car className="h-7 w-7 text-ink-foreground/40" />
                ) : (
                  <Truck className="h-7 w-7 text-ink-foreground/40" />
                )}
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-ink-foreground/10 bg-charcoal">
                <img
                  src={f.image}
                  alt={f.alt}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex items-end justify-between">
                <p className="font-display text-5xl font-bold">{f.count}</p>
                <div className="h-2 w-1/2 overflow-hidden rounded-full bg-ink-foreground/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(f.count / 26) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="h-full bg-brand"
                  />
                </div>
              </div>
              <p className="mt-1 text-sm text-ink-foreground/55">{f.category}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-8 flex items-center gap-2 text-sm text-ink-foreground/55">
        <ShieldCheck className="h-4 w-4 text-turquoise" />
        Combined reported fleet: 50 vehicles.
      </p>
    </Section>
  );
}
