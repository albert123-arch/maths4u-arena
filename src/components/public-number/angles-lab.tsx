import type {PointerEvent,ReactNode} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {angleExpression,equations,headings,measured,modTurn,rayDirection,tryAngles,type AnglesModel} from "@/lib/public-angles-tools";
import s from "./angles-lab.module.css";

type Props=ActivityProps<AnglesModel>;
const teal="var(--jade)",warm="var(--copper)",ink="currentColor",muted="var(--muted)";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function at(angle:number,r:number){
  const t=angle*Math.PI/180;
  return {x:r*Math.cos(t),y:-r*Math.sin(t)};
}
function centre(angle:number,r:number){
  const {x,y}=at(angle,r);
  return {cx:x,cy:y};
}
function point(angle:number,r:number){
  const {x,y}=at(angle,r);
  return x+" "+y;
}
function Label({angle,r,children,color=ink}:{angle:number;r:number;children:ReactNode;color?:string}){
  const {x,y}=at(angle,r);
  return <text x={x} y={y+7} fill={color}>{children}</text>;
}
function Ray({angle,length=140,color=ink}:{angle:number;length?:number;color?:string}){
  return <path d={"M0 0L"+point(angle,length)} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"/>;
}
function Arc({start,span,r,color=teal}:{start:number;span:number;r:number;color?:string}){
  if(!span)return null;
  if(Math.abs(span)>=360)return <circle r={r} fill={color} fillOpacity=".09" stroke={color} strokeWidth="3"/>;
  const arc="M"+point(start,r)+"A"+r+" "+r+" 0 "+(Math.abs(span)>180?1:0)+" "+(span>0?0:1)+" "+point(start+span,r);
  return <><path d={arc+"L0 0Z"} fill={color} fillOpacity=".13"/><path d={arc} stroke={color} strokeWidth="3" fill="none"/></>;
}
function drag(e:PointerEvent<SVGSVGElement>,y:number,angle:(n:number)=>void){
  const svg=e.currentTarget,m=svg.getScreenCTM();
  if(!m||!e.isPrimary)return;
  if(e.type==="pointerdown")svg.setPointerCapture(e.pointerId);
  else if(!svg.hasPointerCapture(e.pointerId))return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  if(Math.hypot(p.x-260,p.y-y)<20)return;
  angle(rayDirection(p.x-260,p.y-y));
}
function Turn({model,values:[a,b,c],change}:Props){
  const draw=model==="sweepRay",start=draw?c:a,span=!draw&&c?-b:b;
  const onMove=(e:PointerEvent<SVGSVGElement>)=>drag(e,176,n=>change(1,modTurn(n-start)));
  const near=b<=15||b>=345;
  return <>
    <svg role="img" aria-label={"Angle at O from OA to OB, "+(span<0?"clockwise":"anticlockwise")+", "+b+" degrees"}
      viewBox="0 0 520 352" data-drag={draw} onPointerDown={draw?onMove:undefined} onPointerMove={draw?onMove:undefined}>
      <g transform="translate(260 176)">
        {draw&&range(36).map(i=><path key={i} d={"M"+point(i*10,138)+"L"+point(i*10,i%9===0?127:133)} stroke={muted}/>)}
        <Arc start={start} span={span} r={67}/>
        <Ray angle={start}/><Ray angle={start+span} color={teal}/>
        <circle r="5"/><circle {...centre(start+span,140)} r={draw?10:5} fill={teal}/>
        <Label angle={start} r={158}>{near?"A, B":"A"}</Label>
        {!near&&<Label angle={start+span} r={158} color={teal}>B</Label>}
        <Label angle={start+span/2+180} r={29}>O</Label>
      </g>
    </svg>
    <div>{draw?"Drag B anticlockwise · target "+a+"°":(c?"Clockwise":"Anticlockwise")+" from OA"}</div>
    <div className={s.controls}>
      {draw?<><button onClick={()=>change(1,90)}>Quarter turn</button><button onClick={()=>change(1,180)}>Half-turn</button></>:
        <button onClick={()=>change(2,1-c)}>Reverse direction</button>}
      <button onClick={()=>change(1,360-b)}>Use 360° minus this turn</button>
    </div>
  </>;
}
function Marks({values:[n,rotation]}:Props){
  const offset=n===2?66:0;
  return <svg role="img" aria-label={["Matching arrows on AB and CD","AB crosses CD with a small square","AB is split at M with matching ticks and a square","Equal ticks on AM and MB"][n-1]} viewBox="0 0 520 360">
    <g transform={"translate(260 180) rotate("+(-rotation)+")"}>
      {n===1?[-58,58].map((y,i)=><g key={i} transform={"translate(0 "+y+")"}>
        <path d="M-145 0h290M-12 -10L6 0l-18 10" stroke={teal} strokeWidth="3" fill="none"/>
        <text x="-161" y="7">{i?"C":"A"}</text><text x="161" y="7">{i?"D":"B"}</text>
      </g>):<>
        <path d="M-163 0h326" stroke={ink} strokeWidth="3"/>
        <text x="-180" y="7">A</text><text x="180" y="7">B</text>
        {n<4&&<g transform={"translate("+offset+" 0)"}>
          <path d="M0 -115V115M0 -22h22v22" stroke={teal} strokeWidth="3" fill="none"/>
          <text y="-129">C</text><text y="144">D</text>
        </g>}
        {n>=3&&<><path d="M-88 -11l9 22M79 -11l9 22" stroke={warm} strokeWidth="4"/>
          <circle r="4"/><text x="-20" y="28">M</text></>}
      </>}
    </g>
  </svg>;
}

function Trial({values:[n,x]}:Props){
  const data=equations[n-1],{l,r,total,valid,correct}=tryAngles([n,x]);
  const max=Math.max(total,l+r,l,r,1),width=(v:number)=>440*Math.max(0,v)/max;
  const rule=total===90?"Inside a right angle":total===180?"On a straight line":total===360?"Around a point":"Vertically opposite";
  return <>
    <svg role="img" aria-label={rule+". "+angleExpression(data.left)+" and "+angleExpression(data.right)+", test x = "+x} viewBox="0 0 520 235">
      <text x="260" y="30">{rule}</text>
      <text x="260" y="74">({angleExpression(data.left)})° and ({angleExpression(data.right)})°</text>
      <rect x="40" y="103" height="32" width={width(l)} fill={teal}/>
      <rect x={total?40+width(l):40} y={total?103:155} height="32" width={width(r)} fill={warm}/>
      {total>0&&<>
        <path d={"M"+(40+width(total))+" 89v66"} stroke={ink} strokeWidth="3"/>
        <text x="260" y="181">Target {total}°</text>
      </>}
      <text x="260" y="221">{!valid?"Check the possible angle sizes":correct?"The relationship holds":"Adjust the trial value"}</text>
    </svg>
    <span className={s.detail}>Trial x = {x} · {l}° and {r}°</span>
  </>;
}
function Parallel({values:[a,tilt,first,second],change}:Props){
  const dx=74/Math.tan(a*Math.PI/180);
  return <>
    <svg role="img" aria-label={"Transversal across two lines. Top sectors A through D and lower sectors E through H anticlockwise from the right. Selected "+headings[first-1]+" and "+headings[second+3]+". "+(tilt?"No parallel marks.":"Matching parallel marks.")} viewBox="0 0 520 340">
      <g transform="translate(260 170)">
        <path d={"M"+point(a,-153/Math.sin(a*Math.PI/180))+"L"+point(a,153/Math.sin(a*Math.PI/180))} stroke={muted} strokeWidth="3"/>
      </g>
      {[first,second].map((selected,i)=>{
        const base=i?tilt:0,n=a-base;
        return <g key={i} transform={"translate("+(260+(i?-dx:dx))+" "+(170+(i?74:-74))+")"}>
          <path d={"M"+point(base,-164)+"L"+point(base,164)} stroke={ink} strokeWidth="3"/>
          {!tilt&&<path d="M-135 -8l15 8 -15 8" stroke={ink} strokeWidth="3" fill="none"/>}
          {[base,a,base+180,a+180].map((start,j)=>{
            const span=j%2?180-n:n,chosen=j+1===selected;
            return <g key={j}>
              {chosen&&<Arc start={start} span={span} r={44} color={i?warm:teal}/>}
              <Label angle={start+span/2} r={61} color={chosen?i?warm:teal:ink}>{headings[i*4+j]}</Label>
            </g>;
          })}
          <circle r="4"/>
        </g>;
      })}
    </svg>
    {[first,second].map((v,i)=><div className={s.controls} key={i} role="group" aria-label={i?"Lower sector":"Upper sector"}>
      {range(4).map(k=><button key={k} aria-pressed={v===k+1} onClick={()=>change(2+i,k+1)}>{headings[k+4*i]}</button>)}
    </div>)}
    <button disabled={!tilt} onClick={()=>change(1,0)}>Make parallel</button>
  </>;
}
export default function AnglesLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="turnArms"||model==="sweepRay"?<Turn {...props}/>:model==="readMarks"?<Marks {...props}/>:
      model==="angleScale"?<Scale {...props}/>:model==="angleEquation"?<Trial {...props}/>:
      model==="parallelTest"?<Parallel {...props}/>:<Sectors {...props}/>}
  </div>;
}
function Scale({values:[n,reading,left,show],change}:Props){
  const target=measured[n-1],angle=(t:number)=>left?180-t:t;
  const move=(e:PointerEvent<SVGSVGElement>)=>drag(e,252,v=>{
    const onScale=v>180?(v>270?0:180):v;
    change(1,angle(onScale));
  });
  return <>
    <svg role="img" viewBox="0 0 520 295" data-drag={true}
      aria-label={"Protractor with baseline OA to the "+(left?"left":"right")+". Ray OB at "+target+" degrees from OA. Pointer at "+reading+" degrees."}
      onPointerDown={move} onPointerMove={move}>
      <g transform="translate(260 252)">
        {show&&<>
          <path d="M-211 0A211 211 0 0 1 211 0Z" fill="var(--tint)" stroke={muted} strokeWidth="1.5"/>
          {range(181).map(i=><path key={i} d={"M"+point(i,211)+"L"+point(i,i%10===0?188:i%5===0?194:202)} fill="none" stroke={ink} strokeWidth={i%5===0?1.7:.8}/>)}
          <path d="M-220 0H220M0 -222v12" stroke={muted} strokeWidth="2"/>
        </>}
        <Arc start={angle(0)} span={left?-target:target} r={55}/>
        <Ray angle={angle(0)} length={219}/><Ray angle={angle(target)} length={225} color={teal}/>
        <path d={"M0 0L"+point(angle(reading),215)} stroke={warm} strokeWidth="3.5" strokeDasharray="7 5"/>
        {show&&range(10).map(i=><g key={i} fontSize="18" paintOrder="stroke" stroke="var(--tint)" strokeWidth="4"
          strokeLinejoin="round" transform={i===0||i===9?"translate(0 -14)":undefined}>
          <Label angle={20*i} r={172} color={i===0||i===9?warm:ink}>{20*i}</Label>
          <Label angle={20*i} r={139} color={teal}>{180-20*i}</Label>
        </g>)}
        <circle {...centre(angle(reading),215)} r="8" fill={warm}/>
        <circle r="5"/><text y="30">O</text><text x={left?-235:235} y="8">A</text>
        <Label angle={angle(target)} r={239} color={teal}>B</Label>
      </g>
    </svg>
    <span className={s.detail}>Drag the dotted pointer · {reading}° from OA</span>
    <div className={s.controls}>
      <button onClick={()=>change(3,1-show)}>{show?"Cover scale":"Show scale"}</button>
      <button onClick={()=>change(2,1-left)}>Mirror arms</button>
      <button onClick={()=>change(1,0)}>Set zero</button>
    </div>
  </>;
}
function Sectors({model,values:[a,b,c]}:Props){
  const line=model==="lineSectors",full=model==="fullPoint";
  const spans=line?[a,180-a]:full?[a,b,c,360-a-b-c]:[a,180-a,a,180-a];
  if(full&&spans[3]<=0)return <svg role="img" aria-label="No space for a fourth sector" viewBox="0 0 520 150">
    <text x="260" y="52">{a}° + {b}° + {c}° = {a+b+c}°</text><text x="260" y="112">Reduce a sector to leave a gap.</text>
  </svg>;
  return <svg role="img" aria-label={line?"A, O and C are collinear with angle AOB "+a+" degrees":full?"At O, consecutive angles "+a+", "+b+", "+c+" degrees and a gap":"Two intersecting lines with sectors A to D in order. A is "+a+" degrees."} viewBox="0 0 520 344">
    <g transform="translate(260 172)">
      {spans.map((value,i)=>{
        const angle=(full?0:b)+spans.slice(0,i).reduce((s,v)=>s+v,0);
        return <g key={i}>
          <Arc start={angle} span={value} r={58} color={i%2?warm:teal}/>
          <Ray angle={angle} length={135}/>
          {line&&<Label angle={angle} r={154}>{headings[i]}</Label>}
          {value>=13&&<Label angle={angle+value/2} r={91}>{line?(i?"?":a+"°"):full&&i===3?"?":headings[i]}</Label>}
        </g>;
      })}
      {line&&<><Ray angle={b+180} length={135}/><Label angle={b+180} r={154}>C</Label><Label angle={b-90} r={28}>O</Label></>}
      <circle r="5"/>
    </g>
  </svg>;
}
