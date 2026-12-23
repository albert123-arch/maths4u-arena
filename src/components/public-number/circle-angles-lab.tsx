import type {ActivityProps} from "@/lib/public-activities";
import type {XY} from "@/lib/public-circles-tools";
import {alternatePoints,arcPoints,cyclicPoints,radius,similarPoints,type CircleAnglesModel} from "@/lib/public-circle-angles-tools";
import s from "./curve-plane.module.css";

const o:XY=[0,0];
function label(p:XY,word:string,factor=1.17){
  return <g key={word}><circle cx={p[0]} cy={p[1]} r="4" className={s.dot}/>
    <text textAnchor="middle" x={p[0]*factor} y={p[1]*factor+6}>{word}</text></g>;
}
function angle(p:XY,u:XY,v:XY,copper=false){
  const dir=(a:XY)=>Math.atan2(a[1]-p[1],a[0]-p[0]);
  const start=dir(u),sweep=Math.atan2(Math.sin(dir(v)-start),Math.cos(dir(v)-start));
  const arc=Array.from({length:25},(_,i)=>{
    const a=start+sweep*i/24;
    return [p[0]+24*Math.cos(a),p[1]+24*Math.sin(a)];
  });
  const colour=copper?"var(--copper)":"var(--jade)";
  return <polygon points={[p,...arc].join(" ")} fill={colour} fillOpacity=".28" stroke={colour} strokeWidth="2.5"/>;
}
function links(points:XY[],guide=false){
  return <polyline points={points.join(" ")} className={guide?s.guide:s.axis}/>;
}
function radii(a:XY,b:XY){
  return <>{links([a,o,b],true)}{angle(o,a,b,true)}
    <circle r="3.5" className={s.dot}/><text x="-18" y="19">O</text></>;
}
function Diagram({model,v}:{model:CircleAnglesModel;v:number[]}){
  if(model==="caArc"){
    const {a,b,c,d}=arcPoints(v);
    return <>
      <path d={"M"+a+" A125 125 0 0 0 "+b} className={s.span} style={{strokeWidth:6}}/>
      {links([a,c,b,a])}{angle(c,a,b)}
      {!!v[3]&&<>{links([a,d,b],true)}{angle(d,a,b,!!v[2])}{label(d,"D")}</>}
      {!!v[4]&&radii(a,b)}
      {label(a,"A")}{label(b,"B")}{label(c,"C")}
    </>;
  }
  if(model==="caAlternate"){
    const {a,b,c,t}=alternatePoints(v);
    return <>
      {links([a,b,c,a])}{links([[-145,radius],t])}
      {angle(a,t,b,true)}{!!v[3]&&angle(c,a,b)}
      {!!v[2]&&<>{radii(a,b)}<path className={s.axis} d="M0 109h16v16"/></>}
      {label(a,"A")}{label(b,"B")}{label(c,"C")}<text x="140" y="114">T</text>
    </>;
  }
  const similar=model==="caSimilar",data=similar?similarPoints(v):null;
  const pts=data?.points??cyclicPoints(v),[a,b,c,d]=pts;
  return <>
    {links([a,b,c,d,a])}
    {(similar||!!v[3])&&<>{links([a,c],!similar)}{links([b,d],!similar)}</>}
    {data?<>{!!v[2]&&<>
      <polygon points={[a,b,data.meet].join(" ")} fill="var(--jade)" fillOpacity=".18"/>
      <polygon points={[d,c,data.meet].join(" ")} fill="var(--copper)" fillOpacity=".18"/>
    </>}
      {!!v[3]&&<>{angle(a,b,c)}{angle(d,b,c)}{angle(b,a,d,true)}{angle(c,a,d,true)}</>}
      <text x="14" y={data.meet[1]+7}>X</text>
    </>:v[2]?<>{angle(b,a,c,true)}{angle(d,a,c,true)}</>:<>{angle(a,b,d)}{angle(c,b,d)}</>}
    {pts.map((p,i)=>label(p,"ABCD"[i]))}
  </>;
}

export default function CircleAnglesLab({model,values:v,change}:ActivityProps<CircleAnglesModel>){
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  const arc=model==="caArc",cyclic=model==="caCyclic",similar=model==="caSimilar";
  const text=arc?"Minor arc AB "+v[0]*2+"°"+(v[3]?v[2]?" · opposite segments":" · same segment":""):
    cyclic?"A = "+v[0]+"° · B = "+v[1]+"°":similar?"AB = "+v[0]+" · CD = "+v[1]:"Tangent AT · angle TAB = "+v[0]+"°";
  const desc=arc?"Angle ACB stands on chord AB":cyclic?"Cyclic quadrilateral ABCD":similar?"Chords AC and BD meet at X":"Tangent and chord AB opposite angle ACB";
  return <div className={s.lab}>
    <p aria-live="polite">{text}</p>
    <svg viewBox="-169 -168 338 336" role="img" aria-label={desc+". "+text} style={{maxWidth:390}}>
      <circle r={radius} fill="none" stroke="currentColor" strokeWidth="2.6"/>
      <Diagram model={model} v={v}/>
    </svg>
    {arc?<>{toggle(3,"Show D")}{toggle(2,"D across chord")}{toggle(4,"Show centre")}</>:
      cyclic?<>{toggle(2,"Highlight B and D")}{toggle(3,"Show diagonals")}</>:
      similar?<>{toggle(2,"Shade triangles")}{toggle(3,"Mark equal angles")}</>:
      <>{toggle(2,"Draw radii")}{toggle(3,"Mark angle at C")}</>}
  </div>;
}
