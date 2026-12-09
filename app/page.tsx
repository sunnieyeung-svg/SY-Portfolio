import Link from "next/link";
import { ProjectGrid } from "./project-grid";

export default function Home() {
  return (
    <div id="home" className="homepage">
      <header className="home-intro">
        <p className="home-role">Sunnie Yeung <span aria-hidden="true">·</span> UI/UX &amp; brand designer</p>
        <h1>hi! i’m sunnie :)</h1>
        <p className="home-belief">i believe design should be intuitive and <span>funnnnnn.</span></p>
        <div className="home-links">
          <a className="home-work-link" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          <Link href="/about">A little about me <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      <section id="work" className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title" className="work-heading">Featured work</h2>
        <ProjectGrid />
      </section>
    </div>
  );
}
