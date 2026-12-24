import type {Activity} from "./public-activities";

export type SampleChoicesModel="s8Museum"|"s8Story"|"s8Scripts";

export const harbour=[
  "Before sunrise, Lina carried a folded map to the harbour.",
  "A fishing boat was missing from its usual wooden berth.",
  "Beside the empty rope, she noticed three fresh green feathers.",
  "Her brother remembered a small island where bright parrots gathered.",
  "They borrowed a telescope and climbed the old stone tower.",
  "Beyond the lighthouse, a familiar yellow flag moved very slowly.",
  "The missing boat was towing a stranded family towards safety.",
  "Lina rushed downstairs and filled a basket with warm bread.",
  "When the boat returned, everyone cheered from the crowded pier.",
  "A green parrot arrived last, landing beside the smiling skipper."
];
export const words=harbour.join(" ").match(/[A-Za-z]+/g)!;
export const arrivals=["YYYYYN","YYNYNN","YNNYNY","NYNNYN","NNYNNN"].join("");

function draw(n:number,size:number,seed:number){
  const ids=Array.from({length:n},(_,i)=>i+1);
  let x=seed*1777;
  for(let k=0;k<5;k++)x=x*16807%2147483647;
  for(let i=0;i<size;i++){
    x=x*16807%2147483647;
    const j=i+Math.floor((n-i)*x/2147483647);
    [ids[i],ids[j]]=[ids[j],ids[i]];
  }
  return ids.slice(0,size).sort((a,b)=>a-b);
}

export function trialIds(model:SampleChoicesModel,[plan,start]:number[]){
  const seq=(n:number,first:number,step:number)=>Array.from({length:n},(_,i)=>first+i*step);
  if(model==="s8Museum"){
    if(plan===1)return seq(5,1,1);
    if(plan===2)return seq(5,start,6);
    return draw(30,5,start);
  }
  if(model==="s8Scripts"){
    if(plan===1)return seq(10,start,10);
    if(plan===2)return seq(10,1,1);
    return draw(100,10,start);
  }
  if(plan===1||plan===2)return seq(50,plan,2);
  if(plan===3)return seq(50,1,1);
  return draw(100,50,start);
}
export const drawNames={
  s8Museum:["First five","Every sixth","Random draw"],
  s8Story:["Odd positions","Even positions","First half","Random draw"],
  s8Scripts:["Every tenth","First ten","Random draw"]
};
export const sampleChoicesLabs:Record<SampleChoicesModel,Activity>={
  s8Museum:{
    title:"Select five museum visits",
    fields:[["Plan",1,3,1],["Start or draw number",1,6,1],["Show responses",0,1,1]],
    guide:["Thirty arrivals are listed in five equal time blocks. Y means a visitor would book a workshop.",
      "Compare the first five with every sixth arrival. Change the start. Try a repeatable random draw of five distinct tickets.",
      "How much does a small sample change? Explain why the first five could favour the morning group."],
    result:v=>{
      const picked=trialIds("s8Museum",v);
      return "Tickets "+picked.join(", ")+" · "+picked.filter(i=>arrivals[i-1]==="Y").length+" yes out of 5";
    }
  },
  s8Story:{
    title:"Two samples of fifty words",
    fields:[["Selection rule",1,4,1],["Random draw number",1,20,1],["Minimum letters",4,9,1]],
    guide:["Each occurrence is one unit, even if the same word appears twice. Predict the percentage with at least six letters.",
      "Try both alternating samples. Compare with the first half and a few repeatable random draws without replacement.",
      "Which samples cover the entire story when combined? Explain why two random samples might overlap."],
    result:v=>{
      const picked=trialIds("s8Story",v),large=(w:string)=>w.length>=v[2],n=picked.filter(i=>large(words[i-1])).length;
      return n+" of 50 · "+2*n+"% · whole story "+words.filter(large).length+" of 100";
    }
  },
  s8Scripts:{
    title:"Choose ten papers to recheck",
    fields:[["Plan",1,3,1],["Start or draw number",1,10,1],["Mark every tenth paper",0,1,1]],
    guide:["Imagine papers numbered 1 to 100 in ten bundles of ten. What happens if the last script in every bundle has a different cover?",
      "Try every tenth paper, varying the start. Compare with the first bundle or a repeatable random draw of ten different papers.",
      "How could a repeated order affect the check? When would a random draw within each bundle help?"],
    result:v=>{
      const picked=trialIds("s8Scripts",v);
      return "Papers "+picked.join(", ")+" · "+picked.filter(n=>n%10===0).length+" bundle ends";
    }
  }
};
export const isSampleChoicesModel=(m:string):m is SampleChoicesModel=>Object.hasOwn(sampleChoicesLabs,m);
