import type {ActivityProps} from "@/lib/public-activities";
import {cubicData,cubicPieces,type AmCubicGraphsModel} from "@/lib/public-am-cubic-graphs-tools";
import {LessonFormula} from "../lesson-formula";
import {CurvePlane,ticks} from "./curve-plane";
import s from "./curve-plane.module.css";

export default function AmCubicGraphsLab({model,values,change}:ActivityProps<AmCubicGraphsModel>){
  const d=cubicData(model,values);
  const {a,k,roots,t,view,formula,fold,zoom,comparison,contacts,base,value,f,ends,options,report}=d;
  const points=zoom?roots:[...roots,0,t],pad=zoom?0.4:view===3?1.4:0.8;
  const xs=ticks(Math.min(...points)-pad,Math.max(...points)+pad,5);
  const ys=ticks(Math.min(-0.1,d.low),Math.max(0.1,d.high),5);
  const overlay=fold&&view===1,signs=view===2&&(model==="amCubicAxes"||model==="amCubicScale");
  return <div className={s.lab+" "+s.wideAxis}>
    <p><LessonFormula tex={"f(x)="+formula}/>{model==="amCubicScale"&&" · k = "+k}</p>
    <div>{options.map((label,i)=>
      <button type="button" key={label} aria-pressed={view===i} onClick={()=>change(6,i)}>{label}</button>)}</div>
    <p><LessonFormula tex={fold?"y=\\lvert f(x)\\rvert":"y=f(x)"}/>
      {overlay&&" · dashed original"}{comparison&&" · dashed for k = 1"}{zoom&&" · close-up"}{view===3&&" · dashed y = 2"}</p>
    <CurvePlane xs={xs} ys={ys} label={(fold?"Modulus of cubic. ":"Cubic. ")+report}>
      {({x,y,lo,hi})=>{
        const path=(reflected:boolean,divisor=1)=>cubicPieces(d,lo,hi,reflected).map(({l,r,start,left,right,end},i)=>{
          const h=(r-l)/3;
          return (i?"":"M"+x(l)+" "+y(start/divisor))+"C"+x(l+h)+" "+y(left/divisor)+" "+
            x(r-h)+" "+y(right/divisor)+" "+x(r)+" "+y(end/divisor);
        }).join("");
        return <>
          {view===3&&<line className={s.other} data-level="2" x1={x(lo)} x2={x(hi)} y1={y(2)} y2={y(2)}/>}
          {(overlay||comparison)&&<path className={s.other} data-reference="true" d={path(false,comparison?k:1)}/>}
          <path className={s.line} data-curve={fold?"modulus":"cubic"} d={path(fold)}/>
          {!zoom&&<>
            <path className={s.guide} d={"M"+x(t)+" "+y(0)+"V"+y(value(t))}/>
            {(overlay||comparison)&&<circle className={s.point} cx={x(t)} cy={y(overlay?f(t):base(t))} r="5"/>}
            <circle className={s.partner} data-test-height={value(t)} cx={x(t)} cy={y(value(t))} r="6"/>
            <rect className={s.dot} x={x(0)-5} y={y(value(0))-5} width="10" height="10"/>
          </>}
          {contacts.map(p=><circle key={p.x} className={s.point} data-zero={p.x} cx={x(p.x)} cy={y(0)} r="5"/>)}
        </>;
      }}
    </CurvePlane>
    {zoom?<p>Close-up of the roots. The y-axis may be outside the frame.</p>:
      <p>Test point ({t}, {value(t)}){comparison&&" · at k = 1 the height is "+base(t)}
        {overlay&&" · originally ("+t+", "+f(t)+")"}</p>}
    {model==="amCubicRoots"?<div>
      <button type="button" onClick={()=>change(1,a)}>Match second to first</button>
      <button type="button" onClick={()=>change(2,a)}>Match third to first</button>
    </div>:<div>
      {model==="amCubicAxes"&&<button type="button" onClick={()=>change(0,0)}>First root at zero</button>}
      {model==="amCubicScale"&&[1,2,3,4].map(n=>
        <button type="button" key={n} aria-pressed={Math.abs(k)===n} onClick={()=>change(3,n)}>Scale {n}</button>)}
      <button type="button" onClick={()=>change(4,k>0?1:0)}>Reverse sign</button>
    </div>}
    {signs&&<p>At x = {t}, the signs of k and the three factors in order are{" "}
      {[k,...roots.map(r=>t-r)].map(n=>n>0?"+":n<0?"−":"0").join(" · ")}. The product is {f(t)}.</p>}
    {view>0&&<>
      <table>
        <caption>Axis intersections</caption>
        <thead><tr><th scope="col">Point</th><th scope="col">Root</th><th scope="col">Shape</th></tr></thead>
        <tbody>{contacts.map(({x,count,action})=><tr key={x}>
          <th scope="row">({x}, 0)</th><td>{["Simple","Double","Triple"][count-1]}</td><td data-contact={x}>{action}</td>
        </tr>)}</tbody>
      </table>
      <p>y-intercept (0, {value(0)}). {ends}</p>
    </>}
  </div>;
}
