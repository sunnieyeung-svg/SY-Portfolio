"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { BunbunPrompt } from "./bunbun-prompt";
import { NavHoverDot } from "./nav-hover-dot";
import { getProjectOutline } from "./work/project-sections";
import { ProjectSidebar } from "./work/project-sidebar";

const sections = [
  { name: "work", dot: "/images/active-dot.svg" },
  { name: "about", dot: "/images/about-dot.svg" },
  { name: "play", dot: "/images/play-dot.svg" },
] as const;

export function PortfolioLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [siteMenuOpen, setSiteMenuOpen] = useState(true);
  const [projectMenuOpen, setProjectMenuOpen] = useState(true);
  const outline = useMemo(() => getProjectOutline(pathname), [pathname]);
  const menuOpen = outline ? projectMenuOpen : siteMenuOpen;
  const setMenuOpen = outline ? setProjectMenuOpen : setSiteMenuOpen;
  const activeSection = pathname.split("/")[1];

  return (
    <div className="portfolio-layout" data-home={pathname === "/"} data-open={menuOpen} data-project={Boolean(outline)}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className="sidebar" aria-label={outline ? "Project sidebar" : "Portfolio sidebar"}>
        <div className="sidebar-heading">
          <Link className="brand" href="/" aria-label="Sunnie Yeung, home">
            <Image src={outline ? "/images/project-sidebar-logo.svg" : "/images/logo.svg"} alt="Sunnie" width={193} height={49} preload />
          </Link>
          {outline
            ? <Link className="project-back" href="/work"><span aria-hidden="true">←</span> All work</Link>
            : <p className="pronunciation">[sun·ny]</p>}
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="portfolio-menu"
            aria-label={menuOpen ? "Collapse menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
            <span aria-hidden="true" className="menu-glyph"><span /><span /></span>
          </button>
        </div>
        <div id="portfolio-menu" className="sidebar-body" inert={!menuOpen}>
          {outline ? <ProjectSidebar key={pathname} outline={outline} /> : (
            <div className="site-menu-content">
              <div className="profile">
                <p className="profile-title">ui/ux &amp; brand designer</p>
                <p className="profile-location">New York, NY</p>
              </div>
              <nav className="primary-nav" aria-label="Main navigation">
                <NavHoverDot key={activeSection} />
                {sections.map(({ name, dot }) => {
                  const active = activeSection === name;
                  return <Link key={name} href={`/${name}`} data-pointer-tone={name} aria-current={active ? "page" : undefined}>
                    <Image className="nav-marker" src={dot} alt="" width={11} height={11} />
                    {name}
                  </Link>;
                })}
                <a className="mobile-bunbun-link" href="#ask-bunbun">bunbun</a>
              </nav>
            </div>
          )}
        </div>
        <div className="chat-dock" id="ask-bunbun" hidden={Boolean(outline)} inert={!siteMenuOpen}>
          <div className="chat-motion"><BunbunPrompt /></div>
        </div>
      </aside>
      <main id="main-content" className="main-content" tabIndex={-1}>{children}</main>
    </div>
  );
}
