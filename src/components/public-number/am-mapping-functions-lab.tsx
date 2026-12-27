import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {arrowTrial,bubbleY,pickBubble,lineTrial,scanPoint,orderTrial,type AmMappingFunctionsModel} from "@/lib/public-am-mapping-functions-tools";
import s from "./curve-plane.module.css";

const jade="var(--jade)",copper="var(--copper)",paper="var(--page)";
const X=(x:number)=>166+56*x,Y=(y:number)=>225-38*y;
type Arrows=ReturnType<typeof arrowTrial>;
const plotX=(x:number)=>70+60*x,plotY=(y:number)=>310-55*y;
function Bubbles({d}:{d:Arrows}){
  return <g>
    <text x="86" y="54">Inputs</text><text x="354" y="54">{d.edit?"Targets":"Images"}</text>
    {d.pairs.slice().sort(([a],[b])=>Number(a===d.marked)-Number(b===d.marked)).map(([a,b])=>{
      const from=bubbleY(d.source.indexOf(a),d.source.length),to=bubbleY(d.target.indexOf(b),d.target.length);
      const highlight=a===d.marked,colour=highlight?copper:jade;
      return <g key={a+","+b} data-arrow opacity={highlight?1:.72}>
        <path fill="none" d={"M110 "+from+" C190 "+from+" 250 "+to+" 326 "+to} stroke={colour} strokeWidth={highlight?4:2.5}/>
        <path fill={colour} d={"M330 "+to+"l-14 -7v14Z"}/>
      </g>;
    })}
    {[d.source,d.target].map((group,col)=>group.map((n,i)=>{
      const marked=col?d.pairs.some(([a,b])=>a===d.marked&&b===n):d.marked===n;
      return <g key={col+"-"+n} transform={"translate("+(col?354:86)+" "+bubbleY(i,group.length)+")"}>
        <circle r="23" fill={paper} stroke={marked?copper:"currentColor"} strokeWidth={marked?4:1.5}/>
        <text y="6">{n}</text>
      </g>;
    }))}
  </g>;
}
function Pairs({d}:{d:Arrows}){
  return <g>
    <path className={s.axis} d="M70 57V310H350"/>
    <text x="380" y="319">x</text><text x="70" y="44">y</text>
    {d.source.map(i=><g key={i}>
      <path className={s.grid} d={"M"+plotX(i)+" 65V310M70 "+plotY(i)+"H340"}/>
      <text x={plotX(i)} y="332">{i}</text><text x="45" y={plotY(i)+5}>{i}</text>
    </g>)}
    <path className={s.guide} d={"M"+plotX(d.marked)+" 61V311"}/>
    {d.pairs.map(([x,y])=><circle key={x+","+y} cx={plotX(x)} cy={plotY(y)} r="8" className={d.marked===x?s.point:s.partner} data-pair/>)}
  </g>;
}
function Scan({d}:{d:ReturnType<typeof lineTrial>}){
  return <g>
    <text x="220" y="54">{d.domain}</text>
    {[-2,-1,0,1,2,3,4].map(n=><g key={n}>
      <path className={n?s.grid:s.axis} d={"M"+X(n)+" 72V301M54 "+Y(n)+"H390"}/>
      <text x={X(n)} y="324">{n}</text><text x="30" y={Y(n)+6}>{n}</text>
    </g>)}
    <text x="416" y={Y(0)+5}>x</text><text x={X(0)+17} y="80">y</text>
    <polyline className={s.line} points={d.trace.map(([x,y])=>X(x)+","+Y(y)).join(" ")}/>
    <path className={s.other} d={d.horizontal?"M54 "+Y(d.level)+"H390":"M"+X(d.level)+" 72V301"}/>
    {d.matches.map(([x,y])=><circle data-match key={x+","+y} cx={X(x)} cy={Y(y)} r="6" className={s.dot}/>)}
  </g>;
}
function Machines({d,check}:{d:ReturnType<typeof orderTrial>,check:boolean}){
  return <g>
    <text x="220" y="80">First {d.first}, then {d.last}</text>
    {[d.x,d.middle,d.out].map((v,i)=><g key={i} transform={"translate("+(66+i*154)+" 165)"}>
      <rect x="-40" y="-29" width="80" height="58" rx="10" fill={paper} stroke={i===1?copper:jade} strokeWidth="3"/>
      <text y="6" data-machine>{d.stage>=i||check?v??"×":"?"}</text>
      {i<2&&<>
        <path d="M46 0H106M96 -7L106 0L96 7" className={s.axis}/>
        <text x="76" y="-17">{i?d.last:d.first}</text>
      </>}
    </g>)}
    <text x="220" y="242">{d.restricted?"f accepts inputs ≥ 0":"Starting value"}</text>
    <path className={s.axis} d="M40 272H400"/>
    {Array.from({length:11},(_,i)=><g key={i}>
      <circle cx={40+i*36} cy="272" r={d.x===i-4?9:4} fill={d.x===i-4?copper:jade}/>
      <text x={40+i*36} y="307">{i-4}</text>
    </g>)}
  </g>;
}

export default function AmMappingFunctionsLab({model,values,change}:ActivityProps<AmMappingFunctionsModel>){
  const last=values.length-1,mode=values[last],check=mode===2;
  const scan=model==="amLineTest",machine=model==="amOrderMachines",plot=model==="amArrowEditor"&&values[6]===1;
  const d=scan?lineTrial(values):machine?orderTrial(values):arrowTrial(model,values);
  const flow="middle" in d;
  function touch(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    if("matches" in d)change(2,scanPoint(d.horizontal?(225-y)/38:(x-166)/56));
    else if("middle" in d)change(1,Math.max(-4,Math.min(6,Math.round((x-184)/36))));
    else if(plot)change(4,Math.max(1,Math.min(4,Math.round((x-70)/60))));
    else if(d.edit&&x>276)change(d.selected,pickBubble(y,4)+1);
    else if(d.back?x>276:x<164)change(d.edit?4:2,pickBubble(y,4)+1);
  }
  const drag=scan||machine||plot;
  const hint=flow?"What is the final output?":"matches" in d?"Does the graph define a function?":"One image for every input?";
  const summary=flow?d.out===null?"Blocked at f":d.word+"("+d.x+") = "+d.out:d.type;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle" aria-label={d.header+". "+d.note+". "+(check?d.report:hint)}
      onPointerDown={e=>{if(drag)e.currentTarget.setPointerCapture(e.pointerId);touch(e)}}
      onPointerMove={e=>{if(drag&&e.currentTarget.hasPointerCapture(e.pointerId))touch(e)}}
      style={{cursor:drag?"grab":"pointer",touchAction:drag?"none":"manipulation"}}>
      <text x="220" y="25">{d.header}</text>
      {"pairs" in d?plot?<Pairs d={d}/>:<Bubbles d={d}/>:"matches" in d?<Scan d={d}/>:<Machines d={d} check={check}/>}
      <text x="220" y="358">{d.note}</text>
      <text x="220" y="389">{check?summary:hint}</text>
    </svg>
    <div>
      {"pairs" in d&&(d.edit?<>
        <button type="button" onClick={()=>change(4,values[4]%4+1)}>Next input</button>
        <button type="button" onClick={()=>change(d.selected,(values[d.selected]+1)%5)}>Next target</button>
        <button type="button" disabled={!values[5]&&!values[d.selected]} onClick={()=>change(5,1-values[5])}>{values[5]?"Remove second arrow":"Add second arrow"}</button>
        <button type="button" onClick={()=>change(6,1-values[6])}>{plot?"Show arrows":"Plot pairs"}</button>
      </>:<>
        <button type="button" onClick={()=>change(0,(values[0]+1)%5)}>Next rule</button>
        <button type="button" onClick={()=>change(1,(values[1]+1)%4)}>Next domain</button>
        {d.inverse&&<button type="button" onClick={()=>change(3,1-values[3])}>{d.back?"Forward arrows":"Reverse arrows"}</button>}
      </>)}
      {"matches" in d&&<>
        <button type="button" onClick={()=>change(0,(d.card+1)%5)}>Next graph</button>
        <button type="button" onClick={()=>change(1,1-values[1])}>{d.horizontal?"Vertical scan":"Horizontal scan"}</button>
      </>}
      {flow&&<>
        <button type="button" onClick={()=>change(0,(d.rule+1)%3)}>Next rule</button>
        <button type="button" onClick={()=>change(2,1-values[2])}>Swap order</button>
        <button type="button" onClick={()=>change(4,1-values[4])}>{d.restricted?"Allow all inputs":"Restrict f"}</button>
        <button type="button" onClick={()=>change(3,(d.stage+1)%3)}>{["Reveal middle","Reveal output","Hide values"][d.stage]}</button>
      </>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={mode===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {mode>0&&<p>{flow?"Read from the inside. The output of "+d.first+" becomes the input of "+d.last+".":d.explain}</p>}
    {check&&<p data-mapping-result>{d.report}</p>}
  </div>;
}
