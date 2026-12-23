import type {ActivityProps} from "@/lib/public-activities";
import {cleanVariation,features,lawName,powerOf,twoInputs,variation,type VariationModel} from "@/lib/public-direct-and-inverse-proportion-tools";
import s from "./curve-plane.module.css";

export default function VariationLab({model,values:v,change}:ActivityProps<VariationModel>){
  const [a,b,c,d,e]=v;
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  if(model==="varScale"||model==="varPair"){
    const pair=model==="varPair",r=pair?twoInputs(v):null;
    const raw=r?[a*r.numerator,c]:[c,c*b**powerOf(a)];
    const names=pair?["Numerator","Divisor"]:["Original y","New y"];
    return <div className={s.lab}>
      <p>{pair?(d?"y = kx²/z":"y = kx/z"):lawName(a)+" · x multiplied by "+b}</p>
      <svg viewBox="0 0 430 190" role="img" aria-label={names.map((label,i)=>label+" "+cleanVariation(raw[i])).join(", ")}>
        {raw.map((n,i)=><g key={i}>
          <text x="24" y={30+93*i}>{names[i]} · {cleanVariation(n)}</text>
          <rect x="24" y={45+93*i} height="32" width={378*n/Math.max(...raw)} fill={i?"var(--copper)":"var(--jade)"} stroke="currentColor" fillOpacity=".54"/>
        </g>)}
      </svg>
      {pair?toggle(3,"Square x"):<>{[.5,1,2,4].map(f=><button type="button" key={f} aria-pressed={b===f} onClick={()=>change(1,f)}>× {f}</button>)}</>}
    </div>;
  }
  const reverse=model==="varSolve",compare=model==="varCompare";
  const main=variation(v,reverse),other=compare?variation([a+5,b,c,d]):null;
  const input=main.input,output=main.result,xMax=1.18*Math.max(b,input),yMax=1.18*Math.max(c,output??0,other?.result??0);
  const x=(n:number)=>54+350*n/xMax,y=(n:number)=>239-195*n/yMax;
  const points=(law:typeof main)=>{
    const lo=law.exponent<0?(yMax/law.k)**(1/law.exponent):0;
    const hi=law.exponent<0?xMax:Math.min(xMax,(yMax/law.k)**(1/law.exponent));
    return [...Array.from({length:161},(_,i)=>lo+(hi-lo)*i/160),b,...(input>0?[input]:[])].sort((l,r)=>l-r)
      .map(n=>x(n)+","+y(law.output(n)!)).join(" ");
  };
  return <div className={s.lab}>
    <p>{compare?"Solid direct · dashed inverse in "+features[a-1]:lawName(a)}</p>
    <div>{features.map((t,i)=><button type="button" key={t} aria-pressed={(a-1)%5===i} onClick={()=>change(0,i+1+(a>5?5:0))}>{t}</button>)}</div>
    {!compare&&<button type="button" aria-pressed={a>5} onClick={()=>change(0,a>5?a-5:a+5)}>Inverse</button>}
    <svg viewBox="0 0 434 286" role="img" aria-label={"Variation through ("+b+", "+c+") · "+(compare?"direct and inverse":lawName(a))}>
      <path className={s.axis} d="M54 31V239H416"/>
      <text x="29" y="35">y</text><text x="411" y="264">x</text><text x="22" y="278">0</text>
      <polyline className={s.line} points={points(main)}/>
      {other&&<polyline className={s.other} points={points(other)}/>}
      <path className={s.grid} d={"M54 "+y(c)+"H"+x(b)+"V239"}/>
      <text x={x(b)} y="265" textAnchor="middle">{b}</text>
      <text x="49" y={y(c)+5} textAnchor="end">{c}</text>
      <circle className={s.dot} cx={x(b)} cy={y(c)} r="6"/>
      {output!==null&&<>
        <path className={s.guide} d={"M54 "+y(output)+"H"+x(input)+"V239"}/>
        <circle className={s.point} cx={x(input)} cy={y(output)} r="6"/>
      </>}
      {other&&<circle className={s.partner} cx={x(input)} cy={y(other.result!)} r="6"/>}
      <text x="216" y="22" textAnchor="middle">Known point ({b}, {c})</text>
    </svg>
    {!compare&&toggle(4,reverse?"Reveal input":"Reveal constant")}
    <table><caption>Readings on the positive branch</caption>
      <thead><tr><th scope="col">x</th><th scope="col">{compare?"Direct":"y"}</th>{compare&&<th scope="col">Inverse</th>}</tr></thead>
      <tbody><tr><td>{b}</td><td>{c}</td>{compare&&<td>{c}</td>}</tr>
        <tr><td>{reverse&&!e?"?":cleanVariation(input)}</td><td>{output===null?"No value":cleanVariation(output)}</td>
          {other&&<td>{cleanVariation(other.result!)}</td>}</tr></tbody>
    </table>
    {!compare&&!!e&&!reverse&&<p>k = {cleanVariation(main.k)}</p>}
  </div>;
}
