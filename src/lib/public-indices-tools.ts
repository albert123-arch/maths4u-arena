import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type IndicesModel="powerOrTimes"|"minusScope"|"joinPowers"|"cancelPowers"|"nestedPower"|"twinIndices"|"reciprocalRamp"|"indexMove"|"fractionRoute"|"rootDomain"|"sameBase";
const binary:Limit=["Divide · 0 no, 1 yes",0,1,1];
const count=(name:string):Limit=>[name,1,9,1];
const signed=(name:string):Limit=>[name,-9,9,1];
const base:Limit=["Base",2,10,1];
export function indexLabel(n:number){
  return [...String(n)].map(d=>d==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]).join("");
}
export const reciprocal=(a:number,n:number)=>n<0&&a!==1?"1/"+a**(-n):String(a**n);
export const powerOf=(name:string,n:number)=>n===0?"1":name+(n===1?"":indexLabel(n));
export const scopeValue=(a:number,n:number,inside:number)=>a===0&&n===0?"Undefined":String(inside?(-a)**n:-(a**n));
export function positivePowers(x:number,y=0){
  const group=(a:number,b:number)=>(a>0?powerOf("x",a):"")+(b>0?powerOf("y",b):"")||"1";
  const bottom=group(-x,-y);
  return group(x,y)+(bottom==="1"?"":" / ("+bottom+")");
}
export function rootStatus(value:number,n:number){
  if(value<0&&n%2===0)return "No real root";
  const near=Math.floor(Math.abs(value)**(1/n)+1e-9),sign=value<0?-1:1;
  return near**n===Math.abs(value)?"Root "+(near*sign):
    "Root between "+(sign===1?near:-near-1)+" and "+(sign===1?near+1:-near);
}
export function exponentAnswer([,a,b,c,d]:number[]){
  if(a===c)return b===d?"All real x":"No solution";
  let p=(d-b)*Math.sign(a-c),q=Math.abs(a-c);
  let m=Math.abs(p),n=q;
  while(n)[m,n]=[n,m%n];
  p/=m;q/=m;
  return "x = "+p+(q===1?"":"/"+q);
}
export const indicesLabs:Record<IndicesModel,Activity>={
  powerOrTimes:{
    title:"Power or multiple?",fields:[["Base",1,12,1],["Index",1,7,1]],
    guide:["Which is larger, a power or a multiple?","Try base 3 with index 2. Then reduce the base to 2 and compare again.","Why can two different operations occasionally agree?"],
    result:([b,n])=>"Power "+b**n+" · multiple "+b*n
  },
  minusScope:{
    title:"Move the minus sign",fields:[["Magnitude",0,10,1],["Index",0,7,1],["Minus inside · 0 no, 1 yes",0,1,1]],
    guide:["Will an even index give a positive value here?","Move the minus sign into the base. Switch between adjacent indices.","Why does an outside minus survive an even index?"],
    result:([b,n,inBase])=>"Value · "+scopeValue(b,n,inBase)
  },
  joinPowers:{
    title:"Connect two chains",fields:[count("First index"),count("Second index")],
    guide:["How many factors will the joined chain contain?","Keep the first count fixed and add one factor to the second chain.","What has to match before indices can be added?"],
    result:([a,b])=>"Product "+powerOf("x",a+b)+" · "+(a+b)+" factors"
  },
  cancelPowers:{
    title:"Pair across the bar",fields:[count("Top index"),count("Bottom index")],
    guide:["Which side will keep unpaired factors?","Try equal indices, then move the bottom index above the top one.","Why must x stay non-zero even when all the pairs cancel?"],
    result:([a,b])=>"Index "+(a-b)+" · "+positivePowers(a-b)+" · x ≠ 0"
  },
  nestedPower:{
    title:"Raise the whole group",fields:[["Coefficient",-5,5,1],["Inner index",1,6,1],["Outer index",1,4,1]],
    guide:["Will the coefficient be repeated as well?","Choose a negative coefficient. Add a row and compare the signs.","How does counting all the x tiles explain the index rule?"],
    result:([a,m,n])=>"Coefficient "+a**n+" · "+(a===0?"zero product":"x index "+m*n)
  },
  twinIndices:{
    title:"Keep the bases apart",fields:[count("First x"),count("First y"),count("Second x"),count("Second y"),binary],
    guide:["Which variable will have more factors?","Switch the operation. Read each letter in its own column. Use non-zero x and y.","Can an extra x cancel an extra y?"],
    result:([a,b,c,d,divide])=>{
      const m=a+(divide?-c:c),n=b+(divide?-d:d);
      return "Indices "+m+", "+n+" · "+positivePowers(m,n);
    }
  },
  reciprocalRamp:{
    title:"Step through zero",fields:[base,["Index",-6,6,1]],
    guide:["Predict the next value as the index decreases by one.","Move from 2 to 1 to 0 and then below zero. Change the base.","Which operation takes you one step to the left every time?"],
    result:([a,n])=>a+indexLabel(n)+" = "+reciprocal(a,n)
  },
  indexMove:{
    title:"Move on the index line",fields:[signed("First index"),signed("Second index"),binary],
    guide:["Will the second power move the index right or left?","Start with a negative second index. Compare multiplying and dividing by that power.","How does the reciprocal reverse the direction? Assume x is non-zero."],
    result:([a,b,divide])=>{
      const n=a+(divide?-b:b);
      return "Index "+n+" · "+positivePowers(n)+" · x ≠ 0";
    }
  },
  fractionRoute:{
    title:"Root, power, reciprocal",fields:[["Root value",1,10,1],["Root order",2,5,1],["Numerator",-5,5,1]],
    guide:["Which part of the index chooses the root?","Keep the denominator and root value fixed. Reverse the sign of the numerator.","Why is the base always positive in this model?"],
    result:([r,n,m])=>"Base "+r**n+" · root "+r+" · value "+reciprocal(r,m)
  },
  rootDomain:{
    title:"Find a real root",fields:[["Input",-125,125,1],["Root order",2,5,1],["Test integer",-6,6,1]],
    guide:["Which root orders allow negative inputs?","Try −8 with orders 2 and 3. Test a negative integer and compare its power with the input.","What changes if the order is even? Use the non-negative root for an even order."],
    result:([a,n,t])=>rootStatus(a,n)+" · test power "+t**n
  },
  sameBase:{
    title:"Match the exponents",fields:[base,["Left x coefficient",0,6,1],["Left constant",-12,12,1],["Right x coefficient",0,6,1],["Right constant",-12,12,1],["Test x",-9,9,.5]],
    guide:["When will equal bases greater than 1 give equal powers?","Change x to bring the two exponents together. Try equal x coefficients on both sides.","How do you tell one solution, no solution and infinitely many solutions apart?"],
    result:exponentAnswer
  }
};
export const isIndicesModel=(m:string):m is IndicesModel=>Object.hasOwn(indicesLabs,m);
