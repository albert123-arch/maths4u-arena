import type {ActivityProps} from "@/lib/public-activities";
import {axisTriangle,cornerPlot,diagonalTest,slidingSide,type AmPolygonsModel} from "@/lib/public-am-polygons-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

const frame=(points:Point[])=>points.flatMap(([x,y]):Point[]=>[[x-3,y-3],[x+3,y+3]]);
const list=(points:Point[])=>points.map((p,i)=>"ABCDE"[i]+" "+showPoint(p)).join(" · ");
function segment([x,y]:Point,[u,v]:Point,style=s.other){
  return <line className={style} x1={x} y1={y} x2={u} y2={v}/>;
}
function outline(points:Point[],fill=true){
  const coords=points.join(" ");
  const used=points.slice();
  const cx=points.reduce((n,p)=>n+p[0],0)/points.length,cy=points.reduce((n,p)=>n+p[1],0)/points.length;
  return <>
    {fill&&<polygon points={coords} fill="var(--jade)" opacity=".14"/>}
    <polygon points={coords} className={s.line}/>
    {points.map(([x,y],i)=>{
      const angle=Math.atan2(y-cy,x-cx);
      const position=[0,1,-1,2,-2,3,-3,4].map((offset):Point=>{
        const a=angle+offset*Math.PI/4;
        return [x+18*Math.cos(a),y+18*Math.sin(a)];
      }).find(([u,v])=>u>52&&u<392&&v>28&&v<364&&used.every(([a,b])=>Math.hypot(a-u,b-v)>16));
      if(position)used.push(position);
      return <g key={i}>
        <circle className={i?s.partner:s.point} cx={x} cy={y} r="5"/>
        {position&&<text x={position[0]} y={position[1]+5} textAnchor="middle" paintOrder="stroke" stroke="var(--page)" strokeWidth="4">{"ABCDE"[i]}</text>}
      </g>;
    })}
  </>;
}

export default function AmPolygonsLab({model,values,change}:ActivityProps<AmPolygonsModel>){
  if(model==="amAxisTriangle"){
    const {line,area,points,report}=axisTriangle(values);
    const {a,b,tex,ix,iy}=line;
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <CoordinateGrid points={frame(points)} label={report}>{map=>{
        const [x,y]=map(points[1]??points[0]),t=540/(Math.hypot(a,b)||1);
        return <>
          {area&&<polygon points={points.map(map).join(" ")} fill="var(--jade)" opacity=".2" data-area={area}/>}
          {line.form&&segment([x-b*t,y-a*t],[x+b*t,y+a*t],s.line)}
          {line.points.map((p,i)=>{
            const [u,v]=map(p);
            return <circle key={i} cx={u} cy={v} r="6" className={s.point}/>;
          })}
        </>;
      }}</CoordinateGrid>
      {line.form&&<p>x-intercept {ix} · y-intercept {iy}</p>}
      <p>{area?"Area = ½ × |"+ix+"| × |"+iy+"| = "+area:report}</p>
      <div>
        <button type="button" onClick={()=>change(0,-a)}>Reflect in y-axis</button>
        <button type="button" onClick={()=>change(1,-b)}>Reflect in x-axis</button>
        <button type="button" onClick={()=>change(2,0)}>Set constant to zero</button>
      </div>
    </div>;
  }
  if(model==="amDiagonalTest"){
    const {points,ac,bd,sides,diagonals,mode,shape,report}=diagonalTest(values);
    const items=mode?diagonals:sides,labels=mode?["AC","BD"]:["AB","BC","CD","DA"];
    return <div className={s.lab}>
      <p>{list(points)}</p>
      <CoordinateGrid points={frame(points)} label={report}>{map=>{
        const corners=points.map(map),[x,y]=map(ac),[u,v]=map(bd);
        return <>
          {outline(corners,false)}
          {!!mode&&<>
            {segment(corners[0],corners[2])}{segment(corners[1],corners[3],s.guide)}
            <circle cx={x} cy={y} r="5" className={s.point}/>
            <rect x={u-8} y={v-8} width="16" height="16" className={s.axis}/>
          </>}
        </>;
      }}</CoordinateGrid>
      <div>{["Sides","Diagonals","Complete ABCD"].map((name,i)=><button type="button" key={i} aria-pressed={i===mode} onClick={()=>change(8,i)}>{name}</button>)}</div>
      {mode===2&&<p>Trial D is replaced by the constructed vertex.</p>}
      {!!mode&&<p>AC midpoint (dot) {showPoint(ac)} · BD midpoint (box) {showPoint(bd)}</p>}
      <table><caption>{shape}</caption>
        <thead><tr><th scope="col">Line</th><th scope="col">Gradient</th><th scope="col">Length²</th></tr></thead>
        <tbody>{items.map(({m,square},i)=><tr key={i}><th scope="row">{labels[i]}</th><td>{m}</td><td>{square}</td></tr>)}</tbody>
      </table>
    </div>;
  }
  if(model==="amSlidingSide"){
    const {points,b,t,height,foot,vertical,area,edge,report}=slidingSide(values);
    return <div className={s.lab}>
      <p>{list(points)}</p>
      <CoordinateGrid points={frame([...points,foot])} label={report}>{map=>{
        const vertices=points.map(map),[x,y]=map(foot),[u,v]=vertices[vertices.length-1];
        const [a,b]=vertices[0],[c,d]=vertices[1];
        const dx=Math.abs(a-x)>Math.abs(c-x)?a-x:c-x,dy=Math.abs(b-y)>Math.abs(d-y)?b-y:d-y;
        const size=Math.min(10,Math.hypot(u-x,v-y)/2,Math.hypot(dx,dy)/2);
        return <>
          {segment([x,y],vertices[0],s.guide)}
          {outline(vertices)}
          {!!height&&<>
            {segment([x,y],[u,v])}
            <path className={s.axis} d={"M"+(x+Math.sign(dx)*size)+" "+(y+Math.sign(dy)*size)+"l"+Math.sign(u-x)*size+" "+Math.sign(v-y)*size+"l"+(-Math.sign(dx)*size)+" "+(-Math.sign(dy)*size)}/>
          </>}
        </>;
      }}</CoordinateGrid>
      {height?<><p data-area={area}>Area = ½ × ({b} + {t}) × {height} = {area}</p>
        <p>Perimeter <LessonFormula tex={edge.tex}/></p></>:<p>{report}</p>}
      <div>
        <button type="button" onClick={()=>change(5,0)}>Align starts</button>
        <button type="button" onClick={()=>change(3,b)}>Match lengths</button>
        <button type="button" onClick={()=>change(3,0)}>Triangle</button>
        <button type="button" onClick={()=>change(6,1-vertical)}>{vertical?"Horizontal bases":"Vertical bases"}</button>
      </div>
    </div>;
  }
  const {points,w,h,q,scale,valid,change:gain,area,edge,report}=cornerPlot(values);
  return <div className={s.lab}>
    <p>{list(points)}</p>
    <CoordinateGrid points={frame(points)} label={report}>{map=>{
      const vertices=points.map(map);
      return <>
        {valid&&q!==0&&<polygon points={vertices.slice(2).join(" ")} fill="var(--copper)" opacity=".27"/>}
        {outline(vertices,valid)}
        {q!==0&&segment(vertices[2],vertices[4])}
      </>;
    }}</CoordinateGrid>
    {valid?<><p data-area={area}>Grid area = {w} × {h} {gain<0?"−":"+"} {Math.abs(gain)} = {area}</p>
      <p>Grid perimeter <LessonFormula tex={edge.tex}/></p>
      <p>1 unit = {scale} m · 1 square unit = {scale**2} m²</p>
      <p>{report}</p></>:<p>{report}</p>}
    <div>
      <button type="button" onClick={()=>change(3,-q)}>Reflect peak or notch</button>
      <button type="button" onClick={()=>change(3,0)}>Flatten edge</button>
      <button type="button" onClick={()=>change(4,1)}>Use unit scale</button>
    </div>
  </div>;
}
