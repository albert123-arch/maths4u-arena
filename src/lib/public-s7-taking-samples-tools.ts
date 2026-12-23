import type {Activity} from "./public-activities";

// Four equal classes. A repeated selection uses the same draw so it can be discussed again.
const support=[10,8,4,2];
const agrees=(i:number)=>i%12<support[Math.floor(i/12)];
export function drawSample([n,method,trial]:number[]){
  const ids=Array.from({length:48},(_,i)=>i);
  if(method===1){
    let state=trial*71+147;
    for(let i=47;i>0;i--){
      state=(state*16807)%2147483647;
      const j=Math.floor((i+1)*state/2147483647);
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
  }
  const chosen=ids.slice(0,n);
  return {chosen,yes:chosen.filter(agrees).length,classes:new Set(chosen.map(i=>Math.floor(i/12))).size};
}
export const sampledYes=Array.from({length:48},(_,i)=>agrees(i));
export const monthNames=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const months=[4,9,2,10,4,2,8,4,11,1,9,6,5,1,9,10,12,2,9,7,6,3,4,9];
export function monthCounts(n:number){
  return monthNames.map((_,i)=>months.slice(0,n).filter(m=>m===i+1).length);
}
export const pageWords=[
  [5,8,7,6,4],[10,12,11,15,12],[8,7,11,9,10],[6,5,5,9,10]
];
export function pages([start,n]:number[]){
  const rows=Array.from({length:n},(_,i)=>(start+i-1)%4);
  const data=rows.flatMap(i=>pageWords[i]),total=data.reduce((s,x)=>s+x,0);
  const sorted=[...data].sort((x,y)=>x-y);
  return {rows,data,total,mean:total/data.length,median:(sorted[Math.floor((data.length-1)/2)]+sorted[Math.floor(data.length/2)])/2};
}
// Four separate trial logs, not a single cumulative run.
export const dieCounts=[
  [1,2,0,3,1,5],[9,8,13,11,9,10],[18,24,19,21,16,22],[103,96,101,98,97,105]
];
export function sampleTime([minutes,setup,seconds]:number[]){
  const usable=Math.max(0,60*(minutes-setup));
  return {usable,count:Math.floor(usable/seconds),spare:usable%seconds};
}
export type TakingSamplesModel="s7Poll"|"s7Month"|"s7Pages"|"s7Face"|"s7SampleTime";
export const takingSamplesLabs:Record<TakingSamplesModel,Activity>={
  s7Poll:{title:"Sample four classes",
    fields:[["Sample size",1,48,1],["First names (0) or shuffled (1)",0,1,1],["Draw",1,30,1],["Reveal all",0,1,1]],
    guide:["Each row represents one class of twelve. A marked dot is a yes vote. Take the first few names from a list ordered by class and response.","Shuffle the list and repeat. Increase the sample size, then reveal all votes and compare your results with the population.","How does a larger random sample differ from simply asking more people at the top of the same list?"],
    result:v=>{const {yes,classes}=drawSample(v);return yes+" yes out of "+v[0]+" · classes reached "+classes;}},
  s7Month:{title:"Build a month tally",
    fields:[["Records read",1,months.length,1],["Show bars",0,1,1]],
    guide:["Each record gives the month of a school event. Start a tally with twelve named categories.","Reveal one record at a time and compare the leading categories. Continue to the end of the file.","Which month leads in each sample? Can a small lead survive one more response?"],
    result:([n])=>{
      const f=monthCounts(n),top=Math.max(...f);
      return "Highest frequency "+top+" · "+monthNames.filter((_,i)=>f[i]===top).join(", ");
    }},
  s7Pages:{title:"Sample lines of print",
    fields:[["First page",1,4,1],["Pages included",1,4,1],["Mark mean",0,1,1]],
    guide:["Each page contributes five counts of words per line. Compare a dialogue page with a page of description.","Change the starting page. Include more pages, returning to page 1 after page 4. Use the dashed line to check the mean.","How might the choice of page affect an estimate for a whole book?"],
    result:v=>{const {total,mean,median}=pages(v);return total+" words · mean "+mean+" · median "+median;}},
  s7Face:{title:"Compare four die experiments",
    fields:[["Experiment",1,dieCounts.length,1],["Show equal share",0,1,1]],
    guide:["Each experiment records a separate batch of throws. Predict an equal share for each face before comparing the bars.","Switch between 12, 60, 120 and 600 throws. Compare differences as fractions of each sample.","Why can a larger sample have a larger difference in counts but a smaller difference in proportions?"],
    result:([i])=>{const f=dieCounts[i-1],total=f.reduce((s,x)=>s+x);return total+" throws · equal share "+total/6+" · range of counts "+(Math.max(...f)-Math.min(...f));}},
  s7SampleTime:{title:"Plan the interviews",
    fields:[["Total minutes",10,60,1],["Setup minutes",0,10,1],["Seconds per reply",20,180,5]],
    guide:["Deduct the time needed to set up. Convert the available time into seconds.","Change the interview length and check how many complete replies fit. Try a plan with a few seconds left.","Would shortening an interview always improve a survey? Think about the quality of the responses too."],
    result:v=>{const {count,spare}=sampleTime(v);return count+" complete replies · "+spare+" s spare";}}
};
export const isTakingSamplesModel=(m:string):m is TakingSamplesModel=>Object.hasOwn(takingSamplesLabs,m);
