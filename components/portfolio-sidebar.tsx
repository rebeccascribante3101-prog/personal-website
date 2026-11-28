"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export function PortfolioSidebar() {
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = portfolio.navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const viewportCenter = window.innerHeight * 0.4;
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              Math.abs(left.boundingClientRect.top - viewportCenter) -
              Math.abs(right.boundingClientRect.top - viewportCenter),
          )[0];

        if (currentSection) {
          setActiveHref(`#${currentSection.target.id}`);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <picture className="sidebar-wave-equation">
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet="/projects/wave-equation-still.png"
          />
          <Image
            alt=""
            height={322}
            src="/projects/wave-equation-transparent.webp"
            unoptimized
            width={540}
          />
        </picture>
        <a aria-label="Back to the top" href="#top">
          <h1 className="sidebar-name">{portfolio.name}</h1>
        </a>
        <p className="sidebar-role">{portfolio.role}</p>
        <p className="sidebar-specialties">
          {portfolio.specialties.join(" / ")}
        </p>

        <nav aria-label="Main navigation" className="sidebar-nav">
          {portfolio.navigation.map((item) => (
            <a
              aria-current={activeHref === item.href ? "location" : undefined}
              className={activeHref === item.href ? "is-active" : undefined}
              href={item.href}
              key={item.href}
              onClick={() => setActiveHref(item.href)}
            >
              {activeHref === item.href ? (
                <motion.span
                  aria-hidden="true"
                  className="sidebar-nav-indicator"
                  layoutId="sidebar-active-indicator"
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                />
              ) : null}
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div aria-label="Social links" className="sidebar-social">
        <a
          href={portfolio.contact.linkedin}
          rel="noreferrer"
          target="_blank"
        >
          LinkedIn
        </a>
        <a href={portfolio.contact.phoneHref}>Phone</a>
      </div>
    </aside>
  );
}
