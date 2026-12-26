import type {ActivityProps} from "@/lib/public-activities";
import {sumExperiment,sumPatterns,sumClues,totalPlans,type AmArithmeticSumsModel} from "@/lib/public-am-arithmetic-sums-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof sumExperiment>;
const jade="var(--jade)",copper="var(--copper)";

function Rows({d}:{d:Data}){
  const dx=400/d.n;
  return <g>
    <text x="220" y="30" textAnchor="middle">First term {d.a} · difference {d.d}</text>
    <text x="220" y="64" textAnchor="middle">{d.mode?"A second copy in reverse":"Predict the reversed row"}</text>
    {d.terms.map((v,i)=>{
      const x=20+dx*(i+0.5),other=d.terms[d.n-i-1];
      return <g key={i} data-column={i+1}>
        <rect x={x-dx/2+3} y="84" width={dx-6} height="110" rx="7" fill={jade} fillOpacity=".1" stroke={jade}/>
        <text x={x} y="116" textAnchor="middle">{v}</text>
        <text x={x} y="144" textAnchor="middle">+</text>
        <text x={x} y="177" textAnchor="middle">{d.mode?other:"?"}</text>
        <path d={"M"+(x-dx/2+3)+" 204h"+(dx-6)} className={s.span}/>
        <text x={x} y="233" textAnchor="middle">{d.mode?v+other:"?"}</text>
      </g>;
    })}
    <text x="220" y="277" textAnchor="middle">{d.mode?d.n+" equal totals · two copies":"How many equal totals?"}</text>
    <text x="220" y="312" textAnchor="middle">One copy · {d.mode===2?d.full:"?"}</text>
  </g>;
}

function Plot({d}:{d:Data}){
  const bars=d.target?d.running:d.terms;
  const goals=bars.map((_,i)=>(d.plan?.goal??0)*(d.plan?.perDay?i+1:1));
  const max=Math.max(0,...bars,...goals),min=Math.min(0,...bars,...goals);
  const dx=394/bars.length,x=(i:number)=>23+(i-.5)*dx;
  const y=(v:number)=>max===min?168:244-(v-min)*152/(max-min);
  const top=d.plan?d.plan.title+" · positions 1 to "+d.plan.limit:
    d.clues?"Position "+d.k+" gives "+d.term+" · required sum "+d.total:
    d.choose&&!d.w?"First term "+d.a+" · last term "+d.last:"First term "+d.a+" · difference "+d.d;
  const subtitle=d.plan?"Start at "+d.a+" · change by "+d.d+" · "+(d.plan.perDay?"target 17 per day":"target "+d.goal):
    d.clues?"Trial start "+d.a+" · trial difference "+d.d:
    d.part?"Skip "+d.skip+" · keep "+d.w:d.n+(d.n===1?" term":" terms")+(d.mode?" · dashed line at the mean":" · predict the mean");
  const cut=23+dx*d.skip;
  return <g>
    <text x="220" y="28" textAnchor="middle">{top}</text>
    <text x="220" y="59" textAnchor="middle">{subtitle}</text>
    <path className={s.axis} d={"M18 "+y(0)+"H422"}/>
    {d.target&&<path className={s.guide} style={{stroke:copper}}
      d={"M"+x(1)+" "+y(goals[0])+"L"+x(bars.length)+" "+y(goals.at(-1)!)}/>}
    {bars.map((v,i)=>{
      const pos=i+1,hot=d.clues?pos===d.k:d.target?pos===d.n:pos<=d.skip;
      const col=hot?copper:jade,base=y(0),z=y(v);
      return <g key={pos}>
        {d.target?<circle data-running={v} cx={x(pos)} cy={z} r={hot?8:5} fill={col} stroke={col}/>:
          <rect data-bar={v} x={x(pos)-Math.min(24,dx*.34)} width={Math.min(48,dx*.68)}
            y={Math.min(z,base)-(!v?1:0)} height={v?Math.abs(z-base):2}
            stroke={col} strokeWidth={hot?2.5:1.5} fill={col} fillOpacity={d.part&&hot ? .06 : .38}/>}
        {(d.clues&&hot||d.target&&hot||!d.target&&!d.clues&&(pos===1+d.skip||pos===d.n))&&
          <text x={x(pos)} y="274" textAnchor="middle">{pos}</text>}
      </g>;
    })}
    {d.part&&d.skip>0&&<path data-split={d.skip} className={s.guide} d={"M"+cut+" 79V252"}/>}
    {d.choose&&d.mode>0&&<path data-average={(d.a+d.last)/2} className={s.guide} style={{stroke:copper}} d={"M18 "+y((d.a+d.last)/2)+"H422"}/>}
    <text x="220" y="309" textAnchor="middle">{d.clues?"Trial sum of "+d.n+" terms · "+d.full:
      d.target?d.valid?"Running total at position "+d.n:"Beyond the end of this plan":
      d.part?"Keep positions "+(d.skip+1)+" to "+d.n:d.w?"Use the common difference":"Use the two endpoints"}</text>
    <text x="220" y="343" textAnchor="middle">{d.clues?d.full===d.total?"Both clues met":"Trial sum differs from target":
      d.target&&!d.valid?"Choose an earlier position":"Total · "+(d.mode===2?d.value:"?")}</text>
  </g>;
}

export default function AmArithmeticSumsLab({model,values,change}:ActivityProps<AmArithmeticSumsModel>){
  const d=sumExperiment(model,values);
  const col=d.mirror||d.part?2:1;
  const hi=d.mirror?8:d.part?10:d.choose?18:d.target?16:5;
  const lo=d.mirror?2:d.clues?-5:1,step=d.clues ? .5 : 1;
  const limit=d.clues?sumClues.length:d.target?totalPlans.length:sumPatterns.length;
  const summary=d.clues?"Trial progression with position "+d.k+" fixed at "+d.term+". Trial sum "+d.full:
    d.plan?"Running totals and a target for "+d.plan.title:
    d.mirror?"Pair "+d.n+" terms with a reversed copy":
    d.part?"Skip "+d.skip+" terms and keep "+d.w:"Bars for "+d.n+" arithmetic terms";
  return <div className={s.lab}>
    <svg viewBox={"0 0 440 "+(d.mirror?334:366)} role="img" aria-label={summary+(d.mode===2?". "+d.report:"")}>
      {d.mirror?<Rows d={d}/>:<Plot d={d}/>}
    </svg>
    <div>
      <button type="button" disabled={values[col]<=lo} onClick={()=>change(col,values[col]-step)}>
        {d.clues?"Decrease trial":d.target?"Previous position":"One fewer"}</button>
      <button type="button" disabled={values[col]>=hi} onClick={()=>change(col,values[col]+step)}>
        {d.clues?"Increase trial":d.target?"Next position":"One more"}</button>
      {d.choose&&<button type="button" onClick={()=>change(2,1-d.w)}>{d.w?"Use endpoints":"Use difference"}</button>}
      {d.part&&<button type="button" onClick={()=>change(1,(d.skip+1)%10)}>Move cut</button>}
      {!d.mirror&&<button type="button" onClick={()=>change(0,d.u%limit+1)}>
        {d.clues?"Next clues":d.target?"Next plan":"Next progression"}</button>}
    </div>
    <div>{["Explore",d.mirror?"Pair rows":"Explain","Check sum"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-sum-result={d.clues?d.state:d.valid?d.value:"outside"}>{d.report}</p>}
  </div>;
}
