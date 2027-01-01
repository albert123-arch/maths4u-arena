import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function link(x:number,y:number,l:number,k:number,spring=false){
  const L=Math.hypot(x,y),force=k*(spring?L-l:Math.max(0,L-l));
  return {x,y,l,L,k,spring,force,Fx:force*x/L,Fy:force*y/L};
}
function system(kind:"pair"|"rail"|"top"|"middle"|"unequal",n:number,i:number,j:number){
  const pair=kind==="pair",rail=kind==="rail",top=kind==="top",middle=kind==="middle";
  const parallel=pair&&!!i,load=n+4,k1=20,k2=j?40:30;
  const K=parallel?k1+k2:1/(1/k1+1/k2);
  const deformation=load/K;
  const u=1+n/4,drop=n/2,span=i?4:3,rest=j?5:4,shift=(n-8)/8;
  const a=pair?link(-1-(parallel?deformation:load/k1),0,1,k1,true):
    rail?link(-u,0,2,10,!!i):top?link(0,u,2,20):
    middle?link(-span,drop,rest,40/rest):link(-4-shift,3,4,15);
  const b=pair?link(-1-(parallel?deformation:load/k2),0,1,k2,true):
    rail?link(6-u,0,2,j?20:10,!!i):top?link(0,u-6,2,j?20:10):
    middle?link(span,drop,rest,40/rest):link(3-shift,4,j?4.5:4,(i?40:80)/(j?4.5:4));
  const weight=top?(i?20:10):0;
  const rx=a.Fx+b.Fx,ry=a.Fy+b.Fy-weight;
  const label=pair?"Pull = "+load+" N":rail?"From left = "+f(u)+" m":top?"Below top = "+f(u)+" m":middle?"Sag = "+f(drop)+" m":"Offset = "+f(shift)+" m";
  const title=pair?(parallel?"Parallel springs":"Springs in series"):rail?"Opposing anchors":top?"A vertical pair":middle?"Tied at the midpoint":"Unequal supports";
  const guide=pair?"Two 1 m springs with stiffnesses 20 and "+k2+" N/m. "+(parallel?"A guided end plate imposes equal extensions.":"The join is light. Pull the free end."):
    rail?"Anchors 6 m apart. Each "+(i?"spring":"string")+" is naturally 2 m long. Stiffnesses 10 and "+b.k+" N/m from left to right. Right is positive.":
    top?"Vertical anchors 6 m apart. Each string is naturally 2 m long. Stiffnesses 20 and "+b.k+" N/m from top to bottom. Weight "+weight+" N. Up is positive.":
    middle?"A uniform string of natural length "+2*rest+" m and modulus 40 N is fixed at ends "+2*span+" m apart. Lower the tied midpoint. Read the upward support.":
    "Relative to the reference point, anchors are at (−4, 3) and (3, 4) m. Lengths when free: 4 and "+b.l+" m. Moduli: 60 and "+(i?40:80)+" N. Move the knot horizontally. Right and up are positive.";
  const tip=pair?(parallel?"Sum the pulls at the common extension.":"Add extensions at the common force."):
    middle?"Use half the natural length and the full modulus on each side. The horizontal components cancel.":
    "Compute the signed force for each actual length. The arrow for each active element starts at the junction. A negative spring reading is thrust.";
  const report=pair?"Extension = "+f(deformation)+" m. Equivalent stiffness = "+f(K)+" N/m.":
    "Resultant = ("+f(rx)+", "+f(ry)+") N."+(top?" Weight included.":rail?" Along the rail.":" Elastic forces only.");
  const rows=[a,b].map((p,h)=>[h?"B":"A",f(p.L),f(p.L-p.l),f(p.force)]);
  const formula=pair?(parallel?"k=k_A+k_B":"1/k=1/k_A+1/k_B"):rail?"F_x=T_B-T_A":top?"F_y=T_A-T_B-W":"\\mathbf F=\\sum_i T_i\\,\\hat{\\mathbf u}_i";
  return {a,b,pair,rail,top,middle,parallel,load,K,deformation,weight,rx,ry,label,title,guide,tip,report,formula,
    rows,columns:["Link","L (m)","L − l (m)","Pull (N)"],caption:"Lengths and signed pulls for each element"};
}

export type FMElasticSystemsModel="fmElasticSystemsPair"|"fmElasticSystemsRail"|"fmElasticSystemsTop"|"fmElasticSystemsMid"|"fmElasticSystemsOblique";
export function systemTrial(model:FMElasticSystemsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticSystemsPair")return system("pair",values[0],i,j);
  if(model==="fmElasticSystemsRail")return system("rail",values[0],i,j);
  if(model==="fmElasticSystemsTop")return system("top",values[0],i,j);
  if(model==="fmElasticSystemsMid")return system("middle",values[0],i,j);
  return system("unequal",values[0],i,j);
}

const lab=storyLabs(systemTrial,"Configuration");
export const fmElasticSystemsLabs={
  fmElasticSystemsPair:lab("fmElasticSystemsPair","Reconnect two springs","Connect in parallel","Use 40 N/m for B"),
  fmElasticSystemsRail:lab("fmElasticSystemsRail","Move a knot between anchors","Replace both by springs","Double right stiffness"),
  fmElasticSystemsTop:lab("fmElasticSystemsTop","Lift a suspended bead","Use weight 20 N","Double lower stiffness"),
  fmElasticSystemsMid:lab("fmElasticSystemsMid","Lower a tied midpoint","Separate anchors to 8 m","Use 10 m of string"),
  fmElasticSystemsOblique:lab("fmElasticSystemsOblique","Test unequal supports","Halve right modulus","Set right length to 4.5 m")
};
export const isFMElasticSystemsModel=(key:string):key is FMElasticSystemsModel=>Object.hasOwn(fmElasticSystemsLabs,key);
