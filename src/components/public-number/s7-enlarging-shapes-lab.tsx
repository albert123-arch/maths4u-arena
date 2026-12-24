import type {ActivityProps} from "@/lib/public-activities";
import {compareFrame,fromCentre,type ScaleShapesModel} from "@/lib/public-s7-enlarging-shapes-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import s from "./curve-plane.module.css";

export default function ScaleShapesLab({model,values:v,change}:ActivityProps<ScaleShapesModel>){
  const [a,b,k,extra,show]=v;
  if(model==="s7FrameCheck"){
    const r=compareFrame(v),u=Math.min(300/(a+r.width),178/r.height);
    const x=36+u*a;
    return <div className={s.lab}>
      <svg viewBox="0 0 360 238" role="img" aria-label={"Original "+a+" by "+b+". Proposed "+r.width+" by "+r.height}>
        <rect x="12" y={195-u*b} width={u*a} height={u*b} className={s.line}/>
        <rect x={x} y={195-u*r.height} width={u*r.width} height={u*r.height} className={s.span}/>
        {show===1&&<rect x={x} y={195-u*b*k} width={u*r.width} height={u*b*k} className={s.guide}/>}
        <text x="12" y="224">Original · {a} × {b}</text><text x="348" y="224" textAnchor="end">Trial · {r.width} × {r.height}</text>
      </svg>
      {show===1&&<p>Target · {a*k} × {b*k} · perimeter {k*r.before}</p>}
      <button type="button" onClick={()=>change(4,1-show)}>{show?"Hide target":"Show target"}</button>
      <button type="button" onClick={()=>change(3,extra?0:1)}>{extra?"Repair height":"Add one unit"}</button>
    </div>;
  }
  const {centre,corners,image}=fromCentre(v);
  const xs=[...image,centre].map(p=>p[0]),ys=[...image,centre].map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
  const unit=Math.min(36,308/Math.max(1,right-left),230/Math.max(1,top-bottom));
  const X=(p:Point)=>180+unit*(p[0]-(left+right)/2);
  const Y=(p:Point)=>140-unit*(p[1]-(bottom+top)/2);
  const outline=(points:Point[])=>points.map(p=>X(p)+","+Y(p)).join(" ");
  return <div className={s.lab}>
    <p>Centre {showPoint(centre)} · factor {v[4]}</p>
    <svg viewBox="0 0 360 280" role="img" aria-label={"Centre "+showPoint(centre)+". Original "+corners.map(showPoint).join(", ")+". Image "+image.map(showPoint).join(", ")}>
      {v[6]===1&&image.map((p,i)=><line key={i} x1={X(centre)} y1={Y(centre)} x2={X(p)} y2={Y(p)} className={s.guide}/>)}
      {image.length>1&&<>
        <polygon points={outline(corners)} className={s.line}/>
        <polygon points={outline(image)} className={s.other}/>
      </>}
      <circle cx={X(corners[0])} cy={Y(corners[0])} r="6" className={s.partner}/>
      <rect x={X(image[0])-8} y={Y(image[0])-8} width="16" height="16" className={s.span}/>
      <path d={"M"+(X(centre)-7)+" "+Y(centre)+"h14m-7 -7v14"} className={s.axis}/>
    </svg>
    <table><caption>Matching points</caption><thead><tr><th>Point</th><th>Original</th><th>Image</th></tr></thead>
      <tbody>{corners.map((p,i)=><tr key={i}><th scope="row">{"ABCDE"[i]}</th><td>{showPoint(p)}</td><td>{showPoint(image[i])}</td></tr>)}</tbody>
    </table>
    <button type="button" onClick={()=>change(6,1-v[6])}>{v[6]?"Hide rays":"Show rays"}</button>
    <button type="button" onClick={()=>change(4,v[4]===1?2:1)}>{v[4]===1?"Double lengths":"Factor one"}</button>
  </div>;
}
