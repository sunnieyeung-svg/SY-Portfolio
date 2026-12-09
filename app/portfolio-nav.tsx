"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { BunbunPrompt } from "./bunbun-prompt";
import { getProjectOutline } from "./work/project-sections";
import { ProjectSidebar } from "./work/project-sidebar";

const sections = ["work", "about", "play"] as const;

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
          {!outline && <p className="pronunciation">[sun·ny]</p>}
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="portfolio-menu"
            aria-label={menuOpen ? "Collapse menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen
              ? <Image src="/images/menu-close.svg" alt="" width={38} height={26} />
              : <span aria-hidden="true" className="menu-bars" />}
          </button>
        </div>
        <div id="portfolio-menu" className="sidebar-body" hidden={!menuOpen}>
          {outline ? <ProjectSidebar key={pathname} outline={outline} /> : (
            <>
              <div className="profile">
                <p className="profile-title">ui/ux &amp; brand designer</p>
                <p className="profile-location">New York, NY</p>
              </div>
              <nav className="primary-nav" aria-label="Main navigation">
                {sections.map(section => {
                  const active = activeSection === section;
                  return <Link key={section} href={`/${section}`} aria-current={active ? "page" : undefined}>
                    {active && <Image src="/images/active-dot.svg" alt="" width={11} height={11} />}
                    {section}
                  </Link>;
                })}
                <a className="mobile-bunbun-link" href="#ask-bunbun">bunbun</a>
              </nav>
            </>
          )}
        </div>
        <div className="chat-dock" id="ask-bunbun" hidden={!siteMenuOpen || Boolean(outline)}>
          <BunbunPrompt />
        </div>
      </aside>
      <main id="main-content" className="main-content" tabIndex={-1}>{children}</main>
    </div>
  );
}
