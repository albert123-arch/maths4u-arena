"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import type {PilotItem} from "@/lib/tutor-coach";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {chapterOf,inPure2,lessonBook,readingLinks,sectionIndex,type Deck} from "@/lib/public-lesson";
import {factorLabs,isFactorModel} from "@/lib/public-factor-tools";
import {isPrimeModel,primeLabs} from "@/lib/public-prime-tools";
import {isPowerModel,powerLabs} from "@/lib/public-power-tools";
import {activities,isActivity} from "@/lib/public-activities";
import {DeckContext} from "./deck-context";
import {rememberChapter} from "./lesson-links";
import {Text} from "./text";
import { Book, palettes, Theme, type Visit } from "./book";
import { Board, type Pad } from "./board";
import { experiments } from "./lab";
import { List, Notes, Plan, Question, type Attempt } from "./questions";
import s from "./show.module.css";


const panels={plan:"60 minute plan",notes:"Method notes",list:"Questions",timer:"Lesson timer",guide:"Lab guide",
  route:"Choose a route",help:"Controls",reset:"Reset self-checks?",finish:"Lesson complete",contents:"Chapter"};
type Panel=keyof typeof panels;
type Settings={palette:string;marks:number[];last:Visit|null;checks:boolean};
const defaults:Settings={palette:"Jade",marks:[],last:null,checks:true};
function readSettings(key:string,themeKey:string,allNumbers:number[],sharedView=false):Settings {
  try{
    const obj=JSON.parse(localStorage.getItem(key)??"null")??{};
    const theme=localStorage.getItem(themeKey)??(sharedView?defaults.palette:obj.palette);
    return {
      palette:palettes.includes(theme)?theme:defaults.palette,
      marks:Array.isArray(obj.marks)?[0,...allNumbers].filter(n=>obj.marks.includes(n)):[],
      last:obj.last&&allNumbers.includes(obj.last.n)&&typeof obj.last.full==="boolean"?obj.last:null,
      checks:obj.checks!==false
    };
  } catch{return defaults;}
}
function saveProgress(key:string,sharedView:boolean,next:Settings){
  // Retain the original palette on the canonical record when a different book is open.
  const palette=sharedView?JSON.parse(localStorage.getItem(key)??"null")?.palette:next.palette;
  localStorage.setItem(key,JSON.stringify({...next,palette}));
}
const watch=(fn:()=>void)=>{
  window.addEventListener("hashchange",fn);
  window.addEventListener("popstate",fn);
  return ()=>{
    window.removeEventListener("hashchange",fn);
    window.removeEventListener("popstate",fn);
  };
};
const pure2View=()=>new URLSearchParams(location.search).get("book")==="9709.p2";
function readVisit(hash:string,{anchor,allNumbers,hour}:Deck):Visit|null {
  const [,name,mode,part]=hash.match(/^#([\w-]+)(?:\/(full|60)(?:\/(\d{1,3}))?)?$/)??[];
  if(name!==anchor)return null;
  const n=Number(part)||0;
  return {n:allNumbers.includes(n)?n:0,full:mode==="full"||Boolean(n&&!hour.includes(n))};
}
function clock(seconds:number){
  const fmt=(v:number)=>String(v).padStart(2,"0");
  return fmt(Math.floor(seconds/60))+":"+fmt(seconds%60);
}
function useTimer(){
  const [preset,setPreset]=useState(90),[left,setLeft]=useState(90),[until,run]=useState(0);
  useEffect(()=>{
    if(!until)return;
    const job=setInterval(()=>{
      const remaining=Math.max(0,Math.ceil((until-Date.now())/1000));
      setLeft(remaining);if(!remaining)run(0);
    },250);
    return ()=>clearInterval(job);
  },[until]);
  function set(t:number){setPreset(t);setLeft(t);run(0);}
  return {label:until||left!==preset?clock(left):"Timer",view:<div className={s.info}>
    <output className={s.clock}>{clock(left)}</output>
    <div className={s.actions}>
      <button className={s.solid} onClick={()=>{
        if(until)run(0);else {if(!left)setLeft(preset);run(Date.now()+(left||preset)*1000);}
      }}>{until?"Pause":left===preset||!left?"Start":"Continue"}</button>
      <button onClick={()=>set(preset)}>Reset</button><button onClick={()=>set(90)}>Clear</button>
    </div>
    <h3>Choose a duration</h3><div className={s.options}>
      {[30,60,90,120,180,300,600,1200,1800,2400,3600].map(t=><button key={t} aria-pressed={preset===t} onClick={()=>set(t)}>{t<120?t+" s":t/60+" min"}</button>)}
    </div>
  </div>};
}

const FurtherHelp = dynamic(() => import("../further-tutor").then(m => m.FurtherHelp));

export default function NumberShow({deck:source,tutor}:{deck:Deck;tutor?:PilotItem}){
  const inP2=useSyncExternalStore(watch,pure2View,()=>false);
  const deck=useMemo(()=>inP2?inPure2(source):source,[inP2,source]);
  const sharedView=deck!==source;
  const {id,anchor,name:lessonName,fullLesson,allNumbers,hour,section}=deck;
  const chapter=chapterOf(section);
  const {chapters,code,level,store}=lessonBook(deck);
  const key="arena.public."+lessonBook(source).store+"."+id+".v1",themeKey="arena.public."+store+".theme";
  const exit=deck.groups.at(-1)!.picks;
  const visit=readVisit(useSyncExternalStore(watch,()=>location.hash,()=>""),deck);
  const n=visit?.n??0,full=visit?.full??false;
  const [settings,configure]=useState<Settings>(defaults);
  const [attempts,answer]=useState<Record<number,Attempt>>({});
  const [pads,write]=useState<Record<number,Pad>>({});
  const [panel,open]=useState<Panel|null>(null);
  const [screen,expand]=useState(false),[fallback,focusMode]=useState(false);
  const shell=useRef<HTMLDivElement>(null),modal=useRef<HTMLDialogElement>(null);
  const {palette,marks,checks}=settings;
  const list=full?allNumbers:hour;
  const pos=list.indexOf(n);
  const attempt=attempts[n]??{},pad=pads[n]??{};
  const q=fullLesson[n-1];
  const current=q??deck.intro;
  const {reader,revision}=readingLinks(deck,deck.groups[sectionIndex(deck.groups,n)]);
  const guidance=isActivity(current.model)?activities[current.model].guide:
    isPowerModel(current.model)?powerLabs[current.model].guide:
    isPrimeModel(current.model)?primeLabs[current.model].guide:
    isFactorModel(current.model)?factorLabs[current.model].guide:experiments[current.model];
  const shown=attempt.shown??0;
  const timer=useTimer();
  const score=(numbers:number[])=>numbers.reduce((sum,i)=>sum+Number(attempts[i]?.result?.correct===true),0);
  const attempted=(numbers:number[])=>numbers.filter(i=>attempts[i]?.result!==undefined).length;
  function persist(change:Partial<Settings>){
    const next={...settings,...change};
    configure(next);
    try{
      saveProgress(key,sharedView,next);
      if(change.palette)localStorage.setItem(themeKey,change.palette);
    }catch{/* Private browsing may disallow storage. */}
  }
  function toggle(i:number){persist({marks:marks.includes(i)?marks.filter(m=>m!==i):[...marks,i]});}
  const theme=<Theme value={palette} change={value=>persist({palette:value})}/>;
  function patch(partial:Attempt){answer(old=>({...old,[n]:{...old[n],...partial}}));}
  function updatePad(partial:Pad){write(old=>({...old,[n]:{...old[n],...partial}}));}
  function leaveLesson(event:{preventDefault:()=>void}){
    const draft=Object.values(attempts).some(a=>a.values?.some(v=>v.trim()))||
      Object.values(pads).some(p=>p.note?.trim()||p.drawing?.length);
    if(draft&&!window.confirm("Leave this lesson? Answers, notes and drawings from this session will be lost.")){
      event.preventDefault();
      return false;
    }
    return true;
  }
  const home=<Link href="/" prefetch={false} onNavigate={leaveLesson} className={s.home}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/></svg>
    Home
  </Link>;
  const shortcuts=<nav className={s.bookLinks} aria-label="Lesson navigation">
    {home}
    <Link href={"/lessons#"+store+"/"+chapter} prefetch={false} onNavigate={leaveLesson}>Interactive Lessons</Link>
  </nav>;
  function go(to:number,route=full){
    open(null);
    if(to<0){
      focusMode(false);
      if(document.fullscreenElement===shell.current && document.fullscreenElement)void document.exitFullscreen().catch(()=>{});
      location.hash="contents";
      return;
    }
    if(to>fullLesson.length){open("finish");return;}
    location.hash=anchor+"/"+(route?"full":"60")+(to?"/"+to:"");
  }
  function startLesson(){
    // The URL changes before the cover paints. A second press can still
    // reach the book button. Never advance past the first selected question.
    const live=readVisit(location.hash,deck);
    if(!live)go(0,false);
    else if(!live.n)go((live.full?allNumbers:hour)[0],live.full);
  }
  function next(){go(list[pos+1]??fullLesson.length+1);}
  function back(){go(n?list[pos-1]??0:-1);}
  function reveal(){if(!n)next();else patch({shown:Math.min(shown+1,q.steps.length)});}
  async function fullscreen(){
    if(fallback){focusMode(false);return;}
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(shell.current?.requestFullscreen)await shell.current.requestFullscreen();
      else focusMode(true);
    }catch{focusMode(true);}
  }
  useEffect(()=>{
    if(!sharedView)return;
    const title=document.title;
    document.title=lessonName+" · 9709 Pure Mathematics 2 | Maths4U Arena";
    return ()=>{if(document.title===lessonName+" · 9709 Pure Mathematics 2 | Maths4U Arena")document.title=title;};
  },[sharedView,lessonName]);
  useEffect(()=>{
    function sync(){
      const stored=readSettings(key,themeKey,allNumbers,sharedView),route=readVisit(location.hash,deck);
      if(route?.n){
        stored.last=route;
        try{saveProgress(key,sharedView,stored);}catch{/* Use memory only. */}
        rememberChapter("#"+store+"/"+chapter);
        try{sessionStorage.setItem("arena.public.recent."+store,section+"/"+(route.full?"full":"60")+"/"+route.n);}
        catch{/* Resume inside the lesson still uses its own settings. */}
      }
      configure(stored);open(null);
      window.scrollTo(0,0);
    }
    function size(){expand(Boolean(document.fullscreenElement));}
    sync();document.addEventListener("fullscreenchange",size);
    window.addEventListener("hashchange",sync);
    return ()=>{document.removeEventListener("fullscreenchange",size);window.removeEventListener("hashchange",sync);};
  },[allNumbers,deck,key,themeKey,sharedView,store,chapter,section]);
  useEffect(()=>{
    const d=modal.current;
    if(!d)return;
    if(!panel){if(d.open)d.close?.();d.removeAttribute("open");return;}
    if(!d.open){try{d.showModal();}catch{d.setAttribute("open","");}}
    d.scrollTop=0;
    d.querySelector("button")?.focus();
  },[panel]);
  useEffect(()=>{
    if(shown)shell.current?.querySelector("article ol li:last-child, [data-working] p:last-child")?.scrollIntoView({block:"nearest"});
  },[shown,n]);
  useEffect(()=>{
    function keys(e:KeyboardEvent){
      if(!visit||e.altKey||e.metaKey||e.repeat)return;
      if(e.key==="Escape"){if(panel)open(null);else if(fallback)focusMode(false);return;}
      if(panel||!(e.target instanceof Element)||e.target.closest("input,textarea,select,[contenteditable]")||
        (e.key===" "&&e.target.closest("button,a,summary")))return;
      const shortcuts:Record<string,()=>void>={
        ArrowLeft:back,ArrowRight:next,Home:()=>go(0)," ":reveal,m:()=>open("list"),r:()=>open("notes"),
        h:()=>patch({shown:0}),f:fullscreen,p:()=>tool("pen"),"?":()=>open("help")
      };
      function tool(id:string){shell.current?.querySelector<HTMLButtonElement>('[data-tool="'+id+'"]')?.click();}
      if(e.ctrlKey&&e.key==="z"){e.preventDefault();tool("undo");}
      else if(!e.ctrlKey&&Object.hasOwn(shortcuts,e.key)){e.preventDefault();shortcuts[e.key]();}
    }
    document.addEventListener("keydown",keys);
    return ()=>document.removeEventListener("keydown",keys);
  });
  const summary=<div className={s.info}><h3>{score(list)} correct from {attempted(list)} attempted</h3>
    <p>Exit check · {score(exit)} of {exit.length} correct. These self-checks do not affect your marks.</p>
    <p>Independent work · <Text value={deck.homework}/></p>
    <div className={s.actions}>
      {list.some(i=>!attempts[i]?.result?.correct)&&<button onClick={()=>go(list.find(i=>!attempts[i]?.result?.correct)!)}>Review first unfinished</button>}
      <button onClick={()=>go(exit[0])}>Retry exit</button>
      <Link className={s.solid} href={reader+"#practice"}>Practice →</Link>
      <button onClick={()=>go(-1)}>Lessons</button>
    </div>
    {shortcuts}
  </div>;
  function overlay(){
    switch(panel){
      case "timer":return timer.view;
      case "finish":return summary;
      case "list":return <List open={go} attempts={attempts} reset={()=>open("reset")} full={full} n={n} marks={marks}/>;
      case "reset":return <div className={s.info}><p>Clear your answers and revealed steps for both routes. Notes and drawings will stay.</p><div className={s.actions}><button onClick={()=>open("list")}>Cancel</button><button onClick={()=>{answer({});open("list");}}>Clear answers</button></div></div>;
      case "plan":return <Plan open={to=>go(to,false)}/>;
      case "notes":return <Notes notes={pad.note??""} write={note=>updatePad({note})}/>;
      case "route":return <div className={s.info}>
        <div className={s.actions}>{[false,true].map(mode=><button key={String(mode)} aria-pressed={full===mode}
          onClick={()=>go(mode||!n?n:hour.find(i=>i>=n)??fullLesson.length,mode)}>{mode?"Full lesson · "+fullLesson.length+" questions":"60 min · "+hour.length+" questions"}</button>)}</div>
        <p>The full lesson includes every question. The timed route moves to the next selected question if this one is outside the selection.</p>
        <label><input type="checkbox" checked={checks} onChange={e=>persist({checks:e.target.checked})}/> Show self-check fields</label>
      </div>;
      case "guide":return <div className={s.info}>{guidance.map((line,i)=><section key={line}><h3>{["Predict","Explore","Explain"][i]}</h3><p>{line}</p></section>)}
        <p>Use Edit to enter exact values. Check model reveals the result of the experiment. Reset restores the starting values for this screen.</p></div>;
      case "contents":return <div className={s.info}>
        <h3>{section} {lessonName}</h3>
        {shortcuts}
        <div className={s.actions}><button onClick={()=>go(-1)}>Lessons</button><button onClick={()=>go(0)}>Objectives</button>
          <button onClick={()=>open("plan")}>60 min plan</button><button onClick={()=>open("list")}>Questions</button>
          <button onClick={()=>open("help")}>Help</button></div>
        <div className={s.links}><Link href={reader+"#notes"}>Read</Link><Link href={reader+"#practice"}>Practice</Link><Link href={revision}>Revision sheet</Link></div>
      </div>;
      case "help":return <div className={s.info}>
        <p>Use the left and right arrows to move. Home opens the objectives. Press Space to reveal a step and H to hide the working.</p>
        <p>M opens Questions. R opens Notes. F toggles full screen. P toggles the pen. Ctrl + Z undoes a stroke. Esc closes a panel.</p>
        <p>Draw on the model or choose Board for a blank surface. Erase removes a stroke. Turn Pen off to move the model again.</p>
        <p>Your route, bookmarks and colour theme are remembered on this browser. Answers, drawings and notes stay only until you reload.</p>
      </div>;
    }
  }
  return <DeckContext.Provider value={deck}><div ref={shell} data-palette={palette} className={s.shell}>
    {!visit?<Book startLesson={startLesson} go={go} leave={leaveLesson} shortcuts={shortcuts} theme={theme} last={settings.last} marks={marks} toggle={toggle}/>:<main className={s.stage} data-focus={fallback}>
      <header className={s.head}>
        <button aria-label="Chapter and lesson menu" onClick={()=>open("contents")}>☰ <span>{code}</span></button>
        <div className={s.identity}><small>Public lesson · {section}</small><b>{lessonName}</b></div>
        <div className={s.topTools}>
          <button onClick={()=>open("route")}>{full?"Full lesson":"60 min"} ▾</button>
          <button aria-label="Lesson timer" data-alarm={timer.label==="00:00"} onClick={()=>open("timer")}>◷ {timer.label}</button>
          {theme}
          <button onClick={fullscreen} aria-label={screen||fallback?"Exit full screen":"Full screen"}>{screen||fallback?"↙":"⛶"}</button>
        </div>
        <div className={s.exits}>
          {home}
          <button type="button" aria-label="Close lesson" title="Close lesson and return to contents" onClick={()=>go(-1)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg>
          </button>
        </div>
      </header>
      <div className={s.work} key={n}>
        <article className={s.question}>
          {!q?<div className={s.cover}>
            <div className={s.kicker}>{code} · {chapters[chapter]} · {level}</div>
            <h1>{lessonName}</h1>
            <p className={s.subtitle}><Text value={deck.hook}/></p>
            <h3>Lesson objective</h3>
            <p><Text value={deck.objective}/></p>
            <h3>Success check</h3>
            <p><Text value={deck.success}/></p>
            <small>{deck.codes} · {hour.length} selected · {allNumbers.length} total</small>
            <div className={s.actions}><button onClick={()=>open("plan")}>60 min plan</button><button onClick={()=>open("list")}>Questions</button>
              <button onClick={()=>go(-1)}>Chapter</button></div>
          </div>:<Question card={q} tutor={tutor?.uid===id && tutor.card.n===n ? tutor : undefined} attempt={attempt} patch={patch} check={checks} marked={marks.includes(n)} toggle={()=>toggle(n)}/>}
          {q && code === "9231" && !(checks && tutor?.uid === id && tutor.card.n === n) &&
            <FurtherHelp source={{ kind: "lesson", id }} n={n}/>}
        </article>
        <Board card={current} pad={pad} change={updatePad} panel={open}/>
      </div>
      <footer className={s.foot}>
        <button onClick={back} aria-label={n?"Previous":"Lessons"}>← <span>{n?"Previous":"Lessons"}</span></button>
        <button className={s.position} onClick={()=>open("list")}>{n?(pos+1)+" / "+list.length:"Questions"}</button>
        {n>0&&<div className={s.workButtons}>
          <button disabled={!shown} onClick={()=>patch({shown:0})}>Hide</button>
          <button className={s.reveal} disabled={shown===q.steps.length} onClick={reveal}>{shown===q.steps.length?"Revealed":"Reveal "+(shown+1)+" / "+q.steps.length}</button>
          <button onClick={()=>patch({shown:q.steps.length})}>All</button>
        </div>}
        <button className={s.solid} onClick={n?next:startLesson}>{n===fullLesson.length?"Finish":n?"Next":"Start lesson"} →</button>
      </footer>
      <dialog ref={modal} className={s.modal} aria-labelledby="lesson-panel" onCancel={()=>open(null)}
        onClick={e=>{if(e.target===e.currentTarget)open(null);}}>
        {panel&&<div><header><h2 id="lesson-panel">{panel==="contents"?"Chapter "+chapter+" · "+chapters[chapter]:panels[panel]}</h2><button aria-label="Close" onClick={()=>open(null)}>×</button></header>{overlay()}</div>}
      </dialog>
    </main>}
  </div></DeckContext.Provider>;
}
