import type {ActivityProps} from "@/lib/public-activities";
import {discArray9,spiral9,type DiscsFrames9Model} from "@/lib/public-s9-discs-frames-and-rings-tools";
import s from "./curve-plane.module.css";

export default function DiscsFrames9Lab({model,values:v,change}:ActivityProps<DiscsFrames9Model>){
  const [a,b,c,d,show]=v;
  if(model==="s9DiscArray"){
    const {radius,height,area,gap}=discArray9(v),k=Math.min(374/b,243/c);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 420 270" aria-label={b+" columns by "+c+" rows of discs in a tray of width "+a+". One per square."}>
        <g transform={"translate("+(210-b*k/2)+" "+(135-c*k/2)+")"}>
          <rect width={b*k} height={c*k} fill="var(--copper)" fillOpacity=".17" stroke="currentColor"/>
          {Array.from({length:b*c},(_,i)=><g key={i} transform={"translate("+i%b*k+" "+Math.floor(i/b)*k+")"}>
            {!!d&&<rect className={s.grid} width={k} height={k}/>}
            <circle cx={k/2} cy={k/2} r={k/2} stroke="currentColor" fill="var(--jade)" fillOpacity=".29"/>
          </g>)}
        </g>
      </svg>
      <p>Radius {radius.toFixed(3)} · height {height.toFixed(3)} (3 d.p.)</p>
      {!!show&&<p>Covered {area.toFixed(2)} · empty {gap.toFixed(2)} (2 d.p.)</p>}
      <button type="button" onClick={()=>change(2,b)}>Square tray</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Show cells</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(4,1-show)}>Show areas</button>
    </div>;
  }
  const {parts,coefficient}=spiral9(v),scale=126/(a*b),left=Math.min(0,...parts.map(x=>x.end)),right=Math.max(0,...parts.map(x=>x.end));
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 420 284" aria-label={"Alternating semicircles with successive radii "+parts.map(x=>x.r).join(", ")}>
      <g transform={"translate("+(210-scale*(left+right)/2)+" 142)"}>
        {parts.map(({start,end,r},i)=><g key={i}>
          {!!c&&<path d={"M"+start*scale+" 0H"+end*scale} className={s.grid}/>}
          <path className={i===b-1?s.span:s.line} d={"M"+start*scale+" 0a"+r*scale+" "+r*scale+" 0 0 1 "+(end-start)*scale+" 0"}/>
        </g>)}
        <circle r="5" className={s.point}/>
      </g>
    </svg>
    <p>Radii · {parts.map(x=>x.r).join(", ")}{d?" · total arc length "+coefficient+"π":""}</p>
    <button type="button" disabled={b===8} onClick={()=>change(1,b+1)}>Next arc</button>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Show diameters</button>
    <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Running length</button>
  </div>;
}
