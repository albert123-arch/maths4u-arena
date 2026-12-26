import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {groupCount} from "./public-am-combinations-tools";

export type AmGeneralTermModel="amPowerBalance"|"amConstantSearch"|"amLaurentWeight"|"amMissingFactor"|"amMissingPower";
const field=(label:string,min:number,max:number):Limit=>[label,min,max,1];
const view=field("View",0,2),power=field("Power n",1,10),degree=field("Target exponent",1,3);
const exponents=[field("Upper power p",1,3),field("Denominator power q",1,3)];
const multiplier=field("Multiplier",-3,3);
const choose=(n:number,r:number)=>"{}^{"+n+"}C_{"+r+"}";
const base=(v:number)=>v<0?"("+v+")":String(v);
const variable=(v:number)=>v===1?"x":"x^{"+v+"}";
const prefix=(v:number)=>v===1?"":String(v);
const index=(length:number)=>Array.from({length},(_,i)=>i);

export function generalTermExperiment(model:AmGeneralTermModel,values:number[]){
  const trace=model==="amPowerBalance",constant=model==="amConstantSearch",signed=model==="amLaurentWeight";
  const missing=model==="amMissingFactor",degree=model==="amMissingPower",reciprocal=trace||constant||signed;
  const n=values[0],mode=values.at(-1)!;
  const p=reciprocal?values[1]:0,q=reciprocal?values[2]:0;
  const a=signed?values[3]:1,b=signed?values[4]:missing?values[2]:degree?values[1]:1;
  const columns=index(n+1),powers=columns.map(i=>p*(n-i)-q*i);
  const zero=reciprocal?powers.indexOf(0):-1;
  const r=constant?zero:trace?values[3]:signed?values[5]:missing?values[1]:values[2];
  const valid=r>=0&&r<=n,up=valid?p*(n-r):0,down=valid?q*r:0;
  const exponent=reciprocal?up-down:r;
  const ways=valid?groupCount(n,r):0;
  const weights=valid?[ways,a**(n-r),b**r]:[];
  const value=valid?ways*weights[1]*weights[2]||0:0;
  const inputs=missing?index(7).map(i=>i-3):degree?index(10).map(i=>i+1):[];
  const outputs=inputs.map(t=>missing?ways*t**r||0:groupCount(t,r)*b**r||0);
  const matches=inputs.filter((_,i)=>outputs[i]===value);
  const second=(b<0?"-":"+")+prefix(Math.abs(b));
  const formula=reciprocal?"\\left("+prefix(a)+variable(p)+(b<0?"-":"+")+"\\frac{"+Math.abs(b)+"}{"+variable(q)+"}\\right)^{"+n+"}":
    "(1"+second+"x)^{"+n+"}";
  const reason:string[]=[];
  let report="";
  if(constant)reason.push(p*n+"-"+(p+q)+"r=0","r=\\frac{"+(p*n)+"}{"+(p+q)+"}");
  if(!valid){
    report=constant?"No integer column gives power zero. The constant coefficient is 0.":
      reciprocal?"Choose a column from 0 to "+n+".":"Power "+r+" is above the degree bound "+n+". Coefficient = 0.";
  }else if(reciprocal){
    reason.push(p+"("+n+"-"+r+")-"+q+"\\times "+r+"="+exponent,
      choose(n,r)+"\\times "+a+"^{"+(n-r)+"}\\times "+(r?base(b)+"^{"+r+"}":"1"),
      weights.map(base).join("\\times ")+"="+value);
    report="Column "+r+" gives power "+exponent+". "+(constant?"Constant term":"Coefficient")+" = "+value+".";
  }else{
    reason.push(choose(n,r)+"\\times "+base(b)+"^{"+r+"}="+value);
    report="Power "+r+" has coefficient "+value+". Matching "+(missing?"k":"n")+" in the table · "+matches.join(", ")+".";
  }
  return {n,mode,p,q,a,b,r,trace,constant,signed,missing,degree,reciprocal,columns,powers,zero,valid,up,down,exponent,
    ways,weights,value,inputs,outputs,matches,formula,reason,report};
}

export const amGeneralTermLabs:Record<AmGeneralTermModel,Activity>={
  amPowerBalance:{
    title:"Move a factor across the fraction bar",fields:[power,...exponents,field("Reciprocal choices r",0,10),view],
    guide:["Each first choice adds p powers. Each reciprocal choice puts q powers below the line. Assume x is non-zero.",
      "Increase the reciprocal count by one. Predict the change in the net exponent before checking.",
      "Why is the drop equal to the sum of the two power sizes?"],
    result:v=>generalTermExperiment("amPowerBalance",v).report
  },
  amConstantSearch:{
    title:"Find the column at zero",fields:[power,...exponents,view],
    guide:["Read the exponents from left to right. The first column uses no reciprocal choices.",
      "Change n and predict whether the sequence hits zero or jumps across it.",
      "Why does rounding the balancing column fail?"],
    result:v=>generalTermExperiment("amConstantSearch",v).report
  },
  amLaurentWeight:{
    title:"Separate the exponent from its coefficient",
    fields:[field("Power n",1,6),...exponents,field("First multiplier",1,3),field("Second multiplier",-3,3),field("Reciprocal choices r",0,6),view],
    guide:["Pick r positions for the second term. Use the net power to identify the variable part.",
      "Keep the powers fixed and change the second multiplier. Try both signs and zero.",
      "When does reversing the sign leave the coefficient unchanged?"],
    result:v=>generalTermExperiment("amLaurentWeight",v).report
  },
  amMissingFactor:{
    title:"Compare possible values of k",fields:[power,degree,field("Multiplier k",-3,3),view],
    guide:["In (1 + kx) raised to power n, choose the power of x to compare.",
      "Read the coefficients for integer k from −3 to 3. Look for another k with the same result.",
      "How could a second coefficient distinguish the two signs? Test a target larger than n."],
    result:v=>generalTermExperiment("amMissingFactor",v).report
  },
  amMissingPower:{
    title:"Test consecutive integer powers",fields:[power,multiplier,degree,view],
    guide:["Keep the multiplier and target fixed. Compare n from 1 to 10.",
      "Select a proposed n and check the coefficient. Try to find a target between two consecutive counts.",
      "Which powers n are too small to contribute? What changes if the multiplier is zero?"],
    result:v=>generalTermExperiment("amMissingPower",v).report
  }
};
export const isAmGeneralTermModel=(key:string):key is AmGeneralTermModel=>Object.hasOwn(amGeneralTermLabs,key);
