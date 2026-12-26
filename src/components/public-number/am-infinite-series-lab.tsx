import type {ActivityProps} from "@/lib/public-activities";
import {limitExperiment,clueAmount,exactNumber,sumExamples,infiniteClues,tailExamples,type AmInfiniteSeriesModel} from "@/lib/public-am-infinite-series-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof limitExperiment>;
const jade="var(--jade)",copper="var(--copper)";

function Interval({r}:{r:number}){
  return <g>
    <path d="M25 96H415" className={s.axis}/>
    <path d="M130 96H310" className={s.line}/>
    {[-1,0,1].map(v=><g key={v}>
      <circle data-bound={v} cx={220+90*v} cy="96" r={v===0?3:6} fill={v===0?jade:"var(--page)"} stroke={jade} strokeWidth="2"/>
      <text x={220+90*v} y="126" textAnchor="middle">{v}</text>
    </g>)}
    <path data-ratio={r} fill={copper} d={"M"+(220+90*r)+" 85l-8 -13h16Z"}/>
  </g>;
}

function Progress({d}:{d:Data}){
  const row=d.test?d.terms.map((_,i)=>(d.r**(i+1))||0):d.sums;
  const ref=d.test?0:d.limit??0;
  const hi=Math.max(0,...row,ref,d.test?1:0),lo=Math.min(0,...row,ref,d.test?-1:0);
  const y=(v:number)=>264-(v-lo)*(d.test?117:170)/(hi-lo);
  const x=(i:number)=>d.n===1?220:35+i*370/(d.n-1);
  const heading=d.ap?"AP · first "+d.a+" · difference "+d.r:"GP · first "+d.a+" · ratio "+d.r;
  const value=exactNumber(row.at(-1)!);
  return <g>
    <text x="220" y="27" textAnchor="middle">{heading}</text>
    <text x="220" y="58" textAnchor="middle">{d.test?"Powers of the ratio":d.tail?"From each total to its limit":"Running totals"}</text>
    {d.test&&<Interval r={d.r}/>}
    <path d={"M18 "+y(0)+"H422"} className={s.axis}/>
    {!d.test&&d.converges&&<path data-limit={ref} d={"M18 "+y(ref)+"H422"} className={s.guide} style={{stroke:copper}}/>}
    {row.map((v,i)=>{
      const z=y(v),b=y(ref),dir=Math.sign(b-z);
      return <g key={i}>
        {d.tail&&<path data-gap={ref-v} d={"M"+x(i)+" "+z+"V"+b+(Math.abs(z-b)>12?"m-5 "+(-7*dir)+"l5 "+7*dir+" 5 "+(-7*dir):"")}
          className={s.line} style={{strokeWidth:2}}/>}
        <circle data-dot={v} cx={x(i)} cy={z} r={i===d.n-1?6:4} fill={i===d.n-1?copper:jade}/>
        <text x={x(i)} y="293" textAnchor="middle">{i+1}</text>
      </g>;
    })}
    <text x="220" y="326" textAnchor="middle">{d.test?"Power "+d.n+" · "+value:"Sum after "+d.n+" · "+value}</text>
    <text x="220" y="360" textAnchor="middle">{d.mode===2?d.tail?"Signed remainder · "+exactNumber(d.remainder!):
      d.converges?"Limit of the sums · "+d.label:"No finite limiting sum":d.tail?"Does the total overshoot?":"Will the sums settle?"}</text>
  </g>;
}

function Sectors({d}:{d:Data}){
  const cx=140,cy=201,rad=113;
  const point=(p:number)=>[cx+rad*Math.sin(2*Math.PI*p),cy-rad*Math.cos(2*Math.PI*p)].join(" ");
  return <g>
    <text x="220" y="28" textAnchor="middle">First area {d.a} · ratio {d.r}</text>
    <text x="220" y="61" textAnchor="middle">One sector per term</text>
    <circle cx={cx} cy={cy} r={rad} fill={copper} fillOpacity=".07" stroke="currentColor"/>
    {d.terms.map((v,i)=>{
      const start=i===0?0:d.sums[i-1]/d.limit!,end=d.sums[i]/d.limit!;
      const arc="M"+cx+" "+cy+"L"+point(start)+"A"+rad+" "+rad+" 0 "+(end-start>.5?1:0)+" 1 "+point(end)+"Z";
      return <path key={i} data-sector={v} data-portion={end-start} d={arc} fill={i%2?copper:jade}
        fillOpacity={i===d.n-1?1:.62} stroke="var(--page)" strokeWidth=".6"/>;
    })}
    {["Sectors",String(d.n),"Filled",d.mode?exactNumber(d.value):"?","Unfilled",d.mode===2?exactNumber(d.remainder!):"?"].map((t,i)=>
      <text key={i} x="346" y={107+38*i} textAnchor="middle">{t}</text>)}
    <text x="220" y="355" textAnchor="middle">Whole area · {d.mode===2?d.label:"?"}</text>
  </g>;
}

function Clues({d}:{d:Data}){
  const amount=(r:number)=>clueAmount(d.clue,r);
  const left=amount(-1.5),right=amount(1.5),control=2*amount(0)-(left+right)/2;
  const hi=Math.max(left,right,amount(0),amount(.5),d.given,0);
  const lo=Math.min(left,right,amount(0),amount(.5),d.given,0);
  const x=(r:number)=>220+r*128,y=(v:number)=>257-162*(v-lo)/(hi-lo);
  return <g>
    <text x="220" y="28" textAnchor="middle">Limit {d.total} · {d.name.toLowerCase()} {d.given}</text>
    <text x="220" y="61" textAnchor="middle">Trial ratio {d.r} · expression {d.trial}</text>
    <rect x={x(-1)} y="83" width={x(1)-x(-1)} height="184" fill={jade} fillOpacity=".1"/>
    <path className={s.axis} d={"M22 "+y(0)+"H418"}/>
    <path className={s.guide} style={{stroke:copper}} d={"M22 "+y(d.given)+"H418"}/>
    <path data-curve={d.u} className={s.line} d={"M28 "+y(left)+"Q220 "+y(control)+" 412 "+y(right)}/>
    {[-1,1].map(v=><g key={v}>
      <path className={s.guide} d={"M"+x(v)+" 83V267"}/>
      <circle cx={x(v)} cy={y(amount(v))} r="5" fill="var(--page)" stroke={jade} strokeWidth="2"/>
      <text x={x(v)} y="291" textAnchor="middle">{v}</text>
    </g>)}
    <text x="220" y="291" textAnchor="middle">Ratio</text>
    <circle data-trial={d.trial} cx={x(d.r)} cy={y(d.trial)} r="8" fill="none" stroke={copper} strokeWidth="3"/>
    <text x="220" y="326" textAnchor="middle">{d.fits?"Both clues met":!d.converges?"Outside the open interval":"Try a different ratio"}</text>
    <text x="220" y="360" textAnchor="middle">{d.mode===2?"Valid ratios · "+(d.ratios.map(exactNumber).join(", ")||"none"):"Find all allowed intersections"}</text>
  </g>;
}

export default function AmInfiniteSeriesLab({model,values,change}:ActivityProps<AmInfiniteSeriesModel>){
  const d=limitExperiment(model,values);
  const col=d.disc?2:1,hi=d.disc?8:d.inverse?1.5:10,lo=d.inverse?-1.5:1;
  const step=d.inverse ? .25 : 1;
  const cases=d.plot?sumExamples.length:d.inverse?infiniteClues.length:tailExamples.length;
  const label=d.disc?d.n+" sectors with area ratio "+d.r:d.inverse?"Trial ratio "+d.r+" for limit "+d.total:
    d.test?"Position of ratio "+d.r+" and its powers":d.n+" partial sums starting from "+d.a;
  return <div className={s.lab}>
    <svg viewBox="0 0 440 383" role="img" aria-label={label+(d.mode===2?". "+d.report:"")}>
      {d.disc?<Sectors d={d}/>:d.inverse?<Clues d={d}/>:<Progress d={d}/>}
    </svg>
    <div>
      <button type="button" disabled={values[col]===lo} onClick={()=>change(col,values[col]-step)}>
        {d.inverse?"Lower trial":"One fewer"}</button>
      <button type="button" disabled={values[col]===hi} onClick={()=>change(col,values[col]+step)}>
        {d.inverse?"Raise trial":"One more"}</button>
      {d.test?<button type="button" disabled={!d.r} onClick={()=>change(0,-d.r)}>Reverse sign</button>:
        d.disc?<button type="button" onClick={()=>change(1,d.r===.75 ? .25 : d.r+.25)}>Next ratio</button>:
        <button type="button" onClick={()=>change(0,d.u%cases+1)}>{d.inverse?"Next clues":d.plot?"Next sequence":"Next series"}</button>}
    </div>
    <div>{["Explore","Explain","Check limit"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-limit-result={d.inverse?d.ratios.length:d.label}>{d.report}</p>}
  </div>;
}
