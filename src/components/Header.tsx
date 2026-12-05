"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/portfolio/Logo";
import { PfIcon } from "@/components/portfolio/PfIcon";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks, profile } from "@/resources/portfolio";

export const Header = () => {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // highlight the section currently in view (home page only)
  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  return (
    <header className={`pf-nav ${scrolled || open ? "is-scrolled" : ""}`}>
      <div className="pf-nav-inner">
        <Link href="/" className="pf-brand" aria-label="Home">
          <Logo size={34} />
          <span className="pf-brand-name">{profile.shortName}</span>
        </Link>

        <nav className="pf-links" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              className={active === l.id ? "is-active" : ""}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="pf-nav-actions">
          <ThemeToggle />
          <a className="pf-btn pf-btn-sm pf-btn-primary pf-hide-sm" href={profile.cv} download>
            <PfIcon name="download" size={16} /> Resume
          </a>
          <button
            type="button"
            className="pf-iconbtn pf-show-sm"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <PfIcon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <div className="pf-mobile-menu">
          {navLinks.map((l) => (
            <Link key={l.id} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href={profile.cv} download>
            Download resume
          </a>
        </div>
      )}
    </header>
  );
};
