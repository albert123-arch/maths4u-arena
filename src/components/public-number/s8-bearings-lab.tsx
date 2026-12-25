import type {ActivityProps} from "@/lib/public-activities";
import {waypoint8,type BearingsStage8Model} from "@/lib/public-s8-bearings-tools";
import {bearingText,compassPoint} from "@/lib/public-scale-drawings-tools";
import s from "./curve-plane.module.css";

function arc(start:number,angle:number,clockwise:boolean,r:number){
  if(!angle)return null;
  const p=compassPoint(start,r),q=compassPoint(start+(clockwise?angle:-angle),r);
  return <path className={s.span} d={"M"+p.x+" "+p.y+" A"+r+" "+r+" 0 "+(angle>180?1:0)+" "+(clockwise?1:0)+" "+q.x+" "+q.y}/>;
}
function rose(){
  return <g>
    {Array.from({length:72},(_,i)=><path key={i} transform={"rotate("+5*i+")"} d={"M0 -138V"+(i%6? -132:-125)} className={i%2?s.grid:s.axis}/>)}
    <path d="M0 136V-134M-135 0H135" className={s.guide}/>
    <path d="M0 -138l-6 12h12Z" fill="currentColor"/>
    <text textAnchor="middle" y="-146">N</text><text x="147" y="6">E</text>
    <text x="-166" y="6">W</text><text y="158" textAnchor="middle">S</text>
  </g>;
}
export default function BearingsStage8Lab({model,values:v,change}:ActivityProps<BearingsStage8Model>){
  const [a,b,c,d]=v;
  if(model==="s8LakeSurvey"){
    const r=b*12;
    return <div className={s.lab}>
      <svg role="img" viewBox="-180 -167 360 363" aria-label={"From the pier "+b+" cm on bearing "+bearingText(a)+". Each centimetre represents "+c+" km."}>
        {rose()}
        {!!d&&<circle r={r} className={s.other}/>}
        {arc(0,a,true,Math.min(55,r*.7))}
        <g transform={"rotate("+a+")"}>
          <path d={"M0 0V-"+r} className={s.line}/>
          {Array.from({length:Math.floor(b)},(_,i)=><path key={i} d={"M-4 -"+12*(i+1)+"h8"} className={s.axis}/>)}
          <circle cy={-r} r="6" className={s.partner}/>
        </g>
        <circle r="5" className={s.point}/>
        <text y="187" textAnchor="middle">{b} cm · 1 cm represents {c} km</text>
      </svg>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Distance circle</button>
      <button type="button" onClick={()=>change(0,(a+90)%360)}>Quarter turn</button>
    </div>;
  }
  const {end}=waypoint8(v);
  return <div className={s.lab}>
    <svg role="img" viewBox="-180 -167 360 340" aria-label={"Arrive on "+bearingText(a)+", turn "+b+" degrees "+(c?"right":"left")}>
      {rose()}
      <g transform={"rotate("+a+")"}>
        <path d="M0 115V0" className={s.axis}/><path d="M0 44l-7 15h14Z" fill="currentColor"/>
        <path d="M0 0V-120" className={s.guide}/>
        {!!d&&<path d="M0 0V108M-7 96l7 14 7-14" className={s.span}/>}
      </g>
      {arc(a,b,!!c,65)}
      <g transform={"rotate("+end+")"}>
        <path d="M0 0V-115M-8 -102l8 -14 8 14" className={s.line}/>
      </g>
      <circle r="5" className={s.partner}/>
    </svg>
    <p>Arrive {bearingText(a)} · turn {b}° {c?"right":"left"}</p>
    <button type="button" onClick={()=>change(2,1-c)}>Switch turn</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Back to start</button>
  </div>;
}
