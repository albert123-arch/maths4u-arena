import type {ActivityProps} from "@/lib/public-activities";
import {productTrial,p1BinomialProductsLabs,type P1BinomialProductsModel} from "@/lib/public-p1-binomial-products-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade,paper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof productTrial>;
function Rows({t}:{t:Trial}){
  const X=(e:number)=>45+350*e/t.n;
  return <>
    <text x="220" y="84">Right powers and coefficients</text>
    {t.right.map(({e,w})=>{
      const match=t.routes.find(z=>z.j===e);
      return <g key={e} transform={"translate("+X(e/t.s)+" 0)"}>
        <rect data-match={!!match} x="-24" y="94" width="48" height="63" rx="4"
          stroke={match?match.kept?jade:copper:"currentColor"} strokeWidth={match?3:1} fill={match?jade:paper} fillOpacity={match?".12":"1"}/>
        <text y="115">{e}</text>
        <text y="145">{w}</text>
        {t.depth&&e>t.control&&<path className={s.span} d="M-24 157L24 94"/>}
      </g>;
    })}
    {t.left.map(({e,w},i)=>{
      const z=t.routes.find(z=>z.i===e),x=i?320:120;
      return <g key={e}>
        {z&&<path className={z.kept?s.line:s.other} d={"M"+X(z.j/t.s)+" 157L"+x+" 201"}/>}
        <rect x={x-93} y="201" width="186" height="73" rx="7" fill="none" stroke={z?.kept?jade:copper}/>
        <text x={x} y="227">Left {e} · Need {t.target-e}</text>
        <text x={x} y="256">{z?w+" × "+(z.y<0?"("+z.y+")":z.y)+" = "+z.value:"No such power"}</text>
      </g>;
    })}
    <text x="220" y="313">{t.depth?"Included "+t.partial+" · full "+t.total:t.status+" · "+t.total}</text>
  </>;
}
function Grid({t}:{t:Trial}){
  const w=350/t.right.length,h=146/t.left.length;
  return <>
    <text x="220" y="82">Right power across · left power down</text>
    {t.right.map(({e},j)=><text key={e} x={64+(j+.5)*w} y="111">{e}</text>)}
    {t.left.map(({e:i,w:x},a)=><g key={i}>
      <text x="36" y={125+(a+.5)*h}>{i}</text>
      {t.right.map(({e:j,w:y},b)=>{
        const active=i+j===t.target,kept=!t.pairs||i<=t.control;
        return <g key={j} transform={"translate("+(64+b*w)+" "+(119+a*h)+")"}>
          <rect data-hit={active} x="1" y="1" width={w-2} height={h-2} rx="3" fill={active?jade:paper}
            fillOpacity={active?".14":"1"} stroke={active?kept?jade:copper:"currentColor"} strokeOpacity={active?1:.3} strokeWidth={active?2:1}/>
          <text x={w/2} y={h/2+6} opacity={active?1:.68}>{x*y}</text>
          {active&&!kept&&<path data-skipped className={s.span} d={"M2 "+(h-2)+"L"+(w-2)+" 2"}/>}
        </g>;
      })}
    </g>)}
    <text x="220" y="293">{t.routes.length+" matches · "+t.status}</text>
    <text x="220" y="319">{t.pairs?"Included "+t.partial+" · full "+t.total:"Coefficient "+t.total}</text>
  </>;
}
function Parity({t}:{t:Trial}){
  return <>
    <text x="220" y="85">Power, then the two coefficients</text>
    {t.left.map(({e,w})=>{
      const other=t.right[e].w,v=t.control?w-other:w+other;
      return <g key={e} transform={"translate("+(45+350*e/t.n)+" 0)"}>
        {e===t.target&&<rect data-selected={e} x="-23" y="98" width="46" height="185" rx="6" stroke={jade} fill={jade} fillOpacity=".12"/>}
        <text y="120">{e}</text><text y="158">{w}</text><text y="196">{other}</text>
        <path className={s.axis} d="M-21 213H21"/>
        <circle cy="229" r="7" fill={v?jade:paper} stroke={v?jade:copper} strokeWidth="2"/>
        <text y="269">{v}</text>
      </g>;
    })}
    <text x="220" y="314">{t.control?"First minus second":"First plus second"} · {t.total}</text>
  </>;
}
export default function P1BinomialProductsLab({model,values,change}:ActivityProps<P1BinomialProductsModel>){
  const t=productTrial(model,values),{target,k,control,view}=t;
  const [[,lo,hi],[,,last],[,,max]]=p1BinomialProductsLabs[model].fields;
  const action=t.pairs||t.depth?control===max?"Lowest limit":"Raise limit":t.mirror?control?"Add rows":"Subtract rows":"Flip sign";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.label,t.caption,t.report].join(". ")} caption={t.caption}
      lo={lo} hi={hi} probe={target} move={v=>change(0,v)}>
      <text x="220" y="52">{t.label}</text>
      {t.mirror?<Parity t={t}/>:t.pairs||t.sparse?<Grid t={t}/>:<Rows t={t}/>}
    </RailPlot>
    <p>{t.mirror?"The last row shows the result. A hollow circle marks cancellation.":t.pairs||t.sparse?
      "Each cell shows a product of coefficients. Add the marked cells for the target power.":
      t.depth?"For non-zero x, follow the lines to the required powers. Crossed entries lie beyond the cut.":
      "Each box shows the power on the left and the power needed on the right."}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?1:k+1)}>Next case</button>
      <button type="button" onClick={()=>change(2,control===max?0:control+1)}>{action}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<p>{t.hint}</p>}
    {view===2&&<>
      <p><LessonFormula tex={t.formula}/></p>
      <p data-products-report>{t.report}</p>
    </>}
  </div>;
}
