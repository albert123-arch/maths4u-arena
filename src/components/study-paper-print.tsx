import type { studyPaperForPrint } from "@/lib/authored-study";
import type { StudyPaperQuestion } from "@/lib/study-lesson-model";
import Image from "next/image";
import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import { MathContent } from "./ui";
import styles from "./study-revision.module.css";

export function StudyPaperPrint({ paper, path, title, handout }: {
  paper: {
    paperNumber: NonNullable<ReturnType<typeof studyPaperForPrint>>["paperNumber"];
    minutes?: number;
    questions: Pick<StudyPaperQuestion, "id" | "title" | "marks" | "question" | "statementGraphic">[];
  };
  path: string;
  title: string;
  handout?: { course: string; calculator: string; questionsPerPage: number; pageSizes?: number[]; returnAnchor: string };
}) {
  const marks = paper.questions.reduce((total, question) => total + question.marks, 0);
  const calculator = handout?.calculator ?? (paper.paperNumber === 1 ? "Work without a calculator." : "You may use a calculator.");
  const sizes = handout?.pageSizes ?? (handout
    ? Array.from({ length: Math.ceil(paper.questions.length / handout.questionsPerPage) }, () => handout.questionsPerPage)
    : [2, Math.max(0, paper.questions.length - 2)]);
  const pages = sizes.map((size, index) => {
    const offset = sizes.slice(0, index).reduce((total, count) => total + count, 0);
    return paper.questions.slice(offset, offset + size);
  }).filter(page => page.length);
  const paperLabel = handout ? title : "Paper " + paper.paperNumber;
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}>
      <ButtonLink href={path + "#" + (handout?.returnAnchor ?? "checkpoint-written-practice")}>← Back to the lesson</ButtonLink>
      <PrintRevision />
    </div>
    {pages.map((questions, page) => <article key={page} className={`${styles.sheet} ${styles.practiceSheet}`}>
      <header className={styles.heading}>
        <p>Maths4U · {handout?.course ?? "Cambridge Lower Secondary Mathematics 0862 · Stage 9"}</p>
        {page === 0 ? <h1>{title}</h1> : <h2>{paperLabel} continued</h2>}
      </header>
      {page === 0 && <>
        <p><strong>{handout ? `${marks} marks` : `${paperLabel} · ${paper.minutes} minutes · ${marks} marks`}</strong></p>
        <p>{calculator} Answer all questions. Show your working.</p>
        {handout && <p>Use graph paper for sketches and number lines.</p>}
      </>}
      {questions.map(question => <section key={question.id} className={styles.printQuestion}>
        <h2>{question.title} <span>({question.marks} marks)</span></h2>
        <MathContent html={question.question} />
        {question.statementGraphic && <Image unoptimized src={`data:image/svg+xml;base64,${question.statementGraphic.svgBase64}`}
          alt={question.statementGraphic.alt} width={question.statementGraphic.width} height={question.statementGraphic.height}
          style={{ maxWidth: "100%", height: "auto" }} />}
        <div className={styles.workingLines} aria-hidden="true">
          {Array.from({ length: question.marks }, (_, line) => <div key={line} />)}
        </div>
      </section>)}
      <footer className={styles.footer}><span>Maths4U original practice · {paperLabel}</span><span>{page + 1} of {pages.length}</span></footer>
    </article>)}
  </main>;
}
