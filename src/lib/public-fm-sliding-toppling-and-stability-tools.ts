import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

type Setup={
  b:number;W:number;G:number;H:number;mu:number;h:number;X:number;Y:number;
  gradient:number;slide:number;tipLoad:number;units:string;
};
function support(data:Setup,control:string,guide:string,tip:string,formula:string){
  const {b,W,G,H,mu,X,Y,h,gradient,slide,tipLoad,units}=data;
  const angle=Math.atan(gradient);
  const normal=W*Math.cos(angle)-Y;
  const friction=W*Math.sin(angle)-X;
  const x=(W*(G*Math.cos(angle)-H*Math.sin(angle))+h*X)/normal;
  const margin=Math.min(x,2*b-x),reserve=mu*normal-Math.abs(friction);
  const state=(v:number)=>v< -1e-8?"Failed":v<1e-8?"At limit":"Inside";
  const base=state(margin),grip=state(reserve);
  const first=Math.abs(slide-tipLoad)<1e-8?"Simultaneous":slide<tipLoad?"Sliding":"Toppling";
  const report="Required x = "+f(x)+" m. Base: "+base+". Friction: "+grip+". First limit: "+first+".";
  return {...data,normal,friction,angle,x,margin,reserve,base,grip,first,report,control,guide,tip,formula,
    columns:["Test","Needed","Allowed"],caption:"Static balance and first limit",
    rows:[["x (m)",f(x),"0 to "+f(2*b)],["Normal (N)",f(normal),"≥ 0"],
      ["Friction (N)",f(Math.abs(friction)),"≤ "+f(mu*normal)],["Slide",f(slide),units],["Tip",f(tipLoad),units]]};
}

function offset(P:number,G:number,h:number){
  const edge=P<0?G:4-G;
  return support({b:2,G,W:120,H:3,mu:.75,h,X:P,Y:0,gradient:0,slide:90,tipLoad:120*edge/h,units:"N in chosen direction"},
    "Signed push = "+P+" N",
    "A 120 N stand is 4 m wide. Its centre is "+G+" m from the left edge. Apply a signed horizontal force "+h+" m high. Right is positive. The coefficient is 0.75. At zero force the thresholds refer to a push right.",
    "The ring marks the required contact point, even beyond the support. Compare equal and opposite pushes.",
    "120x=120("+G+")+"+h+"P");
}

function push(P:number,h:number,mu:number,b=2,design=false){
  return support({b,G:b,W:100,H:3,mu,h,X:P,Y:0,gradient:0,slide:100*mu,tipLoad:100*b/h,units:"N"},
    design?"Half-width = "+f(b)+" m":"Horizontal force = "+P+" N",
    "A symmetric 100 N cabinet is "+f(2*b)+" m wide. A horizontal force acts to the right "+h+" m above the floor. The coefficient is "+mu+". "+
    (design?"Set the force to the sliding threshold of "+P+" N. Vary the base until both limits coincide.":"Increase the push. Predict which limit is reached first."),
    "At the right edge the moment of the push about that edge equals the restoring moment of the weight.",
    "P_{\\rm slide}=100\\mu,\\quad P_{\\rm tip}=100b/h");
}

function tilt(gradient:number,H:number,mu:number){
  return support({b:2,G:2,W:100,H,mu,h:0,X:0,Y:0,gradient,slide:mu,tipLoad:2/H,units:"gradient"},
    "Gradient = "+f(gradient),
    "A 100 N symmetric block has a 4 m base. Its centre is "+H+" m above the base measured perpendicular to it. The coefficient is "+mu+". Increase the slope and watch the vertical through the centre.",
    "Measure x uphill from the downhill edge. The vertical intersects that edge when the gradient equals the half-width divided by the height of the centre.",
    "x=2-"+H+"\\tan\\alpha,\\quad \\lvert F\\rvert/N=\\tan\\alpha");
}

function inclined(T:number,v:number,mu:number){
  return support({b:2,G:2,W:120,H:2,mu,h:4,X:.8*T,Y:v*T,gradient:0,
    slide:120*mu/(.8+mu*v),tipLoad:240/(3.2+4*v),units:"N"},
    "Force = "+T+" N",
    "A symmetric 120 N square section is 4 m wide. A force at the top left acts right and "+(v>0?"up":"down")+" with components in magnitude ratio 4 to 3. The coefficient is "+mu+".",
    "The vertical component acts through the left corner line. It changes the normal and has a 4 m arm about the right edge.",
    "N=120"+(v>0?"-":"+")+"0.6T,\\quad Nx=240+3.2T");
}

export type FMStabilityModel="fmStabilityOffset"|"fmStabilityPush"|"fmStabilitySlope"|"fmStabilityAngle"|"fmStabilityDesign";
export function supportTrial(model:FMStabilityModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmStabilityOffset")return offset(10*(values[0]-8),i?3:1,j?6:3);
  if(model==="fmStabilityPush")return push(10*values[0],i?4:2,j?.8:.4);
  if(model==="fmStabilitySlope")return tilt(values[0]/16,i?4:2,j?.75:.5);
  if(model==="fmStabilityAngle")return inclined(10*values[0],i?-.6:.6,j?.8:.4);
  return push(j?75:50,i?6:4,j?.75:.5,1+values[0]/4,true);
}

const lab=storyLabs(supportTrial,"Loading step");
export const fmStabilityLabs={
  fmStabilityOffset:lab("fmStabilityOffset","Trace a moving contact","Shift centre to 3 m","Apply at height 6 m"),
  fmStabilityPush:lab("fmStabilityPush","Race the two limits","Raise push to 4 m","Use coefficient 0.8"),
  fmStabilitySlope:lab("fmStabilitySlope","Tilt a block","Raise centre to 4 m","Use coefficient 0.75"),
  fmStabilityAngle:lab("fmStabilityAngle","Lift or press at a corner","Push down and right","Use coefficient 0.8"),
  fmStabilityDesign:lab("fmStabilityDesign","Design a base","Move force to 6 m","Use coefficient 0.75")
};
export const isFMStabilityModel=(key:string):key is FMStabilityModel=>Object.hasOwn(fmStabilityLabs,key);
