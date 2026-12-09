"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import styles from "./home-intro.module.css";

const greeting = "hi! im sunnie :)";
const lines = ["i believe design", "should be intuitive", "and funnnnnn"];
const colors = ["blue", "purple", "yellow"] as const;

function LetterLine({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, index) => (
        <span key={index} className={styles.word}>
          {Array.from(word, (character, position) => (
            <span data-letter="" key={position} className={styles.anchor}>
              <span className={styles.letter}>{character}</span>
            </span>
          ))}
          {index < words.length - 1 && "\u00a0"}
        </span>
      ))}
    </>
  );
}

export function HomeIntro() {
  const headingRef = useRef<HTMLElement>(null);
  const frameRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function follow(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const anchors = headingRef.current?.querySelectorAll<HTMLElement>("[data-letter]");
      if (!anchors) return;

      // Measure the stationary wrappers so transformed letters never affect the next frame.
      const bounds = Array.from(anchors, anchor => anchor.getBoundingClientRect());
      const radius = 112;

      anchors.forEach((anchor, index) => {
        const rect = bounds[index];
        const offsetX = rect.left + rect.width / 2 - clientX;
        const offsetY = rect.top + rect.height / 2 - clientY;
        const distance = Math.hypot(offsetX, offsetY);
        if (distance >= radius) {
          delete anchor.dataset.tint;
          return;
        }

        const proximity = 1 - distance / radius;
        const angle = Math.atan2(offsetY, offsetX) + (index % 2 === 0 ? .43 : -.43);
        const travel = 24 * proximity ** 1.45;
        const lift = (7 + (index % 4) * 2) * proximity;
        const rotation = (index % 2 === 0 ? 9 : -9) * proximity;
        const color = (index + Math.floor((clientX - bounds[0].left) / 42)) % colors.length;

        anchor.style.setProperty("--letter-x", `${Math.cos(angle) * travel}px`);
        anchor.style.setProperty("--letter-y", `${Math.sin(angle) * travel - lift}px`);
        anchor.style.setProperty("--letter-turn", `${rotation}deg`);
        anchor.dataset.tint = colors[(color + colors.length) % colors.length];
      });
    });
  }

  function settle() {
    cancelAnimationFrame(frameRef.current);
    headingRef.current?.querySelectorAll<HTMLElement>("[data-tint]").forEach(anchor => {
      delete anchor.dataset.tint;
    });
  }

  return (
    <header ref={headingRef} className="home-intro" onPointerMove={follow} onPointerLeave={settle}>
      <h1 className={styles.phrase}>
        <span className="visually-hidden">{greeting}</span>
        <span aria-hidden="true"><LetterLine text={greeting} /></span>
      </h1>
      <p className={styles.phrase}>
        <span className="visually-hidden">{lines.join(" ")}</span>
        <span aria-hidden="true">
          {lines.map((line, index) => <span key={line}>{index > 0 && <br />}<LetterLine text={line} /></span>)}
        </span>
      </p>
    </header>
  );
}
