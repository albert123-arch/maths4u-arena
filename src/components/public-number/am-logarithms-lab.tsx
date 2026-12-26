import type {ActivityProps} from "@/lib/public-activities";
import {bridgeData,decimal,domainData,mirrorData,naturalData,type AmLogarithmModel} from "@/lib/public-am-logarithms-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

const X=(x:number)=>120+44*x,Y=(y:number)=>238-44*y;
function reflectedPath(flip:boolean){
  return Array.from({length:201},(_,i)=>{
    const t=-2.25+i*(Math.log(5)+2.25)/200,y=Math.exp(t);
    return (i?"L":"M")+X(flip?y:t).toFixed(3)+" "+Y(flip?t:y).toFixed(3);
  }).join("");
}
const exponential=reflectedPath(false),logarithm=reflectedPath(true);

export default function AmLogarithmsLab({model,values,change}:ActivityProps<AmLogarithmModel>){
  const toggle=(i:number)=>change(i,1-values[i]);
  if(model==="amPowerBridge"){
    const {base,denominator,rows,formula,report}=bridgeData(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={formula}/></p>
      <svg viewBox="0 0 450 174" role="img" aria-label={report}>
        <text x="225" y="20" textAnchor="middle">Base {base} · exponent step {denominator===2?"½":"1"}</text>
        <rect x="167" y="33" width="116" height="132" rx="12" className={s.line}/>
        {rows.map(({exponent,value},i)=><g key={i} transform={"translate("+(66+i*159)+" 0)"} data-power-step={i}>
          <text y="60" textAnchor="middle">{exponent.replace("-","−")}</text>
          <path d="M0 72V112l-6 -7m6 7l6 -7" className={s.axis}/>
          <text y="144" textAnchor="middle">{value}</text>
        </g>)}
        <path className={s.span} d="M101 54h46l-7 -6m7 6l-7 6M303 54h46l-7 -6m7 6l-7 6"/>
      </svg>
      <div>
        <button type="button" disabled={values[3]===-5} onClick={()=>change(3,values[3]-1)}>Step left</button>
        <button type="button" disabled={values[3]===5} onClick={()=>change(3,values[3]+1)}>Step right</button>
        <button type="button" onClick={()=>toggle(4)}>{values[4]?"Read as a power":"Read as a logarithm"}</button>
        <button type="button" onClick={()=>toggle(1)}>{values[1]?"Whole steps":"Half steps"}</button>
        <button type="button" onClick={()=>toggle(2)}>Flip base</button>
      </div>
    </div>;
  }
  if(model==="amLogDomain"){
    const {b,y,baseOK,inputOK,report}=domainData(values);
    const at=(v:number)=>116+47*v;
    const line=(v:number,base:boolean,ok:boolean)=><g transform={"translate(0 "+(base?0:102)+")"} data-valid={ok}>
      <text x="225" y="20" textAnchor="middle">{base?"Base b":"Argument y"} = {v} · {ok?"allowed":"invalid"}</text>
      <path className={s.axis} opacity=".55" d="M18 62H430l-7 -6m7 6l-7 6"/>
      <path className={s.line} d="M116 62H430l-7 -6m7 6l-7 6"/>
      {[0,...(base?[1]:[])].map(x=><circle key={x} cx={at(x)} cy="62" r="6" stroke="var(--jade)" strokeWidth="3" fill="var(--page)"/>)}
      {[-2,0,1,3,6].map(x=><text key={x} x={at(x)} y="91" textAnchor="middle">{x}</text>)}
      <path d={"M"+at(v)+" 53l-7 -14h14Z"} fill="var(--copper)"/>
    </g>;
    return <div className={s.lab}>
      <p>Test <LessonFormula tex={"\\log_b y"}/> · open points are excluded</p>
      <svg viewBox="0 0 450 201" role="img" aria-label={report}>{line(b,true,baseOK)}{line(y,false,inputOK)}</svg>
      <div>{[0.5,1,2].map(n=><button key={n} type="button" aria-pressed={n===b} onClick={()=>change(0,n)}>Base {n}</button>)}</div>
      <div>{[0,0.25,4].map(n=><button key={n} type="button" aria-pressed={n===y} onClick={()=>change(1,n)}>Argument {n}</button>)}</div>
    </div>;
  }
  if(model==="amNaturalPair"){
    const {t,lnFirst,middle,end,formula,report}=naturalData(values);
    return <div className={s.lab}>
      <p><LessonFormula tex={formula}/> · exp means <LessonFormula tex="e^x"/></p>
      <svg viewBox="0 0 450 144" role="img" aria-label={report}>
        {["Input","Middle","Output"].map((label,i)=><g key={label} transform={"translate("+(55+170*i)+" 0)"}>
          <text y="24" textAnchor="middle">{label}</text>
          <rect className={i===1?s.line:s.axis} x={i===1?-67:-48} y="41" width={i===1?134:96} height="66" rx="10"/>
          <text y="80" textAnchor="middle" data-step={i}>{i===0?decimal(t):i===1?middle===null?"Undefined":decimal(middle):end===null?"—":decimal(end)}</text>
        </g>)}
        <path className={s.span} d="M108 75H153l-7 -6m7 6l-7 6"/>
        {end!==null&&<path className={s.span} d="M297 75H342l-7 -6m7 6l-7 6"/>}
        <text x="130" y="60" textAnchor="middle">{lnFirst?"ln":"exp"}</text>
        {end!==null&&<text x="320" y="60" textAnchor="middle">{lnFirst?"exp":"ln"}</text>}
        <text x="225" y="137" textAnchor="middle">{middle===null?"Stop at the first operation":"Only the display is rounded"}</text>
      </svg>
      <div>
        <button type="button" onClick={()=>toggle(1)}>Reverse order</button>
        {[-1,0,1].map(n=><button type="button" key={n} onClick={()=>change(0,n)}>Try {n}</button>)}
      </div>
    </div>;
  }
  const {t,y,reveal}=mirrorData(values);
  return <div className={s.lab}>
    <p><LessonFormula tex="y=e^x"/> {reveal===1&&<>and <LessonFormula tex={"y=\\ln x"}/></>}</p>
    <svg viewBox="0 0 376 359" role="img" aria-label={"Exponential point ("+decimal(t)+", "+decimal(y)+"). "+(reveal?"Reflected in y = x.":"Reflection hidden.")}>
      <path className={s.axis} d="M14 238H355l-7 -6m7 6l-7 6M120 344V6l-6 7m6 -7l6 7"/>
      <text x="360" y="244">x</text><text x="99" y="18">y</text>
      <path className={s.guide} d="M21 337L340 18" opacity=".7"/>
      <text x="277" y="32">y = x</text>
      {[-2,1,2,4].map(n=><g key={n}>
        <path className={s.grid} d={"M"+X(n)+" 18V337M21 "+Y(n)+"H340"}/>
        <text x={X(n)} y="260" textAnchor="middle">{n}</text>
        <text x="106" y={Y(n)+5} textAnchor="end">{n}</text>
      </g>)}
      <path className={s.line} d={exponential}/>
      {reveal===1&&<>
        <path className={s.span} d={logarithm}/>
        <path className={s.guide} d={"M"+X(t)+" "+Y(y)+"L"+X(y)+" "+Y(t)}/>
        <circle className={s.point} data-pair="log" cx={X(y)} cy={Y(t)} r="6"/>
      </>}
      <circle className={s.partner} data-pair="exp" cx={X(t)} cy={Y(y)} r="6"/>
    </svg>
    <button type="button" onClick={()=>toggle(1)}>{reveal?"Hide reflection":"Show reflection"}</button>
    <button type="button" onClick={()=>change(0,0)}>Set t = 0</button>
    <table><caption>Coordinates · up to 5 decimal places</caption>
      <thead><tr><th scope="col">Curve</th><th scope="col">x</th><th scope="col">y</th></tr></thead>
      <tbody><tr><th scope="row">exp</th><td>{t}</td><td>{decimal(y)}</td></tr>
        {reveal===1&&<tr><th scope="row">ln</th><td>{decimal(y)}</td><td>{t}</td></tr>}</tbody>
    </table>
  </div>;
}
