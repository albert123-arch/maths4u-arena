import type {ActivityProps} from "@/lib/public-activities";
import {amountAt,balances,changeRate,multiplier,neat,pct,recurring,successive,type PercentagesModel} from "@/lib/public-percentages-tools";
import s from "./percentages-lab.module.css";
type Props=ActivityProps<PercentagesModel>;
const ink="currentColor",jade="var(--jade)",copper="var(--copper)";
const signed=(r:number)=>(r>0?"+":"")+pct(r);
function Presets({index,options,props:{change,values}}:{index:number;options:number[];props:Props}){
  return <div className={s.buttons}>{options.map(n=><button key={n} type="button" aria-pressed={values[index]===n} onClick={()=>change(index,n)}>{pct(n)}</button>)}</div>;
}
function Rows({labels,values,reference=values[0]}:{labels:string[];values:number[];reference?:number}){
  const unit=424/Math.max(...values,reference);
  return <svg role="img" viewBox={"0 0 520 "+(values.length*92+19)} aria-label={labels.join(". ")}>
    {values.map((v,i)=><g key={i} transform={"translate(47 "+(i*92)+")"}>
      <text x="212" y="29">{labels[i]}</text>
      <rect y="45" width="424" height="36" fill="var(--tint)" stroke={ink} strokeOpacity=".6"/>
      <rect y="45" width={v*unit} height="36" fill={i===0?jade:copper}/>
      <path d={"M"+unit*reference+" 39v48"} stroke={ink} strokeWidth="3" strokeDasharray="6 3"/>
    </g>)}
  </svg>;
}
function Repeat({values,change}:Props){
  const r=recurring(values),tail=r.block.repeat(r.block.length===1?6:3)+"…";
  return <>
    <svg role="img" aria-label={"Fixed digits "+(r.prefix||"none")+". Repeating digits "+r.block+". Subtract "+r.small+"x from "+r.large+"x."} viewBox="0 0 520 255">
      <text x="260" y="32">x = 0.{r.prefix}{tail}</text>
      <rect x="274" y="65" width="168" height="102" rx="7" fill="var(--tint)"/>
      {[[r.large,Number(r.prefix+r.block)],[r.small,Number(r.prefix)]].map(([m,int],i)=><g key={i} transform={"translate(0 "+(100+48*i)+")"}>
        <text x="153" y="0" textAnchor="end">{i===1?"− ":""}{m===1?"":m}x =</text>
        <text x="271" y="0" textAnchor="end">{int}</text>
        <text x="278" y="0" textAnchor="start" fill={jade}>.{tail}</text>
      </g>)}
      <path d="M58 180H462" stroke={ink} strokeWidth="2"/>
      <text x="260" y="223">Same decimal tail in both rows</text>
    </svg>
    <p>Repeating block · {r.block} · Fixed digit · {r.prefix||"none"}</p>
    <div className={s.buttons}>
      <button onClick={()=>change(0,-1)}>One repeating digit</button>
      <button onClick={()=>change(2,-1)}>No fixed digit</button>
    </div>
  </>;
}
function Share(props:Props){
  const [part,base]=props.values;
  return <>
    <Rows values={[base,part]} labels={["100% · "+base,"Compared amount · "+part]}/>
    <p>Compare {part} ÷ {base}, then multiply by 100.</p>
    <button onClick={()=>props.change(0,base)}>Match the reference</button>
  </>;
}
function Amount(props:Props){
  const [a,b]=props.values,p=Math.round(b*10),blocks=[Math.floor(p/100)*10,Math.floor(p%100/10),p%10/10];
  return <>
    <Rows values={[a,a*b/100]} labels={["100% · "+a,"Selected share · "+pct(b)]}/>
    <Presets index={1} options={[1,5,10,12.5,25,50,100,150]} props={props}/>
    <table><thead><tr><th scope="col">Rate</th><th scope="col">Part of {a}</th></tr></thead>
      <tbody>{blocks.map((k,i)=><tr key={i}><th scope="row">{pct(k)}</th><td>{neat(a*k/100)}</td></tr>)}</tbody>
    </table>
    <p>Add the values in the right column.</p>
  </>;
}
function Changes(props:Props){
  const {values:[a,b],model}=props,points=model==="pcPoints";
  const {delta}=changeRate(a,b),f=points?pct:neat;
  return <>
    <Rows values={[a,b]} labels={["Start · "+f(a),"End · "+f(b)]} reference={points?100:a}/>
    <p>{points?"The full width is 100%. The point difference is":"The dashed mark is the starting value. The change is"} {b} − {a} = {delta}.</p>
    <p>Relative change · {delta} ÷ {a} × 100%</p>
    <button onClick={()=>props.change(1,a)}>Return to the start</button>
  </>;
}
function Factor(props:Props){
  const {values:[a,b],model}=props,reverse=model==="pcUndo",factor=multiplier(b);
  const before=reverse?a/factor:a,after=reverse?a:amountAt(a,b);
  return <>
    <Rows values={[before,after]} labels={["Original 100% · "+(reverse?"?":a),"Final "+pct(100+b)+" · "+(reverse?a:"?")]}/>
    <p>Forward · multiply by {neat(factor)}. Backwards · divide by {neat(factor)}.</p>
    <Presets props={props} index={1} options={[-50,-25,-20,-10,0,10,20,25,50]}/>
    <p>{reverse?"Find the amount at the dashed 100% mark.":"A negative percentage represents a decrease."}</p>
  </>;
}
function Twice(props:Props){
  const [a,b,c]=props.values,{first,end}=successive(props.values);
  return <>
    <Rows labels={["Start · "+a,signed(b)+" · "+neat(first),signed(c)+" · "+neat(end)]} values={[a,first,end]}/>
    <p>Multiply by {neat(multiplier(b))}, then by {neat(multiplier(c))}. The dashed marks show the original.</p>
    <span>Second change</span>
    <Presets props={props} index={2} options={[-50,-20,-10,0,10,20,25,50]}/>
  </>;
}
function Growth(props:Props){
  const rows=balances(props.values),[p,,years]=props.values;
  const last=rows.at(-1)!,ceil=Math.max(last.compound,last.simple,p+1);
  const x=(n:number)=>48+420*n/years,y=(v:number)=>192-141*(v-p)/(ceil-p);
  return <>
    <svg role="img" aria-label={"Balances from year 0 to "+years+". Simple "+last.simple.toFixed(2)+". Compound "+last.compound.toFixed(2)+". Table rounded to cents."} viewBox="0 0 520 270">
      <text x="260" y="26">Balances · axis begins at {p}</text>
      <path d="M48 42V192H468" stroke={ink} strokeWidth="2" fill="none"/>
      {(["compound","simple"] as const).map((k,i)=><g key={k} stroke={i?jade:copper} strokeWidth="4">
        <polyline fill="none" points={rows.map(r=>x(r.year)+","+y(r[k])).join(" ")} strokeDasharray={i?"9 5":undefined}/>
        {rows.map(r=>i?<rect key={r.year} x={x(r.year)-3} y={y(r[k])-3} width="6" height="6" fill={jade}/>
          :<circle key={r.year} cx={x(r.year)} cy={y(r[k])} r="7" fill="var(--page)"/>)}
      </g>)}
      {rows.map(r=><text key={r.year} x={x(r.year)} y="224">{r.year}</text>)}
      <text x="260" y="257">Complete years</text>
    </svg>
    <p>Dashed line · simple. Circles · compound. Amounts in dollars to the nearest cent.</p>
    <div className={s.buttons}>{[-1,1].map(i=><button key={i} disabled={years+i<1||years+i>12} onClick={()=>props.change(2,years+i)}>{i<0?"Previous year":"Next year"}</button>)}</div>
    <table><thead><tr><th scope="col">Year</th><th scope="col">Simple</th><th scope="col">Compound</th></tr></thead>
      <tbody>{rows.map(r=><tr key={r.year}><th scope="row">{r.year}</th><td>{r.simple.toFixed(2)}</td><td>{r.compound.toFixed(2)}</td></tr>)}</tbody>
    </table>
  </>;
}
const labs={pcRecurring:Repeat,pcShare:Share,pcAmount:Amount,pcChange:Changes,pcPoints:Changes,pcMultiplier:Factor,pcUndo:Factor,pcTwice:Twice,pcGrowth:Growth};
export default function PercentagesLab(props:Props){
  const Diagram=labs[props.model];
  return <div className={s.lab}><Diagram {...props}/></div>;
}
