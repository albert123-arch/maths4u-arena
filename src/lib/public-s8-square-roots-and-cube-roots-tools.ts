import type {Activity} from "./public-activities";

export const pairedPowers=([n,p]:number[])=>{
  const value=n**p||0,root=p===2?Math.abs(n):n;
  return {value,root,solutions:p===2&&n?[-root,root]:[root]};
};
export function numberFamily([n,d]:number[]){
  return n%d?"Rational, not an integer":n>0?"Natural, integer, rational":"Integer and rational";
}
export type RootsAndSetsModel="s8UndoPower"|"s8Neighbours"|"s8NumberSets";
export const rootsAndSetsLabs:Record<RootsAndSetsModel,Activity>={
  s8UndoPower:{title:"Return to a signed input",
    fields:[["Input",-25,25,1],["Square or cube",2,3,1],["Show return arrows",0,1,1]],
    guide:["Choose a negative input. Predict its square and the value of the square root of that square.",
      "Reveal every input that makes the same output. Compare the answer to a root calculation with the solutions to an equation.",
      "Change to a cube. Which signs are preserved? Test zero and explain why there is just one solution in that case."],
    result:v=>{const r=pairedPowers(v);return "Power "+r.value+" · root "+r.root+" · solutions "+r.solutions.join(", ");}},
  s8Neighbours:{title:"A square with a corner removed",
    fields:[["Side",2,16,1],["Move strip",0,1,1],["Show counts",0,1,1]],
    guide:["One corner of a square is missing. Predict how many unit tiles remain.",
      "Move the short edge strip into a new row. Compare the new sides with the old side.",
      "Explain how this proves that the product of the neighbours of a whole number above one is one less than its square."],
    result:([n])=>"Square "+n*n+" · rectangle "+(n-1)+" × "+(n+1)+" = "+(n*n-1)},
  s8NumberSets:{title:"Place a rational number",
    fields:[["Numerator",-100,100,1],["Denominator",1,20,1],["Place value in sets",0,1,1]],
    guide:["Use positive counting numbers for the natural numbers in this activity. Start with a fraction and check for exact division.",
      "Place the value in the smallest region that fits. It belongs to every surrounding set too. Try a negative numerator and zero.",
      "Make one example of each kind with the same denominator. Explain why every integer has a rational representation."],
    result:v=>v[0]+"/"+v[1]+" · "+numberFamily(v)}
};
export const isRootsAndSetsModel=(m:string):m is RootsAndSetsModel=>Object.hasOwn(rootsAndSetsLabs,m);
