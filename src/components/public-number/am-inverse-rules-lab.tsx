import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {inverseRuleTrial,inputProbe,type AmInverseRulesModel} from "@/lib/public-am-inverse-rules-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof inverseRuleTrial>;
const copper="var(--copper)",jade="var(--jade)",paper="var(--page)";
function Gaps({d}:{d:Extract<Trial,{kind:"graph"}>}){
  const X=(x:number)=>220+33*x,Y=(y:number)=>178-14*y;
  function branch(side:number){
    const sign=Math.sign(d.a)*side;
    const near=d.gap+side*Math.abs(d.a)/(8-sign*d.miss),far=side*5;
    return "M"+Array.from({length:121},(_,i)=>{
      const t=near+(far-near)*(i/120)**2;
      return X(t).toFixed(2)+" "+Y(d.f(t)!).toFixed(2);
    }).join("L");
  }
  return <g>
    {[-8,-6,-4,-2,0,2,4,6,8].map(t=><g key={t}>
      <path className={t?s.grid:s.axis} d={"M55 "+Y(t)+"H385"}/>
      <text x="28" y={Y(t)+6}>{t}</text>
    </g>)}
    {[-4,-3,-2,-1,0,1,2,3,4].map(t=><g key={t}>
      <path className={t?s.grid:s.axis} d={"M"+X(t)+" 66V290"}/>
      <text x={X(t)} y="317">{t}</text>
    </g>)}
    <text x="414" y="184">x</text><text x="220" y="53">y</text>
    <path data-gap={d.gap} data-missing={d.miss} className={s.other} d={"M"+X(d.gap)+" 66V290M55 "+Y(d.miss)+"H385"}/>
    {[-1,1].map(n=><path key={n} className={s.line} data-branch d={branch(n)}/>)}
    {d.y!==null&&<>
      <path className={s.guide} d={"M"+X(d.x)+" 290V"+Y(d.y)+"H55"}/>
      <circle data-probe r="7" cx={X(d.x)} cy={Y(d.y)} className={s.point}/>
    </>}
  </g>;
}
function Machine({d}:{d:Exclude<Trial,{kind:"graph"}>}){
  const test=d.kind==="test";
  const list=test?[String(d.x),d.middle,String(d.y)]:d.flow;
  const ops=test?d.reverse?["g","f"]:["f","g"]:d.labels;
  const step=330/(list.length-1);
  const title=test?"g(x) = "+d.guess:d.reverse?"Recover the original input":"Use the forward rule";
  return <g>
    <text x="220" y="64">{title}</text>
    {list.map((v,i)=><g key={i} transform={"translate("+(55+i*step)+" 161)"}>
      <rect x="-40" y="-26" width="80" height="52" rx="9" stroke={i===0?jade:i===list.length-1?copper:"currentColor"} strokeWidth="2" fill={paper}/>
      <text y="6" data-stage>{v}</text>
      {i<ops.length&&<>
        <text x={step/2} y="-43">{ops[i]}</text>
        <path className={s.axis} d={"M43 0H"+(step-43)+"m-9 -7l9 7 -9 7"}/>
      </>}
    </g>)}
    <text x="220" y="241">{test?d.order:"Starting value"}</text>
    <path className={s.axis} d="M52 273H388"/>
    {[-4,-3,-2,-1,0,1,2,3,4].map(x=><g key={x}>
      <path className={s.axis} d={"M"+(220+42*x)+" 267v12"}/>
      <text x={220+42*x} y="309">{x}</text>
    </g>)}
    <circle data-dial={d.x} className={s.partner} r="9" cx={220+42*d.x} cy="273"/>
  </g>;
}

export default function AmInverseRulesLab({model,values,change}:ActivityProps<AmInverseRulesModel>){
  const d=inverseRuleTrial(model,values),last=values.length-1,check=d.view===2;
  const graph=d.kind==="graph",test=d.kind==="test";
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    change(graph||model==="amSolveForInput"?3:2,inputProbe(x,graph));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={check?d.report:d.header+". "+(test?"g(x) = "+d.guess+". ":"")+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="24">{d.header}</text>
      {graph?<Gaps d={d}/>:<Machine d={d}/>}
      <text x="220" y="349">{d.note}</text>
      <text x="220" y="386">{check?d.detail:graph?"Which two values are missing?":test?"Does it return the input?":"What is the inverse rule?"}</text>
    </svg>
    <div>
      {graph?<button type="button" onClick={()=>change(4,1-values[4])}>{d.reverse?"Show original":"Show inverse"}</button>:
        test?<>
          <button type="button" onClick={()=>change(3,1-values[3])}>Swap order</button>
          <button type="button" onClick={()=>change(4,(values[4]+1)%3)}>Next candidate</button>
        </>:d.solve?<button type="button" onClick={()=>change(2,2+(values[2]-1)%3)}>Next denominator</button>:
          <button type="button" onClick={()=>change(3,1-values[3])}>{d.reverse?"Forward machine":"Reverse machine"}</button>}
      {graph&&<button type="button" onClick={()=>change(3,d.gap)}>Test the gap</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<>
      {!test&&<table data-algebra><caption>Find the inverse</caption>
        <tbody>{[...d.steps,graph?"f⁻¹(x) = "+d.inverse:d.detail].map((step,i)=>
          <tr key={i}><th scope="row">{i+1}</th><td>{step}</td></tr>)}</tbody>
      </table>}
      <p>{d.explain}</p>
    </>}
    {check&&<p data-rule-result>{d.report}</p>}
  </div>;
}
