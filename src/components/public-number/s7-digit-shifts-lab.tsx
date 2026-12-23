import type {ActivityProps} from "@/lib/public-activities";
import {scaleWall,shiftDigits,divideSteps,lengthNames,unitPath,type DigitShiftsModel} from "@/lib/public-s7-digit-shifts-tools";
import s from "./curve-plane.module.css";

export default function DigitShiftsLab({model,values:v,change}:ActivityProps<DigitShiftsModel>){
  const [d,p,n,divide]=v;
  if(model==="s7ScaleWall"){
    const levels=scaleWall(v).map((x,i)=>i<=divide?x:"?");
    return <div className={s.lab}>
      <p>Each rise multiplies by {10**n}</p>
      <svg viewBox="0 0 360 204" role="img" aria-label={"Bottom to top "+levels.join(", ")}>
        {levels.map((x,i)=><g key={i}>
          <rect x={12+32*i} y={140-65*i} width={336-64*i} height="57" className={i<=divide?s.line:s.axis}/>
          <text x="180" y={176-65*i} textAnchor="middle" style={{fontSize:21}}>{x}</text>
        </g>)}
      </svg>
      {["Bottom only","Show middle","Show top"].map((a,i)=><button type="button" key={a} aria-pressed={divide===i} onClick={()=>change(3,i)}>{a}</button>)}
    </div>;
  }
  if(model==="s7BuildTen")return <div className={s.lab}>
    <p>10<sup>{d}</sup> · {d} {d===1?"factor":"factors"} of 10</p>
    <svg role="img" aria-label={Array(d).fill("10").join(" times ")+(p?" equals "+10**d:"")} viewBox="0 0 400 156">
      {Array.from({length:d},(_,i)=>{
        const x=200+47*(i-(d-1)/2);
        return <g key={i}>
          <rect x={x-15} y="13" width="30" height="40" className={s.line}/>
          <text x={x} y="39" textAnchor="middle">10</text>
          {i!==0&&<text x={x-23.5} y="39" textAnchor="middle">×</text>}
        </g>;
      })}
      <text x="200" y="85" textAnchor="middle">Product</text>
      <text x="200" y="133" textAnchor="middle" style={{fontSize:30,letterSpacing:4}}>{p?10**d:"?"}</text>
    </svg>
    <button type="button" onClick={()=>change(1,1-p)}>{p?"Cover product":"Reveal product"}</button>
    <button type="button" disabled={d===8} onClick={()=>change(0,d+1)}>One more factor</button>
  </div>;
  if(model==="s7LengthStep"){
    const {move,all}=unitPath(v);
    return <div className={s.lab}>
      <p>{lengthNames[n]} to {lengthNames[divide]} · {move===0?"same unit":(move>0?"multiply":"divide")+" by "+10**Math.abs(move)}</p>
      <svg viewBox="0 0 380 289" role="img" aria-label={all.map((x,i)=>x+" "+lengthNames[i]).join(" equals ")}>
        {all.map((x,i)=><g key={i} transform={"translate(0 "+(i*76+6)+")"}>
          <rect x="9" y="0" width="360" height="44" rx="6" className={i===divide?s.line:i===n?s.span:s.grid}/>
          <text x="22" y="28">{i===n?"From":i===divide?"To":""}</text>
          <text x="292" y="28" textAnchor="end" style={{fontSize:20}}>{x}</text>
          <text x="310" y="28">{lengthNames[i]}</text>
          {i<3&&<text x="190" y="66" textAnchor="middle">↓ ÷ {[10,100,1000][i]}     ↑ × {[10,100,1000][i]}</text>}
        </g>)}
      </svg>
      {lengthNames.map((word,i)=><button type="button" key={word} aria-pressed={divide===i} onClick={()=>change(3,i)}>To {word}</button>)}
    </div>;
  }
  if(model==="s7RepeatedTenth"){
    const steps=divideSteps(v);
    return <div className={s.lab}>
      <svg viewBox={"0 0 366 "+(steps.length*45+10)} role="img" aria-label={steps.join(", then divide by ten to get ")}>
        {steps.map((x,i)=><g key={i} transform={"translate(0 "+(i*45+4)+")"}>
          <rect x="5" y="2" width="355" height="37" className={i===n?s.line:s.grid}/>
          <text x="15" y="27">{i?"↓ ÷ 10":"Start"}</text>
          <text x="343" y="27" textAnchor="end" style={{fontSize:21}}>{x}</text>
        </g>)}
      </svg>
      <button type="button" disabled={n===1} onClick={()=>change(2,n-1)}>One step back</button>
      <button type="button" disabled={n===6} onClick={()=>change(2,n+1)}>Divide again</button>
    </div>;
  }
  const {start,finish,move}=shiftDigits(v);
  const x=(i:number)=>210-20*i+(i<0?5:-5);
  function digits(value:string,y:number){
    const [a,b=""]=value.split(".");
    return <g>
      {Array.from({length:19},(_,index)=>{
        const i=9-index,digit=i>=0?a[a.length-1-i]:b[-i-1];
        return <g key={i}>
          <rect x={x(i)-10} y={y-25} width="20" height="36" className={s.grid}/>
          {digit&&<text x={x(i)} y={y} textAnchor="middle" style={{fontSize:19}}>{digit}</text>}
        </g>;
      })}
      <circle cx="220" cy={y-1} r="3.7" fill="currentColor"/>
    </g>;
  }
  return <div className={s.lab}>
    <p>{start} {divide?"÷":"×"} {10**n} = {finish}</p>
    <svg viewBox="0 0 420 201" role="img" aria-label={start+" becomes "+finish+". Digits shift "+n+" columns "+(divide?"right":"left")+" of their starting places."}>
      <path d="M220 30V193" className={s.guide}/>
      <text x="209" y="21" textAnchor="end">Ones</text>
      <text x="231" y="21">Tenths</text>
      {digits(start,61)}
      <path d={"M"+x(0)+" 86H"+x(move)+"l"+Math.sign(move)*9+" -7m"+(-Math.sign(move)*9)+" 7l"+Math.sign(move)*9+" 7"} className={s.line}/>
      <text x={divide?202:238} y="119" textAnchor={divide?"end":"start"}>{n} {n===1?"place":"places"} {divide?"right":"left"}</text>
      {digits(finish,168)}
    </svg>
    <button type="button" onClick={()=>change(3,1-divide)}>{divide?"Multiply instead":"Divide instead"}</button>
    <button type="button" disabled={n===6} onClick={()=>change(2,n+1)}>One place further</button>
  </div>;
}
