import type {ActivityProps} from "@/lib/public-activities";
import {hinge,opposite,swing,triangle,voyage,type TriangleRulesModel} from "@/lib/public-triangle-rules-tools";
import {approx,rad} from "@/lib/public-right-triangle-ratios-tools";
import s from "./triangle-rules-lab.module.css";

type Props=ActivityProps<TriangleRulesModel>;
function Toggle({values,change,children}:Props&{children:string}){
  const i=values.length-1;
  return <button type="button" aria-pressed={!!values[i]} onClick={()=>change(i,1-values[i])}>{children}</button>;
}
function Drawing(props:Props){
  const {values:v,model}=props,pair=model==="srPair",join=model==="srHinge",show=!!v[3];
  const t=pair?opposite(v):join?hinge(v):triangle(v);
  if(!t)return <>
    <svg viewBox="0 0 400 190" role="img" aria-label={pair?"The two angles already reach or exceed 180 degrees.":"The two shorter sides cannot span the longest side to form a triangle."}>
      {pair?<><path d="M35 140H365" className={s.base}/>
        {[v[0],180-v[1]].map((angle,i)=><line key={i} className={s.leg} x1={i?365:35} x2={(i?365:35)+85*Math.cos(angle*rad)} y1="140" y2={140-85*Math.sin(angle*rad)}/>)}
        <text x="200" y="45">A + B = {v[0]+v[1]}°</text></>:<>{[...v.slice(0,3)].sort((a,b)=>b-a).map((a,i,x)=>
        <g key={i}><path className={i?s.leg:s.base} d={"M30 "+(40+52*i)+"h"+274*a/x[0]}/><text x="350" y={46+52*i}>{a}</text></g>)}</>}
    </svg>
    <button type="button" onClick={()=>props.change(pair?(v[0]>v[1]?0:1):v.indexOf(Math.max(...v.slice(0,3))),pair?Math.max(1,179-Math.min(v[0],v[1])):v.slice(0,3).sort((a,b)=>b-a)[1])}>{pair?"Reduce the larger angle":"Shorten the longest side"}</button>
  </>;
  const {a,b,c,A}=t,u=b*Math.cos(A*rad),h=b*Math.sin(A*rad);
  const left=Math.min(0,u),right=Math.max(c,u),k=Math.min(296/(right-left),175/h);
  const x=200-(left+right)*k/2,y=140+h*k/2,end=x+c*k,cx=x+u*k,cy=y-h*k;
  const angles=triangle([a,b,c])!;
  return <>
    <svg viewBox="0 0 400 280" role="img" aria-label={"AB has length "+approx(c)+", AC has length "+approx(b)+". Angle A is "+approx(A)+" degrees. "+(!join||show?"The third side BC is opposite A.":"The free ends B and C are open.")}>
      <path className={s.base} d={"M"+end+" "+y+"H"+x+"L"+cx+" "+cy}/>
      {(!join||show)&&<line className={s.leg} x1={cx} x2={end} y1={cy} y2={y}/>}
      <path className={s.dash} d={"M"+cx+" "+cy+"V"+y+"H"+x}/>
      <text x={x-9} y={y+27}>A</text><text x={end+9} y={y+27}>B</text><text x={cx} y={cy-14}>C</text>
      {[[x,y],[end,y],[cx,cy]].map(([u,v],i)=><circle key={i} cx={u} cy={v} r="4"/>)}
    </svg>
    <p>a = BC · b = AC · c = AB</p>
    <Toggle {...props}>{pair?"Show lengths":join?"Join B to C":"Mark angles"}</Toggle>
    {show&&<p>{pair||join?"a ≈ "+approx(a)+" · b ≈ "+approx(b)+" · c ≈ "+approx(c):
      "A ≈ "+approx(angles.A)+"° · B ≈ "+approx(angles.B)+"° · C ≈ "+approx(angles.C)+"°"}</p>}
  </>;
}
function Circle(props:Props){
  const {values:v}=props,[,a,,show]=v,{foot,height,solutions}=swing(v);
  const left=Math.min(0,foot-a),right=Math.max(a/4,foot+a);
  const k=Math.min(312/(right-left),208/(a+Math.max(height,a)));
  const origin=200-k*(right+left)/2,cx=origin+foot*k,cy=36+a*k,y=cy+height*k;
  return <>
    <svg viewBox="0 0 400 294" role="img" aria-label={"Ray AB extends right from A. The circle centred on C has radius "+a+". "+(show?"There are "+solutions.length+" valid intersections.":"Count the points where it meets the open ray.")}>
      <circle cx={cx} cy={cy} r={a*k} className={s.ring}/>
      <path d={"M"+origin+" "+y+"H384l-10 -6m10 6l-10 6"} className={s.base}/>
      <line className={s.base} x1={origin} y1={y} x2={cx} y2={cy}/>
      <path d={"M"+cx+" "+cy+"V"+y+"H"+origin} className={s.dash}/>
      <circle cx={cx} cy={cy} r="4"/><text x={cx} y={cy-11}>C</text>
      <circle cx={origin} cy={y} r="4"/><text x={origin-10} y={y+25}>A</text>
      {!!show&&solutions.map(({c},i)=><g key={i}>
        <line className={s.leg} x1={cx} y1={cy} x2={origin+c*k} y2={y}/>
        <circle cx={origin+c*k} cy={y} r="5"/><text x={origin+c*k+(i?-4:12)} y={y+(i?45:25)}>{i?"B₂":solutions.length===1?"B":"B₁"}</text>
      </g>)}
    </svg>
    <Toggle {...props}>Mark intersections</Toggle>
    {!!show&&<p>Height ≈ {approx(height)}{solutions.map(({c},i)=>" · AB"+(i+1)+" ≈ "+approx(c))}</p>}
  </>;
}
function Route(props:Props){
  const {a,b,back}=voyage(props.values),pts=[{x:0,y:0},a,b];
  const min=Math.min(0,a.x,b.x),top=Math.min(0,a.y,b.y),w=Math.max(0,a.x,b.x)-min,h=Math.max(0,a.y,b.y)-top,k=Math.min(300/w,162/h);
  const points=pts.map(p=>[200+k*(p.x-min-w/2),166+k*(p.y-top-h/2)]);
  return <>
    <svg viewBox="0 0 400 300" role="img" aria-label={"Sail from O to P on a bearing of "+props.values[0]+" degrees, then from P to Q on "+props.values[2]+" degrees. North is up."}>
      <polyline className={s.base} points={points.map(p=>p.join(",")).join(" ")}/>
      {!!props.values[4]&&back&&<line className={s.leg} x1={points[2][0]} y1={points[2][1]} x2={points[0][0]} y2={points[0][1]}/>}
      {points.map(([x,y],i)=>i===2&&!back?null:<g key={i} transform={"translate("+x+" "+y+")"}>
        <path className={s.dash} d="M0 0V-48l-6 9m6 -9l6 9"/><text y="-55">N</text>
        <circle r="5"/><text y="25">{!back&&!i?"O = Q":"OPQ"[i]}</text>
      </g>)}
    </svg>
    <Toggle {...props}>Return line</Toggle>
    {!!props.values[4]&&back&&<p>Q → O · {back.bearing}</p>}
  </>;
}

export default function TriangleRulesLab(props:Props){
  const View=props.model==="srVoyage"?Route:props.model==="srSwing"?Circle:Drawing;
  return <div className={s.lab}><View {...props}/></div>;
}
