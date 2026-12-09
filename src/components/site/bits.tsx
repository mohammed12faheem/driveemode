import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", prefix = "", className }: { to: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setVal(to); return; }
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref} className={className}>{prefix}{val.toLocaleString("en-IN")}{suffix}</span>;
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean | undefined }) {
  return (
    <p className={cn("mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em]", dark ? "text-turquoise" : "text-primary-dark")}>
      <span className="h-px w-8 bg-current" />{children}
    </p>
  );
}

export function Heading({ eyebrow, title, sub, dark, center }: { eyebrow: string; title: ReactNode; sub?: ReactNode; dark?: boolean | undefined; center?: boolean | undefined }) {
  return (
    <Reveal className={cn("mb-14 max-w-3xl", center && "mx-auto text-center")}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={cn("text-4xl font-bold leading-[1.05] md:text-5xl lg:text-6xl", dark ? "text-ink-foreground" : "text-foreground")}>{title}</h2>
      {sub && <p className={cn("mt-6 text-lg leading-relaxed", dark ? "text-ink-foreground/65" : "text-muted-foreground")}>{sub}</p>}
    </Reveal>
  );
}

export function Tag({ children, tone = "live" }: { children: ReactNode; tone?: "live" | "planned" | "note" }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider",
      tone === "live" && "bg-turquoise/15 text-turquoise",
      tone === "planned" && "bg-electric/15 text-electric",
      tone === "note" && "bg-muted text-muted-foreground")}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />{children}
    </span>
  );
}

export const Section = ({ id, dark, children, className }: { id?: string; dark?: boolean; children: ReactNode; className?: string }) => (
  <section id={id} className={cn("relative scroll-mt-20 overflow-hidden py-24 md:py-32", dark ? "bg-ink text-ink-foreground" : "bg-background", className)}>
    <div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div>
  </section>
);
