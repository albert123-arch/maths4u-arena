import type {ActivityProps} from "@/lib/public-activities";
import {formData,pairData,systemData,tankData,type AmStraightLinesModel,type describeLine} from "@/lib/public-am-straight-lines-tools";
import type {Point} from "@/lib/public-simple-plane-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {CoordinateGrid} from "./coordinate-grid";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

type Line=ReturnType<typeof describeLine>;
function stroke(line:Line,map:(p:Point)=>Point,style:string,at?:Point){
  if(!line.form)return null;
  const [x,y]=at??line.points[0];
  const [u,v]=map([x,y]);
  const [a,b]=map([x+line.b,y-line.a]);
  const factor=540/Math.hypot(a-u,b-v);
  const dx=(a-u)*factor,dy=(b-v)*factor;
  return <line className={style} x1={u-dx} y1={v-dy} x2={u+dx} y2={v+dy}/>;
}

export default function AmStraightLinesLab({model,values,change}:ActivityProps<AmStraightLinesModel>){
  if(model==="amLineForms"){
    const {line,x,y,lhs,on,report}=formData(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={line.tex}/>{line.form&&<> · <LessonFormula tex={line.form}/></>}</p>
      <CoordinateGrid points={[...line.points,[x,y]]} label={report}>{map=>{
        const [u,v]=map([x,y]);
        return <>
          {stroke(line,map,s.line)}
          <circle cx={u} cy={v} r="7" className={on?s.partner:s.point} data-fits={on}/>
        </>;
      }}</CoordinateGrid>
      <p>Test ({x}, {y}) · <LessonFormula tex={lhs+(on?"=":"\\ne ")+line.c}/></p>
      {line.form?<table><caption>Read off the line</caption>
        <thead><tr><th scope="col">Gradient</th><th scope="col">x-intercept</th><th scope="col">y-intercept</th></tr></thead>
        <tbody><tr><td>{line.m??"Vertical"}</td><td>{line.ix}</td><td>{line.iy}</td></tr></tbody>
      </table>:<p>{report} This is not a single line.</p>}
      <div>
        <button type="button" onClick={()=>change(3,0)}>Test x = 0</button>
        <button type="button" onClick={()=>change(4,0)}>Test y = 0</button>
        <button type="button" onClick={()=>change(2,0)}>Set C = 0</button>
        <button type="button" onClick={()=>change(1,0)} disabled={!line.a}>Make vertical</button>
        <button type="button" onClick={()=>change(0,0)} disabled={!line.b}>Make horizontal</button>
      </div>
    </div>;
  }
  if(model==="amPointLine"){
    const {line,x1,y1,x2,y2,dx,dy,report}=pairData(values);
    const a:Point=[x1,y1],b:Point=[x2,y2];
    return <div className={s.lab}>
      <p>Circle ({x1}, {y1}) · square ({x2}, {y2})</p>
      <CoordinateGrid points={[a,b]} label={report}>{map=>{
        const [x,y]=map(a),[u,v]=map(b);
        return <>
          {stroke(line,map,s.line,a)}
          <path className={s.guide} d={"M"+x+" "+y+"H"+u+"V"+v} data-step={dx+","+dy}/>
          <circle className={s.point} cx={x} cy={y} r="6"/>
          <rect x={u-7} y={v-7} width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none"/>
        </>;
      }}</CoordinateGrid>
      <p>Run {dx} · rise {dy}</p>
      <p>{line.form?<LessonFormula tex={line.form}/>:report}</p>
      <div>
        <button type="button" onClick={()=>change(4,1-values[4])}>Reverse points</button>
        <button type="button" onClick={()=>change(2,values[0])}>Match x</button>
        <button type="button" onClick={()=>change(3,values[1])}>Match y</button>
      </div>
    </div>;
  }
  if(model==="amTankLine"){
    const {start,rate,t,target,end,trial,valid,all,time,reaches,tex,report}=tankData(values);
    const top=Math.max(10,start,start+rate*end,target);
    const finish=rate<0&&end<12?0:start+rate*end;
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/> · 12 minutes or until empty</p>
      <CurvePlane xs={[0,2,4,6,8,10,12]} ys={ticks(0,top,5)} horizontal="t" vertical="V" label={report}>
        {({x,y})=><>
          <path className={s.line} d={"M"+x(0)+" "+y(start)+"L"+x(end)+" "+y(finish)} data-stop={end}/>
          <path className={s.other} d={"M"+x(0)+" "+y(target)+"H"+x(12)}/>
          {reaches&&time!==null&&<circle className={s.partner} cx={x(time)} cy={y(target)} r="6" data-time={time}/>}
          {valid&&<circle className={s.point} cx={x(t)} cy={y(trial)} r="5" data-volume={trial}/>}
        </>}
      </CurvePlane>
      <p>{all?"Target held throughout":"Dashed target "+target+" L"} · {reaches?"Reached":"Out of range"}</p>
      {valid?<svg viewBox="0 0 438 67" aria-hidden="true">
        <rect x="14" y="4" width="410" height="24" className={s.axis}/>
        <rect x="14" y="4" width={410*trial/168} height="24" fill="var(--jade)"/>
        <text x="219" y="54" textAnchor="middle">{trial} L at {t} min · scale 0–168 L</text>
      </svg>:<p>The tank emptied before {t} min.</p>}
      <div>
        <button type="button" onClick={()=>change(2,0)}>At the start</button>
        <button type="button" onClick={()=>change(2,12)}>At 12 min</button>
        <button type="button" onClick={()=>change(1,-rate)} disabled={!rate}>Reverse pump</button>
        <button type="button" onClick={()=>change(3,0)}>Target empty</button>
      </div>
    </div>;
  }
  const {first,second,point,valid,report,exact}=systemData(values);
  const points=[...first.points,...second.points];
  if(point){
    // Leave room for the marker when the shared grid rounds to five- or ten-unit ticks.
    const [x,y]=point,pad=Math.max(2,Math.ceil(Math.max(Math.abs(x),Math.abs(y))/15));
    points.push([x-pad,y-pad],[x+pad,y+pad]);
  }
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={first.tex}/> · <LessonFormula tex={second.tex}/></p>
    <CoordinateGrid points={points} label={report}>{map=>{
      const [x,y]=map(point??[0,0]);
      return <>
        {stroke(first,map,s.line)}
        {stroke(second,map,s.other)}
        {point&&<circle cx={x} cy={y} r="6.5" className={s.point} data-meeting={exact}/>}
      </>;
    }}</CoordinateGrid>
    <p>{valid&&point?"Solid first line · dashed second line":report}</p>
    <div>
      <button type="button" onClick={()=>change(5,second.c-1)} disabled={second.c<=-12}>Second constant −1</button>
      <button type="button" onClick={()=>change(5,second.c+1)} disabled={second.c>=12}>Second constant +1</button>
      <button type="button" onClick={()=>change(1,0)} disabled={!first.a}>First vertical</button>
      <button type="button" onClick={()=>change(3,0)} disabled={!second.b}>Second horizontal</button>
    </div>
  </div>;
}
