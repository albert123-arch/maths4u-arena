import type {Activity} from "./public-activities";
import {angleText,cartesian,fmt,pair,pi,polarPlot,trace,type XY,type Radius} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarMixedModel="fp1PolarOblique"|"fp1PolarPeaks"|"fp1PolarTwin"|"fp1PolarConic"|"fp1PolarExcess";
const O:XY=[0,0];
function points(f:Radius,step:number,ns:number[]){
  return valuesTable("Polar and Cartesian readings",["Angle","Radius","Point"],ns.map(n=>{
    const t=pi*n/step;
    return [angleText(n,step),fmt(f(t)),pair(cartesian(f(t),t))];
  }));
}
export function polarMixedTrial(model:FP1PolarMixedModel,values:number[]):ProofTrial{
  const [i,j]=values,t=i*pi/12;
  if(model==="fp1PolarOblique"){
    const k=j?-1:1,u=k*t,f=(z:number)=>4*Math.cos(z)+k*2*Math.sin(z),p=cartesian(f(u),u),c:XY=[2,k];
    const [x,y]=p,dx=x-2,dy=y-k,h=Math.atan(k/2);
    return {title:"The arc and its centre",formula:"r=4\\cos\\theta"+(j?"-":"+")+"2\\sin\\theta",
      guide:"The solid arc lies between the horizontal and vertical rays on the side of the orange centre. The dashed curve continues the circle. The short line at the dot is perpendicular to the radius from the centre.",
      caption:"Angle "+angleText(k*i)+" · P "+pair(p),
      hint:"Multiply by r and complete two squares. The vector from the centre to P is a normal to the circle. Rotate it through a right angle to get a tangent direction.",
      bridge:"(x-2)^2+(y"+(j?"+":"-")+"1)^2=5",
      report:"Centre "+pair(c)+". Squared distance = "+fmt(dx*dx+dy*dy)+". Gradient "+(Math.abs(dy)<1e-8?"undefined":fmt(-dx/dy))+".",
      panel:polarPlot(p,u,{tracks:[trace(f,0,k*pi/2)],secondary:[trace(f,h-pi/2,h+pi/2)],marks:[c],guides:[[c,p],[[x-.45*dy,y+.45*dx],[x+.45*dy,y-.45*dx]]],arc:false}),
      table:points(f,12,[0,k*2,k*3,k*4,k*6])};
  }
  if(model==="fp1PolarPeaks"){
    const f=(z:number)=>3+Math.cos(2*z),p=cartesian(f(t),t),b=j?Math.asin(Math.sqrt(2/3)):0;
    const [x,y]=cartesian(f(b),b);
    return {title:"Distance from O or height?",formula:"r=3+\\cos(2\\theta)",
      guide:"Move the green point through the first quadrant. The two orange points mark the greatest radius, or the greatest height when the switch is on. The dashed line joins them.",
      caption:"Angle "+angleText(i)+" · height "+fmt(p[1]),
      hint:"Set u equal to sine of the angle and differentiate the cubic for the height. Check its endpoints. For the distance from O, maximise the radius directly.",
      bridge:"y=4u-2u^3,\\quad u=\\sin\\theta",
      report:(j?"Peak height ≈ "+fmt(y):"Largest radius = 4")+". Current radius ≈ "+fmt(f(t))+".",
      panel:polarPlot(p,t,{tracks:[trace(f)],marks:[[x,y],[-x,y]],guides:[[[-x,y],[x,y]]],projections:true,arc:false}),
      table:points(f,12,[0,2,3,4,6])};
  }
  if(model==="fp1PolarTwin"){
    const f=(z:number)=>4*Math.sqrt(Math.cos(2*z)<1e-12?0:Math.cos(2*z)),h=pi/4;
    const region=(a:number)=>[O,...trace(f,a-h,a+t,720)];
    const A=4*(1+Math.sin(2*t));
    return {title:"From one loop to two",formula:"r^2=16\\cos(2\\theta)",
      guide:"Only angles with a non-negative cosine of twice the angle give real radii. The first sweep starts at −π/4. Add a rotated copy to include the opposite loop.",
      caption:"Angle "+angleText(i)+" · radius "+fmt(f(t)),
      hint:"Both ends of the first loop give O. Multiplying by the squared radius converts the double angle to a difference of Cartesian squares. Recheck the angular restriction.",
      bridge:"(x^2+y^2)^2=16(x^2-y^2)",
      report:"Right sweep ≈ "+fmt(A)+". Shaded ≈ "+fmt((j+1)*A)+".",
      panel:polarPlot(cartesian(f(t),t),t,{tracks:[trace(f,-h,h)],secondary:j?[trace(f,pi-h,pi+h)]:[],
        regions:j?[region(0),region(pi)]:[region(0)],guides:[[cartesian(4,-h),O,cartesian(4,h)]],arc:false}),
      table:points(f,12,[-3,-2,0,2,3])};
  }
  if(model==="fp1PolarConic"){
    const k=j?-1:1,u=2*t,f=(z:number)=>4/(2+k*Math.cos(z)),p=cartesian(f(u),u),peak:XY=[-4*k/3,4/Math.sqrt(3)];
    return {title:"Check before squaring",formula:"r=\\frac4{2"+(j?"-":"+")+"\\cos\\theta}",
      guide:"Trace the upper arc. The dashed arc is its reflection below the axis. The orange point is the top of the ellipse. Test the sign of the expression for twice the radius.",
      caption:"Angle "+angleText(i,6)+" · P "+pair(p),
      hint:"Multiply by the denominator. Replace the horizontal projection by x and isolate twice the radius. The right side must be non-negative even after squaring.",
      bridge:"3x^2+4y^2"+(j?"-":"+")+"8x=16",
      report:"Twice the radius ≈ "+fmt(2*f(u))+". Right side ≈ "+fmt(4-k*p[0])+". Top "+pair(peak)+".",
      panel:polarPlot(p,u,{tracks:[trace(f,0,pi)],secondary:[trace(f,pi,2*pi)],marks:[peak],guides:[[[peak[0],0],peak]],arc:false}),
      table:points(f,6,[0,2,3,4,6])};
  }
  const a=1+j,u=2*t,f=(z:number)=>2+a*Math.sin(z),g=()=>2,base=2*a*(1-Math.cos(u)),shift=a*a*(u/4-Math.sin(2*u)/8);
  return {title:"Equal gaps, unequal areas",formula:"r=2+"+(j?"2":"")+"\\sin\\theta,\\quad r=2",
    guide:"With sine coefficient a, the two shaded strips use opposite angles of the same size. The upper strip lies outside the dashed circle. The lower strip lies inside it. Compare their areas.",
    caption:"Angle "+angleText(i,6)+" · gap "+fmt(a*Math.sin(u)),
    hint:"Squaring the two radii keeps the same linear sine contribution to both areas but opposite signs for the sine-squared term. Subtract the two integrals.",
    bridge:"A_+-A_-=a^2\\int_0^t\\sin^2 u\\,du",
    report:"Upper ≈ "+fmt(base+shift)+". Lower ≈ "+fmt(base-shift)+". Difference ≈ "+fmt(2*shift)+".",
    panel:polarPlot(cartesian(f(u),u),u,{tracks:[trace(f)],secondary:[trace(g)],marks:[cartesian(f(-u),-u)],arc:false,
      regions:[[...trace(f,0,u,480),...trace(g,u,0,480)],[...trace(g,0,-u,480),...trace(f,-u,0,480)]]}),
    table:valuesTable("Compare the solid radii",["Angle","Above","Below"],[0,1,3,5,6].map(n=>[angleText(n,6),fmt(f(n*pi/6)),fmt(f(-n*pi/6))]))};
}
function lab(key:FP1PolarMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarMixedTrial(key,v).report};
}
export const fp1PolarMixedLabs:Record<FP1PolarMixedModel,Activity>={
  fp1PolarOblique:lab("fp1PolarOblique","From a polar arc to a circle",[["twelfths",0,6,1],["Reflect in the x-axis",0,1,1],["View",0,2,1]],[
    "Read two intercepts.","Compare the moving point with the centre.","Use the centre to predict a tangent."
  ]),
  fp1PolarPeaks:lab("fp1PolarPeaks","Compare reach and height",[["twelfths",0,6,1],["Emphasise the highest points",0,1,1],["View",0,2,1]],[
    "Locate the largest radius.","Project each point onto the vertical axis.","Find both horizontal tangents at maximum height."
  ]),
  fp1PolarTwin:lab("fp1PolarTwin","Test a restricted double loop",[["twelfths",-3,3,1],["Add the left loop",0,1,1],["View",0,2,1]],[
    "Check where the squared radius is positive.","Track the return to O.","Find the area gained by reflection."
  ]),
  fp1PolarConic:lab("fp1PolarConic","Verify a Cartesian equation",[["sixths",0,6,1],["Reflect in the y-axis",0,1,1],["View",0,2,1]],[
    "Compare the intercepts.","Test the rearranged equation before squaring.","Locate the highest point."
  ]),
  fp1PolarExcess:lab("fp1PolarExcess","Balance two curved regions",[["sixths",0,6,1],["Increase the sine coefficient",0,1,1],["View",0,2,1]],[
    "Locate the crossings.","Compare the two radial differences.","Measure the accumulated areas."
  ])
};
export const isFP1PolarMixedModel=(key:string):key is FP1PolarMixedModel=>Object.hasOwn(fp1PolarMixedLabs,key);
