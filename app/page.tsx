import { ProjectGrid } from "./project-grid";
import { HomeIntro } from "./home-intro";

export default function Home() {
  return (
    <div id="home" className="homepage">
      <HomeIntro />
      <section id="work" className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title">Featured works</h2>
        <ProjectGrid featured />
      </section>
    </div>
  );
}
