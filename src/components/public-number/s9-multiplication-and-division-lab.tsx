import type {ActivityProps} from "@/lib/public-activities";
import {sumPower9,roverGap9,parcel9,type Inverse9Model} from "@/lib/public-s9-multiplication-and-division-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function Inverse9Lab({model,values:v,change}:ActivityProps<Inverse9Model>){
  const i=model==="s9PowerPair"?5:4,reveal=!!v[i];
  const check=<button type="button" aria-pressed={reveal} onClick={()=>change(i,1-v[i])}>{reveal?"Cover readings":"Show readings"}</button>;
  if(model==="s9Rovers"){
    const {x,y,distA,distB,report}=roverGap9(v),scale=322/Math.max(100,x,y);
    const X=(cm:number)=>40+cm*scale;
    return <div className={s.lab}>
      <p>At {v[3]} s · A moves {v[1]/100} m/s · B moves {v[2]/100} m/s</p>
      <svg viewBox="0 0 400 190" role="img" aria-label={"B starts "+v[0]/100+" m ahead. "+(reveal?report:x===y?"Level":x>y?"A leads":"B leads")}>
        {[x,y].map((end,j)=><g key={j} transform={"translate(0 "+(45+j*100)+")"}>
          <text x="6" y="6">{"AB"[j]}</text>
          <path d="M40 0H372" className={s.grid}/>
          <line x1={X(j?v[0]:0)} x2={X(end)} y1="0" y2="0" className={j?s.span:s.line}/>
          <path d={"M"+X(j?v[0]:0)+" -12v24"} className={s.axis}/>
          <rect x={X(end)-10} y="-7" width="20" height="12" rx="3" fill={j?"var(--copper)":"var(--jade)"}/>
          {[-6,6].map(a=><circle key={a} cx={X(end)+a} cy="7" r="4" className={s.dot}/>)}
        </g>)}
        <path d={"M"+X(x)+" 60V95H"+X(y)+"V130"} className={s.guide}/>
        <text x="200" y="86" textAnchor="middle">Gap</text>
        <text x="40" y="182" textAnchor="middle">0 m</text>
      </svg>
      <button type="button" onClick={()=>change(3,v[3]===40?0:v[3]+1)}>{v[3]===40?"Restart":"One second"}</button>
      {check}
      {reveal&&<><p>Travelled · A {distA/100} m · B {distB/100} m</p><p>{report}</p></>}
    </div>;
  }
  if(model==="s9Parcel"){
    const {total,count,inspected,report}=parcel9(v),span=Math.max(total,v[2]),step=Math.max(1,Math.ceil(count/20));
    const width=(x:number)=>354*x/span;
    return <div className={s.lab}>
      <p>{v[0]} bags of {v[1]/100} kg · {v[2]/100} kg per pack</p>
      <svg viewBox="0 0 400 180" role="img" aria-label={reveal?report:"Delivery shown in bags and repacked by mass"}>
        <text x="22" y="25">Bags</text>
        <rect x="22" y="36" width={width(inspected)} height="36" fill="var(--jade)" opacity=".35"/>
        {Array.from({length:v[0]},(_,j)=><rect key={j} x={22+width(j*v[1])} y="36" width={width(v[1])} height="36" className={s.axis}/>)}
        <text x="22" y="103">Every {step===1?"pack":step+" packs"}</text>
        <rect x="22" y="114" width={width(total)} height="36" className={s.axis}/>
        {reveal&&<rect x="22" y="114" width={width(count*v[2])} height="36" fill="var(--copper)" opacity=".35"/>}
        {Array.from({length:Math.floor(span/(step*v[2]))+1},(_,j)=><path key={j} d={"M"+(22+width(j*step*v[2]))+" 110v44"} className={s.axis}/>)}
      </svg>
      <p>Through bag {Math.min(v[0],v[3])} · {inspected/100} kg</p>
      <button type="button" onClick={()=>change(3,v[3]>=v[0]?1:v[3]+1)}>Next bag</button>
      {check}
      {reveal&&<p>{report}</p>}
    </div>;
  }
  const {left,right,den,k,report}=sumPower9(v),a=224*left/(left+right),b=224-a;
  return <div className={s.lab}>
    <p>A = {value(left,den)} · B = {value(right,den)}</p>
    <svg viewBox="0 0 342 269" role="img" aria-label="A square with sides A plus B. Two marked squares leave two rectangles of area A times B.">
      <g transform="translate(58 33)">
        <rect width="224" height="224" className={s.axis}/>
        <rect width={a} height={a} fill="var(--jade)" opacity=".4"/>
        <rect x={a} y={a} width={b} height={b} fill="var(--copper)" opacity=".45"/>
        <path d={"M"+a+" 0v224M0 "+a+"h224"} className={s.guide}/>
        <text textAnchor="middle" x={a/2} y="-10">A</text>
        {b>0&&<text textAnchor="middle" x={a+b/2} y="-10">B</text>}
        {a>30&&<text textAnchor="middle" x={a/2} y={a/2+6}>A²</text>}
        {b>30&&<text textAnchor="middle" x={a+b/2} y={a+b/2+6}>B²</text>}
        {Math.min(a,b)>36&&<><text x={a+b/2} y={a/2} textAnchor="middle">AB</text><text x={a/2} y={a+b/2} textAnchor="middle">AB</text></>}
      </g>
    </svg>
    <p>{k===2?"(A + B)² and A² + B²":"Use the square as a base. Compare (A + B)³ and A³ + B³."}</p>
    <button type="button" onClick={()=>change(4,k===2?3:2)}>{k===2?"Use cubes":"Use squares"}</button>
    {check}
    {reveal&&<p>{report}</p>}
  </div>;
}
