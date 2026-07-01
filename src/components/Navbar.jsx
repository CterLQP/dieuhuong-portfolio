"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, t, changeLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("page-top");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Scrollspy
      const sections = ["folio", "skills", "cv", "contact"];
      const navHeight = 70;
      let current = "page-top";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= navHeight + 10) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    if (targetId === "page-top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        const navHeight = document.querySelector(".navbar")?.offsetHeight || 70;
        const top = el.getBoundingClientRect().top + window.scrollY - navHeight + 1;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { key: "nav_projects", href: "folio" },
    { key: "nav_skills", href: "skills" },
    { key: "nav_education", href: "cv" },
    { key: "nav_contact", href: "contact" },
  ];

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <div className="navbar-inner">
          <a
            href="#page-top"
            className="navbar-brand"
            onClick={(e) => scrollTo(e, "page-top")}
          >
            {t.brand_name}
          </a>

          {/* Mobile toggle */}
          <button
            className="navbar-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>

          {/* Nav links */}
          <div className={`navbar-collapse${isOpen ? " open" : ""}`}>
            <div className="navbar-right">
              <ul className="navbar-nav">
                {navLinks.map((link) => (
                  <li
                    key={link.key}
                    className={activeSection === link.href ? "active" : ""}
                  >
                    <a
                      href={`#${link.href}`}
                      onClick={(e) => scrollTo(e, link.href)}
                    >
                      {t[link.key]}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="lang-switcher">
                {["fr", "en", "vi"].map((l) => (
                  <button
                    key={l}
                    className={`lang-btn${lang === l ? " active" : ""}`}
                    onClick={() => changeLanguage(l)}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
