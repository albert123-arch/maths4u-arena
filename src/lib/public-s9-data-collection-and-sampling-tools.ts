import type {Activity} from "./public-activities";

export type DataSampling9Model="s9ReadingList"|"s9JourneyPilot";
export const shelfModes9=["First titles","Systematic","Mixed draw","By shelf"];
export function bookDraw9([mode,step,trial]:number[]){
  // Fiction 1–36 and information 37–60. The displayed draws are repeatable examples.
  const ids=Array.from({length:60},(_,i)=>i+1),size=5*step;
  let state=trial*971+23;
  function draw(list:number[],n:number){
    const take:number[]=[];
    while(take.length<n){
      state=state*16807%2147483647;
      const i=Math.floor(state/2147483647*list.length);
      take.push(list.splice(i,1)[0]);
    }
    return take;
  }
  const gap=60/size;
  const picked=mode===1?ids.slice(0,size):mode===2?ids.filter(i=>(i-1)%gap===(trial-1)%gap):
    mode===3?draw(ids,size):[...draw(ids.slice(0,36),3*step),...draw(ids.slice(36),2*step)];
  const fiction=picked.filter(id=>id<=36).length;
  return {picked,fiction,information:size-fiction};
}
export const pilotMinutes9=[0,4,7,10,10,11,17,20,23,29,30,42];
export const pilotLabels9=["Both ends included","Boundary gaps","One box per value"];
export function journeyTrial9([mode,width]:number[]){
  const groups=pilotMinutes9.map(t=>[t<width||mode===1&&t===width,
    (t>width||mode!==2&&t===width)&&(t<2*width||mode===1&&t===2*width),
    t>2*width||mode!==2&&t===2*width]);
  const counts=groups.map(row=>row.filter(Boolean).length);
  return {groups,missed:counts.filter(n=>n===0).length,twice:counts.filter(n=>n>1).length,
    totals:[0,1,2].map(j=>groups.filter(row=>row[j]).length)};
}
export const dataSampling9Labs:Record<DataSampling9Model,Activity>={
  s9ReadingList:{
    title:"Sample a two-shelf collection",
    fields:[["Method",1,4,1],["Number of groups of five",1,4,1],["Draw number",1,24,1],["Show selected IDs",0,1,1]],
    guide:["The 60 titles have IDs 1–36 for fiction and 37–60 for information. Predict the composition of a sample taken from the beginning.",
      "Try a systematic sample with a changing start, a simulated mixed draw without replacement and separate draws by shelf in proportion to shelf size.",
      "Compare several draw numbers. Which method guarantees that each shelf has its original share? Could a pattern in a list affect a systematic sample?"],
    result:v=>{const r=bookDraw9(v);return shelfModes9[v[0]-1]+" · fiction "+r.fiction+" · information "+r.information}
  },
  s9JourneyPilot:{
    title:"Pilot time bands on twelve journeys",
    fields:[["Draft",1,3,1],["Interval width in minutes",5,20,1],["Show frequencies",0,1,1]],
    guide:["All journey times are in minutes. Count how many tick boxes each journey can use.",
      "Change the boundary rule and interval width. A value with no box or two boxes flags a fault in the form.",
      "Test exact boundaries as well as the twelve readings. Explain why a form that works on one sample might still need improving."],
    result:v=>{const p=journeyTrial9(v);return "No box "+p.missed+" · two boxes "+p.twice+" · ticks "+p.totals.reduce((a,b)=>a+b,0)}
  }
};
export const isDataSampling9Model=(m:string):m is DataSampling9Model=>Object.hasOwn(dataSampling9Labs,m);
