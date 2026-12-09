import Image from "next/image";
import Link from "next/link";
import { films } from "./work/project-sections";

const projects = [
  {
    slug: "lush",
    title: "Lush website redesign",
    description: "Bringing Lush’s playful in-store experience to online shopping.",
    tags: ["ui design", "ux design"],
    image: "/images/lush/homepage-poster.jpg",
    action: "View case study",
  },
  ...films.map(({ slug, title, description, tags }) => ({
    slug,
    title,
    description,
    tags,
    image: `/media/projects/${slug}.webp`,
    action: "View project",
  })),
];

export function ProjectGrid({ motionOnly = false }: { motionOnly?: boolean }) {
  const selection = motionOnly ? projects.filter(project => project.tags.includes("motion design")) : projects;

  return (
    <div className="project-grid">
      {selection.map(({ slug, title, description, tags, image, action }, index) => (
        <Link href={`/work/${slug}`} key={slug} className="project-card" aria-labelledby={`project-title-${slug} project-action-${slug}`}>
          <div className="project-cover" data-cover={slug}>
            <Image src={image} alt="" fill loading={index < 2 ? "eager" : "lazy"} sizes="(max-width: 700px) calc(100vw - 36px), 38vw" />
          </div>
          <div className="project-card-copy">
            <div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <h2 id={`project-title-${slug}`}>{title}</h2>
            <p>{description}</p>
            <span className="project-action" id={`project-action-${slug}`}>
              {action} <span aria-hidden="true">↗</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
