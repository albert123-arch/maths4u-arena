import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {radLabel,radians12} from "./public-am-trig-derivatives-tools";

export type AmQuotientRuleModel="amQuotientReadings"|"amFractionLines"|"amRatioHoles"|"amWaveQuotient"|"amQuotientMix";
type Readings=[u:number,du:number,v:number,dv:number];
type Pair={
  formulas:[string,string,string,string];
  at:(x:number)=>Readings|null;
  gaps:number[];
  hole?:[number,number];
};
const rational:Pair[]=[
  {formulas:["x^2-1","2x","x-1","1"],at:x=>[x*x-1,2*x,x-1,1],gaps:[1],hole:[1,2]},
  {formulas:["x^2-4","2x","x+2","1"],at:x=>[x*x-4,2*x,x+2,1],gaps:[-2],hole:[-2,-4]},
  {formulas:["x^2+1","2x","x","1"],at:x=>[x*x+1,2*x,x,1],gaps:[0]},
  {formulas:["x","1","1+x^2","2x"],at:x=>[x,1,1+x*x,2*x],gaps:[]},
  {formulas:["x^2-4","2x","x^2-2x","2x-2"],at:x=>[x*x-4,2*x,x*x-2*x,2*x-2],gaps:[0,2],hole:[2,2]},
  {formulas:["1","0","(x+2)^2","2(x+2)"],at:x=>[1,0,(x+2)**2,2*(x+2)],gaps:[-2]}
];
const clean=(z:number)=>Math.abs(z)<1e-12?0:z;
const sin=(x:number)=>clean(Math.sin(x)),cos=(x:number)=>clean(Math.cos(x));
const ends=[-Math.PI/2,Math.PI/2];
const waves:Pair[]=[
  {formulas:["\\sin x","\\cos x","\\cos x","-\\sin x"],at:x=>[sin(x),cos(x),cos(x),-sin(x)],gaps:ends},
  {formulas:["\\cos x","-\\sin x","\\sin x","\\cos x"],at:x=>[cos(x),-sin(x),sin(x),cos(x)],gaps:[0]},
  {formulas:["\\sin x","\\cos x","2+\\cos x","-\\sin x"],at:x=>[sin(x),cos(x),2+cos(x),-sin(x)],gaps:[]},
  {formulas:["x","1","\\sin x","\\cos x"],at:x=>[x,1,sin(x),cos(x)],gaps:[0],hole:[0,1]},
  {formulas:["\\sin(2x)","2\\cos(2x)","1+\\cos(2x)","-2\\sin(2x)"],
    at:x=>[sin(2*x),2*cos(2*x),1+cos(2*x),-2*sin(2*x)],gaps:ends}
];
const mixed:Pair[]=[
  {formulas:["e^x","e^x","x+1","1"],at:x=>[Math.exp(x),Math.exp(x),x+1,1],gaps:[-1]},
  {formulas:["x","1","e^x","e^x"],at:x=>[x,1,Math.exp(x),Math.exp(x)],gaps:[]},
  {formulas:["e^{2x}-1","2e^{2x}","e^{2x}+1","2e^{2x}"],
    at:x=>[Math.exp(2*x)-1,2*Math.exp(2*x),Math.exp(2*x)+1,2*Math.exp(2*x)],gaps:[]},
  {formulas:["\\ln x","\\frac1x","x","1"],at:x=>x>0?[Math.log(x),1/x,x,1]:null,gaps:[0]},
  {formulas:["x","1","\\ln x","\\frac1x"],at:x=>x>0?[x,1,Math.log(x),1/x]:null,gaps:[0,1]},
  {formulas:["\\ln(x+1)","\\frac{1}{x+1}","x+1","1"],at:x=>x>-1?[Math.log1p(x),1/(1+x),x+1,1]:null,gaps:[-1]},
  {formulas:["x+1","1","e^{2x}","2e^{2x}"],at:x=>[x+1,1,Math.exp(2*x),2*Math.exp(2*x)],gaps:[]}
];
const linear=(a:number,b:number)=>a===0?String(b):(a===1?"":a===-1?"-":a)+"x"+(b===0?"":b>0?"+"+b:b);
function pairOfLines(a:number,b:number,c:number,d:number):Pair{
  return {formulas:[linear(a,b),String(a),linear(c,d),String(c)],at:x=>[a*x+b,a,c*x+d,c],
    gaps:[-d/c],hole:a*d===b*c?[-d/c,a/c]:undefined};
}
export function quotientParts(data:Readings|null){
  if(!data||data[2]===0)return {m:null,y:null,parts:null,numerator:null,square:null};
  const [u,du,v,dv]=data,square=v*v,numerator=clean(du*v-u*dv);
  const parts:[number,number]=[clean(du/v),clean(-u*dv/square)];
  return {m:numerator/square,y:u/v,parts,numerator,square};
}

export function quotientTrial(model:AmQuotientRuleModel,values:number[]){
  const [k,i,j,p,r]=values,view=values.at(-1)!;
  const table=model==="amQuotientReadings",lines=model==="amFractionLines";
  const wave=model==="amWaveQuotient",mix=model==="amQuotientMix",c=r?-1:1;
  const list=wave?waves:mix?mixed:rational;
  const pair=table?null:lines?pairOfLines(i,j,c,p):list[i-1];
  const x=wave?radians12(k):k/2;
  const data:Readings|null=table?[i,j,k,p]:pair!.at(x);
  const {m,y,parts,numerator,square}=quotientParts(data);
  const title=table?"Subtract the second product":lines?"Change a coefficient":wave?"Use radian angles":mix?"Check both domains":"Find the missing inputs";
  const caption=table?"Denominator v = "+decimal(k):"x = "+(wave?radLabel(k):decimal(x));
  const expression=pair?"y=\\frac{"+pair.formulas[0]+"}{"+pair.formulas[2]+"}":"y=\\frac uv";
  const derivatives=pair?"u'="+pair.formulas[1]+",\\quad v'="+pair.formulas[3]:"";
  const guide=table?"Change the denominator. The bars include division by its square and the minus sign on the second contribution.":
    lines?"Compare inputs either side of the missing point. Change the numerator until the tangent becomes horizontal.":
    wave?"Check the denominator in radians. Track the negative sign on the second term when the denominator falls.":
    mix?"Check that both expressions exist, then check that the denominator is non-zero. The bars show the two signed contributions.":
    "A dashed vertical guide marks an excluded input. An open circle marks a missing point even when a factor cancels.";
  const report=m===null?(data?"Zero denominator · no quotient or gradient":"Outside the domain · no gradient"):
    "Numerator "+decimal(numerator)+" · denominator squared "+decimal(square)+" · gradient "+decimal(m);
  const lo=table?-4:mix?-2:-6,hi=table||mix?4:6;
  const ticks:[number,string][]=wave?[-6,-3,0,3,6].map(t=>[radians12(t),radLabel(t)]):
    (mix?[-1,0,1,2]:[-3,-2,-1,0,1,2,3]).map(t=>[t,decimal(t)]);
  const fn=(t:number)=>{
    const row=pair?.at(t);
    return row&&row[2]!==0?row[0]/row[2]:null;
  };
  let limit=1;
  if(pair)for(let a=lo;a<=hi;a++)limit=Math.max(limit,Math.ceil(Math.abs(fn(wave?radians12(a):a/2)??0)));
  const frame={ticks,x,left:ticks[0][0],right:ticks.at(-1)![0],limit,gaps:pair?.gaps??[],fn,slope:m};
  const determinant=lines?i*p-j*c:null;
  return {table,lines,data,view,parts,m,y,k,lo,hi,count:list.length,hole:pair?.hole,determinant,
    expression,derivatives,guide,title,caption,report,frame};
}

const view:Limit=["View",0,2,1],probe:Limit=["Half steps",-6,6,1];
export const amQuotientRuleLabs:Record<AmQuotientRuleModel,Activity>={
  amQuotientReadings:{
    title:"Test the denominator",fields:[["Value of v",-4,4,1],["Value of u",-4,4,1],["Rate of u",-4,4,1],["Rate of v",-4,4,1],view],
    guide:["Match each derivative with the other value.","Subtract the second product and divide by the squared denominator.",
      "Try a negative denominator. What happens at zero?"],
    result:v=>quotientTrial("amQuotientReadings",v).report
  },
  amFractionLines:{
    title:"Divide two linear expressions",fields:[probe,["Top slope",-3,3,1],["Top constant",-4,4,1],["Bottom constant",-2,2,1],["Reverse bottom slope",0,1,1],view],
    guide:["Choose a non-zero denominator and calculate the new numerator.","Move x. Check whether that numerator changes.",
      "Set the two expressions equal. Is every input allowed?"],
    result:v=>quotientTrial("amFractionLines",v).report
  },
  amRatioHoles:{
    title:"Inspect a cancelled factor",fields:[probe,["Quotient",1,rational.length,1],view],
    guide:["Find every zero of the original denominator.","Look for an open circle at a cancelled factor.",
      "Compare the readings at the missing input and at a nearby allowed input."],
    result:v=>quotientTrial("amRatioHoles",v).report
  },
  amWaveQuotient:{
    title:"Divide changing waves",fields:[["Twelfths of π",-6,6,1],["Quotient",1,waves.length,1],view],
    guide:["Work in radians and find the excluded angles.","Compare the signs of the two contributions.",
      "Switch to the double angle. Check the inner rates."],
    result:v=>quotientTrial("amWaveQuotient",v).report
  },
  amQuotientMix:{
    title:"Combine logarithms and exponentials",fields:[["Half steps",-2,4,1],["Quotient",1,mixed.length,1],view],
    guide:["Check the conditions on the original fraction.","Compare the two terms when the numerator is zero.",
      "Move a logarithm to the denominator. Test the input one."],
    result:v=>quotientTrial("amQuotientMix",v).report
  }
};
export const isAmQuotientRuleModel=(key:string):key is AmQuotientRuleModel=>Object.hasOwn(amQuotientRuleLabs,key);
