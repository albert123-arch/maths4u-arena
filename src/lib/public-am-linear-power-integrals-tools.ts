import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {rationalPower} from "./public-am-power-derivatives-tools";
import {value} from "./public-fractions-tools";

export type AmLinearPowerIntegralsModel="amBracketMatch"|"amSubstituteSlope"|"amInverseBracket"|"amRootBracket"|"amFitBracket";
type Term=[a:number,b:number,p:number,q:number,coefficient:number];
const products:Term[]=[[2,1,3,1,1],[3,-2,4,1,10],[4,3,2,1,-9],[5,-1,1,1,6],[3,5,5,1,1],[4,-7,5,1,9]];
const switches=[[4,2,9],[1,3,-8],[2,4,1],[2,2,6],[3,1,12]];
const negatives:Term[]=[[2,1,-2,1,6],[-3,4,-3,1,12],[5,-2,-1,1,10],[2,-3,-4,1,-9],[-2,1,-2,1,1],[4,3,-3,1,-8]];
const radicals:Term[]=[[3,1,1,2,1],[2,-1,-1,2,5],[-4,9,3,2,10],[3,-2,-3,2,6],[2,1,1,3,8],[-2,3,-2,3,2]];
// Integrand, known input and height, new input.
const anchors:[Term,number,number,number][]=[
  [[2,1,2,1,6],0,4,1],[[-2,3,2,1,6],1,-3,0],[[2,1,-2,1,4],0,2,1],
  [[2,1,1,2,3],0,0,1.5],[[-2,5,-1,2,2],2,1,.5],[[2,-1,3,1,8],1,3,0],
  [[3,-2,-2,1,6],1,-4,2]
];
const exact=(n:number,d:number)=>value(n*Math.sign(d),Math.abs(d));
const tex=(s:string)=>s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
const factor=(s:string)=>s==="1"?"":s==="-1"?"-":tex(s);
const exponent=(n:string)=>n==="1"?"":"^{"+tex(n)+"}";
export const signed=(s:string)=>s.replace("-","−");
export const rounded=(n:number)=>decimal(Number(n.toFixed(5)));

export function bracketRule([a,b,p,q,w]:Term){
  const log=p===-q,shifted=p+q;
  const inner=a===0?String(b):factor(String(a))+"x"+(b>0?"+"+b:b<0?String(b):"");
  const term="("+inner+")";
  const power=value(p,q),next=value(shifted,q);
  const constant=a===0?w*rationalPower(b,p,q)!:null;
  const coefficient=a===0?String(constant):log?exact(w,a):exact(w*q,a*shifted);
  const target=factor(String(w))+term+exponent(power);
  const primitive=a===0?factor(coefficient)+"x":factor(coefficient)+(log?"\\ln|"+inner+"|":term+exponent(next));
  const raw=(x:number)=>Math.abs(a*x+b)<1e-10?0:a*x+b;
  const slope=(x:number)=>{
    const y=rationalPower(raw(x),p,q);
    return y===null?null:w*y;
  };
  const fn=(x:number)=>{
    if(a===0)return constant!*x;
    const u=raw(x);
    if(slope(x)===null)return null;
    return log?w/a*Math.log(Math.abs(u)):w*q/(a*shifted)*rationalPower(u,shifted,q)!;
  };
  return {a,b,p,q,w,log,inner,power,next,constant,coefficient,target,primitive,raw,slope,fn};
}

export function multiplierTrial([k,i,view]:number[]){
  const d=bracketRule(products[i-1]),scale=d.a*(d.p+1);
  const trial=exact(k,scale);
  const attempt=k?factor(trial)+"("+d.inner+")"+exponent(d.next)+"+C":"C";
  const report="Trial "+signed(trial)+" · derivative multiplier "+decimal(k)+" · target "+decimal(d.w)+(k===d.w?" · match":" · adjust A");
  return {...d,k,i,view,scale,trial,attempt,report,count:products.length};
}
export function innerTrial([k,i,view]:number[]){
  const [b,p,w]=switches[i-1],d=bracketRule([k,b,p,1,w]);
  const report=k===0?"Constant integrand "+decimal(d.constant!)+" · integrate directly":
    "Inner derivative "+decimal(k)+" · new exponent "+d.next+" · coefficient "+signed(d.coefficient);
  return {...d,k,i,view,report,count:switches.length};
}

export function bracketGraph(model:"amInverseBracket"|"amRootBracket",[k,i,c,view]:number[]){
  const root=model==="amRootBracket",list=root?radicals:negatives;
  const d=bracketRule(list[i-1]),mid=-d.b/d.a,den=2*Math.abs(d.a);
  const at=(n:number)=>mid+n/den;
  const label=(n:number)=>signed(exact(-2*d.b*Math.sign(d.a)+n,den));
  const x=at(k),u=d.raw(x),gradient=d.slope(x),gap=d.p<0;
  const fn=(t:number)=>{
    const base=d.fn(t);
    return base===null?null:base+c;
  };
  const bound=(f:typeof fn)=>Math.max(1,Math.ceil(Math.max(...Array.from({length:9},(_,j)=>Math.abs(f(at(j-4))??0)))-1e-9));
  const height=fn(x);
  const note=height===null?u===0?"Zero denominator":"Outside the real domain":
    u===0&&d.q%2===0?"Endpoint · use the rule inside the domain":"";
  const report=height===null?note:"F = "+rounded(height)+(note?" · "+note:" · gradient "+rounded(gradient!))+" · C = "+decimal(c);
  const ticks:[number,string][]=[-4,0,4].map(t=>[at(t),label(t)]);
  return {...d,k,i,c,view,mid,x,u,gap,fn,gradient,height,note,report,root,input:label(k),zero:label(0),count:list.length,
    top:bound(fn),bottom:bound(d.slope),frame:{left:at(-4),right:at(4),ticks,x,gaps:gap?[mid]:[]}};
}

export function bracketFit([k,i,view]:number[]){
  const [term,start,y,end]=anchors[i-1],d=bracketRule(term);
  const first=d.fn(start)!,second=d.fn(end)!,need=y-first;
  const height=first+k,result=second+k;
  const left=Math.min(start,end),right=Math.max(start,end);
  const fn=(x:number)=>d.fn(x)!+k;
  const limit=Math.ceil(Math.max(Math.abs(first),Math.abs(second),Math.abs(y)))+6;
  const report="Trial height "+rounded(height)+" · target "+decimal(y)+(height===y?" · point reached":" · adjust C")+
    " · new height "+rounded(result);
  return {...d,k,i,view,start,end,y,need,height,result,fn,left,right,limit,report,count:anchors.length};
}
const view:Limit=["View",0,2,1];
const plotFields=(n:number):Limit[]=>[["Offset ticks",-4,4,1],["Expression",1,n,1],["Constant",-3,3,1],view];
export const amLinearPowerIntegralsLabs:Record<AmLinearPowerIntegralsModel,Activity>={
  amBracketMatch:{
    title:"Undo two multipliers",fields:[["Multiplier ticks",-12,12,1],["Target",1,products.length,1],view],
    guide:["Read the new power and the derivative of the bracket.","Choose A so their product with A gives the target coefficient.",
      "Change the target and check by differentiating."],result:v=>multiplierTrial(v).report
  },
  amSubstituteSlope:{
    title:"Change the inner slope",fields:[["Inner slope",-5,5,1],["Expression",1,switches.length,1],view],
    guide:["Drag the inner slope through zero.","Compare opposite slopes at the same intercept.",
      "Explain why the integral at zero slope must be found directly."],result:v=>innerTrial(v).report
  },
  amInverseBracket:{
    title:"Inspect a negative power",fields:plotFields(negatives.length),
    guide:["Find the zero of the bracket.","Compare gradient readings on either side.",
      "Set the third expression to see why the logarithm is needed."],result:v=>bracketGraph("amInverseBracket",v).report
  },
  amRootBracket:{
    title:"Test a fractional power",fields:plotFields(radicals.length),
    guide:["Try an input on either side of the bracket zero.","Check whether the root or its reciprocal is defined there.",
      "Compare the even and odd root cases."],result:v=>bracketGraph("amRootBracket",v).report
  },
  amFitBracket:{
    title:"Choose a particular curve",fields:[["Constant",-6,6,1],["Condition",1,anchors.length,1],view],
    guide:["Watch both ends of the graph while changing C.","Match the given point.",
      "Check the other endpoint and compare with exact substitution."],result:v=>bracketFit(v).report
  }
};
export const isAmLinearPowerIntegralsModel=(key:string):key is AmLinearPowerIntegralsModel=>Object.hasOwn(amLinearPowerIntegralsLabs,key);
