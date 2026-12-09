import Image from "next/image";
import Link from "next/link";

const projects = [
  { slug: "lush", title: "Lush", tags: ["ui design", "ux design"] },
  { slug: "artechouse", title: "Artechouse", tags: ["dynamic branding", "motion design"] },
  { slug: "catnap", title: "Catnap", tags: ["kinetic typography", "motion design"] },
  { slug: "tonys-chocolonely", title: "Tony’s Chocolonely", tags: ["integrated campaign", "ai assisted design"] },
];

export function ProjectGrid({ featured = false, motionOnly = false }: { featured?: boolean; motionOnly?: boolean }) {
  const selection = motionOnly ? projects.filter(project => project.tags.includes("motion design")) : projects;
  return (
    <div className="project-grid">
      {selection.map(({ slug, title, tags }) => (
        <Link href={`/work/${slug}`} key={slug} className="project-card">
          <h2>{title}</h2>
          <div className="project-card-foot">
            <Image className="project-arrow" src={featured ? "/images/featured-arrow.svg" : "/images/work-arrow.svg"} width={43} height={featured ? 68 : 78} alt="" />
            <span className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
