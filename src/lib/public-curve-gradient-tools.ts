import type {Activity} from "./public-activities";

export type GradientModel="tgAlign"|"tgSecant"|"tgRate";
export const curves=[
  {name:"y = 0.5x²",at:(x:number)=>x*x/2,slope:(x:number)=>x},
  {name:"y = 4 − 0.5x²",at:(x:number)=>4-x*x/2,slope:(x:number)=>-x},
  {name:"y = 0.25x³",at:(x:number)=>x**3/4,slope:(x:number)=>3*x*x/4},
  {name:"y = x² − 4x + 3",at:(x:number)=>x*x-4*x+3,slope:(x:number)=>2*x-4}
];
const axes=[
  {name:"Trail",input:"Distance (km)",output:"Height (m)",units:"m/km",at:(t:number)=>400-10*(t-4)**2,slope:(t:number)=>80-20*t},
  {name:"Plant",input:"Time (weeks)",output:"Height (cm)",units:"cm/week",at:(t:number)=>10+12*t-t*t/2,slope:(t:number)=>12-t},
  {name:"Village",input:"Time (years)",output:"Population",units:"people/year",at:(t:number)=>1200+20*t+5*t*t,slope:(t:number)=>20+10*t},
  {name:"Trolley",input:"Time (s)",output:"Distance (m)",units:"m/s",at:(t:number)=>t*t/2+2*t,slope:(t:number)=>t+2}
];
export const short=(x:number)=>Number(x.toFixed(5));
export function gradientData(model:GradientModel,v:number[]){
  const [id,t,n]=v,context=model==="tgRate",secant=model==="tgSecant";
  const profile=context?axes[id-1]:null,rule=profile??curves[id-1],at=rule.at;
  const y=at(t),target=rule.slope(t)+0,width=context?n:v[3];
  const m=context?target:secant?(at(t+n)-y)/n:v[4]?target:n;
  const left=secant?t:context?Math.max(0,t-width):t-width;
  const right=secant?t+n:context?Math.min(8,t+width):t+width;
  const line=(x:number)=>y+(x-t)*m,run=right-left,rise=line(right)-line(left);
  return {profile,at,title:rule.name,t,y,m,target,left,right,line,run,rise};
}
function report(model:GradientModel,v:number[]){
  const p=gradientData(model,v);
  if(model==="tgSecant")return "Chord "+short(p.m)+" · tangent "+short(p.target);
  const result="Tangent gradient "+short(p.target);
  if(p.profile)return result+" "+p.profile.units;
  return result+" · "+(p.m===p.target?"aligned":p.m>p.target?"reduce the slope":"increase the slope");
}
export const gradientLabs:Record<GradientModel,Activity>={
  tgAlign:{
    title:"Align a line at a point",
    fields:[["Curve",1,4,1],["Contact x",-3,3,0.5],["Trial slope",-10,10,0.0625],["Half-width",0.5,3,0.5],["Fit tangent",0,1,1],["Show triangle",0,1,1]],
    guide:["The dashed line pivots through the marked point. Adjust its slope until it follows the local direction of the solid curve.","Fit the tangent to compare. Use the triangle to read two points on the line. Switch off the fit to try again. The axes may have different scales.","Why does changing the size of a triangle on one straight line leave its gradient unchanged?"],
    result:v=>report("tgAlign",v)
  },
  tgSecant:{
    title:"Move the second point closer",
    fields:[["Curve",1,4,1],["Fixed x",-3,3,0.5],["Horizontal step",0.25,3,0.25],["Show tangent",0,1,1]],
    guide:["A chord joins two distinct points on the curve. Its gradient measures the average change between them.","Keep the first point fixed and shrink the positive step. Compare the dashed chord with the tangent drawn through the first point. Readings use up to five decimal places.","Why is a zero step unsuitable for the rise divided by run calculation?"],
    result:v=>report("tgSecant",v)
  },
  tgRate:{
    title:"Read a rate with units",
    fields:[["Context",1,4,1],["Input",1,7,0.5],["Reach each side",1,4,1],["Show triangle",0,1,1]],
    guide:["Read the horizontal and vertical units above the graph. The dashed line is tangent at the marked input.","Show the triangle. Divide the signed change in the vertical quantity by the change in the horizontal quantity. The triangle stays inside the horizontal window.","How does the unit of the gradient change between a trail profile and a distance–time graph?"],
    result:v=>report("tgRate",v)
  }
};
export const isGradientModel=(m:string):m is GradientModel=>Object.hasOwn(gradientLabs,m);
