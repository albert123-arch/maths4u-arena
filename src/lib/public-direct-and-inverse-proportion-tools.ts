import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type VariationModel="varFind"|"varSolve"|"varCompare"|"varPair"|"varScale";
export const powers=[1,2,3,1/2,1/3],features=["x","x²","x³","√x","∛x"];
export const lawName=(rule:number)=>(rule>5?"Inverse in ":"Direct in ")+features[(rule-1)%5];
export const powerOf=(rule:number)=>powers[(rule-1)%5]*(rule>5?-1:1);
export const cleanVariation=(x:number)=>Number(x.toPrecision(7));
export function variation([rule,x,y,test]:number[],reverse=false){
  const exponent=powerOf(rule),k=y/(x**exponent);
  const output=(n:number)=>n===0&&exponent<0?null:k*n**exponent;
  const input=reverse?(test/k)**(1/exponent):test;
  return {k,exponent,output,input,result:output(input)};
}
export function twoInputs([k,x,z,square]:number[]){
  const numerator=square?x*x:x;
  return {numerator,value:k*numerator/z};
}
const choice:Limit=["Law number",1,10,1],amount=(name:string):Limit=>[name,0.5,250,0.5],
  known:Limit[]=[choice,amount("Known x"),amount("Known y")];
const guide="Laws 1 to 5 use x, its square, cube, square root and cube root in that order. Laws 6 to 10 use their reciprocals. Use positive variables here.";
export const variationLabs:Record<VariationModel,Activity>={
  varFind:{
    title:"Calibrate a variation law",fields:[...known,["New x",0,150,0.5],["Reveal constant",0,1,1]],
    guide:[guide,"Use the known point to find the constant. Change the input, keeping the known point fixed. The graph shows the positive branch. Zero tests the boundary of the model.",
      "Why do different rules that pass through one point predict different values at a second point?"],
    result:v=>{const r=variation(v);return "k = "+cleanVariation(r.k)+" · "+(r.result===null?"zero is outside the domain":"y = "+cleanVariation(r.result));}
  },
  varSolve:{
    title:"Work backwards to x",fields:[...known,amount("Target y"),["Reveal input",0,1,1]],
    guide:[guide,"Use the known pair to obtain k, then isolate the power or root of x. Trace across from the second y-value and down to the positive solution.",
      "Which operation reverses taking a square root? Why do some models need a positive-domain condition?"],
    result:v=>{const r=variation(v,true);return "k = "+cleanVariation(r.k)+" · x = "+cleanVariation(r.input);}
  },
  varCompare:{
    title:"Compare direct and inverse models",fields:[["Power or root",1,5,1],amount("Known x"),amount("Known y"),amount("Test x")],
    guide:["The solid line is direct and the dashed line inverse in the same power or root. Both pass through the chosen pair.",
      "Try another positive x. Read the two predictions. A second observation can rule out one of the proposed models.",
      "For a given power, what would you multiply or divide by to recover a constant?"],
    result:v=>"Direct "+cleanVariation(variation(v).result!)+" · inverse "+cleanVariation(variation([v[0]+5,...v.slice(1)]).result!)
  },
  varScale:{
    title:"Scale the input",fields:[choice,["Multiplier of x",0.25,16,0.25],amount("Original y")],
    guide:[guide,"Change the input multiplier. Both quantities start positive. The effect on y depends on the power and on whether the relationship is direct or inverse.",
      "Can two changes undo each other? Predict the result of scaling by four and then by one quarter."],
    result:([rule,f,y])=>{const m=f**powerOf(rule);return "Output factor "+cleanVariation(m)+" · new y "+cleanVariation(m*y);}
  },
  varPair:{
    title:"Change two inputs separately",fields:[amount("Constant k"),amount("Input x"),amount("Divisor z"),["Square x",0,1,1]],
    guide:["Start with y = kx/z. The switch replaces x by its square in the numerator. Keep the denominator positive.",
      "Hold z fixed while changing x. Reset and hold x fixed while changing z. Then change both by the same factor.",
      "When does changing both variables by the same factor leave y unchanged?"],
    result:v=>{const {numerator,value}=twoInputs(v);return "Numerator "+cleanVariation(v[0]*numerator)+" · y = "+cleanVariation(value);}
  }
};
export const isVariationModel=(m:string):m is VariationModel=>Object.hasOwn(variationLabs,m);
