import type {Activity} from "./public-activities";

export type SpatialRules8Model="s8PatternRows"|"s8FrameCount"|"s8MaskTerms";
export const linearCount=(a:number,b:number,n:number)=>a*n+b;
export const spatialRule=(a:number,b:number)=>(a===1?"":String(a))+"n"+(b>0?" + "+b:b<0?" − "+(-b):"");
export const designs=["One row of squares","Two rows of squares","Border around an empty square","Perimeter of a square"];
export function frameCount(n:number,kind:number){
  const [a,b]=[[3,1],[5,2],[4,4],[4,0]][kind-1];
  return {a,b,count:linearCount(a,b,n)};
}
export function windowTerms([a,b,n,gap,show]:number[]){
  return Array.from({length:5},(_,i)=>{
    const position=n+i*gap;
    return {position,count:linearCount(a,b,position),hidden:!show&&i!==0&&i!==4};
  });
}
export const spatialRules8Labs:Record<SpatialRules8Model,Activity>={
  s8PatternRows:{
    title:"Separate the fixed pieces",
    fields:[["Pieces per column",1,8,1],["Fixed pieces",0,10,1],["Stage",1,12,1],["Use tiles",0,1,1],["Mark fixed pieces",0,1,1]],
    guide:["Draw the next stage. Look for a part that stays fixed and a part that repeats.",
      "Mark the fixed pieces and grow the design one column at a time. Compare counting down each column with counting along each row.",
      "Why is the first total different from the fixed part? Which two numbers do you need to describe stage n?"],
    result:([a,b,n])=>"Stage "+n+" · "+linearCount(a,b,n)+" pieces · rule "+spatialRule(a,b)
  },
  s8FrameCount:{
    title:"Count a fence or a border",
    fields:[["Size n",1,12,1],["Design",1,4,1],["Highlight fixed pieces",0,1,1]],
    guide:["The first two designs use sticks of unit length. Count shared sticks just once. In the third design count tiles around an empty n by n square. The last counts unit lengths on the outside only.",
      "Increase n and count what is added. Highlight the fixed pieces. In a fence start with the left post. In a border start with the four corners.",
      "What does each number in your rule mean on the drawing? Why are the rules for a border and a perimeter different?"],
    result:([n,k])=>{
      const {a,b,count}=frameCount(n,k);
      return designs[k-1]+" · total "+count+" · rule "+spatialRule(a,b);
    }
  },
  s8MaskTerms:{
    title:"Uncover distant positions",
    fields:[["Change per stage",1,12,1],["Constant",-10,25,1],["Starting position",1,100,1],["Position gap",1,20,1],["Reveal values",0,1,1]],
    guide:["The row labels are positions. They may skip stages. Predict the three hidden values using the two ends.",
      "Divide the change in value by the change in position. Recover the constant using any visible term. Uncover and check.",
      "If the position gap doubles, which difference doubles? Explain why the rule for a single stage stays the same."],
    result:v=>"Rule "+spatialRule(v[0],v[1])+" · values "+windowTerms(v).map(t=>t.count).join(", ")
  }
};
export const isSpatialRules8Model=(m:string):m is SpatialRules8Model=>Object.hasOwn(spatialRules8Labs,m);
