"use client";

import { useState } from "react";
import { coneLessonId, coneRules, coneSteps, type ConeField } from "@/lib/cone-lesson";
import { Button } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { NetLab, useConeLab, VolumeLab } from "./cone-labs";
import { useTransfer } from "./measurement-transfer";
import { useMeasurementLab } from "./measurement-lab";
import { ConeSection } from "./cone-figures";
import { LessonFormula as M } from "./lesson-formula";
import styles from "./lesson-formats.module.css";

const example = [
  ["The perpendicular height is already known. Take one third of the matching cylinder.", "V=\\frac13\\pi(3^2)(4)=12\\pi\\,\\text{cm}^3"],
  ["For the curved sheet, find the slant height using the right triangle.", "\\ell=\\sqrt{3^2+4^2}=5\\,\\text{cm}"],
  ["Use the slant height as the radius of the sector.", "A_{\\rm curved}=\\pi(3)(5)=15\\pi\\,\\text{cm}^2"],
  ["For a closed cone, add one circular base.", "A_{\\rm total}=15\\pi+9\\pi=24\\pi\\,\\text{cm}^2"],
];

export default function ConeLesson({ path }: { path: string }) {
  const [line, selectLine] = useState("");
  const [choice, choose] = useState("");
  const [worked, reveal] = useState(1);
  const [help, hint] = useState(false);
  const [reason, explain] = useState("");
  const check = useLessonCheck<ConeField>(coneLessonId,"cone");
  const lab = useConeLab();
  const pyramid = useMeasurementLab("pyramid");
  const transfer = useTransfer("cones");
  const pyramidCheck = useLessonCheck<"height"|"skin">(coneLessonId,"measure");
  const [compare,showPyramid] = useState(false);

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
          <Button aria-expanded={compare} onClick={()=>showPyramid(!compare)}>Compare a pyramid</Button>
        </div>
        {compare&&<>
          <p>For a right square pyramid, use a third of the matching cuboid volume. A face height runs down to the midpoint of a base edge. Predict what doubles when all lengths double.</p>
          {pyramid}
          <p>With a 6 cm square base, the vertical height is 4 cm and each triangular face has height 5 cm. The two calculations use different heights.</p>
          <p><M tex="V=6^2(4)/3=48"/> cm³</p>
          <p><M tex="S=6^2+4(6)(5)/2=96"/> cm²</p>
          <p>Doubling every length multiplies area by four and volume by eight.</p>
        </>}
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
        <p>Choose the measurement yourself. For the two cones, give answers in terms of π or to the nearest whole unit.</p>
        <p><strong>1.</strong> A conical mould has an internal radius of 6 cm and a perpendicular depth of 8 cm. How much liquid fills it to the rim?</p>
        {check("capacity","Capacity (cm³)","Exact or nearest cm³")}
        <p><strong>2.</strong> A separate cone has radius 9 cm and slant height 15 cm. Find the area of its curved surface to be coated. Leave the base bare.</p>
        {check("coating","Area to coat (cm²)","Exact or nearest cm²")}
        <p><strong>3.</strong> A right square pyramid has base side 10 cm and volume 400 cm³. The height of each triangular face is 13 cm. Find the perpendicular height and the complete surface area.</p>
        {pyramidCheck("height","Pyramid height in cm","Value without units")}
        {pyramidCheck("skin","Pyramid surface area in cm²","Value without units")}
        {transfer}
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

  return <LessonFormats path={path} prefix="cone" subject="Core &amp; Extended" title="Cones · Which height matters?"
    outcome="Choose the right length to calculate capacity or surface area. Explain why the other length gives a different answer."
    reference="Cones and pyramids" steps={coneSteps} renderStep={content} />;
}
