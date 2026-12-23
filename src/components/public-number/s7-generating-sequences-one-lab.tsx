import type {ActivityProps} from "@/lib/public-activities";
import {addPair,cardSteps,petals,stepRow,twoRules,type GeneratingSequencesOneModel} from "@/lib/public-s7-generating-sequences-one-tools";
import s from "./curve-plane.module.css";

function Cards({rows,width=5,trial=false}:{rows:(string|number)[][];width?:number;trial?:boolean}){
  const w=372/width;
  return <svg viewBox={"0 0 384 "+(rows.length*66+12)} role="img" aria-label={rows.map(row=>row.join(", ")).join(". Next row. ")+(trial?". Last cell is the trial.":"")}>
    {rows.map((row,j)=>row.map((x,i)=><g key={j*width+i} transform={"translate("+(8+i*w)+" "+(9+j*66)+")"}>
      <rect width={w-5} height="57" rx="5" className={x==="?"?s.span:trial&&j===rows.length-1&&i===row.length-1?s.guide:j%2?s.line:s.axis}/>
      <text x={(w-5)/2} y="36" textAnchor="middle">{x}</text>
    </g>))}
  </svg>;
}
const sign=(k:number)=>k<0?"− "+(-k):"+ "+k;
export default function GeneratingSequencesOneLab({model,values:v,change}:ActivityProps<GeneratingSequencesOneModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7TermTrace"){
    const row=stepRow(v).map((x,i)=>i===c-1&&!d?"?":x);
    return <div className={s.lab}>
      <p>Read from position 1 to position 6</p>
      <Cards rows={[row]} width={6}/>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Cover term":"Reveal term"}</button>
      <button type="button" onClick={()=>change(2,c%6+1)}>Move gap</button>
    </div>;
  }
  if(model==="s7CardMachine"){
    const {middle,last}=cardSteps(v),times="× "+(b<0?"("+b+")":b);
    return <div className={s.lab}>
      <p>{d?sign(c):times} then {d?times:sign(c)}</p>
      <Cards rows={[[a,e?middle:"?",e?last:"?"]]} width={3}/>
      <button type="button" onClick={()=>change(3,1-d)}>Swap operations</button>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide working":"Show working"}</button>
    </div>;
  }
  if(model==="s7SpiralRing"){
    const counts=petals[a-1];
    return <div className={s.lab}>
      <svg viewBox="-131 -131 262 262" role="img" aria-label={counts.map((n,j)=>b&&b!==j+1?"":n+(j?" dashed curves":" solid curves")).filter(Boolean).join(", ")}>
        <circle r="113" className={s.grid}/>
        {counts.map((n,j)=>b&&b!==j+1?null:Array.from({length:n},(_,i)=>{
          const path=Array.from({length:41},(_,k)=>{
            const r=24+89*k/40,t=2*Math.PI*i/n+(j?-1:1)*1.65*(k/40-1)+j*.19;
            return [r*Math.cos(t),r*Math.sin(t)];
          });
          return <g key={j*32+i}>
            <polyline points={path.map(p=>p.join(",")).join(" ")} className={j?s.other:s.line} style={{strokeWidth:2}}/>
            {!!c&&<circle cx={path[40][0]} cy={path[40][1]} r="5" className={j?s.point:s.partner}/>}
          </g>;
        }))}
      </svg>
      {["Both","Solid curves","Dashed curves"].map((label,i)=><button key={i} type="button" aria-pressed={b===i} onClick={()=>change(1,i)}>{label}</button>)}
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide ends":"Mark ends"}</button>
    </div>;
  }
  if(model==="s7SplitRules"){
    const {add,multiply,jump}=twoRules(v);
    return <div className={s.lab}>
      <p>Top · {sign(jump)} each time</p><p>Bottom · × {b} each time</p>
      <Cards rows={[add.slice(0,c),multiply.slice(0,c)]}/>
      <button type="button" onClick={()=>change(2,c===5?2:c+1)}>{c===5?"Return to pair":"Extend both"}</button>
    </div>;
  }
  const search=model==="s7SeedSearch",data=search?addPair(v).slice(0,d):stepRow(v,c+1);
  const rows=Array.from({length:Math.ceil(data.length/5)},(_,i)=>data.slice(5*i,5*i+5));
  return <div className={s.lab}>
    <p>{search?"Target at position 10 · "+c:"Kept "+c+" · dashed cell is the next trial"}</p>
    <Cards rows={rows} trial={!search}/>
    {search?<button type="button" onClick={()=>change(3,d===10?2:d+1)}>{d===10?"Show first pair":"Reveal next"}</button>:
      <button type="button" onClick={()=>change(2,c===15?1:c+1)}>{c===15?"Restart list":"Keep next"}</button>}
  </div>;
}
