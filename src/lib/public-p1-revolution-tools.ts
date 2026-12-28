import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";
import {camera,type Point3} from "./public-solid-view";

export type P1RevolutionModel="p1DiscSweep"|"p1AxisDistance"|"p1YRevolution"|"p1HollowRings"|"p1VolumeTarget";
type Fn=(z:number)=>number;
type Solid={axis:"x"|"y";name:string;lo:number;hi:number;near:Fn;far:Fn;primitive:Fn};
const zero=()=>0;
const solid=(axis:Solid["axis"],name:string,lo:number,hi:number,far:Fn,primitive:Fn,near:Fn=zero):Solid=>
  ({axis,name,lo,hi,near,far,primitive});
// Each primitive integrates the squared outer radius less the squared inner radius.
const cone=solid("x","y = x",0,3,z=>z,z=>z**3/3);
const cylinder=solid("x","y = 2",0,3,()=>2,z=>4*z);
const solids:Record<P1RevolutionModel,Solid[]>={
  p1DiscSweep:[cylinder,cone,solid("x","y = 2√x",0,4,z=>2*Math.sqrt(z),z=>2*z*z),
    solid("x","y = x²",0,2,z=>z*z,z=>z**5/5),solid("x","y = 3−x",0,3,z=>3-z,z=>-((3-z)**3)/3)],
  p1AxisDistance:[
    solid("x","y = −2x",0,2,z=>-2*z,z=>4*z**3/3),
    solid("x","y = x−1",0,3,z=>z-1,z=>(z-1)**3/3),
    solid("x","y = −√(3x+1)",0,1,z=>-Math.sqrt(3*z+1),z=>1.5*z*z+z),
    solid("x","y = x−2 and y = 1",0,2,()=>1,z=>z<=1?(8-(2-z)**3)/3:7/3+z-1,z=>z-2),
    solid("x","y = −3 and y = −1",0,2,()=>-3,z=>8*z,()=>-1)
  ],
  p1YRevolution:[
    solid("y","x = √y",0,4,Math.sqrt,z=>z*z/2),
    solid("y","x = 2y",0,2,z=>2*z,z=>4*z**3/3),
    solid("y","x = (y−1)/2",1,5,z=>(z-1)/2,z=>(z-1)**3/12),
    solid("y","x = y²",0,2,z=>z*z,z=>z**5/5),
    solid("y","x = √(9−y²)",0,3,z=>Math.sqrt(Math.max(0,9-z*z)),z=>9*z-z**3/3),
    solid("y","x = √y",1,4,Math.sqrt,z=>z*z/2)
  ],
  p1HollowRings:[
    solid("x","y = x+1 and y = x",0,3,z=>z+1,z=>z*z+z,z=>z),
    solid("x","y = 4−x² and y = 3",-1,1,z=>4-z*z,z=>7*z-8*z**3/3+z**5/5,()=>3),
    solid("x","y = 2x and y = x²",0,2,z=>2*z,z=>4*z**3/3-z**5/5,z=>z*z),
    solid("x","y = 3 and y = √x",0,9,()=>3,z=>9*z-z*z/2,Math.sqrt),
    solid("y","x = 4 and x = y²",0,2,()=>4,z=>16*z-z**5/5,z=>z*z)
  ],
  p1VolumeTarget:[
    solid("x","y = √x",0,6,Math.sqrt,z=>z*z/2),
    cylinder,cone,solid("y","x = √(2y)",0,6,z=>Math.sqrt(2*z),z=>z*z),
    solid("x","y = 3 and y = 1",0,6,()=>3,z=>8*z,()=>1)
  ]
};
export function band(shape:Solid,z:number){
  const u=shape.near(z),v=shape.far(z);
  // If the original strip reaches the axis, its rotation fills the centre.
  const outer=Math.max(Math.abs(u),Math.abs(v)),inner=u*v<=0?0:Math.min(Math.abs(u),Math.abs(v));
  return {outer,inner,area:outer**2-inner**2};
}
export const volumeLabel=(z:number)=>decimal(+z.toFixed(5));
const f=volumeLabel;
export function revolutionTrial(model:P1RevolutionModel,v:number[]){
  const [step,k,turn,style,view]=v;
  const shape=solids[model][k-1],{lo,hi,axis,name,primitive}=shape;
  const vertical=axis==="y",target=model==="p1VolumeTarget";
  const cut=lo+(hi-lo)*step/12,end=target?cut:hi;
  const {outer,inner,area}=band(shape,cut),volume=primitive(end)-primitive(lo);
  const angle=turn*30,caption=(target?"End ":"Slice ")+axis+" = "+f(cut);
  const title=name+" · "+axis+"-axis";
  const formula="V=\\pi\\int_{"+lo+"}^{"+end+"}(R^2-r^2)\\,d"+axis;
  const report="Outer "+f(outer)+". Inner "+f(inner)+". Area/π "+f(area)+". Volume/π "+f(volume)+".";
  const hint=target?"Move the end plane to change the solid. Compare accumulated volume with the area of the last slice.":
    model==="p1AxisDistance"?"Read the profile on both sides of the axis. A strip crossing the axis sweeps out a disc, even when neither edge is on the axis.":
    model==="p1HollowRings"?"Use the section view to compare two radii at the same input. Subtract the missing disc before integrating.":
    vertical?"A horizontal segment rotates about the y-axis. The distance to the axis is a horizontal distance and the thickness is measured in y.":
    "A vertical segment rotates about the x-axis. Compare the profile, its circular section and the solid made by all such sections.";
  return {step,k,turn,style,view,shape,lo,hi,vertical,target,cut,end,outer,inner,area,volume,angle,caption,title,formula,report,hint};
}

// A point at axial coordinate z and polar angle theta, centred for the orthographic camera.
export function orbit(vertical:boolean,z:number,r:number,theta:number):Point3{
  const u=r*Math.cos(theta),v=r*Math.sin(theta);
  return vertical?[u,z,v]:[z,u,v];
}
export function revolutionView(t:ReturnType<typeof revolutionTrial>){
  const {lo,end,vertical,angle,shape}=t;
  const centre=(lo+end)/2;
  const project=vertical?camera(22,angle+24):camera(angle+24,14);
  const sample=Array.from({length:25},(_,i)=>lo+(end-lo)*i/24);
  const rings=sample.map(z=>({z,...band(shape,z)}));
  const extent=Math.max(.1,...rings.map(({z,outer})=>Math.hypot(z-centre,outer)));
  const scale=92/extent;
  const screen=(z:number,r:number,theta:number)=>{
    const [x,y]=project(orbit(vertical,z-centre,r,theta));
    return (220+scale*x).toFixed(2)+","+(154-scale*y).toFixed(2);
  };
  const rim=(z:number,r:number)=>Array.from({length:44},(_,i)=>screen(z,r,i*Math.PI/22)).join(" ");
  const path=(z:number,r:number)=>"M"+rim(z,r)+"Z";
  return {rings,screen,rim,path,scale};
}
function lab(title:string,model:P1RevolutionModel,guide:Activity["guide"]):Activity{
  return {title,fields:[[model==="p1VolumeTarget"?"End in twelfths":"Slice in twelfths",0,12,1],
    ["Case",1,solids[model].length,1],["Turn in 30° steps",0,11,1],["View of solid",0,2,1],["Mode",0,2,1]],
    guide,result:v=>revolutionTrial(model,v).report};
}
export const p1RevolutionLabs:Record<P1RevolutionModel,Activity>={
  p1DiscSweep:lab("Turn a profile into discs","p1DiscSweep",[
    "Look at the profile and choose a vertical strip.","Switch to its circular section and check the radius.","Turn the model to inspect the full solid."
  ]),
  p1AxisDistance:lab("Measure distance from the axis","p1AxisDistance",[
    "Check whether the strip reaches the axis.","Compare the distances of both endpoints.","Decide whether a hole remains after a complete rotation."
  ]),
  p1YRevolution:lab("Use the vertical axis","p1YRevolution",[
    "Read x as a function of y.","Move a horizontal slice upwards.","Compare the resulting radius and section area."
  ]),
  p1HollowRings:lab("Inspect a washer","p1HollowRings",[
    "Find the outer and inner radii in the profile.","Measure the hole in the section view.","Turn the model and locate where the thickness changes."
  ]),
  p1VolumeTarget:lab("Build up a target volume","p1VolumeTarget",[
    "Choose the end of the interval.","Compare the last disc with the whole volume.","Change the end until the volume meets a target."
  ])
};
export const isP1RevolutionModel=(key:string):key is P1RevolutionModel=>Object.hasOwn(p1RevolutionLabs,key);
