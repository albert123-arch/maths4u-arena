"use client";

import { useState } from "react";
import { rootsPilot } from "@/lib/lesson-pilots";
import { parabola } from "@/lib/lesson-pilot-models";
import { Button, Input } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { RootsDiagram } from "./lesson-pilot-figures";
import { useWorkedSteps } from "./lesson-worked-steps";
import { useZeroRootVideo } from "./zero-root-video";
import styles from "./lesson-formats.module.css";

export default function QuadraticRootsLesson({ path }: { path: string }) {
  const [choice, choose] = useState("");
  const [k, shift] = useState(-4);
  const [square, setSquare] = useState(true);
  const [answer, predict] = useState<number>();
  const [records, record] = useState<number[]>([]);
  const [hint, showHint] = useState(false);
  const video = useZeroRootVideo();
  const working = useWorkedSteps();
  const check = useLessonCheck<"zero"|"monic"|"split"|"factors"|"exact"|"touch"|"width">(rootsPilot.id,rootsPilot.prefix);
  const model = parabola(k);
  function change(value: number) {
    shift(value);
    predict(undefined);
  }

  function renderStep(index: number) {
    switch (rootsPilot.steps[index][0]) {
      case "product": return <>
        <p>A root is a value of <M tex="x"/> that satisfies the equation. For <M tex="(x-2)(x+5)=0"/>, which condition is enough?</p>
        <div className={styles.actions}>{["Both factors must be zero","At least one factor must be zero"].map(item=>
          <Button key={item} aria-pressed={choice===item} onClick={()=>choose(item)}>{item}</Button>)}</div>
        {choice && <p role="status" className={styles.finding}>{choice.startsWith("At")?"Correct. ":"Try x = 2. "}One zero factor makes the whole product zero. The two possibilities are <M tex="x=2"/> or <M tex="x=-5"/>.</p>}
        <p><strong>Zero-product rule.</strong> First make one side zero. A product equal to 6, for example, cannot be solved by setting each factor equal to zero.</p>
      </>;
      case "zero": return <>
        <p>Solve <M tex="3x^2=12x"/>. A student divides both sides by <M tex="x"/> and obtains <M tex="x=4"/>. Test zero in the original equation before deciding whether the list is complete.</p>
        {video.content}
        {working("zero",[
          ["Subtract the same term from both sides.", "3x^2-12x=0"],
          ["Keep the common factor. Dividing by x assumes it is nonzero.", "3x(x-4)=0"],
          ["Set each factor equal to zero.", "x=0\\quad\\text{or}\\quad x=4"],
          ["Check the nonzero root. At zero both sides are also equal.", "3(4)^2=12(4)=48"],
        ])}
        <p><strong>Your turn.</strong> Solve <M tex="2x^2+18x=0"/>. Separate roots with a comma, in either order.</p>
        {check("zero","All real roots","Enter both roots")}
      </>;
      case "graph": return <>
        <p>Divide the previous worked equation by 3 and move everything to one side. Completing the square gives <M tex="x^2-4x=(x-2)^2-4"/>. Now replace −4 by a variable height <M tex="k"/>.</p>
        <p>A real root is the horizontal coordinate of a point where <M tex="y=0"/>. Move the curve, count the roots and switch forms without moving it.</p>
        <div className={styles.columns}>
          <figure className={styles.figure}>
            <RootsDiagram k={k} labels={answer!==undefined}/>
            <figcaption>The dashed line is the axis of symmetry. The vertex is the lowest point.</figcaption>
          </figure>
          <div className={styles.stack}>
            <div className={styles.actions}>
              <Button aria-pressed={square} onClick={()=>setSquare(true)}>Completed square</Button>
              <Button aria-pressed={!square} onClick={()=>setSquare(false)}>Expanded form</Button>
            </div>
            <div aria-live="polite"><M tex={"y="+(square?model.square:model.expanded)}/></div>
            <label>Vertex height · k = {k}
              <Input type="range" min={-4} max={4} step={1} value={k} onChange={e=>change(+e.target.value)}/>
            </label>
            <div className={styles.actions}>{[-4,0,3].map(v=><Button key={v} aria-pressed={k===v} onClick={()=>change(v)}>k = {v}</Button>)}</div>
            <strong>How many distinct real roots?</strong>
            <div className={styles.actions}>{[0,1,2].map(v=><Button key={v} aria-pressed={answer===v} onClick={()=>predict(v)}>{v}</Button>)}</div>
            {answer!==undefined && <div role="status" className={styles.finding}>
              {answer===model.roots.length?"Correct. ":"Check where the curve meets the horizontal axis. "}
              {k>0?"The minimum is positive. There are no real roots.":k===0?"The curve touches once. This is a repeated root.":"The curve crosses twice."}
              {model.exact && <p><M tex={model.exact}/></p>}
            </div>}
            <div className={styles.actions}>
              <Button disabled={answer!==model.roots.length || records.includes(k)} onClick={()=>record([...records,k])}>Record result</Button>
              <Button variant="text" onClick={()=>{change(-4);setSquare(true);record([]);}}>Reset model</Button>
            </div>
          </div>
        </div>
        <p>Compare <M tex="k=-4,0,3"/>. In <M tex="ax^2+bx+c=0"/>, the discriminant <M tex="D=b^2-4ac"/> tells you how many real roots there are. Here <M tex="a=1"/>, <M tex="b=-4"/> and <M tex="c=4+k"/>, so <M tex="D=16-4(4+k)=-4k"/>.</p>
        {records.length>0 && <table className={styles.table}>
          <caption>Intersections with the horizontal axis</caption>
          <thead><tr><th scope="col">k</th><th scope="col">D</th><th scope="col">Distinct real roots</th></tr></thead>
          <tbody>{records.map(n=><tr key={n}><th scope="row">{n}</th><td>{parabola(n).d}</td><td>{parabola(n).roots.length}</td></tr>)}</tbody>
        </table>}
        <p>Explain the three cases using <M tex="(x-2)^2=-k"/>. A real square cannot be negative.</p>
      </>;
      case "pair": return <>
        <p>Solve <M tex="x^2-3x-10=0"/>. When the coefficient of <M tex="x^2"/> is 1, expanding <M tex="(x+p)(x+q)"/> gives a middle coefficient of <M tex="p+q"/> and a constant of <M tex="pq"/>.</p>
        {working("pair",[
          ["Look for a negative product and a negative sum.", "(-5)(2)=-10,\\quad -5+2=-3"],
          ["Check the middle term by expanding.", "(x-5)(x+2)=0"],
          ["Each bracket gives one possible root.", "x=5\\quad\\text{or}\\quad x=-2"],
        ])}
        <p><strong>Your turn.</strong> Solve <M tex="x^2+x-12=0"/>.</p>
        {check("monic","Both real roots","Separate with a comma")}
      </>;
      case "split": return <>
        <p>Solve <M tex="2x^2-5x-3=0"/>. In a product of linear factors the two cross terms add to <M tex="bx"/>. Their coefficients multiply to <M tex="ac"/>. Use this to split the middle term.</p>
        {working("group",[
          ["Compute the product ac and the sum b.", "ac=-6,\\quad b=-5"],
          ["Choose −6 and 1. They have the required product and sum.", "2x^2-6x+x-3=0"],
          ["Take out the common factor in each pair.", "2x(x-3)+(x-3)=0"],
          ["The identical bracket is a factor.", "(2x+1)(x-3)=0"],
          ["Read both roots, including the fraction.", "x=-\\frac{1}{2}\\quad\\text{or}\\quad x=3"],
        ])}
        <p>Why would using the product −3 instead of −6 fail here?</p>
      </>;
      case "apply": return <>
        <p>Solve <M tex="6x^2+x-2=0"/>. First find the two integers that split the middle term. Then enter the roots separately.</p>
        {check("split","Two coefficients of x","Separate with a comma")}
        <Button aria-expanded={hint} onClick={()=>showHint(!hint)}>{hint?"Hide hint":"Show hint"}</Button>
        {hint && <p className={styles.finding}>Group <M tex="6x^2+4x-3x-2"/> into two pairs. What bracket do they share?</p>}
        {check("factors","Both exact roots","Use fractions and a comma")}
        <p><strong>Check.</strong> Substituting each root must give zero. The two numbers that split the middle term are rarely the roots.</p>
      </>;
      case "formula": return <>
        <p>For <M tex="ax^2+bx+c=0"/> with <M tex="a\ne0"/>, the quadratic formula is <M tex="x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}"/>. The sign of the expression under the square root explains the three graph cases.</p>
        <p>Find the exact roots of <M tex="x^2+6x+5=3"/>.</p>
        {working("formula",[
          ["Put zero on the right before reading the coefficients.", "x^2+6x+2=0"],
          ["The positive discriminant gives two real roots.", "D=6^2-4(1)(2)=28"],
          ["The denominator applies to the whole numerator.", "x=\\frac{-6\\pm\\sqrt{28}}{2}"],
          ["Take out the square factor of 4.", "x=-3\\pm\\sqrt{7}"],
        ])}
        <p><strong>Your turn.</strong> Solve <M tex="2x^2-4x-1=0"/> exactly. Type each root separately using <strong>sqrt(...)</strong>.</p>
        {check("exact","Both exact roots","Separate with a comma")}
      </>;
      case "transfer": return <>
        <p>For which value of <M tex="m"/> does <M tex="y=x^2-6x+m"/> touch the horizontal axis exactly once? Explain the result using the vertex or the discriminant.</p>
        {check("touch","Value of m","Enter a number")}
        <p>A square of side <M tex="w"/> cm has the same area as a rectangle of sides 6 cm and <M tex="w"/> cm. Both shapes have positive area. Find <M tex="w"/>.</p>
        {check("width","Side length in centimetres","Enter the valid length")}
        <p>Explain why you kept zero in the first equation but rejected it for the rectangle. Always check the original equation and any restrictions.</p>
      </>;
    }
  }
  return <LessonFormats {...rootsPilot} path={path} renderStep={renderStep} video={video.jump}/>;
}
