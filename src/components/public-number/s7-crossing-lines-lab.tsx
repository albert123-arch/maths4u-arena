import type {ActivityProps} from "@/lib/public-activities";
import {railAngles,thirdSector,tileRing,type CrossingLinesModel} from "@/lib/public-s7-crossing-lines-tools";
import s from "./curve-plane.module.css";

const rad=Math.PI/180;
const pt=(a:number,r:number)=>[r*Math.cos(a*rad),-r*Math.sin(a*rad)];

export default function CrossingLinesLab({model,values:v,change}:ActivityProps<CrossingLinesModel>){
  const [a,b,c,d]=v;
  if(model==="s7ThreeLines"){
    const last=thirdSector(v),angles=[a,b,last,a,b,last],valid=last>0;
    return <div className={s.lab}>
      <svg viewBox="-142 -133 284 266" role="img" aria-label={valid?"Six angles A to F anticlockwise from the right. A is "+a+" degrees and B is "+b+" degrees.":"No room for a third angle on the straight line."}>
        <path d="M-130 0H130" className={s.axis}/>
        {valid&&angles.map((n,i)=>{
          const start=angles.slice(0,i).reduce((x,y)=>x+y,0),[x,y]=pt(start+n/2,95);
          return <g key={i}>
            <path d={"M0 0L"+pt(start,125)} className={s.axis}/>
            <path d={"M"+pt(start,55)+"A55 55 0 0 0 "+pt(start+n,55)} className={c?[s.span,s.other,s.line][i%3]:s.grid}/>
            {n>=17&&<text x={x} y={y+6} textAnchor="middle">{"ABCDEF"[i]}</text>}
          </g>;
        })}
        {!valid&&<text x="0" y="-35" textAnchor="middle">Reduce A or B</text>}
      </svg>
      <p>From the right, anticlockwise · A, B, C, D, E, F</p>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide pairs":"Mark pairs"}</button>
      <button type="button" onClick={()=>change(0,179-b)}>Leave 1° for C</button>
    </div>;
  }
  if(model==="s7Rails"){
    const {left,right,apex}=railAngles(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 452 259" role="img" aria-label={"Three parallel lines and two transversals. Acute angles "+a+"° on the left and "+b+"° on the right."+(c?" The lines meet above the rails.":"")}>
        {[102,164,226].map(y=><path key={y} d={"M8 "+y+"H444m-430 -6 8 6-8 6"} className={s.axis}/>)}
        {[a,b].map((n,i)=>{
          const x=(y:number)=>226+(i?1:-1)*(y-17)/Math.tan(n*rad);
          return <g key={i}>
            <path d={"M"+x(75)+" 75L"+x(237)+" 237"} className={i?s.span:s.line}/>
            {!!c&&<path d={"M226 17L"+x(75)+" 75"} className={s.guide}/>}
            {[102,164,226].map(y=><g key={y} transform={"translate("+x(y)+" "+y+") scale("+(i?-1:1)+" 1)"}>
              <path d={"M13 0A13 13 0 0 0 "+pt(n,13)} className={i?s.span:s.line}/>
              {!!d&&<path d={"M-13 0A13 13 0 0 0 "+pt(n+180,13)} className={i?s.span:s.line}/>}
            </g>)}
          </g>;
        })}
      </svg>
      <p>Acute angles · left {a}° · right {b}°</p>
      {!!d&&<p>At each crossing · left {left.join("°, ")}° · right {right.join("°, ")}°</p>}
      {!!c&&!!d&&<p>Top angle {apex}°</p>}
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Shorten lines":"Extend lines"}</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide pairs":"Show pairs"}</button>
    </div>;
  }
  const {angles,gap}=tileRing(v);
  return <div className={s.lab}>
    <svg viewBox="-140 -140 280 280" role="img" aria-label={b+" rhombi using "+a+"° and "+c+" using "+(180-a)+"°."+(gap<0?" Drawing stops at the first overlap.":"")}>
      <circle r="64" className={s.grid}/>
      {angles.map((n,i)=>{
        const start=angles.slice(0,i).reduce((x,y)=>x+y,0);
        if(start>360)return null;
        const p=pt(start,64),q=pt(start+n,64),r=[p[0]+q[0],p[1]+q[1]];
        return <polygon key={i} points={"0,0 "+[p,r,q].join(" ")} className={start+n>360?s.other:i<b?s.line:s.span}
          style={{fill:i<b?"var(--jade)":"var(--copper)",fillOpacity:.15,strokeWidth:2}}/>;
      })}
      <circle r="4" fill="currentColor"/>
    </svg>
    <p>A = {a}° · B = {180-a}°</p>
    {gap<0&&<p>Drawing stops at the first overlap. The total counts every tile.</p>}
    <button type="button" disabled={b>=12} onClick={()=>change(1,b+1)}>Add A</button>
    <button type="button" disabled={c>=12} onClick={()=>change(2,c+1)}>Add B</button>
  </div>;
}
