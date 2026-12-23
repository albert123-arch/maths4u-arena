import type {ActivityProps} from "@/lib/public-activities";
import {four,localLine,type CurvedReviewModel} from "@/lib/public-curved-graphs-review-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

export default function CurvedReviewLab({model,values:v,change}:ActivityProps<CurvedReviewModel>){
  const [id,t]=v;
  if(model==="rvFour")return <div className={s.lab}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 210px),1fr))"}}>
      {four.map(({name,rule,at},i)=><div key={name}>
        <button type="button" aria-pressed={id===i+1} onClick={()=>change(0,i+1)}>{name}{v[2]?" · "+rule:""}</button>
        <CurvePlane xs={[-3,0,3]} ys={[-6,-4,-2,0,2,4,6]} label={"Graph "+name+" passing through (0, "+at(0)+") and ("+t+", "+at(t)+")"}>
          {({x,y})=><>
            <path className={s.line} style={{strokeWidth:6}} d={tracePath(-3,3,x,y,at)}/>
            <circle className={s.point} r="10" cx={x(t)} cy={y(at(t))}/>
          </>}
        </CurvePlane>
      </div>)}
    </div>
    <p aria-live="polite">At x = {t}, {four.map(f=>f.name+" gives "+f.at(t)).join(" · ")}</p>
    <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Show equations</button>
  </div>;
  const {at,y:h,line,a,b,name}=localLine(v),mass=id===2,hyper=id===4;
  const lo=mass?0:hyper?0.25:-1,hi=Math.max(3,b);
  const values=[at(lo),at(hi),h,line(a),line(b),0,at(1)];
  const ys=ticks(Math.min(...values)-1,Math.max(...values)+1),xs=ticks(lo,hi,7);
  const label="("+t+", "+Number(h.toFixed(2))+")";
  return <div className={s.lab}>
    <p>{name}</p>
    <CurvePlane xs={xs} ys={ys} horizontal={mass?"t":"x"} vertical={mass?"m":"y"} label={name+" at "+label+(v[3]?" with tangent":"")}>
      {({x,y})=><>
        <path className={s.line} d={tracePath(lo,hi,x,y,at)}/>
        {!!v[3]&&<>
          <line className={s.other} x1={x(lo)} x2={x(hi)} y1={y(line(lo))} y2={y(line(hi))}/>
          <path className={s.guide} d={"M"+x(a)+" "+y(line(a))+"H"+x(b)+"V"+y(line(b))}/>
          {[a,b].map(k=><circle className={s.dot} key={k} cx={x(k)} cy={y(line(k))} r="6"/>)}
        </>}
        <circle className={s.point} cx={x(t)} cy={y(h)} r="6"/>
      </>}
    </CurvePlane>
    <p aria-live="polite">Curve {label}</p>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Show tangent</button>
    {!!v[3]&&<p>On the line ({a}, {line(a).toFixed(mass?1:3)}) · ({b}, {line(b).toFixed(mass?1:3)})</p>}
  </div>;
}
