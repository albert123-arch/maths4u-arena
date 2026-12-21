"use client";

import { useState } from "react";
import { symmetryPilot } from "@/lib/lesson-pilots";
import { challenge, checkImage, dot, gridPoint, reflect, triangle, type Point } from "@/lib/shape-labs";
import { Button, Input } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { useWorkedSteps } from "./lesson-worked-steps";
import { MirrorGrid, Tile } from "./shape-figures";
import styles from "./lesson-formats.module.css";

// Keep unfinished coordinates as text. Blank fields must never plot a zero.
function usePlot(source: Point[], mirror: "horizontal" | "diagonal", min: number) {
  const [selected, select] = useState(0);
  const [draft, setDraft] = useState<Record<number,string[]>>({});
  const [checked, setChecked] = useState(false);
  const names = source.length===1 ? ["P′"] : ["A′","B′","C′"];
  const marks = source.map((_,i)=>{
    const pair = draft[i];
    return pair?.every(v=>v.trim()) ? gridPoint(Number(pair[0]),Number(pair[1]),min) : undefined;
  });
  const feedback = checked && checkImage(source,marks,mirror);
  const pair = draft[selected] ?? ["",""];
  function place(values: string[]) {
    setDraft({...draft,[selected]:values});
    setChecked(false);
  }
  return <div className={styles.columns}>
    <figure className={styles.figure}>
      <MirrorGrid {...{source,marks,mirror,min,selected}} measured={!!feedback && feedback.correct} onPlace={(p: Point)=>place(p.map(String))}/>
      <figcaption>{names.map((name,i)=>name+(marks[i]?" ("+marks[i].join(", ")+")":" —")).join(" · ")}</figcaption>
    </figure>
    <div className={styles.stack}>
      {names.length>1 && <div className={styles.actions}>{names.map((name,i)=>
        <Button key={name} aria-pressed={selected===i} onClick={()=>select(i)}>{name}</Button>)}</div>}
      <span>Tap or drag on the grid for {names[selected]}, or enter two whole numbers from {min} to {min+8}.</span>
      <form className={styles.coordinates} onSubmit={e=>{e.preventDefault();setChecked(true);}}>
        <div className={styles.row}>
          {["x","y"].map((axis,i)=><label key={axis}>{axis} for {names[selected]}
            <Input type="number" min={min} max={min+8} step={1} value={pair[i]}
              onChange={e=>place(pair.map((prev,k)=>k===i?e.target.value:prev))}/>
          </label>)}
        </div>
        {pair.every(Boolean) && !marks[selected] && <p role="alert">Use a grid crossing between {min} and {min+8} on each axis.</p>}
        <div className={styles.actions}>
          <Button type="submit" variant="primary">Check</Button>
          <Button type="button" onClick={()=>{setDraft({}); select(0); setChecked(false);}}>Reset model</Button>
        </div>
        {feedback && <p className={styles.finding} role="status" data-correct={feedback.correct}>{feedback.message}</p>}
      </form>
    </div>
  </div>;
}

const folds = ["Vertical","Horizontal","Diagonal"] as const;
export default function SymmetryLesson({path}:{path:string}) {
  const [fold, setFold] = useState<typeof folds[number]>("Vertical");
  const [guess, predict] = useState("");
  const [mirror, move] = useState(3);
  const [rows, record] = useState<number[]>([]);
  const [square, setSquare] = useState(false);
  const [turn, rotate] = useState(0);
  const check = useLessonCheck<"lines"|"order"|"axis"|"mirror">(symmetryPilot.id,symmetryPilot.prefix);
  const working = useWorkedSteps();
  const make = usePlot(triangle,"horizontal",-4);
  const extra = usePlot(challenge,"diagonal",0);
  const image = reflect(dot,mirror);
  function renderStep(i:number) {
    switch (symmetryPilot.steps[i][0]) {
      case "test": return <div className={styles.columns}>
        <figure className={styles.figure}><Tile fold={fold}/><figcaption aria-live="polite">
          {fold==="Diagonal"?"A long side would land on a short side. They do not fit.":"The two halves fit exactly."}
        </figcaption></figure>
        <div>
          <p>Imagine folding this paper rectangle along the dashed line. If the halves cover each other exactly, the fold is a <strong>line of symmetry</strong>.</p>
          <div className={styles.actions}>{folds.map(f=><Button key={f} aria-pressed={fold===f} onClick={()=>setFold(f)}>{f}</Button>)}</div>
          <p>Try all three folds. Would the other diagonal work?</p>
          {check("lines","How many lines of symmetry does this rectangle have?","Number of lines")}
        </div>
      </div>;
      case "predict": return <div className={styles.columns}>
        <figure className={styles.figure}><MirrorGrid source={[dot]} marks={[[5,4],[5,2]]} mirror={3} options/></figure>
        <div>
          <p>Imagine a mirror standing along <M tex="x=3"/>. Which dot is the image of <M tex="P(1,4)"/>?</p>
          <div className={styles.actions}>{["Q (5, 4)","R (5, 2)"].map(g=><Button key={g} aria-pressed={guess===g} onClick={()=>predict(g)}>{g}</Button>)}</div>
          {guess && <p role="status" className={styles.finding}>{guess.startsWith("Q")?"Yes. Go two squares straight across to the mirror and two more to Q.":"R is too low. Travel straight across the mirror, at a right angle to it."}</p>}
        </div>
      </div>;
      case "move": return <>
        <p>Keep P still at (1, 4). Move the mirror one square right. Will the image move one square or two?</p>
        <div className={styles.columns}>
          <figure className={styles.figure}>
            <MirrorGrid source={[dot]} marks={[image]} mirror={mirror} measured/>
            <figcaption aria-live="polite">{mirror===1?"P lies on the mirror. Its image stays at P.":"P′ is at ("+image.join(", ")+"). Count along the dotted line."}</figcaption>
          </figure>
          <div className={styles.stack+" "+styles.measurements}>
            <label>Mirror at x = {mirror} · 1 to 4
              <input type="range" min="1" max="4" value={mirror} onChange={e=>move(+e.target.value)}/>
            </label>
            <div className={styles.actions}>
              <Button disabled={mirror===1} onClick={()=>move(mirror-1)}>Left</Button>
              <Button disabled={mirror===4} onClick={()=>move(mirror+1)}>Right</Button>
              <Button disabled={rows.includes(mirror)} onClick={()=>record([...rows.slice(-1),mirror])}>Record</Button>
              <Button variant="text" onClick={()=>{move(3);record([]);}}>Reset model</Button>
            </div>
            <table className={styles.table}>
              <caption>Distance to the mirror in squares</caption>
              <thead><tr><th>Mirror</th><th>From P</th><th>From P′</th><th>Image</th></tr></thead>
              <tbody>{(rows.includes(mirror)?rows:[...rows,mirror]).map(m=>{
                const [x,y] = reflect(dot,m);
                return <tr key={m}><th scope="row">{m===mirror?"Now ":""}x = {m}</th><td>{m-dot[0]}</td><td>{x-m}</td><td>({x}, {y})</td></tr>;
              })}</tbody>
            </table>
          </div>
        </div>
        <p>Record two positions. Why does the image move twice as far as the mirror?</p>
        <details><summary>Explain the change</summary>
          <p>Move the mirror one square right. The gap from P grows by one square. The gap on the other side must grow by one square too.</p>
        </details>
      </>;
      case "turn": return <div className={styles.columns}>
        <figure className={styles.figure}><Tile square={square} turn={turn}/>
          <figcaption aria-live="polite">{90*turn}° · {turn===0?"Start":square||turn%2===0?"The edges match":"Keep turning"}</figcaption>
        </figure>
        <div>
          <p>Turn the shape about its centre. The dot helps you follow one corner. Compare only the outlines.</p>
          <div className={styles.actions}>
            {["Rectangle","Square"].map((name,j)=><Button key={name} aria-pressed={square===!!j} onClick={()=>{setSquare(!!j);rotate(0);}}>{name}</Button>)}
            <Button disabled={turn===4} onClick={()=>rotate(turn+1)}>Turn 90°</Button>
            <Button variant="text" onClick={()=>rotate(0)}>Start again</Button>
          </div>
          <p>Count matches in one full turn. Count 360° once and leave out the start. This count is the <strong>order of rotational symmetry</strong>.</p>
          {check("order","What is the order for a square?","Number of matches")}
        </div>
      </div>;
      case "axes": return <>
        <p>Reflect (2, −1) in the vertical y-axis. Read the horizontal coordinate first.</p>
        {working("axes",[
          ["Travel two squares left to the mirror.","(2,-1)\\to(0,-1)"],
          ["Move two more squares left. You stay on the same row.","(0,-1)\\to(-2,-1)"],
        ])}
        <p>Now reflect (−2, 3) in the horizontal x-axis.</p>
        {check("axis","What is the new y-coordinate?","Signed number")}
      </>;
      case "make": return <>
        <p>Reflect A (−3, 1), B (1, 1) and C (−2, 3) in the x-axis. Choose each corner in turn. A′ means the image of A.</p>
        {make}
        <p>Compare the lengths of AB and A′B′. Would the two triangles fit on top of each other? Shapes with exactly the same size and shape are <strong>congruent</strong>.</p>
      </>;
      case "diagonal": return <>
        <p>The mirror now slopes along <M tex="y=x"/>. Reflect P (1, 4). Imagine folding the grid on the dashed line. Which grid crossing touches P?</p>
        {extra}
      </>;
      case "finish": return <>
        <p>A vertical mirror sends (1, 2) to (7, 2). Draw the two points and mark the halfway point.</p>
        {check("mirror","Where is the mirror? Enter the value of x.","x-coordinate")}
        <details><summary>What if I reflect twice in the same mirror?</summary>
          <p>The first reflection takes you across the line. The second takes you the same distance back. You land where you started.</p>
        </details>
      </>;
    }
  }
  return <LessonFormats {...symmetryPilot} path={path} renderStep={renderStep}/>;
}
