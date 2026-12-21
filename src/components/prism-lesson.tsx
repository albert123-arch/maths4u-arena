"use client";

import { useState } from "react";
import { prismPilot } from "@/lib/lesson-pilots";
import { prismMeasures, type View } from "@/lib/shape-labs";
import { Button } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { useWorkedSteps } from "./lesson-worked-steps";
import { PrismFigure } from "./shape-figures";
import styles from "./lesson-formats.module.css";

function usePrism(length: number) {
  const [view, choose] = useState<View>("Angled");
  const [angle, rotate] = useState(34);
  const [joined, join] = useState(false);
  function resetView() { choose("Angled"); rotate(34); }
  function reset() { resetView(); join(false); }
  const measure = prismMeasures(6,4,length);
  const model = <figure className={styles.figure}>
    <PrismFigure {...{length,angle,view,joined}}/>
    <div className={styles.actions}>
      {(["Angled","End","Side"] as const).map(v=><Button key={v} aria-pressed={v===view} onClick={()=>choose(v)}>{v}</Button>)}
      <Button variant="text" onClick={resetView}>Reset view</Button>
    </div>
    {view==="Angled" && <label>Rotate view · {angle}°
      <input type="range" min="-70" max="70" step="2" value={angle} onChange={e=>rotate(+e.target.value)}/>
    </label>}
  </figure>;
  const controls = <>
    <div className={styles.actions}>
      <Button variant="primary" onClick={()=>join(!joined)}>{joined?"Remove second prism":"Join second prism"}</Button>
    </div>
    <div className={styles.finding} aria-live="polite">
      One prism · {measure.volume} cm³
      {joined && <div>Whole box · {measure.box} cm³</div>}
    </div>
  </>;
  return {model, controls, reset};
}

export default function PrismLesson({path}:{path:string}) {
  const [length, resize] = useState(5);
  const [rows, record] = useState<number[]>([]);
  const box = usePrism(5);
  const lab = usePrism(length);
  const check = useLessonCheck<"end"|"area"|"volume"|"length"|"compare"|"fix">(prismPilot.id,prismPilot.prefix);
  const working = useWorkedSteps();
  function renderStep(i:number) {
    switch (prismPilot.steps[i][0]) {
      case "end": return <div className={styles.columns}>
        <figure className={styles.figure}><PrismFigure length={5} view="End"/></figure>
        <div>
          <p>Look straight at the end of a doorstop. The small square marks a right angle. The base is 6 cm. The height is 4 cm.</p>
          <p>Imagine a rectangle around the triangle. What fraction does the triangle cover?</p>
          {check("end","Area of one triangular end in cm²","Area")}
        </div>
      </div>;
      case "box": return <div className={styles.columns}>
        {box.model}
        <div>
          <p>Our doorstop is 5 cm long. Its two triangular ends match. Every slice parallel to an end has the same shape and size. This is a <strong>prism</strong>.</p>
          <p>Imagine adding a second doorstop upside down. Will it fill the gap? Join the pieces and look at the end, then the side.</p>
          {box.controls}
          <p>The box measures 6 cm by 4 cm by 5 cm. Explain why each doorstop takes exactly half the space.</p>
        </div>
      </div>;
      case "change": return <>
        <p>Keep the end fixed. What happens to the volume when the length doubles from 5 cm to 10 cm?</p>
        <div className={styles.columns}>
          {lab.model}
          <div className={styles.stack+" "+styles.measurements}>
            <label>Length between ends · {length} cm (2–10 cm)
              <input type="range" min="2" max="10" value={length} onChange={e=>resize(+e.target.value)}/>
            </label>
            <div className={styles.actions}>
              <Button onClick={()=>resize(5)}>5 cm</Button>
              <Button onClick={()=>resize(10)}>10 cm</Button>
              <Button disabled={rows.includes(length)} onClick={()=>record([...rows.slice(-1),length])}>Record</Button>
              <Button variant="text" onClick={()=>{resize(5); record([]); lab.reset();}}>Reset model</Button>
            </div>
            <strong aria-live="polite">One prism · {prismMeasures(6,4,length).volume} cm³</strong>
            <table className={styles.table}>
              <caption>Compare one prism at two lengths</caption>
              <thead><tr><th>Length (cm)</th><th>End (cm²)</th><th>Volume (cm³)</th></tr></thead>
              <tbody>{(rows.includes(length)?rows:[...rows,length]).map(n=>{
                const {area, volume} = prismMeasures(6,4,n);
                return <tr key={n}><th scope="row">{n===length?"Now ":""}{n}</th><td>{area}</td><td>{volume}</td></tr>;
              })}</tbody>
            </table>
          </div>
        </div>
        <p>Record both lengths. How much extra space does each new 1 cm layer give you?</p>
      </>;
      case "rule": return <>
        <p>Cut straight across the prism, parallel to the end. The flat face you see is a <strong>cross-section</strong>. Call its area <M tex="A"/>. Measure the distance <M tex="L"/> between the ends at right angles to them.</p>
        {working("rule",[
          ["Find the area of one end. Use the height at right angles to the base.","A=\\tfrac12\\times6\\times4=12\\text{ cm}^2"],
          ["Every layer 1 cm thick takes the same space.","12\\text{ cm}^2\\times1\\text{ cm}=12\\text{ cm}^3"],
          ["Five layers fill the doorstop.","V=12\\times5=60\\text{ cm}^3"],
          ["For any length, multiply the end area by the length.","V=AL=\\tfrac12 bhL"],
        ])}
        <p className={styles.finding}>The area already includes the half. Doubling the length doubles the number of layers, so the volume doubles too.</p>
      </>;
      case "slope": return <div className={styles.columns}>
        <figure className={styles.figure}><PrismFigure base={8} height={6} length={9} view="End"/>
          <figcaption>Sloping edge 10 cm · prism length 9 cm</figcaption>
        </figure>
        <div>
          <p>A wedge has an 8 cm base. Choose the height that makes a right angle with the base. Do you need the 10 cm edge?</p>
          {check("area","Area of one end in cm²","Area")}
          {check("volume","Volume of the 9 cm long wedge in cm³","Volume")}
        </div>
      </div>;
      case "reverse": return <>
        <p>A triangular prism has volume 126 cm³. One end has area 18 cm². Imagine stacking layers 1 cm thick.</p>
        {check("length","How long is the prism in cm?","Length")}
        <details><summary>Work backwards</summary>
          <p>Divide the space inside by the area of one end. Check that the units give a length.</p>
          <M tex="L=\frac{V}{A}=\frac{126\text{ cm}^3}{18\text{ cm}^2}=7\text{ cm}"/>
        </details>
      </>;
      case "compare": return <>
        <p>Two triangular boxes hold the same volume of sand. The first has end area 24 cm² and length 5 cm. The second has end area 12 cm².</p>
        <p>Predict which box is longer. Then calculate.</p>
        {check("compare","Length of the second box in cm","Length")}
      </>;
      case "finish": return <>
        <p>A triangular prism has an end area of 15 cm² and length 6 cm. Ali writes</p>
        <M tex="V=\tfrac12\times15\times6=45\text{ cm}^3."/>
        <p>Which part of Ali’s calculation counts the same step twice? Explain what 15 represents.</p>
        {check("fix","Correct volume in cm³","Volume")}
      </>;
    }
  }
  return <LessonFormats {...prismPilot} path={path} renderStep={renderStep}/>;
}
