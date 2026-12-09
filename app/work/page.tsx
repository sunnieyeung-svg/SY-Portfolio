import { ProjectGrid } from "../project-grid";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <section className="work-section" aria-labelledby="work-title">
      <h1 className="visually-hidden" id="work-title">Selected work</h1>
      <ProjectGrid />
    </section>
  );
}
