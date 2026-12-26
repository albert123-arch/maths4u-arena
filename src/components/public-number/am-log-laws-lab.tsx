import type {ActivityProps} from "@/lib/public-activities";
import {collectLogs,equationCheck,indexWalk,lawCases,rounded,type AmLogLawModel} from "@/lib/public-am-log-laws-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export default function AmLogLawsLab({model,values,change}:ActivityProps<AmLogLawModel>){
  const flip=(i:number)=>change(i,1-values[i]);
  if(model==="amIndexWalk"){
    const {p,q,mode,result,tex,report}=indexWalk(values);
    const span=Math.max(4,Math.ceil(Math.abs(result))+1);
    const X=(x:number)=>225+185*x/span;
    const arrow=(l:number,r:number,y:number,style:string)=>{
      const dx=r>l?-6:6;
      return l===r?<circle cx={X(r)} cy={y} r="5" className={s.dot}/>:<path className={style}
        d={"M"+X(l)+" "+y+"H"+X(r)+"l"+dx+" -6m"+(-dx)+" 6l"+dx+" 6"}/>;
    };
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg viewBox="0 0 450 204" role="img" aria-label={report}>
        <text x="225" y="21" textAnchor="middle">First exponent {rounded(p)}</text>
        {arrow(0,p,47,s.line)}
        <path className={s.axis} d="M34 101H416"/>
        {Array.from({length:2*span+1},(_,i)=>i-span).map(n=><g key={n}>
          <path className={s.axis} d={"M"+X(n)+" 95v12"}/>
          {(span<=6||n%2===0)&&<text x={X(n)} y="130" textAnchor="middle">{n}</text>}
        </g>)}
        <path className={s.guide} d={"M"+X(p)+" 51V99"}/>
        <path className={s.guide} d={"M"+X(result)+" 101V110M"+X(result)+" 137V154"}/>
        {arrow(mode===2?0:p,result,155,s.span)}
        <circle cx={X(result)} cy="101" className={s.point} r="6" data-result={result}/>
        <text x="225" y="190" textAnchor="middle">{["Add","Subtract","Scale by"][mode]} {rounded(q)} · exponent {rounded(result)}</text>
      </svg>
      <div>{["Product","Quotient","Power"].map((title,i)=><button type="button" key={title} aria-pressed={mode===i}
        onClick={()=>change(3,i)}>{title}</button>)}
        <button type="button" onClick={()=>change(2,-q)}>Reverse q</button>
      </div>
    </div>;
  }
  if(model==="amLogCases"){
    const {tex,correct,wrong,actual,combined,guess,report}=lawCases(values);
    const scale=130/Math.max(1,Math.abs(actual),Math.abs(combined),Math.abs(guess??0));
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg viewBox="0 0 450 163" role="img" aria-label={report}>
        <path className={s.grid} d="M294 12V135"/>
        {[actual,combined,guess].map((v,i)=><g key={i} transform={"translate(0 "+(29+44*i)+")"}>
          <text x="9" y="5">{["Separate","Combined","Shortcut"][i]}</text>
          <path className={s.grid} d="M161 0H427"/>
          {v===null?<text x="294" y="5" textAnchor="middle">Undefined</text>:<>
            <path className={i===2?s.span:s.line} d={"M294 0H"+(294+v*scale)}/>
            <circle r="6" className={i===2?s.point:s.partner} cx={294+v*scale} cy="0" data-output={i}/>
          </>}
        </g>)}
        <text x="294" y="154" textAnchor="middle">0</text>
      </svg>
      <button type="button" onClick={()=>flip(4)}>{values[4]?"Add logs":"Subtract logs"}</button>
      <button type="button" onClick={()=>flip(1)}>{values[1]?"Use numerical base":"Use natural logs"}</button>
      <table><caption>Compare · up to 5 decimal places</caption>
        <thead><tr><th scope="col">Expression</th><th scope="col">Value</th></tr></thead>
        <tbody>{[tex,correct,wrong].map((expr,i)=>{
          const y=[actual,combined,guess][i];
          return <tr key={i}><td><LessonFormula tex={expr}/></td><td>{y===null?"Undefined":rounded(y)}</td></tr>;
        })}</tbody>
      </table>
    </div>;
  }
  if(model==="amCollectLogs"){
    const {terms,tex,single,report}=collectLogs(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={tex}/></p>
      <svg viewBox="0 0 450 190" role="img" aria-label={report}>
        <text x="225" y="20" textAnchor="middle">Argument of the single logarithm</text>
        <path className={s.axis} d="M36 104H414"/>
        {[1,-1].map(side=>{
          const factors=terms.filter(t=>t.n*side>0);
          const y=side>0?66:147;
          return <g key={side} data-side={side}>
            {!factors.length&&<text x="225" y={y+5} textAnchor="middle">1</text>}
            {factors.map(({x,n},i)=><g key={x} transform={"translate("+(225+(i-(factors.length-1)/2)*124)+" "+y+")"}>
              {i>0&&<text x="-62" y="6" textAnchor="middle">×</text>}
              <rect x="-46" y="-28" width="92" height="56" rx="10" className={side>0?s.line:s.span}/>
              <text textAnchor="middle" y="9" data-factor={x}>{x}{Math.abs(n)!==1&&<tspan dy="-12">{Math.abs(n)}</tspan>}</text>
            </g>)}
          </g>;
        })}
      </svg>
      <p><LessonFormula tex={single}/></p>
      <div>{["Constant","x term","y term"].map((title,i)=><button key={title} type="button" disabled={values[i+2]===0}
        onClick={()=>change(i+2,-values[i+2])}>Reverse {title.toLowerCase()}</button>)}</div>
      <p>Assume x and y are positive.</p>
    </div>;
  }
  const {u,v,combined,targetText,valid,matches,answer,tex,report,h,x,sub}=equationCheck(values);
  const X=(v:number)=>195+17*v;
  return <div className={s.lab}>
    <p><LessonFormula tex={tex}/></p>
    <svg viewBox="0 0 450 166" role="img" aria-label={report}>
      <text x="225" y="23" textAnchor="middle">Both arguments positive for x &gt; {h}</text>
      <path className={s.axis} d="M16 81H423"/>
      {[-9,-6,-3,0,3,6,9,12].map(v=><g key={v}>
        <path className={s.grid} d={"M"+X(v)+" 72v18"}/>
        <text x={X(v)} y="110" textAnchor="middle">{v}</text>
      </g>)}
      <path className={s.line} d={"M"+X(h)+" 81H423l-7 -6m7 6l-7 6"}/>
      <circle cx={X(h)} cy="81" r="6" stroke="var(--jade)" strokeWidth="3" fill="var(--page)"/>
      <path className={s.span} d={"M"+X(x)+" 42V68l-6 -7m6 7l6 -7"} data-allowed={valid}/>
      <text x="225" y="149" textAnchor="middle">x = {x} · {valid?"in domain":"excluded"}</text>
    </svg>
    <button type="button" onClick={()=>change(5,h)}>Try boundary</button>
    <button type="button" onClick={()=>change(5,h+1)}>One step inside</button>
    <table><caption>{sub?"Quotient":"Product"} test · up to 5 decimal places</caption>
      <thead><tr><th scope="col">First</th><th scope="col">Second</th><th scope="col">Combined</th><th scope="col">Target</th></tr></thead>
      <tbody><tr><td>{u}</td><td>{v}</td><td>{combined===null?"Undefined":rounded(combined)}</td><td>{targetText}</td></tr></tbody>
    </table>
    <p data-solution={answer}>{matches?"Target met":"Target missed"} · {answer?"solution":valid?"try another input":"outside the original domain"}</p>
  </div>;
}
