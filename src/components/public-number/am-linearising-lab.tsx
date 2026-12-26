import type {ActivityProps} from "@/lib/public-activities";
import {axisData,displayAxis,type AmLinearisingModel} from "@/lib/public-am-linearising-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

function scale(values:number[]){
  const lo=Math.min(0,...values),hi=Math.max(0,...values),gap=Math.max(1,hi-lo)*0.07;
  return ticks(lo-gap,hi+gap,5);
}
const show=(v:number|null)=>v===null?"—":displayAxis(v);

export default function AmLinearisingLab({model,values,change}:ActivityProps<AmLinearisingModel>){
  const {formula,variables,rows,point,mode,choices,curves,selected,straight,c,line,guide,domain,report}=axisData(model,values);
  const algebra=model==="amReciprocalAxes"||model==="amSquareAxes";
  const plotted=curves.flat();
  const xs=scale([...plotted.map(p=>p.X),...rows.map(p=>p.X)]);
  const vertical=[...plotted.map(p=>p.Y??0),guide?c:0];
  const divisor=vertical.some(v=>Math.abs(v)>500)?1000:1;
  const ys=scale(vertical.map(v=>v/divisor));
  const choose=(v:number)=>change(algebra?4:3,v);
  return <div className={s.lab}>
    <p><LessonFormula tex={formula}/></p>
    <p>{domain}</p>
    {algebra&&<div>{["No outer operation","Cube","Square root"].map((name,i)=>
      <button key={name} type="button" aria-pressed={values[2]===i} onClick={()=>change(2,i)}>{name}</button>)}</div>}
    <div>{choices.map((name,i)=>
      <button type="button" key={name} aria-pressed={mode===i} onClick={()=>change(algebra?3:2,i)}>{name}</button>)}</div>
    <p><LessonFormula tex={variables}/></p>
    {divisor!==1&&<p>Vertical scale in thousands · <LessonFormula tex="V=Y/1000"/></p>}
    <CurvePlane xs={xs} ys={ys} label={report} horizontal="X" vertical={divisor===1?"Y":"V"}>{({x,y:verticalPixel})=>{
      const y=(v:number)=>verticalPixel(v/divisor);
      return <>
      {guide&&<>
        <path className={s.guide} d={"M"+x(0)+" "+y(c)+"L"+x(guide.X)+" "+y(guide.Y)}/>
        <circle cx={x(0)} cy={y(c)} r="5" fill="var(--page)" stroke="currentColor" strokeWidth="2" data-extension={c}/>
      </>}
      {curves.map((curve,i)=><polyline key={i} className={s.line} data-plot={straight?"line":"relation"}
        points={curve.map(p=>x(p.X).toFixed(2)+","+y(p.Y!).toFixed(2)).join(" ")}/>)}
      {rows.map((p,i)=>p.Y===null?null:<circle className={s.partner} key={i} cx={x(p.X)} cy={y(p.Y)} r="5"/>)}
      {point.Y!==null&&<>
        <path className={s.other} d={"M"+x(0)+" "+y(point.Y)+"H"+x(point.X)+"V"+y(0)}/>
        <circle className={s.point} data-row={selected} cx={x(point.X)} cy={y(point.Y)} r="7"/>
      </>}
      </>;
    }}</CurvePlane>
    {!curves.length?<p>No real points in this window.</p>:straight&&<p><LessonFormula tex={line}/></p>}
    {guide&&<p>Dashed extension to the line intercept</p>}
    {point.Y===null?<p>No real y at x = {show(point.x)}.</p>:
      <p>({show(point.x)}, {show(point.y)}) → ({show(point.X)}, {show(point.Y)})</p>}
    {model==="amSquareAxes"&&<button type="button" onClick={()=>choose(8-selected)}>Opposite input</button>}
    {model==="amPowerAxes"&&<button type="button" onClick={()=>change(4,1-values[4])}>{values[4]?"Restore A":"Use reciprocal of A"}</button>}
    {model==="amExponentialAxes"&&<button type="button" onClick={()=>change(4,1-values[4])}>{values[4]?"Restore b":"Use reciprocal of b"}</button>}
    <table>
      <caption>Choose an x to track · up to 5 significant figures</caption>
      <thead><tr>{["x","y","X","Y"].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>
        <th scope="row"><button type="button" aria-pressed={i+1===selected} onClick={()=>choose(i+1)}>{show(r.x)}</button></th>
        <td>{show(r.y)}</td><td>{show(r.X)}</td><td>{show(r.Y)}</td>
      </tr>)}</tbody>
    </table>
    {rows.some(p=>p.Y===null)&&<p>— means no real value.</p>}
  </div>;
}
