import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmArithmeticTermsModel="amCountJumps"|"amTermRule"|"amFindIndex"|"amUseTwoTerms"|"amStepPlan";
const field=(label:string,min:number,max:number,step=1):Limit=>[label,min,max,step];
const view=field("View",0,2),position=field("Position n",1,16);
const base=(x:number)=>x<0?"("+x+")":String(x);
const plus=(x:number)=>x<0?String(x):"+"+x;
const nth=(n:number)=>"u_{"+n+"}";

// First term, common difference and initial target.
export const indexCases=[
  [4,3,40],[7,4,42],[18,-3,-12],[12,4,8],[6,0,6],[2,5,83],
  [5,1.5,17],[31,-4,0],[10,-2,8],[-8,3,28],[1,4,71],[8,-3,11]
];
// Two known positions and their values.
export const termPairs=[
  [3,11,8,31],[4,24,10,6],[5,7,13,19],[2,7,7,17],[3,-7,9,11],
  [4,18,10,42],[3,18,9,-6],[5,19,11,37],[2,6,8,30],[5,12,9,12]
];
export const stepPlans=[
  {label:"Seats per row",a:18,d:3,limit:12,unit:"seats"},
  {label:"Tank readings",a:96,d:-7,limit:14,unit:"litres"},
  {label:"Hire charge",a:5,d:2.5,limit:16,unit:"credits"},
  {label:"Training sessions",a:10,d:4,limit:15,unit:"minutes"},
  {label:"Tape remaining",a:48,d:-4,limit:13,unit:"metres"},
  {label:"Stall displays",a:8,d:5,limit:12,unit:"tiles"}
];

export function arithmeticTerm(a:number,d:number,n:number){return a+(n-1)*d||0}

export function arithmeticExperiment(model:AmArithmeticTermsModel,values:number[]){
  const count=model==="amCountJumps",rule=model==="amTermRule",find=model==="amFindIndex";
  const pair=model==="amUseTwoTerms",context=model==="amStepPlan";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [i,left,j,right]=pair?termPairs[u-1]:[1,0,2,0];
  const [start,change,goal]=find?indexCases[u-1]:[0,0,0];
  const plan=context?stepPlans[u-1]:undefined;
  const d=pair?(right-left)/(j-i):find?change:plan?plan.d:v;
  const a=pair?left-(i-1)*d:find?start:plan?plan.a:u;
  const target=find?goal+v:0;
  const candidate=find&&d?1+(target-a)/d:null;
  const all=find&&d===0&&target===a;
  const member=find&&(all||candidate!==null&&candidate>=1&&Number.isInteger(candidate));
  const n=find?member&&candidate!==null?candidate:1:pair||context?v:w;
  const value=arithmeticTerm(a,d,n),valid=!plan||n<=plan.limit;
  const size=find?Math.max(5,Math.ceil(candidate??1)+1):pair?Math.max(n,j):plan?plan.limit:n;
  const terms=Array.from({length:size},(_,k)=>arithmeticTerm(a,d,k+1));
  const reason:string[]=[];
  let report="";
  if(find){
    reason.push(target+"="+a+plus(d)+"(n-1)");
    if(candidate!==null)reason.push("n=1+\\frac{"+(target-a)+"}{"+d+"}");
    report=all?"Every positive integer position works.":member?"Position "+n+" gives "+target+".":
      !d?"No match. Every term is "+a+".":((candidate??0)<1?"The proposed position is below 1.":"The proposed position is not an integer.")+" No match.";
  }else if(!valid){
    report="Choose a position from 1 to "+plan!.limit+".";
  }else{
    if(pair)reason.push("("+j+"-"+i+")d="+right+"-"+base(left),
      "d="+d+",\\quad a="+left+"-"+(i-1)+"\\times "+base(d)+"="+a);
    if(rule)reason.push("u_n="+a+plus(d)+"(n-1)","u_n="+(d===0?String(a):d+"n"+plus(a-d)));
    reason.push(nth(n)+"="+a+"+"+(n-1)+"\\times "+base(d)+"="+value);
    report=(pair?"First term = "+a+". Difference = "+d+". ":"")+"Position "+n+" gives "+value+(plan?" "+plan.unit:"")+".";
  }
  return {count,rule,find,pair,context,u,v,w,mode,i,j,left,right,plan,a,d,n,candidate,all,member,target,value,valid,size,terms,reason,report};
}

export const amArithmeticTermsLabs:Record<AmArithmeticTermsModel,Activity>={
  amCountJumps:{
    title:"Count positions and gaps",fields:[field("First term a",-8,12),field("Difference d",-5,5),field("Position n",1,10),view],
    guide:["The first tile is already in position one. Count the gaps from it to the chosen position.",
      "Move one position at a time. Predict the result with a negative difference and after reversing the direction.",
      "Why are there no additions when the position is one?"],
    result:v=>arithmeticExperiment("amCountJumps",v).report
  },
  amTermRule:{
    title:"Build a rule for any term",fields:[field("First term a",-8,10),field("Difference d",-4,4,0.5),position,view],
    guide:["Predict the selected term by multiplying the step size by the number of gaps.",
      "Change the first term while keeping the step fixed. Then change only the difference.",
      "Why does the constant in the expanded rule usually differ from the first term?"],
    result:v=>arithmeticExperiment("amTermRule",v).report
  },
  amFindIndex:{
    title:"Does the target occur?",fields:[field("Case",1,indexCases.length),field("Target adjustment",-5,5),view],
    guide:["Find the position that would give the target value. The horizontal line marks the target.",
      "Move the target between two dots. Try a target before the start, then a constant progression.",
      "Why is rounding a proposed position unreliable? When can a target occur more than once?"],
    result:v=>arithmeticExperiment("amFindIndex",v).report
  },
  amUseTwoTerms:{
    title:"Recover an AP from two observations",fields:[field("Pair",1,termPairs.length),field("Predict position",1,20),view],
    guide:["Read the two known positions. Compare their gap with the change in term value.",
      "Find the common difference first. Move back to position one and check both given terms.",
      "Does your rule predict a term between the clues and a term beyond them?"],
    result:v=>arithmeticExperiment("amUseTwoTerms",v).report
  },
  amStepPlan:{
    title:"Use a rule within its domain",fields:[field("Situation",1,stepPlans.length),position,view],
    guide:["Each situation has a first recorded value, a fixed change and a final position.",
      "Predict one value and check its units. Increase the position past the stated limit where possible.",
      "What information would you need before using the rule beyond the recorded range?"],
    result:v=>arithmeticExperiment("amStepPlan",v).report
  }
};
export const isAmArithmeticTermsModel=(key:string):key is AmArithmeticTermsModel=>Object.hasOwn(amArithmeticTermsLabs,key);
