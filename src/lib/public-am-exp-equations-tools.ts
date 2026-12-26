import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmExpEquationsModel="amExponentMatch"|"amIsolateExp"|"amTwoRates"|"amPositiveRoots";
export const bases=[0.5,2,3,5,Math.E,10];
export const names=["½","2","3","5","e","10"];
const baseTex=["(1/2)","2","3","5","e","10"];
const key:Limit=["Base choice",0,5,1];
const offset=(c:number)=>c===0?"":(c>0?"+":"")+c;
const term=(m:number,v:string)=>(m===-1?"-":m===1?"":String(m))+v;
const linear=(m:number,c:number)=>m?term(m,"x")+offset(c):String(c);
export const show=(x:number)=>String(Number(x.toFixed(8))).replace("-","−");

export function matchData([b,m,c,k,d]:number[]){
  const same=m===k,all=same&&c===k*d;
  const x=same?null:(k*d-c)/(m-k);
  const right=k<0?"(1/"+b**(-k)+")":String(b**k);
  const tex=b+"^{"+linear(m,c)+"}="+right+"^{"+linear(1,d)+"}";
  const compare=linear(m,c)+"="+linear(k,k*d);
  const report=all?"Every real x works. The exponents agree everywhere.":
    same?"No solution. The exponents differ by a fixed non-zero amount.":
    "One crossing. x ≈ "+show(x!)+". The common exponent is about "+show(m*x!+c)+".";
  return {b,m,c,k,d,x,same,all,tex,compare,report};
}

export function isolateData([i,a,m,c,shift,target]:number[]){
  const b=bases[i],difference=target-shift,u=difference/a;
  const exponent=u>0?Math.log(u)/Math.log(b):null;
  const x=exponent===null||m===0?null:(exponent-c)/m;
  const all=m===0&&u===b**c;
  const tex=(a===1?"":a+"\\cdot ")+baseTex[i]+"^{"+linear(m,c)+"}"+offset(shift)+"="+target;
  const report=u<=0?"No solution. A positive base cannot give "+(u===0?"zero.":"a negative result."):
    all?"Every real x works. The equation is constant.":
    m===0?"No solution. The constant power misses the target.":
    "Required power value ≈ "+show(u)+". Exponent ≈ "+show(exponent!)+". Solution x ≈ "+show(x!)+".";
  return {i,b,a,m,c,shift,target,difference,u,exponent,x,all,tex,report};
}

export function rateData([a,r,b,s,t]:number[]){
  const left=a*r**t,right=b*s**t;
  const all=r===s&&a===b,x=r===s?null:Math.log(b/a)/Math.log(r/s);
  const power=(start:number,rate:number)=>(start===1?"":start+"\\cdot ")+rate+"^x";
  const tex=power(a,r)+"="+power(b,s);
  const ratio=left/right,match=Math.abs(ratio-1)<1e-10;
  const verdict=match?"The trial gives equality.":left>right?"The left side is larger.":"The right side is larger.";
  const report=(all?"Equal for every real x.":x===null?"Equal growth factors but different starts. No solution.":
    "The two sides meet at x ≈ "+show(x)+".")+" "+verdict;
  return {a,r,b,s,t,left,right,all,x,ratio,match,tex,verdict,report};
}

export function candidateData([i,p,q]:number[]){
  const b=bases[i],disc=p*p-4*q;
  const roots=disc<0?[]:disc===0?[-p/2]:[(-p-Math.sqrt(disc))/2,(-p+Math.sqrt(disc))/2];
  const xs=roots.map(t=>t>0?Math.log(t)/Math.log(b):null);
  const good=xs.filter(x=>x!==null);
  const poly="t^2"+(p?(p>0?"+":"")+term(p,"t"):"")+offset(q)+"=0";
  const tex="t="+baseTex[i]+"^x,\\quad "+poly;
  const report=disc<0?"No real quadratic roots. No solution.":good.length===0?"No positive root. No real x works.":
    (good.length===1?"One solution. x ≈ ":"Two solutions. x ≈ ")+good.map(show).join(" or ")+".";
  return {i,b,p,q,disc,roots,xs,good,tex,report};
}

export const amExpEquationsLabs:Record<AmExpEquationsModel,Activity>={
  amExponentMatch:{
    title:"Compare the exponents",
    fields:[["Shared base b",2,5,1],["Left slope m",-4,4,1],["Left constant c",-6,6,1],["Power k of b",-3,3,1],["Right shift d",-4,4,1]],
    guide:["The right base is b raised to k. Rewrite the right exponent in base b. Decide how many solutions you expect.",
      "Compare the two exponent lines. Match their slopes and move the left constant. Reverse the sign of k.",
      "Why does a crossing solve the original equation? When do the lines coincide? What does a horizontal line mean?"],
    result:v=>matchData(v).report
  },
  amIsolateExp:{
    title:"Isolate the power",
    fields:[key,["Multiplier A",1,8,1],["Exponent slope m",-4,4,1],["Exponent shift c",-4,4,1],["Outside shift d",-10,10,1],["Target T",-10,80,0.5]],
    guide:["The model uses A times a power, then adds d. Predict which target values can be reached.",
      "Set the target equal to d and then move one unit above it. Change the base or reverse the sign of the exponent slope.",
      "Why must the isolated power be positive? How can x be negative even when the power is positive?"],
    result:v=>isolateData(v).report
  },
  amTwoRates:{
    title:"Compare two growing amounts",
    fields:[["Left start A",1,24,1],["Left factor r",1,8,1],["Right start B",1,24,1],["Right factor s",1,8,1],["Trial x",-6,6,0.25]],
    guide:["Which side starts higher at zero? Which has the larger growth factor? Predict where they could be equal.",
      "Move x. The coloured shares each cover half the bar at equality. Match the growth factors, then the starting values.",
      "How does the ratio of the two sides change with x? If a count must be whole, how do you check the first count that gives a lead?"],
    result:v=>rateData(v).report
  },
  amPositiveRoots:{
    title:"Filter the quadratic roots",
    fields:[key,["Coefficient p",-12,12,1],["Constant q",-24,24,1]],
    guide:["Set t equal to the power. Predict which intercepts of the quadratic can give a real x.",
      "Set the constant to zero. Reverse the sign of p to reflect the roots. Change the base and compare the recovered x values.",
      "Why reject t equal to zero? What changes when the parabola just touches the axis, or when the base is below one?"],
    result:v=>candidateData(v).report
  }
};
export const isAmExpEquationsModel=(key:string):key is AmExpEquationsModel=>Object.hasOwn(amExpEquationsLabs,key);
