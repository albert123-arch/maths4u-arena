import type {Activity} from "./public-activities";
import {exactPair} from "./public-am-solving-tools";
import {frac,linear} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmSubstitutionModel="amPatternMap"|"amPowerMap"|"amFractionMap"|"amLogMap"|"amReciprocalMap";
type Kind="square"|"cube"|"root"|"cubeRoot"|"twoThirds"|"log"|"exp";
const patterns:Kind[]=["square","cube","root","log","exp"];
const fractional:Kind[]=["root","cubeRoot","twoThirds"];
const coefficients:Limit[]=[["Coefficient a",1,4,1],["Coefficient b",-18,18,1],["Constant c",-24,24,1]];
const baseField:Limit=["Base choice",0,3,1],stage:Limit=["Working stage",0,2,1];
const bases=[Math.E,2,3,10],names=["e","2","3","10"];
function factor(m:number,x:string){
  if(!m)return "";
  const coefficient=Math.abs(m)===1&&x?"":String(Math.abs(m));
  return (m<0?"-":"+")+coefficient+(coefficient&&/^\d/.test(x)?"\\cdot ":"")+x;
}
const quadratic=(a:number,b:number,c:number,square:string,single:string)=>
  (factor(a,square)+factor(b,single)+factor(c,"")).slice(1)+"=0";

export function substitutionData(model:AmSubstitutionModel,values:number[]){
  const [a,b,c,key]=values,step=values.at(-1)!;
  const power=model==="amPowerMap",pattern=model==="amPatternMap",log=model==="amLogMap",reciprocal=model==="amReciprocalMap";
  const kind:Kind=power?"square":pattern?patterns[key]:log?"log":reciprocal?"exp":fractional[key];
  const options=power?[]:pattern?["Square","Cube","Square root","Logarithm","Exponential"]:
    log||reciprocal?["Base e","Base 2","Base 3","Base 10"]:["Square root","Cube root","Two thirds"];
  const shift=power?key:0,multiplier=log?values[4]:1,base=log||reciprocal?bases[key]:Math.E;
  const name=log||reciprocal?names[key]:"e",logName=name==="e"?"\\ln":"\\log_{"+name+"}";
  const offset=shift?"("+linear("1",String(-shift))+")":"x";
  const argument=multiplier===1?"x":multiplier+"x";
  const terms={
    square:[offset+"^2",offset+"^4"],cube:["x^3","x^6"],root:["\\sqrt{x}","x"],
    cubeRoot:["x^{1/3}","x^{2/3}"],twoThirds:["x^{2/3}","x^{4/3}"],
    log:[logName+"("+argument+")","("+logName+"("+argument+"))^2"],exp:[name+"^x",name+"^{2x}"]
  };
  const [inner,squared]=terms[kind];
  const input=reciprocal?(factor(a,inner)+factor(c,name+"^{-x}")).slice(1)+"="+(-b):quadratic(a,b,c,squared,inner);
  const intermediate=reciprocal?(factor(a,"u")+factor(c,"u^{-1}")).slice(1)+"="+(-b):null;
  const equation=quadratic(a,b,c,"u^2","u");
  const positive=kind==="exp",nonnegative=kind==="square"||kind==="root"||kind==="twoThirds";
  const range=positive?"u>0":nonnegative?"u\\ge0":"u\\in\\mathbb R";
  const domain=kind==="log"?"x>0":kind==="root"?"x\\ge0":"x\\in\\mathbb R";
  const pair=exactPair(a,b,c),rt=Math.sqrt(pair.D);
  const candidates=pair.roots.sort((l,r)=>l-r).map((u,i)=>{
    const choice=i===0?-1:1;
    const tex=Number.isInteger(rt)?frac(-b+choice*rt,2*a):
      pair.tex.slice(2).replace("\\pm",choice===1?(b?"+":""):"-");
    const ok=positive?u>0:!nonnegative||u>=0;
    const bracket="\\left("+tex+"\\right)";
    const undo=(formula:string|null,roots:number[])=>({formula,roots});
    function reverse(){
      if(!ok)return undo(null,[]);
      switch(kind){
        case "square":{
          if(u===0)return undo(String(shift),[shift]);
          const h=Math.sqrt(u);
          return undo((shift||"")+"\\pm\\sqrt{"+tex+"}",[shift-h,shift+h]);
        }
        case "cube":return undo("\\sqrt[3]{"+tex+"}",[Math.cbrt(u)]);
        case "root":return undo(bracket+"^2",[u*u]);
        case "cubeRoot":return undo(bracket+"^3",[u**3]);
        case "twoThirds":{
          if(u===0)return undo("0",[0]);
          const h=u**1.5;
          return undo("\\pm"+bracket+"^{3/2}",[-h,h]);
        }
        case "log":return undo(name+"^{"+tex+"}"+(multiplier===1?"":"/"+multiplier),[base**u/multiplier]);
        case "exp":return undo(logName+bracket,[Math.log(u)/Math.log(base)]);
      }
    }
    return {u,tex,ok,...reverse()};
  });
  const roots=candidates.flatMap(candidate=>candidate.roots).sort((l,r)=>l-r);
  const report=candidates.length+" distinct u "+(candidates.length===1?"value":"values")+". "+candidates.filter(row=>!row.ok).length+" rejected. "+
    roots.length+" real "+(roots.length===1?"solution":"solutions")+" for x.";
  return {a,b,c,key,step,kind,options,shift,multiplier,base,inner,input,intermediate,equation,
    positive,nonnegative,range,domain,D:pair.D,candidates,roots,report};
}

export const amSubstitutionLabs:Record<AmSubstitutionModel,Activity>={
  amPatternMap:{
    title:"One quadratic, different substitutions",
    fields:[...coefficients,["Substitution",0,4,1],stage],
    guide:["Spot the expression whose square gives the leading term. How many real inputs might correspond to each u?",
      "Find u and recover x. Switch between Square, Cube and Exponential without changing the coefficients.",
      "Why can the same two u values give four, two, one or even no real solutions?"],
    result:v=>substitutionData("amPatternMap",v).report
  },
  amPowerMap:{
    title:"Reflect two distances about a centre",
    fields:[...coefficients,["Centre p",-5,5,1],stage],
    guide:["The substitution is the square of the distance from p. Predict which u values can occur.",
      "Change p. Compare the new solutions with the old ones. Vary c until one u value reaches zero.",
      "Which changes move the solutions without moving the roots on the u-axis? When is there just one input for a distance?"],
    result:v=>substitutionData("amPowerMap",v).report
  },
  amFractionMap:{
    title:"Compare three fractional powers",
    fields:[...coefficients,["Fractional power",0,2,1],stage],
    guide:["Interpret one third as the real cube root and two thirds as its square. Which values of u are possible?",
      "Recover x. Compare all three power choices with a negative and a positive root of the same quadratic.",
      "Why can two opposite values of x give the same two-thirds power?"],
    result:v=>substitutionData("amFractionMap",v).report
  },
  amLogMap:{
    title:"Undo the logarithm of a product",
    fields:[...coefficients,baseField,["Multiplier inside log",1,6,1],stage],
    guide:["The argument of a logarithm is positive. Can the logarithm itself be negative?",
      "Recover x and change the base. Double the multiplier inside the logarithm and compare the new answers.",
      "Why does changing the multiplier leave the u values unchanged?"],
    result:v=>substitutionData("amLogMap",v).report
  },
  amReciprocalMap:{
    title:"Clear the reciprocal power",
    fields:[...coefficients,baseField,stage],
    guide:["Replace a positive power by u and its reciprocal by 1/u. Predict which u values can be used.",
      "Find u and recover x. Set c to zero, then try a negative c. Compare the admissible roots.",
      "Why is multiplying by u safe for this substitution? Why can a zero quadratic root still be unusable?"],
    result:v=>substitutionData("amReciprocalMap",v).report
  }
};
export const isAmSubstitutionModel=(key:string):key is AmSubstitutionModel=>Object.hasOwn(amSubstitutionLabs,key);
