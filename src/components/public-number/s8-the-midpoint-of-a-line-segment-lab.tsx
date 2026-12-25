import type {ActivityProps} from "@/lib/public-activities";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {halfStep8,diagonals8,sides8,type MidpointSegment8Model} from "@/lib/public-s8-the-midpoint-of-a-line-segment-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

function dot([x,y]:Point,i:number,style=s.point){
  return <circle key={i} cx={x} cy={y} r="6" className={style}/>;
}
export default function MidpointSegment8Lab({model,values:v,change}:ActivityProps<MidpointSegment8Model>){
  if(model==="s8ThreeSides"){
    const {vertices,mids,flat}=sides8(v),caption=(flat?"Collinear · ":"")+"A, B, C · "+vertices.map(showPoint).join(" ");
    return <div className={s.lab}>
      <p>{caption}</p>
      <CoordinateGrid points={vertices} label={caption+". Side midpoints in order "+mids.map(showPoint).join(" ")}>{map=><>
        <polygon points={vertices.map(map).join(" ")} className={s.axis}/>
        {!!v[6]&&<polygon points={mids.map(map).join(" ")} className={s.line}/>}
        {mids.map((p,i)=>dot(map(p),i))}
      </>}</CoordinateGrid>
      <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Join halfway points</button>
    </div>;
  }
  if(model==="s8TestDiagonals"){
    const {vertices,first,second,same}=diagonals8(v),caption="A, B, C, D · "+vertices.map(showPoint).join(" ");
    return <div className={s.lab}>
      <p>{caption}</p>
      <CoordinateGrid points={vertices} label={caption+". Diagonal midpoints "+showPoint(first)+" and "+showPoint(second)}>{map=><>
        <polygon points={vertices.map(map).join(" ")} className={s.axis}/>
        <path d={"M"+map(vertices[0])+"L"+map(vertices[2])} className={s.line}/>
        <path d={"M"+map(vertices[1])+"L"+map(vertices[3])} className={s.other}/>
        {dot(map(first),0,s.partner)}{same?<circle cx={map(second)[0]} cy={map(second)[1]} r="10" className={s.span}/>:dot(map(second),1)}
      </>}</CoordinateGrid>
      <button type="button" onClick={()=>change(6,v[6]?0:1)}>Shift C horizontally</button>
    </div>;
  }
  const recover=model==="s8RecoverEnd",{p,q,m}=halfStep8(v,recover),mode=v[4],showEnd=!recover||!!mode,showMiddle=recover||!!mode;
  const caption="A "+showPoint(p)+(recover?" · M "+showPoint(m):" · B "+showPoint(q));
  return <div className={s.lab}>
    <p>{caption}</p>
    <CoordinateGrid points={[p,q,m]} label={caption+(showEnd&&recover?" · B "+showPoint(q):"")+(showMiddle&&!recover?" · M "+showPoint(m):"")}>{map=><>
      <path d={"M"+map(p)+"L"+map(showEnd?q:m)} className={s.axis}/>
      {mode===1&&<path d={"M"+map(p)+"L"+map([m[0],p[1]])+"L"+map(m)+"L"+map([q[0],m[1]])+"L"+map(q)} className={s.other}/>}
      {mode===2&&<path d={"M"+map([0,m[1]])+"L"+map(m)+"L"+map([m[0],0])} className={s.guide}/>}
      {dot(map(p),0,s.partner)}{showEnd&&dot(map(q),1,s.partner)}{showMiddle&&dot(map(m),2)}
    </>}</CoordinateGrid>
    {recover?<button type="button" aria-pressed={!!mode} onClick={()=>change(4,1-mode)}>Reveal endpoint</button>:
      ["By eye","Equal steps","Coordinate means"].map((name,i)=><button key={name} type="button" aria-pressed={mode===i} onClick={()=>change(4,i)}>{name}</button>)}
  </div>;
}
