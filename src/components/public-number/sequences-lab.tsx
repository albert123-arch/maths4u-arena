import type {ActivityProps} from "@/lib/public-activities";
import {actions,builds,differences,indices,mixes,position,sequenceSeries,signed,type SequencesModel} from "@/lib/public-sequences-tools";
import s from "./sequences-lab.module.css";

const ink="var(--jade)",hot="var(--copper)",edge="var(--edge)";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function Design({design,extra,n,total}:{design:number;extra:number;n:number;total:string}){
  const size=n+2,tables=design===2,rows=design===5?size:design===6?2*n+1:n;
  const cols=design===4?n+extra:design===3?n:rows;
  const unit=Math.min(426/cols,240/rows),side=Math.min(74,422/n);
  return <svg role="img" aria-label={builds[design-1]+", stage "+n+", count "+total} viewBox={"0 0 470 "+(design<=2?side*2+18:unit*rows+14)}>
    {design<=2?<g transform={"translate("+(470-n*side)/2+" "+(side/2+9)+")"}>
      {range(n).map(i=><g key={i} transform={"translate("+i*side+" 0)"}>
        {tables?<><rect x="1" y="1" width={side-2} height={side-2} fill="var(--tint)" stroke={edge} strokeWidth="2"/>
          {[-.22,1.22].map(k=><circle key={k} cx={side/2} cy={side*k} r={side*.15} fill={ink}/>)}</>:
          <path d={"M"+side+" 0 H0 V"+side+" H"+side} fill="none" stroke={i%2?hot:ink} strokeWidth="5" strokeLinejoin="round"/>}
      </g>)}
      {tables?[-.22,n+.22].map(i=><circle key={i} cx={i*side} cy={side/2} r={side*.15} fill={hot}/>):
        <path d={"M"+n*side+" 0 v"+side} stroke={hot} strokeWidth="5"/>}
    </g>:<g transform={"translate("+(470-unit*cols)/2+" 7)"}>
      {range(rows).flatMap(r=>range(cols).map(c=>{
        if(design===3&&c>r||design===5&&r>0&&r<size-1&&c>0&&c<size-1||design===6&&r!==n&&c!==n)return null;
        const x=(c+.5)*unit,y=(r+.5)*unit;
        const accent=design===3?r===n-1:design===4?c>=n:design===5?(r===0||r===size-1)&&(c===0||c===size-1):r===n&&c===n;
        return <circle key={r+"-"+c} cx={x} cy={y} r={unit*.38} fill={accent?hot:ink}/>;
      }))}
    </g>}
  </svg>;
}
function polynomial(...parts:[number,string][]){
  const terms=parts.filter(([k])=>k!==0);
  return terms.map(([k,x],j)=>(k<0?j?" − ":"−":j?" + ":"")+(Math.abs(k)===1&&x?"":Math.abs(k))+x).join("")||"0";
}
function rule(m:SequencesModel,[a,b,c,d]:number[]){
  switch(m){
    case "sqWalk":return b===1?"Each time "+signed(c):"Each time "+actions[b-1];
    case "sqPair":return "Add the previous two terms";
    case "sqLine":
    case "sqFind":return polynomial([a,"n"],[b,""])+(m==="sqFind"?" = "+c+"?":"");
    case "sqDiff":return polynomial([a,d===2?"n²":"n³"],[b,"n"],[c,""]);
    case "sqRatio":return "("+polynomial([a,"n"],[b,""])+") / ("+polynomial([c,"n"],[d,""])+")";
    case "sqBuild":return ["Count the sticks. Neighbours share one.","Count seats along both sides and at each end.","Count all dots, including the last row.","Height n, width n + "+b+". Count all dots.","Side n + 2. Count the four corners once.","Each arm extends n dots from one centre."][a-1];
    case "sqIndex":return polynomial([b,["n","n²","n³"][a-1]],[c,""]);
    case "sqMix":return a===3?b+" × 2ⁿ + ("+polynomial([c,"n"],[d,""])+")":polynomial([b,["n²","n³","","n"][a-1]],[c,"n"],[d,""]);
  }
}
export default function SequencesLab({model,values:v,change}:ActivityProps<SequencesModel>){
  const [a,b,c,d]=v,n=position(model,v),row=sequenceSeries(model,v),selected=row.find(t=>t.index===n)!;
  const options=model==="sqWalk"?actions:model==="sqBuild"?builds:model==="sqIndex"?indices:model==="sqMix"?mixes:model==="sqDiff"?["Squares","Cubes"]:null;
  const select=model==="sqWalk"?1:model==="sqDiff"?3:0,base=model==="sqDiff"?2:1;
  const find=model==="sqFind",build=model==="sqBuild",diff=model==="sqDiff",mix=model==="sqMix",frac=model==="sqRatio";
  const target=find?c:0,lo=Math.min(0,target,...row.map(t=>t.y)),hi=Math.max(0,target,...row.map(t=>t.y));
  const y=(u:number)=>24+124*(hi-u)/(hi-lo||1);
  const delta=differences(row.map(t=>t.y));
  const column=diff?["n","Term","1st","2nd","3rd"]:mix?["n","Base","Line","Total"]:frac?["n","Fraction","Value"]:["Position","Term"];
  const limit={sqWalk:8,sqPair:16,sqLine:120,sqFind:1,sqDiff:20,sqRatio:30,sqBuild:8,sqIndex:30,sqMix:10}[model];
  return <div className={s.lab}>
    {options&&<div className={s.keys}>{options.map((label,i)=><button key={label} type="button" aria-pressed={v[select]===i+base} onClick={()=>change(select,i+base)}>{label}</button>)}</div>}
    {build||find||model==="sqPair"?<p className={s.rule}>{rule(model,v)}</p>:
      <details key={model} className={s.reveal}><summary>Model rule</summary><p className={s.rule}>{rule(model,v)}</p></details>}
    {build?<Design design={a} extra={b} n={n} total={selected.label}/>:<svg viewBox="0 0 460 207" role="img" aria-label={"Terms by position. "+row.map(t=>t.index+" gives "+t.label).join(", ")+(find?". Target "+c:"")}>
      <path d={"M12 "+y(0)+" h436"} stroke={edge} strokeWidth="2"/>
      {find&&<path d={"M12 "+y(c)+" h436"} stroke={hot} strokeDasharray="7 6" strokeWidth="3"/>}
      {row.map(({index,y:t},i)=>{
        const x=40+76*i,on=index===n;
        return <g key={index}>
          <path d={"M"+x+" "+y(0)+" V"+y(t)} stroke={on?hot:ink} opacity=".38" strokeWidth="8"/>
          {on?<rect x={x-9} y={y(t)-9} width="18" height="18" fill={hot}/>:<circle cx={x} cy={y(t)} r="7" fill={ink}/>}
          <text x={x} y="188" fill={on?hot:ink} fontWeight={on?800:500}>{index}</text>
        </g>;
      })}
    </svg>}
    {find?<p>The dashed line marks the target. The square marks a candidate term.</p>:
      <div className={s.keys}>
        <button type="button" disabled={n<=1} onClick={()=>change(v.length-1,n-1)}>Previous term</button>
        <span>n = {n}</span>
        <button type="button" disabled={n>=limit} onClick={()=>change(v.length-1,n+1)}>Next term</button>
      </div>}
    {model==="sqIndex"&&<p>T<sub>{n}</sub> = {selected.label} &nbsp; T<sub>{n+1}</sub> = {row[row.indexOf(selected)+1].label}<br/>T<sub>{n}</sub> + 1 = {selected.y+1}</p>}
    {!build&&<table>
      <caption>{diff?"First, second and third differences":mix?"Add both parts at the same position":frac?"Before and after simplifying":"Term at each position"}</caption>
      <thead><tr>{column.map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead>
      <tbody>{row.map((t,i)=>{
        const linear=c*t.index+d;
        const cells=diff?delta.map(r=>r[i]??"–"):mix?[t.y-linear,linear,t.label]:frac?[t.p+"/"+t.q,t.label]:[t.label];
        return <tr key={t.index} aria-current={t.index===n}><th scope="row">{t.index}</th>{cells.map((x,j)=><td key={j}>{x}</td>)}</tr>;
      })}</tbody>
    </table>}
  </div>;
}
