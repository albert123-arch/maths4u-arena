import type {Activity} from "./public-activities";
import {ratio} from "./public-p1-straights-tools";
import {exactPi} from "./public-p1-radians-tools";

export type P1ArcsModel="p1UnrollArc"|"p1PiArc"|"p1SameLength"|"p1SectorWalk"|"p1OtherArc"|"p1RollWheel";

export function arcTrial(model:P1ArcsModel,[step,i,j,view]:number[]){
  const unwrap=model==="p1UnrollArc",convert=model==="p1PiArc",same=model==="p1SameLength";
  const walk=model==="p1SectorWalk",other=model==="p1OtherArc",wheel=model==="p1RollWheel";
  const radius=same?step:i;
  const multiple=convert||other||wheel&&j===0;
  const n=other&&j?24-step:same?j:step;
  const den=same?step:wheel?[6,2,4][j]:multiple?12:4;
  const theta=n/den*(multiple?Math.PI:1),length=radius*theta,perimeter=length+2*radius;
  const angle=multiple?exactPi(n,den).text:ratio(n,den),distance=multiple?exactPi(radius*n,den).text:ratio(radius*n,den);
  const part=unwrap?j/4:0,second=same?j/i:0,walked=walk?length+j*radius:0;
  const full=Math.floor(theta/(2*Math.PI));
  let title="",caption="",report="",tex="",hint="";
  if(unwrap){
    title="Straighten the curved edge";caption="Radius "+i+" cm · angle "+angle+" rad";
    hint="Keep the radius and angle fixed. Pull some of the tape straight. Its straight and curved parts still add to the original arc length.";
    tex="s="+i+"\\times\\frac{"+step+"}{4}="+distance;
    report="Arc "+distance+" cm. Straight "+ratio(i*step*j,16)+" cm, still curved "+ratio(i*step*(4-j),16)+" cm.";
  }else if(convert){
    title="Take a share of the circumference";caption="Radius "+i+" cm · "+(j?angle+" rad":15*step+"°");
    hint="The fraction of a full turn is also the fraction of the circumference. Switch between degrees and radians to check.";
    tex="s=\\frac{"+step+"}{24}\\times 2\\pi\\times"+i+"="+exactPi(i*step,12).tex;
    report="Turn fraction "+ratio(step,24)+". Arc "+distance+" cm.";
  }else if(same){
    title="Same arc, different radii";caption="Both arcs = "+j+" cm";
    hint="Hold the arc lengths equal. A larger radius needs a smaller angle to give that same length. Compare the products.";
    tex=step+"\\times\\frac{"+j+"}{"+step+"}="+i+"\\times\\frac{"+j+"}{"+i+"}="+j;
    report="Angles "+angle+" rad and "+ratio(j,i)+" rad. "+(step===i?"Equal angles.":step<i?"First angle larger.":"Second angle larger.");
  }else if(walk){
    title="Walk the sector boundary";caption="Radius "+i+" cm · angle "+angle+" rad";
    hint="Walk the curved edge and both straight sides exactly once. Stop after each side to see how the distance grows.";
    tex="P="+i+"(2+"+angle+")="+ratio(i*(8+step),4);
    report="Walked "+ratio(i*(step+4*j),4)+" cm. Whole perimeter "+ratio(i*(8+step),4)+" cm.";
  }else if(other){
    title=j?"Choose the major arc":"Choose the minor arc";caption="Radius "+i+" cm · selected "+angle+" rad";
    hint="The same two endpoints give two arcs. The two lengths sum to the circumference. Both sectors also have two radii.";
    tex="s="+i+"\\times "+exactPi(n,den).tex+"="+exactPi(i*n,den).tex;
    report="Arc "+distance+" cm. Other arc "+exactPi(i*(24-n),12).text+" cm. Perimeter ("+2*i+" + "+distance+") cm.";
  }else{
    title="Roll without slipping";caption="Radius "+i+" cm · rotation "+angle+" rad";
    hint="Watch the marked point move clockwise as the centre moves right. The distance along the ground equals the length that has rolled past the contact point.";
    tex="s="+i+"\\times "+(multiple?exactPi(n,den).tex:ratio(n,den))+"="+(multiple?exactPi(i*n,den).tex:distance);
    report="Distance "+distance+" cm. Complete revolutions: "+full+".";
  }
  return {step,i,j,view,unwrap,convert,same,walk,other,wheel,radius,theta,length,perimeter,part,second,walked,
    full,title,caption,report,tex,hint};
}

function lab(model:P1ArcsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>arcTrial(model,v).report};
}
const size:Activity["fields"][number]=["Radius",2,18,1];
const quarter:Activity["fields"][number]=["Quarter radians",1,12,1];
export const p1ArcsLabs:Record<P1ArcsModel,Activity>={
  p1UnrollArc:lab("p1UnrollArc","Unwrap a tape of fixed length",[quarter,size,["Quarters straight",0,4,1]],[
    "Choose an angle measured in quarters of a radian.","Pull the tape straight in stages.","Double the radius and predict the new length."
  ]),
  p1PiArc:lab("p1PiArc","Connect fractions of a turn to exact lengths",[["Steps of 15°",1,23,1],size,["Radians",0,1,1]],[
    "Count the fifteens in the angle.","Change the display to radians.","Use the fraction of one turn to check the exact length."
  ]),
  p1SameLength:lab("p1SameLength","Match arc lengths on two circles",[["First radius",4,15,1],["Second radius",4,15,1],["Arc length",1,24,1]],[
    "Keep both pieces of string the same length.","Change only the first radius and compare angles.","Find the radius that makes the first angle twice the second."
  ]),
  p1SectorWalk:lab("p1SectorWalk","Trace a perimeter in three steps",[quarter,size,["Straight sides",0,2,1]],[
    "Measure the arc before adding any straight edge.","Trace the radius back to the centre.","Add the second radius to return to the start."
  ]),
  p1OtherArc:lab("p1OtherArc","Switch between two sectors",[["Minor angle steps",1,11,1],size,["Major arc",0,1,1]],[
    "Keep the endpoints in place.","Swap the highlighted arc.","Check the two lengths against a complete circumference."
  ]),
  p1RollWheel:lab("p1RollWheel","Follow a wheel along a track",[["Rotation steps",0,24,1],size,["Step type",0,2,1]],[
    "Start with the marked point on the ground.","Roll until it returns to the ground and note the distance.","Change the radius at the same rotation. Compare the two distances."
  ])
};
export const isP1ArcsModel=(key:string):key is P1ArcsModel=>Object.hasOwn(p1ArcsLabs,key);
