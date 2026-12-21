import {useRef,type PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {arcSetup,type ConstructionModel} from "@/lib/public-construction-tools";
import s from "./construction-lab.module.css";

type Props=ActivityProps<ConstructionModel>;
const jade="var(--jade)",copper="var(--copper)";
function Name({x,y,text,dx=0,dy=27}:{x:number;y:number;text:string;dx?:number;dy?:number}){
  return <g transform={"translate("+[x,y]+")"}><circle r="4"/><text x={dx} y={dy}>{text}</text></g>;
}
function Steps({titles,value,go}:{titles:string[];value:number;go:(n:number)=>void}){
  return <div className={s.controls}>{titles.map((name,i)=>
    <button key={name} aria-pressed={value===i+1} onClick={()=>go(i+1)}>{name}</button>)}</div>;
}
function Ruler({values:[a,b],change}:Props){
  const arm=useRef(0);
  function move(e:PointerEvent<SVGSVGElement>,start=false){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const pos=(new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse()).x-35)/4.5;
    if(start)arm.current=Math.abs(pos-a)<=Math.abs(pos-b)?0:1;
    change(arm.current,Math.max(arm.current?35:0,Math.min(arm.current?100:34,Math.round(pos))));
  }
  const x=35+4.5*a,y=35+4.5*b;
  return <>
    <svg viewBox="0 0 520 232" role="img" aria-label={"Millimetre scale. A at "+a+" and B at "+b+"."} data-drag=""
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e,true);}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      <rect x="16" y="108" width="488" height="103" rx="4" fill={jade} fillOpacity=".08" stroke="currentColor" strokeWidth="2"/>
      {Array.from({length:101},(_,i)=><g key={i} transform={"translate("+(35+4.5*i)+" 108)"}>
        <path d={"M0 0 v"+(i%10===0?32:i%5===0?24:13)} stroke="currentColor" strokeWidth={i%10===0?2.4:1.4}/>
        {i%10===0&&<text y="59" fontSize="20">{i}</text>}
      </g>)}
      <text x="260" y="199">mm</text>
      <path d={"M"+x+" 60 H"+y} stroke={jade} strokeWidth="5"/>
      {[x,y].map((v,i)=><g key={i}>
        <path d={"M"+v+" 60 V108"} stroke={copper} strokeWidth="2.5" strokeDasharray="5 4"/>
        <circle cx={v} cy="60" r="8" fill={copper}/><text x={v+(y-x<33?(i?14:-14):0)} y="36">{"AB"[i]}</text>
      </g>)}
    </svg>
    <p>Drag A or B. Each small interval represents 1 mm.</p>
  </>;
}
function Transfer({values:[a,b,stage],change}:Props){
  const x=70,k=3.7,y=stage===1?98:236;
  return <>
    <svg viewBox="0 0 520 315" role="img" aria-label={"AB measures "+a+" mm. Compass opening "+b+" mm. "+(stage===1?"Point at A.":stage===2?"Point at P.":"Arc cuts the ray at Q.")}>
      <path d={"M70 98 h"+k*a+" M70 236 H475"} stroke="currentColor" strokeWidth="3"/>
      <path d="M465 228 l11 8 -11 8" stroke="currentColor" strokeWidth="3" fill="none"/>
      <Name x={x} y={98} text="A"/><Name x={x+k*a} y={98} text="B"/>
      <Name x={x} y={236} text="P"/>
      <path d={"M70 "+y+" l"+[k*b/2,-73]+" "+[k*b/2,73]} fill="none" stroke={jade} strokeWidth="5" strokeLinejoin="round"/>
      <circle cx={70+k*b/2} cy={y-73} r="7" fill={jade}/>
      <circle cx={70+k*b} cy={y} r="5" fill={copper}/>
      {stage===3&&<>
        <path d={"M"+[70+Math.sqrt((k*b)**2-44**2),192]+" a"+[k*b,k*b]+" 0 0 1 0 88"} fill="none" stroke={copper} strokeWidth="3"/>
        <Name x={70+k*b} y={236} text="Q" dx={20} dy={30}/>
      </>}
    </svg>
    <p>{["Set the opening to match AB.","Keep the opening fixed as you place the point at P.","Q is the point where the arc cuts the ray."][stage-1]}</p>
    <Steps titles={["Set opening","Move to P","Mark Q"]} value={stage} go={n=>change(2,n)}/>
  </>;
}
function Crossings({model,values,change}:Props){
  const {a,b,c,h,ratio,hit,step,left,right,base}=arcSetup(model,values);
  const bisect=model==="bisectorBuilder",rhombus=model==="rhombusBuilder";
  const final=step===4&&hit.count===2,both=step>=3;
  const top=bisect?"P":"C",bottom=bisect?"Q":rhombus?"D":"C′";
  const note=step===1?"Draw AB = "+base+" mm.":step===2?"Centre A. Set the opening to "+left+" mm.":
    hit.count<2?hit.reason+". Adjust the lengths for two crossings.":
    step===3?"Centre B. Use "+right+" mm. Mark both crossings.":bisect?"Join P to Q. Label the midpoint M.":
      rhombus?"Join A to C, C to B, B to D and D to A.":"Join A and B to C. The lower crossing is the other possible vertex.";
  return <>
    <svg viewBox="0 0 520 334" role="img" aria-label={"AB "+base+" mm. "+note}>
      <g transform="translate(0 167)">
        {step>=2&&<circle cx={a} r={left*ratio} fill="none" stroke={jade} strokeDasharray="6 5" strokeWidth="2.5"/>}
        {both&&<circle cx={b} r={right*ratio} fill="none" stroke={copper} strokeDasharray="6 5" strokeWidth="2.5"/>}
        <path d={"M"+a+" 0 H"+b} stroke="currentColor" strokeWidth="3.5"/>
        {final&&(bisect?<g>
          <path d={"M"+c+" -141 V141"} stroke="currentColor" strokeWidth="3"/>
          <path d={"M"+c+" -11 h11 v11"} fill="none" stroke={jade} strokeWidth="3"/>
          <Name x={c} y={0} text="M" dx={-18} dy={-10}/>
        </g>:<polygon points={[[a,0],[c,-h],[b,0],...(rhombus?[[c,h]]:[])].join(" ")}
          stroke="currentColor" strokeWidth="3" fill={jade} fillOpacity=".12" strokeLinejoin="round"/>)}
        <Name x={a} y={0} text="A" dx={-13} dy={29}/><Name x={b} y={0} text="B" dx={13} dy={29}/>
        {both&&hit.count===2&&<>
          <Name x={c} y={-h} text={top} dx={bisect?17:0} dy={-13}/>
          <Name x={c} y={h} text={bottom} dx={bisect?17:0} dy={28}/>
        </>}
        {both&&hit.count===1&&<circle cx={c} r="7" fill={copper}/>}
      </g>
    </svg>
    <p>{note}</p>
    <Steps titles={["Base AB","Arc at A","Arc at B",bisect?"Join PQ":rhombus?"Join sides":"Join ABC"]} value={step} go={n=>change(model==="sssBuilder"?3:2,n)}/>
  </>;
}
function Centre({values:[d,stage],change}:Props){
  const half=Math.sqrt(112**2-d**2),h=Math.sqrt(112**2-40**2);
  return <>
    <svg viewBox="0 0 520 324" role="img" aria-label={"Circle with two non-parallel chords AB and CD. "+(stage===3?"Both perpendicular bisectors pass through O.":stage===2?"One perpendicular bisector.":"Centre hidden.")}>
      <g transform="translate(260 162)">
        <circle r="112" fill="none" stroke="currentColor" strokeWidth="3"/>
        <path d={"M"+[-half,-d]+" H"+half} stroke={jade} strokeWidth="3.5"/>
        <path d={"M40 "+(-h)+" V"+h} stroke={copper} strokeWidth="3.5"/>
        <Name x={-half} y={-d} text="A" dx={-21} dy={1}/><Name x={half} y={-d} text="B" dx={21} dy={1}/>
        <Name x={40} y={-h} text="C" dx={8} dy={-14}/><Name x={40} y={h} text="D" dx={8} dy={28}/>
        {stage>=2&&<g stroke={jade} strokeWidth="2.5" fill="none">
          <path d="M0 -142 V142" strokeDasharray="6 4"/><path d={"M0 "+(-d-13)+" h-13 v13"}/>
        </g>}
        {stage===3&&<>
          <path d="M-153 0 H153" strokeDasharray="6 4" stroke={copper} strokeWidth="2.5"/>
          <path d="M40 13 h13 v-13" fill="none" stroke={copper} strokeWidth="2.5"/>
          <Name x={0} y={0} text="O" dx={-17}/>
        </>}
      </g>
    </svg>
    <Steps titles={["Hide centre","Bisect AB","Bisect both"]} value={stage} go={n=>change(1,n)}/>
  </>;
}
export default function ConstructionLab(props:Props){
  return <div className={s.lab}>{props.model==="rulerMark"?<Ruler {...props}/>:props.model==="compassCopy"?<Transfer {...props}/>:
    props.model==="chordCentre"?<Centre {...props}/>:<Crossings {...props}/>}
    <p>Use the given measurements on paper. Screen size varies.</p>
  </div>;
}
