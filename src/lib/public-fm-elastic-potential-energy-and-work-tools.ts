import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function energy(kind:"triangle"|"strip"|"switch"|"pair"|"lower",n:number,i:number,j:number){
  const cross=kind==="switch",pair=kind==="pair",lower=kind==="lower";
  const spring=cross&&!!i,start=kind==="strip"?(i?12:4):pair?8:cross?4:0,zero=pair||cross?8:0;
  const k=pair?20:kind==="triangle"?(i?60:40)/(j?1:2):j?40:20;
  const second=j?40:20,h=i?.8:.4,W=lower?(i?16:8):0;
  function read(step:number){
    const x=(step-zero)/10;
    const a=spring?x:Math.max(0,pair?h+x:x),b=pair?Math.max(0,h-x):0;
    const A=k*a*a/2,B=second*b*b/2,E=A+B,G=-W*x;
    return {step,x,a,b,A,B,E,G,V:E+G,F:k*a-second*b-W};
  }
  const initial=read(start),current=read(n),work=current.V-initial.V,elastic=initial.E-current.E;
  const title={triangle:"Build the energy triangle",strip:"Between two extensions",switch:"Cross zero extension",pair:"Move a preloaded junction",lower:"Lower a hanging load"}[kind];
  const setup=kind==="triangle"?"Stretch a "+(j?1:2)+" m string of modulus "+(i?60:40)+" N from natural length.":
    kind==="strip"?"Vary the final extension of a "+k+" N/m string. The initial extension is "+f(initial.x)+" m.":
    cross?"A 2 m "+(spring?"spring":"string")+" of stiffness "+k+" N/m starts 0.4 m shorter than its natural length. Positive x means stretch.":
    pair?"Two strings pull a bead in opposite directions on a horizontal rail. Both start extended by "+h+" m. Left and right stiffnesses are 20 and "+second+" N/m. Move right for positive x.":
    "Lower a "+W+" N load slowly on a "+k+" N/m string from zero extension. Down is positive. Include gravitational potential.";
  const guide=setup+" Change x slowly. On the force graph the shaded area gives work by the agent, with sign set by force and direction. The ring marks the start.";
  const tip=pair?"Add the two stored energies. A slack link contributes zero. The force needed to hold the bead is the left pull minus the right pull.":
    lower?"The applied force is tension minus weight. A negative value means the agent acts upwards.":
    "Work by the agent is the change in stored energy. The elastic force does the opposite work. Reverse the interval to reverse both signs.";
  const report="Stored = "+f(current.E)+" J. Agent work = "+f(work)+" J. Elastic work = "+f(elastic)+" J.";
  const line=(name:string,p:ReturnType<typeof read>)=>[name,f(p.x),f(p.A),f(pair?p.B:p.G),f(p.V)];
  return {title,cross,pair,spring,lower,k,second,h,W,zero,read,initial,current,work,elastic,guide,tip,report,
    formula:lower?"V=\\tfrac12kx^2-Wx":pair?"V=\\tfrac12 k_Aa^2+\\tfrac12 k_Bb^2":cross&&!spring?"E=\\tfrac12k\\max(0,x)^2":"E=\\tfrac12kx^2,\\quad W_{\\rm elastic}=-\\Delta E",
    columns:["State","x (m)",pair?"A (J)":"E (J)",pair?"B (J)":"G (J)","V (J)"],
    caption:"Stored and total potential energy at each boundary",rows:[line("Start",initial),line("End",current)]};
}

export type FMElasticWorkModel="fmElasticWorkBuild"|"fmElasticWorkStrip"|"fmElasticWorkCross"|"fmElasticWorkPair"|"fmElasticWorkLower";
export function workTrial(model:FMElasticWorkModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticWorkBuild")return energy("triangle",values[0],i,j);
  if(model==="fmElasticWorkStrip")return energy("strip",values[0],i,j);
  if(model==="fmElasticWorkCross")return energy("switch",values[0],i,j);
  if(model==="fmElasticWorkPair")return energy("pair",values[0],i,j);
  return energy("lower",values[0],i,j);
}

const lab=storyLabs(workTrial,"Final position");
export const fmElasticWorkLabs={
  fmElasticWorkBuild:lab("fmElasticWorkBuild","Stretch from natural length","Use modulus 60 N","Use length 1 m"),
  fmElasticWorkStrip:lab("fmElasticWorkStrip","Measure a signed area","Start at 1.2 m","Use 40 N/m"),
  fmElasticWorkCross:lab("fmElasticWorkCross","Cross from short to long","Replace by a spring","Double the stiffness"),
  fmElasticWorkPair:lab("fmElasticWorkPair","Move a loaded junction","Start at 0.8 m per side","Stiffen right string"),
  fmElasticWorkLower:lab("fmElasticWorkLower","Lower a load slowly","Use weight 16 N","Fit a 40 N/m cord")
};
export const isFMElasticWorkModel=(key:string):key is FMElasticWorkModel=>Object.hasOwn(fmElasticWorkLabs,key);
