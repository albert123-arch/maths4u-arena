import type {Activity} from "./public-activities";
import {exactPi} from "./public-p1-radians-tools";

export type P1CompositesModel="p1TrackEnds"|"p1AnnularStrip"|"p1DiscLens"|"p1UnequalDiscs"|"p1TautLoop";
const pi=Math.PI;
const show=(x:number)=>String(Number(x.toFixed(4)));
const piece=(r:number,a:number)=>r*r*(a-Math.sin(a))/2;

export function compositeTrial(model:P1CompositesModel,[step,i,j,view]:number[]){
  const track=model==="p1TrackEnds",strip=model==="p1AnnularStrip",lens=model==="p1DiscLens";
  const pair=model==="p1UnequalDiscs",rope=model==="p1TautLoop";
  let title="",caption="",hint="",tex="",report="";
  let angle=0,other=0,r=i,R=i,area=0,perimeter=0,straight=0,curved=0;
  let left=0,right=0,height=0,overlap=0,union=0,side=0,core=0;
  if(track){
    straight=2*step;curved=2*pi*r;
    area=step*2*r+pi*r*r;perimeter=straight+curved;
    title=j?"Split into three pieces":"Trace the outside";
    caption="Straight "+step+" m · radius "+r+" m";
    hint="Each straight section is one long side of the rectangle. The two semicircles make a complete disc. The joins disappear inside the track.";
    tex="A=2rL+\\pi r^2";
    report="Joined track. Straight "+straight+" m. Curved "+2*r+"π m. Perimeter ≈ "+show(perimeter)+" m. Area ≈ "+show(area)+" m².";
  }else if(strip){
    R=i+j;angle=step*pi/12;
    straight=step===24?0:2*j;curved=(R+r)*angle;
    area=(R*R-r*r)*angle/2;perimeter=straight+curved;
    title=step===24?"The gap has closed":"Follow both arcs";
    caption="R = "+R+" m · r = "+i+" m · "+exactPi(step,12).text+" rad";
    hint=step===24?"A full ring has an inner and an outer boundary. There are no exposed radial ends.":
      "The arcs use the same angle and different radii. Each end is as long as the strip is wide.";
    tex="A=\\tfrac12(R^2-r^2)\\theta";
    report="Straight "+straight+" m. Curved "+exactPi((R+r)*step,12).text+" m. Perimeter ≈ "+show(perimeter)+" m. Area ≈ "+show(area)+" m².";
  }else if(lens||pair){
    left=pair?i:i*step/20;
    right=pair?j:left;
    height=pair?step:Math.sqrt(Math.max(0,i*i-left*left));
    if(pair){r=Math.hypot(left,height);R=Math.hypot(right,height)}
    angle=2*Math.atan2(height,left);other=2*Math.atan2(height,right);
    overlap=piece(r,angle)+piece(R,other);
    union=pi*(r*r+R*R)-overlap;
    curved=r*angle+R*other;
    area=lens&&j?union:overlap;
    perimeter=lens&&j?2*pi*(r+R)-curved:curved;
    if(pair){
      title="Share one chord";
      caption="Half chord "+step+" m · offsets "+i+" and "+j+" m";
      hint="Draw two right triangles from the centres to the same chord endpoint. Use each angle with its own radius. Add the two segment areas.";
      tex="\\theta_1=2\\arctan\\frac{"+step+"}{"+i+"},\\quad\\theta_2=2\\arctan\\frac{"+step+"}{"+j+"}";
      report="Radii ≈ "+show(r)+" and "+show(R)+" m. Angles ≈ "+show(angle)+" and "+show(other)+" rad. Lens area ≈ "+show(area)+" m². Edge ≈ "+show(perimeter)+" m.";
    }else{
      title=j?"Shade the union":"Shade the overlap";
      caption="r = "+i+" m · centres "+show(left+right)+" m apart";
      hint=step===0?"The discs coincide. Each region has one circular boundary.":step>=20?
        "At a separation of two radii the discs touch at one point. Beyond this they are disjoint.":
        "One radius and half the centre distance determine half the sector angle. Compare the two short arcs with the exposed parts of the union.";
      tex=j?"A_{\\rm union}=2\\pi r^2-A_{\\rm overlap}":step>=20?"A_{\\rm overlap}=0":"A_{\\rm overlap}=r^2(\\theta-\\sin\\theta)";
      const status=step===0?"Coincident discs.":step===20?"Touching discs.":step>20?"Separate discs.":"Angle per segment ≈ "+show(angle)+" rad.";
      report=status+(j?" Union":" Overlap")+" ≈ "+show(area)+" m². Boundary ≈ "+show(perimeter)+" m.";
    }
  }else{
    side=2*r+step;straight=j*side;curved=2*pi*r;
    core=side/(2*Math.sin(pi/j));
    perimeter=straight+curved;
    area=j*side**2/(4*Math.tan(pi/j))+straight*r+pi*r*r;
    title="A taut loop around "+j+" posts";
    caption="Radius "+r+" m · clear gap "+step+" m";
    hint="The centres form a regular polygon. Each straight tangent matches one side. The turns of the loop together make one full turn.";
    tex="P="+j+"\\times"+side+"+"+2*r+"\\pi";
    report="Tangents total "+straight+" m. Turn at each post "+exactPi(2,j).text+" rad. Loop ≈ "+show(perimeter)+" m. Enclosed area ≈ "+show(area)+" m².";
  }
  return {step,i,j,view,track,strip,lens,pair,rope,angle,other,r,R,left,right,height,overlap,union,side,core,
    area,perimeter,straight,curved,title,caption,hint,tex,report};
}

function lab(model:P1CompositesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>compositeTrial(model,v).report};
}
export const p1CompositesLabs:Record<P1CompositesModel,Activity>={
  p1TrackEnds:lab("p1TrackEnds","Join two semicircular ends",[["Straight length",3,20,1],["Radius",2,10,1],["Split",0,1,1]],[
    "Split the track into a rectangle and two semicircles.","Put it together and identify the two hidden diameters.","Change the straight length and predict the change in area."
  ]),
  p1AnnularStrip:lab("p1AnnularStrip","Close a curved strip",[["Steps of 15°",1,24,1],["Inner radius",2,10,1],["Width",1,6,1]],[
    "Predict the lengths of the two straight ends.","Sweep through angles greater than 180°.","Close the ring and explain the change in exposed edges."
  ]),
  p1DiscLens:lab("p1DiscLens","Compare the lens with the union",[["Spacing in tenths of r",0,24,1],["Radius",2,12,1],["Union",0,1,1]],[
    "Move the centres one radius apart.","Switch regions and trace just the highlighted arcs.","Compare coincidence, contact and complete separation."
  ]),
  p1UnequalDiscs:lab("p1UnequalDiscs","Rebuild the two arcs separately",[["Half chord",1,12,1],["Left offset",1,9,1],["Right offset",1,9,1]],[
    "Set the distance from each centre to the chord.","Change the length of their common chord.","Compare the angles and test when the segments become equal."
  ]),
  p1TautLoop:lab("p1TautLoop","Stretch a loop over round posts",[["Clear gap",0,10,1],["Radius",1,6,1],["Posts",3,6,1]],[
    "Count the straight and curved parts.","Increase the gap. Which length remains fixed?","Add a post and compare the total turn with the turn at each post."
  ])
};
export const isP1CompositesModel=(key:string):key is P1CompositesModel=>Object.hasOwn(p1CompositesLabs,key);
