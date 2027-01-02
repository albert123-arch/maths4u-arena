"use client";

import dynamic from "next/dynamic";
import type { PilotItem } from "@/lib/tutor-coach";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext, useEffect, useRef, useState, useTransition } from "react";
import { practiceChapters } from "@/lib/practice-chapters";
import type { PracticeData } from "@/lib/mensuration-practice";
import type { SquareQuestion } from "@/lib/square-model";
import { Button, ButtonLink, Select } from "./controls";
import { loadSquareQuestions, SelectedQuestion } from "./square-question";
import { SquareSaveNotice, useSquareProgress } from "./square-progress";
import { ActorContext, ErrorNotice } from "./ui";
import { useView } from "./view-state";
import styles from "./standalone-practice.module.css";

const TutorPractice = dynamic(() => import("./tutor-practice"));

export type PracticeProps = { data: PracticeData; tutor?: PilotItem[]; shared: boolean; courses?: { id: string; label: string }[] };
type Practice = NonNullable<PracticeData>;
type Session = { sessionReady: boolean; sessionError: unknown };

function filters(selection: Practice["selection"]) {
  const { topic, paper, mode } = selection;
  const params = new URLSearchParams();
  if (selection.chapter!=="mensuration") params.set("chapter",selection.chapter);
  params.set("topic",topic);
  if (paper) params.set("paper",String(paper));
  params.set("mode",mode);
  return params;
}

function href(selection: Practice["selection"], item?: string) {
  const query = filters(selection);
  if (item) query.set("item", item);
  return "/practice?" + query;
}

export function StandalonePractice({ data, shared, courses, tutor, sessionReady, sessionError }: PracticeProps & Session) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const actor = useContext(ActorContext);
  const lens = useView();
  const selection = data?.selection;
  function change(field: "topic" | "paper" | "mode", value: string) {
    if (!selection) return;
    const query = filters(selection);
    query.set(field, value);
    if (field==="topic") {
      const papers=data?.topics.find(t=>t.key===value)?.papers;
      if (!papers?.length) query.delete("paper");
      else if (!selection.paper) query.set("paper",String(papers[0]));
    }
    start(() => router.push("/practice?" + query, { scroll: false }));
  }

  return <div className={styles.practice}>
    <header className={styles.heading}>
      <h1>Practice</h1>
      {courses?.length ? <label className={styles.course}>Course<Select aria-label="Practice course" value="" disabled={pending} onChange={e => {
        const course = e.target.value;
        if (course) start(() => router.push("/library?course=" + encodeURIComponent(course) + "&pageSize=10"));
      }}>
        <option value="">0580 · Quick practice</option>
        <optgroup label="Question bank by course">
          {courses.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </optgroup>
      </Select></label> : <span>IGCSE Mathematics 0580</span>}
      <Select aria-label="Chapter" value={selection?.chapter ?? ""} disabled={pending} onChange={e=>{
        const slug=e.target.value;
        start(()=>router.push(slug==="mensuration"?"/practice":"/practice?chapter="+slug,{scroll:false}));
      }}>
        {!selection && <option value="" disabled>Choose a chapter</option>}
        {practiceChapters.map(c=><option key={c.slug} value={c.slug}>{c.title}</option>)}
      </Select>
    </header>
    {(!!tutor?.length || actor?.furtherTutor) && actor && !lens && !shared && sessionReady &&
      <TutorPractice items={tutor ?? []} further={!!actor.furtherTutor}/>}
    {data && selection && <fieldset className={styles.filters} data-shared={!selection.paper} disabled={pending} aria-label="Choose practice questions">
      <label><span>Topic</span>
        <Select value={selection.topic} onChange={e => change("topic", e.target.value)}>
          {data.topics.map(t => <option key={t.key} value={t.key} disabled={!!selection.paper && t.papers.length>0 && !t.papers.includes(selection.paper)}>{t.title}</option>)}
        </Select>
      </label>
      {selection.paper && <label><span>Paper</span>
        <Select value={selection.paper} onChange={e => change("paper", e.target.value)}>
          <option value="1" disabled={!data.topics.some(t=>t.papers.includes(1))}>P1 · Core</option>
          <option value="2" disabled={!data.topics.some(t=>t.papers.includes(2))}>P2 · Extended</option>
          <option value="3" disabled={!data.topics.some(t=>t.papers.includes(3))}>P3 · Core</option>
          <option value="4" disabled={!data.topics.some(t=>t.papers.includes(4))}>P4 · Extended</option>
        </Select>
      </label>}
      <label><span>Answer type</span>
        <Select value={selection.mode} onChange={e => change("mode", e.target.value)}>
          <option value="short">Short answer</option>
          <option value="written">Written work</option>
        </Select>
      </label>
    </fieldset>}
    {pending && <p role="status">Loading questions…</p>}
    <ErrorNotice error={sessionError} />
    {!!sessionError && <Button onClick={() => window.location.reload()}>Try again</Button>}
    {data?.set && selection
      ? <PracticeSet key={href(selection) + data.set.topic.version} set={data.set} selection={selection}
          shared={shared} sessionReady={sessionReady} pending={pending} />
      : <section className="card">
        <h2>No questions available for this selection</h2>
        <p>{data ? "Choose another topic, paper or answer type." : "Choose an available IGCSE Mathematics 0580 chapter."}</p>
        {selection?.item && <ButtonLink href={href(selection)}>Open this set</ButtonLink>}
        {!selection && <ButtonLink href="/practice">Open default practice</ButtonLink>}
        <ButtonLink variant="text" href="/library">Question bank</ButtonLink>
      </section>}
  </div>;
}

function PracticeSet({ set, selection, shared, sessionReady, pending }: {
  set: NonNullable<Practice["set"]>; selection: Practice["selection"];
  shared: boolean; sessionReady: boolean; pending: boolean;
}) {
  const actor = useContext(ActorContext);
  const lens = useView();
  const state = useSquareProgress(sessionReady && !shared, set.topic);
  const params = useSearchParams();
  const { topic, questions, initial } = set;
  const selected = params.get("item") ?? questions[0].uid;
  const index = questions.findIndex(q => q.uid === selected);
  const current = questions[index];
  const next = questions[index + 1];
  const [cache] = useState(() => new Map<string, SquareQuestion>([[topic.version + ":" + initial.uid, initial]]));
  const heading = useRef<HTMLHeadingElement>(null);
  const enabled = sessionReady && !pending && (shared || state.ready && !state.error) && lens?.mode !== "USER";

  // Prepare one adjacent public prompt. A failed prefetch is retried by
  // SelectedQuestion on demand, with the same paper and visibility checks.
  useEffect(() => {
    if (!next || pending) return;
    void loadSquareQuestions(topic, cache, [next.uid], false, selection.paper).catch(() => {});
  }, [topic, cache, next, selection.paper, pending]);

  function go(position: number) {
    const question = questions[position];
    if (!question || pending) return;
    window.history.pushState(null, "", href(selection, question.uid));
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }

  if (!current) return <ButtonLink href={href(selection)}>Return to this set</ButtonLink>;
  return <>
    <section className={styles.card} aria-labelledby="practice-position" aria-busy={pending}>
      <div className={styles.position}>
        <h2 id="practice-position" ref={heading} tabIndex={-1} aria-live="polite">Question {index + 1} of {questions.length}</h2>
        <span>{!selection.paper ? selection.tier : selection.paper <= 2 ? "Non-calculator" : "Calculator allowed"}</span>
      </div>
      <div data-question-id={current.uid} data-mode={selection.mode} className={styles.content}>
        <SelectedQuestion key={current.uid + ":" + (actor?.id ?? "guest")} q={current.uid === initial.uid ? initial : current}
          cache={cache} topic={topic} paper={selection.paper} temporary={shared}
          enabled={enabled} reportReady={sessionReady && !shared}
          onResult={async (event, result) => {
            if (!shared) await state.record(event, current.family, result);
          }} />
      </div>
      <nav className={styles.navigation} aria-label="Practice questions">
        <Button variant="text" disabled={!index || pending} onClick={() => go(index - 1)}>Previous</Button>
        {next
          ? <Button disabled={pending} onClick={() => go(index + 1)}>Next question <span aria-hidden="true">→</span></Button>
          : <Button disabled={pending} onClick={() => go(0)}>Start again</Button>}
      </nav>
    </section>
    <div className={styles.notice}>
      {shared ? <p>Shared classroom. Answers and results are not saved.</p>
        : sessionReady && <SquareSaveNotice state={{ ...state, topic: { ...topic, path: href(selection, current.uid) } }} />}
    </div>
  </>;
}
