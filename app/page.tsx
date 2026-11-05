import Image from "next/image";
import { BunbunPrompt } from "./bunbun-prompt";
import { PortfolioNav } from "./portfolio-nav";

const projects = [
  { title: "LUSH", tags: ["ui design", "ux design", "branding"] },
  { title: "ARTECHOUSE", tags: ["dynamic branding", "motion design"] },
  { title: "CATNAP", tags: ["kinetic typography", "motion design"] },
  { title: "TONY’S CHOCOLONEY", tags: ["integrated campaign", "ai assisted design"] },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="portfolio-layout">
        <aside className="sidebar">
          <a className="brand" href="#home" aria-label="Sunnie, home">
            <Image src="/images/logo.svg" alt="Sunnie" width={193} height={49} priority />
          </a>
          <p className="pronunciation">[sun·ny]</p>
          <div className="profile">
            <p className="profile-title">ui/ux &amp; brand designer</p>
            <p className="profile-location">New York, NY</p>
          </div>
          <PortfolioNav />
          <BunbunPrompt />
          <footer className="sidebar-footer">
            <p>Get in touch</p>
            <a href="mailto:s.yeungx@gmail.com">s.yeungx@gmail.com</a>
            <a href="https://www.linkedin.com/in/sunnie-yeung" target="_blank" rel="noopener noreferrer">linkedin.com/in/sunnie-yeung</a>
          </footer>
        </aside>
        <main id="main-content" className="main-content">
          <section id="home" className="hero" aria-labelledby="hero-title">
            <h1 id="hero-title" className="hero-title">
              i believe design<br />should be intuitive<br />and funnnnnn
            </h1>
          </section>
          <section id="work" className="work-section" aria-label="Selected work">
            <div className="project-grid">
              {projects.map((project) => (
                <a className="project-card" href={`mailto:s.yeungx@gmail.com?subject=${encodeURIComponent(`I'd like to learn about ${project.title}`)}`} key={project.title} aria-label={`Ask Sunnie about ${project.title}`}>
                  <h2>{project.title === "TONY’S CHOCOLONEY" ? <>TONY’S<br />CHOCOLONEY</> : project.title}</h2>
                  <Image className="project-arrow" src="/images/project-arrow.svg" alt="" width={43} height={82} />
                  <span className="project-tags">{project.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}</span>
                </a>
              ))}
            </div>
          </section>
          <section id="about" className="content-section" aria-labelledby="about-title">
            <div className="section-copy">
              <p className="eyebrow">02 / about</p>
              <h2 id="about-title">a little about me</h2>
              <p>I&apos;m Sunnie, a New York based UI/UX and brand designer studying Advertising and Digital Design at FIT. I bring an empathetic perspective to design, thinking about how people experience and understand what I make.</p>
              <p>I&apos;m drawn to design with personality, purpose, and a little motion.</p>
            </div>
          </section>
          <section id="play" className="content-section" aria-labelledby="play-title">
            <div className="section-copy">
              <p className="eyebrow">03 / play</p>
              <h2 id="play-title">curiosity in motion</h2>
              <p>Experiments in motion, visual storytelling, and the ideas that make everyday experiences more fun.</p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
