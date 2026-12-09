import { notFound } from "next/navigation";

import { films, getProjectOutline } from "../project-sections";
import { MobileProjectNotes } from "../project-section-copy";

export const dynamicParams = false;
export function generateStaticParams() { return films.map(({slug}) => ({ project: slug })); }
type FilmProps = { params: Promise<{ project: string }> };
async function findFilm({ params }: FilmProps) {
  const { project } = await params;
  return films.find(film => film.slug === project) ?? notFound();
}
export async function generateMetadata(props: FilmProps) { return { title: (await findFilm(props)).title }; }

export default async function ProjectFilmPage(props: FilmProps) {
  const { slug, title, film } = await findFilm(props);
  const outline = getProjectOutline(`/work/${slug}`);
  return <article className="project-film-page">
    <header id="overview">
      <h1>{title}</h1>
      {outline && <MobileProjectNotes section={outline.sections[0]} />}
    </header>
    <video id="film" width={1280} height={720} controls playsInline preload="none" aria-label={title + " " + film}
      poster={`/media/projects/${slug}.webp`} src={`/media/projects/${slug}.mp4`} />
  </article>;
}
