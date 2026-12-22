import type {ActivityProps} from "@/lib/public-activities";
import {adding,bin,cancelling,domain,lin,reducePowers,type RationalExpressionsModel} from "@/lib/public-rational-expressions-tools";
import {highestFactor} from "@/lib/public-equivalent-tools";
import {unitTerm} from "@/lib/public-simplifying-tools";
import s from "./rational-expressions-lab.module.css";

const symbol=(n:number)=>String(n).replace("-","−");
function Ratio({top,bottom}:{top:string;bottom:string}){
  return <span className={s.ratio} aria-label={top+" divided by "+bottom}><span>{top}</span><span>{bottom}</span></span>;
}

export default function RationalExpressionsLab({model,values:v,change}:ActivityProps<RationalExpressionsModel>){
  if(model==="arPull"){
    const [a,b,c,x]=v,h=highestFactor(highestFactor(a,b),c);
    return <div className={s.lab}>
      <Ratio top={lin(a,b)} bottom={unitTerm(c,"x")}/>
      <svg viewBox="0 0 420 196" role="img" aria-label={"Divide all three coefficients by "+h}>
        {[a,b,c].map((n,i)=><g key={i} transform={"translate("+(72+138*i)+" 0)"}>
          <rect className={i===2?s.alt:s.box} x="-58" width="116" y="7" height="53" rx="8"/>
          <text y="42">{unitTerm(n,i===1?"":"x")}</text>
          <path className={s.link} d="M0 60V80M0 116V137"/>
          <text y="105">÷ {h}</text>
          <text y="166">{unitTerm(n/h,i===1?"":"x")}</text>
        </g>)}
      </svg>
      <p>{x===0?"Blocked · the denominator is zero.":"Test x = "+symbol(x)}</p>
      <button type="button" onClick={()=>change(3,x?0:2)}>{x?"Try zero":"Try x = 2"}</button>
    </div>;
  }
  if(model==="arPower"||model==="arBlock"){
    const block=model==="arBlock",z=reducePowers(v,block);
    const powers=block?[[z.p,z.q]]:[[z.p,z.q],[z.r,z.s]];
    return <div className={s.lab}>
      <Ratio top={z.top} bottom={z.bottom}/>
      <svg viewBox={"0 0 420 "+(block?150:278)} role="img" aria-label={"Matched factors are crossed out. Common factor "+z.shared}>
        {powers.map(([a,b],row)=><g key={row} transform={"translate(0 "+(row*130+5)+")"}>
          <text x="58" y="78">{row?"y":z.letter}</text>
          {[a,b].map((n,i)=><g key={i} transform={"translate(112 "+(i*62+10)+")"}>
            {n===0&&<text x="132" y="30">No copies</text>}
            {Array.from({length:n},(_,j)=><g key={j} transform={"translate("+j*49+" 0)"}>
              <rect width="43" height="42" rx="5" className={j<Math.min(a,b)?s.alt:s.box}/>
              <text x="21" y="29">{block?"u":row?"y":"x"}</text>
              {j<Math.min(a,b)&&<path className={s.strike} d="M3 39L40 3"/>}
            </g>)}
          </g>)}
          <path className={s.rule} d="M111 62H404"/>
        </g>)}
      </svg>
      <p>{block?"u = "+lin(1,v[2])+" · x ≠ "+symbol(-v[2]):"For the combined fraction, use the original restrictions."}</p>
      <p>Common factor · {z.shared}</p>
      <button type="button" onClick={()=>change(block?3:2,z.q)}>Match top power</button>
      <button type="button" disabled={z.q===6} onClick={()=>change(block?4:3,z.q+1)}>Raise lower power</button>
    </div>;
  }
  if(model==="arCancel"||model==="arSingle"||model==="arJoin"){
    const join=model==="arJoin",single=model==="arSingle",z=cancelling(model,v);
    const probe=single?2:join?5:3;
    const original=join?<div><Ratio top={lin(1,v[0])} bottom={lin(1,v[1])}/>{v[4]?" ÷ ":" × "}<Ratio top={lin(1,v[2])} bottom={lin(1,v[3])}/></div>:null;
    return <div className={s.lab}>
      {original}
      <svg viewBox="0 0 420 184" role="img" aria-label={"Product. Numerator factors "+z.top.map(bin).join(", ")+". Denominator factors "+z.bottom.map(bin).join(", ")+". "+z.rule}>
        {[z.top,z.bottom].map((values,row)=>{
          const rest=[...(row?z.remaining:z.keep)];
          return <g key={row}>{values.map((shift,j)=>{
            const i=rest.indexOf(shift),keep=i>=0;if(keep)rest.splice(i,1);
            return <g key={j} transform={"translate("+(values.length===1?210:112+j*196)+" "+(row*93+11)+")"}>
              <rect x="-84" y="4" width="168" height="61" rx="9" className={keep?s.box:s.alt}/>
              <text y="43">{bin(shift)}</text>
              {!keep&&<path className={s.strike} d="M-60 56L60 15"/>}
            </g>;
          })}</g>;
        })}
        <path className={s.rule} d="M15 92H405"/>
      </svg>
      <p>{z.rule} · test x = {symbol(z.x)}</p>
      <table><caption>Compare the same input</caption><thead><tr><th scope="col">Original</th><th scope="col">Reduced rule</th></tr></thead>
        <tbody><tr><td>{z.original}</td><td>{z.reduced}</td></tr></tbody>
      </table>
      {single&&<p>Target {symbol(v[3])} · {z.original===String(v[3])?"valid solution":z.reduced===String(v[3])?"candidate excluded":"try another input"}</p>}
      {join&&<button type="button" onClick={()=>change(4,1-v[4])}>{v[4]?"Multiply instead":"Divide instead"}</button>}
      {domain(z.holes).map(x=><button type="button" key={x} onClick={()=>change(probe,x)}>Test {symbol(x)}</button>)}
      <button type="button" onClick={()=>change(probe,z.x===9?-9:z.x+1)}>Next input</button>
    </div>;
  }
  const z=adding(model,v);
  return <div className={s.lab}>
    <div><Ratio top={z.lhs} bottom={z.left}/>{" "+z.op+" "}<Ratio top={z.rhs} bottom={z.right}/></div>
    <svg viewBox="0 0 420 225" role="img" aria-label={"Multiply both parts on the left by "+z.weights[0]+" and on the right by "+z.weights[1]+". Common denominator "+z.bottom}>
      {[z.lhs,z.rhs].map((text,i)=><g key={i} transform={"translate("+(105+210*i)+" 0)"}>
        <text y="29">× ({z.weights[i]})</text>
        <path d="M0 40V66M-9 57L0 66L9 57" className={s.link}/>
        <rect className={i?s.alt:s.box} x="-89" y="77" width="178" height="67" rx="7"/>
        <text className={s.term} y="118">{z.weights[i]==="1"?text:"("+text+")("+z.weights[i]+")"}</text>
      </g>)}
      <text x="210" y="118">{z.op}</text>
      <path className={s.rule} d="M16 161H404"/>
      <text x="210" y="201">{z.bottom}</text>
    </svg>
    <p>{z.rule}</p>
    <button type="button" onClick={()=>change(v.length-1,1-v.at(-1)!)}>{z.op==="+"?"Subtract instead":"Add instead"}</button>
    {model!=="arTwin"&&<button type="button" onClick={()=>change(5,v[2])}>Match denominators</button>}
  </div>;
}
