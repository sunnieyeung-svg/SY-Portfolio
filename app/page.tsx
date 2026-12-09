import { ProjectGrid } from "./project-grid";

export default function Home() {
  return (
    <div id="home" className="homepage">
      <header className="home-intro">
        <h1>hi! im sunnie :)</h1>
        <p>i believe design<br />should be intuitive<br />and funnnnnn</p>
      </header>
      <section id="work" className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title">Featured works</h2>
        <ProjectGrid featured />
      </section>
    </div>
  );
}
