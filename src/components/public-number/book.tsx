import Link from "next/link";
import { useRef, useState } from "react";
import {chapterOf,lessonBook,readingLinks} from "@/lib/public-lesson";
import {findLessons} from "@/lib/interactive-lessons";
import {LessonRows,type LeaveLesson} from "./lesson-links";
import {useDeck} from "./deck-context";
import s from "./show.module.css";

export const palettes=["Jade","Lake","Linen","Night"];
export function Theme({value,change}:{value:string;change:(value:string)=>void}){
  return <label className={s.theme}><span aria-hidden>◐</span><select value={value} aria-label="Colour theme" onChange={e=>change(e.target.value)}>
    {palettes.map(name=><option key={name}>{name}</option>)}
  </select></label>;
}
export function Spiral(){
  return <svg className={s.spiral} viewBox="0 0 112 69" aria-hidden>
    <g fill="var(--tint)" stroke="var(--jade)" strokeWidth="1.05"><path d="M9 7H98V62H9Z"/><path d="M64 7V62M64 41H98M77 41V62M64 49H77M72 41V49M72 46H77M74 46V49M72 47H74" fill="none"/></g>
    <path d="M9 62A55 55 0 0 1 64 7A34 34 0 0 1 98 41A21 21 0 0 1 77 62A13 13 0 0 1 64 49A8 8 0 0 1 72 41A5 5 0 0 1 77 46A3 3 0 0 1 74 49A2 2 0 0 1 72 47" fill="none" stroke="var(--ink)" strokeWidth="1.8"/>
  </svg>;
}
export function Bookmark({on,toggle,label}:{on:boolean;toggle:()=>void;label:string}){
  return <button className={s.bookmark} aria-pressed={on} aria-label={"Bookmark "+label} onClick={toggle}>
    <svg width="18" height="21" viewBox="0 0 18 22" fill={on?"currentColor":"none"} stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden><path d="M3 2h12v18l-6-4-6 4Z"/></svg>
  </button>;
}
export type Visit={n:number;full:boolean};
type Props={startLesson:()=>void;go:(n:number,full:boolean)=>void;leave:LeaveLesson;last:Visit|null;marks:number[];toggle:(n:number)=>void;theme:React.ReactNode;shortcuts:React.ReactNode};
export function Book({startLesson,go,last,marks,toggle,theme,shortcuts,leave}:Props){
  const deck=useDeck();
  const {chapters,chapterStarts,course,code,title,level,store}=lessonBook(deck);
  const {fullLesson,hour,groups,name:lessonName,section}=deck;
  const [search,find]=useState(""),[saved,filter]=useState(false),[index,choose]=useState(0);
  const chapter=chapterOf(section);
  const term=search.trim().toLowerCase();
  const matches=term&&!saved&&!/^\d+$/.test(term)?findLessons(term,store,true):[];
  const lessonCount=matches.reduce((sum,g)=>sum+g.lessons.length,0);
  const catalogue=useRef<HTMLDivElement>(null),top=useRef<HTMLHeadingElement>(null);
  function jump(target:HTMLElement|null){
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:"start"});
  }
  const group=groups[index];
  const {reader,revision}=readingLinks(deck,group);
  const items=fullLesson.filter(q=> (!saved||marks.includes(q.n))&&
    (term?(q.title+" "+q.prompt).toLowerCase().includes(term)||q.n===Number(term):saved||q.n>=group.start&&q.n<(groups[index+1]?.start??Infinity)));
  function select(i:number){choose(i);find("");filter(false);}
  const showMain=!term&&(!saved||marks.includes(0));
  return <main className={s.library}><section className={s.spread}>
    <aside className={s.left}>
      {shortcuts}
      <div className={s.kicker}>{code} · {code==="0580"||code==="0606"?title:level}</div>
      <h1>Lessons</h1>
      <input type="search" placeholder={saved?"Find a saved question":"Find a lesson or question"} aria-label="Search lessons and questions" maxLength={120} value={search} onChange={e=>find(e.target.value)}/>
      <div className={s.tabs}><button aria-pressed={!saved&&!term} onClick={()=>select(index)}>Contents</button><button aria-pressed={saved} onClick={()=>{filter(true);find("");}}>Saved ({marks.length})</button></div>
      <button className={s.browse} onClick={()=>jump(catalogue.current)}>Browse chapters ↓</button>
      <nav aria-label="Lesson sections">{groups.map((g,i)=>
        <button key={g.title} aria-current={!saved&&!term&&index===i} onClick={()=>select(i)}><small>{String(i+1).padStart(2,"0")}</small>{g.title}</button>)}</nav>
    </aside>
    <section className={s.right}>
      <div className={s.row}>
        <div><div className={s.kicker}>{term?"Search this book":title+" · "+level+" · Chapter "+chapter}</div>
          <h2 ref={top} tabIndex={-1}>{term?"Search results":saved?"Saved questions":chapters[chapter]}</h2></div>
        <div className={s.actions}><Spiral/>{theme}</div>
      </div>
      {term&&<div className={s.found}>
        <div className={s.row}>
          <p role="status">{!saved&&lessonCount+(lessonCount===1?" lesson · ":" lessons · ")}{items.length} {items.length===1?"question":"questions"} in this lesson</p>
          <button onClick={()=>find("")}>Clear search</button>
        </div>
        {matches.map(({chapter:unit,lessons,hash})=><section key={hash}>
          <h3>Chapter {unit.number} · {unit.title}</h3>
          <LessonRows lessons={lessons} hash={hash} leave={event=>{
            if(!leave(event))return false;
            find("");
            return true;
          }}/>
        </section>)}
        {!saved&&<Link prefetch={false} onNavigate={leave} href={"/lessons#"+store+"/"+chapter}>Browse all courses →</Link>}
      </div>}
      {showMain&&<>
        <div className={s.quick}>
          <div><div className={s.kicker}>Lesson {section} · 60 min</div><h3>{lessonName}</h3></div>
          <button className={s.solid} onClick={startLesson}>Start lesson →</button>
        </div>
        {last&&<button className={s.resume} onClick={()=>go(last.n,last.full)}>Resume {last.full?"full lesson":"60 min"} · Question {last.n} →</button>}
        <nav className={s.links} aria-label="Topic resources">
          <Link href={reader+"#notes"} onNavigate={leave} prefetch={false}>Read notes</Link>
          <Link href={reader+"#practice"} onNavigate={leave} prefetch={false}>Practice</Link>
          <Link href={revision} onNavigate={leave} prefetch={false}>Revision sheet ↗</Link>
        </nav>
        {"stage" in deck&&<p className={s.numbering}>Course topics can have different numbers from the book.</p>}
        <div className={s.launch}>
          <button className={s.titleLink} onClick={()=>go(0,true)}>Full lesson<small>All {fullLesson.length} questions · {hour.length} in 60 min</small></button>
          <button className={s.play} aria-label="Start full lesson" onClick={()=>go(0,true)}>▶</button>
          <Bookmark label="lesson" on={marks.includes(0)} toggle={()=>toggle(0)}/>
        </div>
      </>}
      {!term&&!saved&&<div className={s.jump}>
        <button aria-label="Previous section" disabled={!index} onClick={()=>select(index-1)}>←</button>
        <select aria-label="Section" value={index} onChange={e=>select(+e.target.value)}>{groups.map((g,i)=><option key={g.title} value={i}>{String(i+1).padStart(2,"0")} · {g.title}</option>)}</select>
        <button aria-label="Next section" disabled={index===groups.length-1} onClick={()=>select(index+1)}>→</button>
      </div>}
      <div className={s.kicker}>{term||saved?"Questions in "+section+" "+lessonName:group.title} · {items.length}</div>
      <div className={s.entries}>
        {items.map(q=><div key={q.n}>
          <button className={s.titleLink} onClick={()=>go(q.n,!hour.includes(q.n))}><b>{String(q.n).padStart(2,"0")}</b>{q.title}</button>
          {hour.includes(q.n)&&<small>60 min</small>}
          <Bookmark on={marks.includes(q.n)} label={"question "+q.n} toggle={()=>toggle(q.n)}/>
        </div>)}
        {!items.length&&!showMain&&<p>{saved&&!term?"Bookmark a question to find it here.":"No matching questions in this lesson."}</p>}
      </div>
      <div className={s.catalogue} ref={catalogue} tabIndex={-1}>
        <div className={s.row}><h3>Chapters</h3><button onClick={()=>jump(top.current)}>Back to top ↑</button></div>
        <nav className={s.chapterPicker} aria-label="Chapters">{chapterStarts.map(item=>{
          const number=chapterOf(item.section);
          return <Link key={number} prefetch={false} aria-current={chapter===number?"true":undefined}
            href={item.path} onNavigate={leave}>{number} · {chapters[number]}</Link>;
        })}</nav>
        <h3>Lessons in Chapter {chapter}</h3>
        <nav className={s.lessonPicker} aria-label={chapters[chapter]+" lessons"}>{course.filter(item=>chapterOf(item.section)===chapter).map(item=>
          <Link key={item.id} href={item.path} onNavigate={leave} prefetch={false} aria-current={item.section===section?"page":undefined}>{item.section} {item.name}</Link>)}</nav>
      </div>
    </section>
  </section></main>;
}
