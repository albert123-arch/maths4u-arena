import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";
import {combine} from "./public-simplifying-tools";

export type RationalExpressionsModel="arPull"|"arPower"|"arBlock"|"arSingle"|"arCancel"|"arJoin"|"arNumber"|"arTwin"|"arSum";
export const lin=(a:number,b:number)=>combine([a,b],["x",""]);
export const bin=(h:number)=>"("+lin(1,h)+")";
const raised=(s:string,i:number)=>i?s+(i>1?"⁰¹²³⁴⁵⁶"[i]:""):"";
const product=(a:number,t:string)=>!a?"0":a===1&&t?t:a===-1&&t?"−"+t:a+t;
const at=(n:number,d:number)=>!d?"not defined":value(d<0?-n:n,Math.abs(d));
export const domain=(holes:number[])=>Array.from(new Set(holes.map(x=>-x))).sort((a,b)=>a-b);
const list=(holes:number[])=>"Exclude "+domain(holes).join(", ");
const quotient=(p:string,q:string)=>q==="1"?p:p+" / ("+q+")";
export function reducePowers(v:number[],block:boolean){
  const [a,b]=v,[p,q,r,s]=block?[v[3],v[4],0,0]:v.slice(2);
  const letter=block?bin(v[2]):"x";
  const f=highestFactor(Math.abs(a),b),u=Math.min(p,q),w=Math.min(r,s);
  const factors=(i:number,j:number)=>raised(letter,i)+raised("y",j);
  const top=product(a,factors(p,r)),bottom=product(b,factors(q,s));
  const shared=product(f,factors(u,w)),left=product(a/f,factors(p-u,r-w)),right=product(b/f,factors(q-u,s-w));
  return {p,q,r,s,letter,top,bottom,shared,left,right,result:!a?"0":quotient(left,right)};
}
export function cancelling(model:RationalExpressionsModel,v:number[]){
  const [a,b,c,d,divide]=v,join=model==="arJoin",single=model==="arSingle";
  const top=join?[a,divide?d:c]:[a,b],bottom=join?[b,divide?c:d]:single?[a]:[a,c];
  const holes=join?(divide?[b,d,c]:[b,d]):bottom;
  const remaining=[...bottom],pairs=top.map(x=>{
    const i=remaining.indexOf(x);
    if(i<0)return false;
    remaining.splice(i,1);
    return true;
  });
  const keep=top.filter((_,i)=>!pairs[i]);
  const format=(ns:number[])=>ns.map(bin).join("")||"1";
  const result=quotient(format(keep),format(remaining));
  const x=single?c:join?v[5]:d;
  const evaluate=(ns:number[])=>ns.reduce((t,n)=>t*(x+n),1);
  const original=domain(holes).includes(x)?"not defined":at(evaluate(top),evaluate(bottom));
  const reduced=at(evaluate(keep),evaluate(remaining));
  return {top,bottom,holes,keep,remaining,result,x,original,reduced,rule:list(holes)};
}
export function adding(model:RationalExpressionsModel,v:number[]){
  const twin=model==="arTwin",numeric=model==="arNumber";
  const [a,b,h,c,d,k,plus]=twin?[v[0],v[1],v[4],v[2],v[3],v[4],v[5]]:v;
  const sign=plus?1:-1,op=plus?"+":"−";
  const L=numeric?h*k/highestFactor(h,k):0;
  const m=numeric?L/h:1,n=numeric?L/k:1,dual=!numeric&&h!==k;
  const bottom=numeric?String(L):dual?bin(h)+bin(k):lin(1,h);
  const lhs=lin(a,b),rhs=lin(c,d);
  const weights=dual?[lin(1,k),lin(1,h)]:[String(m),String(n)];
  const top=dual?[a+sign*c,a*k+b+sign*(c*h+d),b*k+sign*d*h]:[0,m*a+sign*n*c,m*b+sign*n*d];
  const numerator=combine(top,["x²","x",""]);
  return {lhs,rhs,weights,op,top,numerator,bottom,rule:numeric?"":list([h,k]),left:numeric?String(h):lin(1,h),right:numeric?String(k):lin(1,k)};
}
const side=(name:string):Limit=>[name,-9,9,1];
const power=(name:string):Limit=>[name,0,6,1];
const probe=side("Test input x"),plus:Limit=["Add rather than subtract",0,1,1];
const factors:Limit[]=[side("Common shift"),side("Other top shift")];
const numerators:Limit[]=[side("First x coefficient"),side("First constant"),side("Second x coefficient"),side("Second constant")];
const sumFields=(d:Limit,e:Limit)=>[...numerators.slice(0,2),d,...numerators.slice(2),e,plus];
const level=(m:RationalExpressionsModel)=>(v:number[])=>{
  const t=cancelling(m,v);
  return t.rule+" · original at "+t.x+" is "+t.original+" · after cancellation "+t.reduced;
};
const summed=(m:RationalExpressionsModel)=>(v:number[])=>{
  const t=adding(m,v);
  return "Combined numerator · "+t.numerator+" · denominator "+t.bottom+(t.rule?" · "+t.rule:"");
};
export const rationalExpressionsLabs:Record<RationalExpressionsModel,Activity>={
  arPull:{
    title:"One factor for all terms",fields:[["Coefficient",1,30,1],["Constant",1,30,1],["Lower coefficient",1,30,1],probe],
    guide:["Predict which number divides all three terms.","Change one coefficient at a time. Test zero in the original denominator.","Why can a factor shared by just two terms fail?"],
    result:([a,b,c,x])=>"Common number "+highestFactor(highestFactor(a,b),c)+" · value at "+x+" is "+at(a*x+b,c*x)
  },
  arPower:{
    title:"Match the powers",fields:[["Top number",-72,72,1],["Lower number",1,72,1],power("Top x power"),power("Lower x power"),power("Top y power"),power("Lower y power")],
    guide:["Each pair of like factors can cancel for allowed inputs. Use the combined product for multiplication or division.","Make the x powers equal, then change only one y power. Track what remains.","Which inputs were excluded before you cancelled?"],
    result:v=>{const z=reducePowers(v,false);return "Divide by "+z.shared+" · result "+z.result;}
  },
  arBlock:{
    title:"Treat a bracket as one unit",fields:[["Top number",1,30,1],["Lower number",1,30,1],side("Shift"),["Top exponent",1,6,1],["Lower exponent",1,6,1]],
    guide:["Predict how many copies of the same bracket will cancel.","Raise or lower a power and observe the shared factors. Change the shift.","Which value remains forbidden even if no bracket survives?"],
    result:v=>{const z=reducePowers(v,true);return "Result "+z.result+" · "+list([v[2]]);}
  },
  arCancel:{
    title:"Keep the hole",fields:[...factors,side("Other lower shift"),probe],
    guide:["Identify the shared factor, then predict both excluded inputs.","Compare the original quotient and reduced rule at the same input.","Where is the reduced rule defined but the original fraction undefined?"],
    result:level("arCancel")
  },
  arSingle:{
    title:"Check the original equation",fields:[...factors,probe,side("Target value")],
    guide:["First remove one whole factor. For an equation, set the target to its right side.","Try the input that makes the reduced rule equal the target. Test the blocked input too.","When does a candidate fail the original equation?"],
    result:level("arSingle")
  },
  arJoin:{
    title:"Invert only the divisor",fields:[side("First top shift"),side("First lower shift"),side("Second top shift"),side("Second lower shift"),["Divide",0,1,1],probe],
    guide:["The lower factors in the original fractions must be non-zero.","Switch between multiplication and division. Try the input that makes the second numerator zero.","When is zero a valid answer and when is the calculation undefined?"],
    result:level("arJoin")
  },
  arNumber:{
    title:"Scale both numerators",fields:sumFields(["First denominator",1,12,1],["Second denominator",1,12,1]),
    guide:["Predict the smallest common denominator.","Change one denominator. Compare the multipliers. Switch the central sign.","Why does a subtraction affect every term on the right?"],
    result:summed("arNumber")
  },
  arTwin:{
    title:"Keep one common bracket",fields:[...numerators,side("Denominator shift"),plus],
    guide:["The two denominators already match.","Swap addition for subtraction and compare the whole right numerator.","Can the common denominator cancel after combining the numerators?"],
    result:summed("arTwin")
  },
  arSum:{
    title:"Supply the missing factors",fields:sumFields(side("First lower shift"),side("Second lower shift")),
    guide:["Predict which factor each numerator needs.","Make the lower factors equal and check how the common denominator changes. Then restore two different shifts.","Why should each numerator be kept in brackets until the sign has been applied?"],
    result:summed("arSum")
  }
};
export const isRationalExpressionsModel=(model:string):model is RationalExpressionsModel=>Object.hasOwn(rationalExpressionsLabs,model);
