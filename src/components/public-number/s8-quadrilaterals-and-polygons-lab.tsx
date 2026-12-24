import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type PolygonFamilies8Model,folds,familyPath,makePolyhedron} from "@/lib/public-s8-quadrilaterals-and-polygons-tools";
import {fitQuad} from "@/lib/public-quads-tools";
import {SolidTurn} from "./solid-turn";

const boxes:[string,number,number,number][]=[
  ["Quadrilateral",230,19,160],["Kite",55,79,78],["Trapezium",179,79,120],["Parallelogram",355,79,176],
  ["Rectangle",260,142,121],["Rhombus",393,142,114],["Square",331,205,108],["Isosceles trapezium",100,175,186]
];
const branches=[[0,1],[0,2],[0,3],[3,4],[3,5],[4,6],[5,6],[2,7]];
function Tree({id,clues,reveal}:{id:number;clues:number;reveal:number}){
  const {parents,shape,pairs,same,right}=familyPath(id);
  const points=fitQuad(shape).map(([x,y])=>[x*.48-14,y*.48-4].join(",")).join(" ");
  const active=(i:number)=>!!reveal&&(i===0||parents.includes(boxes[i][0]));
  const info=[pairs+" parallel "+(pairs===1?"pair":"pairs"),same?"Four equal sides":"Sides vary in length",right?"Four right angles":"Under four right angles"];
  return <svg role="img" aria-label={"Card "+id+". "+info.slice(0,clues).join(". ")+(reveal?". Families include "+["quadrilateral",...parents].join(", "):"")} viewBox="0 0 460 360">
    <polygon points={points} className={s.line}/>
    {info.map((t,i)=><text key={t} x="211" y={34+i*30}>{i<clues?t:"Clue "+(i+1)+"  ?"}</text>)}
    <g transform="translate(0 128)">
      {branches.map(([i,j])=><line key={i+"-"+j} x1={boxes[i][1]} y1={boxes[i][2]+17} x2={boxes[j][1]} y2={boxes[j][2]-17} className={active(i)&&active(j)?s.line:s.axis}/>)}
      {boxes.map(([t,x,y,w],i)=><g key={t}>
        <rect x={x-w/2} y={y-17} width={w} height="34" rx="7" className={active(i)?s.span:s.grid}/>
        <text x={x} y={y+6} textAnchor="middle">{t}</text>
      </g>)}
    </g>
  </svg>;
}
export default function PolygonFamilies8Lab({model,values:v,change}:ActivityProps<PolygonFamilies8Model>){
  const [n,a,t,r,all]=v;
  if(model==="s8FamilyTree")return <div className={s.lab}>
    <Tree id={n} clues={a} reveal={t}/>
    <button type="button" onClick={()=>change(1,(a+1)%4)}>{a===3?"Hide clues":"Next clue"}</button>
    <button type="button" aria-pressed={!!t} onClick={()=>change(2,1-t)}>Trace families</button>
    <button type="button" onClick={()=>change(0,n%8+1)}>Next card</button>
  </div>;
  if(model==="s8SolidCount"){
    const mesh=makePolyhedron(v);
    return <div className={s.lab}>
      <SolidTurn mesh={mesh} turn={t} tilt={r} rotate={deg=>change(2,deg)} accent={a?1:0}
        label={(a?"Pyramid":"Prism")+" on a "+n+"-sided base, tilt "+r+" degrees"+(all?", hidden edges traced":"")}
        overlay={({point,visible})=>{
          if(!all)return null;
          const seen=new Set(visible.map(f=>f.index));
          return <>{mesh.faces.map((f,i)=>seen.has(i)?null:<polygon key={i} className={s.guide} opacity=".6" points={f.map(j=>point(mesh.points[j])).join(" ")}/>)}
            {mesh.points.map((p,i)=>{const [x,y]=point(p).split(",");return <circle key={i} cx={x} cy={y} r="4" className={s.point}/>;})}</>;
        }}/>
      <button type="button" onClick={()=>change(1,1-a)}>{a?"Make a prism":"Make a pyramid"}</button>
      <button type="button" aria-pressed={!!all} onClick={()=>change(4,1-all)}>Trace hidden edges</button>
    </div>;
  }
  const {angle,mirror,step,matches}=folds(v);
  const corners=Array.from({length:n},(_,i)=>i);
  const points=corners.map(i=>[106*Math.sin(i*step*Math.PI/180),-106*Math.cos(i*step*Math.PI/180)].join(",")).join(" ");
  return <div className={s.lab}>
    <svg role="img" aria-label={"Regular polygon, "+n+" sides. "+(r?"Reflection":"Rotation")+(matches?" matches.":" misses.")} viewBox="0 0 364 284">
      <g transform="translate(182 142)">
        {all?corners.map(i=><path key={i} transform={"rotate("+i*step/2+")"} d="M0 -125V125" className={s.guide} opacity=".58"/>):null}
        <polygon className={s.line} points={points}/>
        {r?<path transform={"rotate("+mirror+")"} d="M0 -135V135" className={s.axis}/>:null}
        <g transform={r?"rotate("+2*mirror+") scale(-1 1)":"rotate("+angle+")"}>
          <polygon className={s.other} points={points}/>
          <circle className={s.point} cx="0" cy="-106" r="7"/>
        </g>
        <circle className={s.dot} cx="0" cy="0" r="4"/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(3,1-r)}>{r?"Try a turn":"Try a mirror"}</button>
    <button type="button" onClick={()=>r?change(1,(a+1)%(2*n)):change(2,t>=2*n?0:t+1)}>{r?"Move mirror":"Half-step"}</button>
    <button type="button" aria-pressed={!!all} onClick={()=>change(4,1-all)}>Show every mirror</button>
  </div>;
}
