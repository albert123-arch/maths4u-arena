import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {radLabel,radians12} from "./public-am-trig-derivatives-tools";

export type AmProductRuleModel="amGrowingArea"|"amProductReadings"|"amPolynomialProduct"|"amWaveProduct"|"amMixedProduct";
type Factors=[u:number,du:number,v:number,dv:number];
type Pair=[u:string,du:string,v:string,dv:string,at:(x:number)=>Factors|null];
const poly:Pair[]=[
  ["x+1","1","x+4","1",x=>[x+1,1,x+4,1]],
  ["2x-1","2","x^2+1","2x",x=>[2*x-1,2,x*x+1,2*x]],
  ["x^2","2x","3-x","-1",x=>[x*x,2*x,3-x,-1]],
  ["x^2-4","2x","x+3","1",x=>[x*x-4,2*x,x+3,1]],
  ["x","1","(x+1)^3","3(x+1)^2",x=>[x,1,(x+1)**3,3*(x+1)**2]],
  ["x+1","1","\\sqrt{x+3}","\\frac{1}{2\\sqrt{x+3}}",x=>[x+1,1,Math.sqrt(x+3),.5/Math.sqrt(x+3)]]
];
const snap=(x:number)=>Math.abs(x)<1e-12?0:x;
const sin=(x:number)=>snap(Math.sin(x)),cos=(x:number)=>snap(Math.cos(x));
const waves:Pair[]=[
  ["\\sin x","\\cos x","\\cos x","-\\sin x",x=>[sin(x),cos(x),cos(x),-sin(x)]],
  ["x","1","\\sin x","\\cos x",x=>[x,1,sin(x),cos(x)]],
  ["x","1","\\cos(2x)","-2\\sin(2x)",x=>[x,1,cos(2*x),-2*sin(2*x)]],
  ["\\sin(2x)","2\\cos(2x)","\\cos x","-\\sin x",x=>[sin(2*x),2*cos(2*x),cos(x),-sin(x)]],
  ["x","1","\\tan x","\\sec^2 x",x=>cos(x)===0?null:[x,1,Math.tan(x),1/cos(x)**2]],
  ["2\\sin x","2\\cos x","\\cos x","-\\sin x",x=>[2*sin(x),2*cos(x),cos(x),-sin(x)]]
];
const mixed:Pair[]=[
  ["x","1","e^x","e^x",x=>[x,1,Math.exp(x),Math.exp(x)]],
  ["2x-1","2","e^{-3x}","-3e^{-3x}",x=>[2*x-1,2,Math.exp(-3*x),-3*Math.exp(-3*x)]],
  ["x^2+1","2x","e^{x-1}","e^{x-1}",x=>[x*x+1,2*x,Math.exp(x-1),Math.exp(x-1)]],
  ["x","1","\\ln x","\\frac1x",x=>x<=0?null:[x,1,Math.log(x),1/x]],
  ["x+2","1","\\ln(x+1)","\\frac1{x+1}",x=>x<=-1?null:[x+2,1,Math.log1p(x),1/(x+1)]],
  ["e^x","e^x","\\sin x","\\cos x",x=>[Math.exp(x),Math.exp(x),sin(x),cos(x)]],
  ["x^2","2x","\\ln x","\\frac1x",x=>x<=0?null:[x*x,2*x,Math.log(x),1/x]]
];
const steps=[1,.5,.2,.1,.05,.01];
export function productParts([u,du,v,dv]:Factors):[number,number]{
  return [snap(du*v),snap(u*dv)];
}
export function productTrial(model:AmProductRuleModel,values:number[]){
  const [k,i,j,p,q]=values,view=values.at(-1)!;
  const area=model==="amGrowingArea",table=model==="amProductReadings";
  const wave=model==="amWaveProduct",mix=model==="amMixedProduct";
  const list=wave?waves:mix?mixed:poly;
  const pair=area||table?null:list[i-1];
  const step=area?steps[k]:0,x=wave?radians12(k):k/2;
  const data:Factors|null=area?[i,p,j,q]:table?[i,k,j,p]:pair![4](x);
  const parts=data?productParts(data):null;
  const m=parts?snap(parts[0]+parts[1]):null,y=data?data[0]*data[2]:null;
  const corner=area?p*q*step:0,average=area?m!+corner:0;
  const title=area?"Two strips and one corner":table?"Pair a rate with the other value":"Product and tangent";
  const caption=area?"Step = "+decimal(step):table?"u′ = "+decimal(k):"x = "+(wave?radLabel(k):decimal(x));
  const expression=pair?"u="+pair[0]+",\\quad v="+pair[2]:area?"A=uv":"y=uv";
  const derivatives=pair?"u'="+pair[1]+",\\quad v'="+pair[3]:"";
  const guide=area?"The side strip comes from the changing width. The top strip comes from the changing height. Shrink the step and watch the small corner.":
    table?"Follow the two diagonals. Change one rate and watch its contribution. Bars to the left of zero are negative.":
    wave?"Use radians. Track the minus sign from cosine and any inner rate. Move to an input where a factor vanishes.":
    mix?"Check both factors exist. Move along the rail and compare their two contributions to the total gradient.":
    "Compare the two contributions with the dashed tangent. Can a single zero factor leave a non-zero slope?";
  const report=parts===null?"Outside the domain · no tangent":
    "Contributions "+decimal(parts[0])+" and "+decimal(parts[1])+" · total "+decimal(m!)+
    (area?" · average "+decimal(average)+" · corner per step "+decimal(corner):"");
  const lo=area?0:wave?-6:mix?-2:-4,hi=area?5:wave?6:4;
  const gap=wave&&i===5;
  const gaps=gap?[-Math.PI/2,Math.PI/2]:mix&&(i===4||i===7)?[0]:mix&&i===5?[-1]:[];
  const ticks:[number,string][]=wave?[-6,-3,0,3,6].map(t=>[radians12(t),radLabel(t)]):
    (mix?[-1,0,1,2]:[-2,-1,0,1,2]).map(t=>[t,decimal(t)]);
  const fn=(t:number)=>{const d=pair?.[4](t);return d?d[0]*d[2]:null;};
  let limit=1;
  if(pair)for(let a=lo;a<=hi;a++)limit=Math.max(limit,Math.ceil(Math.abs(fn(wave?radians12(a):a/2)??0)));
  const frame={ticks,x,left:ticks[0][0],right:ticks.at(-1)![0],limit,gaps,fn,slope:m};
  return {area,table,data,view,parts,m,y,step,corner,average,k,lo,hi,count:list.length,
    expression,derivatives,guide,title,caption,report,frame};
}
const view:Limit=["View",0,2,1],position:Limit=["Half steps",-4,4,1];
export const amProductRuleLabs:Record<AmProductRuleModel,Activity>={
  amGrowingArea:{
    title:"Shrink the extra corner",fields:[["Closeness",0,5,1],["Width",2,6,1],["Height",2,6,1],["Width rate",0,2,1],["Height rate",0,2,1],view],
    guide:["Identify the two strips added to the original rectangle.",
      "Shorten the time step. Which part shrinks fastest?","Set one rate to zero. Compare the average and instantaneous rates."],
    result:v=>productTrial("amGrowingArea",v).report
  },
  amProductReadings:{
    title:"Match values with rates",fields:[["Rate of u",-4,4,1],["Value of u",-4,4,1],["Value of v",-4,4,1],["Rate of v",-5,5,1],view],
    guide:["Pair each rate with the value of the other factor.","Zero one factor. Identify the surviving contribution.",
      "Adjust the first rate to make the two contributions cancel."],
    result:v=>productTrial("amProductReadings",v).report
  },
  amPolynomialProduct:{
    title:"Compare with expansion",fields:[position,["Product",1,poly.length,1],view],
    guide:["Try a pair of linear factors. Compare the tangent with the derivative after expansion.",
      "Test an input where one factor is zero.","Choose the final product and differentiate the square root as a power."],
    result:v=>productTrial("amPolynomialProduct",v).report
  },
  amWaveProduct:{
    title:"Combine changing waves",fields:[["Twelfths of π",-6,6,1],["Product",1,waves.length,1],view],
    guide:["Separate the two factors and differentiate in radians.","Look for two equal bars with opposite signs.",
      "Switch to the product with tangent and test both ends of the rail."],
    result:v=>productTrial("amWaveProduct",v).report
  },
  amMixedProduct:{
    title:"Check both factors",fields:[["Half steps",-2,4,1],["Product",1,mixed.length,1],view],
    guide:["Check the allowed inputs for each factor.","Find an input where a logarithm is zero.",
      "Compare that point with an input where the logarithm does not exist."],
    result:v=>productTrial("amMixedProduct",v).report
  }
};
export const isAmProductRuleModel=(key:string):key is AmProductRuleModel=>Object.hasOwn(amProductRuleLabs,key);
