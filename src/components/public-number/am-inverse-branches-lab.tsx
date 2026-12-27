import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {branchTrial,branchProbe,type AmInverseBranchesModel} from "@/lib/public-am-inverse-branches-tools";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof branchTrial>;
const X=(x:number)=>220+22*x,Y=(y:number)=>184-22*y;
const jade="var(--jade)",copper="var(--copper)",paper="var(--page)";
function Curve({d,reverse}:{d:Trial;reverse:boolean}){
  const swapped=d.radical!==reverse,side=reverse?d.trial:d.s;
  const far=d.bounded?2:Math.sqrt(6-d.t*d.k);
  function point(u:number){
    const a=d.h+side*u,b=d.k+d.t*u*u;
    return swapped?[X(b),Y(a)]:[X(a),Y(b)];
  }
  const first=point(d.near),last=point(far),mid=point((d.near+far)/2);
  const control=mid.map((c,i)=>2*c-(first[i]+last[i])/2);
  const colour=reverse?copper:jade;
  const cap=(p:number[],closed:boolean)=><circle data-branch-cap={closed?"closed":"open"} cx={p[0]} cy={p[1]}
    r="5" fill={closed?colour:paper} stroke={colour} strokeWidth="2.5"/>;
  const angle=180*Math.atan2(last[1]-control[1],last[0]-control[0])/Math.PI;
  return <g data-trace={reverse?"inverse":"original"}>
    <path d={"M"+first.join(" ")+"Q"+control.join(" ")+" "+last.join(" ")} className={reverse?s.other:s.line}/>
    {cap(first,d.left)}
    {d.bounded?cap(last,d.right):<path transform={"translate("+last.join(" ")+") rotate("+angle+")"} d="M2 0l-12 -5v10Z" fill={colour}/>}
  </g>;
}
function Trace({d}:{d:Trial}){
  const original=d.plot!==2,reverse=d.plot!==0;
  return <g>
    {[-6,-4,-2,0,2,4,6].map(i=><g key={i}>
      <path className={i?s.grid:s.axis} d={"M"+X(i)+" 52V316M88 "+Y(i)+"H352"}/>
      <text x={X(i)} y="337">{i}</text>
      <text x="62" y={Y(i)+6}>{i}</text>
    </g>)}
    <text x="377" y="189">x</text><text x="244" y="53">y</text>
    {d.plot===1&&<path d="M88 316L352 52" className={s.guide} opacity=".45"/>}
    {original&&<Curve d={d} reverse={false}/>}
    {reverse&&<Curve d={d} reverse/>}
    {original&&<path className={s.guide} opacity=".58" d={"M88 "+Y(d.x)+"H352"}/>}
    {reverse&&<path className={s.guide} opacity=".58" d={"M"+X(d.x)+" 52V316"}/>}
    {d.y!==null&&<>
      {original&&<circle data-source className={s.partner} cx={X(d.radical?d.b:d.a)} cy={Y(d.x)} r="6"/>}
      {reverse&&<circle data-returned className={s.point} cx={X(d.x)} cy={Y(d.y)} r="6"/>}
    </>}
  </g>;
}

export default function AmInverseBranchesLab({model,values,change}:ActivityProps<AmInverseBranchesModel>){
  const d=branchTrial(model,values),last=values.length-1,check=d.view===2;
  const side=d.basic?1:2;
  function drag(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    change(last-2,branchProbe(d,x));
  }
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 440 402" textAnchor="middle"
      aria-label={check?d.report:d.header+". "+d.originalInputs+". "+d.note}
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}}
      style={{touchAction:"none",cursor:"grab"}}>
      <text x="220" y="24">{d.header+" · "+d.originalInputs}</text>
      <Trace d={d}/>
      <text x="220" y="362">{d.challenge?d.roundTrip:d.note}</text>
      <text x="220" y="392">{d.challenge?d.detail:check?d.detail:"Which side of the vertex?"}</text>
    </svg>
    <div>{["Original","Both graphs",d.challenge?"Candidate":"Inverse"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.plot===n} onClick={()=>change(last-1,n)}>{l}</button>)}</div>
    <div>
      <button type="button" onClick={()=>change(side,1-values[side])}>{d.radical?"Change root sign":"Other branch"}</button>
      {!d.basic&&<button type="button" onClick={()=>change(3,1-values[3])}>{d.radical?"Reverse radicand":"Reverse opening"}</button>}
      {d.bounded&&<button type="button" onClick={()=>change(5,(values[5]+1)%4)}>Next endpoints</button>}
      {d.challenge&&<button type="button" onClick={()=>change(4,1-values[4])}>Switch candidate</button>}
    </div>
    <div>{["Explore","Explain","Check values"].map((l,n)=>
      <button type="button" key={l} aria-pressed={d.view===n} onClick={()=>change(last,n)}>{l}</button>)}</div>
    {d.view>0&&<>
      <table data-branches><caption>Allowed inputs</caption>
        <tbody><tr><th scope="row">Original</th><td>{d.originalInputs}</td></tr>
          <tr><th scope="row">{d.challenge?"Candidate":"Inverse"}</th><td>{d.inverseInputs}</td></tr></tbody>
      </table>
      <p>{d.explain}</p>
    </>}
    {check&&<p data-branch-result>{d.report}</p>}
  </div>;
}
