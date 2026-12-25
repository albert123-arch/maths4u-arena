import type {Activity} from "./public-activities";
import {exactLength} from "./public-pythagoras-tools";

export type Hypotenuse9Model="s9TripleSearch"|"s9ArcSpan"|"s9FieldFence";
export function arcPosition9([a,b]:number[]){
  const diameter=Math.hypot(a,b);
  return {x:a*a/diameter,y:a*b/diameter,diameter};
}
export function triples9([limit,rule]:number[]){
  const triples:number[][]=[];
  for(let a=1;a<limit;a++)for(let b=a;b<limit;b++){
    const c=Math.sqrt(a*a+b*b);
    if(!Number.isInteger(c)||c>limit)continue;
    if(rule===1&&[a,b,c].some(n=>n%2)||rule===2&&[a,b,c].some(n=>!(n%2))||rule>2&&c-b!==rule-2)continue;
    triples.push([a,b,c]);
  }
  return triples.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
}
export const searchRules9=["All triples","All even","All odd","Gap of one","Gap of two"];
export const hypotenuse9Labs:Record<Hypotenuse9Model,Activity>={
  s9TripleSearch:{
    title:"Search for whole-number triangles",
    fields:[["Longest side up to",5,65,1],["Condition",0,4,1],["Show triples",0,1,1]],
    guide:["List whole-number legs with the shorter first. Check which pairs have a square number as the sum of their squares.",
      "Select a condition. The gap is the hypotenuse minus the longer leg. Reveal the ordered triples and raise the limit.",
      "Investigate the odd condition. Does failing to find an example in a short list prove there are none? Consider the parity of the three squares."],
    result:v=>searchRules9[v[1]]+" · "+triples9(v).length+" matches"
  },
  s9ArcSpan:{
    title:"A right angle on a semicircle",
    fields:[["First chord",1,50,1],["Second chord",1,50,1],["Show radius",0,1,1]],
    guide:["The two chords from the ends of a diameter meet on the arc at a right angle. Identify the hypotenuse.",
      "Change the chord lengths and reveal the radius. When is the meeting point directly above the centre?",
      "Calculate the diameter before halving it. Explain the difference between a chord length and an arc length."],
    result:([a,b])=>"Diameter "+exactLength(a*a+b*b)+" · radius "+exactLength((a*a+b*b)/4)
  },
  s9FieldFence:{
    title:"A field with one sloping edge",
    fields:[["Width",1,60,1],["Left height",1,60,1],["Right height",1,60,1],["Show horizontal",0,1,1]],
    guide:["The left and right fences are both perpendicular to the base. Which two lengths give their height difference?",
      "Draw a horizontal from the lower top corner. Use its length and the vertical difference to find the sloping edge.",
      "Match the heights. Explain what happens to the hidden triangle and the length of the top fence."],
    result:([a,b,c])=>"Height difference "+Math.abs(b-c)+" · top edge "+exactLength(a*a+(b-c)**2)
  }
};
export const isHypotenuse9Model=(m:string):m is Hypotenuse9Model=>Object.hasOwn(hypotenuse9Labs,m);
