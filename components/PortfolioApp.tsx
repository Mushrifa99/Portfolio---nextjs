"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { NAV_LINKS, type SectionId } from "@/lib/data";
import { NavContext } from "./NavContext";
import Header from "./Header";
import Footer from "./Footer";
import Lightbox from "./Lightbox";
import Home from "./sections/Home";
import About from "./sections/About";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import WhyMe from "./sections/WhyMe";
import Contact from "./sections/Contact";

const VALID_IDS = NAV_LINKS.map((link) => link.id) as string[];

const isSectionId = (value: string): value is SectionId => VALID_IDS.includes(value);

export default function PortfolioApp() {
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  /* SHOW SECTION */
  const showSection = useCallback((id: SectionId, replaceHistory = false) => {
    setActive(id);
    setMenuOpen(false);

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (window.location.hash !== `#${id}`) {
      if (replaceHistory) {
        history.replaceState(null, "", `#${id}`);
      } else {
        history.pushState(null, "", `#${id}`);
      }
    }
  }, []);

  /* INITIAL SECTION + BROWSER BACK / FORWARD */
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.replace("#", "");
      return isSectionId(hash) ? hash : "home";
    };

    showSection(fromHash(), true);

    const onPopState = () => showSection(fromHash(), true);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [showSection]);

  /* REVEAL ANIMATION DELAY (staggered per section) */
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".page-section").forEach((section) => {
      section.querySelectorAll<HTMLElement>(".reveal").forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 0.05, 0.35)}s`;
      });
    });
  }, []);

  const closeLightbox = useCallback(() => setLightboxSrc(null), []);

  const navValue = useMemo(
    () => ({
      go: (id: SectionId) => showSection(id),
      openImage: (src: string) => setLightboxSrc(src),
    }),
    [showSection],
  );

  return (
    <NavContext.Provider value={navValue}>
      {/* Background Effects */}
      <div className="page-background">
        <div className="background-orb orb-one"></div>
        <div className="background-orb orb-two"></div>
        <div className="background-grid"></div>
      </div>

      <Header active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <Home active={active === "home"} />
        <About active={active === "about"} />
        <Services active={active === "services"} />
        <Skills active={active === "skills"} />
        <Projects active={active === "projects"} />
        <WhyMe active={active === "why"} />
        <Contact active={active === "contact"} />
      </main>

      <Footer />

      <Lightbox src={lightboxSrc} onClose={closeLightbox} />
    </NavContext.Provider>
  );
}
