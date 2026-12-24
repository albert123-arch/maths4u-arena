import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type SequenceSteps8Model,stepValues,nextTerms} from "@/lib/public-s8-generating-sequences-tools";
import {value} from "@/lib/public-fractions-tools";

export default function SequenceSteps8Lab({model,values:v,change}:ActivityProps<SequenceSteps8Model>){
  const [a,b,d,n,hide,decimal]=v;
  if(model==="s8PairPattern"){
    const pitch=Math.min(30,235/a),steps=Array.from({length:a},(_,i)=>i);
    return <div className={s.lab}>
      <svg viewBox={b?"0 0 390 283":"0 0 422 144"} role="img" aria-label={b?"Triangle of dots in rows from one to "+a:"One square and "+a+" pairs"}>
        {b?<g transform={"translate(195 "+(135-(a-1)*pitch/2)+")"}>
          {steps.map(i=><g key={i}>{steps.slice(0,i+1).map(j=><circle key={j} cx={(j-i/2)*pitch} cy={i*pitch} r={pitch*.34} fill={d&&i===a-1?"var(--copper)":"var(--jade)"}/>)}</g>)}
        </g>:<g transform={"translate("+(211-(a+1)*15)+" 42)"}>
          <rect x="1" y="16" width="27" height="27" className={s.axis}/>
          {steps.map(i=><g key={i} fill={d&&i===a-1?"var(--copper)":"var(--jade)"}>
            {[0,1].map(j=><rect key={j} x={31+30*i} y={1+j*30} width="27" height="27"/>)}
          </g>)}
        </g>}
      </svg>
      <button type="button" onClick={()=>change(0,a%12+1)}>{a===12?"Start again":"Grow one stage"}</button>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Use pairs":"Use a triangle"}</button>
      <button type="button" aria-pressed={!!d} onClick={()=>change(2,1-d)}>Mark new pieces</button>
    </div>;
  }
  const strip=model==="s8StepStrip",terms=strip?stepValues(v):nextTerms(v),cols=strip?3:2;
  const drawn=terms.map((x,i)=>strip&&hide&&i&&i+1<terms.length?"?":strip&&decimal?"≈ "+Number(((a+i*b)/d).toFixed(4)):x);
  const width=468/cols,rows=Math.ceil(terms.length/cols);
  return <div className={s.lab}>
    <p>{strip?"Change "+value(b,d):"Multiply by "+b+", divide by "+d+(n<0?", subtract "+(-n):", add "+n)}</p>
    {strip&&decimal===1&&<p>Decimal display rounded to at most four places.</p>}
    <svg viewBox={"0 0 468 "+(rows*76+10)} role="img" aria-label={"Sequence in order. "+drawn.join(", ")}>
      {drawn.map((x,i)=><g key={i} transform={"translate("+(i%cols*width+6)+" "+(Math.floor(i/cols)*76+3)+")"}>
        <text x={width/2-6} y="17" textAnchor="middle" style={{fontSize:14}}>Term {i+1}</text>
        <rect x="1" y="24" height="43" width={width-14} rx="5" className={i+1===terms.length?s.span:s.line}/>
        <text x={width/2-6} y="52" textAnchor="middle">{x}</text>
      </g>)}
    </svg>
    {strip?<><button type="button" onClick={()=>change(4,1-hide)}>{hide?"Show all terms":"Hide inner terms"}</button>
      <button type="button" onClick={()=>change(5,1-decimal)}>{decimal?"Use fractions":"Use decimals"}</button></>:
      <button type="button" onClick={()=>change(4,hide%7+1)}>{hide===7?"Restart sequence":"Feed back"}</button>}
  </div>;
}
