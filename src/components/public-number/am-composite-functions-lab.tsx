import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {chainInput,compositeTrial,type AmCompositeFunctionsModel} from "@/lib/public-am-composite-functions-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof compositeTrial>;
type Pair=Extract<Trial,{kind:"compare"}>;
const copper="var(--copper)",jade="var(--jade)",paper="var(--page)",X=(t:number)=>220+41*t;
function Route({values,labels,y,active}:{values:string[];labels:string[];y:number;active:boolean}){
  return <g transform={"translate(0 "+y+")"} data-chain={labels.join("")}>
    {values.map((v,i)=><g key={i} transform={"translate("+(76+i*144)+" 0)"}>
      <rect x="-59" y="-23" width="118" height="46" rx="9" fill={paper}
        stroke={active?i===2?copper:jade:"currentColor"} strokeWidth={active?3:1}/>
      <text y="6" data-step>{v}</text>
      {i<2&&<>
        <text x="72" y="-17">{labels[i]}</text>
        <path className={s.axis} d="M60 0H83m-8 -6l8 6 -8 6"/>
      </>}
    </g>)}
  </g>;
}
function Scale({d}:{d:Trial}){
  const gate=d.kind==="gate",domain=gate?d.domain:"Starting input";
  const holes=gate?d.holes:[];
  const cuts=[-4,...(gate&&d.root&&Math.abs(d.bound)<4?[d.bound]:[]),4];
  return <g>
    <text x="220" y="222">{domain}</text>
    <path d="M56 255H384" className={s.grid}/>
    {cuts.slice(1).map((x,i)=>!gate||d.valid((cuts[i]+x)/2)||holes.length?
      <path key={i} d={"M"+X(cuts[i])+" 255H"+X(x)} stroke={jade} strokeWidth="4"/>:null)}
    {[-4,-3,-2,-1,0,1,2,3,4].map(t=><g key={t}>
      <path d={"M"+X(t)+" 249v12"} className={s.axis}/>
      <text x={X(t)} y="290">{t}</text>
    </g>)}
    {gate&&d.root&&Math.abs(d.bound)<=4&&<circle data-bound={d.bound} cx={X(d.bound)} cy="255" r="7" fill={jade}/>}
    {holes.map(x=><circle key={x} data-hole={x} r="7" cx={X(x)} cy="255" fill={paper} stroke={copper} strokeWidth="3"/>)}
    <path data-input={d.x} d={"M"+X(d.x)+" 244l-6 -10h12Z"} fill="currentColor"/>
  </g>;
}
function Plot({d}:{d:Pair}){
  const f=(x:number)=>d.q(d.p(x)),g=(x:number)=>d.p(d.q(x));
  const high=Math.max(...[f,g].flatMap(rule=>Array.from({length:33},(_,i)=>Math.abs(rule(-4+i/4)))));
  const stride=Math.max(1,Math.ceil(high/3)),Y=(y:number)=>168-34*y/stride;
  const path=(rule:(t:number)=>number)=>{
    const mid=2*rule(0)-(rule(-4)+rule(4))/2;
    return "M56 "+Y(rule(-4))+"Q220 "+Y(mid)+" 384 "+Y(rule(4));
  };
  return <g>
    {[-3,-2,-1,0,1,2,3].map(t=><g key={t}>
      <path d={"M56 "+Y(stride*t)+"H384"} className={t?s.grid:s.axis}/>
      <text x="25" y={Y(stride*t)+6}>{stride*t}</text>
    </g>)}
    {[-4,-3,-2,-1,0,1,2,3,4].map(t=><g key={t}>
      <path d={"M"+X(t)+" 66V270"} className={t?s.grid:s.axis}/>
      <text x={X(t)} y="296">{t}</text>
    </g>)}
    <text x="220" y="53">y</text><text x="407" y="174">x</text>
    <path d={path(d.back?g:f)} className={s.line} data-solid={d.back?"fg":"gf"}/>
    <path d={path(d.back?f:g)} className={s.other}/>
    <path className={s.guide} d={"M"+X(d.x)+" 66V270"}/>
    <circle cx={X(d.x)} cy={Y(d.back?d.fgValue:d.gfValue)} r="7" className={s.partner}/>
    <circle cx={X(d.x)} cy={Y(d.back?d.gfValue:d.fgValue)} r="5" className={s.point}/>
  </g>;
}
export default function AmCompositeFunctionsLab({model,values,change}:ActivityProps<AmCompositeFunctionsModel>){
  const d=compositeTrial(model,values),last=values.length-1,check=d.view===2;
  const pair=d.kind==="compare";
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    change(last-2,chainInput(x));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={check?d.report:d.header+". "+d.first+" first. "+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="24">{d.header}</text>
      {pair&&!d.chain?<Plot d={d}/>:<>
        {pair?<>
          <Route values={[d.x,d.p(d.x),d.gfValue].map(String)} labels={["f","g"]} y={83} active={!d.back}/>
          <Route values={[d.x,d.q(d.x),d.fgValue].map(String)} labels={["g","f"]} y={157} active={d.back}/>
        </>:<>
          <Route values={[String(d.x),d.middle,d.answer]} labels={[d.first,d.last]} y={98} active/>
          <text x="220" y="168">{d.stage}</text>
        </>}
        <Scale d={d}/>
      </>}
      <text x="220" y="331">{d.last+d.first+" · "+d.first+" first, then "+d.last}</text>
      <text x="220" y="361">{d.note}</text>
      <text x="220" y="391">{check?pair?d.detail:d.domain:pair?"Does the order matter?":"Are both steps allowed?"}</text>
    </svg>
    <div>
      <button type="button" onClick={()=>change(last-1,1-values[last-1])}>Swap order</button>
      {pair&&d.chain&&<button type="button" onClick={()=>change(0,(values[0]+1)%5)}>Next pair</button>}
      {(model==="amRootDomain"||model==="amExpandChain"||model==="amCommuting")&&
        <button type="button" onClick={()=>change(0,3-values[0])}>Reverse first slope</button>}
      {model==="amChainHole"&&<button type="button" onClick={()=>change(1,(values[1]+2)%3-1)}>Change gap in g</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<>
      {pair&&<table data-orders><caption>Compare both orders at x = {d.x}</caption>
        <thead><tr>{["Rule","Insert","Collect","Value"].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{d.rows.map(([order,...rest])=><tr key={order}><th scope="row">{order}</th>
          {rest.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody>
      </table>}
      <p>{d.explain}</p>
    </>}
    {check&&<p data-composite>{d.report}</p>}
  </div>;
}
