import type {Activity} from "./public-activities";
import {ratio,type Coordinate} from "./public-p1-straights-tools";
import {exactPi} from "./public-p1-radians-tools";

export type P1SectorAreaModel="p1SectorFraction"|"p1AreaScale"|"p1ArcProduct"|"p1RecoverSector"|"p1BudgetSector";
export const circularPoint=(r:number,t:number):Coordinate=>[r*Math.cos(t),-r*Math.sin(t)];
export function circularArc(r:number,start:number,end:number){
  const parts=Math.max(1,Math.ceil(Math.abs(end-start)/Math.PI));
  let path="M"+circularPoint(r,start).join(" ");
  for(let i=1;i<=parts;i++)path+="A"+r+" "+r+" 0 0 "+(end<start?1:0)+" "+circularPoint(r,start+(end-start)*i/parts).join(" ");
  return path;
}
const targets=[[36,2],[54,3],[48,1.5],[75,1.5],[18,1.5],[98,4],[100,2],[72,1]];
const tau=2*Math.PI;

export function areaTrial(model:P1SectorAreaModel,[step,i,j,view]:number[]){
  const fraction=model==="p1SectorFraction",scale=model==="p1AreaScale",product=model==="p1ArcProduct";
  const recover=model==="p1RecoverSector",budget=model==="p1BudgetSector";
  const [target,angle]=recover?targets[i-1]:[0,0];
  const radius=recover||budget?step:i;
  const theta=fraction?step*Math.PI/12:scale?step/4:product?step/i:recover?angle:2*(i-step)/step;
  const arc=radius*theta,area=radius*arc/2;
  const valid=theta>0&&theta<tau;
  const mate=budget?i-step:0,partner=mate>0?2*step/mate:0;
  const paired=budget&&mate>0&&partner<tau&&mate!==step;
  const goal=recover?Math.sqrt(2*target/angle):0;
  const pieces=product?2**j:0;
  const approximate=pieces?pieces*radius**2*Math.sin(theta/pieces)/2:0;
  let title="",caption="",hint="",report="",tex="";
  if(fraction){
    title="How much of the disc?";caption="r = "+i+" cm · "+(j?exactPi(step,12).text+" rad":15*step+"°");
    const exact=exactPi(i*i*step,24);
    hint="Count equal parts of the full disc. The same fraction applies to area and to circumference.";
    tex="A=\\frac{"+step+"}{24}\\times\\pi\\times"+i+"^2="+exact.tex;
    report="Disc fraction "+ratio(step,24)+". Area "+exact.text+" cm².";
  }else if(scale){
    title="Keep the angle fixed";caption="Angle "+ratio(step,4)+" rad · scale factor "+j;
    hint="The drawings use the same scale. Compare the change in radius with the change in shaded area.";
    tex="A=\\tfrac12\\times"+i+"^2\\times\\frac{"+step+"}{4}="+ratio(i*i*step,8);
    report="Areas "+ratio(i*i*step,8)+" cm² and "+ratio(i*i*step*j*j,8)+" cm². Area factor "+j*j+".";
  }else if(product){
    title="Approximate with "+pieces+" triangles";caption="r = "+i+" cm · arc = "+step+" cm";
    hint="Each triangle uses a straight chord. Increase the number of triangles and watch the missing curved pieces shrink.";
    tex="A=\\tfrac12 rs=\\tfrac12\\times"+i+"\\times"+step+"="+ratio(i*step,2);
    report="Sector "+ratio(i*step,2)+" cm². Triangle total about "+approximate.toFixed(3)+" cm². Angle "+ratio(step,i)+" rad.";
  }else if(recover){
    title="Fit the target area";caption="Target "+target+" cm² · angle "+angle+" rad";
    hint="Adjust the trial radius. Compare the area with the target and then check the positive square root.";
    tex="A=\\tfrac12\\times"+step+"^2\\times"+angle+"="+area;
    report="Trial radius "+step+" cm. Area "+area+" cm². "+(area===target?"Exact fit.":area<target?"Too small.":"Too large.");
  }else{
    title="Fixed perimeter "+2*i+" cm";caption="Trial radius = "+step+" cm";
    hint="The arc uses what remains after two radii. Compare the paired radius with this one. Reject non-positive arcs and angles of a full turn or more.";
    tex="A=r("+i+"-r)";
    const bad=step>=i?"No positive arc.":"Angle exceeds a full turn.";
    const other=step===mate?"Maximum area.":paired?"Other radius "+mate+" cm.":"No second valid radius.";
    report=valid?"Arc "+2*mate+" cm. Area "+(step*mate)+" cm². "+other:bad+(paired?" Paired radius "+mate+" cm is valid.":"");
  }
  return {step,i,j,view,fraction,scale,product,recover,budget,target,goal,radius,theta,arc,area,valid,mate,partner,paired,pieces,approximate,
    title,caption,hint,tex,report};
}
function lab(model:P1SectorAreaModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>areaTrial(model,v).report};
}
export const p1SectorAreaLabs:Record<P1SectorAreaModel,Activity>={
  p1SectorFraction:lab("p1SectorFraction","Use a fraction of the whole disc",[["Steps of 15°",1,23,1],["Radius",2,16,1],["Radians",0,1,1]],[
    "Count shaded slices of the disc.","Change the unit of the angle without changing the sector.","Compare the sector with the full area."
  ]),
  p1AreaScale:lab("p1AreaScale","Compare similar sectors",[["Quarter radians",1,12,1],["Radius",2,12,1],["Factor",1,3,1]],[
    "Choose a common angle for both sectors.","Double the second radius, then triple it.","Compare the two area factors with the length factors."
  ]),
  p1ArcProduct:lab("p1ArcProduct","Compare the arc with a fan of triangles",[["Arc",1,24,1],["Radius",4,12,1],["Subdivision level",1,5,1]],[
    "Change the arc while holding the radius fixed.","Double the number of triangles.","Compare the area estimate with half the product of radius and arc length."
  ]),
  p1RecoverSector:lab("p1RecoverSector","Recover the radius from an area",[["Trial radius",2,15,1],["Problem",1,8,1],["Target outline",0,1,1]],[
    "Predict the radius from the area and angle.","Move the radius and compare your sector with the dashed target.","Can every target be matched by an integer radius?"
  ]),
  p1BudgetSector:lab("p1BudgetSector","Explore sectors with a fixed perimeter",[["Radius",2,18,1],["Half perimeter",8,24,1],["Area graph",0,1,1]],[
    "Spend two radii from the fixed boundary length.","Find two different sectors with equal area.","Use the graph to locate the maximum and test the limits of the model."
  ])
};
export const isP1SectorAreaModel=(key:string):key is P1SectorAreaModel=>Object.hasOwn(p1SectorAreaLabs,key);
