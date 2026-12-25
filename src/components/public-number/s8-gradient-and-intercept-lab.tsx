import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {Grid8,GridLine8,GridPoint8,lineLabel8} from "./s8-plotting-graphs-lab";
import {riseRun,fromTwo,lineFamily,type Gradient8Model} from "@/lib/public-s8-gradient-and-intercept-tools";

function axesFor(x:number[],y:number[]){
  const units=(values:number[])=>Math.max(1,Math.ceil(Math.max(...values.map(n=>Math.abs(n)))/10));
  return {sx:units(x),sy:units(y)};
}
export default function Gradient8Lab({model,values:v,change}:ActivityProps<Gradient8Model>){
  const [a,b,c,d,t]=v;
  if(model==="s8LineFamily"){
    const {a:y,b:w}=lineFamily(v),axes=axesFor([t-1,t+1],[b,d,y,w]);
    return <div className={s.lab}>
      <p>A (solid) · {lineLabel8(a,b)}<br/>B (dashed) · {lineLabel8(c,d)}</p>
      <Grid8 {...axes} description={"At x = "+t+", A has height "+y+" and B has height "+w}>
        <GridLine8 {...axes} m={a} c={b}/>
        <GridLine8 {...axes} m={c} c={d} second/>
        <GridPoint8 {...axes} x={t} y={y}/>
        <GridPoint8 {...axes} x={t} y={w} square/>
      </Grid8>
      <button type="button" onClick={()=>change(2,a)}>Match gradients</button>
      <button type="button" onClick={()=>change(3,b)}>Match intercepts</button>
      <table><caption>Compare outputs</caption>
        <thead><tr><th scope="col">x</th><th scope="col">A</th><th scope="col">B</th><th scope="col">B − A</th></tr></thead>
        <tbody>{[t-1,t,t+1].map(x=><tr key={x}><th scope="row">{x}</th><td>{a*x+b}</td><td>{c*x+d}</td><td>{c*x+d-a*x-b}</td></tr>)}</tbody>
      </table>
    </div>;
  }
  const step=model==="s8RiseRun",run=riseRun(v),x=step?c:a,y=step?run.a:b,u=step?c+d:c,w=step?run.b:d;
  const found=fromTwo([x,y,u,w]),m=step?a:found.kind==="line"?found.m:undefined,start=step?b:found.kind==="line"?found.c:undefined;
  const axes=axesFor([x,u],[y,w,t&&start?start:0]);
  const label="P ("+x+", "+y+") · Q ("+u+", "+w+")";
  return <div className={s.lab}>
    <p>{step&&lineLabel8(a,b)+" · "}{label}</p>
    <Grid8 {...axes} description={label+(t?". Horizontal change "+(u-x)+", vertical change "+(w-y):"")}>
      {m!==undefined&&start!==undefined&&<GridLine8 {...axes} m={m} c={start}/>}
      {found.kind==="vertical"&&<line x1={x} x2={x} y1={-10*axes.sy} y2={10*axes.sy} className={s.line} vectorEffect="non-scaling-stroke"/>}
      {t===1&&<>
        <path d={"M"+x+" "+y+"H"+u+"V"+w} className={s.other} vectorEffect="non-scaling-stroke"/>
        {!step&&start!==undefined&&<GridPoint8 {...axes} x={0} y={start} small/>}
      </>}
      <GridPoint8 {...axes} x={x} y={y}/>
      <GridPoint8 {...axes} x={u} y={w} square/>
    </Grid8>
    <button type="button" aria-pressed={!!t} onClick={()=>change(4,1-t)}>{step?"Step triangle":"Mark intercept"}</button>
    {step&&<button type="button" onClick={()=>change(3,-d)}>Reverse step</button>}
    {t===1&&<p>Horizontal change {u-x} · vertical change {w-y}</p>}
    {!step&&t===1&&<p>{found.kind==="line"?"Vertical-axis crossing (0, "+found.intercept+")":found.kind==="vertical"?"The two inputs coincide.":"One point alone does not determine a line."}</p>}
  </div>;
}
