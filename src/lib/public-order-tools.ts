import type {Activity} from "./public-activities";

type Fraction=[number,number];
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a)||1;
function reduce(n:number,d=1):Fraction{
  if(!d)return [0,0];
  const scale=gcd(n,d)*Math.sign(d);
  return [n/scale,d/scale];
}
const label=([n,d]:Fraction)=>!d?"Undefined":d===1?String(n):n+"/"+d;
export const operations=["+","−","×","÷","^"] as const;
type Operation=typeof operations[number];
export type Expression={formula:string;value:Fraction;answer:string;op?:Operation;children?:[Expression,Expression]};
function leaf(x:number):Expression{
  const fraction=reduce(Math.round(x*100),100);
  return {formula:x<0?"("+x+")":String(x),value:fraction,answer:String(x)};
}
function calc(l:Expression,op:Operation,r:Expression,formula?:string):Expression{
  const [a,b]=l.value,[c,d]=r.value;
  const value:Fraction=(!b||!d)?[0,0]:op==="+"?reduce(a*d+b*c,b*d):
    op==="−"?reduce(a*d-b*c,b*d):op==="×"?reduce(a*c,b*d):op==="÷"?reduce(a*d,b*c):reduce(a**c,b**c);
  const wrap=(e:Expression)=>e.op?"("+e.formula+")":e.formula;
  return {op,children:[l,r],value,answer:label(value),formula:formula||wrap(l)+" "+op+" "+wrap(r)};
}

export function fourFours([i,j,k,shape]:number[]){
  const [x,y,z]=[i,j,k].map(index=>operations[index]);
  const a=leaf(4);
  switch(shape){
    case 0:return calc(calc(calc(a,x,a),y,a),z,a);
    case 1:return calc(calc(a,x,calc(a,y,a)),z,a);
    case 2:return calc(calc(a,x,a),y,calc(a,z,a));
    case 3:return calc(a,x,calc(calc(a,y,a),z,a));
    default:return calc(a,x,calc(a,y,calc(a,z,a)));
  }
}
export const equalOps:[Operation,Operation][]=[["÷","×"],["−","+"],["×","÷"],["+","−"],["÷","÷"],["−","−"]];
const oneFigure=(v:number)=>{
  const scale=10**Math.floor(Math.log10(v));
  return Math.round(v/scale)*scale;
};
const price=(v:number)=>Math.round(v*100);
export function orderPaths(model:Exclude<OrderModel,"rootSpan">,v:number[]):Expression[]{
  const [a,b,c,d]=v.map(leaf);
  switch(model){
    case "priority":{
      const op=v[3]?"−":"+";
      return [calc(a,op,calc(b,"×",c),a.formula+" "+op+" "+b.formula+" × "+c.formula),calc(calc(a,op,b),"×",c)];
    }
    case "equalRank":{
      const [x,y]=equalOps[v[3]];
      return [calc(calc(a,x,b),y,c),calc(a,x,calc(b,y,c))];
    }
    case "fractionBar":
      return [calc(calc(a,"+",b),"÷",calc(c,"−",d)),calc(calc(a,"+",calc(b,"÷",c)),"−",d,a.formula+" + "+b.formula+" ÷ "+c.formula+" − "+d.formula)];
    case "fourTiles":return [fourFours(v)];
    case "signPower":
      return [calc(calc(leaf(0),"−",calc(a,"^",b),"−"+a.formula+"^"+b.formula),"+",c),
        calc(calc(leaf(-v[0]),"^",b),"+",c)];
    case "fractionMix":
      return [calc(calc(a,"+",calc(b,"÷",c)),"×",d),calc(a,"+",calc(calc(b,"÷",c),"×",d))];
    case "keypad":
      return [calc(calc(a,"+",b),"÷",c),calc(a,"+",calc(b,"÷",c)),calc(a,"÷",calc(b,"+",c)),calc(calc(a,"÷",b),"+",c)];
    case "shopEstimate":
      return [calc(calc(leaf(oneFigure(v[0])),"×",leaf(oneFigure(price(v[1]))/100)),"÷",c),calc(calc(a,"×",b),"÷",c)];
  }
}

const compare=(model:Exclude<OrderModel,"rootSpan">):Activity["result"]=>v=>orderPaths(model,v).map((e,i)=>{
  const prefix=model==="shopEstimate"?(i?"Exact":"Estimate"):model==="fourTiles"?"Value":"Route "+"ABCD"[i];
  return prefix+" "+(e.value[1]?e.answer:"cannot divide by zero");
}).join(" · ");
export type OrderModel="priority"|"equalRank"|"fractionBar"|"fourTiles"|"rootSpan"|"signPower"|"fractionMix"|"keypad"|"shopEstimate";
export const orderLabs:Record<OrderModel,Activity>={
  priority:{
    title:"Move the brackets",fields:[["First",-20,60,0.1],["Second",-15,20,0.1],["Multiplier",-16,16,0.1],["Minus",0,1,1]],
    guide:["Which branch of the tree must be calculated first?","Compare the two routes, then choose a multiplier of 1. Change the first number to zero and test another multiplier.","When can adding brackets leave the value unchanged?"],
    result:compare("priority")
  },
  equalRank:{
    title:"Tie at the same level",fields:[["First",0.1,144,0.1],["Second",0.1,24,0.1],["Third",0.1,15,0.1],["Pattern",0,5,1]],
    guide:["Which pair of operations shares a priority?","Route A groups from the left. Route B adds brackets on the right. Switch the operation pair and compare the two values.","Why can changing the grouping of divisions change the quotient?"],
    result:compare("equalRank")
  },
  fractionBar:{
    title:"Two sides of a fraction",fields:[["Top A",-40,80,1],["Top B",-30,60,1],["Bottom A",1,24,1],["Bottom B",0,20,1]],
    guide:["Which operations does the fraction bar group?","Compare a grouped numerator and denominator with the same keys typed in a line. Make the two bottom numbers equal.","Why must the denominator be checked before dividing?"],
    result:compare("fractionBar")
  },
  fourTiles:{
    title:"Four fours laboratory",fields:[["Sign 1",0,3,1],["Sign 2",0,3,1],["Sign 3",0,3,1],["Grouping",0,4,1]],
    guide:["Can you reach a target without changing any digit?","Tap a sign to cycle through the four operations. Move the grouping slider through all five trees. Record a way to make 1, 2, 3 and 4.","How can a different tree change the value even when the signs stay in the same order?"],
    result:compare("fourTiles")
  },
  rootSpan:{
    title:"Where does the root end?",fields:[["Inner side",1,12,1],["Extra side",1,8,1]],
    guide:["Which area lies under the root?","Change the small square and the extra width. Compare the root of the total area with the inner side plus the border area.","Why does extending the root symbol over the added area change the value?"],
    result:([a,b])=>"Whole root "+(a+b)+" · Short root plus border "+(a+(a+b)**2-a*a)
  },
  signPower:{
    title:"What is the base?",fields:[["Magnitude",1,12,1],["Exponent",1,4,1],["Add",-30,30,1]],
    guide:["Is the minus sign included in the base?","Compare taking the opposite after raising to a power with raising a negative base. Try an odd exponent, then an even one.","Which exponents give equal answers on both routes?"],
    result:compare("signPower")
  },
  fractionMix:{
    title:"Scale a mixed number",fields:[["Whole",0,15,1],["Numerator",1,15,1],["Denominator",1,16,1],["Scale",1,15,1]],
    guide:["Which part of the mixed number is being scaled?","Try a proper fraction. Compare scaling the whole sum on A with scaling only the fractional part on B. Double the scale.","What happens to the difference between the two routes?"],
    result:compare("fractionMix")
  },
  keypad:{
    title:"Check the entry",fields:[["First",0,100,0.01],["Second",0.01,100,0.01],["Third",0.01,50,0.01]],
    guide:["Which entry divides the whole sum?","Enter three numbers. Read A, B, C and D before revealing any steps. Copy one calculation into your calculator with the brackets shown.","How do you recognise an entry that divides only the last term of a sum?"],
    result:compare("keypad")
  },
  shopEstimate:{
    title:"Estimate a share",fields:[["Quantity",1,99,1],["Unit price",0.01,99.99,0.01],["People",1,9,1]],
    guide:["What should one person expect to pay?","Route A rounds the quantity and unit price to one significant figure. Route B keeps both exact. Share equally, keeping the number of people fixed.","Can rounding one value up and another down still give an overestimate?"],
    result:compare("shopEstimate")
  }
};
export const isOrderModel=(m:string):m is OrderModel=>Object.hasOwn(orderLabs,m);
