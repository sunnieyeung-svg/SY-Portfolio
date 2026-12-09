import { FlowerBed } from "./flower-bed";
import styles from "./play.module.css";

export const metadata = { title: "Play" };

export default function PlayPage() {
  return (
    <section className={`play-section ${styles.sandbox}`} aria-labelledby="sandbox-title">
      <h1 id="sandbox-title">sandbox</h1>
      <FlowerBed />
    </section>
  );
}
