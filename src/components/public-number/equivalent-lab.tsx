import type {ActivityProps} from "@/lib/public-activities";
import {bundles,cancel,compare,missing,mixed,split,type EquivalentModel} from "@/lib/public-equivalent-tools";
import s from "./equivalent-lab.module.css";
type Props=ActivityProps<EquivalentModel>;
const ink="currentColor",jade="var(--jade)",copper="var(--copper)",page="var(--page)";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);

function Strip({n,d,rows=1,w=448,h=78}:{n:number;d:number;rows?:number;w?:number;h?:number}){
  return <>
    <rect width={w} height={h} fill="var(--tint)" stroke={ink} strokeWidth="2"/>
    <rect width={w*n/d} height={h} fill={jade}/>
    {seq(d-1).map(i=><path key={i} d={"M"+((i+1)*w/d)+" 0v"+h} stroke={i<n?page:ink} strokeWidth="1.6"/>)}
    {seq(rows-1).map(i=><g key={i}>
      <path d={"M0 "+(i+1)*h/rows+"h"+w*n/d} stroke={page} strokeWidth="1.6"/>
      <path d={"M"+w*n/d+" "+(i+1)*h/rows+"H"+w} stroke={ink} strokeWidth="1.3"/>
    </g>)}
  </>;
}
function SplitGrid({values,change}:Props){
  const {a,b,k,n,d}=split(values);
  return <>
    <svg role="img" aria-label={a+" of "+b+" columns shaded. Split into "+k+" rows with "+n+" of "+d+" small cells shaded."} viewBox="0 0 520 328">
      <text x="260" y="25">{a} shaded out of {b} columns</text>
      <g transform="translate(36 43)"><Strip n={a} d={b} h={105}/></g>
      <path d={"M"+(36+448*a/b)+" 148v65"} stroke={copper} strokeWidth="3" strokeDasharray="6 4"/>
      <g transform="translate(36 213)"><Strip n={a} d={b} rows={k} h={105}/></g>
    </svg>
    <div className={s.controls}>{[1,2,3,4,5,6,7,8].map(m=><button key={m} aria-label={"Split into "+m+(m===1?" row":" rows")} aria-pressed={k===m} onClick={()=>change(2,m)}>×{m}</button>)}</div>
    <p>{k===1?"Each column is one cell.":"Each column is now split into "+k+" equal cells."}</p>
  </>;
}
function Pair({values,change}:Props){
  const [a,b,c,d]=values,m=Math.max(1,Math.ceil(Math.max(a/b,c/d))),width=420/m;
  const {left,right}=compare(values);
  return <>
    <svg role="img" aria-label={a+"/"+b+" and "+c+"/"+d+" on a common scale from zero to "+m} viewBox="0 0 520 273">
      <text x="260" y="24">A · {a}/{b}</text>
      <text x="260" y="265">B · {c}/{d}</text>
      <g transform="translate(50 0)">
        {seq(m+1).map(i=><g key={i} transform={"translate("+i*width+" 0)"}>
          <path d="M0 39v190" stroke={ink} opacity=".25" strokeDasharray="4 4"/>
          {(m<=9||i===0||i===m||i%4===0&&m-i>1)&&<text x="0" y="143">{i}</text>}
        </g>)}
        {([[a,b,jade],[c,d,copper]] as const).map(([n,q,colour],i)=>{
          const x=n/q*width;
          return <g key={i} transform={"translate(0 "+(i?192:76)+")"}>
            <path d="M0 0H420" stroke={ink} strokeWidth="2"/>
            <path d={"M0 0H"+x} stroke={colour} strokeWidth="8"/>
            <path d={"M"+x+" -30v60"} stroke={colour} strokeWidth="4"/>
            <circle cx={x} cy="0" r="10" stroke={page} strokeWidth="2" fill={colour}/>
          </g>;
        })}
      </g>
    </svg>
    <p>With denominator {b*d}, compare {a} × {d} and {c} × {b}.</p>
    <div className={s.controls}>{[-1,1].map(i=><button key={i} disabled={c+i<0||c+i>36} onClick={()=>change(2,c+i)}>{i<0?"Decrease B top":"Increase B top"}</button>)}</div>
    <p>Difference between the cross-products · {Math.abs(left-right)}</p>
  </>;
}
function Factors({values,change}:Props){
  const [n,d,k]=values,{common,ok}=cancel(values);
  return <>
    <svg role="img" aria-label={"Divide both "+n+" and "+d+" by "+k+". Remainders "+n%k+" and "+d%k} viewBox="0 0 520 240">
      {values.slice(0,2).map((x,i)=><g key={i} transform={"translate(0 "+(i*121)+")"}>
        <text x="260" y="30">{x} ÷ {k} · {Math.floor(x/k)} whole {Math.floor(x/k)===1?"group":"groups"}</text>
        <rect x="32" y="48" width="456" height="33" fill={copper}/>
        <rect x="32" y="48" width={456*(x-x%k)/x} height="33" fill={jade}/>
        {seq(Math.min(36,Math.floor(x/k))).map(j=>j>0&&Math.floor(x/k)<=36&&<path key={j} d={"M"+(32+456*j*k/x)+" 48v33"} stroke={page} strokeWidth="2"/>)}
        <text x="260" y="105">Remainder {x%k}</text>
      </g>)}
    </svg>
    <p>{ok?"Both remainders are zero.":"At least one remainder is non-zero."} Each bar represents its own count.</p>
    <div className={s.controls}>{common.map(x=><button key={x} aria-label={"Divide by "+x} aria-pressed={k===x} onClick={()=>change(2,x)}>÷{x}</button>)}</div>
    <p>Available buttons are the shared divisors. Try any integer on the divisor slider.</p>
  </>;
}
function Missing({values,change}:Props){
  const [a,b,t]=values,{required,whole}=missing(values);
  const start=Math.max(0,Math.floor(required)-3),x=(required-start)*57+60;
  return <>
    <svg role="img" aria-label={"Target "+a+"/"+b+" in units of one over "+t+". "+(whole?"At a mark":"Between marks")} viewBox="0 0 520 246">
      <text x="260" y="30">Original value · {a}/{b}</text>
      <rect x="60" y="76" width="399" height="49" fill="var(--tint)"/>
      <rect x="60" y="76" width={x-60} height="49" fill={jade}/>
      <path d="M60 125h399" stroke={ink} strokeWidth="2"/>
      <path d={"M"+x+" 125V51m-9 9 9 -9 9 9"} fill="none" stroke={copper} strokeWidth="4"/>
      {seq(8).map(i=><g key={i} transform={"translate("+(60+i*57)+" 125)"}>
        <path d="M0 0v15" stroke={ink} strokeWidth="2"/>
        {(start<90||i%2===0)&&<text x="0" y="42">{start+i}</text>}
      </g>)}
      <text x="260" y="217">Numerators over {t}</text>
    </svg>
    <p>The scale starts at {start}/{t}. Each step adds 1/{t}. Check whether the arrow is exactly at a tick.</p>
    <div className={s.controls}>{[-1,1].map(i=><button key={i} disabled={t+i<2||t+i>120} onClick={()=>change(2,t+i)}>{i<0?"Bottom − 1":"Bottom + 1"}</button>)}</div>
  </>;
}
function Mixed({values,change}:Props){
  const [n,d]=values,{whole,rest}=mixed(n,d);
  const count=Math.max(1,whole+Number(rest!==0)),cols=Math.min(4,count),w=452/cols-12;
  return <>
    <svg role="img" aria-label={n+" pieces, "+d+" per strip. "+whole+" whole and "+rest+" left over"} viewBox={"0 0 520 "+(62+Math.ceil(count/cols)*51)}>
      <text x="260" y="29">{d} equal pieces per strip</text>
      {seq(count).map(i=><g key={i} transform={"translate("+(40+(w+12)*(i%cols))+" "+(57+Math.floor(i/cols)*51)+")"}>
        <Strip d={d} n={i<whole?d:rest} w={w} h={36}/>
      </g>)}
    </svg>
    <div className={s.controls}>{[-1,1].map(i=><button key={i} disabled={n+i<0||n+i>48} onClick={()=>change(0,n+i)}>{i<0?"Remove a piece":"Add a piece"}</button>)}</div>
    <p>{n} {n===1?"piece":"pieces"}. Fill each strip from left to right, starting at the top.</p>
  </>;
}
function Hundred({values,change}:Props){
  const [n,m]=values,k=bundles[m-1];
  return <>
    <svg className={s.bundles} role="img" aria-label={n+" of 100 squares coloured. Groups of "+k+" with "+n%k+" coloured squares left over."} viewBox="0 0 520 342">
      {seq(100).map(i=>{
        const x=7+32*(i%10),y=10+32*Math.floor(i/10);
        return <g key={i}>
          <rect x={x} y={y} width="31" height="31" stroke={ink} strokeOpacity=".32" fill={i<n?jade:"var(--tint)"}/>
          {i%k===0&&<path d={"M"+(x+4)+" "+(y+4)+"v12h12Z"} fill={i<n?page:ink}/>}
        </g>;
      })}
      <text x="425" y="70">Groups of {k}</text><text x="425" y="132">Complete</text>
      <text x="425" y="163">{Math.floor(n/k)} of {100/k}</text>
      <text x="425" y="233">Left over</text><text x="425" y="265">{n%k}</text>
    </svg>
    <p>Read across each row. A triangle starts a new group.</p>
    <div className={s.controls}>{bundles.map((x,i)=><button key={x} aria-label={"Group by "+x} aria-pressed={m===i+1} onClick={()=>change(1,i+1)}>{x}</button>)}</div>
  </>;
}
function Units({values,change}:Props){
  const [n,other,a,b]=values,d=n+other;
  return <>
    <svg role="img" aria-label={"Two ribbons with "+n+" of "+d+" parts coloured. Parts are "+a+" cm and "+b+" cm long."} viewBox="0 0 520 252">
      {[a,b].map((u,i)=><g key={i} transform={"translate(36 "+(i*127)+")"}>
        <text x="224" y="33">{i?"B":"A"} · {d*u} cm · {u} cm per part</text>
        <g transform="translate(0 51)"><Strip w={448*u/Math.max(a,b)} h={65} n={n} d={d}/></g>
      </g>)}
    </svg>
    <button onClick={()=>change(3,a)}>Match the part lengths</button>
  </>;
}
const labs={eqSplit:SplitGrid,eqCompare:Pair,eqFactor:Factors,eqMissing:Missing,eqMixed:Mixed,eqHundred:Hundred,eqUnits:Units};
export default function EquivalentLab(props:Props){
  const Diagram=labs[props.model];
  return <div className={s.lab}><Diagram {...props}/></div>;
}
