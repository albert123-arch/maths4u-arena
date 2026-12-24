import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {moveData,portionText,smallSteps,type TenthsAndHundredthsModel} from "@/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";
import {decimalString} from "@/lib/public-rounding-tools";

export default function TenthsAndHundredthsLab({model,values:v,change}:ActivityProps<TenthsAndHundredthsModel>){
  const [n,p,k,j,show]=v;
  if(model==="s8Portions")return <div className={s.lab}>
    <p>{decimalString(n,2)} in {p?"hundredths":"tenths"}</p>
    <svg viewBox="0 0 354 156" role="img" aria-label={k?portionText(v):n+" of 300 cells shaded, 100 per whole"}>
      {[0,1,2].map(i=>{
        const units=Math.min(100,Math.max(0,n-100*i));
        return <g key={i} transform={"translate("+(8+i*117)+" 9)"}>
          <path d={"M0 0h104v"+(Math.floor(units/10)*10.4)+"h-104Z"} fill="var(--jade)" fillOpacity=".46"/>
          <rect x="0" y={10.4*Math.floor(units/10)} width={units%10*10.4} height="10.4" fill="var(--copper)" fillOpacity=".65"/>
          {Array.from({length:11},(_,t)=><g key={t}>
            <path d={"M0 "+t*10.4+"h104"} stroke="currentColor" strokeWidth={p ? .7 : 1.5}/>
            <path d={"M"+t*10.4+" 0v104"} stroke="currentColor" strokeWidth={p?1:.6} opacity={p||t===0||t===10?1:.45}/>
          </g>)}
        </g>;
      })}
      <text x="177" y="144" textAnchor="middle">{k?portionText(v):p?"Count cells":"Count rows and parts of rows"}</text>
    </svg>
    <button type="button" onClick={()=>change(1,1-p)}>{p?"Count rows":"Count cells"}</button>
    <button type="button" onClick={()=>change(2,1-k)}>{k?"Hide count":"Reveal count"}</button>
  </div>;
  const {start,middle,end,power,net}=moveData(v);
  const route=model==="s8ReverseScale",operations=(index:number)=><div>{smallSteps.map((label,i)=>
    <button key={label} type="button" aria-pressed={v[index]===i+1} onClick={()=>change(index,i+1)}>{label}</button>)}</div>;
  if(route)return <div className={s.lab}>
    <p>Second operation · {smallSteps[j-1]}</p>{operations(3)}
    <svg viewBox="0 0 350 230" role="img" aria-label={start+" "+smallSteps[k-1]+" then "+smallSteps[j-1]+(show?". Steps "+middle+" then "+end:"")}>
      {[start,show?middle:"?",show?end:"?"].map((text,i)=><g key={i} transform={"translate(9 "+(6+87*i)+")"}>
        <rect x="41" y="0" width="250" height="39" rx="4" fill="var(--jade)" fillOpacity=".15" stroke="currentColor"/>
        <text x="166" y="26" textAnchor="middle">{text}</text>
        {i<2&&<><path d="M166 42v39m-6 -7l6 7l6 -7" className={s.span}/><text x="183" y="67">{smallSteps[v[i+2]-1]}</text></>}
      </g>)}
    </svg>
    {!!show&&<p>Net places to the left · {net}</p>}
    <button type="button" onClick={()=>change(4,1-show)}>{show?"Cover route":"Reveal route"}</button>
  </div>;
  const digits=(x:string,y:number)=>{
    const [int,frac=""]=x.split(".");
    return <g>{(int+frac).split("").map((c,i)=><text key={i} textAnchor="middle" x={174+22*(i-int.length+.5)} y={y}>{c}</text>)}
      <circle cx="174" cy={y-1} r="2.6" fill="currentColor"/></g>;
  };
  return <div className={s.lab}>
    <p>{start} {smallSteps[k-1]}</p>{operations(2)}
    <svg viewBox="0 0 348 176" role="img" aria-label={start+" "+smallSteps[k-1]+(j?" gives "+middle:"")}>
      {Array.from({length:15},(_,i)=><path key={i} d={"M"+(20+22*i)+" 36v103"} className={i===7?s.span:s.grid}/>)}
      <text x="174" y="23" textAnchor="middle">Units | Tenths</text>
      {digits(start,63)}
      {!!j&&<>{digits(middle,129)}
        <path d={"M174 92h"+(-22*power)+"m"+Math.sign(power)*7+" -6l"+(-Math.sign(power)*7)+" 6l"+(Math.sign(power)*7)+" 6"} className={s.line}/>
      </>}
      <text x="174" y="165" textAnchor="middle">{j?Math.abs(power)+" place"+(Math.abs(power)>1?"s":"")+(power>0?" left":" right"):"Predict the movement"}</text>
    </svg>
    <button type="button" onClick={()=>change(3,1-j)}>{j?"Cover row":"Reveal row"}</button>
  </div>;
}
