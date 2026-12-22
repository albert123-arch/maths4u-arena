import type {ActivityProps} from "@/lib/public-activities";
import {nextDivisor,product,splitTrial,type LeadingModel} from "@/lib/public-leading-tools";
import {combine,unitTerm} from "@/lib/public-simplifying-tools";
import s from "./leading-lab.module.css";

export default function LeadingLab({model,values:v,change}:ActivityProps<LeadingModel>){
  if(model==="faPair"){
    const [a,b,c,,positive]=v,z=splitTrial(v);
    return <div className={s.lab}>
      <p>{combine([a,b,c],["x²","x",""])}</p>
      <svg viewBox="0 0 420 254" role="img" aria-label={"Find two numbers with product "+z.ac+" and sum "+b+". Trial "+z.m+(z.whole?" with "+z.other:". No integer partner.")}>
        <path className={s.solid} d="M80 98L210 52L340 98"/>
        <path className={s.dashed} d="M80 158L210 204L340 158"/>
        <text x="210" y="35">Product {z.ac}</text>
        <text x="210" y="241">Sum {z.whole?z.sum:"?"}</text>
        {[z.m,z.whole?z.other:"?"].map((n,i)=><g key={i}>
          <rect x={17+i*260} y="98" width="126" height="60" rx="8" className={s.box}/>
          <text x={80+i*260} y="136">{n}</text>
        </g>)}
      </svg>
      <p>{!c?"Take out the common x first.":z.whole?"Target sum "+b:z.m+" does not divide "+z.ac+" exactly."}</p>
      <button type="button" onClick={()=>change(3,nextDivisor(v))}>Next divisor</button>
      <button type="button" onClick={()=>change(4,1-positive)}>Reverse signs</button>
    </div>;
  }
  const {p,q,r,s:b,t,pre,plain,polynomial,variable,end,cells,left,right}=product(model,v);
  const cross=model==="faCross",group=model==="faGroup",scale=model==="faScale";
  if(cross)return <div className={s.lab}>
    <p>({left})({right})</p>
    <svg viewBox="0 0 420 270" role="img" aria-label={"Cross-products "+cells[1]+" and "+cells[2]+". Middle coefficient "+(p*b+q*r)+"."}>
      <path d="M76 55L344 194" className={s.solid}/>
      <path d="M344 55L76 194" className={s.dashed}/>
      <text x="76" y="38">{unitTerm(p,"x")}</text><text x="344" y="38">{q}</text>
      <text x="76" y="228">{unitTerm(r,"x")}</text><text x="344" y="228">{b}</text>
      <path className={s.solid} d="M28 95H108"/><path className={s.dashed} d="M312 95H392"/>
      <text x="68" y="137">{cells[1]}</text><text x="352" y="137">{cells[2]}</text>
    </svg>
    <p>Middle coefficient · {p*b} + ({q*r}) = {p*b+q*r}</p>
    <button type="button" aria-pressed={!!t} onClick={()=>change(4,1-t)}>{t?"Swap back":"Swap constants"}</button>
  </div>;
  const rows=[unitTerm(p,variable),unitTerm(q,end)],cols=[unitTerm(r,variable),unitTerm(b,end)];
  const rowVisible=!group||t>0,colVisible=!group||t>1;
  return <div className={s.lab}>
    <p>{polynomial}</p>
    {scale&&<p>Outside · {pre||1} &nbsp; Inside · {plain}</p>}
    <svg viewBox="0 0 420 277" role="img" aria-label={"Four terms by row · "+cells.join(", ")+(rowVisible?". Row factors "+rows.join(", "):"")+(colVisible?". Column factors "+cols.join(", "):"")}>
      {[0,1].map(i=><g key={i}>
        <text x={170+151*i} y="36">{colVisible?cols[i]:"?"}</text>
        <text x="46" y={114+100*i}>{rowVisible?rows[i]:"?"}</text>
      </g>)}
      {cells.map((cell,i)=><g key={i} transform={"translate("+(95+151*(i%2))+" "+(55+100*Math.floor(i/2))+")"}>
        <rect width="151" height="100" className={i===1?s.tint:i===2?s.opposite:s.box}/>
        <text x="75" y="59">{cell}</text>
      </g>)}
    </svg>
    {group?<><p>{!t?"Find each row factor.":t===1?"Which bracket is common?":"("+left+")("+right+")"}</p>
      <button type="button" onClick={()=>change(4,(t+1)%3)}>{!t?"Show rows":t===1?"Show columns":"Hide factors"}</button></>:
      scale?<button type="button" aria-pressed={!!t} onClick={()=>change(5,1-t)}>{t?"Remove x":"Include x"}</button>:
      <button type="button" aria-pressed={!!t} onClick={()=>change(4,1-t)}>{t?"Use x and y":"Replace x by x² and y by 1"}</button>}
  </div>;
}
