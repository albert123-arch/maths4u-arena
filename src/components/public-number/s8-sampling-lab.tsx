import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {arrivals,drawNames,harbour,trialIds,words,type SampleChoicesModel} from "@/lib/public-s8-sampling-tools";
export default function SampleChoicesLab({model,values:v,change}:ActivityProps<SampleChoicesModel>){
  const [plan,start,option]=v,picked=trialIds(model,v);
  const visits=model==="s8Museum",story=model==="s8Story",random=plan===drawNames[model].length;
  const cols=visits?6:10,side=visits?64:40,high=visits?57:34;
  const activeStart=random||(visits&&plan===2)||(model==="s8Scripts"&&plan===1);
  const labels=story?picked.map(n=>words[n-1]):visits&&option?picked.map(n=>arrivals[n-1]):[];
  return <div className={s.lab}>
    <p>{story?"Word positions":visits?"Tickets in arrival order":"Papers in bundle order"} · {drawNames[model][plan-1]}</p>
    <svg role="img" aria-label={"Boxed positions "+picked.join(", ")+(labels.length?". Selected entries "+labels.join(", "):"")}
      viewBox={"0 0 "+(cols*side+10)+" "+(high*(visits?5:10)+10)}>
      {Array.from({length:visits?30:100},(_,i)=>{
        const n=i+1,sel=picked.includes(n),x=5+i%cols*side,y=5+Math.floor(i/cols)*high;
        const mark=story?words[i].length>=option:!visits&&!!option&&n%10===0;
        return <g key={n} transform={"translate("+x+" "+y+")"}>
          <rect x="2" y="2" width={side-4} height={high-4} className={sel?s.line:s.grid} rx="3"/>
          <text x={side/2} y={visits&&option?22:high/2+5} textAnchor="middle" style={{fontSize:15}}>{n}</text>
          {mark&&<path className={s.span} d={"M9 "+(high-6)+"H"+(side-9)}/>}
          {visits&&option===1&&<text x={side/2} y="45" textAnchor="middle">{arrivals[i]}</text>}
        </g>;
      })}
    </svg>
    {story?<p>Underline · at least {option} letters</p>:<p>Selected positions · {picked.join(", ")}</p>}
    {drawNames[model].map((name,i)=><button key={name} type="button" aria-pressed={plan===i+1} onClick={()=>change(0,i+1)}>{name}</button>)}
    <div>
      {activeStart&&<button type="button" onClick={()=>change(1,start%(visits?6:story?20:10)+1)}>{random?"Next draw":"Next start"}</button>}
      {!story&&<button type="button" aria-pressed={option===1} onClick={()=>change(2,1-option)}>{visits?"Responses":"Bundle ends"}</button>}
    </div>
    {story&&<details>
      <summary>The harbour · 100 words</summary>
      {harbour.map((line,i)=><p key={line}><strong>{10*i+1}–{10*i+10} </strong>{line}</p>)}
    </details>}
  </div>;
}
