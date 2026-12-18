"use client";
import { useEffect, useState } from "react";
import { site } from "@/config/site.config";
import { Button } from "./ui";

/* Mobile action bar: appears only after the hero, so the first screen stays clean. */
export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div inert={!show} className={`shadow-soft fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 bg-bg p-3 transition-transform duration-300 motion-reduce:transition-none sm:hidden ${show ? "" : "translate-y-full"}`}>
      <Button href={`tel:${site.phone.replace(/\D/g, "")}`}>Call</Button>
      <Button href={site.cta.href} variant="book">{site.cta.book}</Button>
    </div>
  );
}
