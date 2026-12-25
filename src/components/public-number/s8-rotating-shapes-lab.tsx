import type {ActivityProps} from "@/lib/public-activities";
import {add,subtract,showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {hunt8,sweep8,rotate8,type Rotating8Model} from "@/lib/public-s8-rotating-shapes-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

function path8(map:(p:Point)=>Point,start:Point,o:Point,a:number){
  const n=Math.max(1,Math.ceil(Math.abs(a)/4));
  return Array.from({length:n+1},(_,i)=>map(rotate8(start,o,a*i/n))).join(" ");
}
export default function Rotating8Lab({model,values:v,change}:ActivityProps<Rotating8Model>){
  if(model==="s8RotationHunt"){
    const {p,q,centre,mid,angle}=hunt8(v),shown=!!v[5],caption="A "+showPoint(p)+" · A′ "+showPoint(q);
    const [a,b]=subtract(q,p),r=Math.hypot(a,b),axis:Point=r?[120*b/r,-120*a/r]:[0,0];
    return <div className={s.lab}>
      <p>{caption}</p>
      <CoordinateGrid points={[p,q,centre,add(centre,[r/2,r/2]),subtract(centre,[r/2,r/2]),rotate8(p,centre,angle/2)]} label={caption+(shown?" · centre "+showPoint(centre):"")}>{map=><>
        <path d={"M"+map(p)+"L"+map(q)} className={s.axis}/>
        {shown&&<>
          {!!r&&<path d={"M"+map(add(mid,axis))+"L"+map(subtract(mid,axis))} className={s.guide}/>}
          <path d={"M"+map(p)+"L"+map(centre)+"L"+map(q)} className={s.other}/>
          <polyline points={path8(map,p,centre,angle)} className={s.line}/>
          <circle cx={map(centre)[0]} cy={map(centre)[1]} r="9" className={s.axis}/>
        </>}
        <circle cx={map(p)[0]} cy={map(p)[1]} r="6" className={s.point}/>
        <circle cx={map(q)[0]} cy={map(q)[1]} r="5" className={s.partner}/>
      </>}</CoordinateGrid>
      {["90° left","90° right","180°"].map((name,i)=><button key={i} type="button" aria-pressed={v[4]===i} onClick={()=>change(4,i)}>{name}</button>)}
      <button type="button" aria-pressed={shown} onClick={()=>change(5,1-v[5])}>Reveal pin</button>
    </div>;
  }
  const {start,image,centre,radius,angle,rounded}=sweep8(v),extent:Point=[radius,radius];
  const caption="Pin "+showPoint(centre)+" · "+Math.abs(angle)+"° "+(v[5]?"clockwise":"anticlockwise");
  return <div className={s.lab}>
    <p>{caption}</p>
    <CoordinateGrid points={[add(centre,extent),subtract(centre,extent)]} label={caption+". A "+showPoint(start[0])+" turns to "+showPoint(rounded)}>{map=><>
      <polygon points={start.map(map).join(" ")} className={s.axis}/>
      <polygon points={image.map(map).join(" ")} className={s.line}/>
      <path d={"M"+map(start[0])+"L"+map(centre)+"L"+map(image[0])} className={s.guide}/>
      <polyline points={path8(map,start[0],centre,angle)} className={s.other}/>
      <circle cx={map(start[0])[0]} cy={map(start[0])[1]} r="6" className={s.point}/>
      <circle cx={map(image[0])[0]} cy={map(image[0])[1]} r="5" className={s.partner}/>
      <circle cx={map(centre)[0]} cy={map(centre)[1]} r="9" className={s.axis}/>
    </>}</CoordinateGrid>
    {[0,90,180,270].map(a=><button type="button" key={a} aria-pressed={v[4]===a} onClick={()=>change(4,a)}>{a}°</button>)}
    <button type="button" onClick={()=>change(5,1-v[5])}>Reverse direction</button>
    {v[4]%90!==0&&<p>Coordinates shown to at most two decimal places.</p>}
  </div>;
}
