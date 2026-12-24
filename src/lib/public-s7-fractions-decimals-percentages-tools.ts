import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function sampledCells([first,second,choice]:number[]){
  const counts=[first,second,100-first-second];
  return {counts,valid:counts[2]>=0,total:choice===4?first+second:counts[choice-1]};
}
export function percentSummary(n:number,d:number){
  return value(n,d)+" · "+n/d+" · "+100*n/d+"%";
}
export const bands=[2,4,5,10,20,25,50,100];
export function barCells([kind,n]:number[]){
  const groups=bands[kind-1],each=100/groups;
  return {groups,each,marked:each*n,valid:n<=groups};
}
export type FractionPercentsModel="s7WheelTen"|"s7ColourHundred"|"s7BarParts"|"s7EightShares";
export const fractionPercentsLabs:Record<FractionPercentsModel,Activity>={
  s7WheelTen:{title:"Ten equal sectors",
    fields:[["Coloured sectors",0,10,1],["Show the uncoloured share",0,1,1]],
    guide:["Each sector has the same area. Predict the value of one sector in hundredths.",
      "Set the coloured count and write the share as a fraction, decimal and percentage. Switch to the uncoloured part.",
      "What must the two percentages add to? Would counting sectors work if their angles were different?"],
    result:([n,other])=>percentSummary(other?10-n:n,10)},
  s7ColourHundred:{title:"A hundred squares in three groups",
    fields:[["Solid tiles",0,100,1],["Striped tiles",0,100,1],["Solid, striped, empty or both markings",1,4,1],["Outline the chosen group",0,1,1]],
    guide:["Begin with fewer than 50 solid tiles. Keep the two marked groups within 100. Each cell belongs to just one group.",
      "Write the chosen group in hundredths and reduce it. Compare the corresponding decimal and percentage. Now include both markings or just the empty cells.",
      "How can two pictures with the same number of empty cells have different numbers of solid cells?"],
    result:v=>{const {valid,total}=sampledCells(v);return valid?percentSummary(total,100):"Choose at most 100 marked tiles";}},
  s7BarParts:{title:"Group one hundred parts",
    fields:[["Group setting",1,8,1],["Groups shaded",0,100,1],["Show hundredths",0,1,1]],
    guide:["Choose a grouping from halves to hundredths. Keep the shaded group count within the total shown.",
      "Count the small units inside a single group. Increase the shaded count by one and compare the percentage.",
      "Why can you split a hundred whole cells into equal fifths but not into equal eighths without cutting cells?"],
    result:v=>{const {valid,marked,each}=barCells(v);return valid?"Each "+each+"% · "+percentSummary(marked,100):"Reduce the number of shaded groups";}},
  s7EightShares:{title:"Eight equal shares",
    fields:[["Eighths selected",0,8,1],["Reference whole",8,800,8],["Split every quarter",0,1,1]],
    guide:["Compare the marked length with a whole strip. Each quarter contains two eighths.",
      "Split every quarter into two pieces. Select an odd number of eighths. Write the amount and its percentage of the whole.",
      "Why does each odd number of eighths give a percentage ending in .5? What changes when the whole doubles?"],
    result:([n,x])=>percentSummary(n,8)+" · amount "+n*x/8}
};
export const isFractionPercentsModel=(m:string):m is FractionPercentsModel=>Object.hasOwn(fractionPercentsLabs,m);
