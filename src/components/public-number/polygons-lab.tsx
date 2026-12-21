import type {ActivityProps} from "@/lib/public-activities";
import {deg,exterior,fan,interiorTotal,outline,pieces,polar,polygonName,tiling,type PolygonsModel,type Vertex} from "@/lib/public-polygons-tools";
import s from "./polygons-lab.module.css";

const jade="var(--jade)",copper="var(--copper)",inks=[jade,copper,"currentColor"];
type Props=ActivityProps<PolygonsModel>;
const project=([x,y]:Vertex,r:number):Vertex=>[260+r*x,150+r*y];

function Tiles({model,values,change}:Props){
  const ns=pieces(model,values),{tiles,rest,text}=tiling(ns),same=model==="polyTile";
  const union=tiles.flat();
  const range=(i:number)=>[Math.min(...union.map(p=>p[i])),Math.max(...union.map(p=>p[i]))];
  const [l,r]=range(0),[t,b]=range(1),scale=Math.min(448/(r-l),242/(b-t));
  const fit=([x,y]:Vertex)=>[260+(x-(l+r)/2)*scale,151+(y-(t+b)/2)*scale];
  const [x,y]=fit([0,0]);
  const amount=ns.length;
  const fitLabel=rest===0?text:rest>0?"Gap":"Overlap";
  return <>
    <svg role="img" aria-label={"Regular tiles with "+ns.join(", ")+" sides at one point. "+fitLabel} viewBox="0 0 520 302">
      {tiles.map((pts,i)=><polygon key={i} points={pts.map(fit).join(" ")} stroke={inks[i%3]} strokeWidth="3"
        strokeDasharray={i===amount-1&&rest<0?"6 4":undefined} fill={inks[i%3]} fillOpacity=".16" strokeLinejoin="round"/>)}
      <circle cx={x} cy={y} r="7" fill="currentColor" stroke="var(--page)" strokeWidth="2"/>
    </svg>
    <p>{same?amount+" × "+deg(interiorTotal(ns[0]),ns[0]):ns.map(n=>deg(interiorTotal(n),n)).join(" + ")} · {fitLabel}</p>
    <div className={s.buttons}>{same?<><button disabled={amount===1} onClick={()=>change(1,amount-1)}>Remove tile</button>
      <button disabled={amount===6} onClick={()=>change(1,amount+1)}>Add tile</button></>:ns.map((n,i)=>
        <button key={i} onClick={()=>change(i,n===12?3:n+1)}>Change tile {i+1}</button>)}</div>
    <p>{rest===0?"The corners meet here. Check other vertices before claiming a tiling.":rest>0?"Look for an uncovered wedge.":"The dashed tile covers part of an earlier tile."}</p>
  </>;
}
function Walker({values:[n,turns],change}:Props){
  const angle=exterior(n),heading=turns*angle;
  const [x,y]=project(polar(1,heading-90),92);
  const points=outline(n,1).map(pt=>project(pt,92));
  return <>
    <svg role="img" viewBox="0 0 520 300" aria-label={"Regular "+polygonName(n)+". "+turns+" turns of "+deg(360,n)+" clockwise. The dotted ray continues the previous edge."}>
      <polygon points={points.join(" ")} fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth="3"/>
      <polyline points={Array.from({length:turns+1},(_,i)=>points[i%n]).join(" ")} fill="none" stroke={jade} strokeWidth="5"/>
      {points.map(([u,v],i)=><circle key={i} cx={u} cy={v} r="4"/>)}
      <g transform={"translate("+[x,y]+") rotate("+(heading-angle/2)+")"}>
        <path d="M0 0 H58" stroke="currentColor" strokeWidth="3" strokeDasharray="6 4"/>
        <path d={"M0 0 H31 A31 31 0 0 1 "+polar(31,angle)+" Z"} stroke={copper} strokeWidth="2" fill={copper} fillOpacity=".22"/>
        <g transform={"rotate("+angle+")"}>
          <path d="M0 0 H50 M39 -8 L51 0 39 8" fill="none" stroke={copper} strokeWidth="4"/>
        </g>
      </g>
      <text x="260" y="158">{turns} / {n}</text>
    </svg>
    <p>{turns===0?"Ready at the first vertex":turns===n?"Back at the first vertex":turns>n?"Past the first lap":"Follow the arrow to the next vertex"}</p>
    <div className={s.buttons}>
      <button onClick={()=>change(1,0)}>Start again</button><button disabled={turns>=12} onClick={()=>change(1,turns+1)}>Walk one side</button>
      <button onClick={()=>change(1,n)}>One lap</button>
    </div>
  </>;
}
function Chart({values:[n],change}:Props){
  const start=Math.min(118,Math.max(3,n-1));
  return <>
    <svg role="img" viewBox="0 0 520 300" aria-label={"Regular "+polygonName(n)+" with "+n+" sides and equal angles"}>
      <polygon points={outline(n,1).map(p=>project(p,122)).join(" ")} stroke={jade} strokeWidth="3" fill={jade} fillOpacity=".09"/>
      <text x="260" y="158">{n} sides</text>
    </svg>
    <div className={s.buttons}><button disabled={n===3} onClick={()=>change(0,n-1)}>One less</button>
      <button disabled={n>=120} onClick={()=>change(0,n+1)}>One more</button>
      <button disabled={n>60} onClick={()=>change(0,2*n)}>Double sides</button>
    </div>
    <table aria-label="Angles in regular polygons"><thead><tr><th>Sides</th><th>Exterior</th><th>Interior</th><th>Interior sum</th></tr></thead>
      <tbody>{[start,start+1,start+2].map(k=><tr key={k} aria-current={k===n}>
        <th scope="row">{k}<span>{polygonName(k)}</span></th><td>{deg(360,k)}</td><td>{deg(interiorTotal(k),k)}</td><td>{deg(interiorTotal(k))}</td>
      </tr>)}</tbody></table>
  </>;
}
function Corners({model,values:[n,type,open],change}:Props){
  const split=model==="polyFan",pts=outline(n,type).map(p=>project(p,115));
  const [x,y]=pts[0];
  const info=split?(open?"The fan from A contains "+(n-2)+(n===3?" triangle":" triangles"):"Predict the number of triangles before revealing the fan."):
    type===3?"A has crossed the dashed chord. Its interior angle is reflex.":"A is above the dashed chord. Its interior angle is less than 180°.";
  return <>
    <svg role="img" viewBox="0 0 520 300" aria-label={polygonName(n)+" with "+n+" sides. "+info}>
      {!split&&<circle cx="260" cy="150" r="115" stroke="currentColor" strokeDasharray="2 7" strokeWidth="2" strokeOpacity=".5" fill="none"/>}
      <polygon points={pts.join(" ")} stroke="currentColor" strokeWidth="3" fill={jade} fillOpacity=".07"/>
      {split?open===1&&fan(n,type).map((set,i)=><polygon key={i} points={set.map(p=>project(p,115)).join(" ")}
        stroke="currentColor" strokeWidth="2" fill={i%2?copper:jade} fillOpacity=".23"/>):
        <path d={"M"+pts[1]+" L"+pts[n-1]} stroke="currentColor" strokeDasharray="7 5" strokeWidth="2.5"/>}
      <circle cx={x} cy={y} r="7" fill={copper}/><text x={x} y={y+(type===3?31:-13)}>A</text>
    </svg>
    <p>{info}</p>
    <div className={s.buttons}>
      {(split?["Regular","Irregular"]:["On circle","Pull in","Make a dent"]).map((title,i)=>
        <button key={i} aria-pressed={type===i+1} onClick={()=>change(1,i+1)}>{title}</button>)}
      {split&&<button onClick={()=>change(2,1-open)}>{open?"Hide fan":"Show fan"}</button>}
    </div>
  </>;
}
export default function PolygonsLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>{model==="polyTile"||model==="polyMix"?<Tiles {...props}/>:model==="polyWalk"?<Walker {...props}/>:
    model==="polyChart"?<Chart {...props}/>:<Corners {...props}/>}</div>;
}
