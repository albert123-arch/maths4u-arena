import type {Activity} from "./public-activities";
import {angleText,bearing,cartesian,fmt,pair,pi,polarPlot,trace,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarFamiliesModel="fp1PolarDiameter"|"fp1PolarCardioid"|"fp1PolarThreshold"|"fp1PolarPetals"|"fp1PolarAbsolute";
function petals(n:number,offset:number,fill=false){
  const m=fill?2*n:n,step=2*pi/m,half=pi/(2*n);
  const centres=Array.from({length:m},(_,k)=>offset+k*step);
  return {tracks:centres.map(t=>trace(a=>4*Math.cos(n*(a-t)),t-half,t+half,100)),
    marks:centres.map(t=>cartesian(4,t))};
}
export function polarFamilyTrial(model:FP1PolarFamiliesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarDiameter"){
    const a=i*pi/6,centre=cartesian(j?0:2,a),p=cartesian(j?2:4,a);
    const tracks=j?[trace(()=>2)]:[trace(t=>4*Math.cos(t-a),a-pi/2,a+pi/2)];
    return {title:"Which point is the centre?",formula:j?"r=2":"r=4\\cos(\\theta-\\alpha)",
      caption:"α = "+angleText(i,6)+" · OP = "+(j?2:4),
      guide:"The green point P follows the selected direction. The orange point marks the centre. Rotate through a few steps, then switch to a circle with the same geometric radius.",
      hint:"In the displaced circle the pole and P are opposite ends of a diameter. Turning the diameter moves the centre around a circle of radius two.",
      bridge:j?"x^2+y^2=4":"x^2+y^2=4x\\cos\\alpha+4y\\sin\\alpha",
      report:"Centre = "+pair(centre)+". Circle radius = 2. "+(j?"Pole inside.":"Pole on circle."),
      panel:polarPlot(p,a,{tracks,marks:[centre]}),
      table:valuesTable("Centres for selected directions",["Angle","Centre x","Centre y"],[0,3,6,9].map(v=>{
        const [x,y]=cartesian(j?0:2,v*pi/6);return [angleText(v,6),fmt(x),fmt(y)];
      }))};
  }
  if(model==="fp1PolarCardioid"){
    const t=i*pi/6,base=j?pi/2:0,f=(a:number)=>2*(1+Math.cos(a-base)),p=cartesian(f(t),t);
    return {title:"A cusp at the pole",formula:"r=2(1+\\"+(j?"sin":"cos")+"\\theta)",
      caption:"θ = "+angleText(i,6)+" · r ≈ "+fmt(f(t)),
      guide:"Move through the four axes in steps of π/6. Follow the curve into the pole and out again. The dashed line is the axis of symmetry.",
      hint:"At a minimum the radius and its derivative are both zero. Here the neighbouring rays approach the same direction, making a pointed cusp at the pole.",
      bridge:j?"r=0\\iff\\theta=3\\pi/2\\quad(0\\le\\theta<2\\pi)":"r=0\\iff\\theta=\\pi\\quad(0\\le\\theta<2\\pi)",
      report:"Radius = "+fmt(f(t))+". Cusp at "+(j?"3π/2.":"π.")+" Farthest point = "+pair(cartesian(4,base))+".",
      panel:polarPlot(p,bearing(p),{guides:[[cartesian(5,base+pi),cartesian(5,base)]],tracks:[trace(f)],marks:[[0,0],cartesian(4,base)]}),
      table:valuesTable("Radii on the coordinate axes",["Angle","Radius","Position"],[0,3,6,9].map(v=>{
        const a=v*pi/6;return [angleText(v,6),fmt(f(a)),pair(cartesian(f(a),a))];
      }))};
  }
  if(model==="fp1PolarThreshold"){
    const base=j?pi/2:0,hi=i<2?Math.acos(-i/2):pi,f=(a:number)=>i+2*Math.cos(a-base);
    const state=(c:number)=>c<2?"Two rays":c===2?"Cusp":"No contact";
    const guides:XY[][]=i>2?[]:(i===2?[1]:[-1,1]).map(s=>[[0,0],cartesian(7,base+s*hi)]);
    return {title:"Does the curve touch the pole?",formula:"r="+i+"+2\\"+(j?"sin":"cos")+"\\theta",
      caption:"Constant "+i+" · least r = "+Math.max(i-2,0),
      guide:"The dot marks the greatest radius. The dashed rays show how the curve approaches zero. Change the constant and compare two limiting rays, one cusp and no contact.",
      hint:"The unfiltered expression has minimum equal to the constant minus two. When that is negative retain only directions with a non-negative radius. Compare the two boundary angles.",
      bridge:j?"\\sin\\theta\\ge-\\tfrac{"+i+"}{2}":"\\cos\\theta\\ge-\\tfrac{"+i+"}{2}",
      report:state(i)+". Allowed radii from "+Math.max(i-2,0)+" to "+(i+2)+".",
      panel:polarPlot(cartesian(i+2,base),base,{unit:1.5,tracks:[trace(f,base-hi,base+hi)],guides}),
      table:valuesTable("Vary the constant c",["c","Least r","At O"],[1,2,3,4].map(c=>[String(c),String(Math.max(c-2,0)),state(c)]))};
  }
  if(model==="fp1PolarPetals"){
    const t=j?pi/(2*i):0;
    return {title:"One peak per positive interval",formula:"r=4\\"+(j?"sin":"cos")+"("+i+"\\theta)",
      caption:"Petals "+i+" · tip spacing "+angleText(2,i),
      guide:"Only non-negative radii are drawn. Each dot marks a tip. Count a petal straddling the initial ray only once. Switch to sine and track the green tip.",
      hint:"In a complete turn the angle inside the function runs through one cycle per unit of frequency. Each positive half-cycle traces one petal between successive zeros.",
      bridge:"\\text{Petal width}=\\frac{\\pi}{"+i+"}",
      report:"Petals = "+i+". First tip at "+angleText(j,2*i)+". Spacing = "+angleText(2,i)+".",
      panel:polarPlot(cartesian(4,t),t,petals(i,t)),
      table:valuesTable("Positive half-cycles",["Frequency","Width","Spacing"],[2,3,4,5,6].map(n=>[String(n),angleText(1,n),angleText(2,n)]))};
  }
  const a=i*pi/12,r=4*Math.sin(2*a),p=cartesian(r,a);
  return {title:"Which directions are admissible?",formula:j?"r=4\\lvert\\sin(2\\theta)\\rvert":"r=4\\sin(2\\theta)",
    caption:"θ = "+angleText(i)+" · r ≈ "+fmt(r),
    guide:"Trace the first petal in six steps of π/12. Now change the equation. Each formerly negative half-cycle gives a new positive petal.",
    hint:"The absolute value changes the rule on the excluded sectors. It does not follow from the convention that the radius must be non-negative.",
    bridge:j?"r(3\\pi/4)=4":"\\sin(3\\pi/2)=-1<0",
    report:"Petals = "+(j?4:2)+". At 3π/4: "+(j?"radius 4.":"no point.")+" At probe: "+fmt(r)+".",
    panel:polarPlot(p,bearing(p),petals(2,pi/4,!!j)),
    table:valuesTable("Test the diagonal rays",["Angle","Sine","Radius"],[1,3,5,7].map((v,n)=>{
      const h=n%2?-1:1;return [angleText(v,4),String(h),h>0||j?"4":"Excluded"];
    }))};
}
function lab(key:FP1PolarFamiliesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarFamilyTrial(key,v).report};
}
export const fp1PolarFamiliesLabs:Record<FP1PolarFamiliesModel,Activity>={
  fp1PolarDiameter:lab("fp1PolarDiameter","Turn a diameter",[["sixths",0,11,1],["Centre the circle at the pole",0,1,1],["View",0,2,1]],[
    "Rotate the ray by one sixth of π.","Identify the midpoint of the diameter.","Keep the geometric radius and move the centre."
  ]),
  fp1PolarCardioid:lab("fp1PolarCardioid","Follow a cardioid",[["sixths",0,11,1],["Turn the curve upwards",0,1,1],["View",0,2,1]],[
    "Compare the four axis rays.","Find the greatest radius.","Identify where the moving point reaches the cusp."
  ]),
  fp1PolarThreshold:lab("fp1PolarThreshold","Find the cusp threshold",[["constant",1,4,1],["Change cosine to sine",0,1,1],["View",0,2,1]],[
    "Start with a constant smaller than two.","Increase until the curve has a cusp.","Increase again and check for a gap around the pole."
  ]),
  fp1PolarPetals:lab("fp1PolarPetals","Count complete petals",[["frequency",2,6,1],["Change cosine to sine",0,1,1],["View",0,2,1]],[
    "Count only positive intervals.","Check the angle between neighbouring tips.","Find the rotation caused by the phase change."
  ]),
  fp1PolarAbsolute:lab("fp1PolarAbsolute","Restore the omitted sectors",[["twelfths",0,6,1],["Take the absolute value",0,1,1],["View",0,2,1]],[
    "Follow the first petal.","Compare the two graphs in the second quadrant.","Count the new tips created by the magnitude."
  ])
};
export const isFP1PolarFamiliesModel=(key:string):key is FP1PolarFamiliesModel=>Object.hasOwn(fp1PolarFamiliesLabs,key);
