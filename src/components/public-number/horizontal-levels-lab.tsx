import type {ActivityProps} from "@/lib/public-activities";
import {horizontal,estimate,levelsLabs,type LevelsModel} from "@/lib/public-horizontal-levels-tools";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

export default function LevelsLab({model,values:v,change}:ActivityProps<LevelsModel>){
  const {h,k,d,a,at,formula,roots}=horizontal(v),level=v[3],show=!!v.at(-1);
  const test=model==="lvEstimate",probe=test?v[4]:h,rows=estimate(test?v:[...v.slice(0,4),h]);
  const extent=Math.max(3,Math.sqrt(Math.max(0,d))+0.6);
  const xs=ticks(Math.min(0,h-extent,probe-0.1),Math.max(0,h+extent,probe+0.1));
  const edge=k+a*Math.max(5,Math.max(0,d)*1.2),heights=[k,level,edge,0];
  const ys=ticks(Math.min(...heights)-1,Math.max(...heights)+1);
  const heading="y = "+formula+" and y = "+level;
  return <div className={s.lab}>
    <p>{heading}</p>
    <CurvePlane xs={xs} ys={ys} label={heading+". "+roots.length+" intersection"+(roots.length===1?"":"s")+(test?". Estimate x = "+probe:"")}>
      {({x,y,lo,hi})=><>
        {test&&<rect x={x(rows[0].x)} y="26" width={x(rows[2].x)-x(rows[0].x)} height="270" opacity=".3" className={s.point}/>}
        <path d={tracePath(lo,hi,x,y,at)} className={s.line}/>
        <line x1={x(lo)} x2={x(hi)} y1={y(level)} y2={y(level)} className={s.other}/>
        {test&&<path d={"M"+x(probe)+" 26V296"} className={s.guide}/>}
        {show&&roots.map(t=><g key={t}>
          <line x1={x(t)} x2={x(t)} y1={y(level)} y2={y(0)} className={s.guide}/>
          <circle cx={x(t)} cy={y(level)} r="7" className={s.point}/>
        </g>)}
      </>}
    </CurvePlane>
    <button type="button" onClick={()=>change(3,0)}>At zero</button>
    <button type="button" onClick={()=>change(3,k)}>At the turn</button>
    <button type="button" aria-pressed={show} onClick={()=>change(v.length-1,Number(!show))}>Mark solutions</button>
    {show&&<p aria-live="polite">{levelsLabs[model].result(v)}</p>}
    {test&&<>
      <p>Estimate x = {probe}</p>
      <button type="button" onClick={()=>change(4,Number((probe-0.1).toFixed(1)))} disabled={probe<=-12}>Back 0.1</button>
      <button type="button" onClick={()=>change(4,Number((probe+0.1).toFixed(1)))} disabled={probe>=12}>Forward 0.1</button>
      <table>
        <caption>Height minus the line level</caption>
        <thead><tr><th scope="col">x</th><th scope="col">Height</th><th scope="col">Difference</th></tr></thead>
        <tbody>{rows.map(({x,height,gap})=><tr key={x}>
          <th scope="row">{x}</th><td>{height}</td><td>{gap}</td>
        </tr>)}</tbody>
      </table>
    </>}
  </div>;
}
