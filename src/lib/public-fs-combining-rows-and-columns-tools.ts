import type {Activity} from "./public-activities";
import type {GraphTrial} from "./public-fs-graph";
import {cellGuide,independence,transpose} from "./public-fs-contingency";
export type FSChiMergingModel="fsJoinScores"|"fsJoinAges"|"fsTwoMerges"|"fsMeaningfulMerge"|"fsNewRows";
function join(o:number[][],k:number){
  return o.map(row=>[...row.slice(0,k),row[k]+row[k+1],...row.slice(k+2)]);
}
const joinFirstRows=(o:number[][])=>transpose(join(transpose(o),0));

export function mergingTrial(model:FSChiMergingModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsJoinScores"){
    const o=[[34,16-i,i],[26,16+i,8-i]];
    const a=independence(j?join(o,1):o,["A","B"],j?["Low","M+H"]:["Low","Mid","High"]);
    return {title:"Group whole columns",formula:"E_{ij}=R_iC_j/N",
      caption:"High counts · A = "+i+" · B = "+(8-i),
      guide:"Each of 100 independent visitors rates one branch. Change the split of middle and high ratings within each branch. The planned comparison is low against middle or high. "+cellGuide,
      hint:"The high column total stays eight. Each branch expects four high ratings, even when its observed count is larger. Join the final two columns across both branches.",
      report:"Columns = "+a.columns.length+". "+a.result,...a.plot};
  }
  if(model==="fsJoinAges"){
    const o=[[6,2],[18+i,14-i],[48-i,32+i]];
    const a=independence(j?joinFirstRows(o):o,j?["10–19","20+"]:["10–14","15–19","20+"],["Day","Eve"]);
    return {title:"Age band and visit time",formula:"R_{10\\text{–}19}=8+32",
      caption:"Day visits at ages 15 to 19 · "+(18+i),
      guide:"Each of 120 visitors reports one age and a day or evening visit. Join the youngest two age bands across both time columns. Test the revised association at 5%. "+cellGuide,
      hint:"The original expected counts for the youngest group are 4.8 and 3.2. The combined row has total 40, so its new expectations are 24 and 16.",
      report:"Rows = "+a.rows.length+". "+a.result,...a.plot};
  }
  if(model==="fsTwoMerges"){
    const o=[[1,3,4],[3,23+i,26-i],[4,26-i,30+i]];
    const first=joinFirstRows(o);
    const a=independence(j===0?o:j===1?first:join(first,0),j?["0–1","2+"]:["0","1","2+"],j===2?["0–1","2+"]:["0","1","2+"]);
    return {title:"Two separate repairs",formula:"\\nu=(r-1)(c-1)",
      caption:"Stage "+j+" · "+a.rows.length+" by "+a.columns.length,
      guide:"For 120 households count bikes in rows and scooters in columns. Stage 1 joins the first two rows. Stage 2 also joins the first two columns. Each final group means fewer than two or at least two. "+cellGuide,
      hint:"After the first merge each row totals 60. The first column still totals eight, leaving two expectations of four. The second merge gives four expectations of 30.",
      report:"Minimum expected = "+Number(Math.min(...a.e.flat()).toFixed(3))+". "+a.result,...a.plot};
  }
  if(model==="fsMeaningfulMerge"){
    const o=[[20+i,18-i,2],[30-i,22+i,8]];
    const a=independence(j?join(o,1):o,["New","Past"],j?["Web","Staff"]:["Web","Desk","Call"]);
    return {title:"A meaningful comparison",formula:"C_{\\text{staff}}=40+10",
      caption:"Web bookings by new clients · "+(20+i),
      guide:"New or returning clients book independently using the website, the desk or a phone call. Desk and call bookings require staff. Compare self-service with staff assistance at 5%. "+cellGuide,
      hint:"One phone expectation is four. A staff category is meaningful for both client groups. The new test cannot distinguish phone from desk preferences.",
      report:"Last column total = "+a.columns.at(-1)+". "+a.result,...a.plot};
  }
  const o=[[20+i,28-i,2],[20-i,24+i,6],[20,26,4]];
  const a=independence(j?join(o,1):o,["A","B","C"],j?["First","Repeat"]:["First","2nd","3+"]);
  return {title:"First visit or a return?",formula:"\\nu=(3-1)(2-1)",
    caption:"First visit · A = "+(20+i)+" · B = "+(20-i),
    guide:"Survey 50 different visitors at each branch. The columns record first, second, or third and later visits. Reclassify as first or repeat and test for association at 5%. "+cellGuide,
    hint:"The final original column gives three expectations of four. After joining the two return categories, expected counts at each branch are 20 and 30.",
    report:"Final shape = "+a.rows.length+" by "+a.columns.length+". "+a.result,...a.plot};
}
function lab(key:FSChiMergingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mergingTrial(key,v).report};
}
export const fsChiMergingLabs:Record<FSChiMergingModel,Activity>={
  fsJoinScores:lab("fsJoinScores","Combine ratings across both branches",[["high count",0,8,1],["Join middle and high",0,1,1],["View",0,2,1]],[
    "Check both high expectations.","Adjust how many high ratings appear at A.","Compare the grouped result."
  ]),
  fsJoinAges:lab("fsJoinAges","Join two age bands",[["visit shift",0,8,1],["Group ages 10 to 19",0,1,1],["View",0,2,1]],[
    "Inspect every cell in the youngest band.","Merge two complete age rows.","Check both column totals."
  ]),
  fsTwoMerges:lab("fsTwoMerges","Combine in both directions",[["corner shift",0,8,1],["merge stage",0,2,1],["View",0,2,1]],[
    "Locate all small expectations.","Merge the first two rows.","Recheck before joining the first two columns."
  ]),
  fsMeaningfulMerge:lab("fsMeaningfulMerge","Combine related services",[["booking transfer",0,8,1],["Combine staff bookings",0,1,1],["View",0,2,1]],[
    "Identify the shared feature of desk and phone.","Combine the full columns.","Report the association for the new classification."
  ]),
  fsNewRows:lab("fsNewRows","Test after grouping three branches",[["imbalance",0,8,1],["Combine all repeat visits",0,1,1],["View",0,2,1]],[
    "Recheck the final column.","Join the repeat visit counts.","Use the new reference row."
  ])
};
export const isFSChiMergingModel=(key:string):key is FSChiMergingModel=>Object.hasOwn(fsChiMergingLabs,key);
