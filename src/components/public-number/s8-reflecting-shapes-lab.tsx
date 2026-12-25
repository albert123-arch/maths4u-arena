import type {ActivityProps} from "@/lib/public-activities";
import {add,reflect,subtract,showPoint,times,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {fold8,mirrorLine8,type Reflecting8Model} from "@/lib/public-s8-reflecting-shapes-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

const line=(axis:number,k:number):[Point,Point]=>{
  if(axis===0)return [[k,0],[0,1]];
  if(axis===1)return [[0,k],[1,0]];
  return [[0,0],[1,axis===2?1:-1]];
};
type MapPoint=(p:Point)=>Point;
function mirror(map:MapPoint,[p,d]:[Point,Point]){
  const direction=times(d,120/Math.hypot(...d));
  return <path d={"M"+map(subtract(p,direction))+"L"+map(add(p,direction))} className={s.other}/>;
}
function marker(map:MapPoint,p:Point,image=false){
  const [x,y]=map(p);
  return image?<circle cx={x} cy={y} r="8" className={s.line}/>:<circle cx={x} cy={y} r="5" className={s.dot}/>;
}
export default function Reflecting8Lab({model,values:v,change}:ActivityProps<Reflecting8Model>){
  const [x,y,a,b,c,d]=v,p:Point=[x,y];
  if(model==="s8GuessMirror"){
    const q:Point=[a,b],m=times(add(p,q),.5),same=x===a&&y===b,caption="P "+showPoint(p)+" · P′ "+showPoint(q);
    return <div className={s.lab}>
      <p>{caption}</p>
      <CoordinateGrid points={[p,q]} label={caption+(same?". P and its image coincide.":". Join and midpoint.")}>{map=><>
        <path d={"M"+map(p)+"L"+map(q)} className={s.guide}/>
        {!!c&&!same&&mirror(map,[m,[y-b,a-x]])}
        {!!c&&!same&&marker(map,m)}
        {marker(map,p)}{marker(map,q,true)}
      </>}</CoordinateGrid>
      <button type="button" aria-pressed={!!c} onClick={()=>change(4,1-c)}>Perpendicular bisector</button>
      {same&&<p>Choose any line through P.</p>}
    </div>;
  }
  if(model==="s8FourImages"){
    const lines=[a,b,0,0],targets=lines.map((k,i)=>reflect(p,i,k));
    return <div className={s.lab}>
      <p>P {showPoint(p)} · {mirrorLine8(c,lines[c])}</p>
      <CoordinateGrid points={[p,...targets]} label={"Original "+showPoint(p)+". Images "+(d?targets.map(showPoint).join(" "):showPoint(targets[c]))}>{map=><>
        {mirror(map,line(c,lines[c]))}
        {targets.map((q,i)=>(d||i===c)?<g key={i}>
          <path d={"M"+map(p)+"L"+map(q)} className={i===c?s.line:s.guide}/>
          {marker(map,q,true)}
        </g>:null)}
        {marker(map,p)}
      </>}</CoordinateGrid>
      <button type="button" onClick={()=>change(4,(c+1)%4)}>Next mirror</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(5,1-d)}>All images</button>
    </div>;
  }
  const {original,image,name,feet}=fold8(v);
  return <div className={s.lab}>
    <p>A {showPoint(p)} · reflect in {name}</p>
    <CoordinateGrid points={[...original,...image]} label={"Mirror "+name+". Original "+original.map(showPoint).join(" ")+(d?". Image "+image.map(showPoint).join(" "):"")}>{map=><>
      {mirror(map,line(a,b))}
      <polygon points={original.map(map).join(" ")} className={s.axis}/>
      {!!d&&<polygon points={image.map(map).join(" ")} className={s.line}/>}
      {original.map((q,i)=><g key={i}>
        <path d={"M"+map(q)+"L"+map(d?image[i]:feet[i])} className={s.guide}/>
        {marker(map,q)}{!!d&&marker(map,image[i],true)}
      </g>)}
    </>}</CoordinateGrid>
    <button type="button" aria-pressed={!!d} onClick={()=>change(5,1-d)}>Reveal reflection</button>
    <button type="button" onClick={()=>change(2,(a+1)%4)}>Next mirror</button>
  </div>;
}
