import type {ActivityProps} from "@/lib/public-activities";
import {candidates,level,type ProgrammingModel} from "@/lib/public-programming-tools";
import s from "./programming-lab.module.css";

const X=(n:number)=>48+n*68,Y=(n:number)=>441-n*68;
const coords=(p:number[][])=>p.map(([x,y])=>X(x)+","+Y(y)).join(" ");
const ticks=[0,1,2,3,4,5,6];
export default function ProgrammingLab({model,values,change}:ActivityProps<ProgrammingModel>){
  const [n,a,b,k,t]=values,plan=model==="lpPlan",slide=model==="lpLevel";
  const points=candidates(n).filter(([x])=>!t||x===k);
  const limit="x + 2y ≤ 8 · 2x + y ≤ "+n;
  const line=slide?level(values):[];
  const sub=plan?"Trial ("+a+", "+b+")":a+"x + "+b+"y"+(slide?" = "+k:" · whole batches");
  return <div className={s.lab}>
    <p>{limit}<br/>{sub}</p>
    <svg viewBox="0 0 510 494" role="img" aria-label={limit+". "+sub+". Shaded plans exceed a resource limit."}>
      <polygon className={s.shade} points={coords([[0,4],[6,1],[6,6],[0,6]])}/>
      <polygon className={s.shade} points={coords([[(n-6)/2,6],[n/2,0],[6,0],[6,6]])}/>
      {ticks.map(i=><g key={i}>
        <path className={s.grid} d={"M48 "+Y(i)+"H456M"+X(i)+" 33V441"}/>
        <text x={X(i)} y="473">{i}</text><text x="23" y={Y(i)+8}>{i}</text>
      </g>)}
      <text x="484" y="450">x</text><text x="48" y="23">y</text>
      <path className={s.edge} d="M48 33V441H456M48 169L456 373"/>
      <polyline className={s.edge} points={coords([[(n-6)/2,6],[n/2,0]])}/>
      {plan?<circle cx={X(a)} cy={Y(b)} r="12" className={s.ring}/>:slide?<>
        {line.length>0&&(line[0][0]===line[1][0]?<circle cx={X(6)} cy={Y(6)} r="5" fill="currentColor"/>:<polyline className={s.level} points={coords(line)}/>)}
        {!!t&&[[0,0],[n/2,0],[(2*n-8)/3,(16-n)/3],[0,4]].map(([x,y])=><circle key={x+","+y} cx={X(x)} cy={Y(y)} r="7" fill="currentColor"/>)}
      </>:points.map(([x,y])=><circle key={x+","+y} cx={X(x)} cy={Y(y)} r="7" fill="currentColor"/>)}
    </svg>
    {slide&&!line.length&&<p>Target outside the grid</p>}
    <button type="button" onClick={()=>change(0,19-n)}>Limit {19-n}</button>
    {plan?<><button type="button" disabled={b===0} onClick={()=>change(2,b-1)}>y − 1</button>
      <button type="button" disabled={b===6} onClick={()=>change(2,b+1)}>y + 1</button></>:slide?<>
      <button type="button" disabled={k===30} onClick={()=>change(3,k+1)}>Raise target</button>
      <button type="button" aria-pressed={!!t} onClick={()=>change(4,1-t)}>{t?"Hide corners":"Mark corners"}</button>
    </>:<>
      <button type="button" aria-pressed={!!t} onClick={()=>change(4,1-t)}>{t?"All columns":"One column"}</button>
      <table><caption>Best in each visible column</caption><thead><tr><th scope="col">x</th><th scope="col">y</th><th scope="col">Value</th></tr></thead>
        <tbody>{points.filter(([x,y])=>!points.some(([u,v])=>u===x&&v>y)).map(([x,y])=><tr key={x}><th scope="row">{x}</th><td>{y}</td><td>{a*x+b*y}</td></tr>)}</tbody></table>
      {!points.length&&<p>No feasible point in this column.</p>}
    </>}
  </div>;
}
