import type {ProofPanel} from "@/lib/public-fp1-proof";
import {valueAt} from "@/lib/public-fp1-roots";
import s from "./curve-plane.module.css";
import {copper} from "./am-vector-plane";

export function RootMap({p}:{p:Extract<ProofPanel,{kind:"rootMap"}>}){
  const {roots,images,labels,order}=p,centre=(h:number)=>105+179*h/(roots.length-1);
  return <>
    <text x="76" y="61">Old root</text>
    <text x="351" y="61">New value</text>
    {roots.map((x,i)=>{
      const a=centre(i),b=centre(order.indexOf(i)),missing=images[i]===null;
      const colour=i%2?copper:"currentColor";
      return <g key={i} data-root-image={labels[i]}>
        <rect x="30" y={a-20} width="92" height="40" rx="9" fill={colour} fillOpacity=".08" stroke={colour}/>
        <text x="76" y={a+6}>{x}</text>
        <path d={"M126 "+a+"C195 "+a+" 210 "+b+" 279 "+b} stroke={colour} strokeWidth="2.5"
          strokeDasharray={missing?"2 5":i%2?"8 4":""} fill="none"/>
        <path d={"M271 "+(b-7)+"l9 7-9 7"} stroke={colour} strokeWidth="2.5" fill="none"/>
        <rect x="286" y={b-20} width="130" height="40" rx="9" fill={colour} fillOpacity=".08" stroke={colour}
          strokeDasharray={missing?"3 4":""}/>
        <text x="351" y={b+6}>{labels[i]}</text>
      </g>;
    })}
  </>;
}

export function RatioGrid({p}:{p:Extract<ProofPanel,{kind:"ratios"}>}){
  const {roots,values,diagonal}=p;
  return <>
    <text x="220" y="62">Row divided by column</text>
    {roots.map((v,i)=><g key={i}>
      <text x={135+100*i} y="100">{v}</text>
      <text x="48" y={148+62*i}>{v}</text>
      {values[i].map((value,j)=>{
        const removed=i===j&&!diagonal;
        return <g key={j} transform={"translate("+(135+100*j)+" "+(142+62*i)+")"} data-ratio-included={!removed}>
          <rect x="-45" y="-26" width="90" height="52" rx="7" fill={copper} fillOpacity={removed?0:.1}
            stroke={removed?"currentColor":copper} strokeDasharray={removed?"4 3":""}/>
          <text y="6" textDecoration={removed?"line-through":"none"}>{value}</text>
        </g>;
      })}
    </g>)}
  </>;
}

export function RootSelection({p}:{p:Extract<ProofPanel,{kind:"selection"}>}){
  const {roots,chosen,value,total}=p;
  const points=roots.length===3?[[220,88],[350,215],[90,215]]:[[96,88],[344,88],[344,217],[96,217]];
  const line=chosen.map(h=>points[h].join(",")).join(" ");
  return <>
    <polygon points={points.map(v=>v.join(",")).join(" ")} className={s.grid}/>
    {chosen.length===2?<polyline points={line} className={s.line}/>:
      <polygon points={line} stroke={copper} strokeWidth="3" fill={copper} fillOpacity=".14"/>}
    {roots.map((v,h)=>{
      const mark=chosen.includes(h);
      return <g key={h} data-selected-position={mark?"ABCD"[h]:undefined}
        transform={"translate("+points[h].join(" ")+")"}>
        <circle r="34" fill="var(--page)" stroke={mark?copper:"currentColor"} strokeWidth={mark?3:1}/>
        <text y="-5">{"ABCD"[h]}</text>
        <text y="20">{v}</text>
      </g>;
    })}
    <text x="220" y="282">Selected product = {value}</text>
    <text x="220" y="311">Sum of all products = {total}</text>
  </>;
}

export function RootPlot({p}:{p:Extract<ProofPanel,{kind:"polynomial"}>}){
  const {real,coefficients}=p;
  const roots=Array.from(new Set(real)).sort((a,b)=>a-b);
  const low=Math.min(...roots,0),high=Math.max(...roots,0),span=Math.max(high-low,2);
  const pad=Math.max(.8,span/7),left=low-pad,right=high+pad;
  const X=(t:number)=>42+356*(t-left)/(right-left);
  const samples=Array.from({length:241},(_,k)=>left+(right-left)*k/240);
  const points=[...samples,...roots].sort((a,b)=>a-b).map(x=>[x,valueAt(coefficients,x)]);
  const values=points.map(([,v])=>v),min=Math.min(0,...values),max=Math.max(0,...values);
  const Y=(v:number)=>248-180*(v-min)/(max-min||1);
  return <>
    <path d={"M26 "+Y(0)+"H413M"+X(0)+" 51V264"} className={s.axis}/>
    <text x="421" y={Y(0)+6}>x</text><text x={X(0)} y="46">y</text>
    <polyline points={points.map(([x,y])=>X(x)+","+Y(y)).join(" ")} className={s.line}/>
    {roots.map((r,i)=>{
      const x=X(r),y=Y(0),count=real.filter(v=>v===r).length;
      const label=roots.some((z,h)=>h!==i&&Math.abs(X(z)-x)<42)&&i%2?314:286;
      return <g key={r} data-real-zero={r} data-multiplicity={count}>
        <path d={"M"+x+" "+(y+9)+"V"+(label-18)} className={s.grid}/>
        <circle cx={x} cy={y} r="6" className={s.point}/>
        {count>1&&<circle cx={x} cy={y} r="10" fill="none" stroke={copper} strokeWidth="2"/>}
        <text x={x} y={label}>{r}</text>
      </g>;
    })}
    {!roots.length&&<text x="220" y="301">No real roots</text>}
  </>;
}
