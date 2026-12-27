import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {boundsTrial,directedTrial,exactBounds,rectangleEstimate,showBound,splitLimits,type AmDefiniteIntegralsModel} from "@/lib/public-am-definite-integrals-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props=ActivityProps<AmDefiniteIntegralsModel>;
function Integral({a,b,label}:{a:number|string;b:number|string;label:string}){
  return <LessonFormula tex={"\\displaystyle\\int_{"+a+"}^{"+b+"}\\!\\left("+label+"\\right)\\,\\mathrm dx"}/>;
}

function Rectangles({values,change}:Props){
  const d=rectangleEstimate(values),X=(x:number)=>60+80*x,Y=(y:number)=>272-12*y;
  const curve=Array.from({length:121},(_,t)=>(t?"L":"M")+X(t/30).toFixed(2)+" "+Y(d.f(t/30)).toFixed(2)).join("");
  return <div className={s.lab}>
    <p><LessonFormula tex={"y="+d.label+",\\quad 0\\le x\\le 4"}/></p>
    <RailPlot title="Estimate the area" desc={d.report} lo={1} hi={16} probe={d.n}
      move={n=>change(0,n)} caption={d.n+(d.n===1?" strip":" strips")+" · width "+decimal(d.width)}>
      <text x="220" y="50">{d.mode} heights{d.view?" · sum "+d.estimate:""}</text>
      {[0,4,8,12,16].map(t=><g key={t}>
        <path d={"M60 "+Y(t)+"H380"} className={s.grid}/>
        <text x="36" y={Y(t)+6}>{t}</text>
      </g>)}
      {d.bars.map((h,j)=><g key={j} data-strip={j}>
        <rect x={X(j*d.width)} width={320/d.n} y={Y(h)} height={12*h} stroke={jade} fill={jade} fillOpacity=".17" strokeWidth="1.5"/>
        <circle cx={X((j+[0,1,.5][d.j])*d.width)} cy={Y(h)} r="3.8" fill={copper}/>
      </g>)}
      <path d={curve} stroke={copper} strokeWidth="3" fill="none"/>
      <path className={s.axis} d="M60 63V272H389"/>
      {[0,1,2,3,4].map(t=><text key={t} x={X(t)} y="299">{t}</text>)}
      <text x="404" y="277">x</text>
    </RailPlot>
    <p>Each dot sets one rectangle height. Choose a sample, then drag the strip count.</p>
    <div>
      {["Left","Right","Midpoint"].map((v,i)=><button key={v} type="button" aria-pressed={d.j===i} onClick={()=>change(2,i)}>{v}</button>)}
      <button type="button" disabled={d.n>8} onClick={()=>change(0,2*d.n)}>Double strips</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next curve</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p>Multiply the sum of the sampled heights by <LessonFormula tex={"4/"+d.n}/>. Compare the two endpoint sums.</p>}
    {d.view===2&&<><p data-strip-result>{d.report}</p><p>Exact area {d.exact} square units.</p></>}
  </div>;
}

function Heights({values,change}:Props){
  const d=boundsTrial(values),Y=(h:number)=>174-99*h/d.limit;
  return <div className={s.lab}>
    <p><Integral {...d}/></p>
    <RailPlot title="Read two heights of F" desc={d.report} lo={-3} hi={3} probe={d.b}
      move={n=>change(0,n)} caption={"End x = "+decimal(d.b)+" · C = "+decimal(d.c)}>
      <path className={s.axis} d="M48 174H386"/>
      <text x="30" y="180">0</text>
      {[d.start,d.end].map((h,j)=><g key={j} data-height={j}>
        <text x={125+j*190} y="53">{(j?"End ":"Start ")+decimal(j?d.b:d.a)}</text>
        <path d={"M"+(125+j*190)+" 174V"+Y(h)} strokeWidth="32" stroke={j?copper:jade}/>
        <circle cx={125+j*190} cy={Y(h)} r="5" className={s.point}/>
        <text x={125+j*190} y="308">{d.view?showBound(j?d.last:d.first):"?"}</text>
      </g>)}
      <path d={"M125 "+Y(d.start)+"H220V"+Y(d.end)+"H315"} fill="none" stroke="currentColor" strokeDasharray="5 4" strokeWidth="2"/>
    </RailPlot>
    <p>Drag the end input. Both bars share an adaptive scale. Shift C to test the difference.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.a)}>Equal limits</button>
      <button type="button" onClick={()=>change(2,d.c===3?-3:d.c+1)}>{d.c===3?"Set C to −3":"Raise C"}</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next expression</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.rule+"+C"}/>. Use <LessonFormula tex={"F("+d.b+")-F("+d.a+")"}/>.</p>}
    {d.view===2&&<p data-height-result>{d.report}</p>}
  </div>;
}

function Direction({a,b,y,colour}:{a:number;b:number;y:number;colour:string}){
  const sign=Math.sign(b-a);
  return <g data-direction={sign}>
    <path d={"M"+a+" "+y+"H"+b} stroke={colour} strokeWidth="4"/>
    <circle cx={a} cy={y} r="5" fill={colour}/>
    {sign!==0&&<path d={"M"+b+" "+y+"l"+(-13*sign)+" -8v16Z"} fill={colour}/>}
  </g>;
}
function Directed({values,change}:Props){
  const d=directedTrial(values),X=(t:number)=>220+40*t,Y=(x:number)=>159-91*d.f(x)/d.limit;
  const path=(l:number,r:number)=>Array.from({length:121},(_,i)=>{
    const t=l+i*(r-l)/120;
    return (i?"L":"M")+X(t).toFixed(2)+" "+Y(t).toFixed(2);
  }).join("");
  return <div className={s.lab}>
    <p><Integral {...d}/></p>
    <RailPlot title="Signed area and direction" desc={d.report} lo={-4} hi={4} probe={d.b}
      move={n=>change(0,n)} caption={"Start "+decimal(d.a)+" · end "+decimal(d.b)}>
      <text x="220" y="49">{d.view?"Integral "+showBound(d.result):"Follow the arrow"}</text>
      {d.cuts.slice(1).map((v,i)=>{
        const u=d.cuts[i],sign=Math.sign(d.f((u+v)/2)*(d.b-d.a));
        return <path key={i} data-sign={sign} d={path(u,v)+"L"+X(v)+" 159H"+X(u)+"Z"} stroke={sign<0?copper:jade}
          fill={sign<0?copper:jade} fillOpacity=".24" strokeWidth="1.6"/>;
      })}
      <path className={s.axis} d="M48 159H389M220 62V258"/>
      <path d={path(-4,4)} className={s.line}/>
      <text x="405" y="164">x</text>
      {[-4,-3,-2,-1,0,1,2,3,4].map(t=><text key={t} x={X(t)} y="281">{decimal(t)}</text>)}
      <Direction a={X(d.a)} b={X(d.b)} y={307} colour={d.b<d.a?copper:jade}/>
    </RailPlot>
    <p>Above the axis counts positively when travelling right. Travelling left reverses each contribution. A dot alone means equal limits.</p>
    <div>
      <button type="button" onClick={()=>change(1,d.b)}>Start here</button>
      <button type="button" onClick={()=>change(0,d.a)}>Equal limits</button>
      <button type="button" onClick={()=>change(2,d.i%d.count+1)}>Next function</button>
    </div>
    <Modes view={d.view} choose={n=>change(3,n)}/>
    {d.view>0&&<p><LessonFormula tex={"F(x)="+d.rule}/>. Subtract the starting value from the ending value.</p>}
    {d.view===2&&<p data-direction-result>{d.report}</p>}
  </div>;
}

function Split({values,change}:Props){
  const d=splitLimits(values),X=(t:number)=>220+51*t;
  return <div className={s.lab}>
    <p><Integral {...d}/></p>
    <RailPlot title="Two steps and their total" desc={d.report} lo={-3} hi={3} probe={d.t}
      move={n=>change(0,n)} caption={"Split at x = "+decimal(d.t)}>
      {[-3,-2,-1,0,1,2,3].map(t=><g key={t}>
        <path className={s.grid} d={"M"+X(t)+" 71v32m0 53v32m0 53v32"}/>
        <text x={X(t)} y="56">{decimal(t)}</text>
      </g>)}
      {[[d.a,d.t],[d.t,d.b],[d.a,d.b]].map(([a,b],i)=><g key={i}>
        <Direction a={X(a)} b={X(b)} y={87+85*i} colour={i===1?copper:jade}/>
        <text x="220" y={129+85*i}>{["First","Second","Total"][i]}{d.view?" = "+showBound([d.first,d.last,d.result][i]):""}</text>
      </g>)}
    </RailPlot>
    <p>Move the split beyond a limit. A return step cancels the extra part of the trip.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.b)}>Split at end</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next journey</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>The two terms involving <LessonFormula tex={"F("+d.t+")"}/> cancel.</p>}
    {d.view===2&&<p data-split-result>{d.report}</p>}
  </div>;
}

export default function AmDefiniteIntegralsLab(props:Props){
  if(props.model==="amStripBounds")return <Rectangles {...props}/>;
  if(props.model==="amBoundsDifference")return <Heights {...props}/>;
  if(props.model==="amDirectedIntegral")return <Directed {...props}/>;
  if(props.model==="amSplitLimits")return <Split {...props}/>;
  const {values,change}=props,d=exactBounds(values),X=(t:number)=>220+40*t;
  return <div className={s.lab}>
    <p><Integral a={d.axis(d.t,true)} b={d.axis(d.k,true)} label={d.label}/></p>
    <RailPlot title="Inspect the entire interval" desc={d.report} lo={-4} hi={4} probe={d.k}
      move={n=>change(0,n)} caption={"End = "+d.axis(d.k)}>
      <text x="220" y="65">Start = {d.axis(d.t)}</text>
      <Direction a={X(d.t)} b={X(d.k)} y={106} colour={d.on||d.cross?copper:jade}/>
      <path className={s.axis} d="M50 167H390"/>
      {Array.from({length:9},(_,t)=>t-4).map(t=><path key={t} d={"M"+X(t)+" 161v12"} className={s.axis}/>)}
      {[d.t,d.k].map((t,j)=><path key={j} d={"M"+X(t)+" 106V167"} className={s.guide}/>)}
      {d.poles.map(t=><g key={t} data-pole>
        <path d={"M"+X(t)+" 82V181"} stroke={copper} strokeWidth="3" strokeDasharray="5 3"/>
        <circle cx={X(t)} cy="167" r="7" fill={paper} stroke={copper} strokeWidth="3"/>
      </g>)}
      {[-4,0,4].map(t=><text key={t} x={X(t)} y="205">{d.axis(t)}</text>)}
      <text x="220" y="257">{d.poles.length?"Breaks at "+d.poles.map(p=>d.axis(p)).join(", "):"No breaks in this window"}</text>
      <text x="220" y="301">{d.view?d.on?"Endpoint excluded":d.cross?"Break inside":"Valid interval":"Check the path first"}</text>
    </RailPlot>
    <p>Open circles show excluded inputs. The bottom rail counts ticks. Read the actual inputs on the diagram.</p>
    <div>
      <button type="button" onClick={()=>change(0,d.t)}>Equal limits</button>
      <button type="button" onClick={()=>change(1,d.i%d.count+1)}>Next rule</button>
    </div>
    <Modes view={d.view} choose={n=>change(2,n)}/>
    {d.view>0&&<p>On a continuous interval use <LessonFormula tex={"F(x)="+d.rule}/>. The check rounds to five decimal places.</p>}
    {d.view===2&&<p data-exact-result>{d.report}</p>}
  </div>;
}
