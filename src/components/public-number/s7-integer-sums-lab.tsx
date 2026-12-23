import type {ActivityProps} from "@/lib/public-activities";
import {integerMove,sumWall,temperatures,wallLabels,type IntegerSumsModel} from "@/lib/public-s7-integer-sums-tools";
import s from "./curve-plane.module.css";

const display=(x:number)=>String(x).replace("-","−");
export default function IntegerSumsLab({model,values:v,change}:ActivityProps<IntegerSumsModel>){
  if(model==="s7Wall"){
    const bricks=sumWall(v),hidden=v[3]-1;
    return <div className={s.lab}>
      <p>Add each neighbouring pair</p>
      <svg viewBox="0 0 360 220" role="img" aria-label={"Addition pyramid. "+bricks.map((n,i)=>wallLabels[i]+" "+(i===hidden?"hidden":n)).join(", ")}>
        {bricks.map((n,i)=>{
          const x=[68,180,292,124,236,180][i],y=i<3?179:i<5?111:43;
          return <g key={i}>
            <rect x={x-54} y={y-32} width="108" height="64" rx="6" stroke="currentColor" strokeWidth="1.5" fill={i===hidden?"var(--copper)":"var(--jade)"} fillOpacity={i===hidden ? .24 : .09}/>
            <text x={x} y={y+8} textAnchor="middle" style={{fontSize:25}}>{i===hidden?"?":display(n)}</text>
          </g>;
        })}
      </svg>
      <p>Hide a brick</p>
      <div>{wallLabels.map((word,i)=><button type="button" key={word} aria-pressed={i===hidden} onClick={()=>change(3,i===hidden?0:i+1)}>{word}</button>)}</div>
      <button type="button" onClick={()=>change(3,0)}>Reveal all</button>
    </div>;
  }
  if(model==="s7Temp"){
    const {first,last}=temperatures(v);
    return <div className={s.lab}>
      <p>From {display(first)} °C to {display(last)} °C</p>
      <svg viewBox="0 0 340 310" role="img" aria-label={"Thermometers in degrees Celsius. A "+v[0]+", B "+v[1]+". Read "+(v[2]?"B to A":"A to B")}>
        {Array.from({length:51},(_,i)=>{
          const y=46+i*4.6,n=25-i;
          return <g key={n}>
            {n%5===0&&<text x="170" y={y+5} textAnchor="middle">{display(n)}</text>}
            <line x1={n%5?90:37} x2={n%5?102:140} y1={y} y2={y} className={n?s.grid:s.axis}/>
            <line x1={n%5?238:200} x2={n%5?250:303} y1={y} y2={y} className={n?s.grid:s.axis}/>
          </g>;
        })}
        {[66,274].map((x,i)=><g key={i}>
          <text x={x} y="25" textAnchor="middle">{i?"B":"A"} · {display(v[i])}°</text>
          <rect x={x-11} y="40" width="22" height="246" rx="11" className={s.axis}/>
          <rect x={x-7} y={161-v[i]*4.6} width="14" height={122+v[i]*4.6} fill={i?"var(--copper)":"var(--jade)"}/>
          <circle cx={x} cy="286" r="16" className={i?s.point:s.partner}/>
          <line x1={x-17} x2={x+17} y1={161-v[i]*4.6} y2={161-v[i]*4.6} className={s.axis}/>
        </g>)}
      </svg>
      {["A to B","B to A"].map((word,i)=><button key={word} type="button" aria-pressed={v[2]===i} onClick={()=>change(2,i)}>{word}</button>)}
    </div>;
  }
  const {start,move,end,step,min,max}=integerMove(v),show=!!v[3];
  const X=(n:number)=>30+348*(n-min)/(max-min);
  const op=v[2]?"−":"+",term=v[1]<0?"("+display(v[1])+")":display(v[1]);
  return <div className={s.lab}>
    <p>{display(start)} {op} {term} = {show?display(end):"?"}</p>
    {["Add","Subtract"].map((word,i)=><button key={word} type="button" aria-pressed={v[2]===i} onClick={()=>change(2,i)}>{word}</button>)}
    <svg viewBox="0 0 408 172" role="img" aria-label={"Number line from "+min+" to "+max+", step "+step+". Start "+start+(show?", finish "+end:"")}>
      <line x1="17" y1="94" x2="391" y2="94" className={s.axis}/>
      {Array.from({length:1+(max-min)/step},(_,i)=>{
        const n=min+i*step,x=X(n);
        return <g key={i}>
          <line x1={x} y1="86" x2={x} y2="104" className={s.axis}/>
          <text x={x} y={i%2?148:123} textAnchor="middle">{display(n)}</text>
        </g>;
      })}
      <circle cx={X(start)} cy="94" r="7" className={s.partner}/>
      <text x={X(start)} y="30" textAnchor="middle">Start</text>
      {show&&move!==0&&<g>
        <path d={"M"+X(start)+" 84V57H"+X(end)} className={s.line}/>
        <path d={"M"+(X(end)-9*Math.sign(move))+" 48L"+X(end)+" 57l"+(-9*Math.sign(move))+" 9"} className={s.line}/>
        <path d={"M"+X(end)+" 65V88"} className={s.guide}/>
        <circle cx={X(end)} cy="94" r="7" className={s.point}/>
      </g>}
    </svg>
    <p>One interval = {step}</p>
    <button type="button" onClick={()=>change(3,show?0:1)}>{show?"Hide finish":"Show finish"}</button>
  </div>;
}
