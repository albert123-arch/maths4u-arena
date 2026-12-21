import type {ActivityProps} from "@/lib/public-activities";
import {budget,compare,estimationLabs,relative,signs,squareCheck,type EstimationModel} from "@/lib/public-estimation-tools";
import styles from "./estimation-lab.module.css";

const jade="var(--jade)",copper="var(--copper)";
type Row=[string,number,string];
function Bars({rows}:{rows:Row[]}){
  const min=Math.min(0,...rows.map(r=>r[1])),max=Math.max(0,...rows.map(r=>r[1]));
  const x=(n:number)=>30+460*(n-min)/(max-min||1);
  return <>
    {rows.map(([label,value,colour],i)=><g key={i} transform={"translate(0 "+(i*77)+")"}>
      <text y="31" x="260">{label}</text>
      <rect x="30" y="44" width="460" height="18" fill="var(--edge)" rx="5"/>
      <rect x={Math.min(x(0),x(value))} y="44" width={Math.abs(x(0)-x(value))} height="18" fill={colour} rx="5"/>
      <path d={"M"+x(0)+" 40v26"} stroke="currentColor" strokeWidth="2"/>
    </g>)}
  </>;
}
export default function EstimationLab({model,values:v,change}:ActivityProps<EstimationModel>){
  const custom=model==="estChoose",pair=custom||model==="estCompare",i=custom?4:2;
  const [a,b]=v;
  const base=(rows:Row[],message:string)=><>
    <Bars rows={rows}/><text x="260" y={rows.length*77+31} fontWeight="bold">{message}</text>
  </>;
  function plot(){
    if(pair){
      const r=compare(v,custom),op=" "+signs[r.op]+" ";
      return base([
        [a+op+b+" "+r.actual.text,r.actual.value,jade],
        [r.x+op+r.y+" "+r.estimate.text,r.estimate.value,copper]
      ],r.direction);
    }
    if(model==="estError"){
      const r=relative(v);
      return base([["Actual · "+a,a,jade],["Estimate · "+b,b,copper]],"Error "+r.percent.text+"%");
    }
    if(model==="estBudget"){
      const r=budget(v);
      return base([
        ["Budget · $"+v[2].toFixed(2),v[2],"currentColor"],
        [a+" × $"+r.rounded.toFixed(2)+" = $"+r.estimate.toFixed(2),r.estimate,copper],
        [a+" × $"+b.toFixed(2)+" = $"+r.total.toFixed(2),r.total,jade]
      ],r.enough?"Within budget":"Over budget");
    }
    const r=squareCheck(v),scale=128/Math.max(Math.sqrt(a),b);
    return <>
      {[a,r.square].map((area,j)=>{
        const side=Math.sqrt(area)*scale;
        return <g key={j} transform={"translate("+(133+254*j)+" 0)"}>
          <text y="28">{j?"Trial · "+b+"²":"Target area"}</text>
          <rect x={-side/2} y={173-side} width={side} height={side} fill={j?copper:jade} fillOpacity=".21" stroke={j?copper:jade} strokeWidth="2"/>
          <text y="203">{area}</text>
        </g>;
      })}
      <path d="M27 173H493" stroke="currentColor"/>
      <text x="260" y="243" fontWeight="bold">Trial side · {r.side}</text>
    </>;
  }
  return <div className={styles.lab}>
    <svg role="img" aria-label={estimationLabs[model].result(v)} viewBox={"0 0 520 "+(model==="estBudget"?282:model==="estRoot"?262:210)}>{plot()}</svg>
    {pair&&<>
      <div className={styles.keys}>{["Add","Subtract","Multiply","Divide"].map((name,k)=>
        <button type="button" key={k} aria-pressed={v[i]===k} onClick={()=>change(i,k)}>{name}</button>
      )}</div>
      <p>Original above, estimate below. The tick marks zero.</p>
    </>}
    {model==="estRoot"&&<div className={styles.keys}>
      <button type="button" disabled={b===1} onClick={()=>change(1,b-1)}>One less</button>
      <button type="button" disabled={b===100} onClick={()=>change(1,b+1)}>One more</button>
    </div>}
    {model==="estError"&&<p>Absolute gap {relative(v).gap} ÷ {a} × 100 gives the percentage error.</p>}
    {model==="estBudget"&&<p>Using the rounded price, the order looks {budget(v).predicted?"affordable":"too expensive"}. Compare the exact cost with the budget.</p>}
  </div>;
}
