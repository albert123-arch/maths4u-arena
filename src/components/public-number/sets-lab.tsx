import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {circles,regionPositions,type VennSets} from "@/lib/venn-model";
import {compareSets,counts,elements,labels,list,matches,operations,ruleSet,rules,shadeLabel,types,windowSet,type SetsModel} from "@/lib/public-sets-tools";
import s from "./sets-lab.module.css";

const ink="var(--jade)",hot="var(--copper)",edge="var(--edge)",paper="var(--page)";
function Diagram({size,code=0,values}:{size:VennSets;code?:number;values?:number[]}){
  const uid=useId().replace(/[^a-zA-Z0-9]/g,""),height=size===2?236:296;
  const geometry=circles.slice(0,size),points=regionPositions[size];
  const selected=labels[size].map((_,i)=>i).filter(i=>matches(code,i));
  const desc=values?labels[size].map((name,i)=>name+" "+values[i]).join(", "):"Shaded regions "+(selected.map(i=>labels[size][i]).join(", ")||"empty");
  const panel=<rect x="2" y="2" width="356" height={height-4} rx="5"/>;
  return <svg viewBox={"0 0 360 "+height} role="img" aria-label={size+" sets. "+desc}>
    <defs>
      {geometry.map(([cx,cy,r],i)=><clipPath key={i} id={uid+"c"+i}><circle cx={cx} cy={cy} r={r}/></clipPath>)}
      {selected.map(i=>{
        let shape=<g fill="white">{panel}</g>;
        geometry.forEach((_,j)=>{if(matches(i,j))shape=<g clipPath={"url(#"+uid+"c"+j+")"}>{shape}</g>;});
        return <mask id={uid+"m"+i} maskUnits="userSpaceOnUse" x="0" y="0" width="360" height={height} key={i}>
          {shape}
          {geometry.map(([cx,cy,r],j)=>matches(i,j)?null:<circle key={j} cx={cx} cy={cy} r={r} fill="black"/>)}
        </mask>;
      })}
    </defs>
    <g fill={paper} stroke={edge} strokeWidth="2">{panel}</g>
    {selected.map(i=><g key={i} mask={"url(#"+uid+"m"+i+")"} fill={ink} fillOpacity=".28">{panel}</g>)}
    {geometry.map(([cx,cy,r],i)=><circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeWidth="1.8"/>)}
    {[[25,38],[334,38],[259,254]].slice(0,size).map(([x,y],i)=><text key={i} x={x} y={y} fontWeight="700">{"ABC"[i]}</text>)}
    {points.map(([x,y],i)=><text key={i} x={x} y={y} fill={values&&values[i]<0?hot:"currentColor"} fontWeight="650">{values?values[i]:matches(code,i)?"✓":""}</text>)}
  </svg>;
}
export default function SetsLab({model,values:v,change}:ActivityProps<SetsModel>){
  const [a,b,c,d]=v;
  if(model==="seShade2"||model==="seShade3"){
    const size=model==="seShade2"?2:3;
    return <div className={s.lab}>
      <select aria-label="Region expression" value={a} onChange={e=>change(0,+e.target.value)}>
        {elements(8).map(n=><option value={n} key={n}>{shadeLabel(size,n)}</option>)}
      </select>
      <Diagram size={size} code={b}/>
      <div className={s.keys}>
        {labels[size].map((name,i)=><button key={name} type="button" aria-pressed={matches(b,i)} onClick={()=>change(1,b^(1<<i))}>{name}</button>)}
        <button type="button" onClick={()=>change(1,0)}>Clear shading</button>
      </div>
      <p className={s.hint}>Ticks mark selected regions. The selection number records this pattern.</p>
    </div>;
  }
  if(model==="seCounts"||model==="seTriple"){
    const row=counts(v),size=row.length===4?2:3;
    return <div className={s.lab}>
      <Diagram size={size} values={row}/>
      <p>Region counts · total {a}</p>
      {row.some(x=>x<0)&&<p className={s.warning}>Check {labels[size].filter((_,i)=>row[i]<0).join(", ")}. A count cannot be negative.</p>}
      <div className={s.keys}>
        <button type="button" disabled={v.at(-1)===0} onClick={()=>change(v.length-1,v[v.length-1]-1)}>Reduce overlap</button>
        <button type="button" disabled={v.at(-1)===150} onClick={()=>change(v.length-1,v[v.length-1]+1)}>Increase overlap</button>
      </div>
    </div>;
  }
  if(model==="seWindow"){
    const items=windowSet(v),length=Math.abs(a-b),lo=Math.min(a,b);
    const x=(n:number)=>length?35+(n-lo)*350/length:210;
    return <div className={s.lab}>
      <p className={s.formula}>{a} {c?"≤":"<"} x {d?"≤":"<"} {b}</p>
      <svg viewBox="0 0 420 101" role="img" aria-label={"Integer solutions "+list(items)}>
        <path d="M8 42H412" stroke={edge} strokeWidth="2"/>
        {elements(length+1).map(i=>lo+i-1).map(n=>{
          const inside=items.includes(n),boundary=n===a||n===b;
          return <g key={n}>
            <circle cx={x(n)} cy="42" r={Math.min(9,135/Math.max(length,1))} fill={inside?ink:paper} stroke={boundary?hot:ink} strokeWidth="2"/>
            {(length<10||boundary)&&<text x={x(n)} y="82">{n}</text>}
          </g>;
        })}
      </svg>
      <div className={s.keys}>
        <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Include left</button>
        <button type="button" aria-pressed={!!d} onClick={()=>change(3,1-d)}>Include right</button>
      </div>
      <p>{items.length?list(items):"Empty set ∅"}</p>
    </div>;
  }
  if(model==="sePoint"){
    const x=(n:number)=>193+36*n,y=(n:number)=>157-7.3*n;
    return <div className={s.lab}>
      <p className={s.formula}>y = {a}x {b<0?"−":"+"} {Math.abs(b)}</p>
      <svg viewBox="0 0 390 338" role="img" aria-label={"Test ("+c+", "+d+") against y = "+a+" times x plus "+b}>
        <path d="M20 157H366 M193 11V296" stroke="currentColor" strokeWidth="1.6"/>
        <text x="375" y="163">x</text><text x="211" y="22">y</text>
        {[-16,-8,8,16].map(t=><g key={t}>
          <path d={"M37 "+y(t)+"H359"} stroke={edge}/><text x="18" y={y(t)+6}>{t}</text>
        </g>)}
        {elements(9).map(i=>i-5).map(i=><g key={i}>
          <path d={"M"+x(i)+" 18V297"} stroke={edge}/>
          <text x={x(i)} y="321">{i}</text>
          <circle cx={x(i)} cy={y(a*i+b)} r="6" fill={ink}/>
        </g>)}
        <rect x={x(c)-10} y={y(d)-10} width="20" height="20" fill="none" stroke={hot} strokeWidth="3"/>
      </svg>
      <p>Square at ({c}, {d}). Each dot is a member of the set.</p>
      <div className={s.keys}><button type="button" onClick={()=>change(3,a*c+b)}>Match this x</button></div>
    </div>;
  }
  const custom=model==="seLists",rule=model==="seRule",n=custom?6:a;
  const sets=rule?null:compareSets(model,v);
  const items=rule?ruleSet(v):custom?sets!.result:sets!.outside;
  const cols=Math.min(n,6),rows=Math.ceil(n/cols);
  return <div className={s.lab}>
    {rule?<div className={s.keys}>
      {rules.map((name,i)=><button type="button" key={name} aria-pressed={i+1===b} onClick={()=>change(1,i+1)}>{name}{i<2?" of "+c:""}</button>)}
    </div>:custom?<>
      {[a,b].map((code,i)=><div key={i}>
        <p><strong>{"AB"[i]}</strong> = {list(i?sets!.right:sets!.left)}</p>
        <div className={s.rows}>{elements(6).map(n=><button key={n} type="button" aria-label={"Toggle "+n+" in "+"AB"[i]} aria-pressed={matches(code,n-1)} onClick={()=>change(i,code^(1<<(n-1)))}>{n}</button>)}</div>
      </div>)}
      <p className={s.hint}>The selection numbers store the two button patterns.</p>
      <select aria-label="Set operation" value={c} onChange={e=>change(2,+e.target.value)}>
        {operations.map((op,i)=><option key={i} value={i+1}>{op}</option>)}
      </select>
    </>:<>
      {[b,c].map((choice,i)=><label key={i}>{"AB"[i]}
        <select value={choice} onChange={e=>change(i+1,+e.target.value)}>
          {types.map((label,j)=><option value={j+1} key={j}>{label}</option>)}
        </select>
      </label>)}
      <p>A = {list(sets!.left)}<br/>B = {list(sets!.right)}</p>
    </>}
    <svg viewBox={"0 0 372 "+(rows*46+4)} role="img" aria-label={(rule?"Selected ":custom?operations[c-1]+" ":"Members of A outside B ")+list(items)}>
      {elements(n).map((num,i)=>{
        const x=186-31*cols+62*(i%cols)+31,y=25+46*Math.floor(i/cols),on=items.includes(num);
        return <g key={num}>
          <rect x={x-27} y={y-20} width="54" height="40" rx="7" fill={on?ink:paper} stroke={on?ink:edge}/>
          <text x={x} y={y+6} className={on?s.selected:undefined}>{num}{on?" ✓":""}</text>
        </g>;
      })}
    </svg>
    <p>{rule?"Selected":custom?operations[c-1]:"In A but outside B"} = {list(items)}</p>
  </div>;
}
