import type {Metadata} from "next";
import Link from "next/link";
import {InteractiveLibrary} from "@/components/public-number/interactive-library";
import {arenaOrigin} from "@/lib/public-chapters";
import {books} from "@/lib/interactive-lessons";
import styles from "@/components/public-number/interactive-library.module.css";

export const metadata:Metadata={
  title:"Interactive Lessons | Maths4U Arena",
  description:"Choose a 60-minute maths lesson with interactive models, original questions and worked solutions. Browse Stage 7–9, IGCSE, AS & A Level and Further Mathematics.",
  alternates:{canonical:arenaOrigin+"/lessons"},
  openGraph:{title:"Interactive Maths Lessons | Maths4U Arena",url:arenaOrigin+"/lessons",description:"Explore maths by course, chapter and lesson, from Stage 7 to Further Mathematics."}
};

export default function LibraryPage(){
  return <>
    <InteractiveLibrary/>
    <noscript>
      <style>{".interactive-library-screen{display:none}"}</style>
      <main className={styles.plain}>
        <Link href="/" prefetch={false}>← Home</Link> · <Link href="/practice" prefetch={false}>Practice →</Link>
        <h1>Interactive Lessons</h1>
        <p>Choose a chapter to read the lessons. Enable JavaScript for interactive models and the 60-minute presentation.</p>
        {books.map(book=><section key={book.store}>
          <h2>{book.code} · {book.title}</h2>
          {book.chapters.map(c=><details key={c.number}>
            <summary>{c.number} · {c.title}</summary>
            {c.lessons.map(l=><p key={l.contents}><a href={l.contents}>{l.section} {l.name}</a></p>)}
          </details>)}
        </section>)}
      </main>
    </noscript>
  </>;
}
