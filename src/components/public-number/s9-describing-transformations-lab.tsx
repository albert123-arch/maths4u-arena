import type {ActivityProps} from "@/lib/public-activities";
import {decode9,type DescribeMoves9Model} from "@/lib/public-s9-describing-transformations-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function DescribeMoves9Lab({model,values:v,change}:ActivityProps<DescribeMoves9Model>){
  const r=decode9(model,v),stage=v[5],visible=!!v[6];
  const input=stage===2?r.record.middle:r.start,target=stage===1?r.record.middle:r.record.end;
  const trial=stage===1?r.middle:stage===2?r.fromRecord:r.end;
  const layers=[
    {name:stage===2?"Recorded middle":"Original",p:input,kind:s.line},
    {name:stage===1?"Recorded middle":"Recorded end",p:target,kind:s.other},
    ...(visible?[{name:"Trial",p:trial,kind:s.span}]:[])
  ];
  const describe=(p:Point[])=>p.map((a,i)=>"ABC"[i]+showPoint(a)).join(" ");
  return <div className={s.lab}>
    {[1,2,3].map(i=><button type="button" key={i} aria-pressed={stage===i} onClick={()=>change(5,i)}>{["First only","Second only","Both steps"][i-1]}</button>)}
    <p>{stage!==2&&r.trial}{stage===3&&" then "}{stage!==1&&r.next}</p>
    <CoordinateGrid points={[...input,...target,...trial,r.centre]} label={layers.map(g=>g.name+" "+describe(g.p)).join(". ")}>
      {map=><>
        {input.map((p,i)=><line key={i} x1={map(p)[0]} y1={map(p)[1]} x2={map(target[i])[0]} y2={map(target[i])[1]} className={s.guide}/>)}
        {layers.map(g=><g key={g.name}>
          <polygon points={g.p.map(map).join(" ")} className={g.kind}/>
          {g.p.map((p,i)=><circle key={i} cx={map(p)[0]} cy={map(p)[1]} r={[6,4,2][i]} className={s.point}/>)}
        </g>)}
        {stage!==2&&<path d={"M"+map(r.centre)+"m-6 0h12m-6 -6v12"} className={s.axis}/>}
      </>}
    </CoordinateGrid>
    <p>Dots from largest to smallest mark A, B and C.</p>
    <button type="button" aria-pressed={visible} onClick={()=>change(6,1-v[6])}>{visible?"Hide trial":"Test instructions"}</button>
    {layers.map(g=><p key={g.name}>{g.name} · {describe(g.p)}</p>)}
    {visible&&<p>{r.score}</p>}
  </div>;
}
