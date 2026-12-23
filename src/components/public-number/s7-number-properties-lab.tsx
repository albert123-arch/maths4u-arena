import type {ActivityProps} from "@/lib/public-activities";
import {pairBoard,pairTests,propertyLetter,propertyRules} from "@/lib/public-s7-number-properties-tools";
import s from "./curve-plane.module.css";

export default function NumberPropertiesLab({values:[cell,rule,show],change}:ActivityProps<"s7BoardPairs">){
  const [a,b]=pairBoard[cell-1],letter=propertyLetter(rule-1);
  const fits=pairBoard.map(([x,y])=>pairTests(x,y)[rule-1]);
  const label=pairBoard.map(([x,y],i)=>"Cell "+(i+1)+", "+x+" and "+y+(show&&fits[i]?" fits "+letter:"")).join(". ");
  return <div className={s.lab}>
    <p aria-live="polite">{letter} · {propertyRules[rule-1]}</p>
    <svg viewBox="0 0 354 246" role="img" aria-label={label}>
      {pairBoard.map(([x,y],i)=>{
        const selected=i===cell-1;
        return <g key={i} transform={"translate("+(i%3*118+5)+" "+(Math.floor(i/3)*82+5)+")"}>
          <rect width="108" height="72" rx="7" fill="var(--jade)" fillOpacity={selected ? .18 : 0} stroke={selected?"var(--jade)":"currentColor"} strokeWidth={selected?4:1}/>
          <text x="10" y="24">{i+1}</text>
          <text x="54" y="54" textAnchor="middle" style={{fontSize:20}}>{x}, {y}</text>
          {!!show&&fits[i]&&<g>
            <path d="M57 15l6 7 11-13" className={s.span}/>
            <text x="89" y="24" textAnchor="middle">{letter}</text>
          </g>}
        </g>;
      })}
    </svg>
    <p aria-live="polite">Cell {cell} · {a} and {b}</p>
    <button type="button" onClick={()=>change(0,cell===1?9:cell-1)}>Previous cell</button>
    <button type="button" onClick={()=>change(0,cell%9+1)}>Next cell</button>
    <div>{propertyRules.map((r,i)=><button type="button" key={r} title={r} aria-label={"Rule "+propertyLetter(i)} aria-pressed={i===rule-1} onClick={()=>change(1,i+1)}>{propertyLetter(i)}</button>)}</div>
    <button type="button" onClick={()=>change(2,1-show)}>{show?"Hide matches":"Show matches"}</button>
  </div>;
}
