import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardList,
  Car,
  Cpu,
  KeyRound,
  LayoutDashboard,
  Lock,
  MapPin,
  Navigation,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Heading, Reveal, Section, Tag } from "./bits";
import { buildFluctuationSeries, CALC, RATES, inr } from "./data";
import { cn } from "@/lib/utils";

const FLOW = [
  "Buying Vehicles",
  "Registering Vehicles",
  "Assigning Drivers",
  "Daily Leasing",
  "GPS Tracking",
  "Vehicle Maintenance",
  "Collecting Lease Payments",
];

export function Business() {
  const [qty, setQty] = useState(CALC.map((c) => c.qty));
  const [util, setUtil] = useState(100);
  const [opsPct, setOpsPct] = useState(22);
  const [maintPct, setMaintPct] = useState(8);
  const [collectionPct, setCollectionPct] = useState(95);
  const [fluctuationPct, setFluctuationPct] = useState(12);
  const [activeMonthIdx, setActiveMonthIdx] = useState(11);

  const totalSelected = qty.reduce((sum, n) => sum + n, 0);
  const activeVehicles = Math.round(totalSelected * (util / 100));
  const daily = CALC.reduce((a, c, i) => a + c.rate * (qty[i] ?? 0), 0) * (util / 100);
  const monthlyIncome = Math.round(daily * 30);
  const operatingExpenses = Math.round(monthlyIncome * (opsPct / 100));
  const maintenanceExpenses = Math.round(monthlyIncome * (maintPct / 100));
  const collections = Math.round(monthlyIncome * (collectionPct / 100));
  const netIncome = collections - operatingExpenses - maintenanceExpenses;

  const series = buildFluctuationSeries({
    monthlyGross: monthlyIncome,
    opsPct,
    maintPct,
    collectionPct,
    fluctuationPct,
  });
  const lowMonth = series.reduce((min, m) => (m.net < min.net ? m : min), series[0]!);
  const peakMonth = series.reduce((max, m) => (m.net > max.net ? m : max), series[0]!);
  const avgNet = Math.round(series.reduce((sum, m) => sum + m.net, 0) / series.length);
  const maxBar = Math.max(...series.map((m) => Math.max(m.collections, m.expenses)), 1);
  const inspected = series[activeMonthIdx] ?? series[0]!;

  const metrics = [
    {
      label: "Estimated monthly income",
      value: inr(monthlyIncome),
      note: `30-day gross billing at ${util}% use`,
      highlight: false,
    },
    {
      label: "Vehicles in use",
      value: `${activeVehicles} / ${totalSelected}`,
      note: `${util}% of rated fleet (50 total fleet)`,
      highlight: false,
    },
    {
      label: "Operating expenses",
      value: inr(operatingExpenses),
      note: `${opsPct}% driver ops, hub & admin`,
      highlight: false,
    },
    {
      label: "Maintenance expenses",
      value: inr(maintenanceExpenses),
      note: `${maintPct}% scheduled service reserve`,
      highlight: false,
    },
    {
      label: "Collections",
      value: inr(collections),
      note: `${collectionPct}% collection efficiency`,
      highlight: false,
    },
    {
      label: "Income after operating costs",
      value: inr(netIncome),
      note: "Collections minus ops & maintenance",
      highlight: true,
    },
  ];

  return (
    <Section id="business">
      <Heading
        eyebrow="Business Model"
        title={
          <>
            How Our <span className="text-brand">Daily Leasing Works.</span>
          </>
        }
      />
      <Reveal>
        <ol className="flex flex-wrap items-center gap-3">
          {FLOW.map((f, i) => (
            <li key={f} className="flex items-center gap-3">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
              >
                <span className="mr-2 text-primary-dark">{String(i + 1).padStart(2, "0")}</span>
                {f}
              </motion.span>
              {i < FLOW.length - 1 && <span className="text-primary-dark">→</span>}
            </li>
          ))}
        </ol>
      </Reveal>
      <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h3 className="mb-5 text-2xl font-semibold">Daily lease rates</h3>
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            {RATES.map((r) => (
              <div
                key={r.vehicle + r.rate}
                className="flex items-center justify-between border-b border-border px-6 py-5 last:border-0"
              >
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {r.city}
                  </p>
                  <p className="font-semibold">
                    {r.vehicle}{" "}
                    <span className="font-normal text-muted-foreground">· {r.note}</span>
                  </p>
                </div>
                <p className="font-display text-2xl font-bold text-primary-dark">{inr(r.rate)}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-ink p-7 text-ink-foreground md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-2xl font-semibold">Example Lease Income</h3>
              <Tag tone="planned">Illustrative</Tag>
            </div>
            <div className="mt-6 grid gap-4">
              {CALC.map((c, i) => (
                <label
                  key={c.label}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4"
                >
                  <span className="min-w-0">
                    <span className="block font-medium">
                      {c.label} × {inr(c.rate)}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={c.qty}
                      value={qty[i]}
                      onChange={(e) => setQty(qty.map((q, j) => (j === i ? +e.target.value : q)))}
                      className="mt-2 w-full accent-turquoise"
                      aria-label={`${c.label} vehicles leased`}
                    />
                  </span>
                  <span className="text-right font-display text-lg">
                    {qty[i]} → {inr(c.rate * (qty[i] ?? 0))}
                  </span>
                </label>
              ))}
              <label className="mt-2 block">
                <span className="flex justify-between text-sm text-ink-foreground/70">
                  <span>Vehicles in use (assumed)</span>
                  <span>{util}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={util}
                  onChange={(e) => setUtil(+e.target.value)}
                  className="mt-2 w-full accent-turquoise"
                  aria-label="Vehicles in use (assumed)"
                />
              </label>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="glass rounded-2xl p-5">
                <p className="text-sm text-ink-foreground/60">Per day</p>
                <p className="font-display text-3xl font-bold text-turquoise">
                  {inr(Math.round(daily))}
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <p className="text-sm text-ink-foreground/60">30-day estimate</p>
                <p className="font-display text-3xl font-bold text-turquoise">
                  {inr(monthlyIncome)}
                </p>
              </div>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-ink-foreground/50">
              Defaults (13 Citroën ë-C3, 3 BYD e6, 26 Tata Xpres-T EV at 100%) give ₹61,100/day and
              ₹18,33,000 over 30 days, assuming every listed vehicle is leased every day. Hyderabad
              Tata Xpres-T EV and MG ZS EV vehicles are excluded because their rates were not
              supplied. This is theoretical capacity, not actual collected revenue or profit.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">Calculated Monthly Breakdown</h3>
              <p className="text-sm text-muted-foreground">
                Live estimates derived from the lease calculator above and adjustable cost
                assumptions.
              </p>
            </div>
            <Tag tone="planned">Live Model</Tag>
          </div>
          <div className="mt-6 grid gap-4 rounded-2xl bg-muted/60 p-4 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="flex justify-between font-medium">
                <span>Operating expenses</span>
                <span className="text-primary-dark">{opsPct}%</span>
              </span>
              <input
                type="range"
                min={5}
                max={45}
                value={opsPct}
                onChange={(e) => setOpsPct(+e.target.value)}
                className="mt-2 w-full accent-turquoise"
                aria-label="Operating expenses percentage"
              />
            </label>
            <label className="block text-sm">
              <span className="flex justify-between font-medium">
                <span>Maintenance reserve</span>
                <span className="text-primary-dark">{maintPct}%</span>
              </span>
              <input
                type="range"
                min={2}
                max={25}
                value={maintPct}
                onChange={(e) => setMaintPct(+e.target.value)}
                className="mt-2 w-full accent-turquoise"
                aria-label="Maintenance expenses percentage"
              />
            </label>
            <label className="block text-sm">
              <span className="flex justify-between font-medium">
                <span>Collection efficiency</span>
                <span className="text-primary-dark">{collectionPct}%</span>
              </span>
              <input
                type="range"
                min={70}
                max={100}
                value={collectionPct}
                onChange={(e) => setCollectionPct(+e.target.value)}
                className="mt-2 w-full accent-turquoise"
                aria-label="Collection efficiency percentage"
              />
            </label>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((m) => (
              <div
                key={m.label}
                className={cn(
                  "rounded-2xl border p-5 transition-colors",
                  m.highlight ? "border-primary bg-accent" : "border-border bg-background",
                )}
              >
                <p className="text-sm text-muted-foreground">{m.label}</p>
                <p
                  className={cn(
                    "mt-1 font-display text-2xl font-bold",
                    m.highlight ? "text-primary-dark" : "text-foreground",
                  )}
                >
                  {m.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary-dark" />
                <h3 className="text-xl font-semibold">Monthly Revenue & Expense Fluctuation</h3>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Explore how seasonal demand swings, monsoon dips, and peak months affect collections
                and net income.
              </p>
            </div>
            <label className="w-full max-w-xs text-sm">
              <span className="flex justify-between font-medium">
                <span>Demand fluctuation</span>
                <span className="text-primary-dark">±{fluctuationPct}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={30}
                value={fluctuationPct}
                onChange={(e) => setFluctuationPct(+e.target.value)}
                className="mt-2 w-full accent-turquoise"
                aria-label="Monthly demand fluctuation percentage"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Low month ({lowMonth.month})
              </p>
              <p className="mt-1 font-display text-xl font-bold">{inr(lowMonth.net)}</p>
              <p className="text-xs text-muted-foreground">
                {lowMonth.variancePct >= 0 ? "+" : ""}
                {lowMonth.variancePct}% revenue variance
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                12-month average net
              </p>
              <p className="mt-1 font-display text-xl font-bold text-primary-dark">{inr(avgNet)}</p>
              <p className="text-xs text-muted-foreground">After ops & maintenance</p>
            </div>
            <div className="rounded-2xl border border-primary/50 bg-accent p-4">
              <p className="text-xs uppercase tracking-wider text-primary-dark">
                Peak month ({peakMonth.month})
              </p>
              <p className="mt-1 font-display text-xl font-bold text-primary-dark">
                {inr(peakMonth.net)}
              </p>
              <p className="text-xs text-muted-foreground">
                {peakMonth.variancePct >= 0 ? "+" : ""}
                {peakMonth.variancePct}% revenue variance
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-background p-4 md:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-turquoise/30" />
                  Collections
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-brand" />
                  Net income
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-foreground/20" />
                  Total expenses
                </span>
              </div>
              <span>Click or hover a month to inspect</span>
            </div>

            <div
              className="grid grid-cols-12 items-end gap-1.5 sm:gap-3"
              role="group"
              aria-label="12-month fluctuation chart"
            >
              {series.map((m, idx) => {
                const colH = Math.max(6, Math.round((m.collections / maxBar) * 100));
                const netH = Math.max(0, Math.round((Math.max(0, m.net) / maxBar) * 100));
                const expH = Math.max(4, Math.round((m.expenses / maxBar) * 100));
                const isSelected = idx === activeMonthIdx;
                return (
                  <button
                    key={m.month}
                    type="button"
                    onClick={() => setActiveMonthIdx(idx)}
                    onMouseEnter={() => setActiveMonthIdx(idx)}
                    aria-label={`${m.month}: Net ${inr(m.net)}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "group flex flex-col items-center rounded-xl p-1 transition-colors focus:outline-hidden",
                      isSelected ? "bg-accent ring-1 ring-primary" : "hover:bg-muted/70",
                    )}
                  >
                    <div className="flex h-40 w-full items-end justify-center gap-0.5 sm:gap-1">
                      <div className="relative flex h-full w-1/2 items-end overflow-hidden rounded-t-md bg-muted">
                        <motion.div
                          initial={false}
                          animate={{ height: `${colH}%` }}
                          transition={{ duration: 0.35 }}
                          className="w-full rounded-t-md bg-turquoise/30"
                        />
                        <motion.div
                          initial={false}
                          animate={{ height: `${netH}%` }}
                          transition={{ duration: 0.35 }}
                          className={cn(
                            "absolute bottom-0 left-0 right-0 rounded-t-md",
                            m.net < 0 ? "bg-destructive" : "bg-brand",
                          )}
                        />
                      </div>
                      <div className="flex h-full w-1/3 items-end overflow-hidden rounded-t-md bg-muted/60">
                        <motion.div
                          initial={false}
                          animate={{ height: `${expH}%` }}
                          transition={{ duration: 0.35 }}
                          className="w-full rounded-t-md bg-foreground/25"
                        />
                      </div>
                    </div>
                    <span
                      className={cn(
                        "mt-2 text-[11px] font-medium",
                        isSelected ? "text-primary-dark font-semibold" : "text-muted-foreground",
                      )}
                    >
                      {m.month}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-5">
              <div>
                <p className="text-xs text-muted-foreground">Selected month</p>
                <p className="font-display text-lg font-bold">
                  {inspected.month} ({inspected.variancePct >= 0 ? "+" : ""}
                  {inspected.variancePct}%)
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Gross billed</p>
                <p className="font-display text-lg font-semibold">{inr(inspected.gross)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Collections</p>
                <p className="font-display text-lg font-semibold">{inr(inspected.collections)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ops + maint.</p>
                <p className="font-display text-lg font-semibold">{inr(inspected.expenses)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Net income</p>
                <p
                  className={cn(
                    "font-display text-lg font-bold",
                    inspected.net < 0 ? "text-destructive" : "text-primary-dark",
                  )}
                >
                  {inr(inspected.net)}
                </p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Model estimates combine supplied daily rates with illustrative operating, maintenance,
            collection, and seasonal fluctuation assumptions until verified actuals are available.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

const MODULES = [
  {
    icon: Smartphone,
    t: "Driver Application",
    d: "Drivers see their assigned vehicle, lease package, vehicle information and service updates, and can report issues.",
    s: "live",
  },
  {
    icon: LayoutDashboard,
    t: "Admin Dashboard",
    d: "Fleet management in view of vehicles, cities, drivers, leases, vehicle status and service alerts.",
    s: "live",
  },
  {
    icon: MapPin,
    t: "GPS Vehicle Tracking",
    d: "Location visibility and fleet distribution for vehicles fitted with supported tracking devices.",
    s: "live",
  },
  {
    icon: Lock,
    t: "Remote Vehicle Security",
    d: "Approved staff can remotely prevent a vehicle from being used, only where supported hardware and safety checks allow it.",
    s: "partial",
  },
  {
    icon: Wrench,
    t: "Service Management",
    d: "Scheduled maintenance, repair status, service history and downtime records.",
    s: "live",
  },
  {
    icon: BarChart3,
    t: "Fleet Analytics",
    d: "Reports on vehicles in use, lease payments and fleet performance.",
    s: "planned",
  },
] as const;
const statusTag = (s: string) =>
  s === "live" ? (
    <Tag>Implemented</Tag>
  ) : s === "partial" ? (
    <Tag tone="note">Where supported</Tag>
  ) : (
    <Tag tone="planned">Planned</Tag>
  );

export function Technology() {
  const [open, setOpen] = useState<number | null>(null);
  const R = 200;
  const m = open === null ? null : MODULES[open];
  return (
    <Section id="technology" dark className="grid-lines">
      <Heading
        dark
        center
        eyebrow="Our Technology"
        title={
          <>
            Tools to Manage <span className="text-brand">Vehicles & Drivers.</span>
          </>
        }
        sub="Driver, tracking and maintenance tools. Feature availability still needs confirmation from the DriveeMode team."
      />
      <div className="relative mx-auto aspect-square w-full max-w-[560px]">
        <svg viewBox="-280 -280 560 560" className="absolute inset-0 h-full w-full" aria-hidden>
          {MODULES.map((_, i) => {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            return (
              <line
                key={i}
                x1={0}
                y1={0}
                x2={Math.cos(a) * R}
                y2={Math.sin(a) * R}
                className="animate-dash stroke-turquoise/60"
                strokeWidth={1.5}
              />
            );
          })}
          <circle r={R} className="fill-none stroke-ink-foreground/10" />
        </svg>
        <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-center shadow-glow md:h-40 md:w-40">
          <div>
            <Cpu className="mx-auto h-8 w-8" />
            <p className="mt-1 font-display text-sm font-bold leading-tight">
              DriveeMode
              <br />
              Control Platform
            </p>
          </div>
        </div>
        {MODULES.map((mod, i) => {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          return (
            <button
              key={mod.t}
              onClick={() => setOpen(i)}
              style={{
                left: `${50 + ((Math.cos(a) * R) / 560) * 100}%`,
                top: `${50 + ((Math.sin(a) * R) / 560) * 100}%`,
                animationDelay: `${i * 0.5}s`,
              }}
              className={cn(
                "animate-floaty glass absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl p-3 text-center transition-colors hover:border-turquoise md:w-32",
                open === i && "border-turquoise",
              )}
            >
              <mod.icon className="h-6 w-6 text-turquoise" />
              <span className="text-[11px] font-semibold leading-tight md:text-xs">{mod.t}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {m && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass relative mx-auto mt-10 max-w-2xl rounded-3xl p-7"
            role="dialog"
            aria-label={m.t}
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 text-ink-foreground/60"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <m.icon className="h-8 w-8 text-turquoise" />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-semibold">{m.t}</h3>
              {statusTag(m.s)}
            </div>
            <p className="mt-3 text-ink-foreground/70">{m.d}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

const SCREENS = [
  { t: "Driver login", icon: User, rows: ["Mobile number", "OTP verification"] },
  { t: "Vehicle assignment", icon: Car, rows: ["Citroën ë-C3 · TS 00 XX 0000", "Assigned today"] },
  { t: "Lease & package", icon: ClipboardList, rows: ["250 km package", "₹1,600 / day"] },
  { t: "Issue reporting", icon: AlertTriangle, rows: ["Tyre pressure low", "Photo attached"] },
  { t: "Service updates", icon: Wrench, rows: ["Service due in 3 days", "Slot confirmed"] },
];

export function DriverApp() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % SCREENS.length), 3200);
    return () => clearInterval(t);
  }, [auto]);
  const s = SCREENS[i] ?? SCREENS[0]!;
  return (
    <Section id="driver-app">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <Heading
            eyebrow="Driver Application"
            title={
              <>
                Everything a driver needs, <span className="text-brand">in one app.</span>
              </>
            }
          />
          <ol className="grid gap-2">
            {SCREENS.map((sc, j) => (
              <li key={sc.t}>
                <button
                  onClick={() => {
                    setI(j);
                    setAuto(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-colors",
                    j === i ? "bg-accent" : "hover:bg-muted",
                  )}
                >
                  <sc.icon
                    className={cn(
                      "h-5 w-5",
                      j === i ? "text-primary-dark" : "text-muted-foreground",
                    )}
                  />
                  <span className="font-medium">{sc.t}</span>
                </button>
              </li>
            ))}
          </ol>
          <button
            onClick={() => setAuto(!auto)}
            className="mt-4 text-sm text-primary-dark underline"
          >
            {auto ? "Pause slideshow" : "Play slideshow"}
          </button>
        </div>
        <Reveal className="relative mx-auto">
          <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-turquoise/20 blur-3xl" />
          <div className="h-[560px] w-[280px] rounded-[3rem] border-[10px] border-charcoal bg-ink p-4 shadow-glow">
            <div className="mx-auto mb-5 h-5 w-24 rounded-full bg-charcoal" />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                className="text-ink-foreground"
              >
                <p className="text-xs text-turquoise">DriveeMode Driver</p>
                <h4 className="mt-1 text-xl font-semibold">{s.t}</h4>
                <div className="mt-6 grid place-items-center rounded-2xl bg-brand py-10">
                  <s.icon className="h-12 w-12" />
                </div>
                {s.rows.map((r) => (
                  <div key={r} className="glass mt-3 rounded-xl p-3 text-sm">
                    {r}
                  </div>
                ))}
                <div className="mt-6 rounded-full bg-turquoise py-3 text-center text-sm font-semibold text-ink">
                  Continue
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Sample app screens, not the actual live app.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Dashboard() {
  const [tab, setTab] = useState<"Overview" | "Vehicles" | "Service">("Overview");
  const vehicles = [
    ["TS-01", "Citroën ë-C3", "Hyderabad", "Deployed"],
    ["KA-07", "Tata Xpres-T EV", "Bangalore", "Deployed"],
    ["TS-12", "BYD e6", "Hyderabad", "Available"],
    ["KA-19", "Tata Xpres-T EV", "Bangalore", "In service"],
  ];
  return (
    <Section id="dashboard" dark>
      <Heading
        dark
        eyebrow="Admin Dashboard"
        title={
          <>
            Fleet management in <span className="text-brand">one place.</span>
          </>
        }
        sub="See vehicles, drivers, lease details and service alerts together."
      />
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-ink-foreground/10 bg-charcoal shadow-glow">
          <div className="flex items-center justify-between gap-3 border-b border-ink-foreground/10 px-5 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-ink-foreground/20" />
              <span className="h-3 w-3 rounded-full bg-ink-foreground/20" />
              <span className="h-3 w-3 rounded-full bg-ink-foreground/20" />
            </div>
            <Tag tone="planned">Illustrative dashboard · sample data</Tag>
          </div>
          <div className="grid md:grid-cols-[200px_1fr]">
            <aside className="flex gap-1 border-b border-ink-foreground/10 p-3 md:flex-col md:border-b-0 md:border-r">
              {(["Overview", "Vehicles", "Service"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-left text-sm",
                    tab === t
                      ? "bg-turquoise/15 text-turquoise"
                      : "text-ink-foreground/60 hover:text-ink-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </aside>
            <div className="min-h-[340px] p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {tab === "Overview" && (
                    <div className="grid gap-4">
                      <div className="grid gap-4 sm:grid-cols-4">
                        {[
                          ["Total vehicles", "—"],
                          ["Available", "—"],
                          ["Active deployments", "—"],
                          ["Service alerts", "—"],
                        ].map(([k, v]) => (
                          <div key={k} className="rounded-2xl bg-ink p-4">
                            <p className="text-xs text-ink-foreground/50">{k}</p>
                            <p className="mt-2 font-display text-3xl font-bold text-turquoise">
                              {v}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl bg-ink p-5">
                          <p className="text-sm text-ink-foreground/60">City-wise fleet (sample)</p>
                          {[
                            ["Hyderabad", 48],
                            ["Bangalore", 52],
                          ].map(([c, w]) => (
                            <div key={c} className="mt-4">
                              <p className="text-xs">{c}</p>
                              <div className="mt-1 h-2 rounded-full bg-ink-foreground/10">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${w}%` }}
                                  className="h-full rounded-full bg-brand"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="rounded-2xl bg-ink p-5">
                          <p className="text-sm text-ink-foreground/60">Revenue reporting</p>
                          <div className="mt-4 flex h-24 items-end gap-2">
                            {[40, 65, 50, 80, 70, 90, 60].map((h, j) => (
                              <motion.div
                                key={j}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: j * 0.05 }}
                                className="flex-1 rounded-t bg-turquoise/60"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {tab === "Vehicles" && (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-ink-foreground/50">
                          <th className="pb-3">ID</th>
                          <th>Vehicle</th>
                          <th>City</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vehicles.map((v) => (
                          <tr key={v[0]} className="border-t border-ink-foreground/10">
                            <td className="py-3">{v[0]}</td>
                            <td>{v[1]}</td>
                            <td>{v[2]}</td>
                            <td className="text-turquoise">{v[3]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {tab === "Service" && (
                    <ul className="grid gap-3">
                      {[
                        "Service due — TS-03",
                        "Breakdown logged — KA-11",
                        "Repair complete — TS-08",
                      ].map((a) => (
                        <li key={a} className="flex items-center gap-3 rounded-2xl bg-ink p-4">
                          <Bell className="h-4 w-4 text-turquoise" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function TrackingSecurity() {
  const pts = [
    [20, 30],
    [35, 55],
    [55, 40],
    [70, 65],
    [45, 75],
    [80, 25],
  ];
  const chain = [
    { i: Car, t: "Vehicle" },
    { i: KeyRound, t: "Authorized Admin" },
    { i: Cpu, t: "Control Platform" },
    { i: ShieldCheck, t: "Security Action" },
  ];
  return (
    <Section id="tracking">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative aspect-square overflow-hidden rounded-3xl bg-ink grid-lines">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
            <path
              d="M0 50 Q 30 40 50 55 T 100 45 M50 0 Q 45 50 60 100 M0 20 L100 80"
              className="fill-none stroke-ink-foreground/15"
              strokeWidth={1.5}
            />
            <polyline
              points={pts.map((p) => p.join(",")).join(" ")}
              className="animate-dash fill-none stroke-turquoise/70"
              strokeWidth={0.5}
            />
            {pts.map(([x, y], j) => (
              <g key={j}>
                <circle
                  cx={x}
                  cy={y}
                  r={2.5}
                  className="animate-ring fill-turquoise/50"
                  style={{ animationDelay: `${j * 0.3}s` }}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={1.4}
                  className={j === 3 ? "fill-electric" : "fill-turquoise"}
                />
              </g>
            ))}
          </svg>
          <div className="glass absolute bottom-4 left-4 right-4 flex flex-wrap gap-4 rounded-2xl p-4 text-xs text-ink-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-turquoise" />
              Moving / deployed
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-electric" />
              Available
            </span>
            <span className="ml-auto text-ink-foreground/50">Illustrative map</span>
          </div>
        </Reveal>
        <div>
          <Heading
            eyebrow="Live Vehicle Tracking"
            title={
              <>
                Every vehicle, <span className="text-brand">visible.</span>
              </>
            }
            sub="GPS helps our team see where vehicles are and whether they are moving or available. Tracking history is available only on supported vehicles."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Vehicle location markers",
              "Fleet distribution",
              "Vehicle status",
              "Movement visibility",
              "Vehicle availability",
              "Tracking history (where supported)",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-primary-dark" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div id="security" className="mt-28 rounded-[2rem] bg-ink p-8 text-ink-foreground md:p-14">
        <Heading
          dark
          eyebrow="Remote Vehicle Security"
          title={
            <>
              Vehicle Security. <span className="text-brand">Controlled Access.</span>
            </>
          }
          sub="Available on vehicles fitted with supported hardware. Not every fleet vehicle supports this capability."
        />
        <ol className="grid gap-4 md:grid-cols-4">
          {chain.map((c, j) => (
            <Reveal key={c.t} delay={j * 0.15}>
              <li className="glass relative rounded-2xl p-6 text-center">
                <c.i className="mx-auto h-8 w-8 text-turquoise" />
                <p className="mt-3 font-semibold">{c.t}</p>
                {j < 3 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-turquoise md:block">
                    →
                  </span>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            "Authorized access",
            "Controlled immobilization",
            "Safety checks",
            "Event monitoring",
            "Operational security",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full border border-ink-foreground/15 px-4 py-2 text-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Service() {
  const steps = [
    "Service Due",
    "Alert",
    "Inspection",
    "Repair",
    "Completion",
    "Available for Deployment",
  ];
  return (
    <Section id="service" dark className="grid-lines">
      <Heading
        dark
        eyebrow="Service & Maintenance"
        title={
          <>
            Planned maintenance, <span className="text-brand">less downtime.</span>
          </>
        }
        sub="Planned maintenance can help reduce avoidable downtime and improve fleet reliability."
      />
      <ol className="grid gap-3 md:grid-cols-6">
        {steps.map((s, j) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: j * 0.12 }}
            className={cn("rounded-2xl p-5", j === steps.length - 1 ? "bg-brand" : "glass")}
          >
            <p className="text-xs text-ink-foreground/60">Step {j + 1}</p>
            <p className="mt-2 font-semibold">{s}</p>
            {j === steps.length - 1 && <CheckCircle2 className="mt-3 h-5 w-5" />}
          </motion.li>
        ))}
      </ol>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          "Scheduled maintenance",
          "Upcoming service",
          "Service history",
          "Repair status",
          "Breakdown records",
          "Maintenance costs",
          "Vehicle downtime",
          "Service alerts",
        ].map((f) => (
          <div key={f} className="rounded-2xl border border-ink-foreground/10 p-5 text-sm">
            <Wrench className="mb-3 h-5 w-5 text-turquoise" />
            {f}
          </div>
        ))}
      </div>
    </Section>
  );
}
