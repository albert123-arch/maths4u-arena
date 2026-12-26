import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";
import {branches,pretty} from "./public-formula-tools";
import {polyText} from "./public-completing-tools";

export type AmSolvingModel="amFactorTest"|"amSplitSquare"|"amExactPair";

function fraction(n:number,d:number){
  const g=highestFactor(Math.abs(n),d);
  return d===g?String(n/g):(n<0?"-":"")+"\\frac{"+Math.abs(n/g)+"}{"+d/g+"}";
}

// Keep the two signs together, with a positive denominator and square-free radicand.
export function exactPair(a:number,b:number,c:number){
  const {D,roots}=branches([a,b,c]);
  if(!a)throw new Error("The leading coefficient must be non-zero");
  const n=-b*Math.sign(a),d=2*Math.abs(a);
  if(D<0)return {D,roots,text:"No real roots",tex:"\\text{No real roots}"};
  const rt=Math.sqrt(D);
  if(Number.isInteger(rt)){
    const top=D===0?[n]:[n-rt,n+rt];
    return {D,roots,text:"x = "+top.map(v=>value(v,d)).join(" or "),tex:"x="+top.map(v=>fraction(v,d)).join("\\quad\\text{or}\\quad x=")};
  }
  let r=D,s=1;
  for(let k=2;k*k<=r;k++)while(r%(k*k)===0){r/=k*k;s*=k;}
  const g=highestFactor(highestFactor(Math.abs(n),s),d);
  const p=n/g,q=s/g,t=d/g;
  const constant=p?String(p):"",multiple=q===1?"":String(q);
  const expr=constant+"\\pm "+multiple+"\\sqrt{"+r+"}";
  const plain=constant+"±"+multiple+"√"+r;
  return {D,roots,text:"x = "+(t===1?plain:"("+plain+")/"+t),
    tex:"x="+(t===1?expr:"\\frac{"+expr+"}{"+t+"}")};
}

export function factorTrial([p,q,r,s,trial]:number[]){
  const a=p*r,b=p*s+q*r,c=q*s;
  const n=trial===1?-q:trial===2?-s:0,d=trial===1?p:trial===2?r:1;
  const left=p*n+q*d,right=r*n+s*d;
  const residual=a*n*n+b*n*d+c*d*d;
  const first=polyText([0,p,q]),second=polyText([0,r,s]);
  return {a,b,c,n,d,first,second,left:value(left,d),right:value(right,d),input:value(n,d),
    output:value(residual,d*d),expression:polyText([a,b,c]),pair:exactPair(a,b,c)};
}

export function solveView(model:"amSplitSquare"|"amExactPair",v:number[]){
  const square=model==="amSplitSquare";
  const [a,b,c]=square?[4,-8*v[0],4*(v[0]**2-v[1])]:[v[0]*(v[1]?-1:1),v[2],v[3]];
  const pair=exactPair(a,b,c);
  const h=-b/(2*a),target=square?v[1]:0;
  const vertex=square?0:-pair.D/(4*a);
  const radius=pair.D===0?2:1.55*Math.sqrt(Math.abs(pair.D))/(2*Math.abs(a));
  const edge=vertex+(square?1:a)*radius**2;
  const bottom=Math.min(edge,vertex,target),top=Math.max(edge,vertex,target);
  const Y=(y:number)=>199-161*(y-bottom)/(top-bottom);
  const xs=pair.roots.map(x=>225+180*(x-h)/radius);
  const term=v[0]===0?"x":"(x"+(v[0]<0?"+":"-")+Math.abs(v[0])+")";
  const equation=square?term+"^2="+target:polyText([a,b,c]).replaceAll("²","^2").replaceAll("−","-")+"=0";
  return {a,b,c,h,pair,target,xs,equation,centre:fraction(-b*Math.sign(a),2*Math.abs(a)),
    at:Y(target),end:Y(edge),control:Y(2*vertex-edge),display:v.at(-1)??0,
    decimal:pair.roots.slice().sort((x,y)=>x-y).map(pretty).join(" and ")};
}

export const amSolvingLabs:Record<AmSolvingModel,Activity>={
  amFactorTest:{
    title:"Test the zero product",
    fields:[["First multiplier",1,5,1],["First constant",-12,12,1],["Second multiplier",1,5,1],["Second constant",-12,12,1],["Trial",0,2,1]],
    guide:["Predict which input makes each factor zero. Change the constants to bring the two inputs together.",
      "Test each factor root. Compare the two factor values with the expanded polynomial at the same input.",
      "When do both factors vanish at the same input? What would be lost if you divided by a factor?"],
    result:v=>{const t=factorTrial(v);return t.pair.text+". At x = "+t.input+" the product is "+t.output+".";}
  },
  amSplitSquare:{
    title:"Two sides of a square",
    fields:[["Centre h",-6,6,0.5],["Target",-5,25,0.25],["Answer view",0,2,1]],
    guide:["Predict how many inputs put the square at the target height.",
      "Move the dashed target to zero, then below zero. Return to a positive value and compare the distances on either side of the centre.",
      "Which operation gives the two signs? How can you tell whether a decimal is exact?"],
    result:v=>solveView("amSplitSquare",v).pair.text
  },
  amExactPair:{
    title:"Keep both signs",
    fields:[["Size of a",1,6,1],["Negative a",0,1,1],["Coefficient b",-20,20,1],["Constant c",-48,48,1],["Answer view",0,2,1]],
    guide:["Find the discriminant and predict whether the solutions are rational.",
      "Compare exact roots with calculator values. Change the constant until the square root simplifies. The picture follows the centre of the two roots.",
      "What can you cancel from a fraction whose numerator has two terms? Why keep the exact roots until the final calculation?"],
    result:v=>{const pair=solveView("amExactPair",v).pair;return "D = "+pair.D+". "+pair.text;}
  }
};
export const isAmSolvingModel=(key:string):key is AmSolvingModel=>Object.hasOwn(amSolvingLabs,key);
