import type {Activity} from "./public-activities";
import {binomialRow} from "./public-am-binomial-tools";
import {tableEntry} from "./public-s1-normal-tables-tools";

export type S1NormalModelsModel="s1KeepTail"|"s1KeepBand"|"s1PathWeight"|"s1TwoReadings"|"s1TrialCounts";
const bands=[[-1,1],[-.5,1.5],[0,2],[-1.5,0],[-1,2]];
const routes=[[1,0],[.5,1.5],[-.5,1],[1.5,1],[0,-1]];
export const pairEvents=["Both","Exactly one","At least one","Neither"];
export const countEvents=["None","Exactly one","Exactly two","At least one","At least two"];
export const fourPlaces=(v:number)=>(Math.round(v*10000+1e-10)/10000).toFixed(4);
const four=fourPlaces;
const cut:Activity["fields"][number]=["Cut in tenths",-20,20,1];

function condition(band:boolean,step:number,index:number,show:number){
  const z=step/10,[lo,hi]=band?bands[index-1]:[index/2,Infinity];
  const retained=band?lo+" < Z < "+hi:"Z > "+lo;
  const event=band?"Z < "+z:"Z > "+z;
  const a=band?lo:Math.max(z,lo),b=band?Math.min(z,hi):hi;
  const cumulative=(n:number)=>n===Infinity?1:tableEntry(n);
  const total=cumulative(hi)-cumulative(lo),both=Math.max(0,cumulative(b)-cumulative(a));
  const probability=both/total;
  const boundaries=[...new Set([lo,hi,z].filter(Number.isFinite))];
  const spans=show===0?[[lo,hi]]:b>a?[[a,b]]:[];
  const report="Both "+four(both)+". Given "+four(total)+". Conditional probability ≈ "+four(probability)+".";
  return {kind:"condition" as const,band,z,lo,hi,retained,event,total,both,probability,boundaries,spans,report,
    title:show===0?"Given "+retained:"Also require "+event,caption:"Move the cut · z = "+z,
    hint:"Treat the given area as the new whole. The numerator includes only points satisfying both conditions."};
}

function regions(route:boolean,step:number,index:number,event:number){
  const [z1,z2]=route?routes[index-1]:[step/10,index/2];
  const a=tableEntry(-z1),b=tableEntry(-z2);
  const width=route?step/20:a,heights=route?[a,b]:[b,b];
  const pieces=[width*heights[0],width*(1-heights[0]),(1-width)*heights[1],(1-width)*(1-heights[1])];
  const chosen=route?[0,2]:[[0],[1,2],[0,1,2],[3]][event];
  const probability=chosen.reduce((v,i)=>v+pieces[i],0);
  const base=route?"Route A":"First exceeds";
  const result=route?(event===1?"A and hit ≈ "+four(pieces[0])+". ":"")+"P(A given a hit) ≈ "+four(pieces[0]/probability)+".":"";
  const report=(route?"P(hit) ≈ ":pairEvents[event]+" ≈ ")+four(probability)+"."+ (route?" "+result:"");
  return {kind:"regions" as const,route,z1,z2,a,b,width,heights,pieces,chosen,probability,base,report,
    title:route?"Choose a route, then test":pairEvents[event]+" · independent readings",
    caption:route?"Share on route A = "+5*step+"%":"First cut · z = "+z1,
    hint:route?"The column width is the route probability. Multiply by the height for the chance of travelling that route and exceeding the cut.":
      "Independence gives both columns the same split for the second reading. Each rectangle is a product. Add only the selected rectangles."};
}

function counts(step:number,n:number,event:number){
  const z=step/10,p=tableEntry(-z);
  const bars=binomialRow(n,1-p,p);
  const chosen=bars.map((_,k)=>event<3?k===event:k>=event-2);
  const probability=bars.reduce((s,v,k)=>chosen[k]?s+v:s,0);
  return {kind:"counts" as const,z,p,n,bars,chosen,probability,
    title:countEvents[event]+" · "+n+" trials",caption:"Upper cut · z = "+z,
    report:"p = "+four(p)+". "+countEvents[event]+" ≈ "+four(probability)+". Mean count ≈ "+four(n*p)+".",
    hint:"The height gives the chance of that count. A fixed number of independent readings with the same hit probability gives a binomial count."};
}

export function modelTrial(model:S1NormalModelsModel,[step,index,event,view]:number[]){
  const data=model==="s1TrialCounts"?counts(step,index,event):
    model==="s1PathWeight"||model==="s1TwoReadings"?regions(model==="s1PathWeight",step,index,event):
    condition(model==="s1KeepBand",step,index,event);
  return {...data,step,index,eventIndex:event,view};
}
function lab(model:S1NormalModelsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>modelTrial(model,v).report};
}
const overlap:Activity["fields"][number]=["Overlap",0,1,1];
export const s1NormalModelsLabs:Record<S1NormalModelsModel,Activity>={
  s1KeepTail:lab("s1KeepTail","Keep only a tail",[cut,["Given cut in halves",-3,3,1],overlap],[
    "Choose the tail that survives the condition.","Move the new cut across its boundary and switch to the overlap.","Explain when the conditional probability becomes one."
  ]),
  s1KeepBand:lab("s1KeepBand","Keep only a strip",[cut,["Given strip",1,bands.length,1],overlap],[
    "Read the given strip and predict the surviving part.","Move the test cut from below the strip to above it.","Explain why the probability can reach zero or one."
  ]),
  s1PathWeight:lab("s1PathWeight","Mix two routes",[["Route A in 5% steps",0,20,1],["Cut pair",1,routes.length,1],["Highlight route A",0,1,1]],[
    "Read each route's chance of a hit.","Vary the share sent to A and highlight its contribution.","Explain why the total stays between the two individual rates."
  ]),
  s1TwoReadings:lab("s1TwoReadings","Two independent readings",[cut,["Second cut in halves",-3,3,1],["Event",0,3,1]],[
    "Choose a cut for each reading.","Switch between exactly one and at least one.","Explain which rectangle accounts for the difference."
  ]),
  s1TrialCounts:lab("s1TrialCounts","Count the hits",[cut,["Trials",2,8,1],["Event",0,4,1]],[
    "Find the probability of exceeding a single cut.","Choose an event and change the number of readings.","Explain why the most likely count moves as the cut changes."
  ])
};
export const isS1NormalModelsModel=(key:string):key is S1NormalModelsModel=>Object.hasOwn(s1NormalModelsLabs,key);
