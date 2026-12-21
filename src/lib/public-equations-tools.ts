import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";
import {combine,unitTerm} from "./public-simplifying-tools";

export type EquationsModel="lnMachine"|"lnBalance"|"lnMove"|"lnClear"|"lnExpand";
export const linear=(a:number,b:number)=>combine([a,b],["x",""]);
const times=(k:number,s:string)=>unitTerm(k,"("+s+")");
export function isolate([a,b,c,d]:number[]){
  const k=a-c,r=d-b;
  if(!k)return r?"No solution":"All real x";
  return "x = "+value(r*Math.sign(k),Math.abs(k));
}
export function machine([a,b,t,firstAdd]:number[]){
  return firstAdd?{
    formula:times(a,linear(1,b))+" = "+t,operations:["Add "+b,"Multiply by "+a],
    back:["Divide by "+a,"Subtract "+b],middle:value(t,a),coeff:[a,a*b,0,t]
  }:{
    formula:linear(a,b)+" = "+t,operations:["Multiply by "+a,"Add "+b],
    back:["Subtract "+b,"Divide by "+a],middle:String(t-b),coeff:[a,b,0,t]
  };
}
export function balance([a,b,c,d,n,q]:number[]){
  const left=a*n+b*q,right=c*n+d*q;
  return {x:value(n,q),left:value(left,q),right:value(right,q),tilt:Math.sign(left-right),
    sign:left===right?"=":left>right?">":"<"};
}
export function prepare(model:"lnClear"|"lnExpand"|"lnMove",v:number[]){
  const [a,b,c,d,e,f]=v;
  if(model==="lnClear"){
    const common=c*f/highestFactor(c,f),p=common/c,q=common/f;
    return {start:"("+linear(a,b)+") / "+c+" = ("+linear(d,e)+") / "+f,action:"Multiply both sides by "+common,
      coeff:[a*p,b*p,d*q,e*q]};
  }
  if(model==="lnExpand"){
    return {start:times(a,linear(b,c))+" = "+times(d,linear(e,f)),action:"Expand each side",coeff:[a*b,a*c,d*e,d*f]};
  }
  return {start:"",action:"",coeff:v.slice(0,4)};
}
export function steps(model:"lnClear"|"lnExpand"|"lnMove",v:number[]){
  const {coeff,start,action}=prepare(model,v),[a,b,c,d]=coeff,k=a-c,r=d-b;
  const subtract=(n:number,name:string)=>n?(n<0?"Add ":"Subtract ")+unitTerm(Math.abs(n),name)+" on both sides":"Already clear";
  const rows=[[linear(a,b)+" = "+linear(c,d),action||"Start"]];
  if(start)rows.unshift([start,"Start"]);
  rows.push([linear(k,b)+" = "+d,subtract(c,"x")],[linear(k,0)+" = "+r,subtract(b,"")],
    [isolate(coeff),k?"Divide both sides by "+k:"Check the remaining statement"]);
  return rows;
}
const mult=(name:string):Limit=>[name,-12,12,1],offset=(name:string):Limit=>[name,-99,99,1];
const divisor=(name:string):Limit=>[name,1,12,1];
const basic=[mult("Left x"),offset("Left constant"),mult("Right x"),offset("Right constant")];
const stage=(n:number):Limit=>["Line",1,n,1];
export const equationsLabs:Record<EquationsModel,Activity>={
  lnMachine:{
    title:"Run the machine backwards",fields:[divisor("Multiplier"),offset("Add"),["Output",-150,150,1],["Add first",0,1,1]],
    guide:["Which operation comes last?","Follow the forward path, then undo the operations in reverse order. Swap the order on the same inputs. Check by running the answer forwards.","When does swapping these two operations leave the answer unchanged?"],
    result:v=>isolate(machine(v).coeff)
  },
  lnBalance:{
    title:"Test both sides",fields:[...basic,["Trial top",-150,150,1],divisor("Trial bottom")],
    guide:["Which side is larger at your trial value?","Choose a numerator and a positive denominator for x. The lower end shows the greater signed value. Change x until the two values agree.","If both x coefficients are equal, can a different trial value change the gap?"],
    result:v=>{const r=balance(v);return "At x = "+r.x+" · "+r.left+" "+r.sign+" "+r.right+" · "+isolate(v);}
  },
  lnMove:{
    title:"Keep the equation equal",fields:[...basic,stage(4)],
    guide:["How can one side be made free of x?","Move one line at a time. Read the operation applied to both sides. Set the two x coefficients equal and inspect the final statement.","How can you recognise no solution without dividing by zero?"],
    result:v=>isolate(v)
  },
  lnClear:{
    title:"Clear the denominators",fields:[mult("Left x"),offset("Left constant"),divisor("Left divisor"),mult("Right x"),offset("Right constant"),divisor("Right divisor"),stage(5)],
    guide:["Which factor clears both numerical denominators?","Multiply both sides by their lowest common multiple. Watch the multiplier reach every term in each numerator. Check the simplified lines.","Why must the entire numerator be treated as one expression?"],
    result:v=>isolate(prepare("lnClear",v).coeff)
  },
  lnExpand:{
    title:"Open both brackets",fields:[mult("Left factor"),mult("Left x"),offset("Left constant"),mult("Right factor"),mult("Right x"),offset("Right constant"),stage(5)],
    guide:["Which signs change during expansion?","Expand each bracket before collecting x terms. Switch the sign of an outside factor and compare the new row with the previous one.","Why is it unsafe to divide both sides by an expression that might be zero?"],
    result:v=>isolate(prepare("lnExpand",v).coeff)
  }
};
export const isEquationsModel=(m:string):m is EquationsModel=>Object.hasOwn(equationsLabs,m);
