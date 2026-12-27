import type {ActivityProps} from "@/lib/public-activities";
import {binomialTrial,binomialText as f,p1BinomialLabs,type P1BinomialModel} from "@/lib/public-p1-binomial-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof binomialTrial>;
function Choices({t}:{t:Trial}){
  const X=(n:number,k:number)=>220+43*(k-n/2);
  return <>
    {Array.from({length:t.n+1},(_,n)=>Array.from({length:n+1},(_,i)=>{
      const active=n===t.n&&i===t.r;
      return <g key={n+"-"+i} transform={"translate("+X(n,i)+" "+(48+25*n)+")"}>
        {active&&<rect data-cell x="-19" y="-15" width="38" height="23" rx="4" fill={jade} fillOpacity=".2" stroke={jade}/>}
        <text>{t.triangle[n][i]}</text>
      </g>;
    }))}
    <text x="220" y="281">{t.possible?t.ways+" ways to choose "+t.r+" of "+t.n:"r must be at most "+t.n}</text>
    {[...t.pattern].map((c,i)=><g key={i} transform={"translate("+X(t.n-1,i)+" 308)"}>
      <rect x="-15" y="-14" width="30" height="28" fill="none" stroke={c==="a"?jade:copper} strokeWidth="2" rx="4"/>
      <text data-letter={c} y="6">{c}</text>
    </g>)}
  </>;
}
function Coefficients({t}:{t:Trial}){
  const {selected,shown,audit}=t;
  const X=(i:number)=>42+356*i/t.n;
  const scale=73/Math.max(1,...shown.map(Math.abs));
  return <>
    <text x="220" y="53">{t.label}</text>
    <text x="220" y="81">{audit?"Coefficients in ascending powers":t.degree&&t.control?"Powers of the variables":"Binomial choices above each column"}</text>
    <path className={s.axis} d="M19 191H421"/>
    {shown.map((v,i)=>{
      const active=!audit&&i===t.r,y=191-v*scale;
      const powers=t.words?t.terms[i].x+", "+t.terms[i].y:t.terms[i].x;
      return <g key={i}>
        {active&&<rect x={X(i)-27} y="94" width="54" height="198" rx="5" fill={jade} fillOpacity=".1" stroke="currentColor"/>}
        <text x={X(i)} y="111">{audit?i*t.stride:t.degree&&t.control?powers:t.counts[i]}</text>
        <rect data-coefficient={v} x={X(i)-15} y={Math.min(191,y)} width="30" height={Math.abs(v*scale)} fill={v<0?copper:jade}/>
        <text x={X(i)} y="284">{f(v)}</text>
      </g>;
    })}
    <text x="220" y="317">{audit?"Direct "+f(t.direct)+" · row "+f(t.poly):
      selected?"Term "+(t.r+1)+" · "+selected.text:"Index outside this expansion"}</text>
  </>;
}
function Collect({t}:{t:Trial}){
  const X=(i:number)=>45+350*i/t.n;
  return <>
    <text x="220" y="52">{t.label}</text>
    <text x="220" y="83">Outer index r</text>
    {t.contributions.map(({i,kept,amount})=><g key={i}>
      <text x={X(i)} y="115">{i}</text>
      {amount!==0&&<path data-included={kept} className={kept?s.line:s.other} d={"M"+X(i)+" 135L220 209"}/>}
      <rect x={X(i)-25} y="126" width="50" height="34" fill="var(--page)" stroke={kept?jade:copper} strokeWidth="2" rx="4"/>
      <text x={X(i)} y="149">{amount}</text>
      {!kept&&<path className={s.span} d={"M"+(X(i)-23)+" 156l46 -26"}/>}
    </g>)}
    <text x="220" y="238">Included sum · {t.used}</text>
    <text x="220" y="275">Full coefficient · {t.total}</text>
    <text x="220" y="310">Missing contribution · {t.total-t.used}</text>
  </>;
}
export default function P1BinomialLab({model,values,change}:ActivityProps<P1BinomialModel>){
  const t=binomialTrial(model,values),{step,k,control,view}=t;
  const [[,lo,hi],[,,last]]=p1BinomialLabs[model].fields;
  const action=t.choose?control?"First selection":"Last selection":t.sign?"Reverse sign":t.degree?control?"Show choices":"Show powers":
    t.sub?control?"Use all terms":"Cut after r = 2":control?"Correct row":"Proposed row";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.choose?<Choices t={t}/>:t.sub?<Collect t={t}/>:<Coefficients t={t}/>}
    </RailPlot>
    <p>{t.choose?"Row zero is at the top. Each tile below the triangle represents one bracket.":t.sub?"Each box gives one contribution to the chosen power.":
      t.words&&control?"Read the powers of x and y in that order.":"Read the signed coefficients below the bars."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>{t.choose?"Next power":"Next case"}</button>
      <button type="button" onClick={()=>change(2,control?0:1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-binomial-report>{t.report}</p>
    </>}
  </div>;
}
