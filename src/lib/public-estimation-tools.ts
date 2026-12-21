import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {byFigures} from "./public-rounding-tools";

export type EstimationModel="estCompare"|"estChoose"|"estRoot"|"estError"|"estBudget";
export const signs=["+","−","×","÷"];
const units=(x:number)=>Math.round(x*100);
export const replace=(x:number,k:number)=>Number(byFigures(units(x),2,k));
type Ratio=[number,number];
function calculate(x:number,y:number,op:number):Ratio{
  const a=units(x),b=units(y);
  if(op===0)return [a+b,100];
  if(op===1)return [a-b,100];
  if(op===2)return [a*b,10000];
  return [a,b];
}
// Only the final label is rounded. The comparison uses the original integer ratios.
function label([n,d]:Ratio,places=6){
  const factor=10**places,t=BigInt(Math.abs(n))*BigInt(factor);
  const scaled=(t*BigInt(2)+BigInt(d))/BigInt(2*d);
  return {value:n/d,text:(t%BigInt(d)?"≈ ":"= ")+String(Math.sign(n)*Number(scaled)/factor)};
}
export function compare(v:number[],custom=false){
  const [a,b]=v,op=custom?v[4]:v[2];
  const x=custom?v[2]:replace(a,v[3]),y=custom?v[3]:replace(b,v[3]);
  const actual=calculate(a,b,op),estimate=calculate(x,y,op);
  const delta=estimate[0]*actual[1]-actual[0]*estimate[1];
  return {a,b,op,x,y,actual:label(actual),estimate:label(estimate),
    direction:delta>0?"Overestimate":delta<0?"Underestimate":"Exact match"};
}
export function squareCheck([n,g]:number[]){
  const lower=Math.floor(Math.sqrt(n)),upper=lower*lower===n?lower:lower+1;
  return {lower,upper,square:g*g,side:g*g<n?"too small":g*g>n?"too large":"exact"};
}
export function relative([value,guess]:number[]){
  const distance=Math.abs(units(value)-units(guess));
  return {gap:distance/100,percent:label([distance*100,units(value)],2)};
}
export function budget([n,price,limit]:number[]){
  const rounded=replace(price,1),spent=n*units(price),estimate=n*units(rounded),money=units(limit);
  return {rounded,total:spent/100,estimate:estimate/100,enough:spent<=money,predicted:estimate<=money,balance:(money-spent)/100};
}
const field=(name:string):Limit=>[name,.01,999.99,.01];
const op:Limit=["Operation",0,3,1];
function comparison(custom:boolean):Activity{
  const fields:Limit[]=[field("First"),field("Second")];
  if(custom)fields.push(field("Replace first"),field("Replace second"),op);
  else fields.push(op,["Figures",1,3,1]);
  return {
    title:custom?"Try convenient numbers":"Predict before calculating",fields,
    guide:custom?["Which nearby values work well together?","Choose easy replacements. Try a multiple of the divisor, or change both factors in opposite directions. Check how close your result is.","Why can rounding both numbers to one figure lose a useful difference?"]:
      ["Will the estimate be high or low?","Round each input to the same number of significant figures. Switch the operation and compare the two results. Try inputs that are very close.","Which changes to the inputs make a positive quotient larger?"],
    result:v=>{const r=compare(v,custom);return "Estimate "+r.estimate.text+" · original "+r.actual.text+" · "+r.direction;}
  };
}
export const estimationLabs:Record<EstimationModel,Activity>={
  estCompare:comparison(false),
  estChoose:comparison(true),
  estRoot:{
    title:"Trap a square root",fields:[["Number",1,10000,1],["Trial root",1,100,1]],
    guide:["Which square numbers are either side of this number?","Place your trial square beside the target area. Test a smaller or larger whole-number side length until you find the nearest squares.","What changes when the target is itself a square?"],
    result:v=>{const r=squareCheck(v);return v[1]+"² = "+r.square+" · "+r.side+" · "+(r.lower===r.upper?"√"+v[0]+" = "+r.lower:r.lower+" < √"+v[0]+" < "+r.upper);}
  },
  estError:{
    title:"Measure the miss",fields:[["Actual",.01,9999.99,.01],["Estimate",0,9999.99,.01]],
    guide:["What fraction of the actual value is the gap?","Use the absolute difference and divide by the positive actual value, then multiply by 100. Compare equal gaps for two different actual values.","Can a small absolute error still mean a large percentage error?"],
    result:v=>{const r=relative(v);return "Absolute error = "+r.gap+" · percentage error "+r.percent.text+"%";}
  },
  estBudget:{
    title:"Will the money cover it?",fields:[["Quantity",1,200,1],["Price",.01,99.99,.01],["Budget",1,20000,1]],
    guide:["Does the decision depend on a few cents?","Keep the quantity fixed and round only the price to one significant figure. Compare both costs with the budget. Move the budget between the totals.","When is an estimate alone too close to call?"],
    result:v=>{const r=budget(v);return "Estimate $"+r.estimate.toFixed(2)+" · cost $"+r.total.toFixed(2)+" · $"+Math.abs(r.balance).toFixed(2)+(r.enough?" left":" short");}
  }
};
export const isEstimationModel=(m:string):m is EstimationModel=>Object.hasOwn(estimationLabs,m);
