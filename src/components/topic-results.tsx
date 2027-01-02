"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { type SearchIndex } from "@/lib/discovery-model";
import { findTopics } from "@/lib/topic-finder";
import { Button } from "./controls";
import { useLocale, useResource } from "./ui";

type Props = {
  query: string;
  index?: SearchIndex;
  searchHref: (all: boolean) => string;
  all?: boolean;
};

export default function TopicResults({ query, index, searchHref, all = false }: Props) {
  const { lang, t } = useLocale();
  const preview = !index;
  const { data, error, isLoading } = useResource<SearchIndex>(preview ? "learning/search-index" : null);
  const { items, selectedCourses } = index ?? data ?? {};
  const restricted = selectedCourses !== undefined && !all;
  const [expanded, setExpanded] = useState({ query, limit: 25 });
  const limit = preview ? 4 : expanded.query === query ? expanded.limit : 25;
  const results = useMemo(() => items ? findTopics(items, query, restricted, lang) : [],
    [items, query, restricted, lang]);
  // Keep the exact search on Back without pushing a history entry for each keystroke.
  function rememberQuery() {
    const url = new URL(window.location.href);
    url.searchParams.set("q", query.trim());
    window.history.replaceState(window.history.state, "", url);
  }

  if (preview && !query.trim()) return null;
  if (isLoading) return <p role="status">Searching…</p>;
  if (error) return <p role="alert">Preview unavailable. <Link href={searchHref(false)}>Open search results</Link></p>;
  if (restricted && !selectedCourses.length) return <p>Choose <Link href="/student#my-courses">your courses</Link> or <Link href={searchHref(true)} onClick={rememberQuery}>search all courses</Link>.</p>;
  if (!query.trim()) return <p>{t("Попробуйте Year 7 symmetry или FP1 6.1.", "Try Year 7 symmetry or FP1 6.1.")}</p>;

  return <section className="discovery-results" aria-labelledby="results-title">
    <div className="discovery-total">
      <h2 id="results-title" aria-live="polite">{t(`Найдено: ${results.length}`, `${results.length} ${results.length === 1 ? "result" : "results"}`)}{restricted && " in My courses"}</h2>
      {restricted && preview && <Link href={searchHref(true)} onClick={rememberQuery}>Search all courses</Link>}
    </div>
    {!results.length ? <p>{restricted ? <>No matches in your courses. {!preview && <Link href={searchHref(true)} onClick={rememberQuery}>Search all courses</Link>}</>
      : t("Совпадений нет. Попробуйте более короткий запрос.", "No matching topics. Try a shorter search.")}</p> :
      <ul>{results.slice(0, limit).map(row => <li key={row.href + "|" + row.start}>
        <Link className="discovery-title" href={row.href} prefetch={false} onClick={rememberQuery}>
          <span>{row.section && <b>{row.section} </b>}{row.title} <span aria-hidden="true">→</span></span>
          {row.course && <small>{row.course}{row.chapter && " · " + row.chapter}</small>}
        </Link>
        {(row.start || row.practice) && <div className="discovery-choices">
          {row.start && <Link href={row.start} prefetch={false} onClick={rememberQuery} aria-label={"Start lesson · " + row.title}>Start lesson</Link>}
          {row.practice && <Link href={row.practice} prefetch={false} onClick={rememberQuery} aria-label={"Practice · " + row.title}>Practice</Link>}
        </div>}
      </li>)}</ul>}
    {results.length > limit && (preview ?
      <Link className="discovery-text-link" href={searchHref(false)} onClick={rememberQuery}>View all {results.length} results →</Link> :
      <Button type="button" className="secondary" onClick={() => setExpanded({ query, limit: limit + 25 })}>{t("Показать ещё", "Show more results")}</Button>)}
  </section>;
}
