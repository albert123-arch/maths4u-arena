import type {ActivityProps} from "@/lib/public-activities";
import {doubleLine9,packRate9,type DirectRate9Model} from "@/lib/public-s9-direct-proportion-tools";
import s from "./curve-plane.module.css";
export default function DirectRate9Lab({model,values:v,change}:ActivityProps<DirectRate9Model>){
  if(model==="s9PackRate"){
    const {rateA,rateB,report}=packRate9(v);
    const amounts=v[4]?[rateA,rateB]:[v[1],v[3]];
    const labels=amounts.map((n,i)=>(i?"B":"A")+" · "+Number(n.toFixed(2))+" cents for "+(v[4]?"one item":v[i*2]+" items"));
    return <div className={s.lab}>
      <svg viewBox="0 0 400 190" role="img" aria-label={labels.join(". ")}>
        {amounts.map((a,i)=><g key={i} transform={"translate(20 "+(32+i*86)+")"}>
          <text>{labels[i]}</text>
          <rect className={i?s.span:s.line} y="15" height="30" width={a*350/Math.max(...amounts)}/>
        </g>)}
      </svg>
      <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Unit prices</button>
      {!!v[4]&&<p>{report}</p>}
    </div>;
  }
  const {base,value,fmt,report,amount}=doubleLine9(v);
  const x=(n:number)=>54+300*n/Math.max(base,v[2]);
  const label="Rate pair "+base+" → "+value+" · fixed addition "+v[4];
  return <div className={s.lab}>
    <p>{label}</p>
    <svg viewBox="0 0 420 270" role="img" aria-label={label+". Input "+v[2]+(v[5]?". "+report:"")}>
      <text x="16" y="26">Input</text><text x="16" y="259">Output</text>
      <path d="M54 88H370M54 182H370M54 80V190" className={s.axis}/>
      <text x="31" y="92">0</text><text x="31" y="188" textAnchor="end">{v[4]}</text>
      {[base,v[2]].map((n,i)=><g key={i} transform={"translate("+x(n)+" 0)"}>
        <path className={i?s.other:s.line} d="M0 76V194"/>
        <text y={i?45:68} textAnchor="middle">{n}</text>
        <text y={i?239:215} textAnchor="middle">{i?v[5]?fmt(amount):"?":value+v[4]}</text>
      </g>)}
    </svg>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Reverse rate</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Check output</button>
    {!!v[5]&&<p>{report}</p>}
  </div>;
}
