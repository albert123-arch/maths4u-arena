"use client";
import {ReportError} from "./report-error";
import { isStageSeven } from "@/lib/stage-seven-navigation";
import { useView } from "./view-state";
/* eslint-disable react-hooks/set-state-in-effect -- Restore versioned drafts after authentication/hydration. */
import { memo, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button, Input } from "./controls";
import { ActorContext, api, ApiError, ErrorNotice, Loading, MathContent, useLocale, useResource } from "./ui";
import { Feedback } from "./feedback";
import { QuestionSupport } from "./question-support";
import { TransformationDrawingInput } from "./transformation-drawing-input";
import { RotationCoordinateGrid, RotationCoordinateInput } from "./rotation-coordinate-input";
import { ProbabilityDiagramInput } from "./probability-diagram-input";
import { StatisticsChartInput } from "./statistics-chart-input";
import { probabilityDraftLimit } from "@/lib/igcse-probability-answer";
import { statisticsDraftLimit } from "@/lib/igcse-statistics-chart";
import { MatrixInput } from "./matrix-input";
import { MixedNumberInput } from "./mixed-number-input";
import { AdminArchiveLinks } from './admin-archive-links';
import type { SupportContent } from "@/lib/question-support-model";
import { firstStoredValue } from "@/lib/square-device-progress";
import { TeacherTaskPreview } from "./teacher-task-preview";
import { QuestionTools } from "./contextual-tools";
import type { TeacherTaskPreviewDto } from "@/lib/teacher-task-preview-model";
import { answerFormat, questionTitle } from "@/lib/square-presentation";
import { isExamQuestion, type QuestionActivity } from "@/lib/question-viewer-model";

import { FurtherHelp } from "./further-tutor";
import type { QuadraticTopic, SquareQuestion, SquareQuestionSummary, CheckResult, CheckEvent } from "@/lib/square-model";

function QuestionPartMarks({ parts }: { parts?: SquareQuestion["partMarks"] }) {
  return !!parts?.length && <ul className="viewer-part-marks" aria-label="Marks by part">
    {parts.map(part => <li key={part.label}>({part.label}) · {part.marks} {part.marks === 1 ? "mark" : "marks"}</li>)}
  </ul>;
}

export const QuestionStatement = memo(function QuestionStatement({ question, heading, interactive = false }: { question: SquareQuestion; heading?: string; interactive?: boolean }) {
  const { t } = useLocale();
  return <>
    <div className={heading ? "row spread" : "row spread question-context"}>
      <div>{!heading && <span className="question-label">{t("Навык", "Skill")}</span>}
        <h3>{heading ?? questionTitle(question)}</h3></div>
      <span className="badge">{question.marks} {question.marks === 1 ? t("балл", "mark") : t("баллов", "marks")}</span></div>
    <MathContent noSnippet html={interactive ? question.rotationGrid?.prompt ?? question.prompt : question.prompt} />
    {heading && (!interactive || question.rotationGrid?.controls.length!==1) && <QuestionPartMarks parts={question.partMarks} />}
  </>;
});

export function TeacherLessonQuestion({ topic, q, heading }: { topic: QuadraticTopic; q: SquareQuestionSummary; heading?: string }) {
  const query = new URLSearchParams({ lessonId: topic.lessonId, uid: q.uid, version: topic.version, lang: "en", ...(heading && { questionOnly: "1" }) });
  const r = useResource<(Pick<TeacherTaskPreviewDto, "taskId" | "versionId" | "question"> & { partMarks?: SquareQuestion["partMarks"] }) | TeacherTaskPreviewDto>("teacher/package-task-preview?" + query);
  return <article className="square-question"><div className="row spread"><h3>{heading ?? questionTitle(q)}</h3><span className="badge">{q.marks} {q.marks === 1 ? "mark" : "marks"}</span>
    {r.data && !r.isLoading && !r.error && <QuestionTools key={r.data.taskId} taskId={r.data.taskId} selectable
      versionId={r.data.versionId} back={heading && isExamQuestion(q)
        ? topic.path + "?exam=" + encodeURIComponent(q.uid) + "#challenge"
        : topic.path + "?item=" + encodeURIComponent(q.uid) + "#practice"} />}
  </div><ErrorNotice error={r.error}/>{r.data && "partMarks" in r.data && <QuestionPartMarks parts={r.data.partMarks} />}{r.data ? <TeacherTaskPreview taskId={r.data.taskId} version={r.data.question} initial={"solution" in r.data ? r.data : undefined}/> : !r.error && <Loading/>}</article>;
}

const pendingQuestions = new WeakMap<Map<string, SquareQuestion>, Map<string, Promise<SquareQuestion | undefined>>>();

export function loadSquareQuestions(topic: Pick<QuadraticTopic, "api" | "version">, cache: Map<string, SquareQuestion>, uids: string[], batch = false, paper?: number) {
  let requests = pendingQuestions.get(cache);
  if (!requests) {
    requests = new Map();
    pendingQuestions.set(cache, requests);
  }
  const pending = requests;
  const key = (uid: string) => topic.version + ":" + uid;
  const missing = uids.filter(uid => !cache.has(key(uid)) && !pending.has(key(uid)));
  if (missing.length) {
    const query = new URLSearchParams({ version: topic.version });
    missing.forEach(uid => query.append("uid", uid));
    if (batch) query.set("batch", "1");
    if (paper) query.set("paper", String(paper));
    const url = topic.api + "/question?" + query;
    const response = batch ? api<SquareQuestion[]>(url) : api<SquareQuestion>(url).then(question => [question]);
    for (const uid of missing) {
      const id = key(uid);
      pending.set(id, response.then(questions => {
        const question = questions.find(item => item.uid === uid);
        if (question) cache.set(id, question);
        return question;
      }).finally(() => pending.delete(id)));
    }
  }
  return Promise.all(uids.map(uid => cache.get(key(uid)) ?? pending.get(key(uid))));
}

export function SelectedQuestion({ q, cache, paper, ...props }: Omit<Parameters<typeof SquareQuestionForm>[0], "q"> & {
  q: SquareQuestionSummary; cache: Map<string, SquareQuestion>; paper?: number;
}) {
  const { t } = useLocale();
  const preloaded = "prompt" in q ? q as SquareQuestion : undefined;
  const { topic } = props;
  const key = topic.version + ":" + q.uid;
  const [question, setQuestion] = useState(() => preloaded ?? cache.get(key));
  const [error, setError] = useState<unknown>(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (preloaded) return;
    let live = true;
    loadSquareQuestions({ api: topic.api, version: topic.version }, cache, [q.uid], false, paper).then(([result]) => {
      if (!result) throw new ApiError("NOT_FOUND", 404);
      if (live) setQuestion(result);
    }).catch(err => { if (live) setError(err); });
    return () => { live = false; };
  }, [preloaded, cache, key, q.uid, topic.api, topic.version, retry, paper]);
  if (question) return <SquareQuestionForm {...props} q={question} />;
  if (error) return <><ErrorNotice error={error} /><Button onClick={() => { setError(null); setRetry(value => value + 1); }}>{t("Повторить", "Retry")}</Button></>;
  return <Loading />;
}

function SquareQuestionForm({ q, enabled, onResult, topic, reportReady, heading, onActivity, temporary = false }: {
  heading?: string; temporary?: boolean; reportReady: boolean; topic: QuadraticTopic; q: SquareQuestion; enabled: boolean;
  onResult: (event: CheckEvent, result: CheckResult) => Promise<void>;
  onActivity?: (activity: QuestionActivity) => void;
}) {
  const lens = useView();
  const { t } = useLocale(), actor = useContext(ActorContext), form = useRef<HTMLFormElement>(null);
  const yearSeven = isStageSeven(topic.path);
  const pendingFocus = useRef<HTMLElement | null>(null);
  const started = useRef(false);
  const fieldId = useId();
  const [attempted, setAttempted] = useState(false), [paper, setPaper] = useState(false);
  const [rotationHintVisible,setRotationHintVisible] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({}), [helpUsed, setHelpUsed] = useState(false), [result, setResult] = useState<CheckResult | null>(null), [error, setError] = useState<unknown>(null), [busy, setBusy] = useState(false), [storageIssue, setStorageIssue] = useState(false);
  const draftKey = topic.storage + ".draft." + (actor?.id ?? "guest") + "." + topic.version + "." + q.uid;
  // An older answer and self-assessment belong to their original wording.
  const compatibleDraftVersions = topic.revisedQuestions?.includes(q.uid) ? undefined : topic.compatibleVersions;
  // Restore after React has re-enabled the controls, rather than racing that commit.
  useLayoutEffect(() => {
    if (busy || !pendingFocus.current) return;
    const focused = pendingFocus.current; pendingFocus.current = null;
    if (focused.isConnected && form.current?.contains(focused) && (document.activeElement === document.body || document.activeElement === focused)) focused.focus({ preventScroll: true });
  });
  useEffect(() => {
    if (!enabled || lens || temporary) return;
    try {
      const d = JSON.parse(firstStoredValue(localStorage,[draftKey,...(compatibleDraftVersions??[]).map(v=>topic.storage+".draft."+(actor?.id??"guest")+"."+v+"."+q.uid)]) ?? "null");
      if (d && typeof d.answers === "object" && !(Number.isFinite(d.checkedAt) && Date.now() - d.checkedAt >= 86400000)) {
        setAnswers(Object.fromEntries(q.fields.map(f => {
          const limit=f.statisticsChart ? statisticsDraftLimit : f.probabilityDiagram ? probabilityDraftLimit : 400;
          const value=d.answers[f.key];
          return [f.key,typeof value==="string" ? value.slice(0,limit) : ""];
        })));
        setHelpUsed(d.helpUsed === true); setAttempted(d.attempted === true || Number.isFinite(d.checkedAt));
      }
    } catch { setStorageIssue(true); }
  }, [enabled, draftKey, q.fields, lens, temporary, actor?.id, q.uid, compatibleDraftVersions, topic.storage]);
  function save(values: Record<string, string>, used: boolean, checkedAt?: number, didAttempt = attempted) { if (lens || temporary) return; try { localStorage.setItem(draftKey, JSON.stringify({ answers: values, helpUsed: used, checkedAt, attempted: didAttempt })); } catch { setStorageIssue(true); } }
  function change(k: string, value: string) {
    const next = { ...answers, [k]: value };
    setAnswers(next); setResult(null); save(next, helpUsed);
    if (value.trim() && !started.current) {
      started.current = true;
      onActivity?.({});
    }
  }
  function preserveFocus() {
    const focused = document.activeElement;
    return () => { pendingFocus.current = focused instanceof HTMLElement ? focused : null; };
  }
  async function requestSupport(kind: "hint"|"solution"|"guidance", access?: "attempt"|"stuck"|"paper") {
    const support = await api<SupportContent>(topic.api+'/help','POST',{uid:q.uid,kind,version:topic.version,
      ...(access?{access}:{}),...(access==='attempt'?{answers}:{})});
    if (kind==="hint" && q.rotationGrid?.hintLine) setRotationHintVisible(true);
    return support;
  }
  const checkAnswer = <div className="row square-form-actions">
    <Button variant="primary" type="submit" disabled={!enabled || busy || paper}>
      {busy ? t("Проверка…", "Checking…") : t("Проверить ответ", "Check answer")}
    </Button>
  </div>;
  return <article className="square-question"><QuestionStatement question={q} heading={heading} interactive /><AdminArchiveLinks uid={q.uid}/>
    {!topic.lessonId.startsWith("orig_9709_p3_int_") && q.fields.some(f => /^(a|form_a)$/.test(f.key)) && <p className="square-template">{t("Введите полную форму во всех трёх полях:", "Enter the complete form using all three fields:")} <strong>{q.fields.some(f => f.key === "form_a") ? "A(x − H)² + C" : "a(x − h)² + c"}</strong>.</p>}
    {q.fields.length>0&&<form ref={form} onSubmit={async e => {
      e.preventDefault();
      const restoreFocus = preserveFocus();
      setBusy(true);
      setError(null);
      const explicitAnswer = q.fields.some(field => field.answerRequirement);
      if (!explicitAnswer) {
        setAttempted(true);
        save(answers, helpUsed, undefined, true);
        onActivity?.({ attempted: true });
      }
      const event = { eventKey: crypto.randomUUID(), uid: q.uid, answers, helpUsed, at: Date.now() };
      try {
        const r = await api<CheckResult>(topic.api + "/check", "POST", { ...event, version: topic.version }, temporary ? "omit" : "same-origin");
        setResult(r);
        if (r.valid) {
          setAttempted(true);
          save(answers, helpUsed, event.at, true);
          if (explicitAnswer) onActivity?.({ attempted: true });
          await onResult(event, r);
        }
      } catch (err) { setError(err); } finally { setBusy(false); restoreFocus(); }
    }}>
      {q.rotationGrid && <RotationCoordinateGrid key={q.uid} grid={q.rotationGrid} fields={q.fields}
        answers={answers} change={change} disabled={!enabled || busy} showHint={rotationHintVisible} />}
      <div className="square-answer-grid">{q.fields.map((f,index) => {
        const field = result?.fields[f.key], format = answerFormat(f), invalid = field && !field.correct, feedbackId = fieldId + "-feedback-" + f.key, helpId = fieldId + "-format-" + f.key;
        return <div className="square-answer" data-count={yearSeven && f.classroom === "count" || undefined} key={f.key}>
          {q.rotationGrid ? <RotationCoordinateInput label={q.rotationGrid.controls[index]}
            value={answers[f.key] ?? ""} change={value=>change(f.key,value)} disabled={!enabled || busy}
            invalid={invalid} describedBy={feedbackId} />
          : f.statisticsChart ? <StatisticsChartInput chart={f.statisticsChart} value={answers[f.key] ?? ""}
            onChange={value=>change(f.key,value)} disabled={!enabled || busy} describedBy={helpId + " " + feedbackId} />
          : f.probabilityDiagram ? <ProbabilityDiagramInput diagram={f.probabilityDiagram} value={answers[f.key] ?? ""}
            onChange={value=>change(f.key,value)} disabled={!enabled || busy} describedBy={helpId + " " + feedbackId} />
          : f.drawing ? <TransformationDrawingInput grid={f.drawing} value={answers[f.key] ?? ""}
            onChange={value=>change(f.key,value)} disabled={!enabled || busy} describedBy={helpId + " " + feedbackId} />
            : f.type === "choice" ? <fieldset aria-invalid={invalid || undefined} aria-describedby={helpId + " " + feedbackId}><legend>{f.label}</legend>{Object.entries(f.options ?? {}).map(([key, html]) => <label className="square-choice" data-state={answers[f.key] === key && field ? field.correct ? "correct" : "again" : undefined} key={key}><Input type="radio" name={f.key} value={key} aria-invalid={answers[f.key] === key && invalid || undefined} aria-describedby={helpId + " " + feedbackId} checked={answers[f.key] === key} onChange={() => change(f.key, key)} required disabled={!enabled || busy} /><MathContent html={html} />{answers[f.key] === key && field && <span className="square-choice-status" aria-label={field.correct ? t("Верно", "Correct") : t("Попробуйте ещё", "Look again")}>{field.correct ? "✓" : "↻"}</span>}</label>)}</fieldset> : f.type === "matrix" && f.rows && f.columns ?
            <MatrixInput label={f.label} rows={f.rows} columns={f.columns} columnLabels={f.geometry ? (f.geometry === "line" ? ["Position", "Direction"] : ["Position", "First direction", "Second direction"]) : undefined} value={answers[f.key] ?? ""}
              describedBy={helpId + " " + feedbackId} invalid={invalid || undefined}
              disabled={!enabled || busy} onChange={value=>change(f.key,value)} /> : f.mixedNumber ?
            <MixedNumberInput label={f.label} labels={[t("Целая часть", "Whole number"), t("Числитель", "Numerator"), t("Знаменатель", "Denominator")]}
              value={answers[f.key] ?? ""} describedBy={helpId + " " + feedbackId} invalid={invalid || undefined}
              disabled={!enabled || busy} onChange={value => change(f.key, value)} /> :
            <label>{f.label}<Input name={f.key} inputMode={f.answerRequirement?.kind === "decimal-places" ? "decimal" : undefined} aria-invalid={invalid || undefined} aria-describedby={helpId + " " + feedbackId} value={answers[f.key] ?? ""} onChange={e => change(f.key, e.target.value)} maxLength={400} required autoComplete="off" spellCheck={false} disabled={!enabled || busy} placeholder={yearSeven && f.classroom === "count" ? "" : format.placeholder} /></label>}
          {field?.intermediateCorrect !== undefined && <p role="status">{field.intermediateCorrect ? "The intermediate image is correct." : "Check the saved intermediate image."}</p>}
          <div className="square-field-status">{!q.rotationGrid && <p className="square-field-format" id={helpId}>{t(format.ru, format.en)}</p>}<div id={feedbackId}>{field && <Feedback compact kind={field.correct ? "correct" : field.formatError ? "format" : "again"}>{(f.statisticsChart || f.probabilityDiagram || !field.correct) && (field.formatError && !f.answerRequirement ? t("Введите ответ в указанном формате.", "Enter the answer in the format shown.") : field.message)}</Feedback>}</div></div>
        </div>;
      })}</div>
      {yearSeven && checkAnswer}
      {!q.rotationGrid && q.fields.some(f => f.type !== "choice" && !f.probabilityDiagram && !f.statisticsChart) && <details className="square-format"><summary>{t("Полная справка по вводу ответов", "Full answer-format guide")}</summary><p>{t("Точные числа: 3/2, sqrt(5), 2-sqrt(3), pi/6, 3*pi/2. Множества: {1,4}. Интервалы: (3,5]; круглая скобка исключает границу. Бесконечность: inf, объединение: U, нет решений: empty. Пары и тройки координат разделяйте точкой с запятой. Выражения: 2x^2+3x-1; уравнения: x^2=3x+1 или многочлен, равный нулю. Множители: x-1 ; x+2. Дробь с параметром: числитель ; знаменатель. Целые числа перечисляйте списком.", "Exact numbers: 3/2, sqrt(5), 2-sqrt(3), pi/6, 3*pi/2. Sets: {1,4}. Intervals: (3,5]; a round bracket excludes the endpoint. Infinity: inf; union: U; no solutions: empty. Separate coordinate pairs or triples with semicolons. Expressions: 2x^2+3x-1; equations: x^2=3x+1 or the polynomial equal to zero. Factors: x-1 ; x+2. Parameter fraction: numerator ; denominator. List integer answers individually.")}</p></details>}
      {!yearSeven && checkAnswer}
    </form>}
    {actor?.furtherTutor && !lens && topic.packageKey?.startsWith("9231-") &&
      <FurtherHelp source={{kind:"reader", id:topic.lessonId, uid:q.uid, version:topic.version}}/>}
    {q.fields.some(f=>f.drawing) && <p className="muted">Arena checks the drawing. Method marks require review.</p>}
    <ErrorNotice error={error} />
    <div className="square-result">{result && <Feedback kind={result.correct ? "correct" : result.valid ? "again" : "format"}>{result.correct ? t("Все итоговые ответы верны.", "All final answers are correct.") + (helpUsed ? t(" Теперь попробуйте новый вариант без помощи.", " Now try a fresh variant without help.") : t(" Переходите дальше или вернитесь позже для повторения.", " Try the next step or return later for review.")) : result.valid ? t("Проверьте поля с отметкой «Попробуйте ещё».", "Look at the fields marked ‘Look again’, then try again.") : q.fields.some(field => field.answerRequirement) ? t("Проверьте отмеченные поля. Ответ пока не оценён.", "Check the marked fields. No result has been recorded.") : t("Некоторые ответы не удалось прочитать. Проверьте формат в отмеченных полях; результат ещё не записан.", "Some answers could not be read. Check the marked fields; no result has been recorded yet.")}</Feedback>}</div>
    {q.manual && <p className="muted">{q.fields.length?t("Проверяются только итоговые ответы. Сравните объяснение, рисунок и метод с разобранным решением; баллы за метод требуют проверки.", "The checker checks final answers only. Compare your explanation, sketch and method with the worked solution; method marks need review."):t("Решите задачу на бумаге, затем сравните работу с решением и критериями.", "Solve the complete problem on paper, then compare your working with the solution and marking guidance.")}</p>}
    <QuestionSupport storageKey={temporary ? null : draftKey+'.support'} compatibleStorageKeys={(compatibleDraftVersions??[]).map(v=>topic.storage+".draft."+(actor?.id??"guest")+"."+v+"."+q.uid+".support")} manual={q.manual} maximum={q.marks} enabled={enabled} attempted={attempted} onPaperFinished={()=>setPaper(true)} onPaperAttempt={()=>onActivity?.({ attempted: true })} onSelfMark={points=>onActivity?.({ attempted: true, selfPoints: points })} onHelp={()=>{setHelpUsed(true);save(answers,true);}} request={requestSupport} assess={actor&&!lens&&!temporary?points=>api(topic.api+'/self-assess','POST',{uid:q.uid,version:topic.version,points}):undefined}/>
    <ReportError disabled={!reportReady} source={{topic:topic.key,uid:q.uid,version:topic.version}}/>
    {storageIssue && <p role="alert">{t("Не удалось сохранить черновик в браузере. Не закрывайте страницу до окончания работы.", "This draft could not be saved in your browser. Keep the page open until you finish.")}</p>}
  </article>;
}
