"use client";

import Link from "next/link";
import Image from "next/image";
import {DiagramZoom} from "./diagram-zoom";
import { memo, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { Button, ButtonLink, Input } from "./controls";
import { api, MathContent } from "./ui";
import { useView } from "./view-state";
import { answerFormat } from "@/lib/square-presentation";
import type { SquareExample, SquareLesson } from "@/lib/square-model";
import type { StudyBlock, StudyCheck, StudyCheckpoint, StudyCheckResult, StudyLesson, StudyPaperQuestion, StudySection } from "@/lib/study-lesson-model";
import { checkpointAnchor, type StudySessionState } from "./study-checkpoint-progress";
import { MatrixInput } from "./matrix-input";
import { MixedNumberInput } from "./mixed-number-input";
import styles from "./lesson-study.module.css";
import { inlineLessonGlossary } from "@/lib/lesson-glossary";
import { useLessonGlossary } from "./lesson-glossary";
import { StudyExplorer } from "./study-explorer";

const levelNames = { core: "Core", further: "Further applications", extension: "Extension" };
const optionalSection = (section: StudySection) =>
  section.requirementStatus === "optional" || section.level === "extension" && section.requirementStatus !== "required";
const exampleAnchor = (index: number) => "worked-example-" + (index + 1);
const subscribeToHydration = () => () => {};
type StudyTeaching = { topic: Pick<SquareLesson["topic"], "path" | "lessonId">; examples: SquareLesson["examples"] };
type RecordCheckpoint = (checkpoint: StudyCheckpoint) => void;

export function LessonStudy({ lesson, study, activeId, checkpoints = {}, onCheckpoint, session = "ready", readerGlossary = false, children }: {
  lesson: StudyTeaching; study: StudyLesson; activeId: string; checkpoints?: Record<string, StudyCheckpoint>;
  onCheckpoint?: RecordCheckpoint; session?: StudySessionState; readerGlossary?: boolean; children?: ReactNode;
}) {
  const { glossary, related } = study;
  const glossaryId = useId();
  const sections = useMemo(() => readerGlossary ? inlineLessonGlossary(study, glossaryId) : study.sections, [readerGlossary, study, glossaryId]);
  const glossaryPopup = useLessonGlossary(readerGlossary ? glossary : [], glossaryId);
  const interactive = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const selected = Math.max(0, sections.findIndex(section => section.id === activeId));
  const totalMinutes = sections.reduce((sum, section) => sum + section.minutes, 0);
  const extensionMinutes = sections.reduce((sum, section) => sum + (optionalSection(section) ? section.minutes : 0), 0);
  const additionalMaths = lesson.topic.lessonId.startsWith("addmaths-0606-");
  const igcse0580 = lesson.topic.path.startsWith("/courses/maths4u-0580/");
  const extensionName = additionalMaths ? "Further practice" : igcse0580 ? "Extra practice" : levelNames.extension;
  const duration = extensionMinutes === totalMinutes
    ? "About " + totalMinutes + " min · " + extensionName
    : extensionMinutes
    ? (totalMinutes - extensionMinutes) + " min lesson + " + extensionMinutes + " min " + extensionName
    : "About " + totalMinutes + " min";
  const revision = lesson.topic.path + "?view=revision";
  const revisionLink = <ButtonLink href={revision} className={styles.revisionLink}>Quick revision sheet (A4)</ButtonLink>;
  const level = (section: StudySection) => {
    const depth = optionalSection(section) ? extensionName
      : section.requirementStatus === "required" ? section.level === "core" ? "Required" : "Required · advanced"
      : section.level === "core" && (additionalMaths || igcse0580) ? "Essential" : levelNames[section.level];
    const tier = section.syllabusTier === "extended" ? "Extended syllabus" : section.syllabusTier === "core" ? "Core syllabus" : "";
    return tier ? tier + " · " + depth : depth;
  };
  const sectionInfo = (section: StudySection) => level(section) + " · about " + section.minutes + " min";
  function contents() {
    return <nav aria-label="In this lesson"><ol className={styles.contents}>
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={"#" + section.id}
            aria-current={index === selected ? "location" : undefined}
            onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>
            <span className={styles.sectionNumber} aria-hidden="true">{index + 1}</span>
            <span>{section.label}<small>{level(section)} · {section.minutes} min</small></span>
          </a>
        </li>
      ))}
    </ol></nav>;
  }
  const words = !readerGlossary && <dl className={styles.glossaryList}>{glossary.map(word => (
    <div key={word.term}>
      <dt>{word.term}</dt>
      <dd><MathContent html={word.definition} /></dd>
    </div>
  ))}</dl>;
  return <section id="notes" className={styles.notesLayout} aria-label="Lesson notes" data-interactive={interactive ? "" : undefined}
    onClick={readerGlossary ? glossaryPopup.handleInlineClick : undefined}>
    <aside className={styles.sidebar} data-reading-extra>
      <div className={styles.desktopContents}>
        <div className={"card " + styles.sidebarCard}>
          <div className={styles.contentsHeading}><strong>In this lesson</strong><span>{duration}</span></div>
          {contents()}
          {revisionLink}
        </div>
        {!readerGlossary && <div className={"card " + styles.sidebarCard}><strong>Key words</strong>{words}</div>}
      </div>
      <details className={styles.mobileContents}>
        <summary>In this lesson</summary>
        {extensionMinutes > 0 && <p>{duration}</p>}
        {contents()}
        {!readerGlossary && <details className={styles.mobileGlossary}><summary>Key words</summary>{words}</details>}
        {revisionLink}
      </details>
    </aside>
    <div className={styles.reading}>
      {glossaryPopup.glossary}
      {study.sessions?.length ? <StudySessions study={study} checkpoints={checkpoints} /> : null}
      {sections.map((section, index) => {
        const previous = sections[index - 1], next = sections[index + 1];
        const nextRequired = sections.slice(index + 1).find(candidate => !optionalSection(candidate));
        return <section key={section.id} id={section.id} className={styles.noteSection} tabIndex={-1} aria-labelledby={section.id + "-title"}>
          <header className={styles.sectionHeading}>
            {section.previousIds?.map(id => <span key={id} id={id} className={styles.previousSectionAnchor} aria-hidden="true" />)}
            <p>Section {index + 1} of {sections.length} · {sectionInfo(section)}</p>
            <h2 id={section.id + "-title"}>{section.title}</h2>
            <MathContent html={section.intro} />
          </header>
          {section.blocks.map((block, i) => (
            <LessonBlock key={block.kind === "check" ? block.id : i} block={block} lesson={lesson} onCheckpoint={onCheckpoint} session={session} />
          ))}
          {index === sections.length - 1 && children}
          {index === sections.length - 1 && related?.length ? (
            <nav data-reading-extra aria-label="Related topics" className={styles.related}>
              <strong>You’ll use this again</strong>
              {related.map(link => <Link key={link.href} href={link.href}>{link.title}</Link>)}
            </nav>
          ) : null}
          <nav aria-label={section.label + " navigation"} className={styles.sectionNavigation}>
            {previous && <a className="ui-button ui-button--outline" href={"#" + previous.id}>{"← " + previous.label}</a>}
            {next && optionalSection(next) && <a className="ui-button ui-button--outline" href={"#" + next.id}>{extensionName + " · " + next.label + " →"}</a>}
            {nextRequired
              ? <a className="ui-button ui-button--primary" href={"#" + nextRequired.id}>{"Next · " + nextRequired.label + " →"}</a>
              : <a className="ui-button ui-button--primary" href="#practice">Go to practice →</a>}
          </nav>
        </section>;
      })}
    </div>
  </section>;
}

function StudySessions({ study, checkpoints }: { study: StudyLesson; checkpoints: Record<string, StudyCheckpoint> }) {
  const sessions = study.sessions!;
  const sectionMinutes = new Map(study.sections.map(section => [section.id, section.minutes]));
  const ready = (id: string) => Boolean(checkpoints[id]?.correct && !checkpoints[id].helpUsed);
  const next = sessions.find(session => !session.exitChecks.every(ready));
  const nextCheck = next?.exitChecks.find(id => !ready(id));
  const resume = next && next.exitChecks.some(id => checkpoints[id]);
  return <section className={"card stack " + styles.sessions} aria-label="Study sessions">
    <h2>Study sessions</h2>
    <p>Answer the checkpoints in a session without a hint before moving on.</p>
    <ol>{sessions.map(session => {
      const done = session.exitChecks.filter(ready).length;
      const minutes = session.sections.reduce((total, id) => total + (sectionMinutes.get(id) ?? 0), 0);
      return <li key={session.id} aria-current={next?.id === session.id ? "step" : undefined}>
        <a href={"#" + session.sections[0]}>{session.title}</a><span> · {minutes} min</span>
        <p>{session.goal}</p>
        <small>{done} of {session.exitChecks.length} checkpoints answered independently</small>
      </li>;
    })}</ol>
    <div className={styles.actions}>{next
      ? <a className="ui-button ui-button--primary" href={"#" + (resume && nextCheck ? checkpointAnchor(nextCheck) : next.sections[0])}>{resume ? "Continue this session →" : next === sessions[0] ? "Start the first session →" : "Start the next session →"}</a>
      : <a className="ui-button ui-button--primary" href="#practice">Continue to practice →</a>}</div>
  </section>;
}

export function StudyExampleList({ study, examples }: { study: StudyLesson; examples: SquareExample[] }) {
  return <div className={styles.exampleIndex}>
    {study.sections.map(section => {
      const items = section.blocks.filter(block => block.kind === "example");
      if (!items.length) return null;
      return <div key={section.id}>
        <h3>{section.label}</h3>
        <ul>{items.map(item => <li key={item.index}><a href={"#" + exampleAnchor(item.index)}>{examples[item.index].title}</a></li>)}</ul>
      </div>;
    })}
  </div>;
}

const labels = { key: "Key idea", mistake: "Common mistake", tip: "Exam tip" };
function LessonFigure({ figure }: { figure: import("@/lib/study-lesson-model").StudyFigure }) {
  const { src, alt, caption, width, height } = figure;
  const image = <Image src={src} alt={alt} width={width} height={height} unoptimized />;
  return <figure className={styles.figure}>
    {/^\/assets\/study\/(?:9231-mechanics|9231\/mechanics|9709\/stage12b-(?:forces|friction|connected|general-motion|momentum))\//.test(src) ? <DiagramZoom>{image}</DiagramZoom> : image}
    <figcaption><MathContent html={caption} /></figcaption>
  </figure>;
}

const LessonBlock = memo(function LessonBlock({ block, lesson, onCheckpoint, session }: { block: StudyBlock; lesson: StudyTeaching; onCheckpoint?: RecordCheckpoint; session: StudySessionState }) {
  switch (block.kind) {
    case "paperTest":
      return <div data-chapter-test={block.id}><StudyWrittenQuestions questions={block.questions}
        paper={block.gated ? { id: block.id, lessonId: lesson.topic.lessonId } : undefined} /></div>;
    case "motionlab":
    case "hooke":
    case "mechanics":
    case "exploration":
    case "parabola":
    case "inverseReflection":
    case "lineCircle":
    case "arcChord":
    case "unitCircle":
    case "seriesConvergence":
    case "pascalBinomial":
    case "uniformAcceleration":
    case "forceLab":
    case "frictionLab":
    case "connectedLab":
    case "generalMotionLab":
    case "momentumLab":
    case "workEnergyLab":
    case "powerLab":
    case "representationLab":
    case "centreLab":
    case "variationLab":
    case "probabilityLab":
    case "countingLab":
    case "distributionLab":
    case "binomialGeometricLab":
    case "normalLab":
    case "algebraLab":
    case "logarithmLab":
    case "trigonometryLab":
    case "differentiationLab":
    case "integrationLab":
    case "numericalMethodsLab":
    case "furtherAlgebraLab":
    case "furtherCalculusLab":
    case "vectorsLab":
    case "differentialEquationsLab":
    case "complexNumbersLab":
    case "numberTypesLab":
    case "setsLab":
    case "powersRootsLab":
    case "equivalentFormsLab":
    case "orderingLab":
    case "operationsLab":
    case "indicesLab":
    case "standardFormLab":
    case "estimationLab":
    case "limitsLab":
    case "ratioLab":
    case "ratesLab":
    case "percentagesLab":
    case "calculatorLab":
    case "timeLab":
    case "moneyLab":
    case "growthDecayLab":
    case "surdsLab":
    case "introAlgebraLab":
    case "manipulationLab":
    case "algebraicFractionsLab":
    case "indicesIILab":
    case "equationsLab":
    case "inequalitiesLab":
    case "sequencesLab":
    case "algebraProportionLab":
    case "practicalGraphsLab":
    case "functionGraphsLab":
    case "signedArea":
    case "secantTangent":
      return <StudyExplorer block={block} />;
    case "example":
      return <ExampleSteps example={lesson.examples[block.index]} id={exampleAnchor(block.index)} tryFirst={block.tryFirst} />;
    case "check":
      return <YourTurn check={block} lessonId={lesson.topic.lessonId} onCheckpoint={onCheckpoint} session={session} />;
    case "figure":
      return <LessonFigure figure={block.figure} />;
    case "further":
      return <details className={"card " + styles.further}><summary>{block.title}</summary><MathContent html={block.html} /></details>;
    case "text":
      return <div id={block.id} className={"card " + styles.method} tabIndex={block.id ? -1 : undefined}>
        {block.title && <h3>{block.title}</h3>}
        <MathContent html={block.html} />
      </div>;
    default: {
      const callout = <aside className={styles.callout} data-tone={block.kind}>
        <strong>{labels[block.kind]}</strong>
        <MathContent html={block.html} />
      </aside>;
      if (!block.figure) return callout;
      return <div className={styles.illustrated}>
        {callout}
        <LessonFigure figure={block.figure} />
      </div>;
    }
  }
});

function ExampleSteps({ example, id, tryFirst }: { example: SquareExample; id: string; tryFirst?: boolean }) {
  const steps = example.steps ?? [example.solution];
  const initial = tryFirst ? 0 : 1;
  const [shown, setShown] = useState(initial);
  const complete = shown === steps.length;
  return <article id={id} tabIndex={-1} className={styles.example}>
    <p className={styles.eyebrow}>Worked example</p>
    <h3>{example.title}</h3>
    <MathContent html={example.question} />
    {tryFirst && shown === 0 && <p className={styles.tryFirst}>Try it on paper first.</p>}
    <ol className={styles.steps} id={id + "-steps"} aria-live="polite" data-pending={shown === 0 ? "" : undefined}>
      {steps.map((step, i) => <li key={i} data-pending={i >= shown ? "" : undefined}><MathContent html={step} /></li>)}
    </ol>
    {steps.length > initial && <div className={styles.actions}>
      <Button type="button" variant={complete ? "outline" : "primary"} aria-controls={id + "-steps"}
        onClick={() => setShown(complete ? initial : shown + 1)}>
        {complete ? (tryFirst ? "Hide steps" : "Back to first step") : shown === 0 ? "Show first step" : "Show next step"}
      </Button>
      {!complete && steps.length - shown > 1 && <Button type="button" aria-controls={id + "-steps"} onClick={() => setShown(steps.length)}>Show all steps</Button>}
    </div>}
  </article>;
}

export function ExtraStudyPractice({ checks, lessonId, onCheckpoint, session = "ready", label = "Extra practice from this lesson" }: { checks: StudyCheck[]; lessonId: string; onCheckpoint?: RecordCheckpoint; session?: StudySessionState; label?: string }) {
  return <details className={styles.extraPractice}>
    <summary>{label}</summary>
    <div>{checks.map(check => <YourTurn key={check.id} check={check} lessonId={lessonId} onCheckpoint={onCheckpoint} session={session} supplementary />)}</div>
  </details>;
}

type PaperReview = Record<string, Pick<StudyPaperQuestion, "solution" | "marking" | "solutionGraphic">>;

export function StudyWrittenQuestions({ questions, paper }: {
  questions: StudyPaperQuestion[];
  paper?: { id: string; lessonId: string };
}) {
  const [solutions, setSolutions] = useState<PaperReview>();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const support = !paper || !!solutions;
  return <>{questions.map(q => {
    const graphic = solutions?.[q.id]?.solutionGraphic ?? q.solutionGraphic;
    return <details key={q.id} id={q.id} className="exam-starter">
    <summary><strong>{q.title}</strong> <span className="muted">{q.marks} marks</span></summary>
    <MathContent html={q.question} />
    {support && <>
      {q.hint && <details><summary>Hint</summary><MathContent html={q.hint} /></details>}
      <details><summary>Worked solution</summary><MathContent html={solutions?.[q.id]?.solution ?? q.solution} />
        {graphic && <Image unoptimized src={`data:image/svg+xml;base64,${graphic.svgBase64}`} alt={graphic.alt}
          width={graphic.width} height={graphic.height} style={{maxWidth:"100%",height:"auto"}} />}
      </details>
      {(solutions?.[q.id]?.marking ?? q.marking) && <details><summary>Marking guidance</summary>
        <MathContent html={(solutions?.[q.id]?.marking ?? q.marking)!} /></details>}
    </>}
    </details>;
  })}{paper && !support && <>
    <Button type="button" disabled={loading} onClick={async () => {
      setLoading(true);
      setFailed(false);
      try {
        const data = await api<{ paper: PaperReview }>("learning/study-solution", "POST", { ...paper, completedPaper: true });
        setSolutions(data.paper);
      } catch { setFailed(true); }
      finally { setLoading(false); }
    }}>{loading ? "Loading solutions…" : "I’ve finished the test"}</Button>
    {failed && <p role="alert">Solutions could not be loaded. Try again.</p>}
  </>}</>;
}

function YourTurn({ check, lessonId, onCheckpoint, session, supplementary = false }: { check: StudyCheck; lessonId: string; onCheckpoint?: RecordCheckpoint; session: StudySessionState; supplementary?: boolean }) {
  const id = useId(), lens = useView();
  const [solution, setSolution] = useState<string | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [loadingSolution, setLoadingSolution] = useState(false);
  const [solutionFailed, setSolutionFailed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hint, setHint] = useState(false);
  const [helpUsed, setHelpUsed] = useState(false);
  const attempt = useRef<{ signature: string; key: string }>(null);
  const [result, setResult] = useState<StudyCheckResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const preview = lens?.mode === "USER";
  const { fields } = check;
  const simple = fields.length === 1 && !["choice", "matrix"].includes(fields[0].type) && !fields[0].mixedNumber;
  const complete = fields.every(field => answers[field.key]?.trim());
  const actions = <>
    <Button variant="primary" disabled={busy || preview || session === "loading" || !complete} type="submit">{busy ? "Checking…" : session === "loading" ? "Preparing check…" : "Check"}</Button>
    <Button type="button" aria-expanded={hint} aria-controls={id + "-hint"} onClick={() => { if (!hint) setHelpUsed(true); setHint(!hint); }}>Hint</Button>
    {check.solutionAvailable && (hint || result) && <Button type="button" disabled={loadingSolution || busy || preview}
      aria-expanded={solutionOpen} aria-controls={id + "-solution"} onClick={async () => {
        if (solutionOpen) { setSolutionOpen(false); return; }
        setHelpUsed(true);
        if (solution !== null) { setSolutionOpen(true); return; }
        setLoadingSolution(true); setSolutionFailed(false);
        try {
          const help = await api<{ html: string }>("learning/study-solution", "POST", { lessonId, id: check.id }, session === "device" ? "omit" : "same-origin");
          setSolution(help.html); setSolutionOpen(true);
        } catch { setSolutionFailed(true); }
        finally { setLoadingSolution(false); }
      }}>{loadingSolution ? "Loading solution…" : "Worked solution"}</Button>}
  </>;
  function change(key: string, value: string) {
    setAnswers(current => ({ ...current, [key]: value }));
    setResult(null);
    setFailed(false);
  }
  function restart() {
    setAnswers({});
    setHint(false);
    setSolutionOpen(false);
    setSolutionFailed(false);
    setHelpUsed(false);
    setResult(null);
    attempt.current = null;
  }
  return <form id={checkpointAnchor(check.id)} className={styles.yourTurn} aria-label={(check.title ?? fields[0].label) + " quick check"} data-study-check={check.id}
    onSubmit={async event => {
      event.preventDefault();
      if (busy || preview || session === "loading" || !complete) return;
      setBusy(true);
      setFailed(false);
      try {
        const values = fields.length === 1 ? { answer: answers[fields[0].key] } : { answers };
        const signature = JSON.stringify([fields.map(field => answers[field.key]), helpUsed]);
        if (onCheckpoint && attempt.current?.signature !== signature) attempt.current = { signature, key: crypto.randomUUID() };
        const recording = onCheckpoint && attempt.current ? { event: { key: attempt.current.key, helpUsed } } : {};
        const checked = await api<StudyCheckResult>("learning/study-check", "POST", { lessonId, id: check.id, ...values, ...recording }, session === "device" ? "omit" : "same-origin");
        setResult(checked);
        if (checked.checkpoint) onCheckpoint?.(checked.checkpoint);
      } catch {
        setFailed(true);
      } finally {
        setBusy(false);
      }
    }}>
    {(!supplementary || check.title) && <h3>{check.title ?? "Your turn"}</h3>}
    <MathContent html={check.prompt} />
    <noscript><p>Work out your answer on paper. Enable JavaScript to check it here.</p></noscript>
    {fields.map(field => {
      const fieldId = id + "-" + field.key;
      const format = answerFormat(field);
      const label = field.labelHtml ? <span dangerouslySetInnerHTML={{ __html: field.labelHtml }} /> : field.label.replace(/([=<>≤≥]\s*)-(?=\d)/g, "$1−");
      if (field.options) return <fieldset key={field.key} className={styles.checkChoices}>
        <legend>{label}</legend>
        {Object.entries(field.options).map(([value, html]) => <label key={value}>
          <Input type="radio" name={fieldId} value={value} checked={answers[field.key] === value}
            disabled={busy || preview} onChange={() => change(field.key, value)} />
          <MathContent html={html} />
        </label>)}
      </fieldset>;
      if (field.type === "matrix" && field.rows && field.columns) return <div key={field.key}>
        <MatrixInput label={field.label} rows={field.rows} columns={field.columns} columnLabels={field.geometry ? (field.geometry === "line" ? ["Position", "Direction"] : ["Position", "First direction", "Second direction"]) : undefined} value={answers[field.key] ?? ""}
          readOnly={busy || preview} describedBy={fieldId + "-format " + id + "-result"}
          invalid={result ? result.status !== "correct" : undefined} onChange={value=>change(field.key,value)} />
        <p className={styles.format} id={fieldId + "-format"}>{format.en}</p>
      </div>;
      if (field.mixedNumber) return <div key={field.key}>
        <MixedNumberInput label={field.label} value={answers[field.key] ?? ""} readOnly={busy || preview}
          describedBy={fieldId + "-format " + id + "-result"} invalid={result ? result.status !== "correct" : undefined}
          onChange={value => change(field.key, value)} />
        <p className={styles.format} id={fieldId + "-format"}>{format.en}</p>
      </div>;
      return <div key={field.key}>
        <label htmlFor={fieldId}>{label}</label>
        <div className={simple ? styles.answerRow : styles.studyInput}>
          <Input id={fieldId} value={answers[field.key] ?? ""} readOnly={busy || preview} required maxLength={400}
            autoComplete="off" spellCheck={false} placeholder={field.inverseAngle ? "Exact value" : format.placeholder}
            aria-describedby={fieldId + "-format " + id + "-result"}
            aria-invalid={simple && result ? result.status !== "correct" : undefined}
            onChange={event => change(field.key, event.target.value)} />
          {simple && actions}
        </div>
        <p className={styles.format} id={fieldId + "-format"}>{field.inverseAngle
          ? (field.type === "set" ? "Give all exact angles. You can type asin, acos or atan." : "Give the exact angle. You can type asin, acos or atan.")
          : format.en}</p>
      </div>;
    })}
    {!simple && <div className={styles.actions}>{actions}</div>}
    <div className={styles.hint} id={id + "-hint"} hidden={!hint}>{hint && <MathContent html={check.hint} />}</div>
    {check.solutionAvailable && <div className={styles.hint} id={id + "-solution"} hidden={!solutionOpen}>
      <strong>Worked solution</strong>
      <p>Compare every step with your own working. Then try a fresh practice question without help.</p>
      {solution !== null && <MathContent html={solution} />}
    </div>}
    {solutionFailed && <p role="alert">The worked solution could not be loaded. Try again.</p>}
    <div id={id + "-result"} aria-live="polite">
      {result && <div className={styles.checkResult} data-status={result.status}>
        <strong>{result.status === "correct" ? "Correct" : result.status === "format" ? "Check the format" : "Try again"}</strong>
        <MathContent html={result.feedback} />
        {result.checkpoint && (!result.checkpoint.correct || result.checkpoint.helpUsed) && <p><a href="#review">See this checkpoint in Review →</a></p>}
        {result.checkpoint?.helpUsed && <Button type="button" disabled={loadingSolution} onClick={restart}>Start a new attempt</Button>}
      </div>}
      {failed && <p className={styles.checkResult} data-status="retry">The answer could not be checked. Try again.</p>}
    </div>
  </form>;
}
