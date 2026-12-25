import type {ActivityProps} from "@/lib/public-activities";
import {showPoint,subtract,times,add} from "@/lib/public-simple-plane-transformations-tools";
import {expansion8,type EnlargeShapes8Model} from "@/lib/public-s8-enlarging-shapes-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function EnlargeShapes8Lab({model,values:v,change}:ActivityProps<EnlargeShapes8Model>){
  const [x,y,u,w,k,shape,rays]=v;
  if(model==="s8ScaleTest"){
    const unit=Math.min(320/(x+u),143/Math.max(y,w));
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 420 218" aria-label={"Compare a "+x+" by "+y+" rectangle and a "+u+" by "+w+" rectangle on the same scale."}>
        {[[x,y],[u,w]].map(([a,b],i)=><g key={i} transform={"translate("+(i?80+x*unit:38)+" 175)"}>
          <rect y={-b*unit} width={a*unit} height={b*unit} className={i?s.line:s.axis}/>
          <text textAnchor="middle" x={a*unit/2} y="25">{a}</text>
          <text textAnchor="end" x="-6" y={-b*unit/2+5}>{b}</text>
        </g>)}
      </svg>
    </div>;
  }
  const find=model==="s8CentreRays",g=expansion8(v,find),{original,image,centre}=g;
  const caption="A "+showPoint(original[0])+" · "+(find?"A′ "+showPoint([u,w]):"centre "+showPoint(centre))+" · factor "+k;
  return <div className={s.lab}>
    <p>{caption}</p>
    <CoordinateGrid points={[centre,...original,...image]} label={caption+". "+(rays?"Rays through matching corners.":"Rays hidden.")}>{map=><>
      {!!rays&&image.map((p,i)=><path key={i} d={"M"+map(centre)+"L"+map(p)} className={s.guide}/>)}
      <polygon points={original.map(map).join(" ")} className={s.axis}/>
      <polygon points={image.map(map).join(" ")} className={s.line}/>
      {!!rays&&Array.from({length:k-1},(_,i)=>{
        const p=map(add(centre,times(subtract(original[0],centre),i+1)));
        return <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="currentColor"/>;
      })}
      <circle cx={map(original[0])[0]} cy={map(original[0])[1]} r="5" className={s.dot}/>
      <circle cx={map(image[0])[0]} cy={map(image[0])[1]} r="6" className={s.partner}/>
      {(!find||!!rays)&&<circle cx={map(centre)[0]} cy={map(centre)[1]} r="9" className={s.span}/>}
    </>}</CoordinateGrid>
    <button type="button" aria-pressed={!!rays} onClick={()=>change(6,1-rays)}>Show rays</button>
    <button type="button" onClick={()=>change(5,(shape+1)%4)}>Change shape</button>
  </div>;
}
