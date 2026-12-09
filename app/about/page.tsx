import Image from "next/image";
import styles from "./about.module.css";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className={styles.about}>
      <header className={styles.heading}>
        <h1>A little about me!</h1>
        <a className={styles.resume} href="/sunnie-yeung-resume.pdf" download>
          <Image src="/images/about/download.svg" width={16} height={16} alt="" />
          Download Resume
        </a>
      </header>
      <div className={styles.bio}>
        <video className={styles.portrait} width={352} height={470} poster="/images/about/portrait.png"
          controls playsInline preload="none" aria-label="A short portrait video of Sunnie">
          <source src="/media/about-portrait.mp4" type="video/mp4" />
          <a href="/media/about-portrait.mp4">Watch Sunnie’s portrait video</a>
        </video>
        <div className={styles.copy}>
          <p>Hi, I’m Sunnie!</p>
          <p>I’m a New York-based designer who believes good design should be intentional, intuitive, and, most importantly, fun.</p>
          <p>My design journey wasn’t exactly linear. I started out studying psychology at Binghamton, but I’ve always been drawn to art, creativity, and understanding how people think. Eventually, that led me to study Advertising &amp; Digital Design at FIT, where I could bring those interests together.</p>
          <p>Growing up in upstate New York, there wasn’t much to do, so I spent a lot of my childhood playing games with my siblings. My brother introduced me to gaming, and somehow, we all survived sharing one computer. That’s probably where my love for multiplayer experiences and collaboration comes from.</p>
          <p>As a designer, I want to make people’s lives a little easier by creating accessible, enjoyable experiences without sacrificing personality.</p>
          <p>And as someone guilty of skipping tutorials, I design things to be intuitive so that you can get away with skipping them too.</p>
        </div>
      </div>
      <section id="interests" className={styles.interests} aria-labelledby="interest-title">
        <h2 id="interest-title">Current interests</h2>
        <div className={styles.interestRow} role="region" aria-label="Music and games" tabIndex={0}>
          <div className={styles.interest}>
            <h3>what am i listening to?</h3>
            <a className={styles.music} href="https://open.spotify.com/track/4Ilw2lD6z4WBqh65vUUZUf" target="_blank" rel="noreferrer">
              <Image src="/images/about/song.png" alt="" width={352} height={303} sizes="(max-width: 700px) 76vw, 24vw" />
              <span>my way <small>Olivia Rodrigo ↗</small></span>
            </a>
          </div>
          <div className={styles.interest}>
            <h3>what am i playing?</h3>
            <div className={styles.games}>
              <a href="https://overwatch.blizzard.com/" target="_blank" rel="noreferrer">
                <Image src="/images/about/overwatch.png" alt="" width={176} height={176} sizes="176px" />
                Overwatch ↗
              </a>
              <a href="https://teamfighttactics.leagueoflegends.com/" target="_blank" rel="noreferrer">
                <Image src="/images/about/tft.png" alt="" width={139} height={139} sizes="139px" />
                Teamfight Tactics ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className={styles.contact}>
        <h2>Get in touch</h2>
        <a href="mailto:s.yeungx@gmail.com">s.yeungx@gmail.com</a>
        <a href="https://www.linkedin.com/in/sunnie-yeung" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </footer>
    </article>
  );
}
