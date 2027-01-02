"use client";

import { useState } from "react";
import { advancedLessons } from "@/lib/public-advanced-lessons";
import { FurtherTutor, useFurtherTicket } from "./further-tutor";
import type { PilotItem } from "@/lib/tutor-coach";
import { SelfCheck, type Attempt } from "./public-number/self-check";
import { Text } from "./public-number/text";
import s from "./tutor-pilot.module.css";

const papers = [
  ["fp1","FP1 · Further Pure Mathematics 1"], ["fp2","FP2 · Further Pure Mathematics 2"],
  ["fm","FM · Further Mechanics"], ["fs","FS · Further Statistics"],
] as const;

const lessons = advancedLessons.filter(l => l.programme === "9231")
  .sort((a,b) => a.section.localeCompare(b.section, "en", { numeric:true }));

function FurtherPractice({ pilot, attempts, save }: {
  pilot?: PilotItem; attempts: Record<string, Attempt>; save: (key:string, change:Attempt) => void;
}) {
  const [id, select] = useState(lessons.find(l => l.paper === "fp1")!.id);
  const [n, choose] = useState(1);
  const lesson = lessons.find(l => l.id === id)!;
  const source = { kind:"practice" as const, id };
  const access = useFurtherTicket(source), pack = access?.practice, card = pack?.cards[n-1];
  const pinned = pilot?.uid === id && pilot.card.n === n ? pilot : undefined;
  const key = pinned?.uid ?? id + "/" + n;
  function change(next:string) { select(next); choose(1); }
  return <article>
    <div className={s.pick}>
      <label>Paper<select value={lesson.paper} onChange={e => change(lessons.find(l => l.paper === e.target.value)!.id)}>
        {papers.map(([code,title]) => <option key={code} value={code}>{title}</option>)}
      </select></label>
      <label>Lesson<select value={id} onChange={e => change(e.target.value)}>
        {lessons.filter(l => l.paper === lesson.paper).map(l =>
          <option key={l.id} value={l.id}>{l.section} · {l.name}</option>)}
      </select></label>
      <label>Question<select disabled={!pack} value={n} onChange={e => choose(Number(e.target.value))}>
        {pack?.cards.map(q => <option key={q.n} value={q.n}>{q.n} · {q.title}</option>)}
      </select></label>
    </div>
    {access === undefined ? <p role="status">Loading practice…</p> : !card || !pack || !access ?
      <p role="status">This question set is unavailable. Choose another lesson or refresh the page.</p> :
      <div key={key}>
        <div className={s.row}>
          <button type="button" disabled={n === 1} onClick={() => choose(n-1)}>← Previous</button>
          <strong aria-live="polite">Question {n} of {pack.cards.length}</strong>
          <button type="button" disabled={n === pack.cards.length} onClick={() => choose(n+1)}>Next →</button>
        </div>
        <h2>{card.title}</h2><p><Text value={card.prompt}/></p>
        <SelfCheck card={card} tutor={pinned} attempt={attempts[key] ?? {}} patch={update => save(key,update)}/>
        {!pinned && <FurtherTutor source={source} access={access} n={n}/>}
        <a href={lesson.path+"#show/"+(pack.hour.includes(n)?"60":"full")+"/"+n}>Open this question in the lesson →</a>
      </div>}
  </article>;
}

export default function TutorPractice({ items, further }: { items: PilotItem[]; further: boolean }) {
  const [active, setActive] = useState<string>();
  const [attempts, save] = useState<Record<string, Attempt>>({});
  const task = items.find(item => item.uid === active);
  return <section aria-label="Practice with tutor" className={s.practice} data-nosnippet="">
    <div className={s.row}>
      <strong>Practice with tutor</strong>
      {further && <button type="button" aria-pressed={active === "9231"}
        onClick={() => setActive(active === "9231" ? undefined : "9231")}>9231 · All lessons</button>}
      {items.map(item => <button key={item.uid} type="button" aria-pressed={active === item.uid}
        onClick={() => setActive(active === item.uid ? undefined : item.uid)}>{item.title}</button>)}
    </div>
    {further && active === "9231" &&
      <FurtherPractice pilot={items.find(i => i.uid === "fp1VectorBasics")} attempts={attempts}
        save={(key, change) => save(all => ({...all,[key]:{...all[key],...change}}))}/>}
    {task && <article key={task.version}>
      <h2>{task.card.title}</h2>
      <p><Text value={task.card.prompt}/></p>
      <SelfCheck card={task.card} tutor={task} attempt={attempts[task.uid] ?? {}}
        patch={change => save(all => ({ ...all, [task.uid]: { ...all[task.uid], ...change } }))}/>
      <a href={task.lesson}>Open this question in the lesson →</a>
    </article>}
  </section>;
}
