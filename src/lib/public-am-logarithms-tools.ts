import type {Activity} from "./public-activities";

export type AmLogarithmModel="amPowerBridge"|"amLogDomain"|"amNaturalPair"|"amMirrorLog";
export const decimal=(v:number)=>String(Number(v.toFixed(5))).replace("-","−");

function power(r:number,p:number){
  return p<0?"1/"+r**(-p):String(r**p);
}
function fraction(s:string){
  const [top,bottom]=s.split("/");
  return bottom?"\\frac{"+top+"}{"+bottom+"}":top;
}

// Raising a square base by a half step keeps every displayed output rational.
export function bridgeData([r,squared,reciprocal,p,log]:number[]){
  const denominator=squared?2:1,sign=reciprocal?-1:1;
  const base=power(r,sign*denominator);
  const entry=(i:number)=>({
    exponent:Number.isInteger(i/denominator)?String(i/denominator):i+"/2",
    value:power(r,i*sign)
  });
  const rows=[entry(p-1),entry(p),entry(p+1)];
  const {exponent,value}=rows[1],b=fraction(base),y=fraction(value),x=fraction(exponent);
  const formula=log?"\\log_{"+b+"}"+y+"="+x:(reciprocal?"\\left("+b+"\\right)":b)+"^{"+x+"}="+y;
  const report="The logarithm of "+value+" to base "+base+" is "+exponent.replace("-","−")+".";
  return {base,denominator,rows,formula,report};
}

export function domainData([b,y]:number[]){
  const baseOK=b>0&&b!==1,inputOK=y>0;
  const result=baseOK&&inputOK?Math.log(y)/Math.log(b):null;
  const reason=[b<=0?"The base must be positive.":b===1?"The base cannot be 1.":"",
    inputOK?"":"The argument must be positive."].filter(Boolean).join(" ");
  const report=result===null?reason:"Both conditions hold. The logarithm is approximately "+decimal(result)+".";
  return {b,y,baseOK,inputOK,result,report};
}

export function naturalData([t,lnFirst]:number[]){
  const middle=lnFirst?(t>0?Math.log(t):null):Math.exp(t);
  const end=middle===null?null:lnFirst?Math.exp(middle):Math.log(middle);
  const formula=lnFirst?"e^{\\ln t}":"\\ln(e^t)";
  const report=middle===null?"Stop. The first input to ln must be positive.":
    (lnFirst?"ln then exp":"exp then ln")+". Middle value ≈ "+decimal(middle)+". Returned input "+decimal(t)+".";
  return {t,lnFirst,middle,end,formula,report};
}

export function mirrorData([t,reveal]:number[]){
  const y=Math.exp(t),a=decimal(t),b=decimal(y);
  const report="Exponential point ("+a+", "+b+"). Reflected point ("+b+", "+a+"). Coordinates rounded to 5 decimal places where needed.";
  return {t,y,reveal,report};
}

export const amLogarithmLabs:Record<AmLogarithmModel,Activity>={
  amPowerBridge:{
    title:"Read a power both ways",
    fields:[["Starting base",2,10,1],["Square the base",0,1,1],["Use its reciprocal",0,1,1],["Power steps",-5,5,1],["Log form",0,1,1]],
    guide:["Predict the middle exponent by looking at its result and the chosen base.",
      "Step in either direction. Switch between powers and logarithms. Square the base to make half steps, then try its reciprocal.",
      "Which two quantities swap roles when you read the equation backwards? What happens when the base is below 1?"],
    result:v=>bridgeData(v).report
  },
  amLogDomain:{
    title:"Test the two conditions",
    fields:[["Base b",-1,5,0.5],["Argument y",-2,6,0.25]],
    guide:["Predict whether a real logarithm is defined. Consider its base and its argument separately.",
      "Test a base of 1, then a base between 0 and 1. Keep the base fixed and move the argument across zero.",
      "Why can a logarithm be negative even when its argument must be positive?"],
    result:v=>domainData(v).report
  },
  amNaturalPair:{
    title:"Undo the first operation",
    fields:[["Input t",-4,8,0.01],["Start with ln",0,1,1]],
    guide:["Will both orders return the starting number for a negative input?",
      "Try zero and a positive fraction. Reverse the order and trace the same input through both operations.",
      "At which step can the process fail? Why does rounding the intermediate value too early matter?"],
    result:v=>naturalData(v).report
  },
  amMirrorLog:{
    title:"Reflect a graph in the line y = x",
    fields:[["Input t",-2,1.5,0.25],["Show reflection",0,1,1]],
    guide:["Predict the coordinates of the reflected point by exchanging the input and output.",
      "Move the point on the exponential curve. Reveal its reflection. Compare the two points when the input is negative, zero and positive.",
      "What becomes of the exponential curve’s horizontal asymptote? Which axis can the logarithm never meet?"],
    result:v=>mirrorData(v).report
  }
};
export const isAmLogarithmModel=(key:string):key is AmLogarithmModel=>Object.hasOwn(amLogarithmLabs,key);
