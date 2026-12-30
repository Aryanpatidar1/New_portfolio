"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-poster${scrolled ? " scrolled" : ""}`}
      aria-label="Main navigation"
    >
      <a href="#home" className="logo" onClick={() => setOpen(false)}>
        ARYAN<span>.</span>
      </a>

      <div className="nav-pill">
        <span className="nav-pill-dot" aria-hidden="true" />
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>
      </div>

      <a className="nav-contact" href="#contact">
        LET&apos;S TALK <ArrowUpRight size={15} />
      </a>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="mobile-links">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-cta"
            onClick={() => setOpen(false)}
          >
            LET&apos;S TALK <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}
