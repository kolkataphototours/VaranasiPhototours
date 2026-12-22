"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/data/site";

// The most specific link wins, so /tours-workshops/fixers highlights Fixers only.
const findActive = (pathname) =>
  navLinks
    .filter(({ href }) =>
      href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

const Nav = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = findActive(pathname);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="logo">
        <img src="/images/logo/varanasi-photo-tours-mark.svg" alt="" width={1016} height={350} />
        {site.name}
      </Link>
      <button
        type="button"
        className={`nav-toggle ${open ? "open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav aria-label="Main">
        <ul id="site-nav" className={`nav-links ${open ? "open" : ""}`}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={active === href ? "active" : ""}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={`nav-overlay ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
    </header>
  );
};

export default Nav;
