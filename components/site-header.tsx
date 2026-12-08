"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "certificates",
  "gallery",
  "contact",
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/#home" className="brand" aria-label="Domingo Ancog, home">
          <Image src="/icon.svg" alt="" width={28} height={28} className="brand-logo" />
          <span>
            Domingo<span className="brand-period">.</span>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav
          id="main-navigation"
          className={menuOpen ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {sections.map((section) => {
            const active = pathname === "/" && activeSection === section;
            return (
              <Link
                key={section}
                href={`${pathname === "/" ? "" : "/"}#${section}`}
                className={active ? "active" : undefined}
                aria-current={active ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-cosmos" aria-hidden="true">
                  <svg className="nav-constellation" viewBox="0 0 100 60" preserveAspectRatio="none">
                    <path d="M 3 18 L 12 5 L 29 8 M 72 51 L 88 55 L 97 42" />
                    <circle cx="3" cy="18" r="0.8" />
                    <circle cx="12" cy="5" r="1.2" />
                    <circle cx="29" cy="8" r="0.8" />
                    <circle cx="72" cy="51" r="0.8" />
                    <circle cx="88" cy="55" r="1.2" />
                    <circle cx="97" cy="42" r="0.8" />
                  </svg>
                  <span className="nav-comet">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
