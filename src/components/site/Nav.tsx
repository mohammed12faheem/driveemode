import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png.asset.json";
import { NAV } from "./data";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-xl border border-border bg-card p-1", className)}>
      <img src={logo.url} alt="DriveeMode logo" width={40} height={40} className="h-9 w-9 object-contain" />
    </span>
  );
}

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", solid || open ? "bg-ink/85 backdrop-blur-xl border-b border-ink-foreground/10" : "bg-transparent")}>
      <motion.div style={{ scaleX: x }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" />
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-3 text-ink-foreground">
          <Logo />
          <span className="font-display text-lg font-bold tracking-wider">DRIVEE<span className="text-turquoise">MODE</span></span>
        </a>
        <ul className="hidden items-center gap-5 xl:flex">
          {NAV.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className="text-sm text-ink-foreground/75 transition-colors hover:text-turquoise">{n.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105 sm:inline-flex">Contact Us</a>
          <button onClick={() => setOpen(!open)} className="rounded-full p-2 text-ink-foreground xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 xl:hidden">
            {NAV.map((n, i) => (
              <motion.li key={n.id} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                <a onClick={() => setOpen(false)} href={`#${n.id}`} className="block border-b border-ink-foreground/10 py-3.5 font-display text-xl text-ink-foreground">{n.label}</a>
              </motion.li>
            ))}
            <li className="py-5"><a onClick={() => setOpen(false)} href="#contact" className="block rounded-full bg-brand py-3 text-center font-semibold text-primary-foreground">Contact Us</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Intro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShow(false), reduce ? 0 : 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0, transition: { duration: 0.6 } }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink" aria-hidden>
          <motion.img src={logo.url} alt="" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="h-28 w-28 rounded-3xl bg-card p-2 shadow-glow" />
          <div className="mt-8 h-0.5 w-40 overflow-hidden rounded bg-ink-foreground/10">
            <motion.div initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 1.4, ease: "easeInOut" }} className="h-full bg-brand" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
