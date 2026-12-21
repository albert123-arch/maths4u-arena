import type {ActivityProps} from "@/lib/public-activities";
import {grouping,type ComplementModel} from "@/lib/public-complement-tools";
import s from "./complement-lab.module.css";

export default function ComplementLab({model,values,change}:ActivityProps<ComplementModel>){
  const [a,b,c,d]=values;
  const pick=(i:number,n:number,name:string)=><button type="button" key={name} aria-pressed={values[i]===n} onClick={()=>change(i,n)}>{name}</button>;
  if(model==="coTable"){
    const {label,n,rest}=grouping(values);
    return <div className={s.lab}>
      <table>
        <caption>Which results count for “not {label}”?</caption>
        <thead><tr><th scope="col">Result</th><th scope="col">Frequency</th><th scope="col">Count it?</th></tr></thead>
        <tbody>{["A","B","C"].map((letter,i)=><tr key={letter} data-counted={letter!==label}>
          <th scope="row">{letter}</th><td>{values[i]}</td><td>{letter===label?"No":"Yes"}</td>
        </tr>)}</tbody>
      </table>
      <svg role="img" viewBox="0 0 520 124" aria-label={n?"Exclude "+label+". The included groups contain "+rest+" of "+n:"No observations"}>
        {n>0&&values.slice(0,3).map((count,i)=><rect key={i} x={35+450*values.slice(0,i).reduce((x,y)=>x+y,0)/n} y={17}
          width={450*count/n} height={45} fill={d===i+1?"var(--page)":"var(--jade)"} stroke="currentColor" strokeWidth={2}/>)}
        <text x="260" y="104">{n?"Included "+rest+" · total "+n:"No observations"}</text>
      </svg>
      <div className={s.keys}>{["A","B","C"].map((letter,i)=>pick(3,i+1,"Exclude "+letter))}</div>
    </div>;
  }
  if(model==="coPlan"){
    const part=c?100-a:a;
    const expected=part*b/100;
    const h=136*part/100;
    return <div className={s.lab}>
      <svg role="img" aria-label={"Expected counts. "+(c?"Not A":"A")+" has chance "+part+" percent in "+b+" trials."} viewBox="0 0 520 278">
        <text x="260" y="27">Expected counts · total {b}</text>
        <rect x={98} y={198-h} width={118} height={h} fill="var(--jade)"/>
        <rect x={304} y={62+h} width={118} height={136-h} fill="var(--tint)" stroke="currentColor" strokeWidth="2"/>
        <path d="M69 198H450" stroke="currentColor" strokeWidth={2}/>
        <path d={"M69 "+(198-h)+"H244"} className={s.target}/>
        <text x={157} y={190-h}>{expected}</text>
        <text x={363} y={54+h}>{(100-part)*b/100}</text>
        <text x="157" y={234}>{c?"Not A":"A"}</text><text x="363" y={234}>{c?"A":"Not A"}</text>
        <text x="157" y={265}>{part}%</text><text x="363" y={265}>{100-part}%</text>
      </svg>
      <div className={s.keys}>{pick(2,0,"Focus A")}{pick(2,1,"Focus not A")}
        <button type="button" disabled={b>500} onClick={()=>change(1,2*b)}>Double trials</button></div>
    </div>;
  }
  const n=a+b,x=40+440*a/(n||1);
  return <div className={s.lab}>
    <svg role="img" aria-label={n?a+" objects in A and "+b+" outside A":"Empty set of objects"} viewBox="0 0 520 210">
      <text x="145" y="33">In A · {a}</text><text x="375" y="33">Outside A · {b}</text>
      {n?<><rect x={40} y={64} width={440} height={62} fill="var(--tint)" stroke="currentColor" strokeWidth={2}/>
        <rect x={40} y={64} width={x-40} height={62} fill="var(--jade)"/>
        <path className={s.target} d={"M"+x+" 46V141"}/>
        <text x={40} y={165}>0</text><text x={480} y={165}>1</text>
        <text x={260} y={193}>Total · {n}</text></>:<text x="260" y="106">No objects to choose from</text>}
    </svg>
    <div className={s.keys}><button type="button" disabled={!a} onClick={()=>change(1,a)}>Match counts</button>
      {pick(0,0,"Empty A")}{pick(1,0,"Empty outside")}</div>
  </div>;
}
