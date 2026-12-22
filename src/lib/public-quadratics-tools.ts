import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {combine} from "./public-simplifying-tools";
import {cubic,linear} from "./public-brackets-tools";

export type QuadraticsModel="qaBox"|"qaSquare"|"qaSplit"|"qaSign"|"qaZero";
const shift=(label:string):Limit=>[label,-9,9,1];
const factor=(n:number)=>"("+linear(1,n)+")";
export const pairRule=(a:number,b:number)=>combine([1,a+b,a*b],["x²","x",""]);
export function boxValues([a,b,c,x]:number[]){
  const sides=[x+a,x+b,x+c];
  const separate=sides.reduce((p,n)=>p*n,1);
  const expanded=x**3+(a+b+c)*x*x+(a*b+b*c+c*a)*x+a*b*c;
  return {sides,separate,expanded};
}
export function zeros([a,b,t]:number[]){
  const roots=Array.from(new Set([-a,-b])).sort((x,y)=>x-y);
  const y=(t+a)*(t+b),mid=-(a+b)/2,low=-((a-b)**2)/4;
  return {roots,y,mid,low};
}
export const quadraticsLabs:Record<QuadraticsModel,Activity>={
  qaBox:{
    title:"Build a variable cuboid",fields:[shift("Width shift"),shift("Height shift"),shift("Depth shift"),["Value of x",10,25,1],["Rotation",0,359,1]],
    guide:["Predict which changes will affect the coefficient of x².","Turn the box. Change x and compare the three lengths with their symbolic forms.","Why must all three dimensions stay positive, even if the polynomial can be evaluated at other inputs?"],
    result:v=>{const {separate,expanded}=boxValues(v);return "Volume · "+cubic(v)+" · product "+separate+" · polynomial "+expanded;}
  },
  qaSquare:{
    title:"Where is the middle term?",fields:[["Multiplier",1,5,1],shift("Shift"),["Value of x",10,16,1]],
    guide:["Find the two strips of equal area.","Reverse the shift. For a negative shift the corner has been subtracted twice, so restore it once.","What happens to the constant and middle terms when only the sign changes?"],
    result:([a,b,x])=>"Square · "+combine([a*a,2*a*b,b*b],["x²","x",""])+" · area "+(a*x+b)**2
  },
  qaSplit:{
    title:"Move the loose strip",fields:[["Outer side",10,20,1],["Cut side",1,9,1],["Rearrange",0,1,1]],
    guide:["Remove a small corner square.","Slide the lower piece through a quarter turn to build a rectangle.","Which two dimensions give the same area as the remaining L-shape?"],
    result:([a,b])=>a+"² − "+b+"² = "+(a-b)+" × "+(a+b)+" = "+(a*a-b*b)
  },
  qaSign:{
    title:"Test a signed pair",fields:[["First trial",-16,16,1],["Second trial",-16,16,1],["Target sum",-32,32,1],["Target product",-256,256,1]],
    guide:["Predict the signs from the product and sum.","Choose two trial numbers. Compare both totals to the targets.","Can reversing both signs keep the product but change the sum?"],
    result:([a,b,s,p])=>(a+b===s&&a*b===p?"Match · ":"Try again · ")+factor(a)+factor(b)+" = "+pairRule(a,b)
  },
  qaZero:{
    title:"Find every zero",fields:[shift("First shift"),shift("Second shift"),["Probe x",-10,10,1]],
    guide:["Predict each intercept from its bracket.","Move the probe to each zero. Then make the two shifts equal.","Why does a repeated factor produce only one distinct solution?"],
    result:v=>{const {roots,y}=zeros(v);return "x = "+roots.join(" or ")+" · probe height "+y;}
  }
};
export const isQuadraticsModel=(m:string):m is QuadraticsModel=>Object.hasOwn(quadraticsLabs,m);
