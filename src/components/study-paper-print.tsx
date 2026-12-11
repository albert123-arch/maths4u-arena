import type { studyPaperForPrint } from "@/lib/authored-study";
import { ButtonLink } from "./controls";
import { PrintRevision } from "./print-revision";
import { MathContent } from "./ui";
import styles from "./study-revision.module.css";

export function StudyPaperPrint({ paper, path, title }: {
  paper: NonNullable<ReturnType<typeof studyPaperForPrint>>;
  path: string;
  title: string;
}) {
  const marks = paper.questions.reduce((total, question) => total + question.marks, 0);
  const calculator = paper.paperNumber === 1 ? "Work without a calculator." : "You may use a calculator.";
  const pages = [paper.questions.slice(0, 2), paper.questions.slice(2)].filter(page => page.length);
  return <main className={styles.revisionPage}>
    <div className={styles.toolbar}>
      <ButtonLink href={path + "#checkpoint-written-practice"}>← Back to the lesson</ButtonLink>
      <PrintRevision />
    </div>
    {pages.map((questions, page) => <article key={page} className={`${styles.sheet} ${styles.practiceSheet}`}>
      <header className={styles.heading}>
        <p>Maths4U · Cambridge Lower Secondary Mathematics 0862 · Stage 9</p>
        {page === 0 ? <h1>{title}</h1> : <h2>Paper {paper.paperNumber} continued</h2>}
      </header>
      {page === 0 && <>
        <p><strong>Paper {paper.paperNumber} · {paper.minutes} minutes · {marks} marks</strong></p>
        <p>{calculator} Answer all questions. Show your working.</p>
      </>}
      {questions.map(question => <section key={question.id} className={styles.printQuestion}>
        <h2>{question.title} <span>({question.marks} marks)</span></h2>
        <MathContent html={question.question} />
        <div className={styles.workingLines} aria-hidden="true">
          {Array.from({ length: question.marks }, (_, line) => <div key={line} />)}
        </div>
      </section>)}
      <footer className={styles.footer}><span>Maths4U original practice · Paper {paper.paperNumber}</span><span>{page + 1} of {pages.length}</span></footer>
    </article>)}
  </main>;
}
