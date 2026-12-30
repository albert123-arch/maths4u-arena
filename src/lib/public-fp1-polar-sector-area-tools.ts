import type {Activity} from "./public-activities";
import {angleText,cartesian,fmt,pi,polarPlot,trace,type XY,type Radius} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarSectorModel="fp1SectorRays"|"fp1SectorSlices"|"fp1SectorCircle"|"fp1SectorPetal"|"fp1SectorHeart";
const O:XY=[0,0];
function sweep(f:Radius,lo:number,hi:number){return [O,...trace(f,lo,hi,320)]}
function totals(f:Radius,A:Radius,d:number,indices:number[]){
  return valuesTable("Cumulative area from zero",["Angle","Radius","Area"],indices.map(n=>{
    const t=n*pi/d;
    return [angleText(n,d),fmt(f(t)),fmt(A(t))];
  }));
}
export function polarSectorTrial(model:FP1PolarSectorModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1SectorRays"){
    const R=j?4:2,f=()=>R,lo=pi/6,t=(i+1)*pi/6;
    return {title:"A sector away from the axis",formula:"r="+R+",\\quad \\alpha=\\pi/6",
      guide:"Count steps of π/6 from the fixed orange point. The green ray ends the shaded sweep. Measure the angle between the rays along the shading.",
      caption:"End "+angleText(i+1,6)+" · width "+angleText(i,6),
      hint:"Use radians. Subtract the starting angle before multiplying by half the square of the radius. Doubling that radius makes four copies of the area.",
      bridge:"A=\\tfrac12 R^2(\\beta-\\alpha)",
      report:"Width = "+angleText(i,6)+". Area = "+angleText(R*R*i,12)+".",
      panel:polarPlot(cartesian(R,t),t,{tracks:[trace(f)],marks:[cartesian(R,lo)],guides:[[O,cartesian(R,lo)]],regions:[sweep(f,lo,t)],arc:false}),
      table:valuesTable("Widths for this radius",["End","Width","Area"],[1,2,3,6,9].map(n=>[angleText(n+1,6),angleText(n,6),angleText(n*R*R,12)]))};
  }
  if(model==="fp1SectorSlices"){
    const k=j?2:1,f=(t:number)=>k*t,step=2/i;
    const slices=Array.from({length:i},(_,n)=>{
      const a=n*step,b=a+step,r=f((a+b)/2);
      return {region:sweep(()=>r,a,b),point:cartesian(r,(a+b)/2),area:r*r*step/2};
    });
    const total=slices.reduce((v,z)=>v+z.area,0),exact=4*k*k/3;
    return {title:"Sectors under a spiral",formula:"r="+(j?"2":"")+"\\theta,\\quad 0\\le\\theta\\le 2",
      guide:"A sector uses the spiral radius at the middle of its interval. The small orange dots show these midpoints on the curve. Watch the stepped outline approach the spiral.",
      caption:i+" equal "+(i===1?"slice":"slices")+" · width "+fmt(step)+" rad",
      hint:"Each slice contributes half its angle times its squared midpoint radius. As the largest width tends to zero, the sum approaches the integral.",
      bridge:"A=\\tfrac12\\int_0^2 "+(j?"4":"")+"\\theta^2\\,d\\theta",
      report:"Estimate ≈ "+fmt(total)+". Exact = "+(j?"16":"4")+"/3. Shortfall ≈ "+fmt(exact-total)+".",
      panel:polarPlot(cartesian(f(2),2),2,{unit:j?1:0.5,tracks:[trace(f,0,2)],regions:slices.map(q=>q.region),
        secondary:slices.map(q=>[...q.region,O]),marks:slices.map(q=>q.point),arc:false}),
      table:valuesTable("Midpoint estimates",["Slices","Estimate","Error"],[1,2,4,8].map(n=>[String(n),fmt(exact-k*k/(3*n*n)),fmt(k*k/(3*n*n))]))};
  }
  const t=i*pi/12;
  if(model==="fp1SectorCircle"){
    const f=(z:number)=>4*(j?Math.sin(z):Math.cos(z)),A=(z:number)=>4*z+(j?-2:2)*Math.sin(2*z);
    return {title:"How far round the circle?",formula:"r=4\\"+(j?"sin":"cos")+"\\theta",
      guide:"The solid arc runs from angle zero to π/2. The dashed arc completes the circle. Sweep a ray through the solid arc and compare the area with a disc of radius two.",
      caption:"Angle "+angleText(i)+" · radius "+fmt(f(t)),
      hint:"Squaring the radius gives a double angle. A quarter turn of the ray covers half this disc because the pole is on its circumference.",
      bridge:"A(t)=4t"+(j?"-":"+")+"2\\sin(2t)",report:"Area ≈ "+fmt(A(t))+". Disc fraction ≈ "+fmt(A(t)/(4*pi))+".",
      panel:polarPlot(cartesian(f(t),t),t,{tracks:[trace(f,0,pi/2)],secondary:[trace(f,j?pi/2:-pi/2,j?pi:0)],regions:[sweep(f,0,t)],arc:false}),
      table:totals(f,A,12,[0,2,3,4,6])};
  }
  if(model==="fp1SectorPetal"){
    const f=(z:number)=>4*Math.sin(2*z),A=(z:number)=>(1+j)*(4*z-Math.sin(4*z));
    return {title:"One petal or a pair?",formula:"r=4\\sin(2\\theta),\\quad r\\ge0",
      guide:"The first petal runs from zero to π/2. The opposite petal starts at π. The two gaps in a full turn would require a negative radius.",
      caption:"First sweep "+angleText(i)+" · petals "+(j+1),
      hint:"Consecutive zeros are π/2 apart. At the tip the radius is four and the first petal is half shaded. The second valid interval is a rotation by π.",
      bridge:"A_1(t)=4t-\\sin(4t)",report:"One sweep ≈ "+fmt(4*t-Math.sin(4*t))+". Total ≈ "+fmt(A(t))+".",
      panel:polarPlot(cartesian(f(t),t),t,{tracks:[trace(f,0,pi/2)],secondary:[trace(f,pi,3*pi/2)],
        regions:j?[sweep(f,0,t),sweep(f,pi,pi+t)]:[sweep(f,0,t)],arc:false}),
      table:totals(f,A,12,[0,2,3,4,6])};
  }
  const z=2*t,sign=j?-1:1,f=(u:number)=>2*(1+sign*Math.cos(u)),A=(u:number)=>3*u+4*sign*Math.sin(u)+Math.sin(2*u)/2;
  return {title:"Sweep a cardioid once",formula:"r=2(1"+(j?"-":"+")+"\\cos\\theta)",
    guide:"Each step turns the ray through π/6. The solid boundary is the whole cardioid. Switch the sign to reflect the shape in the vertical axis.",
    caption:"Angle "+angleText(i,6)+" · radius "+fmt(f(z)),
    hint:"Expand the square before reducing the squared cosine. The linear cosine changes the quarter-turn area, but its integral vanishes over a half turn.",
    bridge:"A(t)=3t"+(j?"-":"+")+"4\\sin t+\\tfrac12\\sin(2t)",report:"Area ≈ "+fmt(A(z))+". Fraction ≈ "+fmt(A(z)/(6*pi))+".",
    panel:polarPlot(cartesian(f(z),z),z,{tracks:[trace(f)],regions:[sweep(f,0,z)],arc:false}),
    table:totals(f,A,6,[0,3,6,9,12])};
}
function lab(key:FP1PolarSectorModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarSectorTrial(key,v).report};
}
export const fp1PolarSectorLabs:Record<FP1PolarSectorModel,Activity>={
  fp1SectorRays:lab("fp1SectorRays","Set two sector rays",[["sixths",1,10,1],["Double the radius",0,1,1],["View",0,2,1]],[
    "Read the starting angle.","Move the second ray.","Double the radius and compare the area."
  ]),
  fp1SectorSlices:lab("fp1SectorSlices","Refine the sector estimate",[["slices",1,8,1],["Use twice the radius",0,1,1],["View",0,2,1]],[
    "Choose a slice count.","Compare the midpoints with the spiral.","Compare the estimates after doubling the count."
  ]),
  fp1SectorCircle:lab("fp1SectorCircle","Sweep an offset circle",[["twelfths",0,6,1],["Switch to the sine circle",0,1,1],["View",0,2,1]],[
    "Sweep from the positive axis.","Compare two quarter turns.","Check a half-sweep using the Cartesian radius."
  ]),
  fp1SectorPetal:lab("fp1SectorPetal","Trace a complete petal",[["twelfths",0,6,1],["Include the opposite petal",0,1,1],["View",0,2,1]],[
    "Find two consecutive zeros.","Follow the boundary back to O.","Check which other angles have positive radius."
  ]),
  fp1SectorHeart:lab("fp1SectorHeart","Accumulate cardioid area",[["sixths",0,12,1],["Reverse the cosine sign",0,1,1],["View",0,2,1]],[
    "Shade through a quarter turn.","Switch the sign.","Compare the totals at half and full turns."
  ])
};
export const isFP1PolarSectorModel=(key:string):key is FP1PolarSectorModel=>Object.hasOwn(fp1PolarSectorLabs,key);
