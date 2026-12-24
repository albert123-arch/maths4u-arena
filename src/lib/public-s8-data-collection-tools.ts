import type {Activity} from "./public-activities";

export type PlanCollectionModel="s8Fields"|"s8PilotForm"|"s8SamplePlan"|"s8PilotClock"|"s8Observation";
export const kinds=["Categorical","Discrete","Continuous"];
export const fieldList:[string,string,number,string][]=[
  ["Bus route","17",1,"The numeral identifies a route."],
  ["Passengers boarding","17",2,"Passengers are counted."],
  ["Time waiting","17 min",3,"A duration can be measured more precisely."],
  ["Locker code","305",1,"The code names a locker."],
  ["Lessons attended","5",2,"The value counts whole lessons."],
  ["Length of a jump","3.05 m",3,"Length is measured on a scale."],
  ["Preferred activity","Climbing",1,"This names a group."],
  ["Visits last week","4",2,"The count increases by whole visits."],
  ["Session duration","48 min",3,"The reading is rounded but time varies continuously."],
  ["Visitor rating","Good",1,"The categories have an order."],
  ["Books borrowed","0",2,"Zero is a possible count."],
  ["Temperature","17 °C",3,"Temperature can lie between scale marks."]
];
export const pilotForms=[
  ["Do you enjoy our excellent gym?", "Yes · No","Leading language"],
  ["Do you like the pool and the gym?", "Yes · No","Two opinions in one question"],
  ["How often do you visit?", "Rarely · Sometimes · Often","No clear period or boundaries"],
  ["On how many days last week did you visit the gym?","0–3 · 3–5 · 6–7","Overlaps at 3"],
  ["On how many days last week did you visit the gym?","1–2 · 3–5 · 6–7","No option for zero"],
  ["On how many days last week did you visit the gym?","0–2 · 3–5 · 6–7","One option per count"]
];
export function pilotGroups([q,n]:number[]){
  const limits=[[q===5?1:0,q===4?3:2],[3,5],[6,7]];
  return limits.map(([lo,hi])=>n>=lo&&n<=hi);
}
export const pilotTimes=[36,42,45,49,53,60,63,72];
export function timingTrial([limit,saved]:number[]){
  const times=pilotTimes.map(n=>n-saved),done=times.filter(n=>n<=limit).length;
  return {times,done,late:times.length-done};
}
export const traffic=["Car","Van","Car","Bus","Car","Van","Cycle","Car","Bus","Car","Van","Cycle"];
export const wordCounts=[6,13,8,15,7,12,9,16,5,11,8,10];
export function observed([reading,start,step,count]:number[]){
  const ids=traffic.map((_,i)=>i+1).filter(n=>n>=start&&(n-start)%step===0).slice(0,count);
  const marked=ids.filter(id=>reading?wordCounts[id-1]>=10:traffic[id-1]==="Car");
  return {ids,marked};
}
export const planCollectionLabs:Record<PlanCollectionModel,Activity>={
  s8Fields:{
    title:"What does a value describe?",fields:[["Field",1,fieldList.length,1],["Your group · 1 to 3",1,3,1]],
    guide:["Can the same numeral stand for a label, a count and a measurement?","Choose a field and make a prediction. Compare the first three records and explain the difference.","Does rounding a measurement change the underlying variable?"],
    result:([n,k])=>{
      const [,,answer,why]=fieldList[n-1];
      return (answer===k?"Match":"Reconsider")+" · "+kinds[answer-1]+" · "+why;
    }
  },
  s8PilotForm:{
    title:"Test the form on a visitor",fields:[["Draft form",1,6,1],["Days visited",0,7,1]],
    guide:["What could make two people with the same experience tick different options?","Compare the first three drafts. For drafts 4 to 6, try zero days and each boundary value.","Can you defend a draft that gives one answer for every possible number of days?"],
    result:v=>(v[0]<4?"":pilotGroups(v).filter(Boolean).length+" matching boxes · ")+pilotForms[v[0]-1][2]
  },
  s8SamplePlan:{
    title:"Who has a place in the survey?",
    fields:[["People in A",10,150,5],["People in B",10,150,5],["Selected from A",0,60,1],["Selected from B",0,60,1]],
    guide:["Are equal sample sizes always equal fractions?","Set the two population sizes. Vary the selected counts to give equal fractions. Select distinct people within each group.","Explain why matching proportions alone cannot fix a biased selection within a group."],
    result:([a,b,u,w])=>u>a||w>b?"Too many for distinct people":u+w===0?"Empty sample":
      (u+w)+" selected from "+(a+b)+" · "+(u*b===w*a?"equal sampling fractions":u*b>w*a?"A over-represented":"B over-represented")
  },
  s8PilotClock:{
    title:"Try a survey time limit",fields:[["Limit in seconds",20,80,1],["Seconds saved per form",0,15,1]],
    guide:["Does a reply at exactly the limit count? Here it does.","Try eight pilot times. Shorten each form by the same number of seconds and compare the number completing it.","What would be lost if only fast respondents finished?"],
    result:v=>{
      const {done,late}=timingTrial(v);
      return done+" completed · "+late+" timed out · "+done*12.5+"% completed";
    }
  },
  s8Observation:{
    title:"Test a recording rule",
    fields:[["Stream · 0 traffic, 1 sentences",0,1,1],["First record",1,12,1],["Step",1,6,1],["Maximum records",1,12,1]],
    guide:["A record represents one vehicle or the number of words in one sentence. Which records will your rule include?",
      "Step through the traffic or reading list. The sample stops at the end. A long sentence has at least ten words.",
      "Keep the same step and shift the start by one. Why could a repeating pattern distort your result?"],
    result:v=>{
      const {ids,marked}=observed(v);
      return ids.length+" observed · "+marked.length+(v[0]?" long sentences · "+ids.reduce((s,i)=>s+wordCounts[i-1],0)+" words":" cars");
    }
  }
};
export const isPlanCollectionModel=(m:string):m is PlanCollectionModel=>Object.hasOwn(planCollectionLabs,m);
