"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/data";
import SectionLink from "./SectionLink";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <SectionLink to="home" className="logo">
            <span>M</span>
            MUSHRIFA
          </SectionLink>

          <p>
            DIPLOMA IN SOFTWARE ENGINEERING STUDENT
            <br />
            Software Engineering Student &amp; Full Stack Web Developer
          </p>
        </div>

        <div className="footer-links">
          {NAV_LINKS.map((link) => (
            <SectionLink key={link.id} to={link.id}>
              {link.label}
            </SectionLink>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; <span>{year}</span> Mushrifa. All Rights Reserved.
        </p>
        <p>Personal Portfolio Website</p>
      </div>
    </footer>
  );
}
