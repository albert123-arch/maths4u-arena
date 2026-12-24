import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";

export function packs([a,b,n]:number[]){
  const each=highestFactor(a,b);
  return {each,valid:a%n===0&&b%n===0,first:a/each,second:b/each};
}
export function matched([a,b,c,d,mode]:number[]){
  const x=[a,b,a+b][mode-1],y=[c,d,c+d][mode-1],h=highestFactor(x,y);
  const p=y/h,q=x/h;
  return {p,q,A:[p*a,p*b],B:[q*c,q*d],lead:a*d===c*b?"Equal shares":a*d>c*b?"A has more of the first ingredient per unit of mixture":"B has more of the first ingredient per unit of mixture"};
}
export type SimplifyRatiosModel="s7MakePacks"|"s7FairMix"|"s7PlanScale";
export const simplifyRatiosLabs:Record<SimplifyRatiosModel,Activity>={
  s7MakePacks:{title:"Equal packs with nothing left",
    fields:[["Circles",1,36,1],["Squares",1,36,1],["Number of packs",1,36,1]],
    guide:["Share both shapes equally among the packs. Read each set across in rounds of one shape per pack. Underlining shows the remainder.",
      "Try a larger number of packs. Keep both counts fixed and find the largest number that works. What will one pack contain?",
      "How do the original ratio and the ratio in one pack compare? Would subtracting the same number from both counts have the same effect?"],
    result:v=>{const r=packs(v);return r.valid?"One pack "+v[0]/v[2]+":"+v[1]/v[2]+" · simplest "+r.first+":"+r.second:"Left over · circles "+v[0]%v[2]+" · squares "+v[1]%v[2];}},
  s7FairMix:{title:"Compare on an equal basis",
    fields:[["A first",1,60,1],["A second",1,60,1],["B first",1,60,1],["B second",1,60,1],["Match first, second or total",1,3,1],["Show matched batches",0,1,1]],
    guide:["Read the first ingredient as the solid part and the second as the striped part. The bars show proportions of a whole batch.",
      "Choose to match one ingredient or the total. Predict the smallest number of complete batches needed. Reveal the matched counts and compare.",
      "Try all three bases. Which gives the smallest numbers here? Can a larger amount of the first ingredient still give a smaller share?"],
    result:v=>{const r=matched(v);return "A × "+r.p+" · B × "+r.q+" · "+r.lead;}},
  s7PlanScale:{title:"Calibrate a floor plan",
    fields:[["Known plan length (cm)",1,20,1],["Real length (m)",1,200,1],["Second plan length (cm)",1,20,1],["Reveal metre lengths",0,1,1]],
    guide:["The solid line is a known wall and the dashed line is another wall on the same plan. The sketch compares their lengths.",
      "Find how many real metres each centimetre represents. Convert this to centimetres to write a scale. Now predict the second wall length.",
      "Can a longer drawing use a smaller scale denominator? Change only the known drawing length and explain what happens."],
    result:([a,b,c])=>"Plan to real "+value(a,100*b).replace("/",":")+" · second wall "+value(b*c,a)+" m"}
};
export const isSimplifyRatiosModel=(m:string):m is SimplifyRatiosModel=>Object.hasOwn(simplifyRatiosLabs,m);
