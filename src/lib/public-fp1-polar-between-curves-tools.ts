import type {Activity} from "./public-activities";
import {angleText,cartesian,fmt,pi,polarPlot,trace,type XY,type Radius} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarBetweenModel="fp1PolarRing"|"fp1PolarCrescent"|"fp1PolarLens"|"fp1PolarChord"|"fp1PolarEnvelope";
const origin:XY=[0,0];
function band(f:Radius,g:Radius,a:number,b:number){return [...trace(f,a,b,360),...trace(g,b,a,360)]}
function read(f:Radius,g:Radius,a:number){
  return {point:cartesian(f(a),a),edge:cartesian(g(a),a),
    caption:"Outer "+fmt(f(a))+" · inner "+fmt(g(a))};
}
function slices(f:Radius,g:Radius,angles:number[],den=12){
  return valuesTable("Radial interval in the shading",["Angle","Inner","Outer"],angles.map(n=>{
    const t=n*pi/den;
    return [angleText(n,den),fmt(g(t)),fmt(f(t))];
  }));
}
export function polarBetweenTrial(model:FP1PolarBetweenModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarRing"){
    const R=4,r=1+2*j,t=i*pi/6,f=()=>R,g=()=>r,{point,edge,caption}=read(f,g,t);
    return {title:"Two sectors, one angle",formula:""+r+"\\le r\\le4,\\quad 0\\le\\theta\\le "+angleText(i,6,true),
      guide:"The green boundary is the outside of the ring. The dashed circle removes the hole. Turn the spoke, then enlarge the hole without changing the angle.",
      caption,hint:"Subtract the areas of two sectors with the same angle. Squaring the radial thickness would lose the effect of distance from O.",
      bridge:"A=\\tfrac12(16-"+r*r+")t",
      report:"Area = "+angleText((16-r*r)*i,12)+". Disc fraction ≈ "+fmt((16-r*r)*i/192)+".",
      panel:polarPlot(point,t,{arc:false,tracks:[trace(f)],secondary:[trace(g)],regions:[band(f,g,0,t)],guides:[[edge,point],[[r,0],[R,0]]],marks:[edge]}),
      table:valuesTable("Equal sweeps",["Angle","Removed","Left"],[1,3,6,12].map(n=>[angleText(n,6),angleText(r*r*n,12),angleText((16-r*r)*n,12)]))};
  }
  if(model==="fp1PolarCrescent"){
    const d=j?4:3,h=pi/d,t=i*h/6,r=j?2*Math.SQRT2:2,f=(z:number)=>4*Math.cos(z),g=()=>r;
    const {point,edge,caption}=read(f,g,t),area=(8-r*r)*t+4*Math.sin(2*t);
    return {title:"Outside the dashed circle",formula:"r=4\\cos\\theta,\\quad r="+(j?"2\\sqrt2":"2"),
      guide:"Turn both rays away from the positive axis towards the orange crossings. The shaded points are inside the solid circle and outside the dashed one.",
      caption,hint:"The cosine decreases as you turn upwards. Stop when both radii agree. The double-angle identity simplifies the square of the cosine.",
      bridge:"A(t)=\\int_0^t (16\\cos^2u-"+(j?8:4)+")\\,du",
      report:"Half-angle = "+angleText(i,6*d)+". Limit = "+angleText(1,d)+". Area ≈ "+fmt(area)+".",
      panel:polarPlot(point,t,{tracks:[trace(f,-pi/2,pi/2)],secondary:[trace(g)],regions:[band(f,g,-t,t)],
        marks:[cartesian(r,h),cartesian(r,-h)],guides:[[edge,point],[cartesian(r,-t),cartesian(f(t),-t)]],arc:false}),
      table:slices(f,g,[0,2,4,6],6*d)};
  }
  if(model==="fp1PolarLens"){
    const k=j?2:4,t=i*pi/12,f=(z:number)=>k*Math.cos(z),g=(z:number)=>k*Math.sin(z),low=(z:number)=>Math.min(f(z),g(z));
    const A=(4*t+(i<=3?-2*Math.sin(2*t):2*Math.sin(2*t)-4))*(k/4)**2;
    return {title:"Inside both discs",formula:"r="+k+"\\cos\\theta,\\quad r="+k+"\\sin\\theta",
      guide:"Start at O. Stop at the first arc on each ray. The solid and dashed boundaries exchange roles at the orange point. The other shared point is O.",
      caption:"Angle "+angleText(i)+" · outer "+fmt(low(t)),
      hint:"Up to π/4 the sine is smaller. Above π/4 the cosine is smaller. Reflect in the diagonal to compare the two pieces of the lens.",
      bridge:"r_{\\rm out}="+k+"\\min(\\sin\\theta,\\cos\\theta)",
      report:(i<3?"Sine boundary.":i===3?"Switch here.":"Cosine boundary.")+" Area ≈ "+fmt(A)+".",
      panel:polarPlot(cartesian(low(t),t),t,{tracks:[trace(f,0,pi/2)],secondary:[trace(g,0,pi/2)],regions:[[origin,...trace(low,0,t,360)]],
        guides:[[origin,[k/2,k/2]]],marks:[[k/2,k/2]],arc:false}),
      table:valuesTable("Compare candidate radii",["Angle","Cosine","Sine"],[0,2,3,4,6].map(n=>[angleText(n),fmt(f(n*pi/12)),fmt(g(n*pi/12))]))};
  }
  if(model==="fp1PolarChord"){
    const mid=j?pi/2:0,t=i*pi/12,a=mid-t,b=mid+t,f=()=>4,g=(z:number)=>2/Math.cos(z-mid),{point,edge,caption}=read(f,g,b);
    const L=mid-pi/3,H=mid+pi/3,P=cartesian(4,L),Q=cartesian(4,H);
    return {title:"Between a chord and an arc",formula:"r=4,\\quad "+(j?"y":"x")+"=2",
      guide:"The dashed chord is the inner boundary. Sweep equally on both sides of its perpendicular bisector. The orange endpoints mark the greatest possible sweep.",
      caption,hint:"Measure u from the normal to the chord. The inner radius has projection two along this normal. Integrate the square of secant using tangent.",
      bridge:"A(t)=\\int_0^t(16-4\\sec^2 u)\\,du",
      report:"Half-angle = "+angleText(i)+". Area ≈ "+fmt(16*t-4*Math.tan(t))+".",
      panel:polarPlot(point,b,{tracks:[trace(f)],secondary:[[P,Q]],marks:[P,Q],guides:[[edge,point],[cartesian(g(a),a),cartesian(4,a)]],
        regions:[band(f,g,a,b)],arc:false}),
      table:slices(f,g,[-4,-2,0,2,4].map(n=>n+6*j))};
  }
  const f=(z:number)=>2*(1+Math.cos(z)),g=(z:number)=>2*(1-Math.cos(z)),h=(z:number)=>j?Math.max(f(z),g(z)):Math.min(f(z),g(z));
  const t=i*pi/6,B=i<=3?Math.sin(t):i<=9?2-Math.sin(t):4+Math.sin(t),area=3*t+Math.sin(2*t)/2+(j?4:-4)*B;
  return {title:"Two opposite cardioids",formula:"r=2(1\\pm\\cos\\theta)",
    guide:"The solid curve uses the plus sign. Sweep from angle zero. Follow the nearer boundary to stay inside both curves or the farther boundary to include either interior.",
    caption:"Angle "+angleText(i,6)+" · outer "+fmt(h(t)),
    hint:"Switch at the vertical rays. In each quadrant the two regions start at the pole. Check the union plus the overlap against the sum of both individual areas.",
    bridge:"r_{\\rm out}=2(1"+(j?"+":"-")+"\\lvert\\cos\\theta\\rvert)",
    report:(j?"Union.":"Overlap.")+" Area ≈ "+fmt(area)+".",
    panel:polarPlot(cartesian(h(t),t),t,{tracks:[trace(f)],secondary:[trace(g)],marks:[[0,2],[0,-2]],regions:[[origin,...trace(h,0,t,720)]],arc:false}),
    table:slices(h,()=>0,[0,2,3,4,6],6)};
}
function lab(key:FP1PolarBetweenModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarBetweenTrial(key,v).report};
}
export const fp1PolarBetweenLabs:Record<FP1PolarBetweenModel,Activity>={
  fp1PolarRing:lab("fp1PolarRing","Measure the ring sector",[["sixths",1,12,1],["Enlarge the hole",0,1,1],["View",0,2,1]],[
    "Turn the outer point.","Estimate the shaded fraction of a disc.","Change the inner radius and test the area formula."
  ]),
  fp1PolarCrescent:lab("fp1PolarCrescent","Stop at both crossings",[["steps",0,6,1],["Set the fixed radius to 2√2",0,1,1],["View",0,2,1]],[
    "Equate the radii.","Sweep in both directions.","Compare full widths when the fixed radius changes."
  ]),
  fp1PolarLens:lab("fp1PolarLens","Split an overlap",[["twelfths",0,6,1],["Halve both diameters",0,1,1],["View",0,2,1]],[
    "Choose the nearer arc.","Move through the change of boundary.","Check the scale of the overlap."
  ]),
  fp1PolarChord:lab("fp1PolarChord","Cut off a circular segment",[["twelfths of π",0,4,1],["Cut above a horizontal chord",0,1,1],["View",0,2,1]],[
    "Write the line in polar form.","Compare the radial bounds.","Stop where the chord meets the arc."
  ]),
  fp1PolarEnvelope:lab("fp1PolarEnvelope","Follow a changing boundary",[["sixths",0,12,1],["Shade the union",0,1,1],["View",0,2,1]],[
    "Follow the closer curve.","Compare the union with the common part.","Sweep through four quadrants."
  ])
};
export const isFP1PolarBetweenModel=(key:string):key is FP1PolarBetweenModel=>Object.hasOwn(fp1PolarBetweenLabs,key);
