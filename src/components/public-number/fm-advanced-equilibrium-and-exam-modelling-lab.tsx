import type {ActivityProps} from "@/lib/public-activities";
import {designTrial,fmEquilibriumReviewLabs,type FMEquilibriumReviewModel} from "@/lib/public-fm-advanced-equilibrium-and-exam-modelling-tools";
import {Investigation} from "./fm-investigation";
import {useState} from "react";
import {jade,copper,paper} from "./am-vector-plane";
import {motionValue as f} from "@/lib/public-m1-motion";
import s from "./curve-plane.module.css";

function arrow(x:number,y:number,dx:number,dy:number,colour:string){
  const magnitude=Math.hypot(dx,dy),len=Math.max(22,magnitude);
  if(magnitude<1e-7)return null;
  return <g transform={"translate("+x+" "+y+") rotate("+Math.atan2(dy,dx)*180/Math.PI+")"}>
    <path d={"M0 0H"+len} stroke={colour} strokeWidth="3"/>
    <path d="M0 0L-10 -5V5Z" transform={"translate("+len+" 0)"} fill={colour}/>
  </g>;
}
const ring=(x:number,y:number)=><circle cx={x} cy={y} r="7" stroke={copper} fill={paper} strokeWidth="3"/>;
export default function FMEquilibriumReviewLab({model,values,change}:ActivityProps<FMEquilibriumReviewModel>){
  const d=designTrial(model,values),[hang,setHang]=useState(false);
  const {cx,cy,w,q,pin,turn,form}=d;
  const isPin=form==="pin",angle=isPin&&hang?turn:0;
  const loc=(x:number,y:number)=>{
    const u=x-pin,v=6-y;
    return [u*Math.cos(angle)-v*Math.sin(angle),u*Math.sin(angle)+v*Math.cos(angle)];
  };
  const corners=[[0,0],[8,0],[8,6-q],[8-w,6-q],[8-w,6],[0,6]].map(([x,y])=>loc(x,y));
  const low=Math.min(...corners.map(p=>p[1])),high=Math.max(...corners.map(p=>p[1]));
  const start=Math.min(...corners.map(p=>p[0])),end=Math.max(...corners.map(p=>p[0]));
  const sc=Math.min(160/(high-low),245/(end-start));
  const plot=([x,y]:number[])=>[220+sc*(x-(start+end)/2),152+sc*(y-(low+high)/2)];
  const [gx,gy]=plot(loc(cx,cy)),[px,py]=plot([0,0]),[lx,ly]=plot(loc(0,6)),base=plot(loc(1,0));
  const heading=isPin?"Suspend a plate":form==="join"?"Two densities":form==="cable"?"Pin and cable":form==="feet"?"Movable load":"Support interval";
  const first=isPin?"Centre x = "+f(cx)+" m":form==="join"?"Centre x = "+f(d.middle)+" m":
    form==="cable"?"Tension = "+f(d.tension)+" N":form==="feet"?"Left = "+f(d.A)+" N":"Contact x = "+f(d.contact)+" m";
  const second=isPin?"Turn required = "+f(d.turn*180/Math.PI)+"°":form==="join"?"Seam at x = 4 m":
    form==="cable"?"Pin up = "+f(d.pinY)+" N":form==="feet"?"Right = "+f(d.B)+" N":"Maximum push = "+f(Math.min(d.slide,d.tipForce))+" N";
  return <Investigation title={heading} label={d.control} notes={d} activity={fmEquilibriumReviewLabs[model]} values={values} change={change}
    extra={isPin&&<button type="button" aria-pressed={hang} onClick={()=>setHang(!hang)}>{hang?"Reset orientation":"Hang freely"}</button>}>
    <text x="220" y="47">{form==="feet"?"Loads and signed reactions":form==="cable"?"Beam span 6 m":form==="join"?"Ring at combined centre":"Weight at centre of mass"}</text>
    {form==="join"?<>
      <rect x="92" y="85" width="128" height="128" fill={jade} fillOpacity={d.L*.28} stroke={jade} strokeWidth="3"/>
      <rect x="220" y="85" width={32*w} height="128" fill={copper} fillOpacity={.1+d.density*.15} stroke={copper} strokeWidth="3"/>
      <path d="M220 65V235" className={s.guide}/>
      {ring(92+32*d.middle,149)}
    </>:form==="cable"?<>
      <path d="M165 63V235" className={s.guide}/>
      <path d={"M165 "+(219-18*d.rise)+"L273 219"} stroke={jade} strokeWidth="3"/>
      <path d="M165 219H273" stroke="currentColor" strokeWidth="6"/>
      {arrow(165,219,d.horizontal*.32,0,copper)}{arrow(165,219,0,-d.pinY*.32,copper)}
      {arrow(219,219-d.weight*.31,0,d.weight*.31,"currentColor")}{arrow(165+18*d.loadAt,219,0,37,copper)}
      {arrow(273,219,-d.horizontal*.32,-d.vertical*.32,jade)}
      {ring(165,219)}
    </>:form==="feet"?<>
      <path d="M84 157H356" stroke="currentColor" strokeWidth="6"/>
      {arrow(220,133,0,24,"currentColor")}{arrow(84+34*d.p,157,0,d.load*.3,copper)}
      {[[d.left,d.A],[d.right,d.B]].map(([x,F])=><g key={x}>
        {arrow(84+34*x,157,0,-F*.22,jade)}{ring(84+34*x,157)}
      </g>)}
    </>:<g data-hanging={isPin&&hang?"yes":"no"}>
      <polygon points={corners.map(plot).join(" ")} stroke={jade} strokeWidth="3" fill={jade} fillOpacity=".15"/>
      {isPin?<><path d={"M"+px+" 58V249"} className={s.guide}/>{ring(px,py)}</>:<>
        <path d={"M"+base+"h"+(6*sc)} stroke={jade} strokeWidth="7"/>
        {arrow(lx,ly,d.P*.8,0,copper)}{ring(base[0]+sc*(d.contact-1),base[1])}
      </>}
      <circle cx={gx} cy={gy} r="5" fill="currentColor"/>
      {arrow(gx,gy,0,36,"currentColor")}
    </g>}
    <text x="220" y="284">{first}</text>
    <text x="220" y="313">{second}</text>
  </Investigation>;
}
