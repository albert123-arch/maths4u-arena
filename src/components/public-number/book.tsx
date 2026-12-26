import Link from "next/link";
import { useState } from "react";
import {chapterOf,lessonBook,readingLinks} from "@/lib/public-lesson";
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
type Props={go:(n:number,full:boolean)=>void;last:Visit|null;marks:number[];toggle:(n:number)=>void;theme:React.ReactNode};
export function Book({go,last,marks,toggle,theme}:Props){
  const deck=useDeck();
  const {chapters,chapterStarts,course,code,title,level,store}=lessonBook(deck);
  const {fullLesson,hour,groups,name:lessonName,section}=deck;
  const [search,find]=useState(""),[saved,filter]=useState(false),[index,choose]=useState(0);
  const chapter=chapterOf(section);
  const term=search.trim().toLowerCase();
  const group=groups[index];
  const {reader,revision}=readingLinks(deck,group);
  const items=fullLesson.filter(q=> (!saved||marks.includes(q.n))&&
    (term?(q.title+" "+q.prompt).toLowerCase().includes(term)||q.n===Number(term):saved||q.n>=group.start&&q.n<(groups[index+1]?.start??Infinity)));
  function select(i:number){choose(i);find("");filter(false);}
  const showMain=(!saved||marks.includes(0))&&(!term||(section+" "+lessonName).toLowerCase().includes(term));
  return <main className={s.library}><section className={s.spread}>
    <aside className={s.left}>
      <div className={s.kicker}>Public library · {code}</div>
      <h1>Lessons</h1>
      <input type="search" placeholder="Find a number or topic" aria-label="Search lessons and questions" value={search} onChange={e=>find(e.target.value)}/>
      <div className={s.tabs}><button aria-pressed={!saved} onClick={()=>filter(false)}>Contents</button><button aria-pressed={saved} onClick={()=>filter(true)}>Saved ({marks.length})</button></div>
      <nav aria-label="Lesson sections">{groups.map((g,i)=>
        <button key={g.title} aria-current={!saved&&!term&&index===i} onClick={()=>select(i)}><small>{String(i+1).padStart(2,"0")}</small>{g.title}</button>)}</nav>
      <div className={s.bookLinks}>
        <Link href={"/lessons#"+store+"/"+chapter} prefetch={false}>← Interactive Lessons</Link>
        <Link href={reader}>← Back to Arena</Link>
      </div>
    </aside>
    <section className={s.right}>
      <div className={s.row}>
        <div><div className={s.kicker}>{title} · {level}</div><h2>{chapters[chapter]}</h2></div>
        <div className={s.actions}><Spiral/>{theme}</div>
      </div>
      <nav className={s.chapterPicker} aria-label="Chapters">{chapterStarts.map(item=>{
        const number=chapterOf(item.section);
        return <Link key={number} prefetch={false} aria-current={chapter===number?"true":undefined}
          href={item.path}>{number} · {chapters[number]}</Link>;
      })}</nav>
      <nav className={s.lessonPicker} aria-label={chapters[chapter]+" lessons"}>{course.filter(item=>chapterOf(item.section)===chapter).map(item=>
        <Link key={item.id} href={item.path} prefetch={false} aria-current={item.section===section?"page":undefined}>{item.section} {item.name}</Link>)}</nav>
      <div className={s.jump}>
        <button aria-label="Previous section" disabled={!index} onClick={()=>select(index-1)}>←</button>
        <select aria-label="Section" value={index} onChange={e=>select(+e.target.value)}>{groups.map((g,i)=><option key={g.title} value={i}>{String(i+1).padStart(2,"0")} · {g.title}</option>)}</select>
        <button aria-label="Next section" disabled={index===groups.length-1} onClick={()=>select(index+1)}>→</button>
      </div>
      {showMain&&<>
        <div className={s.quick}>
          <div><div className={s.kicker}>Quick start · 60 min</div><h3>{section} {lessonName}</h3></div>
          <button className={s.solid} onClick={()=>go(0,false)}>Start lesson →</button>
        </div>
        {last&&<button className={s.resume} onClick={()=>go(last.n,last.full)}>Resume {last.full?"full lesson":"60 min"} · Question {last.n} →</button>}
        <div className={s.launch}>
          <button className={s.titleLink} onClick={()=>go(0,true)}>Full lesson<small>{fullLesson.length} questions · {hour.length} in the 60 min route</small></button>
          <button className={s.play} aria-label="Start full lesson" onClick={()=>go(0,true)}>▶</button>
          <button onClick={()=>go(0,false)}>60 min</button>
          <Bookmark label="lesson" on={marks.includes(0)} toggle={()=>toggle(0)}/>
        </div>
      </>}
      <div className={s.kicker}>{term?"Matches":saved?"Saved questions":group.title} · {items.length}</div>
      <div className={s.entries}>
        {items.map(q=><div key={q.n}>
          <button className={s.titleLink} onClick={()=>go(q.n,!hour.includes(q.n))}><b>{String(q.n).padStart(2,"0")}</b>{q.title}</button>
          {hour.includes(q.n)&&<small>60 min</small>}
          <Bookmark on={marks.includes(q.n)} label={"question "+q.n} toggle={()=>toggle(q.n)}/>
        </div>)}
        {!items.length&&!showMain&&<p>{saved?"Bookmark a question to find it here.":"Try another topic or question number."}</p>}
      </div>
      <div className={s.links}><Link href={reader+"#notes"}>Read</Link><Link href={reader+"#practice"}>Practice</Link><Link href={revision}>Revision sheet ↗</Link></div>
    </section>
  </section></main>;
}
