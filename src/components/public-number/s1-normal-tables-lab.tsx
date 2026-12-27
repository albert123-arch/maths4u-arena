import type {ActivityProps} from "@/lib/public-activities";
import {tableEntry,tableTrial,type S1NormalTablesModel} from "@/lib/public-s1-normal-tables-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {NormalCurve} from "./s1-normal-curve";
import s from "./curve-plane.module.css";

function Lookup({row,col}:{row:number;col:number}){
  const columns=[-1,0,1].map(n=>Math.max(1,Math.min(8,col))+n);
  return <table>
    <caption>Φ(z) · left areas to 4 decimal places</caption>
    <thead><tr><th scope="col">Row</th>{columns.map(c=><th key={c} scope="col">{(c/100).toFixed(2)}</th>)}</tr></thead>
    <tbody>{[-1,0,1].map(n=>{
      const r=Math.max(1,row)+n;
      return <tr key={r}><th scope="row">{(r/10).toFixed(1)}</th>
        {columns.map(c=>{
          const p=tableEntry((10*r+c)/100).toFixed(4);
          return <td key={c}>{r===row&&c===col?<mark>{p}</mark>:p}</td>;
        })}
      </tr>;
    })}</tbody>
  </table>;
}

export default function S1NormalTablesLab({model,values,change}:ActivityProps<S1NormalTablesModel>){
  const d=tableTrial(model,values),{a,b,c,raw,cell,mirror,band,outside,view}=d;
  const lo=band?(outside?-24:-20):raw?-24:0,hi=band?(outside?0:20):24;
  const measured=d.x<0?"("+d.x+")":d.x;
  return <div className={s.lab}>
    {raw&&<p><LessonFormula tex={"X\\sim N("+d.mean+","+d.sd+"^2)"}/></p>}
    <RailPlot title={"P("+d.event+")"} desc={"Standard normal curve. Shaded region: "+d.event}
      caption={band?"Drag the first cut · z = "+d.z:cell||mirror?"Row "+(a/10).toFixed(1)+" + column "+(b/100).toFixed(2):"x = "+d.x+" · z = "+d.z}
      lo={lo} hi={hi} probe={a} formatTick={v=>v/10} move={v=>change(0,v)}>
      <NormalCurve boundaries={d.boundaries} spans={d.spans} mean={raw?d.mean:undefined} sd={d.sd}/>
    </RailPlot>
    {(cell||mirror)&&<>
      <div>{[0,1,2,3,4,5,6,7,8,9].map(i=><button type="button" aria-pressed={b===i}
        key={i} onClick={()=>change(1,i)}>{(i/100).toFixed(2)}</button>)}</div>
      {mirror&&<div>
        <button type="button" onClick={()=>change(2,c^1)}>Reflect</button>
        <button type="button" onClick={()=>change(2,c^2)}>Switch side</button>
      </div>}
      <Lookup row={a} col={b}/>
    </>}
    {raw&&<div>
      <button type="button" onClick={()=>change(1,b%5+1)}>Change scale</button>
      <button type="button" onClick={()=>change(2,1-c)}>Switch side</button>
    </div>}
    {band&&<div><p>Second cut at z = {b/10}</p>
      <button type="button" disabled={b===(outside?0:-20)} onClick={()=>change(1,b-1)}>Move left</button>
      <button type="button" disabled={b===(outside?24:20)} onClick={()=>change(1,b+1)}>Move right</button>
      <button type="button" onClick={()=>change(1,-a)}>Equal distances</button>
    </div>}
    <Modes view={view} choose={v=>change(values.length-1,v)}/>
    {view>0&&<p>{d.hint}</p>}
    {view===2&&<>
      {raw&&<p><LessonFormula tex={"z=\\dfrac{"+measured+"-"+d.mean+"}{"+d.sd+"}="+d.z}/></p>}
      {mirror&&<p>Φ({d.z}) ≈ {tableEntry(d.z).toFixed(4)}</p>}
      {(band||d.right)&&<p>Table calculation<br/>{d.working}</p>}
      <p data-table-report>{d.report}</p>
    </>}
  </div>;
}
