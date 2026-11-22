import Link from "next/link";
import { cambridge9709 } from "@/lib/curriculum-routes";

export function CurriculumRoutes({ courses }: { courses: readonly { slug: string }[] }) {
  const available = new Set(courses.map(course => course.slug));
  return <details className="card" id="exam-routes">
    <summary>Choose your 9709 exam route</summary>
    <p>Cambridge Mathematics · {cambridge9709.examYears.join("–")} · <a href={cambridge9709.syllabusUrl + "#page=11"}>Syllabus and exam routes ↗</a></p>
    <ul className="stack">{cambridge9709.routes.map(route => (
      <li key={route.name}>
        <strong>{route.name}</strong>
        <ul>{route.papers.map(number => {
          const paper = cambridge9709.components[number];
          const label = `Paper ${number} · ${paper.name} (${paper.label})`;
          return <li key={number}>{available.has(paper.slug)
            ? <Link href={"/courses/" + paper.slug} prefetch={false}>{label} →</Link>
            : <>{label} · Dedicated course unavailable</>}</li>;
        })}</ul>
        {"detail" in route && <p>{route.detail} {"preparation" in route &&
          <Link href={route.preparation}>Open the Paper 6 diagnostic →</Link>}</p>}
      </li>
    ))}</ul>
  </details>;
}
