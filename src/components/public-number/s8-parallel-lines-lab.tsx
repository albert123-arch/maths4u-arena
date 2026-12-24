import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {railPairs,railReading,type ParallelAnglesModel} from "@/lib/public-s8-parallel-lines-tools";

function point(deg:number,r:number){
  const a=deg*Math.PI/180;
  return [r*Math.cos(a),-r*Math.sin(a)];
}

export default function ParallelAnglesLab({values:v,change}:ActivityProps<ParallelAnglesModel>){
  const [a,e,turn,pair]=v,{x,y,parallel}=railReading(v),rotation=turn*90;
  const label=(name:string,[cx,cy]:number[],marked=false)=>
    <text textAnchor="middle" transform={"translate("+cx+" "+cy+") rotate("+(-rotation)+")"} y={6}
      style={marked?{fill:"var(--copper)",fontSize:21}:undefined}>{name}</text>;
  return <div className={s.lab}>
    <svg role="img" viewBox="-218 -218 436 436"
      aria-label={"P, U, V, Q lie on a straight line. XUY crosses at U and LVM at V. At U, a, b, c, d run anticlockwise from UY. At V, e, f, g, h run anticlockwise from VM. Highlighted "+x+" and "+y+". "+(parallel?"Matching parallel marks.":"No parallel marks.")}>
      <g transform={"rotate("+rotation+")"}>
        <path className={s.axis} d="M0 -184V184"/>
        {label("P",[0,-201])}{label("Q",[0,201])}
        {[a,e].map((w,i)=>{
          const ray=90-w,letters=i?"efgh":"abcd";
          return <g key={i} transform={"translate(0 "+(i?107:-107)+")"}>
            <g transform={"rotate("+(-ray)+")"}>
              <path className={s.line} d="M-108 0H108"/>
              {parallel&&<path className={s.line} d="M79 -8l12 8 -12 8"/>}
            </g>
            {label(i?"L":"X",point(ray,-126))}{label(i?"M":"Y",point(ray,126))}
            {[ray,90,ray+180,270].map((start,j)=>{
              const width=j%2?180-w:w,letter=letters[j],on=x===letter||y===letter;
              return <g key={j}>
                {on&&<path className={s.span} d={"M"+point(start,35)+"A35 35 0 0 0 "+point(start+width,35)}/>}
                {label(letter,point(start+width/2,54),on)}
              </g>;
            })}
            {label(i?"V":"U",point(w<=90?180-w/2:270-w/2,20))}
          </g>;
        })}
      </g>
    </svg>
    <p>Choose a pair of angles</p>
    {railPairs.map(([m,n],i)=><button key={i} type="button" aria-pressed={pair===i} onClick={()=>change(3,i)}>{m+" and "+n}</button>)}
    <div>
      <button type="button" onClick={()=>change(2,(turn+1)%4)}>Turn 90°</button>
      <button type="button" onClick={()=>change(1,a)}>Make parallel</button>
    </div>
  </div>;
}
