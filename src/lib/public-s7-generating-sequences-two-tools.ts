import type {Activity} from "./public-activities";
export function panelCount([n,w,h]:number[]){
  const upright=(n+1)*h,rails=2*w*n;
  return {upright,rails,total:upright+rails,step:2*w+h};
}
export function rayCount([n,k,centre]:number[]){
  return {total:n*k+centre,step:k};
}
export function diamondBudget([sticks]:number[]){
  const made=Math.floor((sticks-1)/3),used=3*made+1;
  return {made,used,left:sticks-used,needed:used+3-sticks};
}
export function tileMat([n,h,ends]:number[]){
  return {middle:n*h,total:n*h+2*ends,step:h};
}
export type GeneratingSequencesTwoModel="s7Panels"|"s7Rays"|"s7DiamondBudget"|"s7TileMat";
export const generatingSequencesTwoLabs:Record<GeneratingSequencesTwoModel,Activity>={
  s7Panels:{title:"Build a strip of frames",
    fields:[["Panels",1,8,1],["Sticks across each panel",1,4,1],["Sticks up each side",1,4,1],["Mark the latest panel",0,1,1]],
    guide:["Each straight unit between two dots uses one stick. Two neighbouring frames share a complete upright. Count that upright once.",
      "Mark the newest sticks. Keep both dimensions fixed while increasing the number of panels. Compare counting by groups with counting all the rows.",
      "Why does the first panel use more sticks than each additional panel? What if the upright becomes twice as tall?"],
    result:v=>{const p=panelCount(v);return "Vertical "+p.upright+" · horizontal "+p.rails+" · total "+p.total+" · next adds "+p.step;}},
  s7Rays:{title:"Grow the arms equally",
    fields:[["Stage",1,7,1],["Number of arms",3,8,1],["Centre counter",0,1,1],["Ring the new counters",0,1,1]],
    guide:["Stage one has one counter per arm. A single centre counter, if present, belongs to the whole design.",
      "Increase the stage by one and ring the new outside counters. Keep the arms fixed and remove the centre.",
      "Which action changes every total by one? Which changes the number added each time?"],
    result:v=>{const {total,step}=rayCount(v);return "Total "+total+" · next adds "+step+" · next total "+(total+step);}},
  s7DiamondBudget:{title:"Only complete diamonds",
    fields:[["Sticks available",4,61,1],["Show spare sticks",0,1,1]],
    guide:["Build one row of identical diamonds. The next diamond must share the last sloping edge of the preceding one.",
      "Increase the supply by just one stick at a time. Watch when another full diamond fits. Mark any spares and count the shared edges.",
      "Why must you reserve the first sloping edge before dividing the remaining sticks into equal groups?"],
    result:v=>{const {made,used,left,needed}=diamondBudget(v);return "Diamonds "+made+" · used "+used+" · left "+left+" · need "+needed+" more";}},
  s7TileMat:{title:"Fixed ends, growing middle",
    fields:[["Middle columns",1,10,1],["Tiles in each column",1,6,1],["Extra tiles at each end",0,5,1],["Mark the latest column",0,1,1]],
    guide:["Each end has a fixed number of tiles. Change only the number of complete middle columns when moving between stages.",
      "Predict the next total, mark the newest column and test your prediction. Try more tiles at both ends without changing the middle.",
      "When two designs have the same change each time, must they have the same total at each stage?"],
    result:v=>{const {middle,total,step}=tileMat(v);return "Middle "+middle+" · total "+total+" · next adds "+step;}}
};
export const isGeneratingSequencesTwoModel=(m:string):m is GeneratingSequencesTwoModel=>Object.hasOwn(generatingSequencesTwoLabs,m);
