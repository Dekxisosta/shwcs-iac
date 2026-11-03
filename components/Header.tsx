"use client";

import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/data";

const LINKS: [string, string][] = [
  ["#services", "Services"],
  ["#dentists", "Dentists"],
  ["#journey", "Your visit"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header ref={headerRef} className={open ? "open" : undefined}>
      <div className="bar">
        <a className="logo" href="#top">
          Ivory <span>&amp;</span> Co.
        </a>
        <nav
          aria-label="Main"
          id="mainNav"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a className="phone nav-phone" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>
        </nav>
        <a className="phone bar-phone" href={PHONE_HREF}>
          {PHONE_DISPLAY}
        </a>
        <a className="btn bar-cta" href="#appointment">
          <span className="lg">Request appointment</span>
          <span className="sm">Request</span>
        </a>
        <button
          ref={burgerRef}
          type="button"
          className="burger"
          id="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mainNav"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((o) => !o);
          }}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
