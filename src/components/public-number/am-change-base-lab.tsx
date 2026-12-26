import type {ActivityProps} from "@/lib/public-activities";
import {chainData,ratioData,scaleNames,sharedEquation,sharedPowers,show,type AmChangeBaseModel} from "@/lib/public-am-change-base-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

const display=(x:number|null)=>x===null?"Invalid":show(x);
export default function AmChangeBaseLab({model,values,change}:ActivityProps<AmChangeBaseModel>){
  if(model==="amBaseRatio"){
    const {i,places,top,bottom,earlyTop,earlyBottom,exact,early,tex,report}=ratioData(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg role="img" viewBox="0 0 450 169" aria-label={report}>
        <path className={s.grid} d="M285 12V136"/>
        {[top,bottom].map((v,j)=><g key={j} transform={"translate(0 "+(34+61*j)+")"}>
          <text x="6" y="5">{j?"Denominator":"Numerator"}</text>
          <path className={s.grid} d="M144 0H426"/>
          <path className={j?s.span:s.line} d={"M285 0H"+(285+20*v)}/>
          <circle className={j?s.point:s.partner} cx={285+20*v} cy="0" r="6" data-log={j}/>
        </g>)}
        {[-6,-3,0,3,6].map(n=><text key={n} textAnchor="middle" x={285+n*20} y="155">{n}</text>)}
      </svg>
      <div>{scaleNames.map((name,index)=><button key={name} type="button" aria-pressed={i===index}
        onClick={()=>change(2,index)}>{name}</button>)}</div>
      <table><caption>Display up to 6 decimal places</caption>
        <thead><tr><th scope="col">Inputs</th><th scope="col">Full</th><th scope="col">Early rounding</th></tr></thead>
        <tbody><tr><th scope="row">Top</th><td>{show(top)}</td><td>{earlyTop.toFixed(places)}</td></tr>
          <tr><th scope="row">Bottom</th><td>{show(bottom)}</td><td>{earlyBottom.toFixed(places)}</td></tr>
          <tr><th scope="row">Ratio</th><td>{display(exact)}</td><td>{display(early)}</td></tr></tbody>
      </table>
    </div>;
  }
  if(model==="amBasePowers"){
    const {p,q,b,ratio,tex,report}=sharedPowers(values);
    const X=(n:number)=>205+32*n,Y=(n:number)=>164-32*n;
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/> · shared base {b}</p>
      <svg role="img" viewBox="0 0 410 335" aria-label={report}>
        {Array.from({length:9},(_,i)=>i-4).map(n=><g key={n}>
          <path className={n?s.grid:s.axis} d={"M"+X(n)+" 28V300M69 "+Y(n)+"H341"}/>
          <text x={X(n)} textAnchor="middle" y="321">{n}</text>
          <text x="60" textAnchor="end" y={Y(n)+6}>{n}</text>
        </g>)}
        <text x="205" y="18" textAnchor="middle">q · argument exponent</text>
        <text x="355" y="170">p</text>
        {p!==0&&<path className={s.guide} d={"M205 164H"+X(p)+"V"+Y(q)}/>}
        <path className={p?s.line:s.other} d={"M205 164L"+X(p)+" "+Y(q)}/>
        <circle className={s.point} cx={X(p)} cy={Y(q)} r="6" data-exponents={p+","+q}/>
      </svg>
      <p>Run p = {p} · rise q = {q} · {ratio===null?"invalid base":"slope "+ratio}</p>
      <div>
        <button type="button" onClick={()=>change(3,1-values[3])}>Swap powers</button>
        <button type="button" onClick={()=>change(values[3]?2:1,-p)}>Invert base</button>
        <button type="button" onClick={()=>change(values[3]?1:2,-q)}>Invert argument</button>
      </div>
    </div>;
  }
  if(model==="amLogChain"){
    const {a,b,c,reverse,first,second,product,direct,tex,report}=chainData(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg role="img" viewBox="0 0 450 206" aria-label={report}>
        <path className={s.line} d="M76 138L191 59l-11 1m11 -1l-4 11"/>
        <path className={reverse?s.other:s.line} data-direction={reverse?"back":"forward"}
          d={reverse?"M374 138L259 59l11 1m-11 -1l4 11":"M259 59L374 138l-11 -1m11 1l-4 -11"}/>
        <path className={s.guide} d="M84 155H366l-9 -6m9 6l-9 6"/>
        {[[a,47,155],[b,225,42],[c,403,155]].map(([n,x,y],i)=><g key={i}>
          <circle cx={x} cy={y} r="32" className={s.axis}/>
          <text x={x} y={y+6} textAnchor="middle">{n}</text>
        </g>)}
        <text x="83" y="62" textAnchor="middle">First</text>
        <text x="367" y="62" textAnchor="middle">Second</text>
        <text x="225" y="182" textAnchor="middle">Direct route</text>
      </svg>
      <div>
        <button type="button" onClick={()=>change(2,a)}>Return to a</button>
        <button type="button" onClick={()=>change(3,1-reverse)}>Reverse second</button>
        <button type="button" onClick={()=>change(1,1)}>Try b = 1</button>
      </div>
      <table><caption>Compare routes · up to 6 decimal places</caption>
        <tbody>{["First","Second","Product","Direct"].map((name,i)=>
          <tr key={name}><th scope="row">{name}</th><td>{display([first,second,product,direct][i])}</td></tr>)}</tbody>
      </table>
    </div>;
  }
  const {b,p,sub,target,w,coefficient,exponent,lhs,solved,x,tex,report}=sharedEquation(values);
  const limit=Math.max(5,Math.abs(coefficient??0)*9);
  const X=(v:number)=>225+21*v,Y=(v:number)=>126-103*v/limit;
  return <div className={s.lab}>
    <p><LessonFormula tex={tex}/></p>
    <p><LessonFormula tex={"w=\\log_{"+b+"}x"}/> · target {target}</p>
    <svg role="img" viewBox="0 0 450 270" aria-label={report}>
      <path className={s.axis} d="M32 126H420M225 16V237"/>
      <text x="426" y="132">w</text>
      {[-8,-4,0,4,8].map(n=><g key={n}>
        <path className={s.grid} d={"M"+X(n)+" 20V234"}/>
        <text x={X(n)} y="256" textAnchor="middle">{n}</text>
      </g>)}
      {coefficient!==null&&<path className={s.line}
        d={"M36 "+Y(-9*coefficient)+"L414 "+Y(9*coefficient)}/>}
      <path className={s.other} d={"M36 "+Y(target)+"H414"}/>
      {exponent!==null&&<circle className={s.partner} data-match={exponent} cx={X(exponent)} cy={Y(target)} r="6"/>}
      {lhs!==null&&<circle className={s.point} cx={X(w)} cy={Y(lhs)} r="5" data-solved={solved}/>}
    </svg>
    <p>{p===0?"Base 1 is invalid.":coefficient===0?(target===0?"Lines coincide":"Parallel lines"):"Solid left side · dashed target"}</p>
    <div>
      <button type="button" onClick={()=>change(2,1-sub)}>{sub?"Add terms":"Subtract terms"}</button>
      <button type="button" onClick={()=>change(1,-p)}>Invert second base</button>
      <button type="button" onClick={()=>change(4,0)}>Test w = 0</button>
    </div>
    <table><caption>Trial · up to 6 decimal places</caption>
      <thead><tr><th scope="col">w</th><th scope="col">x</th><th scope="col">Left side</th></tr></thead>
      <tbody><tr><td>{w}</td><td>{show(x)}</td><td>{display(lhs)}</td></tr></tbody>
    </table>
  </div>;
}
