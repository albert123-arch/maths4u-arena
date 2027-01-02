"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "./controls";
import { ExamArchivePdfExcerpt } from "./exam-archive-pdf";
import { ArchiveFigures } from "./exam-archive-figures";
import type { ArchiveImageTextLayer } from "@/lib/exam-archive-documents";
import { Empty, Loading, MathContent } from "./ui";
import { ArchiveLink, countLabel, emptyFilters, programmes, sessionLabel, sessionSort, sortLabel, Status, useArchive,
  type Navigate, type Paper, type Question, type Shared, type Support, type View } from "./exam-archive-navigation";
import styles from "./exam-archive.module.css";

export function PastPapers({ overview, view, navigate, revision }: Shared) {
  const available = programmes.filter(item => overview.syllabuses.includes(item.code));
  const programme = available.find(item => item.code === view.syllabus) ?? available.find(item => overview.papers.some(paper => paper.syllabus === item.code));
  const papers = overview.papers.filter(paper => paper.syllabus === programme?.code);
  const years = [...new Set(papers.map(paper => paper.year))].sort((a, b) => b - a);
  const detail = papers.find(paper => paper.id === view.paperId);
  const year = detail?.year ?? view.year;
  const session = detail?.session ?? view.session;
  const variants = papers.filter(paper => paper.year === year && paper.session === session).sort((a, b) => sortLabel(a.paperCode, b.paperCode));
  return <>
    <nav className={styles.programmes} aria-label="Examination programmes">
      {available.map(item => <ArchiveLink key={item.code} view={view}
        next={{ syllabus: item.code, year: null, session: null, paperId: null, questionId: "" }} navigate={navigate}
        save={{ syllabus: item.code, year: null, session: null, paperId: null }} current={item.code === programme?.code} className={styles.programme}>
        <strong>{item.code}</strong><span>{item.title}</span><small>{countLabel(overview.papers.filter(paper => paper.syllabus === item.code).length, "paper")}</small>
      </ArchiveLink>)}
    </nav>
    {!programme ? <Empty>No past papers are available in your archive.</Empty> : detail ? <>
      <nav aria-label="Paper path" className={styles.breadcrumbs}>
        <ArchiveLink view={view} next={{ syllabus: programme.code, year, session, paperId: null, questionId: "" }} navigate={navigate}
          save={{ syllabus: programme.code, year, session, paperId: null }}>← Papers</ArchiveLink>
      </nav>
      <h2>{programme.code} {sessionLabel(detail.session)} {detail.year} · Paper {detail.paperCode}</h2>
      <PaperDetail paperId={detail.id} view={view} navigate={navigate} revision={revision} />
    </> : variants.length && session ? <>
      <nav aria-label="Paper path" className={styles.breadcrumbs}>
        <ArchiveLink view={view} next={{ syllabus: programme.code, year: null, session: null, paperId: null, questionId: "" }} navigate={navigate}
          save={{ syllabus: programme.code, year: null, session: null, paperId: null }}>← Years</ArchiveLink>
      </nav>
      <h2>{programme.code} {sessionLabel(session)} {year}</h2>
      <ul className={styles.rows}>
        {variants.map(paper => <li key={paper.id}>
          <ArchiveLink view={view} next={{ syllabus: programme.code, year, session, paperId: paper.id, questionId: "" }}
            save={{ syllabus: programme.code, year, session, paperId: paper.id }} navigate={navigate} className={styles.row}>
            <strong>Question Paper {paper.paperCode}</strong>
            <span>{paper.questionCount ? countLabel(paper.questionCount, "question") : "Question paper"}{paper.marks === null ? "" : " · " + countLabel(paper.marks, "mark")}</span>
          </ArchiveLink>
        </li>)}
      </ul>
    </> : <>
      <h2>{programme.code} {programme.title}</h2>
      {years.length ? <p className={styles.muted}>Choose a year and session.</p> : <Empty>No papers are listed for this programme in your archive.</Empty>}
      <div className={styles.years}>
        {years.map(item => <section key={item} className={styles.year} aria-label={String(item)}>
          <h3>{item}</h3>
          {[...new Set(papers.filter(paper => paper.year === item).map(paper => paper.session))].sort(sessionSort).map(option =>
            <ArchiveLink key={option} view={view} next={{ syllabus: programme.code, year: item, session: option, paperId: null, questionId: "" }}
              save={{ syllabus: programme.code, year: item, session: option, paperId: null }} navigate={navigate} className={styles.pill}>{sessionLabel(option)}</ArchiveLink>)}
        </section>)}
      </div>
    </>}
  </>;
}

function PaperDetail({ paperId, view, navigate, revision }: { paperId: string; view: View; navigate: Navigate; revision: number }) {
  const result = useArchive<Paper & { cards: Question[] }>("/papers/" + encodeURIComponent(paperId) + "?cards=1", revision);
  if (result?.error) return <Status error={result.error} />;
  if (!result?.value) return <Loading />;
  const { cards, paper } = result.value;
  if (view.questionId && !cards.some(question => question.id === view.questionId)) {
    return <QuestionPanel key={view.questionId} view={view} navigate={navigate} revision={revision} />;
  }
  return <>
    {cards.length > 0 && <ExamArchiveQuestionList questions={cards} view={view} navigate={navigate} revision={revision} jumpToQuestions />}
    {paper.paperPdf ? <p className={styles.official}>
      <a href={`/api/exam-archive/papers/${encodeURIComponent(paperId)}/pdf/question`} rel="noreferrer" target="_blank">Question paper PDF</a>
      {paper.markSchemePdf && <>{" · "}<a href={`/api/exam-archive/papers/${encodeURIComponent(paperId)}/pdf/mark-scheme`} rel="noreferrer" target="_blank">Full mark scheme</a></>}
    </p> : paper.officialUrl && (!cards.length || cards.some(card => !card.statementHtml || card.statementExcerpt)) && <p className={styles.official}>
      <a href={paper.officialUrl} rel="noreferrer" target="_blank">Official question paper ↗</a>
    </p>}
  </>;
}

const questionAnchor = (id: string) => "archive-question-" + id;

export function ExamArchiveQuestionList({ questions, view, navigate, revision, jumpToQuestions }: {
  questions: Question[]; view: View; navigate: Navigate; revision: number; jumpToQuestions?: boolean;
}) {
  const selected = view.questionId;
  useEffect(() => {
    if (selected) document.getElementById(questionAnchor(selected))?.scrollIntoView();
  }, [questions, selected]);

  if (!questions.length) return <Empty>No exam questions match this selection.</Empty>;
  return <>
    {jumpToQuestions && <nav className={styles.numberJumps} aria-label="Jump to a question">
      {questions.map(question => <a key={question.id} href={"#" + questionAnchor(question.id)}
        aria-label={"Question " + question.number} className={styles.pill}>Q{question.number}</a>)}
    </nav>}
    <div className={styles.questions}>
      {questions.map(question => <ExamArchiveQuestionCard key={question.id} question={question}
        view={view} navigate={navigate} revision={revision} showTopicLinks={jumpToQuestions} />)}
    </div>
  </>;
}

export function QuestionPanel({ view, navigate, revision }: { view: View; navigate: Navigate; revision: number }) {
  const topicQuery = view.mode === "topicwise" && view.topicKey ? "?topicId=" + encodeURIComponent(view.topicKey) : "";
  const result = useArchive<Question>("/questions/" + encodeURIComponent(view.questionId) + topicQuery, revision);
  return <section className={styles.questionPanel}>
    <ArchiveLink view={view} next={{ questionId: "", ...(view.mode === "topicwise" && { topicActivity: "exam" }) }} navigate={navigate} className={styles.backLink}>← {view.mode === "topicwise" ? "Exam-Style Problems" : "Questions"}</ArchiveLink>
    {result?.error ? <Status error={result.error} /> : !result?.value ? <Loading /> :
      <ExamArchiveQuestionCard question={result.value} view={view} navigate={navigate} revision={revision} showTopicLinks />}
  </section>;
}

function ExamArchiveQuestionCard({ question, view, navigate, revision, showTopicLinks }: {
  question: Question; view: View; navigate: Navigate; revision: number; showTopicLinks?: boolean;
}) {
  const selectedPaper = view.mode === "past-papers" ? question.papers.find(paper => paper.id === view.paperId) : undefined;
  const source = selectedPaper
    ? selectedPaper.syllabus + " · " + sessionLabel(selectedPaper.session) + " " + selectedPaper.year + " · Paper " + selectedPaper.paperCode
    : question.sourceReference?.replace(/ · Question [^·]+$/, "");
  const number = selectedPaper?.number ?? question.number;
  const anchor = questionAnchor(question.id);
  const hasPrompt = question.statementExcerpt || question.statementHtml || question.parts.length > 0;
  const hasSupport = question.support.answer || question.support.hint || question.support.solution || question.support.markScheme || question.markSchemeExcerpt || question.legacyMarkSchemes.length > 0;
  return <article id={anchor} className={"card " + styles.questionCard} aria-labelledby={anchor + "-title"}>
    <header className={styles.questionHeader}>
      <div>
        <h3 id={anchor + "-title"}>{number ? "Question " + number : "Question"}{question.section && " · " + question.section.label}</h3>
        {source && <p className={styles.meta}>{source}</p>}
      </div>
      {question.marks !== null && <span className={styles.meta}>{countLabel(question.marks, "mark")}</span>}
    </header>
    <ArchiveFigures hasImages={!!question.statementHtml?.includes("<img") || question.assets.length + question.legacyImages.length > 0}>
      {question.statementExcerpt ? <ExamArchivePdfExcerpt source={question.statementExcerpt} label="Question from the source paper"
        fallback={question.statementHtml ? <MathContent html={question.statementHtml} /> : undefined} /> :
        question.statementHtml && <MathContent html={question.statementHtml} />}
      {!hasPrompt && <p>This question is available in the source paper.</p>}
      <ArchiveAssets assets={[...question.assets, ...question.legacyImages]} />
      {question.parts.map((part, index) => <section key={part.label + index} className={styles.part}>
        <div className={styles.toolbar}><h4>{part.label}</h4>{part.marks !== null && <span className={styles.meta}>{countLabel(part.marks, "mark")}</span>}</div>
        <MathContent html={part.html} />
        {part.options.length > 0 && <ul className={styles.options}>{part.options.map(option => <li key={option.label}>
          <strong>{option.label}</strong><MathContent html={option.html} />
        </li>)}</ul>}
      </section>)}
    </ArchiveFigures>
    {hasSupport && <QuestionSupport question={question} revision={revision} elementId={anchor + "-support"} />}
    {question.section && question.papers[0] && <ArchiveLink view={view} next={{
      mode: "past-papers", syllabus: question.papers[0].syllabus, year: question.papers[0].year,
      session: question.papers[0].session, paperId: question.papers[0].id, questionId: question.id,
    }} navigate={navigate} className={styles.backLink}>View full Question {number} in Past Papers</ArchiveLink>}
    {showTopicLinks && question.topics.length > 0 && <div className={styles.questionTopics}>
      {question.topics.map(topic => <ArchiveLink key={topic.id} view={view}
        next={{ mode: "topicwise", topicKey: topic.id, questionId: question.hasTopicAlternatives ? question.id : "", topicActivity: "exam", filters: emptyFilters, originalPage: 1, page: 1 }} navigate={navigate}
        save={{ mode: "topicwise", topicKey: topic.id }}>{topic.title}</ArchiveLink>)}
    </div>}
    {question.teacherNotesHtml && <details className={styles.support}><summary>Teacher notes</summary><MathContent html={question.teacherNotesHtml} /></details>}
    {!hasPrompt && question.sourceLinks.length > 0 && <p className={styles.official}>
      {question.sourceLinks.map((link, index) => <span key={link.href}>
        {index > 0 && " · "}<a href={link.href} rel="noreferrer" target="_blank">{link.caption} ↗</a>
      </span>)}
    </p>}
  </article>;
}

type ArchiveAsset = { href: string; caption: string; textLayer?: ArchiveImageTextLayer };

function ArchiveAssets({ assets }: { assets: ArchiveAsset[] }) {
  const unique = [...new Map(assets.map(asset => [asset.href, asset])).values()];
  return <>{unique.map(asset => <figure key={asset.href} className={styles.asset}>
    {asset.textLayer ? <div className={styles.markedAsset}>
      <Image src={asset.href} alt={asset.caption} unoptimized width={1000} height={750} referrerPolicy="no-referrer" role="button" tabIndex={0} aria-label={"Open diagram: " + asset.caption} />
      <svg viewBox={`0 0 ${asset.textLayer.width} ${asset.textLayer.height}`} preserveAspectRatio="none"
        className={styles.pdfTextLayer} aria-label="Recognised text from the mark scheme">
        {asset.textLayer.lines.map((line, index) => <text key={index} x={line.x} y={line.y} fontSize={line.size}
          textLength={line.width} lengthAdjust="spacingAndGlyphs">{line.text}</text>)}
      </svg>
    </div> : <Image src={asset.href} alt={asset.caption} unoptimized width={1000} height={750} referrerPolicy="no-referrer" role="button" tabIndex={0} aria-label={"Open diagram: " + asset.caption} />}
    {asset.caption && <figcaption>{asset.caption}</figcaption>}
    {asset.textLayer && <Button type="button" data-archive-open-image>Enlarge image</Button>}
  </figure>)}</>;
}

type SupportKind = "answer" | "hint" | "solution" | "mark-scheme";

function QuestionSupport({ question, revision, elementId }: { question: Question; revision: number; elementId: string }) {
  const [active, setActive] = useState<SupportKind | null>(null);
  const resourcePath = "/questions/" + encodeURIComponent(question.id);
  const available = {
    answer: question.support.answer,
    hint: question.support.hint,
    solution: question.support.solution,
    "mark-scheme": question.support.markScheme,
  };
  const remote = active && available[active] && !(active === "mark-scheme" && question.markSchemeExcerpt)
    ? resourcePath + "/" + active + (question.topicContextId ? "?topicId=" + encodeURIComponent(question.topicContextId) : "") : null;
  const result = useArchive<Support>(remote, revision);
  const legacyImages = question.legacyMarkSchemes.filter(asset => !/\.pdf$/i.test(asset.href));
  const panels = [
    { kind: "answer", label: "Answer", heading: "Answer", available: available.answer },
    { kind: "hint", label: "Hint", heading: "Hint", available: available.hint },
    { kind: "solution", label: "Solution", heading: "Worked solution", available: available.solution },
    { kind: "mark-scheme", label: "MS", heading: "Mark scheme",
      available: available["mark-scheme"] || question.markSchemeExcerpt || question.legacyMarkSchemes.length > 0 },
  ] as const;

  return <div className={styles.questionSupport}>
    <div className={styles.supportButtons} role="group" aria-label="Question support">
      {panels.filter(panel => panel.available).map(panel => <Button key={panel.kind} type="button"
        aria-expanded={active === panel.kind} aria-controls={elementId + "-" + panel.kind}
        onClick={() => setActive(current => current === panel.kind ? null : panel.kind)}>{panel.label}</Button>)}
    </div>
    {panels.filter(panel => panel.available).map(panel => <section key={panel.kind} id={elementId + "-" + panel.kind}
      className={styles.supportBody} hidden={active !== panel.kind} aria-label={panel.heading}>
      {active === panel.kind && <>
        <h4 id={elementId + "-" + panel.kind + "-title"}>{panel.heading}</h4>
        {panel.kind !== "mark-scheme" ? <SupportContent result={result} /> :
          question.markSchemeExcerpt ? <ExamArchivePdfExcerpt source={question.markSchemeExcerpt} label="Mark scheme from the source paper"
            fallback={legacyImages.length > 0 ? <ArchiveAssetsViewer assets={legacyImages} /> : undefined} /> : <>
            {question.support.markScheme ? <SupportContent result={result} additionalAssets={legacyImages} /> : <ArchiveAssetsViewer assets={legacyImages} />}
            {legacyImages.length < question.legacyMarkSchemes.length && <p>PDF mark scheme preview unavailable.</p>}
          </>}
      </>}
    </section>)}
  </div>;
}

function ArchiveAssetsViewer({ assets }: { assets: ArchiveAsset[] }) {
  return <ArchiveFigures hasImages={assets.length > 0}><ArchiveAssets assets={assets} /></ArchiveFigures>;
}

function SupportContent({ result, additionalAssets = [] }: {
  result: ReturnType<typeof useArchive<Support>>; additionalAssets?: ArchiveAsset[];
}) {
  if (result?.error) return <Status error={result.error} />;
  if (!result?.value) return <Loading />;
  const assets = [...result.value.assets, ...additionalAssets];
  return <ArchiveFigures hasImages={assets.length > 0 || !!result.value.html?.includes("<img")}>
    {result.value.html && <MathContent html={result.value.html} />}
    <ArchiveAssets assets={assets} />
  </ArchiveFigures>;
}
