import type {ActivityProps} from "@/lib/public-activities";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {repairedSlide,slideChain,type SlideShapesModel} from "@/lib/public-s7-translating-2d-shapes-tools";
import s from "./curve-plane.module.css";

export default function SlideShapesLab({model,values:v,change}:ActivityProps<SlideShapesModel>){
  const repair=model==="s7RepairSlide";
  const groups:{points:Point[];label:string}[]=[];
  if(repair){
    const {original,trial}=repairedSlide(v);
    groups.push({points:original,label:"Start"},{points:trial,label:"Trial"});
  }else{
    const {start,middle,end}=slideChain(v);
    groups.push({points:start,label:"Start"});
    if(v[6]!==3)groups.push({points:middle,label:"First"});
    if(v[6]!==1)groups.push({points:end,label:"End"});
  }
  const points=groups.flatMap(g=>g.points);
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.max(...ys),bottom=Math.min(...ys);
  const unit=Math.min(42,306/Math.max(1,right-left),175/Math.max(1,top-bottom));
  const X=(p:Point)=>180+(p[0]-(left+right)/2)*unit,Y=(p:Point)=>111-(p[1]-(bottom+top)/2)*unit;
  return <div className={s.lab}>
    <p>{repair?"Compare the changes":"Follow corner A"} · up is positive</p>
    <svg viewBox="0 0 360 222" role="img" aria-label={groups.map(g=>g.label+" "+g.points.map(showPoint).join(", ")).join(". ")}>
      {groups.map(({points:p},i)=><g key={i}>
        {i>0&&p.map((q,j)=>{
          const prev=groups[i-1].points[j];
          return <line key={j} x1={X(prev)} y1={Y(prev)} x2={X(q)} y2={Y(q)} className={s.guide}/>;
        })}
        {p.length>1&&<polygon points={p.map(q=>X(q)+","+Y(q)).join(" ")} className={i===0?s.line:i===groups.length-1?s.span:s.axis}/>}
        {i===0?<circle cx={X(p[0])} cy={Y(p[0])} r="8" className={s.partner}/>:
          <rect x={X(p[0])-5} y={Y(p[0])-5} width="10" height="10" fill={i===groups.length-1?"var(--copper)":"currentColor"}/>}
        {p.slice(1).map((q,j)=><circle key={j} cx={X(q)} cy={Y(q)} r="3" fill="currentColor"/>)}
      </g>)}
    </svg>
    <p>Circle · start A. Square · moved A.</p>
    <table><caption>Corresponding vertices</caption>
      <thead><tr><th>Point</th>{groups.map(g=><th key={g.label}>{g.label}</th>)}</tr></thead>
      <tbody>{groups[0].points.map((_,i)=><tr key={i}><th scope="row">{"ABCD"[i]}</th>{groups.map(g=><td key={g.label}>{showPoint(g.points[i])}</td>)}</tr>)}</tbody>
    </table>
    {repair?<button type="button" onClick={()=>change(5,0)}>Restore corner</button>:
      ["First slide","Both slides","Direct slide"].map((name,i)=><button type="button" key={name} aria-pressed={v[6]===i+1} onClick={()=>change(6,i+1)}>{name}</button>)}
  </div>;
}
