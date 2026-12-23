import type {ActivityProps} from "@/lib/public-activities";
import {add,times,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {geometry,pair,paths,segments,split,type VectorsModel} from "@/lib/public-vectors-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

const O:Point=[0,0];
type MapPoint=(p:Point)=>Point;
function Arrow({map,p,q,style=s.line}:{map:MapPoint;p:Point;q:Point;style?:string}){
  const [x,y]=map(p),[u,w]=map(q),a=Math.atan2(w-y,u-x),r=Math.min(10,Math.hypot(w-y,u-x)*.32);
  if(!r)return <circle cx={x} cy={y} r="5" className={s.dot}/>;
  return <g className={style} style={{strokeDasharray:"none"}}>
    <line x1={x} y1={y} x2={u} y2={w}/>
    <path d={`M${u-r*Math.cos(a-.48)} ${w-r*Math.sin(a-.48)}L${u} ${w}L${u-r*Math.cos(a+.48)} ${w-r*Math.sin(a+.48)}`}/>
  </g>;
}
export default function VectorsLab({model,values:v,change}:ActivityProps<VectorsModel>){
  const [a,b,c,d,e,f]=v,u:Point=[a,b],w:Point=[c,d];
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  const buttons=(i:number,labels:string[],values?:number[])=>labels.map((label,j)=>{
    const t=values?.[j]??j;
    return <button key={label} type="button" aria-pressed={v[i]===t} onClick={()=>change(i,t)}>{label}</button>;
  });
  if(model==="dvProof"||model==="dvRatio"){
    const {A,B,C,U,V,M,G}=geometry(v),ratio=model==="dvRatio",mode=ratio?-1:e;
    const P=ratio?split(v).P:mode===2?G:M;
    const rows:[string,Point][]=ratio?[["P",P]]:mode===1?[["C",C],["M",M]]:mode===0?[["U",U],["V",V]]:[["U",U],["V",V],["M",M],["G",G]];
    const description=ratio?"AP : PB = "+e+" : "+f:mode===1?"C = A + B in position coordinates. M bisects AB and OC.":mode===0?"U and V are midpoints of OA and OB.":"U, V and M bisect OA, OB and AB. The medians meet at G.";
    return <div className={s.lab}>
      <p>O (0, 0) · A {pair(A)} · B {pair(B)}</p><p>{description}</p>
      <CoordinateGrid points={mode===1?[A,B,C]:[A,B]} label={description+" A "+pair(A)+" and B "+pair(B)}>
        {map=><>
          <Arrow map={map} p={O} q={A}/><Arrow map={map} p={O} q={B}/>
          <polyline points={[A,B].map(map).join(" ")} className={s.guide}/>
          {ratio?<><Arrow map={map} p={A} q={P} style={s.span}/><Arrow map={map} p={O} q={P} style={s.axis}/></>:
            mode===0?<Arrow map={map} p={U} q={V} style={s.span}/>:mode===1?<>
              <polyline points={[A,C,B].map(map).join(" ")} className={s.line}/><polyline points={[O,C].map(map).join(" ")} className={s.span}/>
            </>:[[O,M],[A,V],[B,U]].map((pts,i)=><polyline key={i} points={pts.map(map).join(" ")} className={s.span}/>)}
          {rows.map(([label,t])=><circle key={label} cx={map(t)[0]} cy={map(t)[1]} r="5" className={s.point}/>)}
        </>}
      </CoordinateGrid>
      <p>{rows.map(([label,t])=>label+" "+pair(t)).join(" · ")}</p>
      {ratio?<p>Coordinates to 4 decimal places where needed.</p>:<>
        {a*d===b*c&&<p>O, A and B are collinear. Move a point to form a triangle.</p>}
        {buttons(4,["Midpoints","Diagonals","Medians"])}
      </>}
    </div>;
  }
  if(model==="dvPath"){
    const {p,q,first,last,sum}=paths(v);
    return <div className={s.lab}>
      <p>u {pair(u)} · v {pair(w)} · {e}u + ({f})v</p>
      <CoordinateGrid points={[p,q,sum]} label={"From O via "+pair(first)+" to "+pair(sum)}>
        {map=><>
          <polyline points={[O,last,sum].map(map).join(" ")} className={s.guide}/>
          <Arrow map={map} p={O} q={first}/><Arrow map={map} p={first} q={sum} style={s.span}/>
          <Arrow map={map} p={O} q={sum} style={s.axis}/>
        </>}
      </CoordinateGrid>
      <p>O → {pair(first)} → {pair(sum)}</p>
      {toggle(6,"Swap steps")}{buttons(5,["Add v","Subtract v"],[1,-1])}
    </div>;
  }
  if(model==="dvScale"){
    const tip=times(u,c),n=Math.floor(Math.abs(c));
    return <div className={s.lab}>
      <p>Original {pair(u)} · scale {c}</p>
      <CoordinateGrid points={[u,tip]} label={"Multiply "+pair(u)+" by "+c}>
        {map=><>
          <Arrow map={map} p={O} q={u}/><Arrow map={map} p={O} q={tip} style={s.span}/>
          <circle cx={map(u)[0]} cy={map(u)[1]} r="7" className={s.line}/>
          {!!d&&Array.from({length:n},(_,i)=>map(times(u,(i+1)*Math.sign(c)))).map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" className={s.dot}/>)}
        </>}
      </CoordinateGrid>
      {toggle(3,"Mark blocks")}{buttons(2,["Reverse","Halve","Double"],[-1,.5,2])}
    </div>;
  }
  if(model==="dvCircle"){
    const end=add(u,w),edge:Point=[e,e];
    return <div className={s.lab}>
      <p>Centre {pair(u)} · radius {e} · shift {pair(w)}</p>
      <CoordinateGrid points={[u,end].flatMap(t=>[add(t,edge),add(t,times(edge,-1))])} label={"Two circles of radius "+e+" with centre shift "+pair(w)}>
        {(map,unit)=><>
          {[u,end].map((p,i)=><circle key={i} cx={map(p)[0]} cy={map(p)[1]} r={unit*e} className={i?s.other:s.line}/>)}
          <Arrow map={map} p={u} q={end} style={s.axis}/><Arrow map={map} p={add(u,[e,0])} q={add(end,[e,0])} style={s.span}/>
        </>}
      </CoordinateGrid>
    </div>;
  }
  const length=model==="dvLength",{start,end}=length?{start:u,end:add(u,w)}:segments(v);
  const elbow:Point=[end[0],start[1]];
  return <div className={s.lab}>
    <p>{length?"Start ":e?"B ":"A "}{pair(start)} → {length?"End ":e?"A ":"B "}{pair(end)}</p>
    <CoordinateGrid points={[start,end]} label={"Directed segment from "+pair(start)+" to "+pair(end)}>
      {map=><>
        {(!length||!!e)&&<polyline points={[start,elbow,end].map(map).join(" ")} className={s.other}/>}
        <circle cx={map(start)[0]} cy={map(start)[1]} r="5" className={s.dot}/><Arrow map={map} p={start} q={end}/>
      </>}
    </CoordinateGrid>
    {length&&!!e&&<p>Legs {Math.abs(c)} and {Math.abs(d)}</p>}
    {toggle(4,length?"Right triangle":"Reverse arrow")}
  </div>;
}
