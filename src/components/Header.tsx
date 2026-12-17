"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site.config";
import { Button, Photo } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) < 6 && y > 80) return;
      const down = y > lastY.current && y > 80;
      setHidden(down);
      if (down) setOpen(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none ${hidden ? "-translate-y-[120%]" : ""}`}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap relative flex items-center justify-between gap-3 pt-3">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            e.currentTarget.blur();
            setOpen(false);
            window.scrollTo({ top: 0 });
          }}
          aria-label={site.name}
          className="shadow-soft shrink-0 rounded-full bg-white p-2"
        >
          <Photo
            {...site.logo}
            priority
            className="size-16 rounded-full lg:size-28"
          />
        </a>
        <nav
          aria-label="Main"
          id="menu"
          className={`${open ? "flex" : "hidden"} shadow-soft absolute inset-x-0 top-full mt-2 flex-col rounded-3xl bg-primary/95 p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:rounded-full lg:px-12 lg:py-5`}
        >
          {site.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="px-6 py-2 text-white/80 hover:text-white lg:border-r lg:border-white/40 lg:py-1 lg:last:border-0"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden sm:block">
          <Button
            href={site.cta.href}
            variant="book"
            className="lg:px-10 lg:text-lg"
          >
            {site.cta.book}
          </Button>
        </div>
        <button
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="rounded-full bg-primary px-5 py-3 text-white lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
