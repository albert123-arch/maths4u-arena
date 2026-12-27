import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";

export type AmExponentialIntegralsModel="amExponentialScale"|"amExponentialRate"|"amExponentialPoint"|"amExponentialIntervals"|"amExponentialSum";
type Term=[weight:number,rate:number,offset:number,linear?:number,constant?:number];
const scales:Term[]=[[1,1,0],[12,3,0],[-7,2,0],[5,4,3],[-6,3,-2],[10,-4,1]];
const falling:Term[]=[[6,-2,0],[-8,-4,1],[1,-3,2],[5,-1,1],[9,-3,-1]];
const sums:Term[]=[[6,2,0,4,-1],[-4,-1,0,0,6],[1,1,0,-2,0],[4,-2,0,-2,3],[-6,3,0,-4,2],[2,1,0,0,-2]];
// The first point has exponent zero. The last exponent is the log of a rational number.
const anchors:[Term,number,number,number][]=[
  [[4,2,0],5,2,1],[[6,-3,0],-1,1,2],[[-3,1,-1],1,3,1],
  [[2,-2,1],3,2,1],[[4,2,2],-2,3,1],[[9,-3,3],0,1,2]
];
const intervals=[[3,1,2],[8,-2,2],[-6,3,3],[2,-1,3],[4,2,2],[-9,-3,2],[6,2,3]];
const exact=(n:number,d:number)=>value(n*Math.sign(d),Math.abs(d));
const tex=(s:string)=>s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
const factor=(s:string)=>s==="1"?"":s==="-1"?"-":tex(s);
const extra=(k:number,u="")=>k===0?"":(k>0?"+":"")+(u?factor(String(k)):String(k))+u;
export const signedExp=(s:string)=>s.replace("-","−");
const read=(n:number)=>decimal(Number(n.toFixed(5)));

export function expIntegralRule([w,a,b,p=0,q=0]:Term){
  const coefficient=exact(w,a),exponent=factor(String(a))+"x"+extra(b);
  const power="e^{"+exponent+"}";
  const target=factor(String(w))+power+extra(p,"x")+extra(q);
  const primitive=factor(coefficient)+power+extra(p/2,"x^2")+extra(q,"x");
  const u=(x:number)=>a*x+b;
  const base=(x:number)=>w/a*Math.exp(u(x))+p*x*x/2+q*x;
  const slope=(x:number)=>w*Math.exp(u(x))+p*x+q;
  return {w,a,b,p,q,target,primitive,coefficient,power,u,base,slope};
}
export function expScaleTrial([k,i,view]:number[]){
  const d=expIntegralRule(scales[i-1]),unit=Math.abs(d.a),trial=value(k,unit);
  const product=k*Math.sign(d.a);
  const attempt=k?factor(trial)+d.power+"+C":"C";
  const report="A = "+signedExp(trial)+" · derivative multiplier "+decimal(product)+" · target "+decimal(d.w)+(product===d.w?" · match":" · adjust A");
  return {...d,k,i,view,trial,attempt,product,unit,report,count:scales.length};
}

export function expIntegralGraph(model:"amExponentialRate"|"amExponentialSum",[k,i,c,view]:number[]){
  const sum=model==="amExponentialSum",list=sum?sums:falling;
  const d=expIntegralRule(list[i-1]),unit=2*Math.abs(d.a);
  const input=(j:number)=>-2*d.b*Math.sign(d.a)+j;
  const at=(j:number)=>input(j)/unit,label=(j:number)=>signedExp(value(input(j),unit));
  const x=at(k),fn=(t:number)=>d.base(t)+c;
  const height=fn(x),gradient=d.slope(x);
  const bound=(f:typeof fn)=>Math.max(1,Math.ceil(Math.max(...Array.from({length:121},(_,j)=>Math.abs(f(at(j/15-4)))))+1e-6));
  const ticks:[number,string][]=[-4,0,4].map(j=>[at(j),label(j)]);
  const report="F = "+read(height)+" · gradient "+read(gradient)+" · C = "+decimal(c);
  return {...d,k,i,c,view,sum,x,input:label(k),fn,height,gradient,report,count:list.length,
    top:bound(fn),bottom:bound(d.slope),frame:{left:at(-4),right:at(4),ticks,x}};
}

export function expPointTrial([k,i,view]:number[]){
  const [term,y,n,m]=anchors[i-1],d=expIntegralRule(term);
  const start=-d.b/d.a,end=(Math.log(n/m)-d.b)/d.a;
  const need=y-d.w/d.a,height=d.w/d.a+k,result=d.w*n/(d.a*m)+k;
  const first=tex(exact(-d.b,d.a)),ratio=tex(value(n,m));
  const change=((n<m)!==(d.a<0)?"-":"+")+factor(value(1,Math.abs(d.a)))+"\\ln "+Math.max(n,m);
  const last=start===0?change.replace(/^\+/,""):first+change;
  const left=Math.min(start,end),right=Math.max(start,end),fn=(x:number)=>d.base(x)+k;
  const limit=Math.ceil(Math.max(Math.abs(d.base(start)),Math.abs(d.base(end))))+5;
  const report="First height "+read(height)+" · target "+decimal(y)+(height===y?" · point reached":" · adjust C")+" · new height "+read(result);
  return {...d,k,i,view,start,end,first,last,ratio,y,need,height,result,left,right,fn,limit,report,count:anchors.length};
}

export function expChanges([k,i,view]:number[]){
  const [w,a,m]=intervals[i-1],d=expIntegralRule([w,a,0]),h=Math.log(m)/Math.abs(a);
  const ratio=a>0?m:1/m,step=factor(value(1,Math.abs(a)))+"\\ln "+m;
  const change=(j:number)=>d.w/d.a*ratio**j*(ratio-1);
  const label=(j:number)=>{
    const start=Math.sign(a)*j,end=start+Math.sign(a),shift=Math.max(0,-start,-end);
    return exact(w*(m**(end+shift)-m**(start+shift)),a*m**shift);
  };
  const first=change(k),second=change(k+1),limit=Math.max(Math.abs(first),Math.abs(second));
  const one=label(k),two=label(k+1);
  const report="First change "+signedExp(one)+" · second "+signedExp(two)+" · ratio "+signedExp(a>0?String(m):value(1,m));
  return {...d,k,i,view,m,h,step,ratio,first,second,limit,one,two,report,count:intervals.length};
}
const view:Limit=["View",0,2,1];
const graphFields=(size:number):Limit[]=>[["Offset ticks",-4,4,1],["Expression",1,size,1],["Constant",-3,3,1],view];
export const amExponentialIntegralsLabs:Record<AmExponentialIntegralsModel,Activity>={
  amExponentialScale:{
    title:"Bring two rate graphs together",fields:[["Multiplier ticks",-12,12,1],["Target",1,scales.length,1],view],
    guide:["Move A in the trial integral.","Compare its derivative with the target at exponent zero.",
      "Match the curves over the whole window."],result:v=>expScaleTrial(v).report
  },
  amExponentialRate:{
    title:"Integrate a falling exponential",fields:graphFields(falling.length),
    guide:["Find the input where the exponent is zero.","Compare the signs of height and gradient.",
      "Move C and check whether the gradient changes."],result:v=>expIntegralGraph("amExponentialRate",v).report
  },
  amExponentialPoint:{
    title:"Recover two exact heights",fields:[["Constant",-5,5,1],["Condition",1,anchors.length,1],view],
    guide:["At the ring the exponent is zero.","Translate F to meet the ring.",
      "Use an exact exponential value at the other input."],result:v=>expPointTrial(v).report
  },
  amExponentialIntervals:{
    title:"Compare two equal steps",fields:[["Start index",-3,3,1],["Rate",1,intervals.length,1],view],
    guide:["The intervals have the same width h.","Compare signed changes as you move the starting index.",
      "Identify the factor that stays fixed."],result:v=>expChanges(v).report
  },
  amExponentialSum:{
    title:"Combine two gradient rules",fields:graphFields(sums.length),
    guide:["Read the exponential and polynomial contributions separately at zero.",
      "Predict the slope before checking the lower trace.","Move C to fit a point on the upper curve."],
    result:v=>expIntegralGraph("amExponentialSum",v).report
  }
};
export const isAmExponentialIntegralsModel=(key:string):key is AmExponentialIntegralsModel=>Object.hasOwn(amExponentialIntegralsLabs,key);
