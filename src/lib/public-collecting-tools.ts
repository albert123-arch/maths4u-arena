import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
export type CollectingModel="dataField"|"dataScale"|"surveyEdit"|"dataSample"|"collectExperiment"|"dataOrigin"|"dataMethod"|"dataTwoWay"|"dataCompare"|"dataReplies"|"dataSteps";

export const records=[
  ["Travel mode","Bus","Walk","Cycle","Walk","Bus","Categorical · names a group"],
  ["Route code","07","19","42","19","07","Categorical · a number used as a label"],
  ["Bags carried","1","0","2","1","2","Discrete · a whole-number count"],
  ["Duration in min","18.2","9.1","14.6","12.3","16.5","Continuous · a measured time"],
  ["Distance in km","6.1","0.7","3.2","1.1","4.8","Continuous · a measured distance"]
];
export const questions=[
  ["How often do you use the library?","A lot / sometimes / rarely","Vague categories and no time period"],
  ["How many days did you visit the library last week?","0–2 / 2–4 / 4–7","Overlapping groups at 2 and 4"],
  ["How many days did you visit the library last week?","1–2 / 3–4 / 5–7","Zero visits are missing"],
  ["How many days did you visit the library last week?","0–2 / 3–4 / 5–7","One group for each possible count"],
  ["Would you agree that our wonderful library needs longer hours?","Yes / no","Leading wording"],
  ["Should the library open earlier and close later?","Yes / no","Two proposals in one question"]
];
export function groupsFor(q:number,count:number){
  const bins=q===2?[[0,2],[2,4],[4,7]]:[[q===3?1:0,2],[3,4],[5,7]];
  return bins.map(([lo,hi])=>({lo,hi,hit:lo<=count&&count<=hi}));
}
export function surveyResult([q,count]:number[]){
  if(q<2||q>4)return questions[q-1][2];
  const n=groupsFor(q,count).filter(b=>b.hit).length;
  return count+" days · "+n+" matching "+(n===1?"group":"groups")+" · "+questions[q-1][2];
}
export const plans=["Near homes","Far homes","Both areas","All homes"];
// Two equal groups of twelve, with nine walkers in the first group and three in the second.
export function sample(mode:number,offset:number){
  const entries=Array.from({length:24},(_,i)=>{
    const near=i<12,index=i%12,walk=near?index%4!==3:index%4===0;
    const inFrame=mode===3||mode===1&&near||mode===2&&!near;
    const chosen=mode===4||inFrame&&(index-offset+12)%12<(mode===3?4:8);
    return {near,walk,chosen};
  });
  const picked=entries.filter(x=>x.chosen);
  return {entries,n:picked.length,walk:picked.filter(x=>x.walk).length};
}
export const originCases=[
  ["You counted cyclists at the gate.","You","You","Primary"],
  ["You used the transport office’s published cycle counts.","Transport office","You","Secondary"],
  ["A class measured its own seedlings.","Class","Class","Primary"],
  ["You analysed the class’s saved results.","Class","You","Secondary"],
  ["The museum timed its visitors, then analysed those timings.","Museum","Museum","Primary"],
  ["A reporter reused the published museum timings.","Museum","Reporter","Secondary"]
];
export const methods=[
  ["What music do pupils prefer?","Ask pupils privately","Survey"],
  ["How many bikes pass in ten minutes?","Count without intervening","Observation"],
  ["How wide is each panel?","Use a calibrated ruler","Measurement"],
  ["Does changing the slope affect a ball’s travel time?","Vary only the slope and repeat","Experiment"],
  ["How many books were borrowed last year?","Use existing loan logs","Records"]
];
export const tallyNames=["Circle","Square","Triangle"];
export function tallyResult(v:number[]){
  const max=Math.max(...v),total=v.reduce((a,b)=>a+b,0);
  if(!total)return "No observations yet";
  const modes=tallyNames.filter((_,i)=>v[i]===max);
  return total+" observations · highest frequency "+max+" · "+modes.join(" and ");
}
export function twoWay([a,b,c,d]:number[]){
  return [[a,b,a+b],[c,d,c+d],[a+c,b+d,a+b+c+d]];
}
export function rates([a,b,c,d]:number[]){
  const first=a+b,second=c+d,difference=a*second-c*first;
  return {first,second,percent:[100*a/first,100*c/second],
    result:difference===0?"Same proportion":difference>0?"Higher in A":"Higher in B"};
}
export function support([yes,no,unknown]:number[]){
  return {least:yes,most:yes+unknown,replies:yes+no,total:yes+no+unknown};
}
export function scores([items,parts]:number[]){
  return Array.from({length:items*parts+1},(_,i)=>i/parts);
}
function result(model:CollectingModel,v:number[]){
  const [k,x]=v;
  switch(model){
    case "dataReplies":{
      const {least,most,replies,total}=support(v);
      return replies+" replies out of "+total+" · supporters from "+least+" to "+most;
    }
    case "dataSteps":return scores(v).length+" possible totals including zero · discrete";
    case "dataField":return records[k-1][6];
    case "dataScale":return k===1?"Count "+Math.round(x/10)+" · discrete":
      "Length "+(x/10).toFixed(1)+" cm · to the nearest cm "+Math.round(x/10)+" cm · continuous";
    case "surveyEdit":return surveyResult(v);
    case "dataSample":{
      const s=sample(k,x);
      return s.walk+" of "+s.n+" walk · "+100*s.walk/s.n+"% · whole group 50%";
    }
    case "collectExperiment":return tallyResult(v);
    case "dataOrigin":return originCases[k-1][3]+" data · user "+originCases[k-1][2];
    case "dataMethod":return (k===x?"Suitable match":"Try a closer match")+" · "+methods[k-1][2]+" · "+methods[k-1][1];
    case "dataTwoWay":{
      const [a,b,t]=twoWay(v);
      return "Morning "+a[2]+" · afternoon "+b[2]+" · indoor "+t[0]+" · outdoor "+t[1]+" · total "+t[2];
    }
    case "dataCompare":{
      const {first,second,result}=rates(v);
      return "A "+k+"/"+first+" · B "+v[2]+"/"+second+" · "+result;
    }
  }
}
const frequency=(text:string,lo=0):Limit=>[text,lo,30,1];
function lab(model:CollectingModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const collectingLabs:Record<CollectingModel,Activity>={
  dataReplies:lab("dataReplies","What about missing replies?",[frequency("Yes"),frequency("No"),["No reply",0,80,1],["Assumption",0,2,1]],
    ["Whose opinion is still unknown?","Try both extremes. Assume none of the non-respondents support the proposal, then assume they all do.","Which percentage describes the people who replied? What is still uncertain for the full group?"]),
  dataSteps:lab("dataSteps","Scores in steps",[["Items",1,6,1],["Parts per point",1,4,1]],
    ["How many different scores can there be?","Each item earns up to one point. Change the number of equal steps from zero to one, then compare possible totals.","Why is the number of possible scores one more than the number of intervals?"]),
  dataField:lab("dataField","A travel survey",[["Field",1,5,1]],
    ["What does a single response describe?","Switch the field above the five records. Try a code, a count and a measured quantity.","Which numbers are labels? When would adding or averaging them make sense?"]),
  dataScale:lab("dataScale","Between the marks",[["Variable",1,2,1],["Position in tenths",0,100,1]],
    ["Can the quantity take values between whole numbers?","Move the marker slowly between 4 and 5. Switch from the number of rods to the length of a rod.","Does recording a length to the nearest centimetre change the kind of quantity?"]),
  surveyEdit:lab("surveyEdit","Test a questionnaire",[["Question",1,6,1],["Visits in days",0,7,1]],
    ["Can every respondent give exactly one answer?","Try 0, 2 and 4 days on questions 2, 3 and 4. Check the wording on questions 5 and 6.","Which question would you use to count days, and why?"]),
  dataSample:lab("dataSample","Who was included?",[["Selection",1,4,1],["Starting position",0,11,1]],
    ["Could the area you select change the answer?","Compare samples of eight from near homes, far homes and both. Then include everyone.","What would go wrong if a result for just one area were used for everyone?"]),
  collectExperiment:lab("collectExperiment","Collect a tally",tallyNames.map(n=>frequency(n)),
    ["Which item will you count as one observation?","Record a symbol with each tap or draw one at random. Compare the tally, frequency and bar length. Reset to try again.","Is the symbol a count? What does the length of a frequency bar measure?"]),
  dataOrigin:lab("dataOrigin","Follow a result",[["Case",1,6,1]],
    ["Who collected the original observations?","Compare the collector and the user. Follow the same observations between cases 3 and 4.","Can the same results be primary for one user and secondary for another?"]),
  dataMethod:lab("dataMethod","Design a study",[["Aim",1,5,1],["Method",1,5,1]],
    ["What observation would answer this question?","Choose an aim and a method. Check whether the method gives the information you need.","What could you keep the same if you repeated this study?"]),
  dataTwoWay:lab("dataTwoWay","Two choices, two sessions",[frequency("Morning indoors"),frequency("Morning outdoors"),frequency("Afternoon indoors"),frequency("Afternoon outdoors")],
    ["Each visitor chooses one session and one venue. Which two categories define a cell?","Change one cell. Watch which row total and column total change, then check the grand total both ways.","Which values describe combined groups?"]),
  dataCompare:lab("dataCompare","Compare two survey groups",[frequency("Yes in A"),frequency("No in A",1),frequency("Yes in B"),frequency("No in B",1)],
    ["Does the larger yes count always mean a larger proportion?","Change only the no count in one group. The upper bars count yes responses. The lower bars show the fraction saying yes.","Why is it important to know how many replied to each survey?"])
};
export const isCollectingModel=(m:string):m is CollectingModel=>Object.hasOwn(collectingLabs,m);
