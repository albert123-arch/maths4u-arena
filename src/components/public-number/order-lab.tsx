import {useState,type ReactNode} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {equalOps,operations,orderPaths,type Expression,type OrderModel} from "@/lib/public-order-tools";
import s from "./order-lab.module.css";

function Tree({expression:e}:{expression:Expression}){
  const [step,reveal]=useState(0);
  function leaves(node:Expression):number{
    return node.children?leaves(node.children[0])+leaves(node.children[1]):1;
  }
  const gap=520/leaves(e),paths:ReactNode[]=[],boxes:ReactNode[]=[],steps:string[]=[];
  let i=0;
  function place(node:Expression):{x:number;y:number}{
    let x,y=31;
    if(node.children){
      const [a,b]=node.children.map(place);
      x=(a.x+b.x)/2;
      y=Math.max(a.y,b.y)+74;
      for(const p of [a,b]){
        paths.push(<path key={paths.length} d={"M"+p.x+" "+(p.y+17)+" L"+x+" "+(y-17)} stroke="var(--muted)" strokeWidth="2" fill="none"/>);
      }
      steps.push(node.value[1]?node.formula+" = "+node.answer:node.formula+" is undefined because of division by zero.");
    }else x=gap*(i++ + 0.5);
    const leaf=!node.op,done=leaf||steps.length<=step,next=!done&&steps.length===step+1;
    const label=done?node.answer:node.op!,width=leaf?96:done?Math.max(80,Math.min(226,16+12*label.length)):51;
    boxes.push(<g key={boxes.length} transform={"translate("+x+" "+y+")"}>
      <rect x={-width/2} y="-20" height="40" rx={leaf?7:18} width={width}
        fill={next?"var(--copper)":leaf?"var(--soft)":done?"var(--jade)":"var(--tint)"}
        stroke={leaf?"var(--edge)":"none"}/>
      <text y="7" fontSize={label.length>12?16:21} textAnchor="middle" fill={leaf||(!done&&!next)?"currentColor":"var(--on)"} fontWeight="bold">{label}</text>
    </g>);
    return {x,y};
  }
  const height=place(e).y+31;
  return <>
    <svg viewBox={"0 0 520 "+height} role="img" aria-label={"Operation tree for "+e.formula+". "+steps.slice(0,step).join(". ")}>
      {paths}{boxes}
    </svg>
    <div>
      <button onClick={()=>reveal(0)} disabled={!step}>Hide steps</button>
      <button onClick={()=>reveal(step+1)} disabled={step===steps.length}>Next operation</button>
    </div>
    <small role="status">{step?steps[step-1]:"Read down the tree. The highlighted operation comes first."}</small>
  </>;
}

export default function OrderLab({model,values,change}:ActivityProps<OrderModel>){
  const [index,choose]=useState(0);
  if(model==="rootSpan"){
    const [a,b]=values,side=188*a/(a+b),area=(a+b)**2-a*a;
    return <div className={s.visual}>
      <svg viewBox="0 0 520 236" role="img" aria-label={"Inner square of area "+a*a+" with an added border of area "+area}>
        <rect x="20" y="20" width="188" height="188" fill="var(--tint)" stroke="var(--jade)" strokeWidth="2"/>
        <rect x="20" y={208-side} width={side} height={side} fill="var(--jade)"/>
        <g fill="currentColor" fontSize="19">
          <text x="239" y="42">Inner area · {a*a}</text>
          <text x="239" y="72">Added area · {area}</text>
          {[0,1].map(i=><g key={i} transform={"translate(244 "+(130+i*62)+")"}>
            <path d={"M0 -10l6 -4 7 20L21 -29H"+(i?71:174)} stroke="currentColor" strokeWidth="2" fill="none"/>
            <text x="30" y="0" fontSize="23">{a*a}</text>
            <text x="85" y="0" fontSize="23">+ {area}</text>
          </g>)}
        </g>
      </svg>
    </div>;
  }
  const paths=orderPaths(model,values);
  const expression=paths[index];
  return <div className={s.visual}>
    {model==="priority"&&<div>{["+","−"].map((op,i)=>
      <button key={op} aria-pressed={values[3]===i} onClick={()=>change(3,i)}>First sign {op}</button>)}</div>}
    {model==="equalRank"&&<div>{equalOps.map(([x,y],i)=>
      <button key={i} aria-pressed={values[3]===i} onClick={()=>change(3,i)}>{x} then {y}</button>)}</div>}
    {model==="fourTiles"&&<>
      <div>{values.slice(0,3).map((key,i)=><button key={i} onClick={()=>change(i,(key+1)%4)}>Sign {i+1} · {operations[key]}</button>)}</div>
      <small>0 adds, 1 subtracts, 2 multiplies and 3 divides.</small>
    </>}
    {paths.length>1&&<div>{paths.map((item,i)=>
      <button key={i} aria-pressed={index===i} onClick={()=>choose(i)}>
        {model==="shopEstimate"?(i?"Exact":"Estimate"):"Route "+"ABCD"[i]} · {item.formula}
      </button>)}</div>}
    {paths.length===1&&<strong>{expression.formula}</strong>}
    <Tree key={index+"/"+values.join(",")} expression={expression}/>
  </div>;
}
