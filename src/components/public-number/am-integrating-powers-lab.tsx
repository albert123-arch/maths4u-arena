import type {ActivityProps} from "@/lib/public-activities";
import {indexTrial,sumTrial,type AmIntegratingPowersModel} from "@/lib/public-am-integrating-powers-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import {RatePanel} from "./am-rate-panel";
import s from "./curve-plane.module.css";

function Exponents({values,change}:ActivityProps<AmIntegratingPowersModel>){
  const d=indexTrial(values);
  const X=(n:number)=>70+27*(n+4),x=X(d.k);
  return <div className={s.lab}>
    <p><LessonFormula tex={"\\int "+d.target+"\\,\\mathrm dx"}/></p>
    <RailPlot title="Old power to new power" desc={d.report} lo={-4} hi={6}
      probe={d.k} move={n=>change(0,n)} caption={"Original power n = "+decimal(d.k)}>
      <text x="220" y="63">Add 1 to the exponent</text>
      <path d="M70 115H367" className={s.axis}/>
      {Array.from({length:12},(_,i)=>i-4).map(n=><g key={n}>
        <path className={s.axis} d={"M"+X(n)+" 109v12"}/>
        <text x={X(n)} y="145">{decimal(n)}</text>
      </g>)}
      <path d={"M"+x+" 107q13.5 -45 27 -5l-8 -5m8 5l3 -10"} className={s.span}/>
      <circle className={s.partner} cx={x} cy="115" r="6"/>
      <circle className={s.point} cx={x+27} cy="115" r="6"/>
      <text x="220" y="193">{d.a===0?"The integrand is zero":d.log?"Cannot divide by zero":"Divide the coefficient by "+decimal(d.k+1)}</text>
      <rect x="75" y="214" width="290" height="56" rx="7" fill={d.log?copper:jade} fillOpacity=".14"/>
      <text data-factor x="220" y="249">{d.a===0?"Any constant":d.log?"Logarithm needed":
        decimal(d.a)+" ÷ ("+decimal(d.k+1)+") = "+(d.view===2?d.factor!.replace("-","−"):"?")}</text>
      <text x="220" y="308">Differentiate to check</text>
    </RailPlot>
    <div>
      <button type="button" onClick={()=>change(0,d.k===-1?-2:-1)}>{d.k===-1?"Try −2":"Try −1"}</button>
      <button type="button" onClick={()=>change(1,d.a?-d.a:1)}>{d.a?"Flip coefficient":"Set coefficient to 1"}</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>{d.log?"The derivative of ln |x| is 1/x on either side of zero.":"The new exponent multiplies the coefficient when you differentiate."}</p>}
    {d.view===2&&<>
      <p><LessonFormula tex={"F(x)="+d.formula}/></p>
      <p data-index-result>{d.report}</p>
    </>}
  </div>;
}

function Bars({d}:{d:ReturnType<typeof sumTrial>}){
  const parts=[...d.parts,d.c],scale=117/Math.max(...parts.map(Math.abs),1);
  return <g data-contributions>
    <path d="M197 52V289" className={s.axis}/>
    {parts.map((n,i)=>{
      const y=79+57*i;
      return <g key={i}>
        <text x="38" y={y+5}>{i===3?"C":"Term "+(i+1)}</text>
        <path d={"M75 "+y+"H319"} className={s.grid}/>
        <path d={"M197 "+y+"h"+scale*n} stroke={n<0?copper:jade} strokeWidth="15"/>
        <text x="374" y={y+6}>{d.view>0?decimal(Number(n.toFixed(3))):"?"}</text>
      </g>;
    })}
    <text x="220" y="316">{d.view===2?"Sum = "+decimal(d.finish!):"Negative left · positive right"}</text>
  </g>;
}

export default function AmIntegratingPowersLab({model,values,change}:ActivityProps<AmIntegratingPowersModel>){
  if(model==="amRaiseIndex")return <Exponents model={model} values={values} change={change}/>;
  const d=sumTrial(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={"\\int "+d.target+"\\,\\mathrm dx"}/></p>
    <RailPlot title={d.split?"Terms contributing to F":"Differentiate the result"} desc={d.report+" · "+d.guide}
      lo={-4} hi={4} probe={d.k} move={n=>change(0,n)} caption={"x = "+decimal(d.x)+" · C = "+decimal(d.c)}>
      {d.split?<Bars d={d}/>:<>
        <RatePanel {...d.frame} label="Antiderivative F" fn={d.fn} limit={d.top} top={54} bottom={148}
          slope={d.note?null:d.gradient}/>
        <RatePanel {...d.frame} label="Integrand" fn={d.slope} limit={d.bottom} top={202} bottom={296}/>
        {d.gap&&<path d="M220 54V148M220 202V296" stroke={copper} strokeDasharray="5 4" strokeWidth="3"/>}
        {d.hole&&[101-41*d.hole.height/d.top,249-41*d.hole.gradient/d.bottom].map(y=>
          <circle key={y} data-excluded cx="220" cy={y} r="6" stroke={jade} strokeWidth="3" fill="var(--page)"/>)}
      </>}
    </RailPlot>
    {d.note&&<p data-domain>{d.note}</p>}
    <p>{d.guide}</p>
    <div>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
      {d.split?<button type="button" onClick={()=>change(2,d.c===5?0:d.c+1)}>{d.c===5?"Zero constant":"Raise constant"}</button>:
        <button type="button" onClick={()=>change(0,d.k===0?2:0)}>{d.k===0?"Try positive input":"Test zero"}</button>}
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<>
      {d.simple&&<p><LessonFormula tex={"f(x)="+d.input}/></p>}
      <p><LessonFormula tex={"F(x)="+d.primitive+"+C"}/></p>
      {(d.positive||d.gap)&&<p>{d.positive?"Use a positive input interval.":"Use one interval that excludes zero."}</p>}
    </>}
    {d.view===2&&<>
      <p data-sum-result>{d.report}</p>
      <p>{d.split?"Bars use up to three decimal places. Totals use unrounded terms.":"Readings use up to five decimal places."}</p>
    </>}
  </div>;
}
