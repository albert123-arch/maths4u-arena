import type { studyPaperForPrint } from "@/lib/authored-study";
import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import { MathContent } from "./ui";
import styles from "./study-revision.module.css";

export function StudyPaperPrint({ paper, path, title, handout }: {
  paper: Omit<NonNullable<ReturnType<typeof studyPaperForPrint>>, "minutes"> & { minutes?: number };
  path: string;
  title: string;
  handout?: { course: string; calculator: string; questionsPerPage: number; returnAnchor: string };
}) {
  const marks = paper.questions.reduce((total, question) => total + question.marks, 0);
  const calculator = handout?.calculator ?? (paper.paperNumber === 1 ? "Work without a calculator." : "You may use a calculator.");
  const pages = handout
    ? Array.from({ length: Math.ceil(paper.questions.length / handout.questionsPerPage) }, (_, index) => {
      const start = index * handout.questionsPerPage;
      return paper.questions.slice(start, start + handout.questionsPerPage);
    })
    : [paper.questions.slice(0, 2), paper.questions.slice(2)].filter(page => page.length);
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
        <div className={styles.workingLines} aria-hidden="true">
          {Array.from({ length: question.marks }, (_, line) => <div key={line} />)}
        </div>
      </section>)}
      <footer className={styles.footer}><span>Maths4U original practice · {paperLabel}</span><span>{page + 1} of {pages.length}</span></footer>
    </article>)}
  </main>;
}
