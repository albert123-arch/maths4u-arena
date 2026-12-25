import type {Activity} from "./public-activities";

export type ChooseDisplay9Model="s9ClubSets"|"s9PollCompare"|"s9DailyRecords";
export const clubData9=[[12,6,4,8],[10,10,4,16]];
export function club9(index:number,move:number){
  const [art,both,science,none]=clubData9[index-1];
  const total=art+both+science+none;
  return {cells:[art,both+move,science,none-move],total,art:art+both+move,science:science+both+move};
}
export function pollCompare9([move,mode]:number[]){
  return [1,2].map(i=>{
    const r=club9(i,i===1?0:move),fraction=r.art/r.total;
    return {...r,value:mode===0?r.art:fraction*100,angle:360*fraction};
  });
}
export const attendance9=[8,11,9,14,13];
export const chooseDisplay9Labs:Record<ChooseDisplay9Model,Activity>={
  s9ClubSets:{
    title:"Move between overlapping sets",
    fields:[["Class",1,2,1],["Move from neither to both",0,8,1],["Show two-way table",0,1,1]],
    guide:["A class survey asks about art and science clubs. Each pupil appears in one region. Predict the table entries from the Venn diagram.",
      "Move pupils from neither to both. Does the total class size change? Which two totals increase?",
      "Explain how two club totals can add to more than the class size."],
    result:([i,n])=>{const r=club9(i,n);return r.art+" art · "+r.science+" science · "+r.total+" pupils"}
  },
  s9PollCompare:{
    title:"Counts, percentages and sectors",
    fields:[["Class B moves from neither to both",0,8,1],["Display",0,2,1],["Show angles",0,1,1]],
    guide:["Compare the number choosing art in two classes of different sizes. Switch to percentages and check the ordering.",
      "Show a pie for each class. These slices represent art and everyone else. Which sector would be impossible to draw if the categories overlapped?",
      "Move one respondent at a time. Find where the percentages agree. Does the number choosing art agree too?"],
    result:v=>pollCompare9(v).map(r=>r.art+" of "+r.total+" · "+Number((r.art*100/r.total).toFixed(1))+"%").join(" / ")
  },
  s9DailyRecords:{
    title:"Build a week of observations",
    fields:[["Day",1,5,1],["Display",0,1,1],["Friday attendance",1,19,1]],
    guide:["Record the daily science club visits. A diagonal stroke closes a group of five. Check each count in the table.",
      "Switch from tallies to a time graph. Which display helps during collection? Which shows changes most clearly?",
      "Change Friday alone. How does this affect the greatest day-to-day rise and the total visits?"],
    result:([i,,last])=>{const row=[...attendance9.slice(0,4),last];return row[i-1]+" visits · "+row.reduce((x,y)=>x+y,0)+" in the week"}
  }
};
export const isChooseDisplay9Model=(m:string):m is ChooseDisplay9Model=>Object.hasOwn(chooseDisplay9Labs,m);
