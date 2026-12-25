import type {ActivityProps} from "@/lib/public-activities";
import {divideLine9,kitePoints9,shrinking9,type Segments9Model} from "@/lib/public-s9-line-segments-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function Segments9Lab({model,values:v,change}:ActivityProps<Segments9Model>){
  const last=v.length-1,show=!!v[last];
  const check=<button type="button" aria-pressed={show} onClick={()=>change(last,1-v[last])}>Check point</button>;
  if(model==="s9ShrinkTower"){
    const {squares,corner,report}=shrinking9(v);
    return <div className={s.lab}>
      <CoordinateGrid points={[[v[0],0],[0,v[0]*2]]} label={v[1]+" squares against the vertical axis, each half as wide as the previous one"}>{(map,unit)=><>
        {squares.map(({width,base},j)=>{
          const [x,y]=map([0,base+width]),[a,b]=map([width,base]);
          return <g key={j}><rect x={x} y={y} width={unit*width} height={unit*width} className={s.line}/><circle cx={a} cy={b} r="4" className={s.partner}/></g>;
        })}
        {!!v[2]&&<polyline points={[map(corner(0)),map([0,v[0]*2])].join(" ")} className={s.other}/>}
        {show&&<circle cx={map(corner(v[1]))[0]} cy={map(corner(v[1]))[1]} r="6" className={s.point}/>}
      </>}</CoordinateGrid>
      <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Join corners</button>
      {check}{show&&<p>{report}</p>}
    </div>;
  }
  if(model==="s9KitePoints"){
    const {vertices,report}=kitePoints9(v);
    return <div className={s.lab}>
      <CoordinateGrid points={vertices} label={"Vertical axis x = "+v[0]+", right vertex "+vertices[1].join(", ")}>{map=>{
        const points=vertices.map(map);
        return <>
          <polyline points={points.slice(0,3).join(" ")} className={s.line}/>
          {show&&<polyline points={[points[2],points[3],points[0]].join(" ")} className={s.span}/>}
          <polyline points={[points[0],points[2]].join(" ")} className={s.guide}/>
          <polyline points={[points[1],show?points[3]:map([v[0],v[1]])].join(" ")} className={s.other}/>
          {points.slice(0,show?4:3).map(([x,y],i)=><circle key={i} cx={x} cy={y} r="6" className={s.point}/>)}
        </>;
      }}</CoordinateGrid>
      <p>Top ({vertices[0].join(", ")}) · right ({vertices[1].join(", ")}) · bottom ({vertices[2].join(", ")})</p>
      {check}{show&&<p>{report}</p>}
    </div>;
  }
  const {joins,point,label,report}=divideLine9(v);
  return <div className={s.lab}>
    <CoordinateGrid points={joins} label={"From A "+label(0)+" to B "+label(v[4])+" in "+v[4]+" equal parts. Step "+v[5]}>{map=>{
      const p=point(v[5]),[x,y]=map(p);
      return <>
        <polyline className={s.guide} points={joins.map(map).join(" ")}/>
        <polyline className={s.line} points={[map(point(0)),map(point(v[4]))].join(" ")}/>
        {!!v[6]&&<polyline className={s.other} points={[map([p[0],0]),[x,y],map([0,p[1]])].join(" ")}/>}
        {joins.map(map).map(([a,b],i)=><circle key={i} cx={a} cy={b} r="4" className={s.partner}/>)}
        <circle cx={x} cy={y} r="7" className={s.point}/>
      </>;
    }}</CoordinateGrid>
    <p>A {label(0)} · B {label(v[4])} · step {v[5]}</p>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Trace coordinates</button>
    <button type="button" disabled={v[5]>=26} onClick={()=>change(5,v[5]+1)}>Take a step</button>
    {check}{show&&<p>{report}</p>}
  </div>;
}
