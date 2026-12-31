import type {Activity} from "./public-activities";

export type TrialNotes={
  guide:string;tip:string;formula:string;report:string;rows:string[][];
  columns:string[];caption:string;
};

export function storyLabs<T extends string>(get:(key:T,values:number[])=>TrialNotes,control:string){
  return (key:T,title:string,first:string,second:string):Activity=>({
    title,fields:[[control,0,16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide:["Read the setup and predict the outcome.","Use the diagram or slider to test a prediction.","Change one condition and compare the table."],
    result:values=>get(key,values).report
  });
}
