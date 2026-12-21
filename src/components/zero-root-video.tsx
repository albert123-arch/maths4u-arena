"use client";

import { useRef, useState } from "react";
import { Button } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import styles from "./lesson-formats.module.css";

const base = "/lessons/9709/zero-root/";
const scenes = [
  { start: 0, title: "Start with the original equation",
    tex: "3x^2=12x",
    speech: "Example one. Solve three x squared equals twelve x. Before looking at the next step, decide what you should move to one side, and what factor the two terms share. Take a moment to try it." },
  { start: 21.467, title: "Move, then factor",
    tex: "3x(x-4)=0",
    speech: "Subtract twelve x from both sides. Now the equation is three x squared minus twelve x equals zero. Factor out three x. That gives three x times the quantity x minus four equals zero. We can now use the zero product rule." },
  { start: 40.933, title: "Solve both factors",
    tex: "x=0\\ \\text{or}\\ x=4",
    speech: "The factor three x equals zero when x is zero. The factor x minus four equals zero when x is four. The complete answer is zero or four. Do not divide the original equation by x and keep only four. That would discard the first root." },
  { start: 60.533, title: "Check the original equation",
    tex: "3(4)^2=12(4)=48",
    speech: "Check both values in the original equation. At zero, both sides are zero. At four, both sides are forty eight. Both roots are valid. Notice that checking also protects you from the common mistake of losing the zero root during cancellation." },
];

export function useZeroRootVideo() {
  const player = useRef<HTMLVideoElement>(null);
  const position = useRef(0);
  const requested = useRef(false);
  const [open, setOpen] = useState(false);
  const [failed, fail] = useState(false);
  const [transcript, expand] = useState(false);

  function seek(video: HTMLVideoElement) {
    video.currentTime = position.current;
    if (requested.current) {
      requested.current = false;
      void video.play().catch(()=>{ /* Native controls remain available. */ });
    }
  }
  function watch(seconds: number) {
    position.current = seconds;
    requested.current = true;
    fail(false);
    setOpen(true);
    const video = player.current;
    if (video && video.readyState >= 1) seek(video);
  }

  return {
    jump: { step: 1, label: "Watch the zero root example · 1:18", start: ()=>watch(0) },
    content: <div className={styles.video}>
      <div className={styles.actions}>
        <Button onClick={()=>watch(0)}>Watch this step · 1:18</Button>
        <Button onClick={()=>watch(scenes[2].start)}>Solve both factors · 0:41</Button>
        <Button variant="text" aria-expanded={transcript} onClick={()=>expand(!transcript)}>{transcript?"Hide transcript":"English transcript"}</Button>
      </div>
      {open && !failed && <video ref={player} src={base+"lesson.mp4"} poster={base+"poster.jpg"}
        aria-label="Keep the zero root" width={1088} height={612} preload="metadata" controls playsInline
        onLoadedMetadata={e=>seek(e.currentTarget)} onTimeUpdate={e=>{position.current=e.currentTarget.currentTime;}}
        onError={()=>{fail(true);expand(true);}}>
        <track src={base+"en.vtt"} kind="captions" srcLang="en" label="English" default/>
      </video>}
      {failed && <p role="alert">Video unavailable. The transcript and worked steps below cover the same example.</p>}
      {open && <div className={styles.actions}>
        <a href={base+"lesson.mp4"} target="_blank" rel="noreferrer">Open video separately ↗</a>
        <Button variant="text" onClick={()=>setOpen(false)}>Close video</Button>
      </div>}
      {transcript && <div className={styles.finding}>{scenes.map(({start,title,tex,speech})=>
        <div key={start}>
          <Button variant="text" onClick={()=>watch(start)}>
            {Math.floor(start/60)}:{String(Math.round(start)%60).padStart(2,"0")} · {title}
          </Button>
          <p><M tex={tex}/></p><p>{speech}</p>
        </div>)}</div>}
    </div>,
  };
}
