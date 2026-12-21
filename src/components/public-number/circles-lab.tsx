import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {arcPath,contact,onCircle,tangentTriangle,type CirclesModel,type XY} from "@/lib/public-circles-tools";
import s from "./circles-lab.module.css";

type Props=ActivityProps<CirclesModel>;
const jade="var(--jade)",copper="var(--copper)";
function pointer(e:PointerEvent<SVGSVGElement>,min:number,max:number,initial:number){
  const matrix=e.currentTarget.getScreenCTM();
  if(!matrix)return initial;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const x=p.x-260,y=160-p.y;
  if(Math.hypot(x,y)<35)return initial;
  let val=Math.round(Math.atan2(y,x)*180/Math.PI);
  if(max>180&&(val<0||val===0&&initial>180))val+=360;
  if(max<180&&y<0)val=x<0?180:0;
  return Math.min(max,Math.max(min,Math.abs(val-180)<=3?180:val));
}
function Tag({angle,text}:{angle:number;text:string}){
  const [x,y]=onCircle(angle,138);
  return <text x={x} y={y+8}>{text}</text>;
}
function Right({at:[x,y],p,q}:{at:XY;p:XY;q:XY}){
  const u=16/Math.hypot(p[0]-x,p[1]-y),v=16/Math.hypot(q[0]-x,q[1]-y);
  const dx=(p[0]-x)*u,dy=(p[1]-y)*u;
  return <path stroke={copper} strokeWidth="3" fill="none" d={"M"+[x+dx,y+dy]+" l"+[(q[0]-x)*v,(q[1]-y)*v]+" "+[-dx,-dy]}/>;
}
function Perimeter({model,values:[a,b],change}:Props){
  const lines=model==="circleLines",draw=model==="circleDraw",boundary=model==="circleBoundary";
  const angle=boundary?a:b;
  const point=onCircle(angle);
  const kind=boundary?b:lines?[0,0,2,0,1,0,0][a]:[0,0,2,1,3,4][a];
  const show=boundary||draw&&a>=2||lines&&(a===2||a===4);
  const tag=kind===1?"Curved path from A to B":kind===2?"Straight path from A to B":
    kind===3?"Shaded area closed by OA and OB":kind===4?"Shaded area closed by AB":lines?
    ["","Straight path from O to A","","Straight path from A through O to C","","Complete outside curve","Point O"][a]:
    a===1?"Straight path from O to A":"Only the marked points";
  const choices=boundary?["Follow curve","Join AB","Close via O","Close via AB"]:["Join OA","Join AB","Trace arc AB","Close via O","Close via AB"];
  function drag(e:PointerEvent<SVGSVGElement>){change(boundary?0:1,pointer(e,36,boundary?324:144,angle));}
  return <>
    <svg viewBox="0 0 520 320" role="img" aria-label={"Circle with centre O. "+tag+". B is "+angle+" degrees anticlockwise from A."} data-drag=""
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e);}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e);}}>
      <g transform="translate(260 160)">
        <circle r="112" fill="none" stroke={lines&&a===5?copper:"currentColor"} strokeWidth={lines&&a===5?6:2.5}/>
        {(boundary||draw)&&<path d={"M112 0 L0 0 "+point} stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" fill="none" opacity=".5"/>}
        {kind===2&&<path d={"M112 0 L"+point} stroke={copper} strokeWidth="6" fill="none"/>}
        {(kind===1||kind===3||kind===4)&&<path d={arcPath(angle)+(kind===1?"":kind===3?" L0 0 Z":" Z")}
          fill={kind===1?"none":jade} fillOpacity=".22" stroke={copper} strokeWidth="5" strokeLinejoin="round"/>}
        {(lines||draw)&&a===1&&<path d="M0 0 H112" stroke={copper} strokeWidth="6"/>}
        {lines&&a===3&&<path d="M-112 0 H112" stroke={copper} strokeWidth="6"/>}
        <circle r={lines&&a===6?9:4} fill={lines&&a===6?copper:"currentColor"}/>
        <text x="0" y={angle>180?-12:26}>O</text>
        <circle cx="112" r="5"/><Tag angle={0} text="A"/>
        {lines&&<><circle cx="-112" r="5"/><Tag angle={180} text="C"/></>}
        <circle cx={point[0]} cy={point[1]} r="9" fill={jade} stroke="currentColor" strokeWidth="2"/>
        <Tag angle={angle} text="B"/>
      </g>
    </svg>
    <p>{show?tag+". ":""}Drag B or use the angle slider.</p>
    <div className={s.controls}>{lines?<><button onClick={()=>change(0,a===1?6:a-1)}>Previous part</button>
      <button onClick={()=>change(0,a===6?1:a+1)}>Next part</button></>:<>
      {choices.map((label,i)=><button key={label} aria-pressed={(boundary?b:a)===i+1} onClick={()=>change(boundary?1:0,i+1)}>{label}</button>)}
      {draw?<button onClick={()=>change(0,0)}>Clear drawing</button>:<button onClick={()=>change(0,180)}>Half-turn</button>}
    </>}</div>
  </>;
}
function Slide({values:[d,tilt],change}:Props){
  const {half,count}=contact(d),offset=d*8,len=half*8;
  const label=onCircle(tilt+180,25);
  return <>
    <svg role="img" aria-label={"A line at perpendicular distance "+d+" from the centre of a circle of radius 10. "+count+" common points."} viewBox="0 0 520 320">
      <g transform="translate(260 160)">
        <circle r="80" stroke="currentColor" fill="none" strokeWidth="3"/>
        <g transform={"rotate("+(-tilt)+")"}>
          <path d={"M"+offset+" -110 v220"} stroke={copper} strokeWidth="4"/>
          <path d={"M0 0 H"+offset} stroke={jade} strokeWidth="3.5"/>
          {d>=2&&<path d={"M"+(offset-12)+" 0 v-12 h12"} stroke="currentColor" strokeWidth="2.5" fill="none"/>}
          {count>0&&<circle cx={offset} cy={len} r="6" fill={jade}/>}
          {count===2&&<circle cx={offset} cy={-len} r="6" fill={jade}/>}
        </g>
        <circle r="4"/><text x={label[0]} y={label[1]+7}>O</text>
      </g>
    </svg>
    <p>Radius 10 · perpendicular distance {d}</p>
    <div className={s.controls}>{[6,10,12].map(k=><button key={k} aria-pressed={k===d} onClick={()=>change(0,k)}>Distance {k}</button>)}</div>
  </>;
}
function Tangent({model,values:[given,mark],change}:Props){
  const fromP=model==="circleAtP",angle=fromP?90-given:given;
  const detail="Angle "+(fromP?"OPT":"TOP")+" = "+given+"°";
  const {r,h}=tangentTriangle(angle);
  const x=245,y=160+(h-r)/2;
  return <>
    <svg role="img" aria-label={"PT is tangent at T. OT is a radius. "+detail} viewBox="0 0 520 320">
      <g transform={"translate("+[x,y]+")"}>
        <circle r={r} fill="none" stroke="currentColor" strokeWidth="3"/>
        <path d={"M"+[r,-h-23]+" V"+Math.min(r,302-y)} stroke={copper} strokeWidth="4"/>
        <path d={"M"+[r,-h]+" L0 0 H"+r} fill="none" stroke={jade} strokeWidth="4"/>
        <path transform={fromP?"translate("+[r,-h]+") rotate("+(90+given)+")":undefined} d={arcPath(given,Math.min(38,r*.44,h*.7))+" L0 0 Z"} stroke={jade} fill={jade} fillOpacity=".18" strokeWidth="2"/>
        {mark===1&&<Right at={[r,0]} p={[0,0]} q={[r,-h]}/>}
        <circle r="4"/><text x="-16" y="20">O</text>
        <circle cx={r} r="5"/><text x={r+20} y="9">T</text>
        <circle cx={r} cy={-h} r="5"/><text x={r+20} y={-h+8}>P</text>
      </g>
    </svg>
    <p>{detail} · P lies on the tangent at T.</p>
    <button onClick={()=>change(1,1-mark)}>{mark?"Hide mark":"Mark fixed angle"}</button>
  </>;
}
function Semicircle({values:[angle,show],change}:Props){
  const c=onCircle(angle);
  function drag(e:PointerEvent<SVGSVGElement>){change(0,pointer(e,28,152,angle));}
  return <>
    <svg viewBox="0 0 520 320" role="img" aria-label={"AB is a diameter, C lies on the upper arc. Angle BOC is "+angle+" degrees."} data-drag=""
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e);}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e);}}>
      <g transform="translate(260 160)">
        <circle r="112" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        <path d={"M-112 0 L"+c+" L112 0 Z"} stroke={jade} strokeWidth="3" fill={jade} fillOpacity=".09"/>
        {show===1&&<><path d={"M0 0 L"+c} stroke="currentColor" strokeDasharray="6 5" strokeWidth="3"/>
          <Right at={c} p={[-112,0]} q={[112,0]}/></>}
        <Tag angle={180} text="A"/><Tag angle={0} text="B"/><Tag angle={angle} text="C"/>
        <circle r="4"/><text y="27">O</text><circle cx={c[0]} cy={c[1]} r="9" fill={copper}/>
      </g>
    </svg>
    <p>Drag C on the upper arc or change the turn from OB.</p>
    <button onClick={()=>change(1,1-show)}>{show?"Hide OC":"Draw OC"}</button>
  </>;
}
export default function CirclesLab(props:Props){
  return <div className={s.lab}>{props.model==="circleContact"?<Slide {...props}/>:props.model==="circleTangent"||props.model==="circleAtP"?<Tangent {...props}/>:
    props.model==="circleSemi"?<Semicircle {...props}/>:<Perimeter {...props}/>}</div>;
}
