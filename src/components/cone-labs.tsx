"use client";

import { useState } from "react";
import { coneRules, measureCone } from "@/lib/cone-lesson";
import { ConeNet, ConePour } from "./cone-figures";
import { Button, Input, Select } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import styles from "./lesson-formats.module.css";

export function useConeLab() {
  const [height, setHeight] = useState(8);
  const [turns, setTurns] = useState(30);
  const [front, setFront] = useState(false);
  const [pours, setPours] = useState(0);
  const [prediction, predict] = useState("");
  const [records, record] = useState<number[]>([]);
  const [opening, open] = useState(0);
  const [base, include] = useState(false);
  const [radius, choose] = useState("");
  function changeHeight(h: number) { setHeight(h); setPours(0); predict(""); }
  return { height, changeHeight, turns, setTurns, front, setFront, pours, setPours, prediction, predict, records, record,
    opening, open, base, include, radius, choose };
}
type Lab = ReturnType<typeof useConeLab>;

function volumes(height: number) {
  const model = measureCone(6, height);
  return { cone: Math.round(model.volume/Math.PI), cylinder: Math.round(model.cylinder/Math.PI) };
}

export function VolumeLab({ lab }: { lab: Lab }) {
  const { height, turns, pours, records, prediction } = lab;
  const { cone, cylinder } = volumes(height);
  const complete = pours === 3;
  return <>
    <p>Both solids have radius 6 cm and the same perpendicular height. Predict how many full cones will fill the empty cylinder. Pour one measure at a time.</p>
    <div className={styles.columns}>
      <figure className={styles.figure}>
        <ConePour height={height} turns={turns} pours={pours} front={lab.front} />
        <figcaption aria-live="polite">{pours === 0 ? "Empty cylinder" : pours === 3 ? "Three measures · cylinder full" : pours === 1 ? "One measure · one third full" : "Two measures · two thirds full"}</figcaption>
        <div role="group" aria-label="Projection" className={styles.actions}>
          <Button aria-pressed={!lab.front} onClick={()=>lab.setFront(false)}>Angled view</Button>
          <Button aria-pressed={lab.front} onClick={()=>lab.setFront(true)}>Front view</Button>
        </div>
        <label>Turn the axial section · {turns}°
          <Input type="range" min={-75} max={75} step={5} value={turns} onChange={e=>lab.setTurns(+e.target.value)} />
        </label>
      </figure>
      <div className={styles.stack}>
        <label>Perpendicular height · {height} cm
          <Input type="range" min={4} max={16} value={height} onChange={e=>lab.changeHeight(+e.target.value)} />
        </label>
        <label>My prediction
          <Select value={prediction} disabled={pours>0} onChange={e=>lab.predict(e.target.value)}>
            <option value="">Choose a number of cones</option>
            {[1,2,3,4].map(n=><option value={n} key={n}>{n} {n===1?"cone":"cones"}</option>)}
          </Select>
        </label>
        <div className={styles.actions}>
          <Button variant="primary" disabled={!prediction || complete} onClick={()=>lab.setPours(p=>Math.min(3,p+1))}>Pour one cone</Button>
          <Button variant="text" onClick={()=>{lab.changeHeight(8);lab.setTurns(30);lab.setFront(false);lab.record([]);}}>Reset model</Button>
        </div>
        {complete && <div className={styles.finding} role="status">
          <p>{prediction==="3" ? "Your prediction agrees." : "Compare your prediction with the three pours."} The cone holds <M tex={cone+"\\pi\\,\\text{cm}^3"}/> and the cylinder holds <M tex={cylinder+"\\pi\\,\\text{cm}^3"}/>.</p>
          <Button disabled={records.includes(height)} onClick={()=>lab.record([...records,height])}>{records.includes(height) ? "Recorded" : "Record result"}</Button>
        </div>}
        <Button onClick={()=>lab.changeHeight(height===16?8:16)}>Try {height===16?8:16} cm</Button>
      </div>
    </div>
    {records.length > 0 && <table className={styles.table}>
      <caption>Results with radius 6 cm</caption>
      <thead><tr><th scope="col">Height (cm)</th><th scope="col">Cone (cm³)</th><th scope="col">Cylinder (cm³)</th></tr></thead>
      <tbody>{records.map(h=><tr key={h}><th scope="row">{h}</th><td><M tex={volumes(h).cone+"\\pi"}/></td><td><M tex={volumes(h).cylinder+"\\pi"}/></td></tr>)}</tbody>
    </table>}
    <p>Record the results for 8 cm and 16 cm. What doubles? What stays the same?</p>
    {records.length >= 2 && <p className={styles.finding}>At fixed radius, doubling the height doubles both volumes. The ratio stays <M tex={"\\frac13"}/>. The three equal layers are in the cylinder. Equal heights in the cone would give unequal volumes. This illustrates the rule <M tex={coneRules.volume}/>.</p>}
  </>;
}

export function NetLab({ lab }: { lab: Lab }) {
  const { opening, base, radius } = lab;
  function unfold(n: number) { lab.open(n); if (n < 100) lab.include(false); }
  return <>
    <p>Cut the cone along one sloping edge. The base radius is 6 cm and the perpendicular height is 8 cm. The cut has length 10 cm.</p>
    <div className={styles.columns}>
      <figure className={styles.figure}>
        <ConeNet opening={opening} base={base}/>
        <figcaption>The straight orange edges follow the cut. The green arc follows the rim. Dashed lines lie behind the sheet.</figcaption>
      </figure>
      <div className={styles.stack}>
        <label>Predict the sector radius
          <Select value={radius} onChange={e=>lab.choose(e.target.value)}>
            <option value="">Choose a length</option>
            <option value="6">6 cm · base radius</option>
            <option value="8">8 cm · perpendicular height</option>
            <option value="10">10 cm · slant height</option>
          </Select>
        </label>
        <label>Unroll the cone · {opening}%
          <Input type="range" min={0} max={100} value={opening} onChange={e=>unfold(+e.target.value)} />
        </label>
        <div className={styles.actions}>
          <Button variant="primary" onClick={()=>unfold(opening===100?0:100)}>{opening===100?"Roll up":"Show net"}</Button>
          <Button variant="text" onClick={()=>{unfold(0);lab.choose("");}}>Reset model</Button>
        </div>
        {opening===100 && <>
          <p role="status">{radius==="10" ? "Correct. " : ""}The edge from the apex to the rim becomes a sector radius. Every such edge has length <M tex={"\\ell=10"}/> cm.</p>
          <label className={styles.toggle}><Input type="checkbox" checked={base} onChange={e=>lab.include(e.target.checked)} />Include the circular base</label>
        </>}
      </div>
    </div>
    {opening===100 && <div className={styles.finding}>
      <p>The arc is the circumference of the base, <M tex={"2\\pi r"}/>. The sector takes up <M tex={"\\frac{2\\pi r}{2\\pi\\ell}=\\frac r\\ell"}/> of a circle. Here <M tex={"\\frac{6}{10}\\times360^\\circ=216^\\circ"}/>.</p>
      <p>Multiply the same fraction by the area of that circle.</p>
      <M tex={"A_{\\rm curved}=\\frac r\\ell\\cdot\\pi\\ell^2=\\pi r\\ell"}/>
      <p>{base ? <>With the base, <M tex={"60\\pi+36\\pi=96\\pi\\,\\text{cm}^2"}/>.</> : <>For just the curved sheet, <M tex={"6\\times10\\pi=60\\pi\\,\\text{cm}^2"}/>.</>}</p>
    </div>}
  </>;
}
