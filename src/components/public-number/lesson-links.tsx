import Link from "next/link";
import type {LessonLink} from "@/lib/interactive-lessons";
import c from "./interactive-library.module.css";

export const lastBook="arena.public.library.chapter";
export function rememberChapter(hash:string){
  try{localStorage.setItem(lastBook,hash);}catch{/* The URL still identifies this chapter. */}
}

export type LeaveLesson=(event:{preventDefault:()=>void})=>boolean;
export function LessonRows({lessons,hash,leave}:{lessons:LessonLink[];hash:string;leave?:LeaveLesson}){
  function navigate(event:{preventDefault:()=>void}){
    if(!leave||leave(event))rememberChapter(hash);
  }
  return <ol className={c.lessons}>
    {lessons.map(l=><li key={l.contents}>
      <Link className={c.name} href={l.contents} prefetch={false} onNavigate={navigate}>
        <b>{l.section}</b><span>{l.name}</span>
      </Link>
      <Link className={c.play} href={l.start} prefetch={false} onNavigate={navigate}
        aria-label={"Start "+l.name+" · 60 min"}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 3v18l14-9Z"/></svg>
        60 min
      </Link>
      <Link className={c.practice} href={l.practice} prefetch={false} onNavigate={navigate}
        aria-label={"Practice · "+l.section+" "+l.name}>Practice</Link>
    </li>)}
  </ol>;
}
