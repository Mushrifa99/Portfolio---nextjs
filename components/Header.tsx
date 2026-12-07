"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS, type SectionId } from "@/lib/data";
import SectionLink from "./SectionLink";

type Props = {
  active: SectionId;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

export default function Header({ active, menuOpen, setMenuOpen }: Props) {
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  /* Close the mobile menu when clicking outside of it */
  useEffect(() => {
    if (!menuOpen) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [menuOpen, setMenuOpen]);

  return (
    <header className="header">
      <div className="container nav-container">
        {/* Logo */}
        <SectionLink to="home" className="logo">
          <span>M</span>
          MUSHRIFA
        </SectionLink>

        {/* Mobile Menu Button */}
        <button
          ref={buttonRef}
          className="mobile-menu-btn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? "fas fa-xmark" : "fas fa-bars"}></i>
        </button>

        {/* Navigation */}
        <nav ref={menuRef} className={`nav-menu${menuOpen ? " open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <SectionLink
              key={link.id}
              to={link.id}
              className={`nav-link${active === link.id ? " active" : ""}`}
            >
              {link.label}
            </SectionLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
