import type {ActivityProps} from "@/lib/public-activities";
import {matchedFaces,type NetFacesModel} from "@/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-tools";
import {boxMesh,projectSolid} from "@/lib/public-solid-view";
import {SolidTurn,TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function NetFacesLab({model,values:v,change}:ActivityProps<NetFacesModel>){
  const [w,d,h]=v,mesh=boxMesh(w,h,d);
  if(model==="s7PaintTins"){
    const [,,,coats,coverage,base,angle]=v;
    return <div className={s.lab}>
      <SolidTurn mesh={mesh} turn={angle} rotate={n=>change(6,n)} label={w+" m by "+d+" m by "+h+" m. Paint sides and top"+(base?", including base.":", omit base.")}/>
      <p>{w} m × {d} m × {h} m · {base?"All six faces":"Top and four walls"}</p>
      <p>{coats} {coats===1?"coat":"coats"} · {coverage} m² per tin</p>
      <button type="button" onClick={()=>change(5,1-base)}>{base?"Omit base":"Include base"}</button>
      <button type="button" onClick={()=>change(3,coats===3?1:coats+1)}>{coats===3?"One coat":"Add coat"}</button>
    </div>;
  }
  const [,,,pair,open,turn]=v;
  const {counts}=matchedFaces(v),{visible,point}=projectSolid(mesh,turn,25);
  const areas=["Top and bottom","Front and back","Left and right"],names=open?["Bottom",...areas.slice(1)]:areas;
  const u=Math.min(334/(2*w+2*d),200/(h+(open?1:2)*d)),x=180-(w+d)*u,y=12+(open?0:d*u);
  const rects=[
    [0,0,w,h,1],[w,0,d,h,2],[w+d,0,w,h,1],[2*w+d,0,d,h,2],[0,h,w,d,0],
    ...open?[]:[[0,-d,w,d,0]]
  ];
  const face=(index:number,path:string,inside=false)=>{
    const chosen=Math.floor(index/2)===pair;
    return <g key={index}>
      <polygon points={path} fill="var(--page)"/>
      <polygon points={path} fill={chosen?"var(--copper)":"var(--jade)"} fillOpacity={inside ? .15 : chosen ? .57 : .22}
        stroke="currentColor" strokeWidth={chosen?3:1.5} strokeDasharray={chosen?"8 3":undefined}/>
    </g>;
  };
  return <div className={s.lab}>
    <TurnStage turn={turn} rotate={n=>change(5,n)} label={(open?"Open box":"Closed box")+" "+w+" by "+d+" by "+h+". Marked faces · "+names[pair]}>
      {open===1&&mesh.faces.map((ids,i)=>i&&!visible.some(f=>f.index===i)?face(i,ids.map(j=>point(mesh.points[j])).join(" "),true):null)}
      {visible.map(f=>open&&f.index===0?null:face(f.index,f.path))}
    </TurnStage>
    <p>Dashed edges · {names[pair]} · {counts[pair]} {counts[pair]===1?"face":"faces"}</p>
    <button type="button" onClick={()=>change(3,(pair+1)%3)}>Next face group</button>
    <button type="button" onClick={()=>change(4,1-open)}>{open?"Replace lid":"Remove lid"}</button>
    <svg viewBox={"0 0 360 "+(y+(h+d)*u+14)} role="img" aria-label={"Net of "+rects.length+" faces. Front, right, back, left across. Bottom below the front."+(open?"":" Top above the front.")}>
      {rects.map(([l,t,a,b,i],j)=><rect key={j} x={x+l*u} y={y+t*u} width={a*u} height={b*u}
        fill={i===pair?"var(--copper)":"var(--jade)"} fillOpacity={i===pair ? .56 : .14} stroke="currentColor" strokeWidth="1.5"/>)}
      {rects.map(([l,t,a,b,i],j)=>i===pair?<rect key={j} x={x+l*u} y={y+t*u} width={a*u} height={b*u} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 4"/>:null)}
    </svg>
    <p>Net belt · front, right, back, left</p>
    <table><caption>Face dimensions</caption><thead><tr><th>View</th><th>Edges</th><th>Faces</th></tr></thead>
      <tbody>{["Base","Front","Side"].map((name,i)=><tr key={name}><th scope="row">{name}</th><td>{[w,w,d][i]} × {[d,h,h][i]}</td><td>{counts[i]}</td></tr>)}</tbody>
    </table>
  </div>;
}
