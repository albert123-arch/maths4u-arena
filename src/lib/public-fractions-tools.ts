import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {highestFactor} from "./public-equivalent-tools";

export type FractionsModel="frArea"|"frScale"|"frProduct"|"frCommon"|"frBrackets"|"frDivide"|"frRecover"|"frStages";
export function value(n:number,d:number){
  const h=highestFactor(Math.abs(n),d);
  return d===h?String(n/h):n/h+"/"+d/h;
}
export function area([a,x,c,y]:number[]){
  const b=a+x,d=c+y;
  return {a,b,c,d,overlap:a*c,total:b*d};
}
export function cancelAcross([a,b,c,d]:number[]){
  const x=highestFactor(Math.abs(a),d),y=highestFactor(Math.abs(c),b);
  return {x,y,top:[a/x,c/y],bottom:[b/y,d/x]};
}
export function align([a,b,c,d]:number[]){
  const den=b*d/highestFactor(b,d);
  return {den,left:a*(den/b),right:c*(den/d)};
}
export function bracket([a,b,c,d,mode]:number[]){
  return mode===1?{first:value(b+c,d),result:value(a*(b+c),d*d)}
    :{first:value(a*b,d*d),result:value(a*b+c*d,d*d)};
}
export function measure(values:number[]){
  const {left,right,den}=align(values);
  return {available:left,size:right,den,groups:Math.floor(left/right),rest:left%right};
}
export function stages([a,x,c,y]:number[]){
  const b=a+x,d=c+y;
  return {b,d,first:a*d,next:x*c,left:x*y,total:b*d};
}
const term=(name:string,signed=false):Limit=>[name,signed?-36:1,36,1];
const unit=(name:string):Limit=>[name,1,36,1];
const pieces=(name:string):Limit=>[name,1,12,1];
const spare=(name:string):Limit=>[name,0,12,1];
const pair=(signed=false)=>[term("Top A",signed),unit("Bottom A"),term("Top B",signed),unit("Bottom B")];
function output(model:FractionsModel,v:number[]){
  const [a,b,c,d,op]=v;
  switch(model){
    case "frArea":{
      const {overlap,total}=area(v);
      return "Overlap "+overlap+" of "+total+" cells · product "+value(overlap,total);
    }
    case "frScale":return "One part "+value(c,b)+" · "+a+(a===1?" part ":" parts ")+value(a*c,b);
    case "frProduct":return "Product "+value(a*c,b*d);
    case "frCommon":{
      const {left,right,den}=align(v);
      return "Common denominator "+den+" · "+(op?"difference "+value(left-right,den):"sum "+value(left+right,den));
    }
    case "frBrackets":{
      const {first,result}=bracket(v);
      return "First result "+first+" · final value "+result;
    }
    case "frDivide":{
      const {available,size,groups,rest}=measure(v);
      return "Full groups "+groups+" · fraction of another "+value(rest,size)+" · quotient "+value(available,size);
    }
    case "frRecover":return "One part "+value(c,a)+" · whole "+value(c*(a+b),a)+" · unmarked amount "+value(c*b,a);
    case "frStages":{
      const s=stages(v);
      return "Of the original · first "+value(s.first,s.total)+" · next "+value(s.next,s.total)+" · left "+value(s.left,s.total);
    }
  }
}
function lab(model:FractionsModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>output(model,v)};
}
export const fractionsLabs:Record<FractionsModel,Activity>={
  frArea:lab("frArea","A fraction of a fraction",[pieces("Columns A"),spare("Other columns"),pieces("Rows B"),spare("Other rows")],
    ["Which cells belong to both selections?","Select columns from the left and rows from the top. The marked cells in the overlap count in both directions. Keep one share fixed and change the other.","Why is the overlap no bigger than either original share?"]),
  frScale:lab("frScale","Scale an amount",[pieces("Take"),pieces("Parts per unit"),["One unit",1,600,1]],
    ["How much does a single part represent?","Set the size of a unit and decide how many equal parts it contains. Take more than one unit’s worth of parts. Locate the new amount relative to one whole.","When does multiplication increase a positive quantity?"]),
  frProduct:lab("frProduct","Cancel before multiplying",pair(true),
    ["Which factors can cancel across the product?","Divide the first numerator and the opposite denominator by their common factor. Repeat with the other diagonal. Multiply and simplify any remaining factors.","Why would cancelling two numerators change the value?"]),
  frCommon:lab("frCommon","Find a common unit",[...pair(true),["Subtract",0,1,1]],
    ["How small must a common piece be?","Look at the two arrows measured in the same units. Switch the operation, and follow the second arrow from the end of the first.","Which part of the calculation changes sign in a subtraction?"]),
  frBrackets:lab("frBrackets","Move the brackets",[term("Top A"),term("Top B"),term("Top C"),unit("Denominator"),["Order",1,2,1]],
    ["Which calculation should be carried out first?","All three fractions use the same denominator. Switch between multiplying the sum and multiplying just the first two fractions.","When would these two expressions give the same answer?"]),
  frDivide:lab("frDivide","How many groups fit?",pair(),
    ["What does one complete group look like?","Measure the available length and one group in equal small units. Compare any remainder with a single group. The diagram magnifies the remainder relative to one complete group.","Why is a fraction of another group measured against the size of that group?"]),
  frRecover:lab("frRecover","Reconstruct the whole",[pieces("Marked parts"),spare("Other parts"),["Marked amount",1,600,1]],
    ["Does the given number describe the whole or just the marked parts?","Share the marked amount equally among the marked boxes. Then extend the strip by one box at a time. Watch how the whole changes.","Why does dividing by the number of all boxes give the wrong unit here?"]),
  frStages:lab("frStages","Change the reference whole",[pieces("First used"),pieces("First left"),pieces("Next used"),pieces("Next left")],
    ["Which part is the new whole in the second step?","Use some columns first. Take a fraction of the remaining columns by cutting them into rows. Compare what is left with the full grid.","How can you check that all three regions account for exactly one whole?"])
};
export const isFractionsModel=(m:string):m is FractionsModel=>Object.hasOwn(fractionsLabs,m);
