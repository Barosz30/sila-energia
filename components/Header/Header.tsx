"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_ITEMS, SITE } from "@/lib/site";
import "./Header.scss";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__brand" href="/" onClick={closeMenu}>
          <Image
            className="header__logo"
            src="/images/LogoSilownia.webp"
            alt=""
            width={56}
            height={56}
            priority
          />
          <span className="header__name">
            {SITE.name}
            <span>Myszyniec</span>
          </span>
        </Link>

        <nav className="header__nav" aria-label="Główne menu">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} className="header__link" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="btn btn--primary header__cta" href={`tel:${SITE.phoneHref}`}>
            Zadzwoń
          </a>
          <button
            type="button"
            className={`header__menu-btn${menuOpen ? " header__menu-btn--open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="header__menu-line" />
            <span className="header__menu-line" />
            <span className="header__menu-line" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`header__mobile-nav${menuOpen ? " header__mobile-nav--open" : ""}`}
        aria-label="Menu mobilne"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            className="header__mobile-link"
            href={`#${item.id}`}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a
          className="header__mobile-link"
          href={`tel:${SITE.phoneHref}`}
          onClick={closeMenu}
        >
          Tel. {SITE.phone}
        </a>
      </nav>
    </header>
  );
}
