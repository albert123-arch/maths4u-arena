import type {ActivityProps} from "@/lib/public-activities";
import {integerEstimate,productBricks,showNumber,type SignedOperationsModel} from "@/lib/public-s8-multiplying-and-dividing-integers-tools";
import s from "./curve-plane.module.css";

const signed=(x:number)=>x<0?"("+x+")":String(x);
export default function SignedOperationsLab({model,values:v,change}:ActivityProps<SignedOperationsModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s8SignGrid"){
    const offsets=[-2,-1,0,1,2],term=(i:number)=>i||c?String(a*(b+i)):"?";
    return <div className={s.lab}>
      <svg viewBox="0 0 350 74" role="img" aria-label={"Central row "+offsets.map(term).join(", ")+". Change per step "+a}>
        {offsets.map(i=><g key={i} transform={"translate("+(175+68*i)+" 0)"}>
          {i<2&&<><path d="M5 40q29-40 58 0l-1-9m1 9-9-2" className={s.line}/><text x="34" y="18" textAnchor="middle">{a>0?"+":""}{a}</text></>}
          <text y="62" textAnchor="middle">{term(i)}</text>
        </g>)}
      </svg>
      <table style={{width:"100%",tableLayout:"fixed",textAlign:"center",fontVariantNumeric:"tabular-nums"}} aria-label="Products around the chosen factors">
        <thead><tr><th scope="col">×</th>{offsets.map(i=><th key={i} scope="col">{b+i}</th>)}</tr></thead>
        <tbody>{offsets.map(j=><tr key={j}><th scope="row">{a+j}</th>
          {offsets.map(i=><td key={i} style={{padding:"4px 0",outline:!i&&!j?"2px solid var(--jade)":undefined,fontWeight:!i||!j?700:400}}>{j?(a+j)*(b+i):term(i)}</td>)}
        </tr>)}</tbody>
      </table>
      <button type="button" onClick={()=>change(1,b-1)} disabled={b===-15}>Column −1</button>
      <button type="button" onClick={()=>change(1,b+1)} disabled={b===15}>Column +1</button>
      <button type="button" onClick={()=>change(0,-a)}>Reverse row sign</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Cover centre":"Reveal centre"}</button>
    </div>;
  }
  if(model==="s8Estimate"){
    const {estimate,exact}=integerEstimate(v),scale=148/Math.max(1,Math.abs(estimate??0),Math.abs(exact??0));
    return <div className={s.lab}>
      <svg viewBox="0 0 354 210" role="img" aria-label={f?"Estimate "+showNumber(estimate)+" and result "+showNumber(exact):"Two calculations to compare. Results covered."}>
        <path d="M177 38V196" className={s.guide}/>
        {[estimate,exact].map((r,i)=>{
          const dx=(r??0)*scale;
          return <g key={i} transform={"translate(0 "+(i*96)+")"}>
            <text x="177" y="23" textAnchor="middle">{i?"Actual":"Estimate"} · {i?a:d} {c?"÷":"×"} {signed(i?b:e)}</text>
            <path d="M14 54H340" className={s.grid}/>
            {!!f&&r!==null&&<><rect x={177+Math.min(0,dx)} y="45" width={Math.abs(dx)} height="18" fill={i?"var(--jade)":"var(--copper)"} fillOpacity=".58"/>
              <circle cx={177+dx} cy="54" r="4" fill="currentColor"/></>}
            <text x="166" y="86" textAnchor="end">{f?showNumber(r):"?"}</text>
          </g>;
        })}
        <text x="187" y="204">0</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Multiply":"Divide"}</button>
      <button type="button" onClick={()=>change(5,1-f)}>{f?"Cover results":"Reveal results"}</button>
    </div>;
  }
  const bricks=model==="s8Bricks",nums=bricks?productBricks(v):[a,b,a*b],hide=bricks?d:c;
  const label=(i:number)=>hide===i+1?"?":String(nums[i]);
  const rows=bricks?[[0,1,2],[3,4],[5]]:[[0,1],[2]];
  return <div className={s.lab}>
    <p>Multiply each pair to fill the brick above.</p>
    <svg viewBox={"0 0 360 "+(rows.length*68+12)} role="img" aria-label={"Rows from the base. "+rows.map(row=>row.map(label).join(", ")).join(". ")}>
      {rows.map((row,j)=>row.map((i,k)=><g key={i} transform={"translate("+(180+112*(k-(row.length-1)/2))+" "+(39+68*(rows.length-1-j))+")"}>
        <rect x="-54" y="-28" width="108" height="56" rx="5" fill={hide===i+1?"var(--copper)":"var(--jade)"} fillOpacity=".16" stroke="currentColor"/>
        <text y="6" textAnchor="middle">{label(i)}</text>
      </g>))}
    </svg>
    {!bricks&&<p>{b?label(2)+" ÷ "+label(1)+" = "+label(0):"Division by zero is undefined."}</p>}
    <button type="button" onClick={()=>change(bricks?3:2,hide%nums.length+1)}>Cover next</button>
    <button type="button" onClick={()=>change(bricks?3:2,0)}>Show all</button>
    <button type="button" onClick={()=>change(1,-b)}>{bricks?"Reverse middle":"Reverse second"}</button>
  </div>;
}
