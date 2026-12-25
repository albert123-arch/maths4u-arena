import type {ActivityProps} from "@/lib/public-activities";
import {powerBranches9,type Order9Model} from "@/lib/public-s9-order-of-operations-tools";
import s from "./curve-plane.module.css";

export default function Order9Lab({values:v,change}:ActivityProps<Order9Model>){
  const [x,m,k,p,stage]=v,result=powerBranches9(v),e=p===2?"²":"³";
  const add=k<0?"− "+(-k):"+ "+k,product="× "+m;
  const lines=[
    {title:m+"x"+e+" "+add,steps:["Power "+p,product,add],values:[x**p,m*x**p,result[0]]},
    {title:"("+m+"x)"+e+" "+add,steps:[product,"Power "+p,add],values:[m*x,(m*x)**p,result[1]]},
    {title:m+"(x "+add+")"+e,steps:[add,"Power "+p,product],values:[x+k,(x+k)**p,result[2]]}
  ];
  return <div className={s.lab}>
    <p>Start each path at x = {x}</p>
    <svg role="img" viewBox="0 0 450 353" aria-label={lines.map((row,i)=>"ABC"[i]+" "+row.title+". "+row.steps.map((z,j)=>z+(stage>j?" gives "+row.values[j]:"")).join(", ")).join(". ")}>
      {lines.map(({title,steps,values},i)=><g key={i} transform={"translate("+(75+150*i)+" 0)"} textAnchor="middle">
        <text y="21">{"ABC"[i]}</text><text y="49">{title}</text>
        {steps.map((op,j)=><g key={j} transform={"translate(0 "+(78+94*j)+")"}>
          <path d="M0 -23v15m-5 -5l5 5 5-5" className={s.axis}/>
          <rect x="-62" width="124" height="64" rx="8" fill={j<stage?"var(--jade)":"var(--copper)"} fillOpacity={j<stage ? .24 : .08} stroke="currentColor"/>
          <text y="23">{op}</text><text y="49">{j<stage?values[j]:"?"}</text>
        </g>)}
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(4,stage===3?0:stage+1)}>{stage===3?"Hide results":"Next level"}</button>
    <button type="button" onClick={()=>change(3,5-p)}>{p===2?"Use cubes":"Use squares"}</button>
    <button type="button" onClick={()=>change(0,-x)}>Reverse sign</button>
  </div>;
}
