import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmRecogniseProgressionsModel="amAddSteps"|"amScaleSteps"|"amProgressionTest"|"amFourGaps"|"amTwoRules";
const field=(label:string,min:number,max:number,step=1):Limit=>[label,min,max,step];
const view=field("View",0,2),first=field("First term a",-16,16),ratio=field("Ratio r",-3,3,0.5);
export const progressionSamples=[
  [4,7,10,13],[3,6,12,24],[2,5,10,17],[6,6,6,6],[-4,0,4,8],
  [8,-4,2,-1],[1,3,9,26],[12,8,4,1],[5,-5,5,-5],[-2,-6,-18,-54],
  [9,0,0,0],[1,2,3,6],[2,6,18,54],[16,8,4,2],[12,9,6,3]
];
// Endpoint pairs all have two real, non-zero fourth roots of the quotient.
export const endpointPairs=[[2,32],[1,81],[16,1],[3,48],[-2,-32],[8,8],[4,64],[-16,-1],[5,405],[1,16]];
export const gapRules=["Arithmetic","Positive ratio","Negative ratio"];
const five=(make:(i:number)=>number)=>Array.from({length:5},(_,i)=>make(i)||0);
const signed=(x:number)=>x<0?"("+x+")":String(x);
const gcd=(a:number,b:number):number=>b===0?a:gcd(b,a%b);

export function ratioLabel(to:number,from:number){
  if(!from)return "—";
  const g=gcd(Math.abs(to),Math.abs(from));
  return Math.abs(from)===g?String(to/from):(from<0?-to:to)/g+"/"+Math.abs(from)/g;
}

export function classifyProgression(terms:number[]){
  const changes=terms.slice(1).map((t,i)=>t-terms[i]);
  const ratios=terms.slice(1).map((t,i)=>ratioLabel(t,terms[i]));
  const ap=changes.every(v=>v===changes[0]);
  // Multiplication still makes sense when division by a previous zero does not.
  const j=terms.slice(0,-1).findIndex(v=>v!==0);
  const gp=j<0?terms.every(v=>v===0):
    terms.slice(1).every((t,i)=>t*terms[j]===terms[i]*terms[j+1]);
  return {changes,ratios,ap,gp,kind:ap?gp?"Both":"AP only":gp?"GP only":"Neither"};
}

export function progressionExperiment(model:AmRecogniseProgressionsModel,values:number[]){
  const add=model==="amAddSteps",scale=model==="amScaleSteps",test=model==="amProgressionTest";
  const gap=model==="amFourGaps",compare=model==="amTwoRules";
  const [u,v,mode]=values,example=test?[...progressionSamples[u-1]]:[];
  if(test)example[3]+=v;
  const [a,last]=gap?endpointPairs[u-1]:[test?example[0]:u,0];
  const r=gap?Math.sqrt(Math.sqrt(last/a))*(v===2?-1:1):add||test?1:v;
  const d=gap?(last-a)/4:add?v:compare?a*(r-1):0;
  const arithmetic=five(i=>a+i*d),geometric=five(i=>a*r**i);
  const usesAP=add||gap&&!v;
  const terms=test?example:usesAP?arithmetic:geometric;
  const classification=classifyProgression(terms);
  const rule=usesAP?"d = "+d:"r = "+r;
  const reason:string[]=[];
  let report="";
  if(test){
    reason.push("d_1="+signed(terms[1])+"-"+signed(a)+"="+classification.changes[0]);
    if(a)reason.push("\\frac{"+terms[1]+"}{"+a+"}="+classification.ratios[0]);
    report=classification.kind+". Check all three steps."+(terms.slice(0,3).includes(0)?" A dash means division by zero. Test multiplication instead.":"");
  }else if(compare){
    reason.push("a="+a+",\\quad d="+d+",\\quad r="+r,
      "u_3="+signed(arithmetic[1])+"+"+signed(d)+"="+arithmetic[2],
      "u_3="+signed(geometric[1])+"\\times "+signed(r)+"="+geometric[2]);
    report="Third term · AP "+arithmetic[2]+", GP "+geometric[2]+". "+
      (arithmetic[2]===geometric[2]?"These two rules agree throughout.":"Two terms alone cannot decide the rule.");
  }else{
    if(gap)reason.push(usesAP?"4d="+signed(last)+"-"+signed(a):"r^4=\\frac{"+last+"}{"+a+"}="+last/a);
    reason.push("a="+a+",\\quad "+rule,
      "u_2="+signed(a)+(usesAP?"+"+signed(d):"\\times "+signed(r))+"="+terms[1]);
    report=rule+". Terms · "+terms.join(", ")+".";
  }
  return {add,scale,test,gap,compare,u,v,mode,a,d,r,last,terms,arithmetic,geometric,usesAP,rule,classification,reason,report};
}

export const amRecogniseProgressionsLabs:Record<AmRecogniseProgressionsModel,Activity>={
  amAddSteps:{
    title:"Take four equal steps",fields:[first,field("Difference d",-10,10),view],
    guide:["Start at position one. Add the same signed difference at each step.",
      "Predict the fifth term before revealing it. Keep the difference fixed and change the first term.",
      "Which changes move the whole pattern up or down? Which reverse its direction?"],
    result:v=>progressionExperiment("amAddSteps",v).report
  },
  amScaleSteps:{
    title:"Repeat one multiplier",fields:[first,ratio,view],
    guide:["Keep the multiplier fixed and predict the next term. The dots show separate positions.",
      "Try one half, negative one half and negative two. Compare the signs and the sizes.",
      "What happens if the multiplier is zero? Can you still check the rule by multiplying?"],
    result:v=>progressionExperiment("amScaleSteps",v).report
  },
  amProgressionTest:{
    title:"Test all three transitions",fields:[field("Sequence",1,progressionSamples.length),field("Change last term",-3,3),view],
    guide:["Try the AP and GP tests independently. A dash marks a quotient with denominator zero.",
      "Adjust the last term. Which of the three transitions changes?",
      "Can one sequence pass both tests? How can you check a multiplier if a term is zero?"],
    result:v=>progressionExperiment("amProgressionTest",v).report
  },
  amFourGaps:{
    title:"Connect the first and fifth terms",fields:[field("Endpoint pair",1,endpointPairs.length),field("Rule",0,2),view],
    guide:["Only the first and fifth terms are fixed. Count how many steps lie between them.",
      "Fill the middle using equal differences, then use equal multipliers of either sign.",
      "Which extra observation would distinguish the two possible ratios?"],
    result:v=>progressionExperiment("amFourGaps",v).report
  },
  amTwoRules:{
    title:"Same start, two forecasts",fields:[field("First term a",1,16),ratio,view],
    guide:["The GP uses your chosen ratio. The AP is set to have the same first two terms.",
      "Predict the third terms before revealing the rest. Test a ratio below one, above one and exactly one.",
      "Why does a fixed percentage of the latest amount usually produce unequal differences?"],
    result:v=>progressionExperiment("amTwoRules",v).report
  }
};
export const isAmRecogniseProgressionsModel=(key:string):key is AmRecogniseProgressionsModel=>Object.hasOwn(amRecogniseProgressionsLabs,key);
