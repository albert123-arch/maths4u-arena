import type {ActivityProps} from "@/lib/public-activities";
import {arcPosition9,searchRules9,triples9,type Hypotenuse9Model} from "@/lib/public-s9-the-hypotenuse-tools";
import s from "./curve-plane.module.css";

export default function Hypotenuse9Lab({model,values:v,change}:ActivityProps<Hypotenuse9Model>){
  const [a,b,c,show]=v;
  if(model==="s9TripleSearch"){
    const triples=triples9(v),top=triples[0];
    return <div className={s.lab}>
      <svg viewBox="0 0 410 210" role="img" aria-label={"Whole number search up to "+a+". "+searchRules9[b]+(c?". "+triples.length+" matches":"")}>
        <text x="205" y="24" textAnchor="middle">Longest side ≤ {a}</text>
        <path d="M30 174H380" className={s.axis}/>
        {[0,1,2,3,4].map(i=><text key={i} textAnchor="middle" x={30+80*i} y="198">{i*15}</text>)}
        <path d={"M"+(30+320*a/60)+" 48v126"} className={s.other}/>
        {!!c&&triples.map(([p,q,r])=><circle key={p+"-"+q} className={s.point} cx={30+320*r/60} cy={174-2.6*p} r="4"/>)}
        <text x="40" y="52">Shorter leg ↑</text>
      </svg>
      <p>{searchRules9[b]} · {c?top?triples.map(t=>"("+t.join(", ")+")").join(" "):"No matches within this limit":"Predict possible triples first."}</p>
      {searchRules9.map((label,i)=><button type="button" aria-pressed={b===i} key={label} onClick={()=>change(1,i)}>{label}</button>)}
      <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Reveal triples</button>
    </div>;
  }
  if(model==="s9FieldFence"){
    const f=Math.min(300/a,210/Math.max(b,c)),x=210-f*a/2,y=210+f*a/2,h=242-f*b,j=242-f*c;
    return <div className={s.lab}>
      <svg viewBox="0 0 420 302" role="img" aria-label={"Fence with base "+a+" and perpendicular ends "+b+" and "+c}>
        <path d={"M"+x+" 242V"+h+"L"+y+" "+j+"V242Z"} className={s.line}/>
        <path d={"M"+x+" "+h+"L"+y+" "+j} className={s.span}/>
        {!!show&&<path d={"M"+x+" "+Math.max(h,j)+"H"+y} className={s.other}/>}
        <text x={x-10} y={(242+h)/2} textAnchor="end">{b}</text>
        <text x={y+10} y={(242+j)/2}>{c}</text>
        <text textAnchor="middle" x="210" y="276">{a}</text>
      </svg>
      <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Draw horizontal</button>
      <button type="button" onClick={()=>change(2,b)}>Match heights</button>
    </div>;
  }
  const {x,y,diameter:d}=arcPosition9(v),p=40+340*x/d,q=224-340*y/d,t=Math.min(14,82*Math.min(a,b)/d);
  return <div className={s.lab}>
    <svg viewBox="0 0 420 277" role="img" aria-label={"Chords "+a+" and "+b+" meet at a right angle. The base is a diameter."}>
      <path d="M40 224a170 170 0 0 1 340 0H40" className={s.axis}/>
      <path d={"M40 224L"+p+" "+q+"L380 224"} className={s.line}/>
      <path d={"M"+(p-t*a/d)+" "+(q+t*b/d)+"l"+t*b/d+" "+t*a/d+" "+t*a/d+" "+(-t*b/d)} className={s.span}/>
      <text x={(40+p)/2-10} y={(224+q)/2-11} textAnchor="end">{a}</text>
      <text x={(380+p)/2+10} y={(224+q)/2-11}>{b}</text>
      {!!c&&<path d={"M210 224L"+p+" "+q} className={s.other}/>}
      <circle cx="210" cy="224" r="4" className={s.point}/>
      <text x="210" y="256" textAnchor="middle">Diameter</text>
    </svg>
    <button type="button" aria-pressed={!!c} onClick={()=>change(2,1-c)}>Reveal radius</button>
    <button type="button" onClick={()=>change(1,a)}>Equal chords</button>
  </div>;
}
