import type {ActivityProps} from "@/lib/public-activities";
import {gradientData,short,type GradientModel} from "@/lib/public-curve-gradient-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

export default function GradientLab({model,values:v,change}:ActivityProps<GradientModel>){
  const {profile,at,title,t,y:u,m,target,left,right,line,run,rise}=gradientData(model,v);
  const chord=model==="tgSecant",align=model==="tgAlign",show=!!v.at(-1),triangle=chord||show;
  const xs=profile?ticks(0,8,8):ticks(Math.min(-2,left-0.25,t-2),Math.max(2,right+0.25,t+2),8);
  const bounds=profile?[at(0),at(8),at(4)]:[at(t-1),at(t+1),0];
  const values=[...bounds,u,line(left),line(right)];
  const pad=Math.max(1,(Math.max(...values)-Math.min(...values))*0.08);
  const ys=ticks(Math.min(...values)-pad,Math.max(...values)+pad);
  const desc=profile?title+" · "+profile.output+" against "+profile.input:title;
  const point="Point ("+t+", "+short(u)+")";
  const endpoints="A ("+short(left)+", "+short(line(left))+") · B ("+short(right)+", "+short(line(right))+")";
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  return <div className={s.lab}>
    <p>{desc}</p>
    <CurvePlane xs={xs} ys={ys} label={desc+". "+point+". "+(chord?"Chord":align&&!v[4]?"Trial line":"Tangent")+(triangle?". "+endpoints:"")}>
      {({x,y,lo,hi})=><>
        <path className={s.line} d={tracePath(profile?0:lo,profile?8:hi,x,y,at)}/>
        <line className={s.other} x1={x(lo)} x2={x(hi)} y1={y(line(lo))} y2={y(line(hi))}/>
        {chord&&show&&<line x1={x(lo)} x2={x(hi)} y1={y(u+(lo-t)*target)} y2={y(u+(hi-t)*target)} stroke="currentColor" strokeWidth="2"/>}
        {triangle&&<>
          <path d={"M"+x(left)+" "+y(line(left))+"H"+x(right)+"V"+y(line(right))} className={s.guide}/>
          {[left,right].map(a=><circle key={a} cx={x(a)} cy={y(line(a))} r="5" className={s.dot}/>)}
        </>}
        <circle cx={x(t)} cy={y(u)} r="7" className={s.point}/>
      </>}
    </CurvePlane>
    <p aria-live="polite">{point}{align&&!v[4]?" · trial "+short(m):chord?" · dashed chord":" · dashed tangent"}</p>
    {align&&<>
      <button type="button" onClick={()=>change(2,v[2]-0.25)} disabled={!!v[4]||v[2]<-9.75}>Slope −0.25</button>
      <button type="button" onClick={()=>change(2,v[2]+0.25)} disabled={!!v[4]||v[2]>9.75}>Slope +0.25</button>
      {toggle(4,"Fit tangent")}
    </>}
    {chord&&<button type="button" onClick={()=>change(2,Math.max(0.25,Math.round(v[2]*2)/4))} disabled={v[2]===0.25}>Shorten step</button>}
    {toggle(v.length-1,chord?"Show tangent":"Show triangle")}
    {triangle&&<>
      <p>{endpoints}</p>
      <table><caption>{chord?"Chord":align&&!v[4]?"Trial line":"Tangent"} triangle</caption>
        <thead><tr><th scope="col">Rise</th><th scope="col">Run</th></tr></thead>
        <tbody><tr><td>{short(rise)}</td><td>{short(run)}</td></tr></tbody>
      </table>
    </>}
  </div>;
}
