"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import {
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

const links = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "COLLECTIONS", href: "/collections" },
  { name: "THE SCENT STUDIO", href: "/scent-studio" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* ANNOUNCEMENT BAR */}

      <div className="announcement">
        DISCOVER THE ART OF YOUR SIGNATURE SCENT
      </div>

      {/* MAIN NAVBAR */}

      <header className="site-header">

        {/* BRAND LOGO */}

        <Link
          href="/"
          className="brand-logo"
          onClick={() => setMenuOpen(false)}
        >
          ROSÉLLE<span>.</span>
        </Link>

        {/* NAVIGATION LINKS */}

        <nav
          id="main-navigation"
          className={`main-nav ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.name}
              className={
                pathname === link.href ? "active" : ""
              }
              aria-current={
                pathname === link.href ? "page" : undefined
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* NAVIGATION ACTIONS */}

        <div className="nav-actions">

          {/* ENQUIRY BUTTON */}

          <Link
            href="/contact"
            className="nav-enquiry-btn"
            onClick={() => setMenuOpen(false)}
          >
            ENQUIRE NOW

            <ArrowRight
              size={15}
              strokeWidth={1.5}
            />
          </Link>

          {/* MOBILE MENU */}

          <button
            type="button"
            className="mobile-toggle"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>

        </div>

      </header>
    </>
  );
}