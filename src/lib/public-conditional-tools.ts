import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import type {Limit} from "./public-number-tools";

export type ConditionalModel="givenGroup";
export const groups=["Everyone","Art","No art","Sport","No sport"];
export const events=["Art","Sport","Both","Just one","Neither"];
const cells=[[0,1,2,3],[0,1],[2,3],[0,2],[1,3]];
const selected=[[0,1],[0,2],[0],[1,2],[3]];
export function filterSurvey(v:number[]){
  const allowed=cells[v[4]-1],target=selected[v[5]-1];
  const boxes=v.slice(0,4).map((size,i)=>({size,inside:allowed.includes(i),match:allowed.includes(i)&&target.includes(i)}));
  const count=(key:"match"|"inside")=>boxes.reduce((s,r)=>s+(r[key]?r.size:0),0);
  return {boxes,n:count("inside"),hits:count("match")};
}
const fields=["Both","Art only","Sport only","Neither"].map((k):Limit=>[k,0,12,1]);
export const conditionalLabs:Record<ConditionalModel,Activity>={
  givenGroup:{
    title:"Who can be chosen?",fields:[...fields,["Group",1,5,1],["Event",1,5,1]],
    guide:["One mark represents one pupil. Choose a group first. Crosses exclude pupils outside that group.","Choose an event. Count the filled dots among the eligible circles. Reverse the roles of art and sport.","Why can two questions about the same overlap have different probabilities?"],
    result:v=>{const {n,hits}=filterSurvey(v);return n?hits+" of "+n+" · probability "+value(hits,n):"Empty group · no random choice is possible";}
  }
};
export const isConditionalModel=(m:string):m is ConditionalModel=>m==="givenGroup";
