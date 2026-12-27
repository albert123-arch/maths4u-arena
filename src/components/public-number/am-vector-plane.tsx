import type {PointerEvent,ReactNode} from "react";
import s from "./curve-plane.module.css";

export const jade="var(--jade)",copper="var(--copper)",paper="var(--page)";
export type Pair=readonly [number,number];
export const X=(x:number)=>220+24*x,Y=(y:number)=>178-24*y;

export function Arrow({start=[0,0],end,colour=jade,bold=false}:{start?:Pair;end:Pair;colour?:string;bold?:boolean}){
  const [x,y]=start,[u,v]=end;
  const len=Math.hypot(u-x,v-y)*24,head=Math.min(12,len*.45);
  if(len<1e-7)return <circle data-null-arrow cx={X(x)} cy={Y(y)} r={6} fill={paper} stroke={colour} strokeWidth="3"/>;
  return <g transform={"translate("+X(x)+" "+Y(y)+") rotate("+Math.atan2(y-v,u-x)*180/Math.PI+")"}>
    <path d={"M0 0H"+(len-head/2)} stroke={colour} strokeWidth={bold?6:3.5}/>
    <circle r={4} fill={colour}/>
    <path d={"M"+len+" 0l-"+head+" "+head*.58+"v-"+head*1.16+"Z"} fill={colour}/>
  </g>;
}

const range=Array.from({length:11},(_,n)=>n-5);
export function Grid(){
  return <>
    {range.map(t=><path key={t} d={"M"+X(t)+" 58V298M100 "+Y(t)+"H340"} className={t?s.grid:s.axis}/>)}
    {[-5,-3,-1,0,1,3,5].map(t=><g key={t}>
      <text x={X(t)} y="320">{t}</text>
      <text x="84" textAnchor="end" y={Y(t)+6}>{t}</text>
    </g>)}
    <text x="364" y="183">x</text><text x="220" y="47">y</text>
  </>;
}

export function railValue(x:number,lo:number,hi:number){
  return Math.max(lo,Math.min(hi,Math.round(lo+(hi-lo)*(x-50)/340)));
}

export function RailPlot({title,desc,children,lo,hi,probe,move,caption,formatTick}:{
  title:string;desc:string;children:ReactNode;lo:number;hi:number;probe:number;move:(n:number)=>void;caption:string;formatTick?:(n:number)=>string|number;
}){
  const place=(n:number)=>50+340*(n-lo)/(hi-lo);
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m||!e.isPrimary)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    move(railValue(x,lo,hi));
  }
  return <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={desc}
    onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);drag(e);}}}
    onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e);}}
    style={{touchAction:"none",cursor:"grab"}}>
    <text x="220" y="21">{title}</text>
    {children}
    <text x="220" y="349">{caption}</text>
    <path className={s.axis} d="M50 368H390"/>
    {Array.from({length:hi-lo+1},(_,k)=>k+lo).map(t=><path className={s.axis} key={t} d={"M"+place(t)+" 363v10"}/>)}
    <circle className={s.partner} r="9" data-probe={probe} cx={place(probe)} cy="368"/>
    {[lo,hi].map(t=><text key={t} x={place(t)} y="396">{formatTick?formatTick(t):t}</text>)}
  </svg>;
}

export function Modes({view,choose}:{view:number;choose:(i:number)=>void}){
  return <div>{["Explore","Explain","Check values"].map((l,n)=>
    <button type="button" key={n} aria-pressed={view===n} onClick={()=>choose(n)}>{l}</button>)}</div>;
}
