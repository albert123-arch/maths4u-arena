import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function bench(kind:"measure"|"pull"|"push"|"cut"|"graph",n:number,i:number,j:number){
  const spring=kind==="push"||((kind==="measure"||kind==="graph")&&!!j);
  const l=kind==="cut"?(i?1:2):kind==="measure"?(i?3:2):kind==="graph"?(i?2:1):j?1:2;
  const modulus=kind==="cut"?(j?80:40):kind==="measure"?32:kind==="graph"?48:i?64:32;
  const k=modulus/l;
  const read=(step:number)=>{
    const x=l*(step-4)/16,L=l+x;
    const force=k*(spring?x:Math.max(0,x));
    const state=force<0?"Thrust":force>0?"Tension":x===0?"Natural length":"Slack";
    return {x,L,state,force};
  };
  const current=read(n),{x,L,state,force}=current;
  const offset=kind==="graph"?"Length":"Deformation";
  const title={measure:"End separation and length",pull:"Tension and extension",push:"Spring thrust and tension",cut:"A shorter piece",graph:"Read a load test"}[kind];
  const instruction={measure:"Locate the first pull. Try the spring with the same end separation.",
    pull:"Change the modulus and compare the gradients at equal natural length.",
    push:"Find where the elastic force switches direction. Pull is positive.",
    cut:"Cut a uniform string in half. Compare the full length and the short piece at the same extension in metres.",
    graph:"Recover natural length from the graph and use two positive readings to find stiffness."}[kind];
  const guide=(spring?"Spring":"String")+" fixed on the left. "+(kind==="graph"?"The horizontal axis gives end separation.":"Natural length "+l+" m, modulus "+modulus+" N. The horizontal axis gives signed deformation.")+" "+instruction;
  const tip=(spring?"A negative reading means a push to the right.":"A string with spare length exerts no force.")+
    (kind==="cut"?" Cutting changes natural length. The modulus stays the same.":" Use the slope of the rising part for stiffness.");
  const report="Separation = "+f(L)+" m. "+state+". Signed pull = "+f(force)+" N. Stiffness = "+f(k)+" N/m. Modulus = "+modulus+" N.";
  const rows=[0,4,8,12,16].map(step=>{
    const p=read(step);return [f(p.L),f(p.x),p.state,f(p.force)];
  });
  return {title,spring,kind,l,modulus,k,x,L,force,state,read,offset,guide,tip,report,rows,
    formula:spring?"F=\\frac{\\lambda}{l}(L-l)":"T=\\frac{\\lambda}{l}\\max(0,L-l)",
    columns:["L (m)","L − l (m)","State","Pull (N)"],caption:"Signed readings at five end separations"};
}

export type FMHookeModelsModel="fmHookeModelsMeasure"|"fmHookeModelsPull"|"fmHookeModelsPush"|"fmHookeModelsCut"|"fmHookeModelsGraph";
export function hookeTrial(model:FMHookeModelsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmHookeModelsMeasure")return bench("measure",values[0],i,j);
  if(model==="fmHookeModelsPull")return bench("pull",values[0],i,j);
  if(model==="fmHookeModelsPush")return bench("push",values[0],i,j);
  if(model==="fmHookeModelsCut")return bench("cut",values[0],i,j);
  return bench("graph",values[0],i,j);
}

const lab=storyLabs(hookeTrial,"End separation");
export const fmHookeModelsLabs={
  fmHookeModelsMeasure:lab("fmHookeModelsMeasure","Find the natural length","Use a 3 m element","Try a spring"),
  fmHookeModelsPull:lab("fmHookeModelsPull","Load an elastic string","Double the modulus","Halve the length"),
  fmHookeModelsPush:lab("fmHookeModelsPush","Compress a spring","Set modulus to 64 N","Use a 1 m spring"),
  fmHookeModelsCut:lab("fmHookeModelsCut","Test a cut string","Test half the string","Use an 80 N material"),
  fmHookeModelsGraph:lab("fmHookeModelsGraph","Read the force graph","Change specimen","Fit a spring")
};
export const isFMHookeModelsModel=(key:string):key is FMHookeModelsModel=>Object.hasOwn(fmHookeModelsLabs,key);
