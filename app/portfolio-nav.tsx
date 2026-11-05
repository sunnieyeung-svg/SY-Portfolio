"use client";

import { useEffect, useState } from "react";

const sections = ["work", "about", "play"] as const;

export function PortfolioNav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const midpoint = window.scrollY + window.innerHeight * 0.45;
      const current = [...sections].reverse().find((id) => {
        const section = document.getElementById(id);
        return section && section.offsetTop <= midpoint;
      });
      setActive(current ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="primary-nav" aria-label="Main navigation">
      {sections.map((id) => (
        <a className={active === id ? "active" : ""} href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}>{id}</a>
      ))}
    </nav>
  );
}
