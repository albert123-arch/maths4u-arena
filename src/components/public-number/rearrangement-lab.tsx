import type {ActivityProps} from "@/lib/public-activities";
import {offset,rational,rearrangementLabs,root,rule,square,triangle,type RearrangementModel} from "@/lib/public-rearrangement-tools";
import styles from "./rearrangement-lab.module.css";

export default function RearrangementLab({model,values:v,change}:ActivityProps<RearrangementModel>){
  const [a,b,c]=v;
  const jade="var(--jade)",copper="var(--copper)";
  function lines(first:string,second:string,third:string,last:string){
    return <>
      <text x="260" y="35" fontWeight="bold">{first}</text>
      <rect x="15" y="56" width="490" height="50" rx="8" fill="var(--tint)" stroke="var(--edge)"/>
      <text x="260" y="90">{second}</text>
      <path d="M260 113v18m-6-6 6 6 6-6" stroke={jade} strokeWidth="3" fill="none"/>
      <text x="260" y="164" fill={copper}>{third}</text>
      <text x="260" y="216" fill={jade} fontWeight="bold">{last}</text>
    </>;
  }
  function plot(){
    if(model==="rrRule"){
      const r=rule(v);
      return lines(r.formula,r.input,a?r.inverse:"The coefficient of x is zero",r.answer);
    }
    if(model==="rrTriangle"){
      const r=triangle(v),s=Math.min(352/a,136/b),x=260-a*s/2,y=178-b*s,z=x+r.apex*s;
      return <>
        <text x="260" y="29">A = {r.area} square units</text>
        <path d={"M"+x+" 178H"+(x+a*s)+"L"+z+" "+y+"Z"} fill={jade} fillOpacity=".17" stroke={jade} strokeWidth="3"/>
        <path d={"M"+z+" "+y+"V178M"+z+" 167h"+(c>50?-11:11)+"v11"} fill="none" stroke={copper} strokeWidth="3"/>
        <path d={"M"+z+" "+y+"H"+(x-18)+"V178H"+x} fill="none" stroke={copper} strokeDasharray="5 4" strokeWidth="2"/>
        <text x={x-47} y={96+y/2} fontSize="19">h={b}</text>
        <text x="260" y="220">b = {a}</text>
      </>;
    }
    if(model==="rrSquare"){
      const {r,delta}=square(v);
      const scale=Math.sqrt(Math.max(Math.abs(delta),4))*1.18;
      const zero=delta<0?126:191,range=delta<0?76:145;
      const y=(x:number)=>zero-range*x*x/(scale*scale);
      const level=zero-range*delta/(scale*scale);
      const curve=(start:number)=>Array.from({length:61-start},(_,j)=>{
        const x=(start+j-30)/30;return (j?"L":"M")+(260+x*194)+" "+y(x*scale);
      }).join(" ");
      return <>
        <text x="260" y="28">x² = {delta}</text>
        <path d={"M30 "+zero+"H490M260 40V208"} stroke="currentColor" fill="none"/>
        <path d={curve(c?30:0)} stroke={jade} strokeWidth="4" fill="none"/>
        <path d={"M30 "+level+"H490"} stroke={copper} strokeDasharray="8 5" strokeWidth="3"/>
        {delta>=0&&(c||!delta?[r]:[-r,r]).map(x=><circle key={x} cx={260+194*x/scale} cy={level} r="7" fill={copper}/>)}
        <text x="260" y="234" fontSize="20">{c?"x ≥ 0":"Real x"} · {delta<0?"no intersection":c||!delta?"one intersection":"two intersections"}</text>
      </>;
    }
    if(model==="rrRoot"){
      const r=root(v);
      return lines(r.formula,r.input,r.line,r.answer);
    }
    const r=rational(model,v);
    return lines(r.formula,r.input,r.line+"    with x ≠ "+r.excluded,r.answer);
  }
  function pair(i:number,labels:string[]){
    return <div className={styles.keys}>{labels.map((label,j)=>
      <button key={label} type="button" aria-pressed={v[i]===j} onClick={()=>change(i,j)}>{label}</button>)}</div>;
  }
  return <div className={styles.lab}>
    <svg role="img" aria-label={rearrangementLabs[model].title+". "+rearrangementLabs[model].result(v)} viewBox="0 0 520 248">{plot()}</svg>
    {model==="rrRule"&&pair(3,["ax + b","a(x + b)"])}
    {model==="rrTriangle"&&pair(3,["Find height","Find base"])}
    {model==="rrDiv"&&<p>For y ≠ 0, try x = b/y − c. Always check x ≠ −c.</p>}
    {model==="rrCollect"&&<p>Collect x to obtain (y − a)x = b − cy. Always check x ≠ −c.</p>}
    {model==="rrRoot"&&<>
      {pair(3,["a√x","√(ax)"])}
      <p>{c>=b?root(v).inverse:"A principal square root cannot be negative."}</p>
    </>}
    {model==="rrSquare"&&<>
      {pair(2,["Real values","Non-negative only"])}
      <p>For y = x²{offset(a)}, compare the graph of x² with the height y − b.</p>
    </>}
    {(model==="rrDiv"||model==="rrCollect")&&<button type="button" onClick={()=>change(v.length-1,model==="rrDiv"?0:a)}>{model==="rrDiv"?"Set y to zero":"Set y equal to a"}</button>}
  </div>;
}
