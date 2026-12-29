import type {Activity,ActivityProps} from "@/lib/public-activities";
import {graphScale,type GraphTrial} from "@/lib/public-fs-graph";
import {LessonFormula} from "../lesson-formula";
import {RailPlot,Modes,jade,copper,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function StatisticsLab({trial:t,activity,values,change}:{
  trial:GraphTrial;activity:Activity;values:number[];change:ActivityProps["change"];
}){
  const {chart:g}=t,{X,Y,trace,fill}=graphScale(g);
  const [k,b,view]=values,[[step,lo,hi,by],[flag,min,max,delta]]=activity.fields;
  return <div className={s.lab}>
    <p><LessonFormula tex={t.formula}/></p>
    <RailPlot title={t.title} desc={t.title+". "+t.guide+" "+t.caption+". "+t.report}
      lo={lo} hi={hi} probe={k} move={i=>change(0,i)} caption={t.caption}>
      {g.y.map(y=><g key={y}>
        <path d={"M72 "+Y(y)+"H396"} className={y?s.grid:s.axis}/>
        <text x="61" y={Y(y)+6} textAnchor="end">{y}</text>
      </g>)}
      {g.x.map(x=><g key={x}>
        <path d={"M"+X(x)+" 63V274"} className={x?s.grid:s.axis}/>
        <text x={X(x)} y="301">{x}</text>
      </g>)}
      <text x="72" y="46">{g.vertical}</text>
      <text x="425" y="301">{g.horizontal??"x"}</text>
      {g.shades?.map((b,i)=>b.hi>b.lo&&<path key={i} data-band={i} d={fill(b)} fill={b.second?copper:jade} opacity=".36"/>)}
      {g.curves.map((c,i)=><path key={i} data-curve={i} d={trace(c)} className={c.second?s.other:s.line}/>)}
      {g.marks?.map(({x,y,open,project,second},i)=><g key={i}>
        {project&&<path d={"M72 "+Y(y)+"H"+X(x)+"V"+Y(0)} className={s.guide}/>}
        <circle data-ordinate={i} cx={X(x)} cy={Y(y)} r="5.5" fill={open?paper:second?jade:copper}
          stroke={open?copper:paper} strokeWidth="2.5"/>
      </g>)}
    </RailPlot>
    <p>{t.guide}</p>
    <div>
      <button type="button" disabled={k<=lo} onClick={()=>change(0,k-by)}>Decrease {step}</button>
      <button type="button" disabled={k>=hi} onClick={()=>change(0,k+by)}>Increase {step}</button>
      {min===0&&max===1?
        <button type="button" aria-pressed={!!b} onClick={()=>change(1,1-b)}>{flag}</button>:
        <>
          <button type="button" disabled={b<=min} onClick={()=>change(1,b-delta)}>Decrease {flag}</button>
          <button type="button" disabled={b>=max} onClick={()=>change(1,b+delta)}>Increase {flag}</button>
        </>}
    </div>
    <Modes view={view} choose={i=>change(2,i)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<p data-stat-report>{t.report}</p>}
    {view===2&&t.table&&<table>
      <caption>{t.table.caption}</caption>
      <thead><tr>{t.table.head.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{t.table.rows.map(([label,...cells])=><tr key={label}>
        <th scope="row">{label}</th>
        {cells.map((value,i)=><td key={i}>{value}</td>)}
      </tr>)}</tbody>
    </table>}
  </div>;
}
