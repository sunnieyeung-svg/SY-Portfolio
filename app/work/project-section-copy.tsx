import type { ProjectSection } from "./project-sections";
import styles from "./project-sidebar.module.css";

export function ProjectSectionCopy({ section }: { section: ProjectSection }) {
  return (
    <>
      {section.title && <h3>{section.title}</h3>}
      {section.notes?.map(note => (
        <p key={note.text}>{note.label && <strong>{note.label}</strong>}{note.text}</p>
      ))}
      {section.facts && (
        <dl className={styles.facts}>
          {section.facts.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
        </dl>
      )}
    </>
  );
}

export function MobileProjectNotes({ section }: { section: ProjectSection; }) {
  if (!section.title && !section.notes?.length && !section.links?.some(link => link.description)) return null;

  return (
    <details className={styles.mobileNotes} data-project-notes={section.id} open={section.id === "overview"}>
      <summary>{section.label} notes</summary>
      <div className={styles.copy}>
        <ProjectSectionCopy section={section} />
        {section.links?.filter(link => link.description).map(link => (
          <p key={link.id}><a href={`#${link.id}`}>{link.label}</a> {link.description}</p>
        ))}
      </div>
    </details>
  );
}
