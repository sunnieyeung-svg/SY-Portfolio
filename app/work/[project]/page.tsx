import Link from "next/link";
import { notFound } from "next/navigation";

const films = [
  { slug: "artechouse", title: "ARTECHOUSE", description: "A dynamic brand identity in motion.", film: "Animated logo" },
  { slug: "catnap", title: "CATNAP", description: "A kinetic typography and motion design project.", film: "Typeface film" },
  { slug: "tonys-chocolonely", title: "Tony’s Chocolonely", description: "An integrated campaign using AI-assisted design.", film: "Campaign film" },
];

export const dynamicParams = false;
export function generateStaticParams() { return films.map(({slug}) => ({ project: slug })); }
type FilmProps = { params: Promise<{ project: string }> };
async function findFilm({ params }: FilmProps) {
  const { project } = await params;
  return films.find(film => film.slug === project) ?? notFound();
}
export async function generateMetadata(props: FilmProps) { return { title: (await findFilm(props)).title }; }

export default async function ProjectFilmPage(props: FilmProps) {
  const { slug, title, description, film } = await findFilm(props);
  return <article className="project-film-page">
    <Link href="/work">← All work</Link>
    <h1>{title}</h1>
    <p>{description}</p>
    <video width={1280} height={720} controls playsInline preload="none" aria-label={title + " " + film}
      poster={`/media/projects/${slug}.webp`} src={`/media/projects/${slug}.mp4`} />
  </article>;
}
