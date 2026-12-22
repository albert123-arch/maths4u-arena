import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type PythagorasModel="pyTurn"|"pyTiles"|"pyLeg"|"pyTest"|"pyRoute"|"pyTwin"|"pyCable";
const length=(name:string):Limit=>[name,1,60,1];
const legs=[length("First leg"),length("Second leg")];
export function exactLength(n:number){
  return Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):"√"+n+" ≈ "+Number(Math.sqrt(n).toFixed(4));
}
export function rightTest(v:number[]){
  const [a,b,c]=[...v].sort((m,n)=>m-n);
  const sum=a*a+b*b,large=c*c,gap=sum-large;
  const shape=a+b<=c?"No triangle":gap===0?"Right-angled":gap>0?"Acute-angled":"Obtuse-angled";
  return {a,b,c,sum,large,shape};
}
export function sharedSide([a,h,b]:number[]){
  return {left:a*a+h*h,right:b*b+h*h};
}
export const pythagorasLabs:Record<PythagorasModel,Activity>={
  pyTurn:{title:"Turn a right triangle",fields:[["Length AB",2,12,1],["Length AC",2,12,1],["Turn",0,359,1]],
    guide:["Find the right-angle marker.","Turn the triangle and identify the side that never touches the marker.","Which measurements stay unchanged when the page rotates?"],
    result:([a,b])=>"Hypotenuse BC = "+exactLength(a*a+b*b)},
  pyTiles:{title:"Rearrange four triangles",fields:[["Leg a",1,16,1],["Leg b",1,16,1],["Arrangement",0,1,1]],
    guide:["Four identical triangles fit inside the same square in both views.","Rearrange them. Compare the area left uncovered in each view.","Explain why removing equal areas gives equal remainders."],
    result:([a,b])=>"Uncovered area · "+a*a+" + "+b*b+" = "+(a*a+b*b)+" · c = "+exactLength(a*a+b*b)},
  pyLeg:{title:"Recover a shorter side",fields:[length("Hypotenuse"),length("Known leg")],
    guide:["Compare the two given lengths first.","Move the known leg towards the hypotenuse. Track the remaining square area.","What would a zero or negative remainder mean?"],
    result:([c,a])=>c>a?"Missing leg · "+exactLength(c*c-a*a):"Impossible · the hypotenuse must exceed either leg"},
  pyTest:{title:"Is the angle right?",fields:[["Side 1",1,65,1],["Side 2",1,65,1],["Side 3",1,65,1]],
    guide:["Sort the lengths and check that the two shorter ones reach beyond the longest.","Compare the sum of their squares with the square of the longest.","Can changing a single length turn the largest angle into a right angle?"],
    result:v=>{const {shape,sum,large}=rightTest(v);return shape==="No triangle"?shape+" · check the two shorter sides":shape+" · "+sum+(sum===large?" = ":sum<large?" < ":" > ")+large;}},
  pyRoute:{title:"Walk or cut across?",fields:[...legs,["Show rectangle",0,1,1]],
    guide:["Trace the dashed route along two perpendicular sides.","Add the side lengths to walk around. Use the squares to calculate the direct distance.","Which route is shorter? Check the units of the two answers."],
    result:([a,b])=>"Along edges "+(a+b)+" · direct "+exactLength(a*a+b*b)},
  pyCable:{title:"Keep an exact squared height",fields:[length("Left run"),["Height squared",1,400,1],length("Right run")],
    guide:["Use the first triangle to find the square of the shared height.","Change the right run while keeping the squared height fixed.","Why can the second calculation be exact even when the height is irrational?"],
    result:([a,n,b])=>"Left length "+exactLength(a*a+n)+" · right length "+exactLength(b*b+n)},
  pyTwin:{title:"Two triangles share a height",fields:[length("Left run"),length("Height"),length("Right run")],
    guide:["The dashed height is perpendicular to the base.","Compare the two sloping lengths, then move the foot by changing one run.","Which condition makes the sloping sides equal?"],
    result:v=>{const {left,right}=sharedSide(v);return "Left slope "+exactLength(left)+" · right slope "+exactLength(right);}}
};
export const isPythagorasModel=(m:string):m is PythagorasModel=>Object.hasOwn(pythagorasLabs,m);
