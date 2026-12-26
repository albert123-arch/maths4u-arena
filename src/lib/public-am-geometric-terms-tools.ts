import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmGeometricTermsModel="amGeoPowers"|"amSignedTerms"|"amRatioClues"|"amTripleGP"|"amScalePlan";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2);
const signed=(v:number)=>v<0?"("+v+")":String(v);

export const signedPatterns=[[16,-.5],[-5,-2],[32,.5],[6,1.5],[10,-1],[8,-1.5],[3,-2],[-16,.5],[9,1]];
// Earlier position and value, later position and value. Both terms are non-zero.
export const ratioClues=[
  [2,6,5,162],[2,12,4,48],[3,20,6,-2.5],[2,8,6,-128],
  [3,12,7,192],[4,-54,6,-486],[3,28,5,112],[2,16,4,4]
];
// Each pair is the coefficient of x and the constant in one consecutive term.
export const triples=[
  [[0,4],[1,0],[0,36]],[[1,-1],[0,6],[1,4]],[[1,0],[2,0],[0,8]],
  [[1,2],[1,5],[2,10]],[[0,9],[1,1],[0,16]],[[1,1],[0,4],[2,-2]],[[1,-1],[0,4],[1,-1]]
];
export const scalePlans=[
  {title:"Panels",a:8,r:2,first:1,end:8,label:"Day"},
  {title:"Liquid in ml",a:1024,r:.75,first:0,end:5,label:"Round"},
  {title:"Value in credits",a:320,r:1.25,first:0,end:4,label:"Week"},
  {title:"Remaining grams",a:96,r:.5,first:0,end:7,label:"Hour",target:7},
  {title:"Practice drills",a:5,r:3,first:1,end:6,label:"Week"},
  {title:"Tile width in mm",a:8,r:1.5,first:1,end:6,label:"Stage",compare:true},
  {title:"Copies",a:12,r:2,first:0,end:6,label:"Cycle"}
];

export function gpTerm(a:number,r:number,n:number){
  return n===1?a:a*r**(n-1)||0;
}

function linear([b,c]:number[]){
  if(!b)return String(c);
  return (b===1?"":b)+"x"+(c===0?"":c<0?String(c):"+"+c);
}

export function gpExperiment(model:AmGeometricTermsModel,values:number[]){
  const count=model==="amGeoPowers",sign=model==="amSignedTerms",clues=model==="amRatioClues";
  const triple=model==="amTripleGP",context=model==="amScalePlan";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [i,left,j,right]=clues?ratioClues[u-1]:[1,1,3,1];
  const [start,ratio]=sign?signedPatterns[u-1]:[1,1];
  const plan=context?scalePlans[u-1]:undefined;
  const valid=!plan||v>=plan.first&&v<=plan.end;
  const a=count?u:sign?start:plan?plan.a:left;
  const r=sign?(w?-ratio:ratio):plan?plan.r:v;
  const n=count?w:sign?v:plan?v-plan.first+1:j-i+1;
  const labels=triple?triples[u-1].map(linear):[];
  const terms=triple?triples[u-1].map(([b,c])=>b*v+c):Array.from({length:plan?plan.end-plan.first+1:n},(_,k)=>gpTerm(a,r,k+1));
  const comparison=plan?.compare?terms.map((_,k)=>10+5*k):[];
  const [p,q,t]=terms;
  const square=triple&&q*q===p*t;
  // If p is zero, no non-zero later term is possible. A middle zero is valid for a zero ratio.
  const match=triple&&square&&(p!==0||t===0);
  const factor=match&&p!==0?ratioLabel(q,p):null;
  const value=valid?terms[n-1]:null;
  const gap=j-i,quotient=right/left,ratios:number[]=[];
  if(clues){
    if(gap===3)ratios.push(Math.cbrt(quotient));
    else if(quotient>0){
      const magnitude=gap===2?Math.sqrt(quotient):Math.sqrt(Math.sqrt(quotient));
      ratios.push(-magnitude,magnitude);
    }
  }
  const starts=ratios.map(x=>left/x**(i-1));
  const reason:string[]=[];
  let report="";
  if(triple){
    reason.push(signed(q)+"^2="+q*q+",\\quad "+signed(p)+"\\times "+signed(t)+"="+p*t);
    if(p!==0)reason.push("r=\\frac{"+q+"}{"+p+"},\\quad "+signed(q)+"r="+ratioLabel(q*q,p));
    report=match?"GP. "+(factor===null?"Any real ratio works.":"Ratio = "+factor+"."):
      square?"The products agree but zero cannot produce the final term.":"The products differ. No common ratio.";
    if(u===5&&q<=0)report+=" The middle value cannot be a positive length.";
  }else if(clues){
    reason.push("r^{"+gap+"}=\\frac{"+right+"}{"+left+"}="+ratioLabel(right,left));
    if(mode===2)ratios.forEach((x,k)=>reason.push("r="+x+",\\quad a=\\frac{"+left+"}{"+signed(x)+"^{"+(i-1)+"}}="+starts[k]));
    report=ratios.length?ratios.map((x,k)=>"Ratio "+x+" gives first term "+starts[k]+".").join(" "):"No real ratio. An even power cannot be negative.";
  }else if(!valid){
    report="Choose a position from "+plan!.first+" to "+plan!.end+".";
  }else{
    const sub=plan?"T_{"+v+"}":"u_{"+n+"}";
    reason.push(n===1?sub+"="+a:sub+"="+a+"\\times "+signed(r)+"^{"+(n-1)+"}="+value);
    if(plan?.compare)reason.push("10+5\\times "+(n-1)+"="+comparison[n-1]);
    report=(plan?plan.label+" "+v:"Position "+n)+" gives "+value+"."+
      (plan?.compare?" Arithmetic model = "+comparison[n-1]+".":"");
  }
  return {count,sign,clues,triple,context,u,v,w,mode,i,left,j,right,plan,valid,a,r,n,terms,labels,comparison,
    square,match,factor,value,gap,quotient,ratios,starts,reason,report};
}

export const amGeometricTermsLabs:Record<AmGeometricTermsModel,Activity>={
  amGeoPowers:{
    title:"Count the multiplications",fields:[field("First term",-4,6),field("Ratio",-3,3),field("Position",1,7),view],
    guide:["Start with the first tile already in place. Count the arrows needed to reach the requested term.",
      "Change the position. Then set the ratio to zero and go back to the first tile.",
      "Why does position one need no multiplication?"],
    result:v=>gpExperiment("amGeoPowers",v).report
  },
  amSignedTerms:{
    title:"Separate sign and magnitude",fields:[field("Progression",1,signedPatterns.length),field("Position",1,8),field("Reverse sign",0,1),view],
    guide:["The bars show signed term values relative to zero. Predict the missing term.",
      "Reverse the sign of the ratio. Compare a term at an odd position with one at an even position.",
      "What does the magnitude of the ratio tell you about growth or decay?"],
    result:v=>gpExperiment("amSignedTerms",v).report
  },
  amRatioClues:{
    title:"Try both signs",fields:[field("Clue pair",1,ratioClues.length),field("Trial ratio",-3,3,.5),view],
    guide:["Multiply from the earlier known term. Compare the trial endpoint with the second clue.",
      "Reverse the trial sign. Count how many multiplications separate the clues.",
      "When can two opposite ratios both work? How will you find the first term for each?"],
    result:v=>gpExperiment("amRatioClues",v).report
  },
  amTripleGP:{
    title:"Test three algebraic terms",fields:[field("Triple",1,triples.length),field("Trial x",-13,12),view],
    guide:["Substitute a trial value of x. Compare the square of the middle value with the product of the outer values.",
      "If the products match, test a multiplier on both arrows. Check the case where the first value is zero.",
      "Can a zero in the middle work even though division by it is impossible?"],
    result:v=>gpExperiment("amTripleGP",v).report
  },
  amScalePlan:{
    title:"Set the time origin",fields:[field("Situation",1,scalePlans.length),field("Position",0,8),view],
    guide:["Locate the initial measurement at position zero or position one. Predict the number of changes.",
      "Move forward one step. Look for the first value below a threshold, or compare the two growing patterns.",
      "How does the initial label affect the exponent? Which positions are meaningful?"],
    result:v=>gpExperiment("amScalePlan",v).report
  }
};
export const isAmGeometricTermsModel=(key:string):key is AmGeometricTermsModel=>Object.hasOwn(amGeometricTermsLabs,key);
