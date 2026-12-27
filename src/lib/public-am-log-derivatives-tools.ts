import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmLogDerivativesModel="amReciprocalRate"|"amLogStretch"|"amLogLine"|"amLogRateIntervals"|"amLogSum";
type Argument={
  tex:string;rateTex:string;domain:string;gaps:number[];value:(x:number)=>number;rate:(x:number)=>number;
};
export const logArguments:Argument[]=[
  {tex:"1+x^2",rateTex:"2x",domain:"x\\in\\mathbb R",gaps:[],value:x=>1+x*x,rate:x=>2*x},
  {tex:"x^2",rateTex:"2x",domain:"x\\ne 0",gaps:[0],value:x=>x*x,rate:x=>2*x},
  {tex:"4-x^2",rateTex:"-2x",domain:"-2<x<2",gaps:[-2,2],value:x=>4-x*x,rate:x=>-2*x},
  {tex:"x^2-1",rateTex:"2x",domain:"x<-1\\text{ or }x>1",gaps:[-1,1],value:x=>x*x-1,rate:x=>2*x},
  {tex:"(x-1)^2",rateTex:"2(x-1)",domain:"x\\ne1",gaps:[1],value:x=>(x-1)**2,rate:x=>2*(x-1)},
  {tex:"1+e^x",rateTex:"e^x",domain:"x\\in\\mathbb R",gaps:[],value:x=>1+Math.exp(x),rate:Math.exp},
  {tex:"x^2+x+1",rateTex:"2x+1",domain:"x\\in\\mathbb R",gaps:[],value:x=>x*x+x+1,rate:x=>2*x+1}
];
const steps=[.4,.2,.1,.05,.01];
const factor=(a:number)=>a===1?"":a===-1?"-":String(a);
const plus=(b:number,variable=false)=>b?(b>0?"+":"-")+(variable?factor(Math.abs(b))+"x":Math.abs(b)):"";

export function logRateTrial(model:AmLogDerivativesModel,v:number[]){
  const [k,p,q,r]=v,view=v.at(-1)!;
  const chord=model==="amReciprocalRate",stretch=model==="amLogStretch",line=model==="amLogLine";
  const curved=model==="amLogRateIntervals",sum=model==="amLogSum";
  const wide=curved||line;
  const a=stretch?p*(r?-1:1):sum?p:1,b=sum?q:0;
  const h=line?q:0,s=line?p*(r?-1:1):stretch?q:1;
  const x=h+k/2,step=chord?(q?-1:1)*steps[p]:0;
  const argument:Argument=curved?logArguments[p-1]:{
    tex:factor(s)+"x"+plus(-s*h),rateTex:String(s),gaps:[h],
    domain:"x"+(s<0?"<":">")+h,value:t=>s*(t-h),rate:()=>s
  };
  const point=(t:number)=>{
    const u=argument.value(t);
    if(u<=0)return {y:null,m:null};
    return {y:a*Math.log(u)+b*t,m:a*argument.rate(t)/u+b};
  };
  const {y,m}=point(x),u=argument.value(x),inner=argument.rate(x);
  const estimate=chord&&y!==null?Math.log1p(step/x)/step:null;
  const left=wide?h-3:-1,right=wide?h+3:4.5;
  const ticks:[number,string][]=(wide?[-3,-2,-1,0,1,2,3]:[-1,0,1,2,3,4]).map(t=>[t+h,decimal(t+h)]);
  const stops=[left,...argument.gaps,right];
  const excluded=stops.slice(1).flatMap((to,i)=>{
    const from=stops[i];
    return argument.value((from+to)/2)<=0?[{from,to}]:[];
  });
  const expression=factor(a)+"\\ln\\left("+argument.tex+"\\right)"+plus(b,true);
  const tex=line||curved?"\\frac{"+argument.rateTex+"}{"+argument.tex+"}":"\\frac{"+a+"}{x}"+plus(b);
  const title=chord?"Compare two nearby points":stretch?"Change the scale inside the log":
    line?"Move the boundary":curved?"Test the sign of the argument":"Compare the two rates";
  const top=curved||line?4:sum?Math.ceil(1.6*a+4.5*Math.abs(b)):stretch?Math.ceil(3.2*Math.abs(a)):3;
  const lower=curved?5:sum?2*a+Math.abs(b):stretch?2*Math.abs(a):2;
  const guide=chord?"Use a positive input. Shrink a step on either side and compare the chord gradient with the reciprocal of x.":
    stretch?"Keep x fixed and change the positive factor inside the logarithm. Compare the two dots before and after.":
    line?"Cross the boundary, then reverse the sign inside the logarithm. Find which side now has a tangent.":
    curved?"Test the argument before dividing. Can the graph exist on both sides of a missing input?":
      "Change the straight term to cancel the logarithmic gradient at one input. Check a second input.";
  const report=y===null||m===null?"Argument "+decimal(u)+" · no real logarithm or tangent":
    "Height "+decimal(y)+" · gradient "+decimal(m)+(estimate!==null?" · chord "+decimal(estimate):
    line||curved?" · argument "+decimal(u)+" · inner rate "+decimal(inner):"");
  return {view,k,x,h,y,m,point,chord,stretch,line,curved,sum,wide,title,tex,expression,step,estimate,
    left,right,ticks,top,lower,excluded,domain:argument.domain,gaps:argument.gaps,guide,report};
}
const probe:Limit=["Half steps",-2,8,1],wideProbe:Limit=["Half steps from centre",-6,6,1];
const view:Limit=["View",0,2,1],multiple:Limit=["Multiplier",1,4,1];

export const amLogDerivativesLabs:Record<AmLogDerivativesModel,Activity>={
  amReciprocalRate:{
    title:"Follow a reciprocal gradient",fields:[probe,["Closeness",0,4,1],["Step left",0,1,1],view],
    guide:["Start at one. Compare the height with the gradient.","Shrink the step, then approach from the other side.",
      "Double the input. What happens to the slope? Try zero next."],
    result:v=>logRateTrial("amReciprocalRate",v).report
  },
  amLogStretch:{
    title:"Scale inside or outside",fields:[probe,multiple,["Inside scale",1,5,1],["Reflect",0,1,1],view],
    guide:["Change the scale inside the logarithm.","Change the outside multiplier and compare both graphs.",
      "Reflect in the horizontal axis. Check the signs."],
    result:v=>logRateTrial("amLogStretch",v).report
  },
  amLogLine:{
    title:"Choose a side of a boundary",fields:[wideProbe,["Inner scale",1,4,1],["Boundary",-2,2,1],["Reverse inside",0,1,1],view],
    guide:["Find the boundary where the argument vanishes.","Take one step on either side. Which gives a positive argument?",
      "Reverse the sign inside the logarithm and test the same inputs."],
    result:v=>logRateTrial("amLogLine",v).report
  },
  amLogRateIntervals:{
    title:"Trace allowed intervals",fields:[wideProbe,["Argument",1,logArguments.length,1],view],
    guide:["Solve the condition that the argument is positive.","Check an endpoint and an interior value.",
      "Try a squared argument at a negative input. Is the logarithm defined?"],
    result:v=>logRateTrial("amLogRateIntervals",v).report
  },
  amLogSum:{
    title:"Balance a line and a logarithm",fields:[probe,multiple,["Linear coefficient",-4,4,1],view],
    guide:["Check the total gradient at one.","Add a negative linear coefficient to level the tangent.",
      "Keep both coefficients fixed. Double the input and investigate which contribution changes."],
    result:v=>logRateTrial("amLogSum",v).report
  }
};
export const isAmLogDerivativesModel=(key:string):key is AmLogDerivativesModel=>Object.hasOwn(amLogDerivativesLabs,key);
