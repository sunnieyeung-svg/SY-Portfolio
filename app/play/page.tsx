import { ProjectGrid } from "../project-grid";

export const metadata = { title: "Play" };

export default function PlayPage() {
  return (
    <section className="play-section">
      <h1>curiosity in motion</h1>
      <p>Experiments in motion, visual storytelling, and the ideas that make everyday experiences more fun.</p>
      <ProjectGrid motionOnly />
    </section>
  );
}
