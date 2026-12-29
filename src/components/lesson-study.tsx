"use client";

import {assessmentChapters} from "@/lib/night-assessment-index";
import { lowerLessonsFor } from "@/lib/public-lower-lessons";
import { publicLessonsFor } from "@/lib/public-lesson";
import { advancedLessons, advancedReaderPath } from "@/lib/public-advanced-lessons";
import { additionalLessons } from "@/lib/public-additional-lessons";
import { numberEdition } from "@/lib/number-path";
import { measurementTopic, measurementTitles } from "@/lib/measurement-index";
import { normalPilot, prismPilot, publicPilot, rootsPilot, symmetryPilot } from "@/lib/lesson-pilots";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import {DiagramZoom} from "./diagram-zoom";
import { Fragment, memo, useContext, useId, useMemo, useState, useSyncExternalStore } from "react";
import type { ReactNode, RefObject } from "react";
import { Button, ButtonLink } from "./controls";
import { api, MathContent, useLocale } from "./ui";
import type { SquareExample, SquareLesson } from "@/lib/square-model";
import type { StaffStudyAssessment, StudyBlock, StudyCheck, StudyCheckpoint, StudyLesson, StudyPaperQuestion, StudySection } from "@/lib/study-lesson-model";
import { checkpointAnchor, type StudySessionState } from "./study-checkpoint-progress";
import { YourTurn } from "./study-your-turn";
import styles from "./lesson-study.module.css";
import { inlineLessonGlossary } from "@/lib/lesson-glossary";
import { useLessonGlossary } from "./lesson-glossary";
import { StatisticsEnrichment } from "./statistics-enrichment";
import { StudyExplorer } from "./study-explorer";
import { ReaderDisplayContext, type useReaderDisplay } from "./reader-display";
import { StageSevenShare, SymmetryStart } from "./stage-seven-share";
import { currentStageSeven, stageSevenLessonNumbers } from "@/lib/stage-seven-navigation";
import { stage7Reviews } from "@/lib/stage7-review";
import { CloseSidebar, LessonMenu } from "./lesson-toolbar";

const levelNames = { core: "Core", further: "Further applications", extension: "Extension" };
const optionalSection = (section: StudySection) =>
  section.requirementStatus === "optional" || section.level === "extension" && section.requirementStatus !== "required";
const FractionExample = dynamic(() => import("./stage-seven-fractions").then(module => module.FractionExample));
const ExampleModel = dynamic(() => import("./stage-seven-models"));
const MiniLab = dynamic(() => import("./stage-seven-labs"));
const StageEightStudio = dynamic(() => import("./stage-eight-studio"));
const StageNineStudio = dynamic(() => import("./stage-nine-studio"));
const MeasurementLesson = dynamic(() => import("./measurement-lesson"));
const ConeLesson = dynamic(() => import("./cone-lesson"));
const NormalAreaLesson = dynamic(() => import("./normal-area-lesson"));
const QuadraticRootsLesson = dynamic(() => import("./quadratic-roots-lesson"));
const SymmetryLesson = dynamic(() => import("./symmetry-lesson"));
const NumberPathLesson = dynamic(()=>import("./number-path-lesson"),{ssr:false});
const NumberLesson = dynamic(() => import("./number-lesson"));
const PrismLesson = dynamic(() => import("./prism-lesson"));
const exampleAnchor = (index: number) => "worked-example-" + (index + 1);
const subscribeToHydration = () => () => {};
type StudyTeaching = { topic: Pick<SquareLesson["topic"], "path" | "lessonId"> & {version?:string}; examples: SquareLesson["examples"] };
type RecordCheckpoint = (checkpoint: StudyCheckpoint) => void;

export function LessonStudy({ lesson, study, activeId, checkpoints = {}, onCheckpoint, session = "ready", readerGlossary = false, introduction, menu, menuRef, children }: {
  lesson: StudyTeaching; study: StudyLesson; activeId: string; checkpoints?: Record<string, StudyCheckpoint>;
  onCheckpoint?: RecordCheckpoint; session?: StudySessionState; readerGlossary?: boolean; introduction?: ReactNode; children?: ReactNode;
  menuRef?: RefObject<HTMLDialogElement | null>;
  menu?: { title: string; links: ReactNode; display: ReturnType<typeof useReaderDisplay> };
}) {
  const { glossary, related } = study;
  const { t } = useLocale();
  const display = useContext(ReaderDisplayContext);
  const glossaryId = useId();
  const sections = useMemo(() => readerGlossary ? inlineLessonGlossary(study, glossaryId) : study.sections, [readerGlossary, study, glossaryId]);
  const glossaryPopup = useLessonGlossary(readerGlossary ? glossary : [], glossaryId, !!menu);
  const interactive = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const number = currentStageSeven(lesson.topic.lessonId, lesson.topic.version);
  const review = number && stage7Reviews[Number(number[0])-1];
  const current = interactive && number ? stage7Reviews.flat().find(item =>
    item.lesson === lesson.topic.lessonId && item.code === new URLSearchParams(location.search).get("s7review")) : undefined;
  const selected = Math.max(0, sections.findIndex(section => section.id === activeId));
  const totalMinutes = sections.reduce((sum, section) => sum + section.minutes, 0);
  const extensionMinutes = sections.reduce((sum, section) => sum + (optionalSection(section) ? section.minutes : 0), 0);
  const additionalMaths = lesson.topic.lessonId.startsWith("addmaths-0606-");
  const igcse0580 = lesson.topic.path.startsWith("/courses/maths4u-0580/");
  const conePilot = igcse0580 && lesson.topic.lessonId === "igcse-0580-mensuration-cones";
  const pathLesson=igcse0580 && numberEdition(lesson.topic.lessonId,lesson.topic.version);
  const publicLessons=igcse0580&&!pathLesson?publicLessonsFor(lesson.topic.lessonId)
    :/^\/courses\/maths4u-(9709|9231)-/.test(lesson.topic.path)?advancedLessons.filter(item=>
      item.topic===lesson.topic.lessonId&&advancedReaderPath(item.paper,item.topic)===lesson.topic.path)
    :additionalMaths?additionalLessons.filter(item=>item.topic===lesson.topic.lessonId)
    :lesson.topic.lessonId.startsWith("lower-0862-")?lowerLessonsFor(lesson.topic.lessonId):[];
  const pilot = publicPilot(lesson.topic.lessonId);
  const measure = igcse0580 ? measurementTopic(lesson.topic.lessonId) : undefined;
  const extensionName = additionalMaths ? "Further practice" : igcse0580 ? "Extra practice" : levelNames.extension;
  const duration = conePilot || pilot || measure || pathLesson ? "60 min + reference" : extensionMinutes === totalMinutes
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
  function contents(fullTitles = false) {
    return <nav aria-label="In this lesson"><ol className={styles.contents}>
      {pathLesson && <li><a href="#path-lesson" onClick={event=>event.currentTarget.closest("details")?.removeAttribute("open")}>
        <span className={styles.sectionNumber} aria-hidden="true">→</span><span>Interactive lesson<small>Read or present · 60 min</small></span>
      </a></li>}
      {pilot && <li><a href={"#"+pilot.prefix+"-lesson"} onClick={event=>event.currentTarget.closest("details")?.removeAttribute("open")}>
        <span className={styles.sectionNumber} aria-hidden="true">→</span><span>{pilot.title}<small>Read or present · 60 min</small></span>
      </a></li>}
      {measure && <li><a href="#measure-lesson" onClick={event=>event.currentTarget.closest("details")?.removeAttribute("open")}>
        <span className={styles.sectionNumber} aria-hidden="true">→</span><span>{measurementTitles[measure]}<small>Read or present · 60 min</small></span>
      </a></li>}
      {conePilot && <li><a href="#cone-lesson" onClick={event=>event.currentTarget.closest("details")?.removeAttribute("open")}>
        <span className={styles.sectionNumber} aria-hidden="true">→</span><span>Which height matters?<small>Cones · 60 min</small></span>
      </a></li>}
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={"#" + section.id}
            aria-current={index === selected ? "location" : undefined}
            onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>
            <span className={styles.sectionNumber} aria-hidden="true">{index + 1}</span>
            <span>{fullTitles ? section.title : section.label}<small>{level(section)} · {section.minutes} min</small></span>
          </a>
        </li>
      ))}
    </ol></nav>;
  }
  const words = (!readerGlossary || menu) && <dl className={styles.glossaryList}>{glossary.map(word => (
    <div key={word.term}>
      <dt>{word.term}</dt>
      <dd><MathContent html={word.definition} /></dd>
    </div>
  ))}</dl>;
  return <section id="notes" className={styles.notesLayout} aria-label="Lesson notes" data-interactive={interactive ? "" : undefined}
    onClick={readerGlossary ? glossaryPopup.handleInlineClick : undefined}>
    {measure && <MeasurementLesson key={measure} topic={measure} path={lesson.topic.path}/>}
    {conePilot && <ConeLesson path={lesson.topic.path} />}
    {pilot === normalPilot && <NormalAreaLesson path={lesson.topic.path}/>}
    {pilot === rootsPilot && <QuadraticRootsLesson path={lesson.topic.path}/>}
    {pilot === symmetryPilot && <SymmetryLesson path={lesson.topic.path}/>}
    {pathLesson && <NumberPathLesson key={lesson.topic.lessonId} id={lesson.topic.lessonId} path={lesson.topic.path}
      study={study} examples={lesson.examples} session={session}/>}
    {pilot && "topic" in pilot && <NumberLesson key={pilot.id} pilot={pilot} path={lesson.topic.path}/>}
    {pilot === prismPilot && <PrismLesson path={lesson.topic.path}/>}
    {menu && menuRef && <LessonMenu menu={menuRef} title={menu.title} links={menu.links} display={menu.display} revision={revision}>
        {contents(true)}
        {glossary.length > 0 && <details><summary>{t("Словарь урока", "Lesson glossary")}</summary>{words}</details>}
        {lesson.topic.path.includes("/maths4u-0862-stage-7/") && <StageSevenShare path={lesson.topic.path} />}
    </LessonMenu>}
    {(!menu || menu.display.standalone) && <aside className={styles.sidebar} data-reading-extra id={display?.standalone ? display.contentsId : undefined}>
      <div className={styles.desktopContents}>
        <div className={"card " + styles.sidebarCard}>
          <div className={styles.contentsHeading}>
            <strong>In this lesson</strong>
            {display?.standalone && <CloseSidebar display={display} />}
            <span>{duration}</span>
          </div>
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
    </aside>}
    <div className={styles.reading}>
      {publicLessons.length>0&&<div data-reading-extra className={styles.actions}>
        {publicLessons.map((item,index)=><Link key={item.id} className={index?"button secondary":"button"} href={item.path+"#"+item.anchor+"/60"} prefetch={false}>{item.name} · Start 60 min lesson →</Link>)}
        <Link className="button secondary" href={publicLessons[0].path} prefetch={false}>Public lessons</Link>
      </div>}
      {introduction}
      {glossaryPopup.glossary}
      {sections.some(section => section.id === "puzzle-study") && <nav aria-label="Puzzle challenge" className={styles.related}>
        <a className="ui-button ui-button--primary" href="#puzzle-study">Start the puzzle investigation</a>
        {sections.some(section => section.id === "puzzle-week") && <a href="#puzzle-week">One week later</a>}
      </nav>}
      {study.sessions?.length ? <StudySessions study={study} checkpoints={checkpoints} /> : null}
      {sections.map((section, index) => {
        const previous = sections[index - 1], next = sections[index + 1];
        const nextRequired = sections.slice(index + 1).find(candidate => !optionalSection(candidate));
        return <section key={section.id} id={section.id} className={styles.noteSection} tabIndex={-1} aria-labelledby={section.id + "-title"}>
          <header className={styles.sectionHeading}>
            {section.previousIds?.map(id => <span key={id} id={id} className={styles.previousSectionAnchor} aria-hidden="true" />)}
            {!menu && <p>Section {index + 1} of {sections.length} · {sectionInfo(section)}</p>}
            <h2 id={section.id + "-title"}>{section.title}</h2>
            <MathContent html={section.intro} />
          </header>
          {index===0 && !menu?.display.focused && !display?.focused && (review || sections.some(section => section.id === "apply")) && <nav aria-label="Independent work" className={styles.related}>
            {sections.some(section => section.id === "apply") && <a href="#apply">Try it yourself →</a>}
            {review && <details id="stage7-review"><summary>Stage 7 review · Chapter {number?.[0]}</summary>
              <p>Try 1–5 without hints. Return in a week for 6.</p>
              <ol>{review.map(item=><li key={item.code}><a href={item.href}>{item.title}</a>{item.slot===6?" · One week later":""}</li>)}</ol>
            </details>}
          </nav>}
          {section.id === "symmetry-trail" && <SymmetryStart />}
          {index===0 && !menu?.display.focused && !display?.focused && sections.filter(s=>/^s[89]-transfer$/.test(s.id)).map(s=>
            <nav key={s.id} className={styles.related} aria-label="Independent work"><a href={"#"+s.id}>Try a different problem →</a></nav>)}
          {section.id==="s8-transfer" && /-s8-(expressions|equations-intervals|test-a-pattern)$/.test(lesson.topic.lessonId) &&
            <StageEightStudio key={lesson.topic.lessonId} id={lesson.topic.lessonId}/>}
          {section.id==="s9-transfer" && <StageNineStudio id={lesson.topic.lessonId}/>}
          {section.id === "apply" && <MiniLab lesson={stageSevenLessonNumbers.get(lesson.topic.lessonId)} />}
          {section.blocks.map((block, i) => (
            <Fragment key={block.kind === "check" ? block.id : i}>
              <LessonBlock block={block} lesson={lesson}
                checkpoints={block.kind === "guidedChecks" ? checkpoints : undefined} onCheckpoint={onCheckpoint} session={session} />
              {block.kind==="check" && current?.check===block.id && <nav className={styles.related} aria-label="Review progress">
                <strong>Chapter {current.chapter} · {current.slot} of 6</strong>
                {current.slot<6?<a href={stage7Reviews[current.chapter-1][current.slot].href}>
                  {current.slot===5?"Question 6 · Open next week":"Next question →"}</a>:<a href="#stage7-review">Back to review</a>}
              </nav>}
            </Fragment>
          ))}
          {section.practiceLinks?.length ? (
            <nav aria-label="Independent practice" className={styles.related}>
              <strong>Try on your own</strong>
              {section.practiceLinks.map(link => <a key={link.href} href={link.href}>{link.title}</a>)}
            </nav>
          ) : null}
          {section.studyLinks?.length ? (
            <nav aria-label="Continue this skill" className={styles.related}>
              {section.studyLinks.map(link => <a key={link.href} href={link.href}
                className={section.id === "puzzle-study" && link.title.endsWith("→") ? "ui-button ui-button--primary" : undefined}>{link.title}</a>)}
            </nav>
          ) : null}
          {index === sections.length - 1 && children}
          {index === sections.length - 1 && study.previousTopic && <Link data-reading-extra href={study.previousTopic.href}>
            ← Previous lesson · {study.previousTopic.title}
          </Link>}
          {index === sections.length - 1 && related?.length ? (
            <nav data-reading-extra aria-label="Related topics" className={styles.related}>
              <strong>You’ll use this again</strong>
              {related.map(link => <Link key={link.href} href={link.href}>{link.title}</Link>)}
            </nav>
          ) : null}
          {section.id !== "puzzle-study" && <nav aria-label={section.label + " navigation"} className={styles.sectionNavigation}>
            {previous && <a className="ui-button ui-button--outline" href={"#" + previous.id}>{"← " + previous.label}</a>}
            {next && optionalSection(next) && <a className="ui-button ui-button--outline" href={"#" + next.id}>{extensionName + " · " + next.label + " →"}</a>}
            {nextRequired
              ? <a className="ui-button ui-button--primary" href={"#" + nextRequired.id}>{"Next · " + nextRequired.label + " →"}</a>
              : <a className="ui-button ui-button--primary" href="#practice">Go to practice →</a>}
          </nav>}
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

const LessonBlock = memo(function LessonBlock({ block, lesson, checkpoints, onCheckpoint, session }: {
  block: StudyBlock; lesson: StudyTeaching; checkpoints?: Record<string, StudyCheckpoint>;
  onCheckpoint?: RecordCheckpoint; session: StudySessionState;
}) {
  switch (block.kind) {
    case "guidedChecks": {
      const next = block.checks.findIndex(check => !checkpoints?.[check.id]?.correct);
      return <section className="card stack" aria-label={block.title} id={block.id}>
        <h3>{block.title}</h3>
        <MathContent html={block.prompt} />
        <p role="status">{next < 0 ? "All steps complete." : `Step ${next + 1} of ${block.checks.length}`}</p>
        {block.checks.map((check, i) => {
          if (next >= 0 && i > next) return null;
          const step = <YourTurn check={check} lessonId={lesson.topic.lessonId} onCheckpoint={onCheckpoint} session={session} />;
          return i === next ? <div key={check.id}>{step}</div> :
            <details key={check.id}><summary>{check.title ?? "Completed step"}</summary>{step}</details>;
        })}
      </section>;
    }
    case "paperTest":
      return <div data-chapter-test={block.id}>
        {block.print && <p><ButtonLink href={lesson.topic.path + "?view=paper"}>Print question paper (A4)</ButtonLink></p>}
        <StudyWrittenQuestions questions={block.questions} openQuestions={!!block.print}
          paper={block.gated ? { id: block.id, lessonId: lesson.topic.lessonId } : undefined} /></div>;
    case "motionlab":
    case "hooke":
    case "mechanics":
    case "exploration":
    case "furtherLab":
    case "parabola":
    case "completingSquare":
    case "quadraticDecision":
    case "lineParabola":
    case "polynomialDivision":
    case "polynomialRemainder":
    case "polynomialCubic":
    case "intervalReasoning":
    case "inverseReflection":
    case "lineCircle":
    case "circleConstruction":
    case "arcChord":
    case "circularMeasureLab":
    case "unitCircle":
    case "addmathsTrigLab":
    case "addmathsCountingLab":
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
    case "twoPartRatioLab":
    case "massRatioLab":
    case "proportionTableLab":
    case "robotTrackLab":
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
    case "sketchCurvesLab":
    case "igcseDifferentiationLab":
    case "igcseFunctionsLab":
    case "igcseCoordinatesLab":
    case "igcseGeometryLab":
    case "igcseMensurationLab":
    case "igcseTrigonometryLab":
    case "igcseTransformationsLab":
    case "igcseProbabilityLab":
    case "igcseStatisticsLab":
    case "signedArea":
    case "additionalExperiment":
    case "secantTangent": {
      const explorer = <StudyExplorer block={block} />;
      if (!/^\/courses\/maths4u-(9231|9709)-/.test(lesson.topic.path)) return explorer;
      // Resolving a signed-in account replaces the guest tree. Accepting input
      // during that interval would silently discard the first change.
      const pending = session === "loading";
      return <div className={styles.labSlot} aria-busy={pending}>
        {pending && <span role="status">Loading controls…</span>}
        <div inert={pending}>{explorer}</div>
      </div>;
    }
    case "statisticsEnrichment":
      return <StatisticsEnrichment items={block.items}/>;
    case "example":
      return <ExampleSteps example={lesson.examples[block.index]} id={exampleAnchor(block.index)} tryFirst={block.tryFirst}
        model={currentStageSeven(lesson.topic.lessonId,lesson.topic.version)} index={block.index}
        fractionIndex={block.fractionModel ? block.index : undefined} />;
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

function ExampleSteps({ example, id, tryFirst, fractionIndex,model,index }: { example: SquareExample; id: string; tryFirst?: boolean; fractionIndex?: number; model?: string; index:number }) {
  const steps = example.steps ?? [example.solution];
  const initial = tryFirst ? 0 : 1;
  const [shown, setShown] = useState(initial);
  const complete = shown === steps.length;
  return <article id={id} tabIndex={-1} className={styles.example}>
    <p className={styles.eyebrow}>Worked example</p>
    <h3>{example.title}</h3>
    <MathContent html={example.question} />
    {model && <ExampleModel lesson={model} index={index} step={shown} complete={complete} />}
    {fractionIndex !== undefined && <FractionExample index={fractionIndex} step={shown} />}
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

const assessmentTitles = { "addmaths-counting": "Additional Mathematics permutations and combinations", "addmaths-trigonometry": "Additional Mathematics trigonometry", "addmaths-circular-measure": "Additional Mathematics circular measure", "addmaths-circles": "Additional Mathematics coordinate geometry of the circle", "addmaths-lines": "Additional Mathematics straight line graphs", "addmaths-logarithms": "Additional Mathematics logarithms and exponentials", "addmaths-equations": "Additional Mathematics equations and graphs", "addmaths-polynomials": "Additional Mathematics polynomials", "addmaths-quadratics": "Additional Mathematics quadratics", differentiation: "Differentiation", functions: "Functions", "coordinate-geometry": "Coordinate geometry", geometry: "Geometry", mensuration: "Mensuration", trigonometry: "Trigonometry", "transformations-vectors":"Transformations and vectors", probability:"Probability", statistics:"Statistics" };
export function StaffStudyAssessments({ chapter, handoutPath, panelId }: {
  chapter: keyof typeof assessmentTitles | typeof assessmentChapters[number]["packageKey"]; handoutPath?: string; panelId?: string;
}) {
  const [papers, setPapers] = useState<StaffStudyAssessment[]>([]);
  const [loading, setLoading] = useState(false), [failed, setFailed] = useState(false);
  return <section className="card" id={panelId}>
    <h2>{assessmentChapters.find(c=>c.packageKey===chapter)?.title ?? assessmentTitles[chapter as keyof typeof assessmentTitles]} assessments</h2>
    {!papers.length && <Button type="button" disabled={loading} onClick={async () => {
      setLoading(true);
      setFailed(false);
      try { setPapers(await api<StaffStudyAssessment[]>(`learning/${chapter}-assessments`, "GET")); }
      catch { setFailed(true); }
      finally { setLoading(false); }
    }}>{loading ? "Loading assessments…" : "Load teacher assessments"}</Button>}
    {failed && <p role="alert">The assessments could not be loaded. Try again.</p>}
    {papers.map(paper => <details key={paper.id} {...{ [`data-${chapter}-assessment`]: paper.id }}>
      <summary>{paper.title} · {paper.marks} marks</summary>
      {handoutPath && <ButtonLink href={handoutPath + encodeURIComponent(paper.id)} prefetch={false}>Print student copy</ButtonLink>}
      <p>{paper.calculatorPolicy}. Use the Maths4U marking guidance to review the written work.</p>
      {paper.coreMarks !== undefined && <p>{paper.coreMarks} shared Core and Extended marks. {paper.marks-paper.coreMarks} additional Extended marks.</p>}
      <StudyWrittenQuestions questions={paper.questions} showTier={paper.coreMarks !== undefined} />
    </details>)}
  </section>;
}

export function StudyWrittenQuestions({ questions, paper, showTier, openQuestions }: {
  questions: StudyPaperQuestion[];
  paper?: { id: string; lessonId: string };
  showTier?: boolean;
  openQuestions?: boolean;
}) {
  const [solutions, setSolutions] = useState<PaperReview>();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const support = !paper || !!solutions;
  return <>{questions.map(q => {
    const graphic = solutions?.[q.id]?.solutionGraphic ?? q.solutionGraphic;
    return <details key={q.id} id={q.id} className="exam-starter" open={openQuestions || undefined}>
    <summary><strong>{q.title}</strong> <span className="muted">{q.marks} marks
      {showTier && q.paperNumbers && (q.paperNumbers.some(p=>p===1||p===3) ? " · Core & Extended" : " · Extended")}</span></summary>
    <MathContent html={q.question} />
    {q.statementGraphic && <Image unoptimized src={`data:image/svg+xml;base64,${q.statementGraphic.svgBase64}`} alt={q.statementGraphic.alt}
      width={q.statementGraphic.width} height={q.statementGraphic.height} style={{maxWidth:"100%",height:"auto"}} />}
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
