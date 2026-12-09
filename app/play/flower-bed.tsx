"use client";

import { useState } from "react";
import styles from "./play.module.css";

const flowers = ["blue", "purple", "yellow", "purple", "yellow", "blue"] as const;
const bloomStage = 3;
const growthLabels = ["seed", "sprout", "bud", "bloom"];

export function FlowerBed() {
  const [growth, setGrowth] = useState<number[]>(() => flowers.map(() => 0));
  const [status, setStatus] = useState("");

  function water(index: number) {
    const next = Math.min(growth[index] + 1, bloomStage);
    if (growth[index] === next) return;
    setGrowth(previous => previous.map((stage, plot) => plot === index ? next : stage));
    setStatus(next === bloomStage ? `Flower ${index + 1} bloomed!` : `Plot ${index + 1} grew a ${growthLabels[next]}.`);
  }

  function reset() {
    setGrowth(flowers.map(() => 0));
    setStatus("Flower bed reset.");
  }

  return (
    <div className={styles.flowerBed}>
      <p className={styles.instructions} id="flower-instructions">Tap a plot to water it. Three drops to bloom.</p>
      <div className={styles.bed} role="group" aria-label="Flower bed" aria-describedby="flower-instructions">
        {flowers.map((color, index) => (
          <button type="button" key={index} className={styles.plot} data-flower={color} data-growth={growth[index]}
            aria-label={`Plot ${index + 1}: ${growthLabels[growth[index]]}. ${growth[index] < bloomStage ? "Water this plot" : "Fully grown"}`}
            aria-disabled={growth[index] === bloomStage} onClick={() => water(index)}>
            <span className={styles.plant} aria-hidden="true">
              <span className={styles.seed} />
              <span className={styles.stem} />
              <span className={styles.flower}><span /><span /><span /><span /><span className={styles.center} /></span>
              {growth[index] > 0 && <span key={growth[index]} className={styles.drop} />}
            </span>
          </button>
        ))}
      </div>
      <button className={styles.reset} type="button" onClick={reset} disabled={growth.every(stage => stage === 0)}>Reset bed</button>
      <p className="visually-hidden" role="status">{status}</p>
    </div>
  );
}
