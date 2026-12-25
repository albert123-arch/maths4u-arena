import type {ActivityProps} from "@/lib/public-activities";
import {fractionRun9,type Termination9Model} from "@/lib/public-s9-recurring-and-terminating-decimals-tools";
import s from "./curve-plane.module.css";

export default function Termination9Lab({values:v,change}:ActivityProps<Termination9Model>){
  const {row,chosen:q,report}=fractionRun9(v),shown=!!v[4];
  return <div className={s.lab}>
    <p>{v[2]?"Increase the denominator":"Increase the numerator"} by one at each step.</p>
    <svg role="img" viewBox="0 0 400 250" aria-label={row.map((x,i)=>(i+1)+". "+x.a+"/"+x.b+(shown?(x.ends?" terminates":" recurs"):"")).join(", ")}>
      {row.map(({a,b,ends},i)=><g key={i} transform={"translate("+(i%4*100+50)+" "+(Math.floor(i/4)*82+43)+")"}>
        <rect x="-47" y="-38" width="94" height="75" rx="7" className={i+1===v[3]?s.span:s.grid}/>
        <text textAnchor="middle" y="-10">{a}/{b}</text>
        <text textAnchor="middle" y="20">{shown?(ends?"Ends":"Recurs"):"?"}</text>
      </g>)}
    </svg>
    <button type="button" aria-pressed={shown} onClick={()=>change(4,1-v[4])}>{shown?"Hide types":"Reveal types"}</button>
    <button type="button" onClick={()=>change(3,v[3]%12+1)}>Inspect next</button>
    <button type="button" onClick={()=>change(2,1-v[2])}>{v[2]?"Fix denominator":"Fix numerator"}</button>
    <p>Selected fraction · {q.a}/{q.b}</p>
    {shown&&<>
      <p>Divide both numbers by {q.h} to obtain {q.top}/{q.base}.</p>
      <p>{q.base} = 2<sup>{q.twos}</sup> × 5<sup>{q.fives}</sup> × {q.rest}</p>
      <p>{report}</p>
    </>}
  </div>;
}
