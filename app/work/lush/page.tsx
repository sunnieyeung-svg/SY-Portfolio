import type { Metadata } from "next";
import Image from "next/image";
import styles from "./lush.module.css";
import { lushOutline } from "../project-sections";
import { MobileProjectNotes } from "../project-section-copy";

export const metadata: Metadata = {
  title: "Lush Website Redesign — Sunnie Yeung",
  description: "A 15-week UI/UX and art direction project exploring how to bring Lush’s playful in-store experience to its website.",
};

const assets = "/images/lush";
const [overview, research, solutions, designSystem, takeaways] = lushOutline.sections;
function ProjectFilm({ file, label, poster }: { file: string; label: string; poster?: string }) {
  return (
    <video
      className={styles.film}
      data-prototype={file === "prototype"}
      src={`${assets}/${file}.mp4`}
      poster={`${assets}/${poster ?? `${file}-poster.jpg`}`}
      width={1280}
      height={file === "prototype" ? 826 : 720}
      aria-label={label}
      controls
      playsInline
      preload="none"
    />
  );
}

function Artwork({ file, alt, width, height }: { file: string; alt: string; width: number; height: number }) {
  const src = `${assets}/${file}`;
  return (
    <a className={styles.artwork} href={src} aria-label={`View full-size artwork: ${alt}`}>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 700px) 100vw, 70vw" />
    </a>
  );
}

export default function LushCaseStudy() {
  return (
    <article className={styles.study}>
      <header id="overview" className={styles.header}>
        <p className={styles.kicker}>Case study</p>
        <h1>Lush website redesign</h1>
        <MobileProjectNotes section={overview} />
      </header>

      <ProjectFilm file="overview" label="Lush website redesign overview" />
      <section id="research" className={styles.section}>
        <header><h2>Research &amp; Direction</h2><p className={styles.caption}>Moodboard</p></header>
        <MobileProjectNotes section={research} />
        <Artwork file="moodboard.png" alt="Lush moodboard with neon organic shapes and two brand archetypes, the Innocent and the Outlaw" width={989} height={475} />
      </section>

      <section id="solutions" className={styles.section}>
        <h2>Solutions</h2>
        <MobileProjectNotes section={solutions} />
        <div id="homepage" className={styles.description}>
          <h3>Homepage</h3>
        </div>
        <ProjectFilm file="homepage" label="Homepage and shopping navigation walkthrough" />
        <div id="mega-menu" className={styles.description}>
          <h3>Mega Menu</h3>
        </div>
        <div className={styles.pair}>
          <Artwork file="menu-1.png" alt="Lush mega menu showing product categories with illustrated tiles" width={1089} height={643} />
          <Artwork file="menu-2.png" alt="Second view of the redesigned Lush mega menu" width={1440} height={850} />
        </div>
        <div className={styles.description} id="product-cards">
          <h3>New Product Cards</h3>
        </div>
        <div className={styles.productPair}>
          <ProjectFilm file="product-cards" label="Lush product card interaction and ingredient details" />
          <Artwork file="product-cards.png" alt="Blue and green bath product card studies" width={1200} height={1200} />
        </div>
        <div id="bath-bomb-lab" className={styles.description}>
          <h3>Bath Bomb Lab</h3>
        </div>
        <ProjectFilm file="bath-bomb-lab" label="Bath Bomb Lab concept film" />
        <div id="prototype" className={styles.labPair}>
          <Artwork file="product-cards.png" alt="Bath product artwork accompanying the Bath Bomb Lab prototype" width={1200} height={1200} />
          <div>
            <p className={styles.caption}>Figma Make prototype walkthrough</p>
            <ProjectFilm file="prototype" label="Bath Bomb Lab prototype walkthrough" poster="lab-highlight.png" />
          </div>
        </div>
      </section>

      <section id="design-system" className={styles.section}>
        <header><h2>Design System</h2><p className={styles.caption}>Visual identity + UI components</p></header>
        <MobileProjectNotes section={designSystem} />
        <Artwork file="design-system.png" alt="Lush design system showing Permanent Marker and Inter typography, colors, product cards, shopping buttons and icons" width={1088} height={547} />
        <Image className={styles.graphics} src={`${assets}/graphic-samples.svg`} alt="Colorful gradient illustrations of Lush products and bath bombs" width={1030} height={142} />
      </section>

      <section id="takeaways" className={styles.section}>
        <h2>Takeaways</h2>
        <MobileProjectNotes section={takeaways} />
      </section>
    </article>
  );
}
