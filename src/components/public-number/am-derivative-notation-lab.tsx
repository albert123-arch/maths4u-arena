import type {ActivityProps} from "@/lib/public-activities";
import {amDerivativeNotationLabs,notationTrial,type AmDerivativeNotationModel} from "@/lib/public-am-derivative-notation-tools";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import {CalculusPlot} from "./am-calculus-plot";
import s from "./curve-plane.module.css";

const extent=(f:(x:number)=>number,r:number)=>Math.max(2,Math.ceil(1.13*Math.max(
  ...Array.from({length:2*r+1},(_,n)=>Math.abs(f(n-r)))
)));
export default function AmDerivativeNotationLab({model,values:v,change}:ActivityProps<AmDerivativeNotationModel>){
  const d=notationTrial(model,v),{x,view}=d,check=view===2;
  const [,lo,hi]=amDerivativeNotationLabs[model].fields[d.control];
  const f=d.kind==="changes"||d.kind==="dial"?d.fn.value:d.f;
  const a={x,y:f(x)},gap=d.kind==="changes"||d.kind==="limit"?d.h:0;
  const point=(h:number)=>({x:x+h,y:f(x+h)});
  const caption="x = "+decimal(x)+(gap?(d.kind==="limit"?" · gap ":" · δx ")+decimal(gap):"");
  const radius=gap?6:4,lim=extent(f,gap?Math.abs(x)+2:4);
  const line=(m:number)=>(t:number)=>a.y+m*(t-x);
  const name=d.kind==="dial"?d.name:d.kind==="changes"&&d.onGradient?"f′(x)":"y";
  const coordX=(t:number)=>222+154*t/radius,coordY=(t:number)=>175-123*t/lim;
  const formula=d.kind==="changes"?d.onGradient?"\\frac{\\delta(f'(x))}{\\delta x}":"\\frac{\\delta y}{\\delta x}":
    d.kind==="limit"?"\\delta x\\to0":
      d.kind==="square"?"\\frac{\\mathrm d^2 y}{\\mathrm d x^2}\\quad\\text{and}\\quad\\left(\\frac{\\mathrm d y}{\\mathrm d x}\\right)^2":
        ["y=f(x)","\\frac{\\mathrm d y}{\\mathrm d x}=f'(x)","\\frac{\\mathrm d^2 y}{\\mathrm d x^2}=f''(x)"][v[2]];
  return <div className={s.lab}>
    <RailPlot title={d.title} desc={d.title+" · "+(check?d.report:d.info)} caption={caption}
      lo={lo} hi={hi} probe={v[d.control]} move={n=>change(d.control,n)}>
      {d.kind==="square"?<>
        <CalculusPlot name="Second derivative" top={55} bottom={148} radius={4} limit={extent(d.j,4)}
          lines={[{style:"curve",value:d.j}]} points={[{x,y:d.j(x),guide:true}]}/>
        <CalculusPlot name="Squared first derivative" top={200} bottom={298} radius={4} limit={extent(d.square,4)}
          lines={[{style:"curve",value:d.square}]} points={[{x,y:d.square(x),guide:true}]}/>
      </>:<>
        <CalculusPlot name={name} top={52} bottom={298} radius={radius} limit={lim}
          lines={[{style:"curve",value:f},
            ...d.kind==="changes"?[{style:"chord",value:line(d.ratio)} as const]:[],
            ...d.kind==="limit"?[{style:"chord",value:line(d.rows[0].right)} as const,{style:"second",value:line(d.rows[0].left)} as const]:[],
            ...check&&gap?[{style:"tangent",value:line(d.kind==="changes"?d.instant:d.g(x))} as const]:[]]}
          points={d.kind==="dial"?[{...a,guide:true}]:d.kind==="limit"?[a,point(gap),point(-gap)]:[a,point(gap)]}/>
        {d.kind==="changes"&&<path data-increments d={"M"+coordX(x)+" "+coordY(a.y)+"H"+coordX(x+gap)+"V"+coordY(point(gap).y)} className={s.guide}/>}
      </>}
    </RailPlot>
    <p><LessonFormula tex={formula}/></p>
    <p>{d.info}</p>
    <div>
      {d.kind==="changes"&&<button type="button" onClick={()=>change(2,13-v[2])}>Flip step</button>}
      {d.kind==="limit"&&<button type="button" onClick={()=>change(2,(v[2]+1)%6)}>{v[2]===5?"Widen gap":"Shrink gap"}</button>}
      {d.kind==="dial"&&<>
        <button type="button" onClick={()=>change(2,(v[2]+1)%3)}>{v[2]===2?"Original curve":"Differentiate"}</button>
        <button type="button" onClick={()=>change(3,1-v[3])}>{v[3]?"Use primes":"Use d notation"}</button>
      </>}
      <button type="button" onClick={()=>change(1,v[1]%9+1)}>Next curve</button>
    </div>
    <Modes view={view} choose={n=>change(v.length-1,n)}/>
    {view>0&&<>
      <p>{d.why}</p>
      {d.kind==="limit"&&<table><caption>Chord gradients</caption>
        <thead><tr><th scope="col">Gap</th><th scope="col">Left</th><th scope="col">Right</th></tr></thead>
        <tbody>{d.rows.map(r=><tr key={r.gap}><th scope="row">{decimal(r.gap)}</th>
          <td>{decimal(r.left)}</td><td>{decimal(r.right)}</td></tr>)}</tbody>
      </table>}
    </>}
    {check&&<p data-notation>{d.report}</p>}
  </div>;
}
