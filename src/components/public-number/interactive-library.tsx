"use client";

import Link from "next/link";
import {useRef,useState,useSyncExternalStore} from "react";
import {books,findLessons,lessonCount,libraryChapters,resumeLesson} from "@/lib/interactive-lessons";
import {lastBook,LessonRows,rememberChapter} from "./lesson-links";
import {palettes,Spiral,Theme} from "./book";
import s from "./show.module.css";
import c from "./interactive-library.module.css";

const empty=()=>"";
function read(key:string){
  try{return localStorage.getItem(key)??"";}catch{return "";}
}
function watch(refresh:()=>void){
  window.addEventListener("hashchange",refresh);
  window.addEventListener("storage",refresh);
  return ()=>{
    window.removeEventListener("hashchange",refresh);
    window.removeEventListener("storage",refresh);
  };
}
function selection(){
  return location.hash||read(lastBook);
}

function recent(store:string){
  try{return sessionStorage.getItem("arena.public.recent."+store)??"";}catch{return "";}
}

export function InteractiveLibrary(){
  const selected=useSyncExternalStore(watch,selection,empty);
  const {book,chapter,hash}=libraryChapters.find(item=>item.hash===selected)??libraryChapters[0];
  const index=book.chapters.indexOf(chapter);
  const [query,setQuery]=useState("");
  const [limit,setLimit]=useState(10);
  const input=useRef<HTMLInputElement>(null);
  const results=query.trim()?findLessons(query,book.store):null;
  const count=results?.reduce((n,g)=>n+g.lessons.length,0)??0;
  const themeKey="arena.public."+book.store+".theme";
  const stored=useSyncExternalStore(watch,()=>read(themeKey),empty);
  const [themes,setThemes]=useState<Record<string,string>>({});
  const palette=themes[themeKey]??(palettes.includes(stored)?stored:palettes[0]);
  const resume=resumeLesson(book,useSyncExternalStore(watch,()=>recent(book.store),empty));

  function choose(fragment:string){
    setQuery("");
    rememberChapter(fragment);
    location.hash=fragment;
    window.scrollTo(0,0);
  }
  function turn(i:number){
    choose("#"+book.store+"/"+book.chapters[i].number);
  }
  function change(value:string){
    setThemes(previous=>({...previous,[themeKey]:value}));
    try{localStorage.setItem(themeKey,value);}catch{/* Keep the in-memory choice. */}
  }
  return <div className={s.shell+" interactive-library-screen"} data-palette={palette}>
    <main className={s.library}>
      <div className={s.spread+" "+c.book}>
        <aside className={c.index}>
          <nav className={c.home} aria-label="Learning shortcuts">
            <Link href="/" prefetch={false}>← Home</Link>
            <Link href="/practice" prefetch={false}>All practice →</Link>
          </nav>
          <div className={s.kicker}>Public library · {lessonCount} lessons</div>
          <h1>Interactive Lessons</h1>
          <div className={c.search}>
            <input type="search" ref={input} placeholder="Topic, course or lesson number" aria-label="Search all lessons"
              value={query} maxLength={120} onChange={e=>{setQuery(e.target.value);setLimit(10);}}/>
            {query&&<button onClick={()=>{setQuery("");input.current?.focus();}} aria-label="Clear search">×</button>}
          </div>
          <nav className={c.books} aria-label="Courses">
            {books.map(b=><button key={b.store} onClick={()=>choose("#"+b.store+"/"+b.chapters[0].number)}
              aria-current={!results&&b===book?"true":undefined}>
              <small>{b.code}</small><span>{b.title}</span>
            </button>)}
          </nav>
          <select className={c.mobile} aria-label="Course" value={results?"":book.store}
            onChange={e=>{const b=books.find(b=>b.store===e.target.value);if(b)choose("#"+b.store+"/"+b.chapters[0].number);}}>
            {results&&<option value="" disabled>All courses</option>}
            {books.map(b=><option key={b.store} value={b.store}>{b.code} · {b.title}</option>)}
          </select>
        </aside>
        <section className={s.right+" "+c.page} aria-labelledby="library-heading">
          <div className={s.row}>
            <div>
              <div className={s.kicker}>{results?"All courses":book.code+" · "+book.label}</div>
              <h2 id="library-heading">{results?"Search results":book.title}</h2>
            </div>
            <div className={s.actions}><Spiral/><Theme value={palette} change={change}/></div>
          </div>
          {results?<div className={c.results}>
            <p role="status">{count?count+(count===1?" lesson found":" lessons found"):"No lessons found. Try “Year 7 symmetry” or “FP1 6.1”."}</p>
            {results.slice(0,limit).map(group=><section key={group.hash}>
              <h3><button onClick={()=>choose(group.hash)}>{group.book.code} · {group.book.title} · Chapter {group.chapter.number} · {group.chapter.title} →</button></h3>
              <LessonRows lessons={group.lessons} hash={group.hash}/>
            </section>)}
            {results.length>limit&&<button onClick={()=>setLimit(limit+10)}>Show more chapters</button>}
            {!count&&<button onClick={()=>choose(hash)}>Back to {book.title}</button>}
          </div>:<>
            <div className={s.jump}>
              <button aria-label="Previous chapter" disabled={index===0} onClick={()=>turn(index-1)}>←</button>
              <select aria-label="Chapter" value={index} onChange={e=>turn(Number(e.target.value))}>
                {book.chapters.map((item,i)=><option key={item.number} value={i}>{item.number.padStart(2,"0")} · {item.title}</option>)}
              </select>
              <button aria-label="Next chapter" disabled={index===book.chapters.length-1} onClick={()=>turn(index+1)}>→</button>
            </div>
            {resume&&<Link className={c.resume} href={resume.href} prefetch={false} onClick={()=>rememberChapter(resume.hash)}>
              <span className={s.kicker}>Resume · Question {resume.number}</span>
              <span>{resume.lesson.section} {resume.lesson.name} →</span>
            </Link>}
            <h3 className={c.chapter} aria-live="polite">Chapter {chapter.number} · {chapter.title}</h3>
            <p className={c.hint}>Practice opens the matching course topic.{book.code==="0862"?" Its number may differ from the book.":""}</p>
            <LessonRows lessons={chapter.lessons} hash={hash}/>
          </>}
        </section>
      </div>
    </main>
  </div>;
}
