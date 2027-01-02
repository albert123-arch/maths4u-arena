"use client";

import Link from "next/link";
import {useRef,useState,useSyncExternalStore} from "react";
import {books,findLessons,lessonCount,libraryChapters,type LessonLink} from "@/lib/interactive-lessons";
import {palettes,Spiral,Theme} from "./book";
import s from "./show.module.css";
import c from "./interactive-library.module.css";

const lastBook="arena.public.library.chapter";
const empty=()=>"";
function read(key:string){
  try{return localStorage.getItem(key)??"";}catch{return "";}
}
function save(key:string,value:string){
  try{localStorage.setItem(key,value);}catch{/* Navigation still works without storage. */}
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

function LessonRows({lessons,hash}:{lessons:LessonLink[];hash:string}){
  return <ol className={c.lessons}>
    {lessons.map(l=><li key={l.contents}>
      <Link className={c.name} href={l.contents} prefetch={false} onClick={()=>save(lastBook,hash)}>
        <b>{l.section}</b><span>{l.name}</span>
      </Link>
      <Link className={c.play} href={l.start} prefetch={false} onClick={()=>save(lastBook,hash)}
        aria-label={"Start "+l.name+" · 60 min"}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6 3v18l14-9Z"/></svg>
        60 min
      </Link>
    </li>)}
  </ol>;
}

export function InteractiveLibrary(){
  const selected=useSyncExternalStore(watch,selection,empty);
  const {book,chapter,hash}=libraryChapters.find(item=>item.hash===selected)??libraryChapters[0];
  const index=book.chapters.indexOf(chapter);
  const [query,setQuery]=useState("");
  const input=useRef<HTMLInputElement>(null);
  const results=query.trim()?findLessons(query,book.store):null;
  const count=results?.reduce((n,g)=>n+g.lessons.length,0)??0;
  const themeKey="arena.public."+book.store+".theme";
  const stored=useSyncExternalStore(watch,()=>read(themeKey),empty);
  const [themes,setThemes]=useState<Record<string,string>>({});
  const palette=themes[themeKey]??(palettes.includes(stored)?stored:palettes[0]);
  const first=chapter.lessons[0];

  function choose(fragment:string){
    setQuery("");
    save(lastBook,fragment);
    location.hash=fragment;
    window.scrollTo(0,0);
  }
  function turn(i:number){
    choose("#"+book.store+"/"+book.chapters[i].number);
  }
  function change(value:string){
    setThemes(previous=>({...previous,[themeKey]:value}));
    save(themeKey,value);
  }
  return <div className={s.shell+" interactive-library-screen"} data-palette={palette}>
    <main className={s.library}>
      <div className={s.spread+" "+c.book}>
        <aside className={c.index}>
          <nav className={c.home} aria-label="Learning shortcuts">
            <Link href="/" prefetch={false}>← Home</Link>
            <Link href="/practice" prefetch={false}>Practice →</Link>
          </nav>
          <div className={s.kicker}>Public library · {lessonCount} lessons</div>
          <h1>Interactive Lessons</h1>
          <div className={c.search}>
            <input type="search" ref={input} placeholder="Find a course or lesson" aria-label="Search all lessons"
              value={query} onChange={e=>setQuery(e.target.value)}/>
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
            <p role="status">{count?count+(count===1?" lesson found":" lessons found"):"No lessons found. Try a course code or a topic."}</p>
            {results.map(group=><section key={group.hash}>
              <h3><button onClick={()=>choose(group.hash)}>{group.book.title} · {group.chapter.number} · {group.chapter.title} →</button></h3>
              <LessonRows lessons={group.lessons} hash={group.hash}/>
            </section>)}
          </div>:<>
            <div className={s.jump}>
              <button aria-label="Previous chapter" disabled={index===0} onClick={()=>turn(index-1)}>←</button>
              <select aria-label="Chapter" value={index} onChange={e=>turn(Number(e.target.value))}>
                {book.chapters.map((item,i)=><option key={item.number} value={i}>{item.number.padStart(2,"0")} · {item.title}</option>)}
              </select>
              <button aria-label="Next chapter" disabled={index===book.chapters.length-1} onClick={()=>turn(index+1)}>→</button>
            </div>
            <div className={s.quick}>
              <div>
                <div className={s.kicker}>Quick start · 60 min</div>
                <h3>{first.section} {first.name}</h3>
              </div>
              <Link className={s.solid} href={first.start} prefetch={false} onClick={()=>save(lastBook,hash)}>Start lesson →</Link>
            </div>
            <h3 className={c.chapter} aria-live="polite">{chapter.number} · {chapter.title}</h3>
            <LessonRows lessons={chapter.lessons} hash={hash}/>
          </>}
        </section>
      </div>
    </main>
  </div>;
}
