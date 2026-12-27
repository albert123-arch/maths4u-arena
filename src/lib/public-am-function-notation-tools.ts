import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmFunctionNotationModel="amInputSubstitution"|"amFunctionTable"|"amArgumentShift"|"amPreimageScan"|"amNotationCompare";
export const tableInputs=[-2,-1,0,1,2],fRow=[1,2,-2,1,0],gRow=[0,-2,2,-1,1];
const cards=["x² − 3x + 2","2x³ − x","|2x + 1|","(x + 2)/(x − 1)","√(x + 3)"];
const coeffs=[[2,1],[3,-1],[-1,4],[2,-2]];
const number=(x:number)=>String(x).replace("-","−");
const sign=(n:number,letter="")=>!n?"":(n<0?" − ":" + ")+(letter&&Math.abs(n)===1?"":Math.abs(n))+letter;
const leading=(a:number)=>a===1?"":a===-1?"−":number(a);
const quotient=(p:number,q:number)=>q?ratioLabel(p,q).replace("-","−"):"no value";
const radical=(n:number)=>n<0?"no value":Number.isInteger(Math.sqrt(n))?number(Math.sqrt(n)):"√"+n;
export const notationProbe=(x:number,table=false)=>Math.max(table?-2:-4,Math.min(table?2:4,Math.round((x-220)/(table?80:42))));
export const notationHeight=(y:number)=>Math.max(-2,Math.min(5,Math.round((211-y)/27)));

export function substitutionTrial(v:number[]){
  const [i,x]=v,n="("+number(x)+")";
  const header="f(x) = "+cards[i],note="f("+number(x)+")";
  const filled=[n+"² − 3"+n+" + 2","2"+n+"³ − "+n,"|2"+n+" + 1|","("+n+" + 2)/("+n+" − 1)","√("+n+" + 3)"][i];
  const step=[x*x+sign(-3*x)+" + 2",2*x**3+sign(-x),"|"+number(2*x+1)+"|",number(x+2)+"/("+number(x-1)+")","√("+number(x+3)+")"][i];
  const final=[number(x*x-3*x+2),number(2*x**3-x),number(Math.abs(2*x+1)),quotient(x+2,x-1),radical(x+3)][i];
  const explain=i===3?"The denominator must be non-zero. Reduce the fraction only after substituting.":i===4?
    "Check the sign under the square root before evaluating it.":"Use brackets around a negative input wherever it replaces x. Evaluate powers before multiplying.";
  return {x,header,note,filled,step,final,explain,report:header+". "+note+" · "+filled+" · "+step+" · "+final+"."};
}

export function tableTrial(v:number[]){
  const [x,i]=v,word=["f","g","fg","gf","ff"][i],first=word.at(-1)!;
  const read=(s:string,input:number)=>(s==="f"?fRow:gRow)[input+2];
  const middle=read(first,x),result=i>=2?read(word[0],middle):middle;
  const header=word+"("+number(x)+")",note=first+"("+number(x)+") = "+number(middle);
  const last=word[0]+"("+number(middle)+") = "+number(result);
  const explain=i>=2?"Read the inner rule first. Use its image to locate a new input column in the table.":"Find the input along the top. Read the corresponding entry in the named row.";
  const report=(i>=2?note+". "+last+". ":"")+header+" = "+number(result)+".";
  return {i,x,word,first,middle,result,header,note,last,explain,report};
}
export function shiftTrial(v:number[]){
  const [b,c,h,reverse]=v,m=reverse?-1:1;
  const header="f(x) = x²"+sign(b,"x")+sign(c);
  const argument=leading(m)+"x"+sign(h);
  const p=m*(2*h+b),q=h*h+b*h+c;
  const note="f("+argument+")",final="x²"+sign(p,"x")+sign(q);
  const explain="Square the whole input. The two cross terms contribute "+number(2*m*h)+" to the linear coefficient. Include the original linear term too.";
  const report=header+". "+note+" = "+final+". Coefficient of x is "+number(p)+". Constant "+number(q)+".";
  return {b,c,h,m,header,argument,p,q,note,final,explain,report};
}
export function preimageTrial(v:number[]){
  const [h,k,abs,target]=v,r=target-k,distance=abs?r:Math.sqrt(Math.max(r,0));
  const solutions=r<0?[]:r===0?[h]:[h-distance,h+distance];
  const term="x"+sign(-h);
  const header="f(x) = "+(abs?"|"+term+"|":h?"("+term+")²":"x²")+sign(k);
  const note="Solve f(x) = "+number(target);
  const final=r<0?"No real inputs":!Number.isInteger(distance)?
    "x = "+(h?number(h)+" ":"")+"± "+radical(r):"x = "+solutions.map(number).join(" or ");
  const explain="Subtract the turning height first. A negative result is impossible. A positive result gives one input on each side of the centre.";
  return {h,k,abs,target,r,distance,solutions,header,note,final,explain,report:header+". "+note+". "+final+"."};
}
export function notationTrial(v:number[]){
  const [i,x,j]=v,[a,b]=coeffs[i],y=a*x+b;
  const header="f(x) = "+leading(a)+"x"+sign(b),arg="("+number(x)+")";
  const note=["f²"+arg,"[f"+arg+"]²","f⁻¹"+arg,"1/f"+arg][j];
  const first=j===2?"f(t) = "+number(x):"f"+arg+" = "+number(y);
  const next=["f("+number(y)+")","("+number(y)+")²",leading(a)+"t = "+number(x-b),"1/("+number(y)+")"][j];
  const final=[number(a*y+b),number(y*y),quotient(x-b,a),quotient(1,y)][j];
  const explain=["Here f² means apply f twice. Feed the first image into f again.","Square the value returned by the function.",
    "Find the input t whose image is the number in brackets.","Take the reciprocal of the image. An image of zero has no reciprocal."][j];
  return {x,j,a,b,y,header,note,first,next,final,explain,report:header+". "+note+" · "+first+". "+next+" · "+final+"."};
}
const field=(s:string,a:number,b:number):Limit=>[s,a,b,1];
const view=field("View",0,2),input=field("Input",-4,4);
export const amFunctionNotationLabs:Record<AmFunctionNotationModel,Activity>={
  amInputSubstitution:{
    title:"Replace every x",fields:[field("Rule card",0,4),input,view],
    guide:["Drag along the input scale. The brackets carry the sign of the input into every position.",
      "Try a negative argument, then swap the rule. Predict which signs will change.",
      "Test the fraction at 1 and the square root at −4. Check when a rule has no real value."],
    result:v=>substitutionTrial(v).report
  },
  amFunctionTable:{
    title:"Read from the inside",fields:[field("Input",-2,2),field("Operation",0,4),view],
    guide:["Choose a column using the scale or the input control. The first arrow follows the inner function.",
      "For fg, start in the g row. Use the middle value as the new input and continue with f.",
      "Change the operation and compare the paths. The table defines the functions only at these five inputs."],
    result:v=>tableTrial(v).report
  },
  amArgumentShift:{
    title:"An expression in the brackets",fields:[field("Linear coefficient",-2,2),field("Constant",-3,3),field("Input shift",-3,3),field("Negate x",0,1),view],
    guide:["Replace x by the full argument shown. The three rows come from the square, linear and constant terms.",
      "Predict which coefficient changes sign, then drag the shift. Each bar shows the total of one column.",
      "Negate the x term of the argument. Which coefficients in the result change?"],
    result:v=>shiftTrial(v).report
  },
  amPreimageScan:{
    title:"Find all the inputs",fields:[field("Centre",-2,2),field("Turning height",-2,2),field("Use absolute value",0,1),field("Required output",-2,5),view],
    guide:["Move the dashed line to choose the required output. The dots show all inputs that reach it.",
      "Try a line through the turning point, then one below it. What changes?",
      "Compare a square with an absolute value at the same height. Check the exact inputs."],
    result:v=>preimageTrial(v).report
  },
  amNotationCompare:{
    title:"Four uses of one rule",fields:[field("Linear rule",0,3),input,field("Notation card",0,3),view],
    guide:["In this lesson f² means f applied twice. Square brackets followed by a square mean square the output.",
      "Keep the same input and compare inverse function with reciprocal. Which calculation solves an equation?",
      "Change the rule and look for a zero image. Predict which notation then gives no value."],
    result:v=>notationTrial(v).report
  }
};
export const isAmFunctionNotationModel=(key:string):key is AmFunctionNotationModel=>Object.hasOwn(amFunctionNotationLabs,key);
