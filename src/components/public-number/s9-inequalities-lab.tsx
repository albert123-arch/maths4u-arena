import type {ActivityProps} from "@/lib/public-activities";
import {twoRules9,type Bounds9Model} from "@/lib/public-s9-inequalities-tools";
import s from "./curve-plane.module.css";

export default function Bounds9Lab({values:v,change}:ActivityProps<Bounds9Model>){
  const {one,two,rule,first,second,edge,test,report}=twoRules9(v);
  const x=v[0],low=-12,high=25,endpoints=[one(low),two(low),one(high),two(high),0];
  const min=Math.min(...endpoints),max=Math.max(min+1,...endpoints);
  const u=(a:number)=>40+295*(a-low)/(high-low),w=(a:number)=>177-148*(a-min)/(max-min);
  const mark=edge!==null&&edge>=low&&edge<=high?edge:null;
  const cuts=mark===null?[low,high]:[low,mark,high];
  return <div className={s.lab}>
    <p>{rule}</p>
    <svg viewBox="0 0 360 253" role="img" aria-label={rule+". "+report}>
      <path d={"M40 "+w(0)+"H335M"+u(0)+" 20V185"} className={s.grid}/>
      <text x="8" y="20">{max}</text><text x="8" y="195">{min}</text>
      <path d={"M40 "+w(one(low))+"L335 "+w(one(high))} className={s.line}/>
      <path d={"M40 "+w(two(low))+"L335 "+w(two(high))} className={s.other}/>
      <path d={"M"+u(x)+" 15V213"} className={s.guide}/>
      <circle cx={u(x)} cy={w(first)} r="7" className={s.partner}/>
      <rect x={u(x)-4} y={w(second)-4} width="8" height="8" className={s.point}/>
      <path d="M40 213H335" className={s.axis}/>
      {!!v[6]&&<>{cuts.slice(1).map((b,j)=>test((b+cuts[j])/2)&&b!==cuts[j]?<path key={j} d={"M"+u(cuts[j])+" 213H"+u(b)} className={s.line}/>:null)}
        {mark!==null&&<circle cx={u(mark)} cy="213" r="6" stroke="currentColor" strokeWidth="2" fill={v[5]%2?"currentColor":"var(--page)"}/>}</>}
      {[low,0,10,20,high].map(k=><g key={k}><path d={"M"+u(k)+" 221v5"} className={s.axis}/><text x={u(k)} y="244" textAnchor="middle">{k}</text></g>)}
    </svg>
    <p>Solid {first} · dashed {second} · x = {x}</p>
    <button type="button" onClick={()=>change(5,v[5]%2?v[5]-1:v[5]+1)}>{v[5]%2?"Exclude equality":"Include equality"}</button>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Show allowed part</button>
    {!!v[6]&&<p>{report} · {mark!==null?"Boundary at "+Number(mark.toFixed(4))+" (up to 4 d.p.)":test(x)?"Entire window":"No values in this window"}</p>}
  </div>;
}
