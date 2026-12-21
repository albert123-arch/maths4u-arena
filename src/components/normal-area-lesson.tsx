"use client";

import { useMemo, useState } from "react";
import { normalPilot } from "@/lib/lesson-pilots";
import { delayModel, delaySample } from "@/lib/lesson-pilot-models";
import { Button, Input, Select } from "./controls";
import { LessonFormats, useLessonCheck } from "./lesson-formats";
import { LessonFormula as M } from "./lesson-formula";
import { TailDiagram } from "./lesson-pilot-figures";
import { useWorkedSteps } from "./lesson-worked-steps";
import styles from "./lesson-formats.module.css";

const initialSeed = 17;
const trialSizes = [100,1000] as const;
const fixed = (value: number) => value.toFixed(4);

export default function NormalAreaLesson({ path }: { path: string }) {
  const [side, shade] = useState<"left" | "right" | "">("");
  const [prediction, predict] = useState("");
  const [mean, setMean] = useState(60);
  const [records, record] = useState<number[]>([]);
  const [seed, setSeed] = useState(initialSeed);
  const [trials, run] = useState(0);
  const [hint, showHint] = useState(false);
  const [inverse, showInverse] = useState(false);
  const check = useLessonCheck<"sd"|"z"|"mass"|"interval"|"cutoff">(normalPilot.id,normalPilot.prefix);
  const working = useWorkedSteps();
  const { probability, z } = delayModel(mean);
  const hits = useMemo(()=>delaySample(mean,trials,seed),[mean,trials,seed]);
  function reset() {
    setMean(60); record([]); shade(""); predict(""); run(0); setSeed(initialSeed);
  }

  function renderStep(index: number) {
    switch (normalPilot.steps[index][0]) {
      case "notation": return <>
        <p>In <M tex="X\sim\mathrm{N}(\mu,\sigma^2)"/>, the mean <M tex="\mu"/> locates the centre. The standard deviation <M tex="\sigma"/> measures spread in the original units. The second parameter is the variance, <M tex="\sigma^2"/>.</p>
        <p>If <M tex="W\sim\mathrm{N}(44,25)"/>, what is the standard deviation of <M tex="W"/>?</p>
        {check("sd","Standard deviation","Enter a number")}
        <p>A probability is an area under the curve. The whole area is 1. Symmetry puts half on each side of the mean.</p>
      </>;
      case "boundary": return <>
        <p>Model a journey time <M tex="X"/> in minutes by <M tex="X\sim\mathrm{N}(60,6^2)"/>. A delivery is late when it takes more than 66 minutes. Shade the event and estimate its size before calculating.</p>
        <div className={styles.columns}>
          <figure className={styles.figure}><TailDiagram mean={60} side={side}/>
            <figcaption>The solid line marks 66 minutes. The dashed line marks the mean.</figcaption>
          </figure>
          <div className={styles.stack}>
            <div className={styles.actions}>{(["left","right"] as const).map(s=>
              <Button key={s} aria-pressed={s===side} onClick={()=>shade(s)}>{s==="left"?"Left of 66":"Right of 66"}</Button>)}</div>
            <label>My estimate for the late deliveries
              <Select value={prediction} onChange={e=>predict(e.target.value)}>
                <option value="">Compare with one half</option>
                <option value="less">Less than half</option><option value="equal">Half</option><option value="more">More than half</option>
              </Select>
            </label>
            {side && <div className={styles.finding} role="status">
              {side==="left" ? "That covers earlier journeys. Where do the longer times lie?" :
                !prediction ? "You have shaded the right tail. Compare it with half the curve." :
                (prediction==="less" ? "Correct. " : "Compare 66 with the centre. ")+"The cutoff is above the mean, so the right tail is less than half."}
            </div>}
          </div>
        </div>
        <p>A continuous model gives <M tex="P(X=66)=0"/>. Including the boundary makes no difference to this probability.</p>
      </>;
      case "shift": return <>
        <p>Roadworks change the mean journey time. Keep the standard deviation at 6 minutes and the deadline at 66. Predict what happens to the right tail as the mean increases.</p>
        <div className={styles.columns}>
          <figure className={styles.figure}>
            <TailDiagram mean={mean} side="right"/>
            <figcaption>Same spread and deadline. Only the mean moves.</figcaption>
          </figure>
          <div className={styles.stack}>
            <label>Mean journey time · {mean} min
              <Input type="range" min={60} max={72} step={1} value={mean} onChange={e=>setMean(+e.target.value)}/>
            </label>
            <div className={styles.actions}>{[60,66,72].map(n=><Button key={n} aria-pressed={n===mean} onClick={()=>setMean(n)}>{n} min</Button>)}</div>
            <div role="status">
              <p>Cutoff in standard deviations</p>
              <M tex={"z=\\frac{66-"+mean+"}{6}"+(Number.isInteger(z)?"=":"\\approx")+Number(z.toFixed(3))}/>
              <p>Model probability <strong>{fixed(probability)}</strong></p>
            </div>
            <div className={styles.actions}>
              <Button disabled={records.includes(mean)} onClick={()=>record([...records,mean])}>Record result</Button>
              <Button variant="text" onClick={reset}>Reset model</Button>
            </div>
          </div>
        </div>
        <p>Record the mean at 60, 66 and 72 minutes. When is exactly half the area shaded?</p>
        {records.length>0 && <table className={styles.table}>
          <caption>Same 66-minute cutoff</caption>
          <thead><tr><th scope="col">Mean (min)</th><th scope="col">z-score</th><th scope="col">Right tail</th></tr></thead>
          <tbody>{records.map(m=><tr key={m}><th scope="row">{m}</th><td>{Number(delayModel(m).z.toFixed(3))}</td><td>{fixed(delayModel(m).probability)}</td></tr>)}</tbody>
        </table>}
        {records.includes(66) && records.length>1 && <p className={styles.finding}>The cutoff stays fixed. More of the curve moves past it when the mean increases. At a mean of 66 minutes the cutoff is at the centre, so the probability is 0.5.</p>}
      </>;
      case "sample": return <>
        <p>Simulate journeys with mean {mean} minutes and standard deviation 6 minutes. Count those longer than 66 minutes. Try 100 journeys, then extend the same sample to 1,000.</p>
        <div className={styles.actions}>
          {trialSizes.map(n=><Button key={n} aria-pressed={n===trials} onClick={()=>run(n)}>Run {n}</Button>)}
          <Button disabled={!trials} onClick={()=>setSeed(seed+1)}>New sample</Button>
          <Button variant="text" onClick={()=>{run(0);setSeed(initialSeed);}}>Reset sample</Button>
        </div>
        <div className={styles.finding} role="status">
          <p>Model probability <strong>{fixed(probability)}</strong> · Sample seed {seed}</p>
          {trials>0 && <p>Observed proportion <strong>{hits} / {trials} = {fixed(hits/trials)}</strong></p>}
        </div>
        <p>The seed identifies a repeatable set of random draws. With the same seed, changing the mean shifts the same journeys. A new seed gives a new sample.</p>
        {trials>0 && <p>Compare several samples. A larger sample usually varies less, although one particular estimate can move further from the model probability.</p>}
      </>;
      case "standardise": return <>
        <p>Return to the original mean of 60 minutes. Find <M tex="P(X>66)"/>. A standard normal variable <M tex="Z"/> has mean 0 and standard deviation 1. The table gives the area on the left, <M tex="\Phi(z)=P(Z\le z)"/>.</p>
        {working("right",[
          ["Subtract the mean, then divide by the standard deviation.", "Z=\\frac{X-\\mu}{\\sigma}"],
          ["The deadline is one standard deviation above the mean.", "z=\\frac{66-60}{6}=1"],
          ["The table gives the probability of arriving on time.", "\\Phi(1)\\approx0.8413"],
          ["Subtract this area from the whole area to find the late deliveries.", "P(X>66)\\approx1-0.8413=0.1587"],
        ])}
        <p><strong>Check the side.</strong> About 16 in 100 deliveries are late. An answer near 84 in 100 would contradict the sketch.</p>
      </>;
      case "apply": return <>
        <p>Packet mass <M tex="M"/> in grams follows <M tex="\mathrm{N}(72,64)"/>. Find the standardised value of 84 g, then the probability that a packet weighs more than 84 g. Give the probability to four decimal places.</p>
        {check("z","Standardised value","Exact z-score")}
        <Button aria-expanded={hint} onClick={()=>showHint(!hint)}>{hint?"Hide hint":"Show hint"}</Button>
        {hint && <p className={styles.finding}>Use <M tex="\sigma=\sqrt{64}=8"/> g. A table gives <M tex="\Phi(1.5)=0.9332"/> to four decimal places. Which side do you need?</p>}
        {check("mass","Probability of exceeding 84 g","4 decimal places")}
      </>;
      case "between": return <>
        <p>For <M tex="Y\sim\mathrm{N}(25,4^2)"/>, find <M tex="P(23<Y<29)"/> to four decimal places. Mark both limits on a sketch before calculating. Use these rounded table entries.</p>
        <table className={styles.table}>
          <caption>Standard normal left-tail areas</caption>
          <thead><tr><th scope="col">z</th>{[-1,-0.5,0.5,1].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead>
          <tbody><tr><th scope="row"><M tex="\Phi(z)"/></th>{["0.1587","0.3085","0.6915","0.8413"].map(x=><td key={x}>{x}</td>)}</tr></tbody>
        </table>
        {check("interval","Probability between the limits","4 decimal places")}
        <p>Explain why the area to the left of 23 must be removed. Would including both endpoints change your answer?</p>
      </>;
      case "cutoff": return <>
        <p>A different journey time <M tex="T"/> has mean 40 minutes and standard deviation 3 minutes. Assume a normal model. Choose a cutoff <M tex="c"/> so that only 10% of journeys take longer. Give your answer to one decimal place.</p>
        <p>Use <M tex="\Phi(1.2816)\approx0.90"/> and <M tex="\Phi(-1.2816)\approx0.10"/>. Sketch the required tail and decide which sign fits.</p>
        <Button aria-expanded={inverse} onClick={()=>showInverse(!inverse)}>{inverse?"Hide method":"Show inverse method"}</Button>
        {inverse && <p className={styles.finding}>Convert the right tail to a left area. Undo standardisation by multiplying by the standard deviation and adding the mean, <M tex="c=\mu+\sigma z"/>.</p>}
        {check("cutoff","Cutoff in minutes","1 decimal place")}
        <p><strong>Final check.</strong> Explain why your cutoff must exceed the mean if only 10% of journeys are longer.</p>
      </>;
    }
  }
  return <LessonFormats {...normalPilot} path={path} renderStep={renderStep}/>;
}
