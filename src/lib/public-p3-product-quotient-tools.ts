import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3ProductQuotientModel="p3AreaRate"|"p3ProductTrace"|"p3QuotientTerms"|"p3RatioHole"|"p3ProductChain";
const pairs=[[3,2,4,1],[5,3,1,2],[4,2,-1,3],[0,4,2,-1],[3,0,1,2],[6,-3,2,1]];
const shifts=[1,-1,0];
export function productQuotientTrial(model:P3ProductQuotientModel,values:number[]){
  const area=model==="p3AreaRate",product=model==="p3ProductTrace",quotient=model==="p3QuotientTerms",
    hole=model==="p3RatioHole",chain=model==="p3ProductChain";
  const [probe,i,j,view]=values,step=2**(-probe),x=probe/4;
  const width=2+i,height=2+j,dw=step,dh=2*step;
  const corner=dw*dh,chord=(width*dh+height*dw+corner)/step;
  const [p,q,r,s]=pairs[quotient?probe:0];
  const [u,v,du,dv]=i&&quotient?[q,p,s,r]:[p,q,r,s];
  const first=du*v,second=u*dv,divide=quotient&&j===0;
  const rate=divide?v===0?null:(first-second)/(v*v):first+second;
  const edge=shifts[i];
  const value=(z:number)=>hole?z===edge?null:z+edge:chain?
    i===0?z*Math.exp(-z*z):i===1?z*Math.sin(z*z):z/(1+z*z):
    i===0?z*Math.exp(z):i===1?z*Math.sin(z):z>0?z*Math.log(z):null;
  const grad=(z:number)=>hole?z===edge?null:1:chain?
    i===0?(1-2*z*z)*Math.exp(-z*z):i===1?Math.sin(z*z)+2*z*z*Math.cos(z*z):(1-z*z)/(1+z*z)**2:
    i===0?(1+z)*Math.exp(z):i===1?Math.sin(z)+z*Math.cos(z):z>0?Math.log(z)+1:null;
  const y=value(x),m=grad(x);
  const expression=area?"A=uv,\\quad \\Delta u=h,\\quad \\Delta v=2h":quotient?divide?"y=u/v":"y=uv":
    hole?["y=\\frac{x^2-1}{x-1}","y=\\frac{x^2-1}{x+1}","y=\\frac{x^2}{x}"][i]:
    "y="+(chain?["xe^{-x^2}","x\\sin(x^2)","\\frac{x}{1+x^2}"]:["xe^x","x\\sin x","x\\ln x"])[i];
  const formula=area?"\\frac{\\Delta A}{h}=v+2u+2h":divide?"y'=\\frac{u'v-uv'}{v^2}":quotient?"y'=u'v+uv'":
    hole?"y'=1,\\quad x\\ne "+edge:
    "y'="+(chain?["(1-2x^2)e^{-x^2}","\\sin(x^2)+2x^2\\cos(x^2)","\\frac{1-x^2}{(1+x^2)^2}"]:
    ["(1+x)e^x","\\sin x+x\\cos x","\\ln x+1"])[i];
  const title=area?"Grow both sides":product?"Follow both product terms":quotient?"Keep the order of the terms":
    hole?"Find the missing point":"Keep the inner derivative";
  const caption=area?"h = "+step:quotient?"u = "+u+" · v = "+v+" · u′ = "+du+" · v′ = "+dv:
    "x = "+x+" · y = "+read(y);
  const label=area?"Average rate "+read(chord):quotient?rate===null?"Zero denominator":"Rate = "+read(rate):
    m===null?"No tangent here":"Gradient = "+read(m);
  const report=label+". "+(area?"Corner "+read(corner)+". Limit "+(height+2*width)+".":
    quotient?"First term "+first+". Second term "+second+".":
    hole?"Exclude x = "+edge+".":product&&y!==null?"First term "+read([Math.exp(x),Math.sin(x),Math.log(x)][i])+".":
    "Input "+x+".");
  const hint=area?"After division by h, the two side strips give the limiting rate. The corner contributes 2h, which tends to zero.":
    quotient?"Read the signed terms in order. For a product add them. For a quotient subtract the second and divide by the square of the denominator.":
    hole?"Cancelling simplifies the curve but leaves a missing point. No tangent exists at that input.":
    product?"Read the contribution from differentiating x. Combine it with the contribution from differentiating the second factor.":
    "First identify the outer product or quotient. Include the rate of the inner square when differentiating the second part.";
  return {area,product,quotient,hole,chain,probe,i,j,view,step,x,width,height,dw,dh,corner,chord,u,v,du,dv,
    first,second,divide,rate,edge,value,grad,y,m,expression,formula,title,caption,label,report,hint};
}
function lab(model:P3ProductQuotientModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>productQuotientTrial(model,v).report};
}
const curves:Activity["fields"]=[["Quarter steps",-6,6,1],["Example",0,2,1],["Show derivative",0,1,1]];
export const p3ProductQuotientLabs:Record<P3ProductQuotientModel,Activity>={
  p3AreaRate:lab("p3AreaRate","Split a change in area",[["Halvings",0,6,1],["Extra width",0,3,1],["Extra height",0,3,1]],[
    "Read the side lengths and rates.","Identify two strips and a small corner.","Halve h repeatedly and compare the limiting rate."
  ]),
  p3ProductTrace:lab("p3ProductTrace","Inspect the two contributions",curves,[
    "Move the tangent to zero.","Add the derivative graph.","Check a point where the two terms cancel."
  ]),
  p3QuotientTerms:lab("p3QuotientTerms","Compare a quotient with a product",[["Data set",0,5,1],["Reverse order",0,1,1],["Product",0,1,1]],[
    "Read both signed terms.","Change the order of the functions.","Compare the effect on the product and the quotient."
  ]),
  p3RatioHole:lab("p3RatioHole","Keep the original exclusion",curves,[
    "Locate the missing point.","Try the simplified slope there.","Move to a nearby valid input."
  ]),
  p3ProductChain:lab("p3ProductChain","Check a composite factor",curves,[
    "Read the sign of the slope.","Toggle the derivative.","Identify the turning points of the new curve."
  ])
};
export const isP3ProductQuotientModel=(key:string):key is P3ProductQuotientModel=>Object.hasOwn(p3ProductQuotientLabs,key);
