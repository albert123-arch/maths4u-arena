import type {ActivityProps} from "@/lib/public-activities";
import {follow,mirrorFoot,mirrorImage,signed,type FurtherMovesModel} from "@/lib/public-further-transformations-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {linear} from "@/lib/public-equations-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function FurtherMovesLab({model,values:v,change}:ActivityProps<FurtherMovesModel>){
  const [x,y,m,c]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="fmMirror"){
    const p:Point=[x,y],q=mirrorImage(p,m,c),foot=mirrorFoot(p,m,c).map(t=>Number(t.toFixed(6))) as Point;
    const label="y = "+linear(m,c);
    return <div className={s.lab}>
      <p>Reflect A {showPoint(p)} in {label}</p>
      <CoordinateGrid points={[p,q,foot]} label={label+" · A prime "+showPoint(q)}>
        {map=><>
          <polyline points={[-100,100].map(t=>map([t,m*t+c])).join(" ")} className={s.line}/>
          {!!v[4]&&<><polyline points={[p,q].map(map).join(" ")} className={s.guide}/>
            <circle cx={map(foot)[0]} cy={map(foot)[1]} r="5" className={s.partner}/></>}
          <circle cx={map(p)[0]} cy={map(p)[1]} r="8" className={s.dot}/>
          <circle cx={map(q)[0]} cy={map(q)[1]} r="5" className={s.point}/>
        </>}
      </CoordinateGrid>
      {!!v[4]&&<p>Midpoint {showPoint(foot)} · A′ {showPoint(q)}</p>}
      {toggle(4,"Show perpendicular")}
    </div>;
  }
  const two=model==="fmTwo",data=two?follow(v):signed(v);
  const {start,finish}=data,step="middle" in data?data.middle:[],centre="centre" in data?data.centre:null;
  const layers=two?[start,step,...v[5]?[finish]:[]]:[start,finish];
  const names=two?["Original","First","Second"]:["Original","Image"];
  const text="first" in data?data.first.label+" → "+data.second.label:"Scale by "+data.factor+" from "+showPoint(data.centre);
  return <div className={s.lab}>
    <p>{text}</p>
    <CoordinateGrid points={[...start,...step,...finish,...centre?[centre]:[]]} label={text+" · "+layers.map(pts=>showPoint(pts[0])).join(" → ")}>
      {map=><>
        {start.map((p,j)=><polyline key={j} className={s.guide} points={(centre?v[7]?[p,centre,finish[j]]:[]:layers.map(pts=>pts[j])).map(map).join(" ")}/>)}
        {layers.map((pts,i)=><g key={i} stroke={["currentColor","var(--jade)","var(--copper)"][i]}>
          {pts.length>1&&<polygon points={pts.map(map).join(" ")} fill="none" strokeDasharray={i===1?"6 4":undefined} strokeWidth="3"/>}
          <circle cx={map(pts[0])[0]} cy={map(pts[0])[1]} r={9-2*i} strokeWidth="3" fill="var(--page)"/>
        </g>)}
        {centre&&<circle className={s.dot} cx={map(centre)[0]} cy={map(centre)[1]} r="4"/>}
      </>}
    </CoordinateGrid>
    {layers.map((pts,i)=><p key={i}>{names[i]} · {pts.map(showPoint).join(" ")}</p>)}
    {two?<>{toggle(3,"Swap order")}{toggle(5,"Show second image")}</>:<>{toggle(5,"Negative factor")}{toggle(7,"Join rays")}</>}
    <div>{["Point","Triangle","Rectangle","Arrow"].map((name,i)=>
      <button key={i} aria-pressed={v[two?4:6]===i} type="button" onClick={()=>change(two?4:6,i)}>{name}</button>)}</div>
  </div>;
}
