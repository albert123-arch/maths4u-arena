import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmMixedCircularModel="amEqualLens"|"amUnequalLens"|"amFixedSector"|"amBandData"|"amTangentSlice"|"amCornerCuts";
const field=(title:string,min:number,max:number,step=1):Limit=>[title,min,max,step];
const view=field("View",0,2),radius=field("Radius in cm",3,12),union=field("Show union",0,1);
export const lensCases:[number,number,number][]=[[13,15,14],[6,8,10],[5,7,8],[6,5,7],[6,3,4],[5,4,3],[10,17,13],[4,6,7]];
export const sliceAngles=[.5,Math.PI/6,.6,.7,Math.PI/4,.9,1,Math.PI/3,1.1,1.2];
const sliceLabels=["0.5","π/6","0.6","0.7","π/4","0.9","1","π/3","1.1","1.2"];

// The signed projection can lie outside the interval between the two centres.
// atan2 keeps the correct reflex arc when that happens.
export function lensGeometry(r:number,s:number,d:number){
  if(!(Math.abs(r-s)<d&&d<r+s))throw new RangeError("Two intersections required");
  const x=(d*d+r*r-s*s)/(2*d),h=Math.sqrt(r*r-x*x);
  const a=2*Math.atan2(h,x),b=2*Math.atan2(h,d-x);
  const area=(r*r*a+s*s*b)/2-d*h,edge=r*a+s*b;
  return {r,s,d,x,h,a,b,area,edge,unionArea:Math.PI*(r*r+s*s)-area,unionEdge:2*Math.PI*(r+s)-edge};
}

export function tangentSlice(r:number,a:number){
  const tangent=r*Math.tan(a),op=r/Math.cos(a),arc=r*a;
  return {tangent,op,arc,area:r*(tangent-arc)/2,boundary:tangent+arc+op-r};
}

export function mixedExperiment(model:AmMixedCircularModel,values:number[]){
  const equal=model==="amEqualLens",unequal=model==="amUnequalLens",fixed=model==="amFixedSector";
  const band=model==="amBandData",slice=model==="amTangentSlice",corner=model==="amCornerCuts";
  const [u,v,w,z]=values,mode=values.at(-1)!;
  const lens=equal?lensGeometry(u,u,u*v/10):unequal?lensGeometry(...lensCases[u-1]):null;
  const whole=equal?w===1:unequal&&v===1;
  const angle=fixed?2*u/(v*v):band?v/w:slice?sliceAngles[v-1]:0;
  const feasible=!fixed||angle<2*Math.PI;
  const gap=slice?tangentSlice(u,angle):null;
  const reason:string[]=[];
  let header="",note="",question="",answer="",report="";
  if(lens){
    const {r,s,d,a,b,area,edge,unionArea,unionEdge}=lens;
    header=equal?"Radius "+r+" cm · OP "+d+" cm":"Radii "+r+" cm and "+s+" cm · OP "+d+" cm";
    note=whole?"Union · either disc or both":"Overlap · inside both discs";
    question="Which arcs form the boundary?";
    if(equal)reason.push("\\theta=2\\cos^{-1}\\left(\\frac{"+d+"}{2("+r+")}\\right)");
    else reason.push("\\cos(\\alpha/2)=\\frac{r^2+d^2-s^2}{2rd}","\\cos(\\beta/2)=\\frac{s^2+d^2-r^2}{2sd}");
    reason.push(equal?"A_{\\text{overlap}}=r^2(\\theta-\\sin\\theta)":"A_{\\text{overlap}}=\\tfrac12(r^2\\alpha+s^2\\beta)-dh");
    if(whole)reason.push("A_{\\text{union}}=\\pi(r^2+s^2)-A_{\\text{overlap}}");
    const size=(whole?unionArea:area).toFixed(2),length=(whole?unionEdge:edge).toFixed(2);
    answer=size+","+length;
    report=(equal?"Overlap angle ≈ "+a.toFixed(5)+" rad. ":"Overlap angles ≈ "+a.toFixed(5)+" and "+b.toFixed(5)+" rad. ")+
      (whole?"Union":"Overlap")+" area ≈ "+size+" cm². Boundary ≈ "+length+" cm.";
  }else if(fixed){
    header="Fixed area "+u+" cm² · trial radius "+v+" cm";
    note=feasible?"Sector with two exposed radii":"A whole disc is still too small";
    question="Can this radius enclose the area?";
    reason.push("\\theta=\\frac{"+2*u+"}{"+v+"^2}","s=\\frac{"+2*u+"}{"+v+"}");
    answer=feasible?ratioLabel(2*u,v*v):"impossible";
    report=feasible?"Angle = "+answer+" rad. Arc = "+ratioLabel(2*u,v)+" cm. Perimeter = "+ratioLabel(2*u+2*v*v,v)+" cm.":
      "The required angle is "+ratioLabel(2*u,v*v)+" rad, beyond one turn.";
  }else if(band){
    header="Arcs "+u+" cm and "+(u+v)+" cm";
    note="Radial width "+w+" cm";
    question="What does the extra arc tell you?";
    reason.push("(R-r)\\theta="+(u+v)+"-"+u,"A=\\tfrac12(R-r)(s_1+s_2)");
    answer=ratioLabel(v,w);
    report="Angle = "+answer+" rad. Radii = "+ratioLabel(u*w,v)+" and "+ratioLabel((u+v)*w,v)+" cm. Area = "+w*(2*u+v)/2+" cm².";
  }else if(gap){
    header="Radius "+u+" cm · angle AOP "+sliceLabels[v-1]+" rad";
    note=["Gap outside the sector","Right triangle OAP","Sector OAB"][w];
    question="How much of OP is exposed?";
    reason.push("AP=r\\tan\\theta","BP=\\frac{r}{\\cos\\theta}-r","A_{\\text{gap}}=\\tfrac12r(AP-r\\theta)");
    answer=gap.area.toFixed(2)+","+gap.boundary.toFixed(2);
    report="BP ≈ "+(gap.op-u).toFixed(4)+" cm. Gap area ≈ "+gap.area.toFixed(2)+" cm². Boundary ≈ "+gap.boundary.toFixed(2)+" cm.";
  }else{
    header="Rectangle "+u+" cm by "+v+" cm";
    note=(z===1?"One cut":"Two cuts")+" · radius "+w+" cm";
    question="Which straight pieces were lost?";
    reason.push("A="+u*v+"-"+z+"\\times\\frac{\\pi("+w+")^2}{4}",
      "P="+2*(u+v)+"-"+2*z*w+"+"+piMultiple(z*w,2).tex);
    const size=(u*v-z*Math.PI*w*w/4).toFixed(2),length=(2*(u+v)-2*z*w+z*Math.PI*w/2).toFixed(2);
    answer=size+","+length;
    report="Straight edges = "+(2*(u+v)-2*z*w)+" cm. Area ≈ "+size+" cm². Boundary ≈ "+length+" cm.";
  }
  return {equal,unequal,fixed,band,slice,corner,u,v,w,z,mode,lens,whole,angle,feasible,gap,
    header,note,question,reason,answer,report};
}

export const amMixedCircularLabs:Record<AmMixedCircularModel,Activity>={
  amEqualLens:{
    title:"Slide two equal discs",fields:[radius,field("Centre distance in tenths of a radius",4,18),union,view],
    guide:["O and P are the centres. Slide P horizontally. The dashed chord joins the two points at which the circles meet.",
      "Compare the overlap with the union. Use equal radii to find the common angle and the area of one segment.",
      "Why do the two perimeters add to the sum of both circumferences?"],
    result:v=>mixedExperiment("amEqualLens",v).report
  },
  amUnequalLens:{
    title:"Find the two angles",fields:[field("Card",1,lensCases.length),union,view],
    guide:["The radii at O and P are r and s. Their separation is d and half the common chord is h.",
      "Use the triangle formed by the centres and one intersection. Double the angles at O and P to obtain the overlap angles α and β.",
      "Test card 5. How can a common chord give a reflex overlap angle at one centre?"],
    result:v=>mixedExperiment("amUnequalLens",v).report
  },
  amFixedSector:{
    title:"Keep the sector area fixed",fields:[field("Area in square cm",12,72,6),field("Trial radius in cm",3,12),view],
    guide:["Keep the area fixed. Increase the radius and watch how much of a full turn remains shaded.",
      "Predict how the angle and arc length change when you double the radius. Try a small radius for a large target area.",
      "When would the arc wrap over itself?"],
    result:v=>mixedExperiment("amFixedSector",v).report
  },
  amBandData:{
    title:"Measure a band from its arcs",fields:[field("Inner arc in cm",4,18,2),field("Extra arc in cm",1,12),field("Width in cm",2,6),view],
    guide:["The angle and radii are unknown. The measurements give two arcs and the radial width. The drawing rescales to fit.",
      "Keep the width and the difference of the arcs fixed. Change the inner arc and compare angles and areas.",
      "Can you find the area before calculating either radius?"],
    result:v=>mixedExperiment("amBandData",v).report
  },
  amTangentSlice:{
    title:"One tangent and a short straight edge",fields:[radius,field("Angle mark",1,sliceAngles.length),field("Layer",0,2),view],
    guide:["The tangent at A meets the extended radius OB at P. The angle is measured at O. The right angle is at A.",
      "Show the triangle and sector in turn. Trace the gap along AP, PB and the arc BA.",
      "Why does only part of the hypotenuse appear on the boundary?"],
    result:v=>mixedExperiment("amTangentSlice",v).report
  },
  amCornerCuts:{
    title:"Round cuts at opposite corners",fields:[field("Width in cm",14,26,2),field("Height in cm",10,16,2),field("Cut radius in cm",2,7),field("Corners",1,2),view],
    guide:["The quarter-disc at each selected corner is removed. The dashed outline shows the original straight sides.",
      "Compare one cut with two opposite cuts. Follow each straight edge from one end to the other.",
      "For each new arc, how many old lengths must be removed?"],
    result:v=>mixedExperiment("amCornerCuts",v).report
  }
};
export const isAmMixedCircularModel=(key:string):key is AmMixedCircularModel=>Object.hasOwn(amMixedCircularLabs,key);
