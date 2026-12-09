"use client";

import { useEffect, useRef } from "react";
import styles from "./nav-hover-dot.module.css";

function getNavTab(target: Element, event: PointerEvent, previous: HTMLElement | null) {
  const tab = target.closest<HTMLElement>(".primary-nav [data-pointer-tone]");
  if (tab || !previous) return tab;

  const nav = target.closest(".primary-nav");
  if (!nav || !nav.contains(previous)) return null;

  // Keep the dot on the navigation rail in the gaps between labels.
  const links = Array.from(nav.querySelectorAll<HTMLElement>("a[data-pointer-tone]"));
  let closest = previous;
  let distance = Infinity;
  for (const link of links) {
    const rect = link.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right + 22) continue;
    const offset = Math.abs(event.clientY - (rect.top + rect.height / 2));
    if (offset < distance && offset < 42) {
      closest = link;
      distance = offset;
    }
  }
  return distance === Infinity ? null : closest;
}

export function NavHoverDot() {
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = dotRef.current;
    const nav = cursor?.parentElement;
    if (!cursor || !nav) return;
    const dot = cursor;
    const navigation = nav;
    const supported = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previousTab: HTMLElement | null = null;
    let hop: Animation | undefined;

    function hide() {
      delete navigation.dataset.hoverDot;
      delete dot.dataset.visible;
      delete dot.dataset.travel;
      previousTab = null;
      hop?.cancel();
    }

    function move(event: PointerEvent) {
      if (!supported.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const tab = getNavTab(event.target, event, previousTab);
      const destination = tab?.querySelector(".nav-marker")?.getBoundingClientRect();
      if (!tab || !destination) {
        hide();
        return;
      }
      if (tab === previousTab) return;

      const bounds = navigation.getBoundingClientRect();
      dot.dataset.tone = tab.dataset.pointerTone;
      dot.style.setProperty("--dot-x", `${destination.left - bounds.left + destination.width / 2}px`);
      dot.style.setProperty("--dot-y", `${destination.top - bounds.top + destination.height / 2}px`);
      navigation.dataset.hoverDot = "on";
      dot.dataset.visible = "true";
      if (previousTab) dot.dataset.travel = "true";
      hop?.cancel();
      if (previousTab && !reduce.matches) {
        hop = dot.firstElementChild?.animate(
          [{ transform: "translateX(0) scale(1)" }, { transform: "translateX(-8px) scale(1.22)", offset: .42 }, { transform: "translateX(0) scale(1)" }],
          { duration: 270, easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
      }
      previousTab = tab;
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Tab" || event.key === "Escape") hide();
    }

    navigation.addEventListener("pointermove", move);
    navigation.addEventListener("pointerleave", hide);
    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    supported.addEventListener("change", hide);

    return () => {
      navigation.removeEventListener("pointermove", move);
      navigation.removeEventListener("pointerleave", hide);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      supported.removeEventListener("change", hide);
      hide();
    };
  }, []);

  return <span className={styles.dot} ref={dotRef} aria-hidden="true"><span /></span>;
}
