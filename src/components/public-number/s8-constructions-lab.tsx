import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {centreData,draftTip,triangleSteps,type DraftTrianglesModel} from "@/lib/public-s8-constructions-tools";

function name(p:number[],text:string,dx=0,dy=25){
  return <g>
    <circle className={s.dot} cx={p[0]} cy={p[1]} r="4"/>
    <text textAnchor="middle" x={p[0]+dx} y={p[1]+dy}>{text}</text>
  </g>;
}

function ray(p:number[],r:number,t:number){
  return [p[0]+r*Math.cos(t),p[1]-r*Math.sin(t)];
}

function arc(p:number[],r:number,t:number,half=.22){
  return <path className={s.span} d={"M"+ray(p,r,t-half)+"A"+r+" "+r+" 0 0 0 "+ray(p,r,t+half)}/>;
}

function Centres({v,change}:{v:number[];change:ActivityProps["change"]}){
  const [x,h,inside,circle]=v,{o,i,r,radius}=centreData(v),centre=inside?i:o,size=inside?r:radius;
  const top=Math.max(h,o[1]+radius),bottom=o[1]-radius;
  const scale=Math.min(400/(2*radius),252/(top-bottom));
  const px=([a,b]:number[])=>[234+(a-6)*scale,40+(top-b)*scale];
  const pts=[[0,0],[12,0],[x,h]],m=px(centre);
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 468 336" aria-label={"Triangle ABC. C at "+x+", "+h+". "+(inside?"Angle bisectors meeting at I.":"Perpendicular bisectors meeting at O.")+(circle?" Circle shown.":"")}>
      {circle===1&&<circle className={s.span} cx={m[0]} cy={m[1]} r={size*scale}/>}
      {pts.map(([a,b],j)=>{
        const next=pts[(j+1)%3];
        const p=inside?[a,b]:[(a+next[0])/2,(b+next[1])/2];
        const q=px(p);
        return <g key={j}>
          <path className={s.guide} d={!inside&&j===0?"M"+q[0]+" 27V310":"M"+q+"L"+m}/>
          {!inside&&<circle cx={q[0]} cy={q[1]} r={3.5} className={s.point}/>}
        </g>;
      })}
      <polygon points={pts.map(px).join(" ")} className={s.line}/>
      {name(px(pts[0]),"A",-13)}{name(px(pts[1]),"B",13)}{name(px(pts[2]),"C",0,-16)}
      {name(m,inside?"I":"O",15,-6)}
    </svg>
    <button type="button" aria-pressed={inside===0} onClick={()=>change(2,0)}>Perpendicular bisectors</button>
    <button type="button" aria-pressed={inside===1} onClick={()=>change(2,1)}>Angle bisectors</button>
    <button type="button" aria-pressed={circle===1} onClick={()=>change(3,1-circle)}>Circle</button>
    <p>{inside?"I is equally far from all three sides.":"O is equally far from A, B and C."}</p>
  </div>;
}

function Split({v:[angle,step]}:{v:number[]}){
  const A=[44,167],t=angle*Math.PI/360,r=142;
  const X=ray(A,r,t),Y=ray(A,r,-t),P=ray(A,2*r*Math.cos(t),0);
  return <svg viewBox="0 0 396 336" role="img" aria-label={"Angle XAY of "+angle+"°. "+triangleSteps.s8ArcSplit[step-1]}>
    <path className={s.axis} d={"M"+ray(A,169,t)+"L"+A+"L"+ray(A,169,-t)}/>
    {step>=2&&<>
      {arc(A,r,0,t+.08)}
      {name(X,"X",16,-1)}{name(Y,"Y",16,12)}
    </>}
    {step>=3&&<>{arc(X,r,-t)}{arc(Y,r,t)}{name(P,"P",18,-9)}</>}
    {step===4&&<path className={s.line} d="M44 167H371"/>}
    {name(A,"A",-21,6)}
  </svg>;
}

function Sides({model,v}:{model:"s8ASA"|"s8SAS"|"s8RHS";v:number[]}){
  const step=v.at(-1)!,c=draftTip(model,v),[ab,p]=v;
  if(!c)return <svg viewBox="0 0 450 135" role="img" aria-label="These conditions do not make a triangle">
    <text x="225" y="46" textAnchor="middle">{model==="s8RHS"?"BC must be longer than AB.":"A + B must be below 180°."}</text>
    <text x="225" y="94" textAnchor="middle">Adjust the measurements and try again.</text>
  </svg>;
  const [x,h]=c,min=Math.min(0,x),max=Math.max(ab,x),k=Math.min(340/(max-min),191/h);
  const left=232-(max+min)*k/2,A=[left,245],B=[left+k*ab,245],C=[left+k*x,245-k*h];
  const alpha=Math.atan2(h,x),beta=Math.atan2(h,x-ab);
  return <svg viewBox="0 0 464 305" role="img" aria-label={"Triangle "+model.slice(2)+", AB "+ab+" mm. "+triangleSteps[model][step-1]}>
    <path className={s.line} d={"M"+A+"L"+B}/>
    {step>=2&&<>
      <path className={s.guide} d={"M"+A+"L"+ray(C,28,alpha)}/>
      {model==="s8RHS"?<path className={s.axis} d={"M"+A+"h15v-15h-15"}/>:arc(A,25,alpha/2,alpha/2)}
    </>}
    {step>=3&&(model==="s8ASA"?<>
      <path className={s.guide} d={"M"+B+"L"+ray(C,28,beta)}/>
      {arc(B,25,(Math.PI+beta)/2,(Math.PI-beta)/2)}
    </>:model==="s8SAS"?arc(A,p*k,alpha,.12):arc(B,p*k,beta,.12))}
    {step===4&&<path className={s.line} d={"M"+A+"L"+C+"L"+B}/>}
    {name(A,"A",-12)}{name(B,"B",12)}
    {step>=3&&name(C,"C",alpha>Math.PI/2?21:-21,-12)}
  </svg>;
}

export default function DraftTrianglesLab({model,values:v,change}:ActivityProps<DraftTrianglesModel>){
  if(model==="s8Centres")return <Centres v={v} change={change}/>;
  const step=v.at(-1)!;
  return <div className={s.lab}>
    {model==="s8ArcSplit"?<Split v={v}/>:<Sides model={model} v={v}/>}
    {triangleSteps[model].map((instruction,i)=>
      <button key={instruction} type="button" aria-pressed={step===i+1} onClick={()=>change(v.length-1,i+1)}>Step {i+1}</button>)}
    <p aria-live="polite">{model==="s8ArcSplit"||draftTip(model,v)?triangleSteps[model][step-1]:"Check the conditions before starting the construction."}</p>
  </div>;
}
