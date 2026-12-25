import type {ActivityProps} from "@/lib/public-activities";
import {plotTable9,type PlotLine9Model} from "@/lib/public-s9-plotting-functions-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function PlotLine9Lab({values:v,change}:ActivityProps<PlotLine9Model>){
  const {rules,names,output,report}=plotTable9(v);
  const x=v[4],extent=Math.max(Math.abs(x),3);
  const xs=Array.from(new Set([-3,-2,-1,0,1,2,3,x])).sort((a,b)=>a-b);
  const styles=[s.line,s.other,s.axis,s.guide];
  const tags=["solid","long dash","thin","short dash"];
  return <div className={s.lab}>
    {names.map((name,i)=><p key={name}>{"ABCD"[i]} · {name} · {tags[i]}</p>)}
    <CoordinateGrid points={xs.flatMap(u=>rules.map(f=>[u,f(u)] as [number,number]))} label={"Graph window for "+names.join(", ")+". Selected input "+x}>{map=><>
      {rules.map((f,i)=>{
        const start=map([-extent,f(-extent)]),end=map([extent,f(extent)]);
        const control=map([0,2*f(0)-(f(-extent)+f(extent))/2]);
        return <g key={i}>
          {v[5]===2&&<path className={styles[i]} d={"M"+start.join(" ")+"Q"+control.join(" ")+" "+end.join(" ")}/>}
          {v[5]>0&&xs.map(u=>{
            const [a,b]=map([u,f(u)]);
            return <circle key={u} cx={a} cy={b} r={u===x?6:3.5} className={u===x?s.point:s.partner}/>;
          })}
        </g>;
      })}
    </>}</CoordinateGrid>
    <button type="button" onClick={()=>change(5,(v[5]+1)%3)}>{["Plot pairs","Draw graph","Clear graph"][v[5]]}</button>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Value table</button>
    {!!v[6]&&<><p>{report}</p><table>
      <caption>Outputs for each rule</caption>
      <thead><tr><th scope="col">x</th>{rules.map((_,i)=><th key={i} scope="col">{"ABCD"[i]}</th>)}</tr></thead>
      <tbody>{xs.map(u=><tr key={u}><th scope="row">{u}</th>{rules.map((_,i)=><td key={i}>{output(u,i)}</td>)}</tr>)}</tbody>
    </table></>}
  </div>;
}
