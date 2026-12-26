import type {ActivityProps} from "@/lib/public-activities";
import {bisectorData,constructData,directionData,familyData,type AmParallelsModel} from "@/lib/public-am-parallels-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

type MapPoint=(p:Point)=>Point;
const around=([x,y]:Point):Point[]=>[[x-2,y-2],[x+2,y+2]];
function fullLine(map:MapPoint,through:Point,[dx,dy]:Point,style:string){
  if(!dx&&!dy)return null;
  const [x,y]=map(through),k=540/Math.hypot(dx,dy);
  return <line className={style} x1={x-k*dx} y1={y+k*dy} x2={x+k*dx} y2={y-k*dy}/>;
}
function corner(map:MapPoint,at:Point,[dx,dy]:Point,sign=1){
  const [x,y]=map(at),scale=14/Math.hypot(dx,dy);
  const u=scale*dx,v=-scale*dy;
  return <path data-right="true" className={s.axis} d={"M"+(x+u)+" "+(y+v)+"l"+(sign*v)+" "+(-sign*u)+"l"+(-u)+" "+(-v)}/>;
}
function arrow(map:MapPoint,step:Point,style:string){
  const [x,y]=map([0,0]),[u,v]=map(step);
  const dist=Math.hypot(u-x,v-y);
  if(!dist)return null;
  const a=10*(u-x)/dist,b=10*(v-y)/dist;
  return <g>
    <line className={style} x1={x} y1={y} x2={u} y2={v}/>
    <path className={style===s.line?s.line:s.span}
      d={"M"+(u-a-b*0.55)+" "+(v-b+a*0.55)+"L"+u+" "+v+"L"+(u-a+b*0.55)+" "+(v-b-a*0.55)}/>
  </g>;
}

export default function AmParallelsLab({model,values,change}:ActivityProps<AmParallelsModel>){
  if(model==="amLineFamily"){
    const {first,second,point,mode,valid,perpendicular,relation,report}=familyData(values);
    const points=[...first.points,...second.points];
    if(perpendicular&&point)points.push(...around(point));
    return <div className={s.lab}>
      <p><LessonFormula tex={first.tex}/> · <LessonFormula tex={second.tex}/></p>
      <CoordinateGrid points={points} label={report}>{map=><>
        {first.form&&fullLine(map,first.points[0],[first.b,-first.a],s.line)}
        {second.form&&fullLine(map,second.points[0],[second.b,-second.a],s.other)}
        {perpendicular&&point&&corner(map,point,[first.b,-first.a])}
      </>}</CoordinateGrid>
      {valid?<table><caption>Compare gradients</caption>
        <thead><tr><th scope="col">Solid</th><th scope="col">Dashed</th></tr></thead>
        <tbody><tr><td>{first.m??"Vertical"}</td><td>{second.m??"Vertical"}</td></tr></tbody>
      </table>:<p>{report}</p>}
      <div data-relation={relation}>
        {["Original","Both through O","Turn second 90°"].map((label,i)=>
          <button key={i} type="button" aria-pressed={mode===i} onClick={()=>change(6,i)}>{label}</button>)}
      </div>
    </div>;
  }
  if(model==="amDirectionTurn"){
    const {start,end,quarters,before,after,valid,right,report}=directionData(values);
    return <div className={s.lab}>
      <p>Anticlockwise turn · {90*quarters}°</p>
      <CoordinateGrid points={[...around([0,0]),...around(start),...around(end)]} label={report}>{map=><>
        {arrow(map,start,s.line)}
        {arrow(map,end,s.other)}
        {right&&corner(map,[0,0],start,quarters===1?1:-1)}
      </>}</CoordinateGrid>
      {valid?<table><caption>Signed steps</caption>
        <thead><tr><th scope="col">Step</th><th scope="col">Run</th><th scope="col">Rise</th><th scope="col">Gradient</th></tr></thead>
        <tbody>
          <tr><th scope="row">Start</th><td>{start[0]}</td><td>{start[1]}</td><td>{before}</td></tr>
          <tr><th scope="row">Image</th><td>{end[0]}</td><td>{end[1]}</td><td>{after}</td></tr>
        </tbody>
      </table>:<p>{report}</p>}
      <div>{[0,1,2,3].map(q=><button key={q} type="button" onClick={()=>change(2,q)} aria-pressed={quarters===q}>{q*90}°</button>)}</div>
    </div>;
  }
  if(model==="amConstructLine"){
    const {first,second,point,exact,anchor,normal,valid,same,report}=constructData(values);
    const points=[...first.points,...around(anchor),...second.points.filter(([x,y])=>Math.max(Math.abs(x),Math.abs(y))<=14)];
    if(point)points.push(...around(point));
    return <div className={s.lab}>
      <p>Given <LessonFormula tex={first.tex}/> · P {showPoint(anchor)}</p>
      <CoordinateGrid points={points} label={report}>{map=>{
        const [x,y]=map(anchor);
        return <>
          {first.form&&fullLine(map,first.points[0],[first.b,-first.a],s.line)}
          {fullLine(map,anchor,[second.b,-second.a],s.other)}
          {point&&corner(map,point,[first.b,-first.a])}
          <circle cx={x} cy={y} r="6" className={s.point} data-anchor={anchor.join(",")}/>
        </>;
      }}</CoordinateGrid>
      {valid?<p>Dashed <LessonFormula tex={second.form!}/></p>:<p>{report}</p>}
      {same&&<p>The two lines coincide.</p>}
      {point&&<p>Foot of perpendicular {exact}</p>}
      <div>
        <button type="button" aria-pressed={!normal} onClick={()=>change(5,0)}>Parallel</button>
        <button type="button" aria-pressed={!!normal} onClick={()=>change(5,1)}>Perpendicular</button>
        <button type="button" onClick={()=>change(3,0)}>P on y-axis</button>
        <button type="button" onClick={()=>change(4,0)}>P on x-axis</button>
      </div>
    </div>;
  }
  const {a,b,valid,motion,foot,probe,bisects,line,left,right,report}=bisectorData(values);
  return <div className={s.lab}>
    <p>A {showPoint(a)} · B {showPoint(b)}</p>
    <CoordinateGrid points={[a,b,...around(foot),...around(probe)]} label={report}>{map=>{
      const [x,y]=map(a),[u,v]=map(b),[fx,fy]=map(foot),[px,py]=map(probe);
      return <>
        {valid&&<>
          <path className={s.guide} d={"M"+x+" "+y+"L"+px+" "+py+"L"+u+" "+v}/>
          <line className={s.line} x1={x} y1={y} x2={u} y2={v}/>
          {fullLine(map,foot,[-motion[1],motion[0]],s.other)}
          {corner(map,foot,values[4]<=2?motion:[-motion[0],-motion[1]])}
          <circle cx={px} cy={py} r="6" className={s.point} data-equal={bisects}/>
          <rect x={fx-5} y={fy-5} width="10" height="10" stroke="currentColor" strokeWidth="2" fill="none"/>
        </>}
        <circle className={s.partner} cx={x} cy={y} r="5"/>
        <circle className={s.partner} cx={u} cy={v} r="5"/>
      </>;
    }}</CoordinateGrid>
    {valid?<><p>F {showPoint(foot)} · P {showPoint(probe)}</p>
      <p>Dashed <LessonFormula tex={line.form!}/></p>
      <table><caption>Compare squared distances</caption>
        <thead><tr><th scope="col">PA²</th><th scope="col">PB²</th></tr></thead>
        <tbody><tr><td>{left}</td><td>{right}</td></tr></tbody>
      </table></>:<p>{report}</p>}
    <div>
      <button type="button" onClick={()=>change(4,1)}>Quarter point</button>
      <button type="button" onClick={()=>change(4,2)}>Midpoint</button>
      <button type="button" onClick={()=>change(5,-values[5])} disabled={!values[5]}>Reflect P in AB</button>
    </div>
  </div>;
}
