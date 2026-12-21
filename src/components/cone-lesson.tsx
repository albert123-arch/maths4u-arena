"use client";

import { useEffect, useRef, useState } from "react";
import { coneLessonId, coneRules, coneSteps, type ConeField, type ConeResponse } from "@/lib/cone-lesson";
import { api } from "./ui";
import { useView } from "./view-state";
import { Button, Input, Select } from "./controls";
import { NetLab, useConeLab, VolumeLab } from "./cone-labs";
import { ConeSection } from "./cone-figures";
import { ConeMath as M } from "./cone-math";
import styles from "./cone-lesson.module.css";

type FieldState = { value: string; busy?: boolean; result?: ConeResponse; error?: boolean };
const anchor = (i: number, show: boolean) => (show ? "present-" : "") + "cone-" + coneSteps[i][0];
const example = [
  ["The perpendicular height is already known. Take one third of the matching cylinder.", "V=\\frac13\\pi(3^2)(4)=12\\pi\\,\\text{cm}^3"],
  ["For the curved sheet, find the slant height using the right triangle.", "\\ell=\\sqrt{3^2+4^2}=5\\,\\text{cm}"],
  ["Use the slant height as the radius of the sector.", "A_{\\rm curved}=\\pi(3)(5)=15\\pi\\,\\text{cm}^2"],
  ["For a closed cone, add one circular base.", "A_{\\rm total}=15\\pi+9\\pi=24\\pi\\,\\text{cm}^2"],
];

export default function ConeLesson({ path }: { path: string }) {
  const [show, present] = useState(false);
  const [step, setStep] = useState(0);
  const [line, selectLine] = useState("");
  const [choice, choose] = useState("");
  const [worked, reveal] = useState(1);
  const [help, hint] = useState(false);
  const [reason, explain] = useState("");
  const [fields, setFields] = useState<Partial<Record<ConeField, FieldState>>>({});
  const requests = useRef(new Set<ConeField>());
  const readOnly = useView()?.mode === "USER";
  const dialog = useRef<HTMLDialogElement>(null);
  const slide = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const ownsScreen = useRef(false);
  const [full, setFull] = useState(false);
  const [fallback, setFallback] = useState(false);
  const lab = useConeLab();

  function go(i: number, presenting = show) {
    if (!coneSteps[i]) return;
    const hash = "#" + anchor(i, presenting);
    if (presenting && !show) history.pushState(null, "", hash);
    else history.replaceState(null, "", hash);
    moved.current = true;
    setStep(i);
    present(presenting);
    if (i === step && show === presenting) {
      moved.current = false;
      if (show) slide.current?.scrollTo(0,0);
      else document.getElementById(anchor(i,false))?.scrollIntoView();
    }
  }

  useEffect(() => {
    function restore() {
      const hash = location.hash.slice(1);
      const showing = hash.startsWith("present-");
      const index = coneSteps.findIndex((_,i) => anchor(i,showing) === hash);
      moved.current = index >= 0;
      present(showing && index >= 0);
      if (index >= 0) setStep(index);
    }
    function resize() {
      setFull(!!document.fullscreenElement);
      if (!document.fullscreenElement) ownsScreen.current = false;
    }
    restore();
    window.addEventListener("hashchange",restore);
    window.addEventListener("popstate",restore);
    document.addEventListener("fullscreenchange",resize);
    return () => {
      window.removeEventListener("hashchange",restore);
      window.removeEventListener("popstate",restore);
      document.removeEventListener("fullscreenchange",resize);
      if (ownsScreen.current && document.fullscreenElement) void document.exitFullscreen().catch(()=>{});
    };
  }, []);

  useEffect(() => {
    const modal = dialog.current;
    if (show) {
      if (!modal?.open) modal?.showModal();
      slide.current?.scrollTo(0,0);
      slide.current?.focus({preventScroll:true});
    } else {
      modal?.close();
      if (ownsScreen.current && document.fullscreenElement) void document.exitFullscreen().catch(()=>{});
      ownsScreen.current = false;
      if (moved.current) {
        moved.current = false;
        const section = document.getElementById(anchor(step,false));
        section?.scrollIntoView({ block:"start", behavior:"instant" });
        section?.focus({preventScroll:true});
      }
    }
  }, [show,step]);

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else { await document.documentElement.requestFullscreen(); ownsScreen.current = true; }
    } catch { setFallback(true); }
  }

  function check(key: ConeField, label: string, placeholder: string) {
    const current = fields[key] ?? { value:"" };
    const put = (field: FieldState) => setFields(prev=>({...prev,[key]:field}));
    return <form className={styles.check} data-cone-check={key} onSubmit={async e=>{
      e.preventDefault();
      if (!current.value.trim() || readOnly || requests.current.has(key)) return;
      requests.current.add(key);
      put({value:current.value,busy:true});
      try {
        const result = await api<ConeResponse>("learning/study-check","POST",{
          lessonId:coneLessonId, id:"cone-pilot-"+key, answer:current.value,
        });
        put({value:current.value,result});
      } catch { put({value:current.value,error:true}); }
      finally { requests.current.delete(key); }
    }}>
      <label>{label}
        <Input required disabled={readOnly || current.busy} value={current.value} maxLength={100}
          autoComplete="off" spellCheck={false} placeholder={placeholder}
          onChange={e=>put({value:e.target.value})}/>
      </label>
      <Button type="submit" variant="primary" disabled={readOnly || current.busy || !current.value.trim()}>
        {current.busy ? "Checking…" : current.error ? "Retry" : "Check"}
      </Button>
      {current.error && <p role="alert">Could not check this answer. Your input is still here. Try again.</p>}
      {current.result && <p role="status" data-correct={current.result.correct}>{current.result.feedback}</p>}
    </form>;
  }

  function content(i: number) {
    switch (coneSteps[i][0]) {
      case "section": return <div className={styles.columns}>
        <figure className={styles.figure}><ConeSection r={3} h={4} line={line}/></figure>
        <div className={styles.stack}>
          <p>Slice a right circular cone through its axis. The apex A is directly above the centre O of the base. B lies on the rim.</p>
          <p><strong>Which segment measures the perpendicular height?</strong></p>
          <div className={styles.actions}>{["OB","AO","AB"].map(name=><Button key={name} aria-pressed={line===name} onClick={()=>selectLine(name)}>{name}</Button>)}</div>
          {line && <p className={styles.finding} role="status">{line==="AO" ? "Correct. AO meets the base at a right angle at O." : line==="OB" ? "OB is the radius. It lies in the base. Look for the right angle at O." : "AB follows the slope. Which segment meets the centre of the base?"}</p>}
          <p><M tex={"r"}/> is the radius OB, half the diameter. <M tex={"h"}/> is the perpendicular height AO. <M tex={"\\ell"}/> is the slant height AB.</p>
          <p>By Pythagoras’ theorem, the right angle at O gives <M tex={coneRules.triangle}/>.</p>
        </div>
      </div>;
      case "workshop": return <>
        <p>A workshop fills a cone with wax and wraps its curved side in paper. The radius is known. Which length goes directly into the formula for each job?</p>
        <div className={styles.actions}>
          {["Use h for both","Use ℓ for both","Use h to fill and ℓ to wrap"].map(text=>
            <Button key={text} aria-pressed={choice===text} onClick={()=>choose(text)}>{text}</Button>)}
        </div>
        {choice && <div className={styles.finding} role="status">
          <strong>{choice.startsWith("Use h to") ? "Correct." : "Trace where each measurement lies."}</strong>
          <p>Fill the space using the distance straight down to the base. Measure capacity in cubic centimetres. For the paper, trace the sloping edge and measure area in square centimetres.</p>
        </div>}
      </>;
      case "volume": return <VolumeLab lab={lab}/>;
      case "net": return <NetLab lab={lab}/>;
      case "example": return <>
        <p>A solid cone has radius 3 cm and perpendicular height 4 cm. Find its volume, curved area and total surface area.</p>
        <ol className={styles.working}>{example.slice(0,worked).map(([why,tex])=>
          <li key={tex}><p>{why}</p><M tex={tex}/></li>)}</ol>
        <div className={styles.actions}>
          <Button disabled={worked===example.length} onClick={()=>reveal(n=>n+1)}>Next calculation</Button>
          <Button variant="text" onClick={()=>reveal(1)}>Replay example</Button>
        </div>
      </>;
      case "cover": return <>
        <p>A right circular cone has radius 5 cm and perpendicular height 12 cm. Make a paper cover for it, ignoring overlaps. Find the area of paper when the circular end is open. How much paper would a closed cover need in total?</p>
        <Button variant="text" aria-expanded={help} onClick={()=>hint(!help)}>{help?"Hide hint":"Hint"}</Button>
        {help && <p className={styles.finding}>Use <M tex={"\\ell=\\sqrt{5^2+12^2}=13"}/> cm. Which part of the net is missing when the end is open?</p>}
        <p>Give exact answers. Type <strong>pi</strong> or <strong>π</strong> for the circle constant.</p>
        {check("open","Open cover (cm²)","Exact area in terms of π")}
        {check("closed","Closed cover (cm²)","Exact area in terms of π")}
      </>;
      case "independent": return <>
        <p>Choose the measurement yourself. Give each answer in terms of π or to the nearest whole unit.</p>
        <p><strong>1.</strong> A conical mould has an internal radius of 6 cm and a perpendicular depth of 8 cm. How much liquid fills it to the rim?</p>
        {check("capacity","Capacity (cm³)","Exact or nearest cm³")}
        <p><strong>2.</strong> A separate cone has radius 9 cm and slant height 15 cm. Find the area of its curved surface to be coated. Leave the base bare.</p>
        {check("coating","Area to coat (cm²)","Exact or nearest cm²")}
      </>;
      case "exit": return <>
        <p>A cone has volume <M tex={"75\\pi\\,\\text{cm}^3"}/> and radius 5 cm. Find its perpendicular height.</p>
        {check("height","Perpendicular height (cm)","Height")}
        <p>For a different cone, would knowing just the slant height determine the perpendicular height? Explain your decision.</p>
        <div className={styles.actions}>{["Yes","No"].map(x=><Button key={x} aria-pressed={reason===x} onClick={()=>explain(x)}>{x}</Button>)}</div>
        {reason && <div className={styles.finding} role="status">
          <p>{reason==="No"?"Correct.":"Consider these two cones."} Both have slant height 5 cm. One has radius 3 cm and height 4 cm. The other has radius 4 cm and height 3 cm.</p>
          <p>To recover the height, you also need the radius. Then <M tex={"h=\\sqrt{\\ell^2-r^2}"}/>.</p>
        </div>}
        <p><strong>Remember</strong> — fill with the perpendicular height, wrap with the slant height and add only the surfaces you need.</p>
      </>;
    }
  }

  function card(i: number) {
    const [key,title,start,end] = coneSteps[i];
    return <section className={styles.card} id={anchor(i,show)} key={key} tabIndex={-1} aria-labelledby={"cone-title-"+key}
      onFocusCapture={()=>{ if (!show && i !== step) setStep(i); }}>
      <header className={styles.row}>
        <span className={styles.tag}>Step {i+1} · {start}–{end} min</span>
        {!show && <Button variant="text" onClick={()=>go(i,true)} aria-label={"Present step "+(i+1)}>Present from here →</Button>}
      </header>
      <h3 id={"cone-title-"+key}>{title}</h3>
      {content(i)}
    </section>;
  }

  const contents = <label className={styles.contents}>Contents
    <Select value={step} onChange={e=>go(+e.target.value)}>{coneSteps.map(([key,name],i)=>
      <option value={i} key={key}>{i+1} · {name}</option>)}</Select>
  </label>;

  return <div className={styles.lesson} data-cone-lesson="" id="cone-lesson">
    <header className={styles.top}>
      <div className={styles.row}>
        <span className={styles.tag}>Core &amp; Extended · 60 min</span>
        <div className={styles.actions} role="group" aria-label="Lesson format">
          <Button aria-pressed={!show} onClick={()=>go(step,false)}>Read</Button>
          <Button aria-pressed={show} onClick={()=>go(step,true)}>Presentation</Button>
        </div>
      </div>
      <h2>Cones · Which height matters?</h2>
      <p>Choose the right length to calculate capacity or surface area. Explain why the other length gives a different answer.</p>
      <div className={styles.row}>{contents}<a href={path+"?view=cone-summary"} target="_blank" rel="noreferrer">A4 summary ↗</a></div>
      <small>Work stays on this page as you switch formats. These checks do not count towards a grade.</small>
    </header>
    {!show && coneSteps.map((_,i)=>card(i))}
    <dialog ref={dialog} className={styles.dialog} aria-label="Cone presentation"
      onCancel={e=>{e.preventDefault();go(step,false);}}
      onKeyDown={e=>{
        if (e.altKey || e.metaKey || e.ctrlKey || (e.target as Element).closest("input,textarea,select,[contenteditable]")) return;
        if (e.key==="ArrowRight" || e.key==="ArrowLeft") {
          e.preventDefault();e.stopPropagation();go(step+(e.key==="ArrowRight"?1:-1));
        }
      }}>
      {show && <>
        <header className={styles.bar}>
          <Button onClick={()=>go(step,false)}>Read</Button>
          {contents}
          <Button variant="text" onClick={fullscreen}>{full ? "Exit full screen" : "Full screen"}</Button>
        </header>
        <div className={styles.slide} ref={slide} tabIndex={-1}>
          {fallback && <p role="status">Full screen is unavailable. Continue in this window.</p>}
          {card(step)}
        </div>
        <footer className={styles.bar}>
          <Button disabled={!step} onClick={()=>go(step-1)}>Previous</Button>
          <span aria-live="polite">{step+1} / {coneSteps.length}</span>
          {step+1<coneSteps.length ? <Button variant="primary" onClick={()=>go(step+1)}>Next</Button>
            : <Button variant="primary" onClick={()=>go(step,false)}>Back to Read</Button>}
        </footer>
      </>}
    </dialog>
    <div className={styles.row}><h2>Reference · Cones and pyramids</h2><a href="#practice">Go to practice →</a></div>
  </div>;
}
