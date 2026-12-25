import type {ActivityProps} from "@/lib/public-activities";
import {bore9,immersion9,layerPrism9,sectionNames9,tidyVolume9 as fmt,type PrismVolume9Model} from "@/lib/public-s9-volume-of-a-prism-tools";
import {camera,type Point3} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

function projection(angle:number,scale:number,tilt:number){
  const view=camera(angle,tilt);
  const point=(p:Point3)=>{
    const [x,y]=view(p);
    return (260+x*scale)+","+(132-y*scale);
  };
  const boundary=(p:Point3[])=>"M"+p.map(point).join("L")+"Z";
  const sides=(base:Point3[],top:Point3[],colour:string,opacity:number)=>base.map((p,i)=>{
    const next=(i+1)%base.length;
    return <path key={i} d={boundary([p,base[next],top[next],top[i]])} fill={colour} fillOpacity={opacity} stroke={base.length<10?"currentColor":"none"} strokeWidth="1.4"/>;
  });
  return {point,boundary,sides};
}
export default function PrismVolume9Lab({model,values:v,change}:ActivityProps<PrismVolume9Model>){
  const [a,b,c,d,e,f,g]=v;
  if(model==="s9LayerPrism"){
    const r=layerPrism9(v),{boundary,sides}=projection(f,232/Math.hypot(a,b,c),18*Math.abs(Math.sin(f*Math.PI/180)));
    return <div className={s.lab}>
      <p>{sectionNames9[d-1]} · bounds {a} × {b} · length {c}</p>
      <TurnStage turn={f} rotate={n=>change(5,n)} label={sectionNames9[d-1]+" section moved through "+e+"% of length "+c}>
        {sides(r.front,r.back,"none",0)}
        {!!e&&sides(r.front,r.slice,"var(--jade)",.14)}
        <path d={boundary(r.slice)} className={s.span} style={{fill:"var(--copper)",fillOpacity:.4}}/>
        <path d={boundary(r.front)} className={s.axis}/>
      </TurnStage>
      <button type="button" onClick={()=>change(5,0)}>End view</button>
      <button type="button" onClick={()=>change(3,d%5+1)}>Next shape</button>
      <button type="button" onClick={()=>change(4,e===100?0:Math.min(100,e+25))}>Sweep a quarter</button>
      <button type="button" aria-pressed={!!g} onClick={()=>change(6,1-g)}>Show calculation</button>
      <p>Section at {fmt(c*e/100)} of {c} units</p>
      {!!g&&<p>Section {r.area} square units · swept {fmt(r.swept)} · full {r.total} cubic units</p>}
    </div>;
  }
  if(model==="s9BoredCylinder"){
    const r=bore9(v),{point,boundary,sides}=projection(e,230/Math.hypot(2*a,b),12);
    const rim=(radius:number,t:number)=>Array.from({length:64},(_,i):Point3=>{
      const u=i*Math.PI/32;
      return [radius*Math.cos(u),radius*Math.sin(u),b*(.5-t/100)];
    });
    const ring=(t:number)=>boundary(rim(a,t))+(c?boundary(rim(r.inner,t)):"");
    const pitch=Math.PI/15,yaw=e*Math.PI/180;
    const angle=Math.atan2(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch));
    const silhouette=(radius:number)=>[angle,angle+Math.PI].map((u,i)=>{
      const x=radius*Math.cos(u),y=radius*Math.sin(u);
      return <path key={i} d={"M"+point([x,y,b/2])+"L"+point([x,y,-b/2])} className={radius===a?s.axis:s.guide}/>;
    });
    return <div className={s.lab}>
      <p>Outer radius {a} · inner {fmt(r.inner)} · length {b}</p>
      <TurnStage turn={e} rotate={n=>change(4,n)} label={"Cylinder of radius "+a+" with central bore of radius "+fmt(r.inner)+". Section at "+d+" percent"}>
        {sides(rim(a,0),rim(a,100),"var(--jade)",.12)}
        <path d={ring(100)} fillRule="evenodd" className={s.guide}/>
        {silhouette(a)}
        {!!c&&silhouette(r.inner)}
        <path d={ring(d)} fillRule="evenodd" fill="var(--copper)" fillOpacity=".55" stroke="var(--copper)" strokeWidth="2.5"/>
        <path d={ring(0)} className={s.axis}/>
      </TurnStage>
      <button type="button" onClick={()=>change(2,c?0:50)}>{c?"Close bore":"Drill half radius"}</button>
      <button type="button" onClick={()=>change(3,d===100?0:Math.min(100,d+25))}>Move section</button>
      <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Show calculation</button>
      {!!f&&<p>Section {fmt(r.area)}π · swept {fmt(r.swept)}π · full {fmt(r.total)}π</p>}
    </div>;
  }
  const r=immersion9(v),{boundary,sides}=projection(e,228/Math.hypot(a,b,30),22);
  const plane=(w:number,h:number,at:number):Point3[]=>[[-w/2,at-15,-h/2],[w/2,at-15,-h/2],[w/2,at-15,h/2],[-w/2,at-15,h/2]];
  const base=plane(a,b,0),water=plane(a,b,r.water),low=plane(c,c,r.bottom),high=plane(c,c,r.bottom+c);
  return <div className={s.lab}>
    <p>Tank base {a} × {b} cm · cube edge {c} cm</p>
    <TurnStage turn={e} rotate={n=>change(4,n)} label={"Cube "+d+" percent submerged. Water level "+fmt(r.water)+" cm"}>
      {sides(base,plane(a,b,30),"none",0)}
      {sides(base,water,"var(--jade)",.1)}
      <path d={boundary(plane(a,b,12))} className={s.guide}/>
      {sides(low,high,"var(--copper)",.45)}
      <path d={boundary(high)} stroke="currentColor" fill="var(--copper)" fillOpacity=".7"/>
      <path d={boundary(water)+boundary(plane(c,c,r.water))} fillRule="evenodd" fill="var(--jade)" fillOpacity=".38" stroke="var(--jade)" strokeWidth="2"/>
    </TurnStage>
    <button type="button" onClick={()=>change(3,100)}>Submerge cube</button>
    <button type="button" onClick={()=>change(3,0)}>Lift clear</button>
    <button type="button" aria-pressed={!!f} onClick={()=>change(5,1-f)}>Show displacement</button>
    <p>Starting depth 12 cm · new level ≈ {fmt(r.water)} cm</p>
    {!!f&&<p>Displaced {fmt(r.displaced)} cm³ · rise ≈ {fmt(r.rise)} cm</p>}
  </div>;
}
