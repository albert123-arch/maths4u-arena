import type {ActivityProps} from "@/lib/public-activities";
import {gapParts9,windowTest9,type BackRatio9Model} from "@/lib/public-s9-working-backwards-with-ratios-tools";
import s from "./curve-plane.module.css";

export default function BackRatio9Lab({model,values:v,change}:ActivityProps<BackRatio9Model>){
  if(model==="s9WindowTest"){
    const {weights,total,angles,report}=windowTest9(v),k=300/Math.max(200,...angles);
    return <div className={s.lab}>
      <p>Angle total {total}° · ratio {weights.join(" : ")}</p>
      <svg role="img" viewBox={"0 0 420 "+(65+49*angles.length)} aria-label={"Interior angle weights "+weights.join(", ")+" compared with 180 degrees"}>
        <text x={82+180*k} y="23" textAnchor="middle">180°</text>
        {angles.map((n,i)=><g key={i} transform={"translate(82 "+(44+i*49)+")"}>
          <text textAnchor="end" x="-12" y="21">{weights[i]} parts</text>
          <rect width={n*k} height="28" className={n>=180?s.other:s.line}/>
          {!!v[6]&&<text x="6" y="21">{Number(n.toFixed(2))}°</text>}
        </g>)}
        <path className={s.guide} d={"M"+(82+180*k)+" 30v"+(49*angles.length+10)}/>
      </svg>
      <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Test angles</button>
      {!!v[6]&&<p>{report}</p>}
    </div>;
  }
  const [a,b,n,mode]=v,k=327/Math.max(a,b);
  const {parts,report}=gapParts9(v),left=mode===2?k*Math.min(a,b):0;
  const label=["Share A","Share B","Gap"][mode]+" = "+n;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 420 217" aria-label={"A "+a+" parts and B "+b+" parts. "+label}>
      {[a,b].map((m,i)=><g key={i} transform={"translate(50 "+(16+58*i)+")"}>
        <text x="-30" y="28">{i?"B":"A"}</text>
        {Array.from({length:m},(_,j)=><rect key={j} className={i?s.span:s.line} x={k*j} y="0" width={k} height="40"/>)}
      </g>)}
      <path className={s.axis} d={"M"+(50+left)+" 131v14h"+k*parts+"v-14"}/>
      <text x="210" y="188" textAnchor="middle">{label} · {parts} parts</text>
    </svg>
    {["Know A","Know B","Know gap"].map((x,i)=><button type="button" key={i} aria-pressed={mode===i} onClick={()=>change(3,i)}>{x}</button>)}
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Find amounts</button>
    {!!v[4]&&<p>{report}</p>}
  </div>;
}
