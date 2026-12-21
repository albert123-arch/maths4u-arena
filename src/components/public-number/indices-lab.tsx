import type {ActivityProps} from "@/lib/public-activities";
import {indexLabel as sup,powerOf,reciprocal,type IndicesModel} from "@/lib/public-indices-tools";
import s from "./indices-lab.module.css";

type Props=ActivityProps<IndicesModel>;
const teal="var(--jade)",warm="var(--copper)",ink="currentColor";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const plus=(v:number)=>v<0?" − "+(-v):" + "+v;
const input=(n:number)=>n<0?"("+n+")":String(n);
function tiles(n:number,label:string,color:string,y:number,start=0,removed=0){
  const left=260-(start+n)*23;
  return range(n).map(i=><g key={i} transform={"translate("+(left+46*i)+" "+y+")"}>
    <rect x="2" width="42" height="43" rx="7" stroke={color} fill={color} fillOpacity=".11"/>
    <text x="23" y="29" fontSize={label.length>2?18:21}>{label}</text>
    {i<removed&&<path d="M3 40L42 3" stroke={warm} strokeWidth="3"/>}
  </g>);
}
function Basics({model,values:[a,n,inside],change}:Props){
  const scope=model==="minusScope";
  const label=scope?(inside?"(−"+a+")":"−"+a)+sup(n):a+sup(n);
  return <>
    <svg role="img" aria-label={scope?label+" with minus "+(inside?"inside":"outside"):"Compare "+n+" copies of "+a+" as factors and as addends"} viewBox="0 0 520 238">
      <text x="260" y="45" fontSize="32">{label}</text>
      {n?<>
        {tiles(n,scope&&inside?"−"+a:String(a),teal,72)}
        {scope&&!inside&&<text x={239-n*23} y="102" fontSize="28">−</text>}
        <text x="260" y="153">{scope?inside?"Multiply signed factors":"Multiply first, then negate":"Multiply the factors"}</text>
        <text x="260" y="207" fill={warm} fontSize="22">{scope?(n%2?"Odd index":"Even index"):range(n).map(()=>String(a)).join(" + ")}</text>
      </>:<><text x="260" y="105">Index zero</text><text x="260" y="158">Check the base first</text></>}
    </svg>
    {scope&&<button type="button" onClick={()=>change(2,1-inside)}>Move minus {inside?"outside":"inside"}</button>}
  </>;
}
function Chains({model,values:[a,b]}:Props){
  const divide=model==="cancelPowers",pairs=divide?Math.min(a,b):0;
  return <svg role="img" aria-label={a+" x factors "+(divide?"divided by ":"multiplied by ")+b+" x factors. "+pairs+" cancelled pairs"} viewBox="0 0 520 242">
    <text x="260" y="31">{powerOf("x",a)} {divide?"÷":"×"} {powerOf("x",b)}</text>
    {tiles(a,"x",teal,46,divide?Math.max(0,b-a):0,pairs)}
    {divide?<path d="M47 111h426" stroke={ink} strokeWidth="3"/>:<text x="260" y="122" fontSize="30">×</text>}
    {tiles(b,"x",divide?teal:warm,140,divide?Math.max(0,a-b):0,pairs)}
    <text x="260" y="224">{divide?"Cancel equal pairs · x ≠ 0":"Count across both rows"}</text>
  </svg>;
}
function Repeat({values:[k,a,n]}:Props){
  return <svg role="img" aria-label={n+" rows, each containing the coefficient "+k+" and "+a+" copies of x"} viewBox="0 0 520 266">
    <text x="260" y="33" fontSize="25">({k} × {powerOf("x",a)}){sup(n)}</text>
    {range(n).map(i=><g key={i} transform={"translate(0 "+(49+i*53)+")"}>
      <text x="48" y="30" fontSize="24" fill={warm}>{k}</text>
      <text x="84" y="30">×</text>{tiles(a,"x",teal,0)}
    </g>)}
  </svg>;
}
function Twin({values:[a,b,c,d,divide],change}:Props){
  return <>
    <svg role="img" aria-label={"Compare powers of x and y separately when "+(divide?"dividing":"multiplying")} viewBox="0 0 520 242">
      <text x="260" y="31">{powerOf("x",a)+powerOf("y",b)} {divide?"÷":"×"} {powerOf("x",c)+powerOf("y",d)}</text>
      {[[a,c],[b,d]].map(([m,n],j)=><g key={j} transform={"translate("+(9+j*255)+" 52)"}>
        <rect width="246" height="175" rx="9" fill={j?warm:teal} fillOpacity=".08" stroke={j?warm:teal}/>
        <text x="123" y="39">{j?"y":"x"} column</text>
        {[m,n].map((v,i)=><g key={i} transform={"translate(0 "+(74+i*60)+")"}>
          {range(v).map(k=><circle key={k} cx={25+24*k} r="9" fill={j?warm:teal}/>)}
        </g>)}
        <text x="123" y="114">{divide?"subtract":"add"}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(4,1-divide)}>Switch to {divide?"multiplication":"division"}</button>
  </>;
}
function Ramp({values:[a,n],change}:Props){
  return <>
    <svg role="img" aria-label={"Successive powers of "+a+" centred on index "+n} viewBox="0 0 520 148">
      <path d="M28 79H493l-9 -6m9 6l-9 6" fill="none" stroke={ink} strokeWidth="2"/>
      {[n-1,n,n+1].map((k,i)=><g key={i} transform={"translate("+(98+i*162)+" 0)"}>
        <text y="43" fontSize="28">{a+sup(k)}</text>
        <circle cy="79" r={i===1?10:6} fill={i===1?teal:warm}/>
        <text y="129" fontSize="19">{reciprocal(a,k)}</text>
      </g>)}
    </svg>
    <div className={s.buttons}>
      <button type="button" disabled={n<=-6} onClick={()=>change(1,n-1)}>÷ {a}</button>
      <button type="button" disabled={n>=6} onClick={()=>change(1,n+1)}>× {a}</button>
    </div>
  </>;
}
function Move({values:[a,b,divide],change}:Props){
  const t=a+(divide?-b:b),x=(v:number)=>260+12*v,dir=t>=a?1:-1;
  return <>
    <svg role="img" aria-label={"Start at index "+a+", move by "+(t-a)} viewBox="0 0 520 222">
      <text x="260" y="39" fontSize="26">x{sup(a)} {divide?"÷":"×"} x{sup(b)} · x ≠ 0</text>
      <path d="M30 139H490" stroke={ink} strokeWidth="2"/>
      {range(37).map(i=><g key={i}>
        <path d={"M"+x(i-18)+" 132v14"} stroke={ink}/>
        {i%6===0&&<text x={x(i-18)} y="178" fontSize="18">{i-18}</text>}
      </g>)}
      {t!==a&&<path d={"M"+x(a)+" 124 Q"+x((t+a)/2)+" 42 "+x(t)+" 124l"+(-dir*10)+" -5m"+(dir*10)+" 5v-11"} stroke={teal} strokeWidth="3" fill="none"/>}
      <circle cx={x(a)} cy="139" r="7" fill={warm}/><circle cx={x(t)} cy="139" r="4" fill={teal}/>
      <text x="260" y="212">Start {a} · move {t-a}</text>
    </svg>
    <button type="button" onClick={()=>change(2,1-divide)}>Switch to {divide?"multiplication":"division"}</button>
  </>;
}
function Root({model,values:[r,n,m],change}:Props){
  const fractional=model==="fractionRoute";
  const labels=fractional?["Base",["","","Square root","Cube root","Fourth root","Fifth root"][n],"Power "+input(m)]:["Input","Test value","Test power"];
  const numbers=fractional?[r**n,r,reciprocal(r,m)]:[r,m,m**n];
  return <>
    <svg role="img" aria-label={labels.map((l,i)=>l+" "+numbers[i]).join(", ")} viewBox="0 0 520 213">
      <text x="260" y="35" fontSize="24">{fractional?"Index "+m+"/"+n:"Root order "+n}</text>
      {numbers.map((v,i)=><g key={i} transform={"translate("+(6+i*173)+" 65)"}>
        <rect width="160" height="93" rx="10" fill={i===1?teal:warm} fillOpacity=".1" stroke={i===1?teal:warm}/>
        <text x="80" y="31" fontSize="19">{labels[i]}</text><text x="80" y="70" fontSize="24">{v}</text>
      </g>)}
      <text x="260" y="196" fontSize="19">{fractional?m<0?"Take the reciprocal at the last step":"Take the root first":"Compare the test power with the input"}</text>
    </svg>
    {fractional&&<button type="button" disabled={m===0} onClick={()=>change(2,-m)}>Reverse the sign</button>}
  </>;
}
function Balance({values:[base,a,b,c,d,x],change}:Props){
  const left=a*x+b,right=c*x+d;
  const u=189/Math.max(1,Math.abs(left),Math.abs(right));
  return <>
    <svg role="img" aria-label={"Base "+base+", exponents "+left+" and "+right+" at x = "+x} viewBox="0 0 520 213">
      <text x="260" y="29">Same base {base} · test x = {x}</text>
      <path d="M260 43v164" stroke={ink} strokeWidth="1.5"/>
      {[left,right].map((v,i)=><g key={i} transform={"translate(0 "+(46+i*81)+")"}>
        <text x="120" y="22">{i?c:a}x{plus(i?d:b)}</text>
        <text x="402" y="22">Index {v}</text>
        <rect x={260+Math.min(0,v*u)} y="35" width={Math.abs(v*u)} height="24" fill={i?warm:teal}/>
      </g>)}
    </svg>
    <div className={s.buttons}>
      <button type="button" disabled={x===-9} onClick={()=>change(5,x-.5)}>x − 0.5</button>
      <button type="button" disabled={x===9} onClick={()=>change(5,x+.5)}>x + 0.5</button>
    </div>
  </>;
}
export default function IndicesLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="powerOrTimes"||model==="minusScope"?<Basics {...props}/>:
      model==="joinPowers"||model==="cancelPowers"?<Chains {...props}/>:
      model==="nestedPower"?<Repeat {...props}/>:model==="twinIndices"?<Twin {...props}/>:
      model==="reciprocalRamp"?<Ramp {...props}/>:model==="indexMove"?<Move {...props}/>:
      model==="fractionRoute"||model==="rootDomain"?<Root {...props}/>:<Balance {...props}/>}
  </div>;
}
