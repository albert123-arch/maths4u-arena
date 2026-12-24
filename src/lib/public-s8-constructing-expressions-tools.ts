import type {Activity} from "./public-activities";

export const decimal=(x:number)=>Number(x.toFixed(3));
export function routeSteps([x,a,b,d,route]:number[]){
  const plus=b<0?"− "+(-b):"+ "+b;
  const values=[
    [a*x,a*x+b,(a*x+b)/d],
    [x+b,a*(x+b),a*(x+b)/d],
    [a*x,a*x/d,a*x/d+b],
    [a*x,a*x/d,b-a*x/d]
  ][route];
  const times="× "+a,divide="÷ "+d,ops=[
    [times,plus,divide],[plus,times,divide],[times,divide,plus],[times,divide,"from "+b]
  ][route];
  return {values,ops,output:values[2]};
}
export function measureFrame([w,a,d,b]:number[]){
  const h=w*a/d+b;
  return {w,h,perimeter:2*(w+h),area:w*h};
}
export type BuildExpressionsModel="s8Route"|"s8Frame"|"s8Costs";
export const buildExpressionsLabs:Record<BuildExpressionsModel,Activity>={
  s8Route:{title:"Follow the order of operations",
    fields:[["Input x",-20,30,1],["Multiplier",1,12,1],["Fixed number",-40,60,1],["Divisor",1,12,1],["Order",0,3,1],["Show results",0,1,1]],
    guide:["Translate each instruction into one step. A divisor of one leaves the input unchanged.",
      "Change the order. The final instruction ‘from’ means subtract the current amount from the fixed number. Reveal each intermediate value.",
      "Try a second input. One matching result alone cannot prove two rules equivalent. Results are shown to at most three decimal places."],
    result:v=>"Steps "+routeSteps(v).values.map(decimal).join(" → ")},
  s8Frame:{title:"Build a rectangle from its width",
    fields:[["Width w",1,30,1],["Numerator",1,8,1],["Denominator",1,8,1],["Extra height",0,15,1],["Show measures",0,1,1]],
    guide:["Read the height as a multiple of the width plus an extra length. The striped part at the top is the extra length.",
      "Vary the width. Predict the perimeter by following all four sides and the area by multiplying adjacent sides.",
      "Double the width and test your prediction, first without an extra length and then with one. Results are rounded to at most three decimal places."],
    result:v=>{const r=measureFrame(v);return "Height "+decimal(r.h)+" · perimeter "+decimal(r.perimeter)+" · area "+decimal(r.area);}},
  s8Costs:{title:"One fixed charge or one per item?",
    fields:[["Price x",1,24,1],["Price y",1,24,1],["Items at x",0,10,1],["Items at y",0,10,1],["Fixed charge",0,30,1],["Once, each item or x items only",0,2,1]],
    guide:["The two rows show the items. Write the price of each row as a count times the price of one item.",
      "The charge can apply once per order, to every item or only to the x items. The model counts an order even when both rows are empty.",
      "Change one count and compare the two totals. When is the total independent of the way the charge is applied?"],
    result:([x,y,a,b,f,each])=>{const charge=f*(each===2?a:each?a+b:1);return "Goods "+(a*x+b*y)+" · charge "+charge+" · total "+(a*x+b*y+charge);}}
};
export const isBuildExpressionsModel=(m:string):m is BuildExpressionsModel=>Object.hasOwn(buildExpressionsLabs,m);
