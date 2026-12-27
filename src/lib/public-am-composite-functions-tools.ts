import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {polyText} from "./public-completing-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmCompositeFunctionsModel="amOrderChain"|"amExpandChain"|"amRootDomain"|"amChainHole"|"amCommuting";
const slopes=[-2,-1,1,2];
const machines=[[2,-1,0,3],[-1,3,1,0],[1,2,0,-1],[2,1,-1,4],[-2,1,0,0]];
const num=(x:number)=>String(x).replace("-","−");
const shift=(x:number)=>x?(x<0?" − ":" + ")+Math.abs(x):"";
const coeff=(x:number)=>x===1?"":x===-1?"−":num(x);
const line=(a:number,b:number)=>polyText([0,a,b]);
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");
const radical=(n:number,a=1,b=0)=>Number.isInteger(Math.sqrt(n))?num(a*Math.sqrt(n)+b):coeff(a)+"√"+n+shift(b);
export const chainInput=(x:number)=>Math.max(-4,Math.min(4,Math.round((x-220)/41)));

export function compositeTrial(model:AmCompositeFunctionsModel,v:number[]){
  const [i,j,k,m]=v,x=v.at(-3)!,back=!!v.at(-2),view=v.at(-1)!;
  const order=back?"fg":"gf",first=order[1],last=order[0];
  if(model==="amRootDomain"||model==="amChainHole"){
    const root=model==="amRootDomain",a=root?slopes[i]:1;
    const h=back?j:i,r=back?i:j;
    const f=root?line(a,j):"1/(x"+shift(-i)+")",g=root?"√(x"+shift(-k)+")":"1/(x"+shift(-j)+")";
    const holes=root?[]:(r?[h,h+1/r]:[h]).sort((a,b)=>a-b);
    const bound=!root?0:back?k:(k-j)/a;
    const domain=root?"x "+(back||a>0?"≥ ":"≤ ")+(back?num(k):ratio(k-j,a)):"x ≠ "+holes.map(num).join(", x ≠ ");
    const valid=(u:number)=>root?back?u>=k:a*u+j>=k:!holes.includes(u);
    const blocked=root?back&&x<k:x===h;
    const middle=blocked?"no value":root?back?radical(x-k):num(a*x+j):ratio(1,x-h);
    const answer=!valid(x)?"no value":root?back?radical(x-k,a,j):radical(a*x+j-k):ratio(x-h,1-r*(x-h));
    const stage=blocked?"First rule blocked":!valid(x)?"Second rule blocked":"Both rules accept";
    const header="f(x) = "+f+" · g(x) = "+g,note=order+"("+num(x)+") "+(valid(x)?"= ":"· ")+answer;
    const explain=root?back?"The root is evaluated first. Its input must be at least "+num(k)+". The outer line accepts every real number.":
      "The result of f must be at least "+num(k)+". Solve "+f+" ≥ "+num(k)+"."+(a<0?" Division by a negative reverses the inequality.":""):
      "The first reciprocal excludes "+num(h)+". "+(r?"Its value must also avoid "+num(r)+", so exclude "+num(h+1/r)+" too.":
        "It never gives zero. The second step adds no further restriction. Cancelling a fraction cannot restore an excluded input.");
    const report=header+". "+order+" domain "+domain+". "+first+" first. "+stage+". "+note+".";
    return {kind:"gate" as const,view,x,back,first,last,root,f,g,valid,domain,holes,bound,blocked,middle,answer,stage,header,note,explain,report};
  }
  const chain=model==="amOrderChain",commute=model==="amCommuting";
  const [a,b,c,d]=chain?machines[i]:[slopes[i],j,commute?slopes[k]:0,commute?m:k];
  const f=line(a,b),g=c?line(c,d):polyText([1,0,d]);
  const p=(t:number)=>a*t+b,q=(t:number)=>(c?c*t:t*t)+d;
  const gf=c?[0,c*a,c*b+d]:[a*a,2*a*b,b*b+d];
  const fg=c?[0,a*c,a*d+b]:[a,0,a*d+b];
  const constants=gf[2]-fg[2];
  const same=gf.every((n,i)=>n===fg[i]);
  const header="f(x) = "+f+" · g(x) = "+g;
  const chosen=back?fg:gf,rule=order+"(x) = "+polyText(chosen);
  const firstValue=back?q(x):p(x),gfValue=q(p(x)),fgValue=p(q(x));
  const rows=[
    ["gf",(c?coeff(c)+"("+f+")":"("+f+")²")+shift(d),polyText(gf),num(gfValue)],
    ["fg",coeff(a)+"("+g+")"+shift(b),polyText(fg),num(fgValue)]
  ];
  const note="gf("+num(x)+") = "+num(gfValue)+" · fg("+num(x)+") = "+num(fgValue);
  const detail=commute?same?"Same rule for all x":"gf(x) − fg(x) = "+num(constants):rule;
  const explain=chain?"In "+order+" apply "+first+" first, then use its entire result as the input to "+last+". Compare with the opposite order.":
    commute?"The gradients are both "+num(a*c)+". Compare the two intercepts. The graphs coincide if these are equal and are parallel and distinct otherwise.":
      "In gf square the whole linear expression. In fg multiply every term in the quadratic by the multiplier of f before adding its constant.";
  const report=header+". "+rule+". "+note+". "+(commute?detail+". ":"")+(same?"Equal functions.":gfValue===fgValue?"Equal at this input. The rules differ.":"Different values.");
  return {kind:"compare" as const,view,x,back,first,last,chain,commute,p,q,f,g,gf,fg,chosen,constants,same,firstValue,gfValue,fgValue,rows,header,note,detail,explain,report};
}

const field=(title:string,min:number,max:number):Limit=>[title,min,max,1];
const controls=[field("Input",-4,4),field("Use fg",0,1),field("View",0,2)];
const lineFields=[field("Multiplier card",0,3),field("Constant",-3,3)];
export const amCompositeFunctionsLabs:Record<AmCompositeFunctionsModel,Activity>={
  amOrderChain:{
    title:"Follow the two orders",fields:[field("Pair card",0,4),...controls],
    guide:["Drag the input and follow the highlighted row from left to right.",
      "Swap the order and read the new intermediate value. Check both outputs.",
      "Try to find two orders that agree at a single input but differ at another."],
    result:v=>compositeTrial("amOrderChain",v).report
  },
  amExpandChain:{
    title:"Fit the whole inner expression",fields:[...lineFields,field("Quadratic shift",-3,3),...controls],
    guide:["Predict the coefficients in each order. Use Explain to compare the substitutions.",
      "Follow the two curves by dragging across the graph. The solid curve shows the selected order.",
      "Change the linear constant. Which order now has a term in x after expansion?"],
    result:v=>compositeTrial("amExpandChain",v).report
  },
  amRootDomain:{
    title:"Pass the square-root condition",fields:[...lineFields,field("Root boundary",-2,2),...controls],
    guide:["Move the input across the number line. Watch the first value enter or fail the second rule.",
      "Swap the order and compare the allowed inputs. The solid part includes a filled endpoint.",
      "Use a decreasing line. Check which side of the boundary survives."],
    result:v=>compositeTrial("amRootDomain",v).report
  },
  amChainHole:{
    title:"Locate both possible exclusions",fields:[field("Gap in f",-1,1),field("Gap in g",-1,1),...controls],
    guide:["Test a hollow point on the line. Determine which of the two reciprocals cannot be evaluated.",
      "Swap the order. Look for an input that is legal in one order but excluded in the other.",
      "Set both gaps to zero. Does the simplified expression recover the original missing input?"],
    result:v=>compositeTrial("amChainHole",v).report
  },
  amCommuting:{
    title:"When do both orders agree?",fields:[...lineFields,field("Second multiplier card",0,3),field("Second constant",-3,3),...controls],
    guide:["Watch the two lines while dragging the input. Compare the gap at several different inputs.",
      "Adjust the constants until both orders agree. Check the two algebraic rules.",
      "Try two translations. Then change one multiplier and explain what happened to the intercepts."],
    result:v=>compositeTrial("amCommuting",v).report
  }
};
export const isAmCompositeFunctionsModel=(key:string):key is AmCompositeFunctionsModel=>Object.hasOwn(amCompositeFunctionsLabs,key);
