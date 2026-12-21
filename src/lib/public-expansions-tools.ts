import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {combine,unitTerm} from "./public-simplifying-tools";

export type ExpansionsModel="exRows"|"exNest"|"exMix"|"exCancel"|"exCubic";
const letters=["x³","x²","x",""];
const linear=(a:number,b:number)=>"("+combine([a,b],["x",""])+")";
const sign=(n:number)=>n<0?" − ":" + ";
const factor=(n:number)=>n===1?"":n===-1?"−":unitTerm(n,"");
function parts(model:ExpansionsModel,[a,b,c,d,e,f]:number[]){
  switch(model){
    case "exRows":return {
      formula:factor(a)+linear(b,c)+sign(d)+factor(Math.abs(d))+linear(e,f),
      top:[a*b,a*c],bottom:[d*e,d*f],names:["First bracket","Second bracket"]
    };
    case "exNest":return {
      formula:factor(a)+"["+unitTerm(b,"x")+sign(c)+factor(Math.abs(c))+linear(d,e)+"]",
      top:[a*b,0],bottom:[a*c*d,a*c*e],names:["Direct term","Inner bracket"]
    };
    case "exMix":return {
      formula:"x"+linear(a,b)+sign(c)+factor(Math.abs(c))+linear(d,e),
      top:[a,b,0],bottom:[0,c*d,c*e],names:["Multiply by x","Other product"]
    };
    case "exCancel":{
      const k=e?-1:1;
      return {
        formula:linear(1,a)+linear(1,b)+sign(k)+linear(1,c)+linear(1,d),
        top:[1,a+b,a*b],bottom:[k,k*(c+d),k*c*d],names:["First product","Signed second"]
      };
    }
    case "exCubic":return {
      formula:linear(a,b)+"("+combine([1,c,d],["x²","x",""])+")",
      top:[a,a*c,a*d,0],bottom:[0,b,b*c,b*d],names:["Linear factor","Constant factor"]
    };
  }
}
export function expand(model:ExpansionsModel,v:number[]){
  const p=parts(model,v),symbols=letters.slice(-p.top.length);
  const totals=p.top.map((x,i)=>x+p.bottom[i]),focus=v[v.length-1]-1;
  const columns=symbols.map((s,i)=>({
    name:s||"Constant",top:unitTerm(p.top[i],s),bottom:unitTerm(p.bottom[i],s),total:unitTerm(totals[i],s)
  }));
  return {...p,symbols,totals,focus,columns,answer:combine(totals,symbols)};
}
const number=(label:string):Limit=>[label,-9,9,1];
function lab(model:ExpansionsModel,title:string,labels:string[],width:number,guide:Activity["guide"]):Activity{
  const fields:Limit[]=labels.map(number);
  if(model==="exCubic")fields[3]=["Second units",-20,20,1];
  if(model==="exCancel")fields.push(["Subtract",0,1,1]);
  fields.push(["Column",1,width,1]);
  return {title,fields,guide,result:v=>"Collected · "+expand(model,v).answer};
}
export const expansionsLabs:Record<ExpansionsModel,Activity>={
  exRows:lab("exRows","Combine signed rows",["First outside","First x","First units","Next outside","Next x","Next units"],2,
    ["What does the minus sign multiply?","Read the signed multiplier before each bracket. Trace the x column, then the units. Reverse the second multiplier and check which terms change.","How could both x terms cancel while the constant survives?"]),
  exNest:lab("exNest","Two levels of brackets",["Outer","Direct x","Inner factor","Inner x","Inner units"],2,
    ["Which factor reaches every term?","Follow the direct term through the outer bracket. Then follow each inner term through both multipliers. Switch the inner sign.","How many negative factors does each path contain?"]),
  exMix:lab("exMix","Two products, three powers",["First x","First units","Next outside","Next x","Next units"],3,
    ["Where can an x² term come from?","Multiply the first bracket by x. Put its products into the first row. Trace the two linear terms and make them cancel.","Can a constant from the second bracket change the coefficient of x²?"]),
  exCancel:lab("exCancel","Combine two quadratic products",["First shift","Second shift","Third shift","Fourth shift"],3,
    ["What changes if the operation is subtraction?","Read the second row with its sign included. Switch between adding and subtracting. Check all three columns individually.","When will the difference be independent of x?"]),
  exCubic:lab("exCubic","From two rows to a cubic",["First x","First units","Second x","Second units"],4,
    ["Which products create the middle powers?","Multiply the quadratic first by the linear term and then by the constant. Trace one column at a time and adjust a coefficient to make a middle term disappear.","Which two terms must be multiplied to give the constant?"])
};
export const isExpansionsModel=(m:string):m is ExpansionsModel=>Object.hasOwn(expansionsLabs,m);
