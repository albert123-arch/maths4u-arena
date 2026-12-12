"use client";
import {ReportError} from "./report-error";
import { useView } from "./view-state";
import { Button, ButtonLink, Input, Textarea } from "./controls";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { AttemptDto } from "@/lib/works";
import { answerRequirementFormat } from "@/lib/answer-requirement";
import { useLocale, useResource, Heading, Loading, ErrorNotice, MathContent, MaterialAsset, Status, api, ApiError, DateLabel, ActionButton } from "./ui";
import { ReviewScreen } from "./review-screen";
import { StudyActions } from "./study-panel";
import { AnswerAttachments } from "./answer-attachments";
import { MarkSchemeText } from "./mark-scheme-text";
import { TransformationDrawingInput } from "./transformation-drawing-input";
import { ProbabilityDiagramInput } from "./probability-diagram-input";
import { StatisticsChartInput } from "./statistics-chart-input";
type ResponseValue = { value: string; optionId?: string };

export function AttemptScreen({ id, review, backHref }: { id: string; review: boolean; backHref?: string }) {
  const r = useResource<AttemptDto>("attempts/" + id);
  if (r.error) return <ErrorNotice error={r.error} />;
  if (!r.data) return <Loading />;
  if (r.data.containsUnavailable) return <AttemptForm key={id} initial={r.data} review={review} />;
  if (review) return <ReviewScreen key={id} initial={r.data} backHref={backHref} />;
  if (r.data.study?.selfDirected) return <SelfStudyScreen key={id} initial={r.data} />;
  return <AttemptForm key={id + String(review)} initial={r.data} review={review} />;
}
function AttemptForm({ initial, review }: { initial: AttemptDto; review: boolean }) {
  const lens = useView();
  const { t, lang } = useLocale(), router = useRouter();
  const [dto, setDto] = useState(initial), dtoRef = useRef(initial);
  const [responses, setResponses] = useState<Record<string, ResponseValue>>(() => Object.fromEntries(initial.answers.map(a => [a.partId, a.response as ResponseValue])));
  const drafts = useRef(responses), dirty = useRef(new Set<string>()), busy = useRef<Promise<void> | null>(null), blocked = useRef(false);
  const [saving, setSaving] = useState(false), [error, setError] = useState<unknown>(null), [savedAt, setSavedAt] = useState<Date | null>(null);
  const [now, setNow] = useState(() => Date.now()), [offset] = useState(() => new Date(initial.serverTime).getTime() - Date.now());
  const [conflict, setConflict] = useState(false);
  const alive = useRef(true);
  const independentWritten = dto.independent && dto.questions.some(q => q.parts.some(p => p.kind === "MANUAL"));
  const finished = dto.status !== "IN_PROGRESS", readOnly = dto.containsUnavailable || !!lens || finished || review || independentWritten;
  const remaining = Math.max(0, Math.ceil((new Date(dto.expiresAt).getTime() - now - offset) / 1000));
  const apply = (next: AttemptDto) => { if (next.revision < dtoRef.current.revision) return; dtoRef.current = next; if (alive.current) setDto(next); };
  async function refresh() { const next = await api<AttemptDto>("attempts/" + initial.id + "?lang=" + lang); apply(next); }
  async function flush(submit: boolean) {
    if (busy.current) { await busy.current; return flush(submit); }
    if (dtoRef.current.containsUnavailable || lens || blocked.current || independentWritten || dtoRef.current.status !== "IN_PROGRESS" || review || (!submit && !dirty.current.size)) return;
    const snapshot = Object.fromEntries([...dirty.current].map(id => [id, drafts.current[id]]));
    setSaving(true);
    const operation = (async () => {
      try {
        const next = await api<AttemptDto>("attempts/" + initial.id + (submit ? "/submit" : "/save") + "?lang=" + lang, "POST", {
          revision: dtoRef.current.revision, answers: Object.entries(snapshot).map(([partId, response]) => ({ partId, response })),
        });
        for (const id of Object.keys(snapshot)) if (JSON.stringify(snapshot[id]) === JSON.stringify(drafts.current[id])) dirty.current.delete(id);
        apply(next); if (alive.current) { setError(null); setSavedAt(dirty.current.size ? null : new Date()); }
      } catch (e) {
        if (e instanceof ApiError && ["TIME_EXPIRED", "ATTEMPT_FINISHED"].includes(e.code)) { await refresh(); dirty.current.clear(); }
        if (e instanceof ApiError && e.code === "STALE_REVISION") { blocked.current = true; setConflict(true); }
        if (alive.current) setError(e);
      } finally { if (alive.current) setSaving(false); }
    })();
    busy.current = operation;
    await operation;
    busy.current = null;
  }
  const flushRef = useRef(flush);
  useEffect(() => { flushRef.current = flush; });
  useEffect(() => {
    alive.current = true;
    const timer = setInterval(() => {
      setNow(Date.now());
      const expired = new Date(dtoRef.current.expiresAt).getTime() <= Date.now() + offset;
      void flushRef.current(expired);
    }, 1000);
    const beforeUnload = (e: BeforeUnloadEvent) => { if (dirty.current.size || busy.current) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", beforeUnload);
    return () => { alive.current = false; clearInterval(timer); window.removeEventListener("beforeunload", beforeUnload); };
  }, [offset]);
  useEffect(() => {
    let cancelled = false;
    api<AttemptDto>("attempts/" + initial.id + "?lang=" + lang).then(next => { if (!cancelled && next.revision >= dtoRef.current.revision) { dtoRef.current = next; setDto(next); } }).catch(setError);
    return () => { cancelled = true; };
  }, [lang, initial.id]);
  async function mutateFiles(operation: () => Promise<unknown>) {
    await flush(false);
    while (busy.current) await busy.current;
    if (dirty.current.size) throw new ApiError("UNSAVED_ANSWERS", 409);
    if (blocked.current || dtoRef.current.status !== "IN_PROGRESS") throw new ApiError("ATTEMPT_FINISHED", 409);
    setSaving(true);
    const promise = (async () => { try { await operation(); } finally { await refresh(); } })();
    busy.current = promise;
    try { await promise; } finally { busy.current = null; setSaving(false); }
  }
  function change(partId: string, value: ResponseValue) {
    drafts.current = { ...drafts.current, [partId]: value }; dirty.current.add(partId); setSavedAt(null); setResponses(drafts.current);
  }
  const topicHref = dto.study?.lessonId && dto.study.courseSlug ? `/courses/${dto.study.courseSlug}/topics/${dto.study.lessonId}` : "/library";
  const requestedReturn = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("returnTo");
  const returnHref = requestedReturn && /^\/(?:courses|library)(?:\/|\?|$)/.test(requestedReturn) && !requestedReturn.includes("\\") ? requestedReturn : topicHref;
  return <><Heading title={dto.title} subtitle={t("Попытка ", "Attempt ") + dto.number}><ButtonLink className="button secondary" href={dto.study ? returnHref : "/works/" + dto.workId + (review ? "/results" : "")}>{dto.study ? t("К вопросам темы", "Back to questions") : t("К работе", "Back to work")}</ButtonLink></Heading>
    <div className="work-toolbar row spread"><div className="row"><Status value={dto.status} />{!readOnly && !dto.study && <span className="timer" aria-label={t("Осталось времени", "Time remaining")}>{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}</span>}</div><div className="row"><span className="muted" role="status">{saving ? t("Сохранение…", "Saving…") : savedAt ? t("Сохранено ", "Saved ") + savedAt.toLocaleTimeString() : !finished && !lens ? t("Ответы сохраняются автоматически", "Answers save automatically") : dto.timedOut ? t("Время истекло", "Time expired") : ""}</span>
      {!readOnly && <Button onClick={() => void flush(true)} disabled={saving || conflict}>{dto.independent ? t("Проверить ответ", "Check answer") : t("Отправить работу", "Submit work")}</Button>}
      {finished && <Button className="secondary" onClick={() => void refresh()}>{t("Обновить результат", "Refresh result")}</Button>}</div></div>
    <ErrorNotice error={error} />
    {independentWritten && <div className="notice"><p>{t("Ранее сохранённые ответы остаются в истории. Новые самостоятельные решения проверяются на бумаге; отправка доступна только в задании учителя.", "Previously saved answers remain in your history. Check new independent written work on paper; submit solutions in teacher assignments.")}</p>
      <ActionButton secondary label={t("Открыть самопроверку", "Open self-check")} action={async () => { const a = await api<{ id: string }>("study/start", "POST", { taskId: dto.study?.taskId ?? dto.questions[0].taskId, lessonId: dto.study?.lessonId }); router.push(`/attempts/${a.id}`); }} /></div>}
    {dto.study && !lens && !dto.containsUnavailable && <StudyActions dto={dto} apply={apply} save={async () => { await flush(false); if (blocked.current || dirty.current.size) throw new ApiError("STALE_REVISION", 409); }} />}
    {finished && !dto.resultVisible && <p className="notice">{t("Работа принята. Баллы, решения и комментарии станут доступны после публикации результатов.", "Your work was received. Marks, solutions and comments will be available when results are released.")}</p>}
    {dto.resultVisible && <div className="card tint space-block-20" ><p className="eyebrow">{t("Результат", "Result")}</p><div className="metric">{dto.study && dto.pendingReview ? t("Без оценки", "Ungraded") : dto.score} {!(dto.study && dto.pendingReview) && <span className="muted text-size-20" >/ {dto.maxPoints}</span>}</div>{dto.pendingReview && <p className="muted">{dto.study ? t("Ручная задача: автоматическая оценка не выставляется. Самопроверка хранится отдельно.", "Written solution: no automatic mark is awarded. Self-checking is recorded separately.") : t("Часть ответов ещё ожидает проверки. Баллы пока предварительные.", "Some answers are awaiting review. This score is provisional.")}</p>}{dto.submittedAt && <p className="muted"><DateLabel value={dto.submittedAt} /></p>}</div>}
    <div className="stack">{dto.questions.map((q, qi) => <article className="card" key={q.id}>{!dto.sourcesHidden && <p className="eyebrow">{t("Задача ", "Problem ")}{qi + 1}</p>}<h2>{q.title}</h2><MathContent html={q.statement} /><ReportError taskVersionId={q.id} attemptId={dto.id}/>
      {q.assets.filter(a => a.role === "STATEMENT").map(a => <MaterialAsset key={a.id} asset={a} />)}
      {q.parts.map((p, pi) => { const answer = dto.answers.find(a => a.partId === p.id), response = responses[p.id] ?? { value: "" }; return <section className="part" key={p.id}>
        <div className="row spread"><strong>{t("Часть ", "Part ")}{pi + 1}</strong><span className="muted">{p.maxPoints} {t("балл.", "pts")}</span></div>
        <MathContent html={p.prompt} />
        {q.unavailable && p.kind === "CHOICE" ? <p>{t("Сохранённый ответ", "Saved answer")}: {answer?.savedChoiceLabel ?? t("Нет ответа", "No saved answer")}</p> : p.statisticsChart ? <StatisticsChartInput chart={p.statisticsChart} value={response.value} disabled={readOnly} onChange={value=>change(p.id,{value})} /> : p.probabilityDiagram ? <ProbabilityDiagramInput diagram={p.probabilityDiagram} value={response.value} disabled={readOnly} onChange={value=>change(p.id,{value})} /> : p.drawing ? <TransformationDrawingInput grid={p.drawing} value={response.value} disabled={readOnly} onChange={value=>change(p.id,{value})} /> : p.kind === "CHOICE" ? <div className="stack space-top-14" >{p.options.map(o => <label className="check choice" key={o.id}><Input type="radio" name={p.id} checked={response.optionId === o.id} disabled={readOnly} onChange={() => change(p.id, { value: "", optionId: o.id })} /><MathContent html={o.text} />{o.correct !== undefined && o.correct && <span>✓</span>}</label>)}</div> :
          <label className="space-top-14">{p.answerFormat ? t("Число или дробь", "Number or fraction") : t("Ваш ответ", "Your answer")}{p.kind === "MANUAL" ? <Textarea aria-label={t("Ваш ответ", "Your answer")} value={response.value} readOnly={readOnly} onChange={e => change(p.id, { value: e.target.value })} placeholder={t("Запишите рассуждение или приложите файл решения…", "Write your reasoning or attach your solution…")} rows={5} /> : <Input aria-label={t("Ваш ответ", "Your answer")} value={response.value} readOnly={readOnly} inputMode={(p.answerRequirement?.kind === "decimal-places" || p.kind === "NUMERIC" && !p.answerFormat) ? "decimal" : "text"} onChange={e => change(p.id, { value: e.target.value })} />}{p.answerRequirement && <span className="muted">{t(answerRequirementFormat(p.answerRequirement).ru, answerRequirementFormat(p.answerRequirement).en)}</span>}</label>}
        {(!dto.independent || !!answer?.files.length) && <AnswerAttachments files={answer?.files ?? []} attemptId={dto.id} partId={p.id} readOnly={readOnly || !dto.allowFiles} disabledByTeacher={!readOnly && !dto.allowFiles} mutate={mutateFiles} />}
        {dto.resultVisible && answer && <div className="notice space-top-16" ><strong>{t("Баллы: ", "Points: ")}{answer.points ?? t("ожидает проверки", "pending")} / {p.maxPoints}</strong>{answer.comment && <p className="answer-comment">{answer.comment}</p>}</div>}
        {p.answer && <details open={!!dto.study} className="space-top-16"><summary>{t("Краткий ответ", "Short answer")}</summary><MathContent html={p.answer} /></details>}{p.rubric && <details open={!!dto.study} className="space-top-16"><summary>{t("Критерии части", "Part criteria")}</summary><MathContent html={p.rubric} /></details>}
        {p.markScheme&&<MathContent html={p.markScheme}/>}<MarkSchemeText html={p.markSchemeText} status={p.markSchemeStatus}/>{q.assets.filter(a=>a.partPosition===pi&&a.role!=="STATEMENT").map(a=><MaterialAsset key={a.id} asset={a}/>)}
      </section>; })}
      {([{html:q.answer,label:t("Краткий ответ", "Short answer"),role:"ANSWER"},{ html: q.hint, label: t("Подсказка", "Hint"), role: "HINT" }, { html: q.solution, label: t("Подробное решение", "Detailed solution"), role: "SOLUTION" }, { html: q.markScheme, label: "MS", role: "MARK_SCHEME" }]).filter(m => m.html || q.assets.some(a => a.role === m.role&&a.partPosition==null)).map(m => <details className="part" key={m.role} open={!!dto.study}><summary>{m.label}</summary><MathContent html={m.html ?? ""} />{q.assets.filter(a => a.role === m.role&&a.partPosition==null).map(a => <MaterialAsset key={a.id} asset={a} />)}</details>)}
      <MarkSchemeText html={q.markSchemeText} status={q.markSchemeStatus}/>

      {review && q.teacherNote && <div className="notice space-top-16" ><strong>{t("Заметка учителю", "Teacher note")}</strong><MathContent html={q.teacherNote} /></div>}
    </article>)}</div>
  </>;
}

function SelfStudyScreen({ initial }: { initial: AttemptDto }) {
  const { t } = useLocale(), [dto, setDto] = useState(initial);
  const s = dto.study!, back = s.lessonId && s.courseSlug ? `/courses/${s.courseSlug}/topics/${s.lessonId}?mode=WRITTEN` : "/library";
  return <><Heading title={dto.title} subtitle={t("Самостоятельная практика на бумаге", "Independent practice on paper")}><ButtonLink className="button secondary" href={back}>{t("К вопросам", "Back to questions")}</ButtonLink></Heading>
    <StudyActions dto={dto} apply={setDto} save={async () => {}} />
    {dto.questions.map(q => <article className="card self-study-question" key={q.id}><h2>{q.title}</h2><MathContent html={q.statement} /><ReportError taskVersionId={q.id} attemptId={dto.id}/>
      {q.assets.filter(a => a.role === "STATEMENT").map(a => <MaterialAsset key={a.id} asset={a} />)}
      {q.parts.map((p, i) => <section className="part" key={p.id}><div className="row spread"><strong>{t("Часть", "Part")} {i + 1}</strong><span>{p.maxPoints} {t("б.", "pts")}</span></div><MathContent html={p.prompt} />
        {p.answer && <MathContent html={p.answer} />}{p.rubric && <MathContent html={p.rubric} />}{p.markScheme && <MathContent html={p.markScheme} />}<MarkSchemeText html={p.markSchemeText} status={p.markSchemeStatus} />
        {q.assets.filter(a => a.role !== "STATEMENT" && a.partPosition === i).map(a => <MaterialAsset key={a.id} asset={a} />)}
      </section>)}
      {[{ html: q.answer, label: t("Краткий ответ", "Short answer"), role: "ANSWER" }, { html: q.hint, label: t("Подсказка", "Hint"), role: "HINT" }, { html: q.solution, label: t("Решение", "Solution"), role: "SOLUTION" }, { html: q.markScheme, label: "MS", role: "MARK_SCHEME" }].filter(m => m.html || q.assets.some(a => a.role === m.role && a.partPosition == null)).map(m => <section className="part" key={m.role}><h3>{m.label}</h3><MathContent html={m.html ?? ""} />{q.assets.filter(a => a.role === m.role && a.partPosition == null).map(a => <MaterialAsset key={a.id} asset={a} />)}</section>)}
      <MarkSchemeText html={q.markSchemeText} status={q.markSchemeStatus} />
    </article>)}
  </>;
}
