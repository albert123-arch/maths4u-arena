import type {ActivityProps} from "@/lib/public-activities";
import {gripTrial,fmHorizontalLabs,type FMHorizontalModel} from "@/lib/public-fm-horizontal-circles-and-friction-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {orbitView} from "@/lib/public-fm-orbit-view";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMHorizontalLab({model,values,change}:ActivityProps<FMHorizontalModel>){
  const d=gripTrial(model,values),[yaw,setYaw]=useState(0),[flat,setFlat]=useState(false);
  const {kind,F,N,limit,r}=d,drum=kind==="drum",hang=kind==="weight",pair=kind==="pair";
  const {xy,rim}=orbitView(yaw,flat?(drum||hang?0:90):24,drum?82/r:80/r,hang?141:165);
  const [x,y]=xy([r,0,0]),[a,b]=xy([pair?-d.inner:0,0,0]);
  const [ox,oy]=xy([0,0,0]),top=rim(r,.62*r),bottom=rim(r,-.62*r);
  const len=(v:number)=>v?Math.sign(v)*(21+Math.min(38,Math.abs(v))):0;
  const force=(x:number,y:number,v:number)=>{
    const angle=Math.atan2(oy-y,ox-x);
    return <VectorMark x={x} y={y} dx={len(v)*Math.cos(angle)} dy={len(v)*Math.sin(angle)} colour={copper}/>;
  };
  const options=<>
    <button type="button" aria-pressed={flat} onClick={()=>setFlat(!flat)}>{flat?"3D view":drum||hang?"Side view":"Plan view"}</button>
    <button type="button" onClick={()=>setYaw(yaw===0?38:yaw>0?-38:0)}>Turn model</button>
  </>;
  return <Investigation title={drum?"Wall grip":pair?"Two contact tests":"Disc grip"} notes={d} label={d.control}
    activity={fmHorizontalLabs[model]} values={values} change={change} extra={options}>
    <text x="220" y="47">Arrows show force directions</text>
    <g data-camera={yaw} data-flat={flat?"yes":"no"}>
      {drum?<>{[top,bottom].map((ring,i)=><polygon key={i} points={ring.join(" ")} stroke={jade} strokeWidth="2" fill={jade} fillOpacity=".08"/>)}
        {top.map((p,i)=>i%4?null:<path key={i} d={"M"+p+"L"+bottom[i]} stroke={jade} strokeWidth="1" opacity=".4"/>)}
        <polyline points={rim(r,0).join(" ")} className={s.guide}/>
        {N>0&&<VectorMark x={x} y={y} dx={(ox-x)*.65} dy={(oy-y)*.65}/>}
        <VectorMark x={x} y={y} dx={0} dy={-46} colour={copper}/>
        <VectorMark x={x} y={y} dx={0} dy={46} colour="currentColor"/>
      </>:<>
        <polygon points={rim(1.13*r,0).join(" ")} stroke={jade} strokeWidth="2" fill={jade} fillOpacity=".12"/>
        <path d={"M"+a+" "+b+"L"+x+" "+y} className={s.guide}/>
        {pair&&<><polyline points={rim(d.inner,0).join(" ")} className={s.guide}/>
          {force(a,b,d.innerF)}<circle cx={a} cy={b} r="6" fill={jade}/></>}
        {d.tension>0&&<VectorMark x={x} y={y-10} dx={(ox-x)*.65} dy={(oy-y)*.65}/>}
        {hang&&<>
          <path d={"M"+x+" "+y+"L"+ox+" "+oy+"V232"} stroke="currentColor" strokeWidth="2" fill="none"/>
          <rect x={ox-11} y="228" width="22" height={d.tension*1.2} fill={jade}/>
        </>}
        {force(x,y,F)}
      </>}
      <circle cx={ox} cy={oy} r="4" fill="currentColor"/>
      <circle cx={x} cy={y} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>
    </g>
    <text x="220" y="282">{pair?"Inner "+f(d.innerF)+" N · outer "+f(F)+" N":drum?"Normal = "+f(N)+" N":d.direction+" · friction "+f(Math.abs(F))+" N"}</text>
    <text x="220" y="311">{pair?d.status:"Limit "+f(limit)+" N · "+d.status}</text>
  </Investigation>;
}
