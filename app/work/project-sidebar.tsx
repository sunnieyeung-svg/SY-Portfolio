"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { ProjectOutline } from "./project-sections";
import styles from "./project-sidebar.module.css";
import { ProjectSectionCopy } from "./project-section-copy";

export function ProjectSidebar({ outline }: { outline: ProjectOutline }) {
  const [activeId, setActiveId] = useState(outline.sections[0].id);
  const navRef = useRef<HTMLElement>(null);
  const pendingJump = useRef(0);

  useEffect(() => {
    const sidebar = navRef.current?.closest("aside");
    const main = document.getElementById("main-content");
    if (!main || !sidebar) return;
    let frame = 0;
    let lastMobileSection: string | undefined;

    function update() {
      const sidebarBottom = sidebar?.getBoundingClientRect().bottom ?? 0;
      const mobile = window.matchMedia("(max-width: 700px)").matches;
      const readingLine = mobile
        ? Math.max(60, sidebarBottom + 60)
        : Math.min(window.innerHeight * 0.28, 220);

      const current = outline.sections.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= readingLine;
      });

      const atBottom = window.scrollY > 0 &&
        document.documentElement.scrollHeight - window.scrollY - window.innerHeight <= 2;
      const last = outline.sections.at(-1);
      const lastInView = last && (document.getElementById(last.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight;
      const active = atBottom && lastInView ? last : current;
      const activeSection = (active ?? outline.sections[0]).id;
      setActiveId(activeSection);
      if (mobile && lastMobileSection !== activeSection) {
        lastMobileSection = activeSection;
        const notes = main?.querySelector<HTMLDetailsElement>(`[data-project-notes="${activeSection}"]`);
        if (notes) notes.open = true;
      }
      if (!mobile) lastMobileSection = undefined;
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(main);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    scheduleUpdate();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [outline]);

  useEffect(() => {
    const nav = navRef.current;
    const activeLink = nav?.querySelector('[aria-current="location"]');
    if (!nav || !activeLink) return;
    if (window.matchMedia("(max-width: 700px)").matches) {
      nav.scrollTop = 0;
      return;
    }
    const linkTop = activeLink.getBoundingClientRect().top;
    const navTop = nav.getBoundingClientRect().top;
    if (linkTop < navTop || linkTop + 45 > navTop + nav.clientHeight) {
      nav.scrollTop += linkTop - navTop;
    }
  }, [activeId]);

  useEffect(() => () => cancelAnimationFrame(pendingJump.current), []);

  function jump(event: MouseEvent<HTMLAnchorElement>, anchorId: string, sectionId = anchorId) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const anchor = document.getElementById(anchorId);
    if (!anchor) return;

    setActiveId(sectionId);
    cancelAnimationFrame(pendingJump.current);
    // Let the native link set the fragment and history first, then align to the sticky sidebar.
    pendingJump.current = requestAnimationFrame(() => {
      pendingJump.current = requestAnimationFrame(() => {
        if (window.location.hash === `#${anchorId}`) anchor.scrollIntoView({ block: "start" });
      });
    });
  }

  return (
    <>
      <div className={styles.identity}>
        <div className={styles.tags}>{outline.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <p>{outline.title}</p>
      </div>
      <nav ref={navRef} aria-label="Project sections" className={styles.sections}>
        {outline.sections.map(section => {
          const { id, label, links } = section;
          const active = activeId === id;
          const detailsId = `project-sidebar-${id}`;

          return (
            <div className={styles.item} key={id}>
              <a className={styles.sectionLink} href={`#${id}`} onClick={event => jump(event, id)}
                aria-current={active ? "location" : undefined} aria-expanded={active} aria-controls={detailsId}>
                {active && <Image src="/images/project-sidebar-dot.svg" width={11} height={11} alt="" />}
                {label}
              </a>
              <div className={styles.details} id={detailsId} data-expanded={active} inert={!active}>
                <div className={styles.detailsClip}>
                  <div className={styles.copy}>
                    <ProjectSectionCopy section={section} />
                    {links && (
                      <ul>
                        {links.map(link => (
                          <li key={link.id}>
                            <a href={`#${link.id}`} onClick={event => jump(event, link.id, id)}>{link.label}</a>
                            {link.description && <p>{link.description}</p>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className={styles.mobileLinks} data-visible={activeId === "solutions"}>
          {outline.sections.find(section => section.id === "solutions")?.links?.map(link => (
            <a key={link.id} href={`#${link.id}`} onClick={event => jump(event, link.id, "solutions")}>{link.label}</a>
          ))}
        </div>
      </nav>
      <div className={styles.actions}>
        <a href={`#${outline.action.id}`} className={styles.outlineButton}
          onClick={event => jump(event, outline.action.id, outline.action.sectionId)}>{outline.action.label}</a>
      </div>
    </>
  );
}
