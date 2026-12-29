"use client";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { site } from "@/config/site.config";
import { Button, Logo } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastY = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - lastY.current) < 6 && y > 80) return;
      setHidden(y > lastY.current && y > 80);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);
  const top = (e: React.MouseEvent<HTMLAnchorElement>) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0 }); };
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-30 transition-transform duration-300 has-[:focus-visible]:translate-y-0 motion-reduce:transition-none ${hidden ? "-translate-y-[120%]" : ""} ${solid ? "bg-primary/95 shadow-soft backdrop-blur" : ""}`}>
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href="#top" onClick={top} aria-label={site.name} className="shrink-0"><Logo /></a>
          <nav aria-label="Main" className="shadow-soft hidden rounded-full bg-primary/95 px-12 py-5 lg:flex">
            {site.nav.map((n) => <a key={n.href} href={n.href} className="border-r border-white/40 px-6 py-1 text-white/80 last:border-0 hover:text-white">{n.label}</a>)}
          </nav>
          <div className="hidden lg:block"><Button href={site.cta.href} variant="book" className="px-10 text-lg">{site.cta.book}</Button></div>
          <button aria-label="Open menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)} className="shadow-soft grid size-12 place-items-center rounded-full bg-primary text-2xl text-white lg:hidden"><FiMenu aria-hidden /></button>
        </div>
      </header>
      <div id="drawer" role="dialog" aria-modal="true" aria-label="Menu" inert={!open} className={`fixed inset-0 z-50 overflow-clip lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-overlay/60 transition-opacity duration-300 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-y-0 right-0 flex w-[min(22rem,86vw)] flex-col overflow-y-auto overscroll-contain bg-primary p-6 text-white shadow-2xl transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <Logo />
            <button ref={closeRef} aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-12 place-items-center rounded-full border border-white/30 text-2xl"><FiX aria-hidden /></button>
          </div>
          <nav aria-label="Mobile" className="mt-10 grow">
            {site.nav.map((n) => <a key={n.href} href={n.href} onClick={n.href === "#top" ? top : () => setOpen(false)} className="block border-b border-white/15 py-4 text-2xl font-bold">{n.label}</a>)}
          </nav>
          <Button href={site.cta.href} variant="book" onClick={() => setOpen(false)} className="w-full">{site.cta.book}</Button>
          <p className="mt-6 text-center text-white/75"><a href={`tel:${site.phone.replace(/\D/g, "")}`}>{site.phone}</a></p>
        </div>
      </div>
    </>
  );
}
