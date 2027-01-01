import type {ActivityProps} from "@/lib/public-activities";
import {trackTrial,fmTrackContactLabs,type FMTrackContactModel} from "@/lib/public-fm-loss-of-contact-and-joined-circular-tracks-tools";
import {Investigation} from "./fm-investigation";
import {motionValue as f} from "@/lib/public-m1-motion";
import {VectorMark} from "./fm-wheel";
import {jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export default function FMTrackContactLab({model,values,change}:ActivityProps<FMTrackContactModel>){
  const d=trackTrial(model,values);
  const dot=(x:number,y:number)=><circle cx={x} cy={y} r="7" fill={paper} stroke="currentColor" strokeWidth="3"/>;
  const draw=()=>{
    if(d.arc){
      const {phi,c,cut}=d,si=Math.sin(phi),x=191+131*si,y=230-131*c;
      const line=Array.from({length:65},(_,i)=>{
        const a=Math.acos(cut)*i/64;
        return [191+131*Math.sin(a),230-131*Math.cos(a)].join(",");
      });
      return <>
        <text x="220" y="48">Outside · normal points out</text>
        <path d={"M191 99V230L"+x+" "+y} className={s.guide}/>
        <polyline points={line.join(" ")} stroke={jade} strokeWidth="4" fill="none"/>
        {cut>0&&dot(191+131*Math.sqrt(1-cut*cut),230-131*cut)}
        {d.N>1e-8&&<VectorMark x={x} y={y} dx={32*si} dy={-32*c} colour={copper}/>}
        {d.v2>0&&<VectorMark x={x} y={y} dx={45*c} dy={45*si}/>}
        {dot(x,y)}{dot(191,230)}
        <text x="220" y="263">v² = {f(d.v2)} m²/s²</text>
        <text x="220" y="289">Required R = {f(d.N)} N</text>
      </>;
    }
    const scale=Math.min(316/((d.R+d.S)*d.si),115/d.H);
    const map=(x:number,y:number)=>[220+scale*(x-(d.R+d.S)*d.si/2),221-scale*y];
    const line=(offset:number)=>Array.from({length:49},(_,i)=>{const p=d.path(offset+i/6);return map(p.x,p.y).join(",")}).join(" ");
    const [x,y]=map(d.p.x,d.p.y),join=d.path(8),[a,b]=map(join.x,join.y);
    return <>
      <text x="220" y="48">Valley to crest · common tangent</text>
      <polyline points={line(0)} fill="none" stroke={jade} strokeWidth="4"/>
      <polyline points={line(8)} fill="none" stroke={copper} strokeWidth="4"/>
      <path d={"M"+(a-42*d.c)+" "+(b+42*d.si)+"l"+(84*d.c)+" "+(-84*d.si)} className={s.guide}/>
      {!d.test&&d.p.N>1e-8&&<VectorMark x={x} y={y} dx={-34*Math.sin(d.p.a)} dy={-34*Math.cos(d.p.a)} colour="currentColor"/>}
      {dot(x,y)}
      <text x="220" y="261">{d.test?"Need u² > "+f(d.min):"v² = "+f(d.p.v2)+" m²/s²"}</text>
      <text x="220" y="288">{d.test?"Need u² ≤ "+f(d.max):"Normal = "+f(d.p.N)+" N"}</text>
    </>;
  };
  return <Investigation title="Maintain contact" label={d.control} notes={d} activity={fmTrackContactLabs[model]} values={values} change={change}>
    {draw()}<text x="220" y="315" data-status={d.status}>{d.status}</text>
  </Investigation>;
}
