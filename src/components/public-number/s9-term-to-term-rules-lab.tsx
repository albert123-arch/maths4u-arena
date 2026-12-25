import type {ActivityProps} from "@/lib/public-activities";
import {priorTerm9,termSteps9,type Step9Model} from "@/lib/public-s9-term-to-term-rules-tools";
import s from "./curve-plane.module.css";

export default function Step9Lab({model,values:v,change}:ActivityProps<Step9Model>){
  if(model==="s9Previous"){
    const {v:interim,labels,report}=priorTerm9(v);
    return <div className={s.lab}>
      <p>{v[2]===2?"Square":"Cube"} the input, then add {v[1]}</p>
      <svg viewBox="0 0 360 175" role="img" aria-label={"Undo shift from "+v[0]+" to get "+interim+(v[3]?". "+report:"")}>
        <text x="65" y="24" textAnchor="middle">Input</text>
        <text x="195" y="24" textAnchor="middle">Power</text>
        <text x="312" y="24" textAnchor="middle">Output</text>
        {(v[3]?labels:[0]).map((x,j)=>{
          const y=v[3]&&labels.length===2?62+73*j:95;
          return <g key={j}><path d={"M115 "+y+"L174 95"} className={s.line}/><text x="65" y={y+5} textAnchor="middle">{v[3]?x:"?"}</text></g>;
        })}
        <text x="195" y="101" textAnchor="middle">{interim}</text>
        <path d="M220 95H283l-9 -6m9 6l-9 6" className={s.span}/>
        <text x="312" y="101" textAnchor="middle">{v[0]}</text>
      </svg>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Find predecessors</button>
      {!!v[3]&&<p>{report}</p>}
    </div>;
  }
  const {terms,gaps,rule,report}=termSteps9(v);
  const high=Math.max(...terms,0),low=Math.min(...terms,0),y=(x:number)=>152-130*(x-low)/(high-low||1);
  return <div className={s.lab}>
    <p>{rule}</p>
    <svg viewBox="0 0 360 191" role="img" aria-label={"Terms by position. "+terms.join(", ")}>
      <path className={s.axis} d={"M12 "+y(0)+"H348"}/>
      {terms.map((x,i)=><g key={i}>
        <path d={"M"+(30+i*33)+" "+y(0)+"V"+y(x)} className={s.line}/>
        <circle cx={30+i*33} cy={y(x)} r="5" className={s.point}/>
        <text x={30+i*33} y="180" textAnchor="middle">{i+1}</text>
      </g>)}
    </svg>
    <p>Terms · {terms.join(", ")}</p>
    {!!v[5]&&gaps.length>0&&<p>Steps · {gaps.join(", ")}</p>}
    {terms.length<v[3]&&<p>{report}</p>}
    <button type="button" disabled={v[3]===10||terms.length<v[3]} onClick={()=>change(3,v[3]+1)}>Next term</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Show changes</button>
  </div>;
}
