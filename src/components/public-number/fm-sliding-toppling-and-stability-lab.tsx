import type {ActivityProps} from "@/lib/public-activities";
import {supportTrial,fmStabilityLabs,type FMStabilityModel} from "@/lib/public-fm-sliding-toppling-and-stability-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {jade,copper,paper} from "./am-vector-plane";
import {motionValue as f} from "@/lib/public-m1-motion";
import s from "./curve-plane.module.css";

export default function FMStabilityLab({model,values,change}:ActivityProps<FMStabilityModel>){
  const d=supportTrial(model,values),[thresholds,setThresholds]=useState(false);
  const {x,G,H,h,X,Y,b,angle}=d;
  const height=2*H,point=Math.max(-3,Math.min(2*b+3,x));
  const left=Math.min(0,point)-2,right=Math.max(2*b,point)+2;
  const scale=Math.min(345/(right-left),170/((right-left)*Math.sin(angle)+(height+2.6)*Math.cos(angle)));
  const lineY=H*scale,position=(G-b)*scale;
  const vertical=H*scale/Math.cos(angle);
  const arrow=(a:number,z:number,dx:number,dy:number,color:string)=>{
    const span=Math.hypot(dx,dy);
    if(!span)return null;
    return <g transform={"translate("+a+" "+z+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
      <path d={"M0 0H"+span} stroke={color} strokeWidth="3"/>
      <path d="M0 0L-10 -5V5Z" transform={"translate("+span+" 0) scale("+Math.min(1,span/10)+")"} fill={color}/>
    </g>;
  };
  const centre=angle?0:(b-(left+right)/2)*scale;
  return <Investigation title="Where must the base push?" notes={d} activity={fmStabilityLabs[model]} values={values} change={change}
    label={d.control} extra={<button type="button" aria-pressed={thresholds} onClick={()=>setThresholds(!thresholds)}>
      {thresholds?"Show balance":"Compare limits"}</button>}>
    <text x="220" y="46">{x===point?"Ring at required contact":"Contact beyond arrow"}</text>
    <g transform={"translate("+(220+centre)+" 155) rotate("+(-angle*180/Math.PI)+")"}>
      <rect x={-b*scale} y={-lineY} width={2*b*scale} height={2*lineY} fill={jade} fillOpacity=".13" stroke={jade} strokeWidth="2"/>
      <path d={"M"+((left-b)*scale)+" "+lineY+"H"+((right-b)*scale)} className={s.guide}/>
      <path d={"M"+(-b*scale)+" "+lineY+"H"+(b*scale)} stroke={jade} strokeWidth="6"/>
      <g transform={"translate("+position+" 0) rotate("+(angle*180/Math.PI)+")"}>
        <path d={"M0 0V"+(vertical+10)} className={s.guide}/>
        <circle r="5" fill="currentColor"/>{arrow(0,0,0,32,"currentColor")}
      </g>
      {arrow(-b*scale,(H-h)*scale,X*.4,-Y*.4,copper)}
      <g transform={"translate("+((point-b)*scale)+" "+lineY+")"}>
        <circle r="8" stroke={copper} fill={paper} strokeWidth="3"/>
        {x!==point&&<path transform={x<0?"scale(-1 1)":undefined} d="M13 -5L23 0L13 5" fill="none" stroke={copper} strokeWidth="3"/>}
      </g>
    </g>
    <g data-thresholds={thresholds?"yes":"no"}>
      <text x="220" y="264">{thresholds?"Slide at "+f(d.slide)+" "+(d.h?"N":"gradient"):"x = "+f(x)+" m from left"}</text>
      <text x="220" y="290">{thresholds?"Tip at "+f(d.tipLoad)+" "+(d.h?"N":"gradient"):"Base: "+d.base+" · Grip: "+d.grip}</text>
      <text x="220" y="316">{thresholds?"First limit: "+d.first:"Normal = "+f(d.normal)+" N"}</text>
    </g>
  </Investigation>;
}
