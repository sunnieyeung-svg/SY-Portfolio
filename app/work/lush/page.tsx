import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./lush.module.css";

export const metadata: Metadata = {
  title: "Lush Website Redesign — Sunnie Yeung",
  description: "A 15-week UI/UX and art direction project exploring how to bring Lush’s playful in-store experience to its website.",
};

const assets = "/images/lush";
const sections = [
  ["overview", "Overview"],
  ["research", "Research & Direction"],
  ["solutions", "Solutions"],
  ["design-system", "Design System"],
  ["takeaways", "Takeaways"],
] as const;

function ProjectFilm({ file, label, poster }: { file: string; label: string; poster?: string }) {
  return (
    <video
      className={styles.film}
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
        <Link className={styles.back} href="/work">← All work</Link>
        <p className={styles.kicker}>Case study</p>
        <h1>Lush website redesign</h1>
        <nav aria-label="Lush case study sections" className={styles.contents}>
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <ProjectFilm file="overview" label="Lush website redesign overview" />
      <dl className={styles.facts}>
        <div><dt>Timeline</dt><dd>15 weeks</dd></div>
        <div><dt>Role</dt><dd>UI/UX design<br />Art direction<br />Interaction design</dd></div>
        <div><dt>My team</dt><dd>Sunnie Yeung</dd></div>
        <div><dt>Tools</dt><dd>Adobe CC<br />Figma<br />Jitter</dd></div>
      </dl>

      <div className={styles.description}>
        <h2>Why redesign Lush?</h2>
        <div>
          <p>Lush’s store experience is playful and easy to explore, but its website can make finding products feel complicated.</p>
          <p>I wanted to make product discovery clearer while expressing more of the brand’s personality.</p>
        </div>
      </div>

      <section id="research" className={styles.section}>
        <header><h2>Research &amp; Direction</h2><p className={styles.caption}>Moodboard</p></header>
        <Artwork file="moodboard.png" alt="Lush moodboard with neon organic shapes and two brand archetypes, the Innocent and the Outlaw" width={989} height={475} />
        <p className={styles.bodyCopy}>Inspired by Lush’s mission to “leave the world lusher than we found it,” I explored an extraterrestrial art direction using vibrant colors, organic shapes, and playful graphics to reflect how otherworldly Lush’s products are.</p>
      </section>

      <section id="solutions" className={styles.section}>
        <h2>Solutions</h2>
        <div className={styles.description}>
          <h3>Homepage</h3>
          <p>The redesigned homepage balances direct shopping with brand discovery, helping users explore through categories, benefits, products, and interactive experiences.</p>
        </div>
        <ProjectFilm file="homepage" label="Homepage and shopping navigation walkthrough" />
        <div className={styles.description}>
          <h3>Mega Menu</h3>
          <p>A clearer mega menu organizes Lush’s large catalog into easier shopping paths while bringing product imagery into navigation.</p>
        </div>
        <div className={styles.pair}>
          <Artwork file="menu-1.png" alt="Lush mega menu showing product categories with illustrated tiles" width={1089} height={643} />
          <Artwork file="menu-2.png" alt="Second view of the redesigned Lush mega menu" width={1440} height={850} />
        </div>
        <div className={styles.description}>
          <h3>New Product Cards</h3>
          <p>The cards bring the product, its ingredients, price, and add-to-bag action into one view.</p>
        </div>
        <div className={styles.productPair}>
          <ProjectFilm file="product-cards" label="Lush product card interaction and ingredient details" />
          <Artwork file="product-cards.png" alt="Blue and green bath product card studies" width={1200} height={1200} />
        </div>
        <div className={styles.description}>
          <h3>Bath Bomb Lab</h3>
          <p>Bath Bomb Lab turns product customization into an interactive experience inspired by the experimentation of a Lush store.</p>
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
        <Artwork file="design-system.png" alt="Lush design system showing Permanent Marker and Inter typography, colors, product cards, shopping buttons and icons" width={1088} height={547} />
        <Image className={styles.graphics} src={`${assets}/graphic-samples.svg`} alt="Colorful gradient illustrations of Lush products and bath bombs" width={1030} height={142} />
      </section>

      <section id="takeaways" className={styles.section}>
        <h2>Takeaways</h2>
        <div className={styles.description}>
          <h3>Playful by nature, intentional by design.</h3>
          <p>The design system combines bold typography, vibrant colors, and organic shapes with clean and consistent UI components. This allows Lush’s personality to shine without getting in the way of the shopping experience.</p>
        </div>
      </section>
      <Link className={styles.back} href="/work">← All work</Link>
    </article>
  );
}
