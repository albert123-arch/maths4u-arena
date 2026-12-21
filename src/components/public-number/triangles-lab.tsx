import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {shape,fitTriangle,whole,type TrianglesModel} from "@/lib/public-triangles-tools";
import s from "./triangles-lab.module.css";

const rad=Math.PI/180,jade="var(--jade)",copper="var(--copper)";
const ray=(r:number,angle:number)=>[r*Math.cos(angle*rad),-r*Math.sin(angle*rad)];
function Wedge({at,start,span,r,ink}:{at:number[];start:number;span:number;r:number;ink:string}){
  const right=Math.abs(span-90)<1e-7;
  const path=right
    ?"M0 0 L"+ray(.7*r,start)+" L"+ray(Math.SQRT2*.7*r,start+45)+" L"+ray(.7*r,start+90)+" Z"
    :"M0 0 L"+ray(r,start)+" A"+r+" "+r+" 0 0 0 "+ray(r,start+span)+" Z";
  return <path transform={"translate("+at+")"} d={path} fill={ink} fillOpacity=".2" stroke={ink} strokeWidth="2.5"/>;
}
function Tick({from,to}:{from:number[];to:number[]}){
  const [x,y]=from,[u,v]=to;
  return <path transform={"translate("+[(x+u)/2,(y+v)/2]+") rotate("+Math.atan2(v-y,u-x)/rad+")"} d="M0 -9 V9" stroke="currentColor" strokeWidth="3"/>;
}
function Impossible({lengths,values}:{lengths:boolean;values:number[]}){
  const [x,y,z]=lengths?[...values].sort((a,b)=>a-b):[values[0],values[1],180];
  const k=408/Math.max(x+y,z),unit=lengths?"":"°";
  const message=lengths?"The shorter rods must total more than this.":"Leave a positive angle at C.";
  return <svg viewBox="0 0 520 212" role="img" aria-label={x+" + "+y+" = "+(x+y)+", compared with "+z+". "+message}>
    <text x="260" y="33">{x}{unit} + {y}{unit} = {x+y}{unit}</text>
    <rect x="56" y="52" width={k*x} height="19" fill={jade}/>
    <rect x={56+k*x} y="52" width={k*y} height="19" fill={copper}/>
    <rect x="56" y="85" width={k*z} height="19"/>
    <text x="260" y="136">{z}{unit}</text>
    <text x="260" y="186">{message}</text>
  </svg>;
}

export default function TrianglesLab({model,values,change}:ActivityProps<TrianglesModel>){
  const vertex=model==="triVertex",proof=model==="triProof",outside=model==="triOutside",sides=model==="triSides";
  const t=shape(model,values);
  if(!t)return <div className={s.lab}><Impossible lengths={sides} values={values}/></div>;
  const {a,b,c}=t,step=values[2];
  const [A,B,C]=vertex?[[90,266],[430,266],values]:fitTriangle(t,outside);
  const r=Math.min(41,(B[0]-A[0])*.3,(A[1]-C[1])*.37);
  const equal=(x:number,y:number)=>Math.abs(x-y)<1e-7;
  const equation=step===1?"The new line through C is parallel to AB.":step===2?"AC cuts both lines. The alternate angles at A and C are equal.":"BC gives the second match. The three angles at C form a straight line.";
  function move(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const px=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse()).x;
    const snap=[90,260,430].find(n=>Math.abs(n-px)<7);
    change(0,snap??Math.min(480,Math.max(40,Math.round(px))));
  }
  const label="Triangle ABC. "+(model==="triEqual"?"Angle C "+whole(c)+" degrees. ":sides||vertex?"":"Angles A and B are "+a+" and "+b+" degrees. ")+(sides?"AB "+values[0]+", BC "+values[1]+", CA "+values[2]+". ":"")+
    (vertex?"C is "+(C[0]===260?"above the midpoint":C[0]===90?"above A":C[0]===430?"above B":"moving above the base")+". ":"")+
    (proof?equation:outside?"AB extends to D. "+(step?"The exterior angle CBD is highlighted.":""):model==="triEqual"?"AC and BC have matching ticks.":"");
  return <div className={s.lab}>
    <svg role="img" aria-label={label} viewBox="0 0 520 316" data-drag={vertex}
      onPointerDown={e=>{if(vertex){e.currentTarget.setPointerCapture(e.pointerId);move(e);}}}
      onPointerMove={e=>{if(vertex&&e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      {proof&&<g stroke="currentColor" fill="none" strokeWidth="3">
        <path d={"M19 "+C[1]+" H501"} strokeDasharray="8 5"/>
        {[A[1],C[1]].map(y=><path key={y} d={"M"+((y===A[1]?(A[0]+B[0])/2:C[0]>260?90:430)-6)+" "+(y-8)+" l12 8 -12 8"}/>)}
      </g>}
      {vertex&&<path d={"M"+C+" V266"} strokeDasharray="5 5" stroke="currentColor" strokeWidth="2"/>}
      <polygon points={[A,B,C].join(" ")} fill={jade} fillOpacity=".06" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
      {outside&&<><path d={"M"+B+" H476"} stroke="currentColor" strokeWidth="3"/><text x="482" y={B[1]+9}>D</text>
        {step===1&&<Wedge at={B} start={0} span={180-b} r={r*1.2} ink={copper}/>}</>}
      <Wedge at={A} start={0} span={a} r={r} ink={jade}/>
      <Wedge at={B} start={180-b} span={b} r={r} ink={outside?"currentColor":copper}/>
      <Wedge at={C} start={180+a} span={c} r={r} ink={outside?jade:"currentColor"}/>
      {proof&&step>=2&&<Wedge at={C} start={180} span={a} r={r} ink={jade}/>}
      {proof&&step>=3&&<Wedge at={C} start={360-b} span={b} r={r} ink={copper}/>}
      {equal(a,b)&&<><Tick from={A} to={C}/><Tick from={B} to={C}/></>}
      {equal(a,c)&&<><Tick from={A} to={B}/>{!equal(a,b)&&<Tick from={B} to={C}/>}</>}
      {equal(b,c)&&!equal(a,c)&&<><Tick from={A} to={B}/><Tick from={A} to={C}/></>}
      <text x={A[0]-12} y={A[1]+33}>A</text><text x={B[0]+12} y={B[1]+33}>B</text><text x={C[0]} y={C[1]-20}>C</text>
      {vertex&&<circle cx={C[0]} cy={C[1]} r="12" fill={copper} stroke="currentColor" strokeWidth="2"/>}
    </svg>
    {vertex&&<>
      <p>Drag C sideways or move it with the controls. Angles rounded to 0.1°.</p>
      <div className={s.controls}>
        {["Above A","Centre","Above B"].map((label,i)=><button key={label} onClick={()=>change(0,90+i*170)}>{label}</button>)}
        <button disabled={C[1]===48} onClick={()=>change(1,Math.max(48,C[1]-20))}>Raise C</button>
        <button disabled={C[1]===230} onClick={()=>change(1,Math.min(230,C[1]+20))}>Lower C</button>
      </div>
    </>}
    {proof&&<>
      <div className={s.controls}>{["Draw parallel","Match A","Match B"].map((label,i)=>
        <button key={label} aria-pressed={step===i+1} onClick={()=>change(2,i+1)}>{label}</button>)}</div>
      <p>{equation}</p>
    </>}
    {outside&&<button onClick={()=>change(2,1-step)}>{step?"Hide exterior arc":"Mark exterior angle"}</button>}
    {(vertex||proof||sides)&&<table aria-label="Interior angles in degrees"><thead><tr><th>∠CAB</th><th>∠ABC</th><th>∠BCA</th></tr></thead>
      <tbody><tr>{[a,b,c].map((v,i)=><td key={i}>{whole(v)}°</td>)}</tr></tbody></table>}
  </div>;
}
