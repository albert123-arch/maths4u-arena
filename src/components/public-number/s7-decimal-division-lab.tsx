import type {ActivityProps} from "@/lib/public-activities";
import {divideColumns,trialProduct,rollDivision,type DecimalDivisionModel} from "@/lib/public-s7-decimal-division-tools";
import {decimalString} from "@/lib/public-rounding-tools";
import s from "./curve-plane.module.css";

const faces=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
export default function DecimalDivisionLab({model,values:v,change}:ActivityProps<DecimalDivisionModel>){
  const [a,p,n,step,k]=v;
  if(model==="s7DivisorTable")return <div className={s.lab}>
    <p>How many {a}s fit into {p}?</p>
    <svg viewBox="0 0 380 206" role="img" aria-label={"Multiples of "+a+". Trial "+n+" times "+a+" gives "+n*a+". Current amount "+p}>
      {Array.from({length:10},(_,i)=><g key={i} transform={"translate("+(7+i%5*74)+" "+(8+Math.floor(i/5)*78)+")"}>
        <rect width="67" height="67" rx="5" className={n===i?s.span:s.grid}/>
        <text x="34" y="24" textAnchor="middle" style={{fontSize:15}}>{i} × {a}</text>
        <text x="34" y="53" textAnchor="middle">{a*i}</text>
      </g>)}
      <text x="190" y="190" textAnchor="middle">{p} − {a*n} = {p-a*n}</text>
    </svg>
    <button type="button" onClick={()=>change(2,n-1)} disabled={n===0}>One less</button>
    <button type="button" onClick={()=>change(2,n+1)} disabled={n===9}>One more</button>
  </div>;
  if(model==="s7FiveRolls"){
    const {reading,hundredths}=rollDivision(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 390 182" role="img" aria-label={"Throws "+v.join(", ")+". Calculate "+reading+" divided by "+k+"."}>
        {v.map((d,i)=><g key={i} transform={"translate("+(9+65*i+(i>=2?15:0)+(i===4?39:0))+" 13)"}>
          <rect width="55" height="55" rx="8" className={i===4?s.span:s.line}/>
          {faces[d-1].map(j=><circle key={j} cx={12+15.5*(j%3)} cy={12+15.5*Math.floor(j/3)} r="4" fill="currentColor"/>)}
        </g>)}
        <circle cx="144" cy="64" r="4" fill="currentColor"/>
        <text x="300" y="51" textAnchor="middle" style={{fontSize:31}}>÷</text>
        <text x="195" y="116" textAnchor="middle" style={{fontSize:25}}>{reading} ÷ {k}</text>
        <text x="195" y="163" textAnchor="middle">Through hundredths · {hundredths}</text>
      </svg>
      {v.map((d,i)=><button key={i} type="button" aria-label={"Roll die "+(i+1)} onClick={()=>change(i,1+Math.floor(Math.random()*6))}>Roll {i+1}</button>)}
    </div>;
  }
  if(model==="s7MultiplyBack"){
    const {back,match}=trialProduct(v),trial=decimalString(step,k),goal=decimalString(a,p);
    return <div className={s.lab}>
      <p>{goal} ÷ {n} · test {trial}</p>
      <svg viewBox="0 0 370 183" role="img" aria-label={trial+" times "+n+" gives "+back+". Compare with "+goal}>
        <text x="185" y="32" textAnchor="middle" style={{fontSize:22}}>{trial} × {n}</text>
        <path d="M185 42V56H80V84" className={s.axis}/>
        {[back,goal].map((x,i)=><g key={i} transform={"translate("+(i?221:10)+" 85)"}>
          <rect width="139" height="54" rx="6" className={i?s.span:s.line}/>
          <text x="70" y="34" textAnchor="middle" style={{fontSize:21}}>{x}</text>
          <text x="70" y="84" textAnchor="middle">{i?"Dividend":"Product"}</text>
        </g>)}
        <text x="185" y="120" textAnchor="middle" style={{fontSize:25}}>{match?"=":"≠"}</text>
      </svg>
      <button type="button" disabled={k===4} onClick={()=>change(4,k+1)}>Trial ÷ 10</button>
      <button type="button" disabled={k===0} onClick={()=>change(4,k-1)}>Trial × 10</button>
    </div>;
  }
  const {rows,whole,start}=divideColumns(v),seen=Math.min(step,rows.length),last=rows[seen-1];
  const width=Math.min(49,310/rows.length),x=(i:number)=>65+width*(.5+i)+(i>=whole?9:0);
  const dot=65+width*whole+4;
  return <div className={s.lab}>
    <p>{start} ÷ {n}</p>
    <svg viewBox="0 0 394 209" role="img" aria-label={"Divide "+start+" by "+n+". Quotient digits so far "+(rows.slice(0,seen).map(r=>r.answer).join(", ")||"hidden")}>
      <path d="M50 129V73H386" className={s.axis}/>
      <text x="24" y="116" textAnchor="middle" style={{fontSize:23}}>{n}</text>
      {rows.map(({digit,answer},i)=><g key={i}>
        {i===seen-1&&<rect x={x(i)-width/2} y="5" width={width} height="133" fill="var(--jade)" fillOpacity=".19"/>}
        <text x={x(i)} y="46" textAnchor="middle" style={{fontSize:22}}>{i<seen?answer:"?"}</text>
        <text x={x(i)} y="116" textAnchor="middle" style={{fontSize:22}}>{digit}</text>
      </g>)}
      {whole<rows.length&&[46,116].map(y=><circle key={y} cx={dot} cy={y} r="3.5" fill="currentColor"/>)}
      {last&&<>
        <text x="197" y="164" textAnchor="middle">{last.part} = {n} × {last.answer} + {last.left}</text>
        <text x="197" y="194" textAnchor="middle">{seen===rows.length?(last.left?"More digits follow":"Division complete"):"Carry "+last.left+" to the next place"}</text>
      </>}
    </svg>
    <button type="button" disabled={!seen} onClick={()=>change(3,seen-1)}>Back one</button>
    <button type="button" disabled={seen===rows.length} onClick={()=>change(3,seen+1)}>Next digit</button>
    <button type="button" onClick={()=>change(3,rows.length)}>All digits</button>
  </div>;
}
