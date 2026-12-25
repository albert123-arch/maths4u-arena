import type {ActivityProps} from "@/lib/public-activities";
import {tileDesign9,tileRatio9,type ShorterSide9Model} from "@/lib/public-s9-a-shorter-side-tools";
import s from "./curve-plane.module.css";

export default function ShorterSide9Lab({model,values:v,change}:ActivityProps<ShorterSide9Model>){
  const [x,y,z,show,area]=v;
  if(model==="s9RatioTile"){
    const {width,height}=tileRatio9(v),f=Math.min(306/width,199/height),w=width*f,h=height*f;
    return <div className={s.lab}>
      <svg viewBox="0 0 420 273" role="img" aria-label={"Rectangle with sides in ratio "+x+" to "+y+" and diagonal "+z}>
        <g transform={"translate("+(210-w/2)+" "+(125-h/2)+")"}>
          <rect className={s.line} width={w} height={h}/>
          <path className={s.span} d={"M0 0L"+w+" "+h}/>
          {Array.from({length:x-1},(_,i)=><path key={i} d={"M"+(i+1)*w/x+" "+h+"v9"} className={s.axis}/>)}
          {Array.from({length:y-1},(_,i)=><path key={i} d={"M0 "+(i+1)*h/y+"h-9"} className={s.axis}/>)}
          <text x={w/2} y={h+30} textAnchor="middle">{x} parts</text>
          <text x="-18" y={h/2} textAnchor="end">{y}</text>
        </g>
      </svg>
      <p>Diagonal {z}{show?" · width "+width.toFixed(2)+" · height "+height.toFixed(2)+" (2 d.p.)":""}</p>
      <button type="button" onClick={()=>change(2,z*2)} disabled={z>32}>Double diagonal</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Show lengths</button>
    </div>;
  }
  const {valid,left,right}=tileDesign9(v);
  return <div className={s.lab}>
    <svg viewBox="0 0 430 246" role="img" aria-label={"Common diagonal "+x+". Widths "+y+" and "+z+(valid?". Same drawing scale.":". One or both rectangles impossible.")}>
      {[y,z].map((a,i)=>{
        const h=Math.sqrt(Math.max(0,i?right:left)),k=164/Math.max(x,y,z),w=k*a;
        return <g key={i} transform={"translate("+(109+i*212)+" 192)"}>
          {!!h&&<rect x={-w/2} y={-h*k} width={w} height={h*k} className={s.line}/>}
          {!!show&&h>0&&<path d={"M"+(-w/2)+" 0l"+w+" "+(-h*k)} className={s.span}/>}
          {!h&&<text y="-83" textAnchor="middle">Impossible</text>}
          <text textAnchor="middle" y="31">{i?"B":"A"} · width {a}</text>
        </g>;
      })}
    </svg>
    {!!area&&valid&&<p>Areas (2 d.p.) · A {(y*Math.sqrt(left)).toFixed(2)} · B {(z*Math.sqrt(right)).toFixed(2)}</p>}
    <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Show diagonals</button>
    <button type="button" aria-pressed={!!area} onClick={()=>change(4,1-area)}>Compare areas</button>
    <button type="button" onClick={()=>change(2,y)}>Match widths</button>
  </div>;
}
