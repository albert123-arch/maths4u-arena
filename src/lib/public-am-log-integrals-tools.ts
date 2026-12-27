import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";

export type AmLogIntegralsModel="amLogBranch"|"amLogFactor"|"amLogInterval"|"amLogFit"|"amLogMixIntegral";
const rules=[
  [1,2,1],[9,3,-6],[8,-2,5],[-15,5,3],[-6,-3,7],[3,6,-1],[7,4,-3],[-5,2,4]
];
const runs=[[1,1,0],[2,1,-2],[3,2,1],[4,-2,6],[-2,1,1],[6,3,-3]];
// Numerator, linear coefficients, known point and second input on the same interval.
const fits=[[3,1,0,1,4,2],[2,1,0,-1,-3,-4],[6,2,-1,1,2,2],[4,-2,5,2,5,1],[-3,1,2,-3,1,-4],[5,1,-2,3,-2,4]];
const mixtures=[
  {target:"2x+\\frac3x",answer:"x^2+3\\ln|x|",pole:0,
    f:(x:number)=>x*x+3*Math.log(Math.abs(x)),g:(x:number)=>2*x+3/x},
  {target:"\\frac{6x+5}{x}",answer:"6x+5\\ln|x|",pole:0,
    f:(x:number)=>6*x+5*Math.log(Math.abs(x)),g:(x:number)=>6+5/x},
  {target:"\\frac{4x+7}{2x+3}",answer:"2x+\\tfrac12\\ln|2x+3|",pole:-1.5,
    f:(x:number)=>2*x+.5*Math.log(Math.abs(2*x+3)),g:(x:number)=>(4*x+7)/(2*x+3)},
  {target:"\\frac1x-\\frac2{x^3}",answer:"\\ln|x|+x^{-2}",pole:0,
    f:(x:number)=>Math.log(Math.abs(x))+1/(x*x),g:(x:number)=>1/x-2/x**3},
  {target:"3x^2-\\frac4{2x-1}",answer:"x^3-2\\ln|2x-1|",pole:.5,
    f:(x:number)=>x**3-2*Math.log(Math.abs(2*x-1)),g:(x:number)=>3*x*x-4/(2*x-1)},
  {target:"\\frac{5-3x}{x-1}",answer:"-3x+2\\ln|x-1|",pole:1,
    f:(x:number)=>-3*x+2*Math.log(Math.abs(x-1)),g:(x:number)=>(5-3*x)/(x-1)}
];
const show=(n:number)=>decimal(Number(n.toFixed(5)));
const signed=(s:string)=>s.replace("-","−");
const tex=(s:string)=>s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
const factor=(s:string)=>s==="1"?"":s==="-1"?"-":tex(s);
function linear(a:number,b:number){
  return factor(String(a))+"x"+(b===0?"":b>0?"+"+b:String(b));
}
function logData([n,a,b]:number[]){
  const inner=linear(a,b),coefficient=value(n*Math.sign(a),Math.abs(a)),zero=value(-b*Math.sign(a),Math.abs(a));
  const log="\\ln|"+inner+"|",target="\\frac{"+n+"}{"+inner+"}";
  return {n,a,b,inner,coefficient,zero,log,target,answer:factor(coefficient)+log};
}

export function logFactorTrial([k,i,view]:number[]){
  const data=logData(rules[i-1]);
  const selected=value(k,Math.abs(data.a)),product=k*Math.sign(data.a),matched=product===data.n;
  const trial=k?factor(selected)+data.log+"+C":"C";
  const report="Coefficient "+signed(selected)+" · derivative numerator "+decimal(product)+" · target "+
    decimal(data.n)+(matched?" · match":" · adjust the multiplier");
  return {...data,k,i,view,selected,product,matched,trial,report,count:rules.length};
}

export function intervalTrial([k,i,start,view]:number[]){
  const data=logData(runs[i-1]),end=k/2,from=start/2,pole=-data.b/data.a;
  const u=data.a*from+data.b,w=data.a*end+data.b;
  const meets=u===0||w===0,cross=u*w<0;
  const change=meets||cross?null:data.n/data.a*Math.log(Math.abs(w/u));
  const report=meets?"An endpoint is excluded":cross?"Different intervals · change is undetermined":
    "Same interval · change "+show(change!);
  return {...data,k,i,start,view,end,from,pole,u,w,meets,cross,change,report,count:runs.length};
}

export function logFitTrial([k,i,view]:number[]){
  const row=fits[i-1],data=logData(row),[,,,x,y,end]=row;
  const fn=(t:number)=>data.n/data.a*Math.log(Math.abs(data.a*t+data.b));
  const height=fn(x)+k,finish=fn(end)+k,required=y-fn(x);
  const report="Trial height "+show(height)+" · target "+decimal(y)+(height===y?" · point reached":" · adjust C")+
    " · F("+decimal(end)+") = "+show(finish);
  return {...data,k,i,view,x,y,end,height,finish,required,report,count:fits.length};
}

export function logGraphTrial(model:"amLogBranch"|"amLogMixIntegral",v:number[]){
  const [k,i,j]=v,view=v[v.length-1],branch=model==="amLogBranch",x=k/2;
  const group=branch?null:mixtures[i-1],pole=group?.pole??0;
  const target=group?.target??"\\frac1x",answer=group?.answer??"\\ln|x|";
  const constant=(t:number)=>branch&&t<0?i:j;
  const fn=(t:number)=>t===pole?null:(group?group.f(t):Math.log(Math.abs(t)))+constant(t);
  const slope=(t:number)=>t===pole?null:group?group.g(t):1/t;
  const y=fn(x),m=slope(x);
  const scale=(f:typeof fn)=>Math.max(2,Math.ceil(Math.max(...Array.from({length:13},(_,n)=>Math.abs(f((n-6)/2)??0)))));
  const report=y===null?"Excluded input · denominator zero":"F = "+show(y)+" · gradient "+show(m!)+" · C = "+decimal(constant(x));
  const ticks:[number,string][]=[-3,-2,-1,0,1,2,3].map(n=>[n,decimal(n)]);
  return {k,i,j,view,x,branch,pole,target,answer,fn,slope,y,m,report,top:branch?6:scale(fn),bottom:scale(slope),count:mixtures.length,
    frame:{left:-3,right:3,ticks,x,gaps:[pole]}};
}

const view:Limit=["View",0,2,1],input:Limit=["Half steps",-6,6,1];
export const amLogIntegralsLabs:Record<AmLogIntegralsModel,Activity>={
  amLogBranch:{
    title:"Separate two intervals",fields:[input,["Left constant",-4,4,1],["Right constant",-4,4,1],view],
    guide:["Move to a negative x.","Change just the right constant, then just the left.",
      "Compare the two branches with the reciprocal graph. What happens at zero?"],
    result:v=>logGraphTrial("amLogBranch",v).report
  },
  amLogFactor:{
    title:"Balance the inner derivative",fields:[["Numerator ticks",-15,15,1],["Target",1,rules.length,1],view],
    guide:["Find the derivative of the denominator.","Choose the multiplier for the logarithm.",
      "Compare the numerator after differentiating. Try a decreasing denominator."],
    result:v=>logFactorTrial(v).report
  },
  amLogInterval:{
    title:"Test the whole interval",fields:[["End in halves",-10,10,1],["Expression",1,runs.length,1],["Start in halves",-10,10,1],view],
    guide:["Identify the excluded input.","Move the end beyond it and then onto it.",
      "Compare the heights only when both inputs are in the same interval."],
    result:v=>intervalTrial(v).report
  },
  amLogFit:{
    title:"Fit a logarithmic curve",fields:[["Constant",-6,6,1],["Point",1,fits.length,1],view],
    guide:["Use the given point to solve for C.","Adjust C to meet the target.",
      "Check the second height on the same branch."],
    result:v=>logFitTrial(v).report
  },
  amLogMixIntegral:{
    title:"Check a mixed integral",fields:[input,["Expression",1,mixtures.length,1],["Constant",-3,3,1],view],
    guide:["Separate the polynomial and reciprocal terms.","Identify the input that is excluded.",
      "Compare the tangent slope above with the original function below."],
    result:v=>logGraphTrial("amLogMixIntegral",v).report
  }
};
export const isAmLogIntegralsModel=(key:string):key is AmLogIntegralsModel=>Object.hasOwn(amLogIntegralsLabs,key);
