"use client";

import { ErrorNotice, Heading, Loading, useLocale, useResource } from "./ui";

export function ContentVersionHistory({ kind, id }: { kind: "lesson" | "question"; id: string }) {
  const { t, lang } = useLocale();
  const { data, error } = useResource<{ title: string; versions: { number: number; createdAt: string }[] }>(
    `admin/content-history/${kind}/${encodeURIComponent(id)}`,
  );
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" });
  return <>
    <Heading title={t("История версий", "Version history")} subtitle={data?.title} />
    {error ? <ErrorNotice error={error} /> : !data ? <Loading /> : <ol className="card">
      {data.versions.map(version => <li key={version.number}>
        {t("Версия", "Version")} {version.number} · <time dateTime={version.createdAt}>{date.format(new Date(version.createdAt))}</time>
      </li>)}
    </ol>}
  </>;
}
