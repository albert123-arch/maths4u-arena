import type {ActivityProps} from "@/lib/public-activities";
import {projectSolid} from "@/lib/public-solid-view";
import {surfaceMesh} from "@/lib/public-solid-mesh";
import type {SolidsModel} from "@/lib/public-solids-tools";
import {TurnStage} from "@/components/public-number/solid-turn";
import s from "./solids-lab.module.css";

function Net({model,values:[a,b,c,d]}:Pick<ActivityProps<SolidsModel>,"model"|"values">){
  const box=model==="svBox",tube=model==="svCylinder";
  if(model==="svChannel"){
    const k=Math.min(448/Math.max(a,b),180/c);
    return <details><summary>Enlarge the cross-section</summary>
      <svg role="img" className={s.net} viewBox="0 0 520 232" aria-label={"Parallel widths "+a+" and "+b+" at depth "+c}>
        <g transform="translate(260 116)">
          <polygon points={[[-b*k/2,-c*k/2],[b*k/2,-c*k/2],[a*k/2,c*k/2],[-a*k/2,c*k/2]].join(" ")}/>
          <path className={s.axis} d={"M0 "+(-c*k/2)+"v"+c*k}/>
        </g>
      </svg>
      <p>The dashed depth is perpendicular to both widths.</p>
    </details>;
  }
  if(!box&&!tube&&model!=="svPrism")return null;
  const widths=box?[a,b,a,b]:tube?[2*Math.PI*a]:[a,Math.hypot(a,b),b];
  const length=widths.reduce((x,y)=>x+y,0),ends=tube?c:box?2-d:2;
  const baseHeight=tube?2*a:b,h=tube?b:c;
  const depth=h+ends*baseHeight,k=Math.min(456/length,204/depth);
  const note=box?"Four walls and "+(d?"one base":"a base and lid"):tube?"Wrapper width = 2πr · "+c+" disc"+(c===1?"":"s"):"Three panels and two triangles";
  return <details><summary>Explore the net</summary>
    <svg role="img" aria-label={note} viewBox="0 0 520 244" className={s.net}>
      <g transform={"translate("+(260-length*k/2)+" "+(122-depth*k/2+(ends?baseHeight*k:0))+")"}>
        {widths.map((w,i)=><rect key={i} x={k*widths.slice(0,i).reduce((x,y)=>x+y,0)} width={k*w} height={h*k}/>)}
        {Array.from({length:ends},(_,i)=><g key={i} transform={i?"translate(0 "+h*k+") scale(1 -1)":undefined}>
          {tube?<circle cx={length*k/2} cy={-a*k} r={a*k}/>:box?<rect className={s.cap} y={-b*k} width={a*k} height={b*k}/>:
            <polygon points={"0,0 "+a*k+",0 0,"+(-b*k)}/>}
        </g>)}
      </g>
    </svg>
    <p>{note}</p>
  </details>;
}

function Shell({model,values}:Pick<ActivityProps<SolidsModel>,"model"|"values">){
  const mesh=surfaceMesh(model,values),turn=values[values.length-1];
  const {point,visible}=projectSolid(mesh,turn,23);
  const path=(ids:number[])=>ids.map(i=>point(mesh.points[i])).join(" ");
  const round=mesh.trace.length>0;
  const open=model==="svBox"&&values[3]||model==="svCylinder"&&values[2]<2;
  const inside=open&&projectSolid(mesh,turn+180,-23).visible.map(({index})=>{
    if(model==="svCylinder"&&values[2]===0&&mesh.accent.includes(index))return null;
    const edge=mesh.faces[index],fill=round&&!mesh.accent.includes(index)?"var(--tint)":"var(--edge)";
    return <polygon key={index} points={path(edge)} fill={fill} stroke={round?fill:"currentColor"}/>;
  });
  const edges=new Map<string,number[]>();
  const surfaces=visible.map(({path:points,index,facing})=>{
    const face=mesh.faces[index],cap=mesh.accent.includes(index);
    if(open&&cap)return null;
    if(round)for(const [i,p] of face.entries()){
      const q=face[(i+1)%face.length],key=Math.min(p,q)+"-"+Math.max(p,q);
      if(edges.has(key))edges.delete(key);
      else edges.set(key,[p,q]);
    }
    const fill="color-mix(in srgb, var("+(cap?"--copper":"--jade")+") "+Math.round(14+facing*55)+"%, var(--page))";
    return <polygon key={index} points={points} fill={fill} stroke={round?fill:"currentColor"} strokeWidth={round?1:2} strokeLinejoin="round"/>;
  });
  return <>
    {inside}
    {surfaces}
    {round&&<path stroke="currentColor" strokeWidth={2} fill="none" d={Array.from(edges.values(),v=>"M"+path(v)).join("")}/>}
    {mesh.seams.map((rim,i)=><polygon key={i} className={s.rim} points={path(rim)}/>)}
    {mesh.axis&&<polyline className={s.axis} points={mesh.axis.map(point).join(" ")}/>}
    {round&&<polyline className={s.trace} points={path(mesh.trace)}/>}
  </>;
}

export default function SolidsLab({model,values,change}:ActivityProps<SolidsModel>){
  const [a,b,c,d]=values;
  const turn=values.length-1;
  const pick=(i:number,n:number,text:string)=><button type="button" aria-pressed={values[i]===n} onClick={()=>change(i,n)}>{text}</button>;
  const adjust=(i:number)=><button type="button" onClick={()=>change(i,values[i]<=20?2*values[i]:Math.floor(values[i]/2))}>{values[i]<=20?"Double ":"Halve "}{i===1?"height":"length"}{values[i]>20&&values[i]%2?" (round down)":""}</button>;
  const label={
    svBox:(d?"Open box":"Cuboid")+" · "+a+" × "+b+" × "+c,
    svPrism:"Right triangle "+a+" by "+b+" · length "+c,
    svChannel:"Trapezium · widths "+a+" and "+b+" · depth "+c,
    svCylinder:"Cylinder · r = "+a+" · h = "+b+" · "+c+" disc"+(c===1?"":"s"),
    svPyramid:"Square base "+a+" by "+a+" · height "+b,
    svCone:"Cone · radius "+a+" · vertical height "+b,
    svSphere:(b?"Hemisphere":"Sphere")+" · radius "+a,
    svJoin:"Radius "+a+" · barrel "+b+" · "+c+" dome"+(c===1?"":"s"),
    svCut:"Frustum · radii "+a+" and "+(a+b)+" · height "+c
  }[model];
  return <div className={s.lab}>
    <p>{label}</p>
    <TurnStage label={label} turn={values[turn]} rotate={angle=>change(turn,angle)}>
      <Shell model={model} values={values}/>
    </TurnStage>
    <div className={s.keys}>
      {model==="svBox"&&<>{pick(3,0,"Replace lid")}{pick(3,1,"Open box")}</>}
      {model==="svPrism"&&adjust(2)}
      {model==="svChannel"&&<>{adjust(3)}{pick(1,a,"Vertical walls")}</>}
      {model==="svCylinder"&&<>{pick(2,0,"Sleeve")}{pick(2,1,"Open tin")}{pick(2,2,"Closed tin")}</>}
      {(model==="svCone"||model==="svPyramid")&&adjust(1)}
      {model==="svSphere"&&<>{pick(1,0,"Full sphere")}{pick(1,1,"Half sphere")}</>}
      {model==="svJoin"&&<>{pick(2,1,"One dome")}{pick(2,2,"Two domes")}</>}
      {model==="svCut"&&<button type="button" onClick={()=>change(1,a)}>Bottom twice as wide</button>}
    </div>
    <Net model={model} values={values}/>
    {(model==="svCone"||model==="svPyramid")&&<p>Dashed lines show the vertical height and the distance from the base centre to the rim.{model==="svPyramid"?" Follow the diagonal back to the apex.":" The marked slope completes the triangle."}</p>}
    {model==="svJoin"&&<p>Dashed rings mark circular ends and joins. The solid trace follows one side through the surface.</p>}
  </div>;
}
