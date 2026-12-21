import type {ActivityProps} from "@/lib/public-activities";
import {unitTerm as term,difference,type BracketsModel} from "@/lib/public-brackets-tools";
import s from "./brackets-lab.module.css";

type Props=ActivityProps<BracketsModel>;
const teal="var(--jade)",copper="var(--copper)",muted="var(--muted)";
const sign=(v:number)=>v<0?" − "+(-v):" + "+v;
function Trace({active,select,count}:{active:number;select:(i:number)=>void;count:number}){
  return <div className={s.switches} role="group" aria-label="Select a product">
    {Array.from({length:count},(_,i)=><button key={i} type="button" onClick={()=>select(i+1)}
      aria-label={"Product "+(i+1)} aria-pressed={active===i+1}>{i+1}</button>)}
  </div>;
}
function Paths({model,values,change}:Props){
  const [k,a,b,c]=values,hasX=model==="letterSpread",three=model==="threeTerms",hasY=hasX&&c===1;
  const names=three?["x","y",""]:["x",hasY?"y":""];
  const products=three?names:hasX?["x²",hasY?"xy":"x"]:names;
  const outside=term(k,hasX?"x":""),index=values.length-1,n=values[index]-1;
  const factors=[a,b,c].slice(0,names.length);
  const label=outside+" times "+term(factors[n],names[n])+" equals "+term(k*factors[n],products[n]);
  return <>
    <svg role="img" aria-label={label} viewBox="0 0 520 246">
      <rect x="195" y="8" width="130" height="49" rx="12" fill={teal} fillOpacity=".1" stroke={teal}/>
      <text x="260" y="40" fontSize="25">{outside}</text>
      {factors.map((v,i)=>{
        const x=260+(i-(names.length-1)/2)*(three?169:232),tint=i===n?teal:muted;
        return <g key={i}>
          <path d={"M260 58Q260 78 "+x+" 96v13m-5 -6l5 6 5 -6"} stroke={tint} fill="none" strokeWidth={i===n?4:1.5}/>
          <rect x={x-72} y="116" width="144" height="49" rx="8" fill={tint} fillOpacity=".08" stroke={tint}/>
          <text x={x} y="149">{term(v,names[i])}</text>
          <text x={x} y="205" fontSize="25" fill={tint}>{i===n?term(k*v,products[i]):"?"}</text>
        </g>;
      })}
    </svg>
    <Trace count={names.length} active={n+1} select={v=>change(index,v)}/>
  </>;
}
function Grid({model,values,change}:Props){
  const third=model==="chainBrackets",pair=model==="pairVariables",letter=pair?"y":"";
  const [a,b,c,d]=values,index=values.length-1,focus=values[index]-1;
  const columns=third?["x²",term(a+b,"x"),String(a*b)]:[term(a,"x"),term(b,letter)];
  const rows=third?["x",String(c)]:[term(c,"x"),term(d,letter)];
  const cells=third?["x³",term(a+b,"x²"),term(a*b,"x"),term(c,"x²"),term((a+b)*c,"x"),String(a*b*c)]:
    [term(a*c,"x²"),term(b*c,"x"+letter),term(a*d,"x"+letter),term(b*d,pair?"y²":"")];
  const size=columns.length,w=420/size;
  const r=Math.floor(focus/size),k=focus%size;
  const label=rows[r]+" times "+columns[k]+" equals "+cells[focus];
  return <>
    {third&&<span>First pair · (x{sign(a)})(x{sign(b)})</span>}
    <svg role="img" aria-label={label} viewBox="0 0 520 250">
      <text x="45" y="38" fill={muted}>×</text>
      {columns.map((v,i)=><text key={i} x={90+w*(i+.5)} y="38" fill={k===i?teal:muted}>{v}</text>)}
      {rows.map((v,i)=><text key={i} x="45" y={111+91*i} fill={r===i?teal:muted}>{v}</text>)}
      {cells.map((v,i)=>{
        const x=90+i%size*w,y=59+91*Math.floor(i/size),color=focus===i?teal:muted;
        return <g key={i}>
          <rect x={x+3} y={y} width={w-7} height="85" rx="7" fill={color} fillOpacity={focus===i ? 0.13 : 0.025} stroke={color} strokeWidth={focus===i?3:1}/>
          <text x={x+21} y={y+22} fill={color} fontSize="16">{i+1}</text>
          <text x={x+w/2} y={y+56} fontSize={third?24:26}>{focus===i?v:"?"}</text>
        </g>;
      })}
    </svg>
    <Trace count={cells.length} active={focus+1} select={v=>change(index,v)}/>
  </>;
}
function Area({values,change}:Props){
  const [h,x,b]=values,u=Math.min(385/Math.max(x,x+b),139/h),left=260-u*Math.max(x,x+b)/2;
  const t=116-u*h/2,w=Math.min(x,x+b)*u,color=b<0?copper:teal;
  return <>
    <svg role="img" aria-label={"Rectangle height "+h+", width changing from "+x+" to "+(x+b)} viewBox="0 0 520 256">
      <text x="260" y="28">{h}(x{sign(b)}) · x = {x}</text>
      <rect x={left} y={t} width={w} height={h*u} fill={teal} fillOpacity=".11" stroke={teal} strokeWidth="2"/>
      {b!==0&&<rect x={left+w} y={t} width={Math.abs(b)*u} height={h*u} fill={color} fillOpacity=".28" stroke={color} strokeDasharray={b<0?"6 4":undefined} strokeWidth="2"/>}
      <text x={left-28} y="123">{h}</text>
      <path d={"M"+left+" 195v8h"+(x+b)*u+"v-8"} stroke="currentColor" fill="none" strokeWidth="2"/>
      <text x="260" y="235">{b<0?"Trim "+(-b):"Extend by "+b} · new width {x+b}</text>
    </svg>
    <button type="button" disabled={b===0||b>5} onClick={()=>change(2,-b)}>Reverse the change</button>
  </>;
}
function Collect({values:[a,b,c,d]}:Props){
  return <><svg role="img" aria-label={"Groups "+a+" times (x plus "+b+") and "+c+" times (x plus "+d+")"} viewBox="0 0 520 118">
    {[a,c].map((v,i)=><g key={i} transform={"translate("+(i*275+6)+" 9)"}>
      <rect width="233" height="90" rx="9" fill={i?copper:teal} fillOpacity=".11" stroke={i?copper:teal}/>
      <text x="116" y="54" fontSize="26">{v}(x{sign(i?d:b)})</text>
    </g>)}
    <text x="260" y="64">+</text>
  </svg>
  <table>
    <caption>Add down each column</caption>
    <thead><tr><th scope="col">Group</th><th scope="col">x term</th><th scope="col">Constant</th></tr></thead>
    <tbody>{[a,c].map((v,i)=><tr key={i}><th scope="row">{i+1}</th><td>{term(v,"x")}</td><td>{v*(i?d:b)}</td></tr>)}</tbody>
  </table></>;
}
function Test({values,change}:Props){
  const [a,b,c,x]=values;
  const input=(v:number)=>260+v*36;
  return <>
    <svg role="img" aria-label={"Compare the product with the claim at x = "+x} viewBox="0 0 520 210">
      <text x="260" y="32">Product · (x{sign(a)})(x{sign(b)})</text>
      <text x="260" y="75">Claim · x²{c?sign(c)+"x":""}{sign(a*b)}</text>
      <path d="M36 138H484" stroke="currentColor" strokeWidth="2"/>
      {Array.from({length:13},(_,i)=><g key={i}>
        <path d={"M"+input(i-6)+" 131v14"} stroke="currentColor"/>
        <text x={input(i-6)} y="176" fontSize="18">{i-6}</text>
      </g>)}
      <circle cx={input(x)} cy="138" r="9" fill={teal}/>
    </svg>
    <div className={s.switches}>{[-1,0,1].map(v=><button type="button" key={v} aria-pressed={v===x} onClick={()=>change(3,v)}>x = {v}</button>)}</div>
    <table><caption>Check nearby inputs</caption>
      <thead><tr><th scope="col">x</th><th scope="col">Product</th><th scope="col">Claim</th></tr></thead>
      <tbody>{[x-1,x,x+1].map(t=><tr key={t} data-active={x===t}><th scope="row">{t}</th>
        {difference([a,b,c,t]).map((n,i)=><td key={i}>{n}</td>)}</tr>)}</tbody>
    </table>
  </>;
}
export default function BracketsLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="cutStrip"?<Area {...props}/>:model==="joinRows"?<Collect {...props}/>:model==="testIdentity"?<Test {...props}/>:
      model==="expandGrid"||model==="pairVariables"||model==="chainBrackets"?<Grid {...props}/>:<Paths {...props}/>}
  </div>;
}
