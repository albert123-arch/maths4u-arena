import type {ActivityProps} from "@/lib/public-activities";
import {linear,linesLabs,type LinesModel} from "@/lib/public-lines-tools";
import s from "./lines-lab.module.css";

const ticks=Array.from({length:17},(_,i)=>i-8);
const X=(v:number)=>240+25*v,Y=(v:number)=>240-25*v;

function ray(x:number,y:number,dx:number,dy:number,dashed=false){
  if(!dx&&!dy)return null;
  // Clip the infinite line to the square in mathematical coordinates.
  let low=-Infinity,high=Infinity;
  for(const [start,step] of [[x,dx],[y,dy]]){
    if(!step){if(Math.abs(start)>8)return null;continue;}
    const p=(-8-start)/step,q=(8-start)/step;
    low=Math.max(low,Math.min(p,q));high=Math.min(high,Math.max(p,q));
  }
  if(low>high)return null;
  return <line x1={X(x+dx*low)} y1={Y(y+dy*low)} x2={X(x+dx*high)} y2={Y(y+dy*high)}
    stroke={dashed?"var(--copper)":"var(--jade)"} strokeWidth={dashed?5:4} strokeDasharray={dashed?"12 7":undefined}/>;
}
function dot(x:number,y:number,square=false){
  if(Math.abs(x)>8||Math.abs(y)>8)return null;
  return square?<rect x={X(x)-7} y={Y(y)-7} width="14" height="14" fill="var(--copper)"/>:
    <circle cx={X(x)} cy={Y(y)} r="8" fill="var(--jade)" stroke="var(--page)" strokeWidth="2"/>;
}
function legs(x:number,y:number,u:number,v:number){
  return <path d={"M"+X(x)+" "+Y(y)+"H"+X(u)+"V"+Y(v)} fill="none" stroke="var(--copper)" strokeWidth="4" strokeDasharray="6 5"/>;
}
function tableRule(m:number,c:number){return "y = "+linear(String(m),String(c));}
export default function LinesLab({model,values,change}:ActivityProps<LinesModel>){
  const [a,b,c,d]=values;
  const {fields,title,result}=linesLabs[model];
  const xs=[-2,-1,0,1,2];
  const table=model==="lnTable",axis=model==="lnAxis",compare=model==="lnCompare";
  const parallel=model==="lnParallel",normal=model==="lnNormal";
  const step=model==="lnStep",points=model==="lnPair"||model==="lnChord"||model==="lnBisect";
  const x=step?0:a,y=step?c:b,u=step?a:c,v=step?c+b:d;
  const mx=(x+u)/2,my=(y+v)/2;
  const off=table&&Math.abs(a*c+b)>8||step&&Math.abs(v)>8;
  const note=table?tableRule(a,b):compare?"Solid "+tableRule(a,b)+" · dashed "+tableRule(c,d):
    normal||parallel?"Dashed guide · run "+a+", rise "+b:model==="lnGeneral"?a+"x "+(b===1?"+ y":"+ "+b+"y")+" = "+c:
    points||step?"Circle ("+x+", "+y+") · square ("+u+", "+v+")":"One square represents one unit.";
  const buttons=(index:number,items:[number,string][])=>items.map(([n,label])=>
    <button key={label} type="button" onClick={()=>change(index,n)} aria-pressed={values[index]===n}>{label}</button>);
  return <div className={s.scene}>
    <strong>{note}</strong>
    <svg role="img" aria-label={title+". "+note+". "+result(values)} viewBox="0 0 480 480">
      <g stroke="currentColor" opacity=".2" strokeWidth="1.5">
        {ticks.map(k=><path key={k} d={"M40 "+Y(k)+"H440M"+X(k)+" 40V440"}/>)}
      </g>
      <path d="M36 240H451l-9 -6m9 6-9 6M240 444V29l-6 9m6-9 6 9" fill="none" stroke="currentColor" strokeWidth="2.4"/>
      <g textAnchor="middle" fill="currentColor" fontSize="20" fontWeight="600">
        {ticks.filter(t=>t%2===0).map(k=><g key={k}><text x={X(k)} y="466">{k}</text><text x="18" y={Y(k)+7}>{k}</text></g>)}
        <text x="466" y="246">x</text><text x="240" y="19">y</text>
      </g>
      {model==="lnPoint"&&<>{legs(0,0,a,b)}{dot(a,b)}</>}
      {axis&&<>{a?ray(b,0,0,1):ray(0,b,1,0)}{a?dot(b,c):dot(c,b)}</>}
      {(table||compare)&&ray(0,b,1,a)}
      {table&&<>{xs.map(t=><g key={t}>{dot(t,t*a+b)}</g>)}{dot(c,c*a+b,true)}</>}
      {compare&&<>{ray(0,d,1,c,true)}{a!==c&&dot((d-b)/(a-c),(a*d-c*b)/(a-c))}</>}
      {model==="lnGeneral"&&<>{ray(0,c/b,b,-a)}{a!==0&&dot(c/a,0,true)}{dot(0,c/b)}</>}
      {(parallel||normal)&&<>{ray(c,d,normal?-b:a,normal?a:b)}{ray(0,0,a,b,true)}{dot(c,d)}</>}
      {(points||step)&&<>
        {model!=="lnBisect"&&!off&&legs(x,y,u,v)}
        {step||model==="lnPair"?ray(x,y,u-x,v-y):<>
          <line x1={X(x)} y1={Y(y)} x2={X(u)} y2={Y(v)} stroke="var(--jade)" strokeWidth="5"/>
          {model==="lnBisect"&&ray(mx,my,y-v,u-x,true)}
          <circle cx={X(mx)} cy={Y(my)} r="10" stroke="currentColor" fill="var(--page)" strokeWidth="3"/>
        </>}
        {dot(x,y)}{dot(u,v,true)}
      </>}
    </svg>
    {off&&<p>The square lies outside this grid. Try a smaller step.</p>}
    {model==="lnGeneral"&&Math.abs(c)>8*(Math.abs(a)+b)&&<p>This line lies outside the grid. Reduce the magnitude of the total.</p>}
    {table&&<table aria-label="Choose an x-value to move the probe">
      <tbody>
        <tr><th scope="row">x</th>{xs.map(t=><th key={t} scope="col">{buttons(2,[[t,String(t)]])}</th>)}</tr>
        <tr><th scope="row">y</th>{xs.map(t=><td key={t}>{a*t+b}</td>)}</tr>
      </tbody>
    </table>}
    <div className={s.actions}>
      {axis?buttons(0,[[0,"Horizontal"],[1,"Vertical"]]):compare?
        <button type="button" onClick={()=>change(2,a)}>Match gradients</button>:
        points?<><button type="button" onClick={()=>change(2,a)}>Match x</button><button type="button" onClick={()=>change(3,b)}>Match y</button></>:
        <>{[0,1].filter(i=>fields[i][1]<0).map(i=><button key={i} type="button" onClick={()=>change(i,-values[i])}>Reverse {fields[i][0].toLowerCase()}</button>)}</>}
    </div>
  </div>;
}
