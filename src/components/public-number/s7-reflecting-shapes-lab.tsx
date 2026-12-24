import type {ActivityProps} from "@/lib/public-activities";
import {mirrorAcross,type AxisMirrorModel} from "@/lib/public-s7-reflecting-shapes-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import s from "./curve-plane.module.css";

export default function AxisMirrorLab({values:v,change}:ActivityProps<AxisMirrorModel>){
  const {object,image,p,q,index,gap}=mirrorAcross(v);
  const axis=v[2],show=v[5],letter="ABCDEFG"[index];
  const limit=Math.max(6,...object.flat().map(Math.abs))+1,unit=154/limit;
  const grid=Array.from({length:2*limit+1},(_,i)=>i-limit);
  const x=([a]:Point)=>180+unit*a,y=([,b]:Point)=>180-unit*b;
  const poly=(points:Point[])=>points.map(r=>x(r)+","+y(r)).join(" ");
  const foot:Point=axis?[0,p[1]]:[p[0],0];
  return <div className={s.lab}>
    <p>Mirror · {axis?"y":"x"}-axis · {letter} {showPoint(p)}</p>
    <svg viewBox="0 0 360 360" role="img" aria-label={"Original "+object.map(showPoint).join(", ")+(show?". Image "+image.map(showPoint).join(", "):". Predict the image.")}>
      {grid.map(i=><g key={i}>
        <path d={"M"+(180+i*unit)+" 26v308M26 "+(180+i*unit)+"h308"} className={s.grid}/>
        {i%2===0&&<>
          <text x={180+i*unit} y="353" textAnchor="middle" style={{fontSize:13}}>{i}</text>
          <text x="23" y={185-i*unit} textAnchor="end" style={{fontSize:13}}>{i}</text>
        </>}
      </g>)}
      <path d="M26 180H334M180 26V334" className={s.axis}/>
      <path d={axis?"M180 26V334":"M26 180H334"} className={s.axis} style={{strokeWidth:4}}/>
      <text x="341" y="185">x</text><text x="180" y="18" textAnchor="middle">y</text>
      {object.length>1&&<polygon points={poly(object)} className={s.line}/>}
      {show===1&&image.length>1&&<polygon points={poly(image)} className={s.other}/>}
      <line x1={x(p)} y1={y(p)} x2={x(show?q:foot)} y2={y(show?q:foot)} className={s.guide}/>
      <circle cx={x(p)} cy={y(p)} r="6" className={s.partner}/>
      {show===1&&<rect x={x(q)-8} y={y(q)-8} width="16" height="16" className={s.span}/>}
    </svg>
    <p>Circle · {letter} {showPoint(p)}{show?" · square "+letter+"′ "+showPoint(q):""}</p>
    {show===1&&<p>{gap?"Gap on each side · "+gap:"This vertex lies on the mirror."}</p>}
    <button type="button" onClick={()=>change(5,1-show)}>{show?"Hide image":"Show image"}</button>
    <button type="button" onClick={()=>change(2,1-axis)}>Switch mirror</button>
    {object.length>1&&<button type="button" onClick={()=>change(4,(index+1)%object.length+1)}>Next vertex</button>}
  </div>;
}
