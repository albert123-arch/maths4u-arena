import type {ActivityProps} from "@/lib/public-activities";
import {linearCards9,type Position9Model} from "@/lib/public-s9-the-nth-term-tools";
import s from "./curve-plane.module.css";

export default function Position9Lab({values:v,change}:ActivityProps<Position9Model>){
  const {terms,top,step,report}=linearCards9(v);
  const low=Math.min(0,top(1),top(7)),high=Math.max(0,top(1),top(7));
  const y=(x:number)=>145-125*(x-low)/(high-low||1);
  const covered=(i:number)=>!!v[4]&&i>0&&i<6;
  return <div className={s.lab}>
    <svg role="img" aria-label={"Values by position. "+terms.map((x,i)=>covered(i)?"hidden":x).join(", ")} viewBox="0 0 360 190">
      <path className={s.axis} d={"M14 "+y(0)+"H346"}/>
      {terms.map((term,i)=><g key={i} transform={"translate("+(36+i*48)+" 0)"}>
        {covered(i)?<text x="0" y="80" textAnchor="middle">?</text>:<>
          <path d={"M0 "+y(0)+" V"+y(top(i+1))} className={s.line}/>
          <circle cx="0" cy={y(top(i+1))} r="6" className={s.point}/>
        </>}
        <text x="0" y="175" textAnchor="middle">{i+1}</text>
      </g>)}
    </svg>
    <p>Sequence · {terms.map((x,i)=>covered(i)?"?":x).join(", ")}</p>
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Cover inner cards</button>
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Reveal rule</button>
    {!!v[5]&&<p>Step {step} · {report}</p>}
  </div>;
}
