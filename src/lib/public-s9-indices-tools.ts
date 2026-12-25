import type {Activity} from "./public-activities";
export type StageNineIndicesModel="s9PowerTrail"|"s9SignedIndices"|"s9SplitPower"|"s9PowerBox";
export function exactPower9(b:number,e:number){
  const d=Math.abs(e);
  let value="1";
  for(let i=0;i<d;i++){
    let carry=0,next="";
    for(let j=value.length-1;j>=0;j--){
      const digit=Number(value[j])*b+carry;
      next=(digit%10)+next;
      carry=Math.floor(digit/10);
    }
    value=(carry||"")+next;
  }
  return e<0?"1/"+value:value;
}
export function signedLaw9([b,m,n,op]:number[]){
  const index=op===0?m+n:op===1?m-n:m*n;
  return {index:index||0,value:exactPower9(b,index)};
}
export function powerBox9([b,x,y,z,solid]:number[]){
  const exponent=x+y+(solid?z:0);
  return {size:[b**x,b**y,b**z],exponent,value:exactPower9(b,exponent)};
}
export const stageNineIndicesLabs:Record<StageNineIndicesModel,Activity>={
  s9PowerTrail:{
    title:"Walk through zero to a reciprocal",
    fields:[["Base",2,10,1],["Selected index",-5,5,1],["Plot powers",0,1,1],["Reveal selected value",0,1,1]],
    guide:["Start at index 1. Move one step back by dividing by the base. Predict the values at zero and at minus one.",
      "Compare the same index for bases 2, 3 and 5. Toggle the graph. It shows the selected index and two neighbours on either side.",
      "Explain why the value stays positive at every negative index for these bases. What happens to each value when you move right one step?"],
    result:([b,n])=>"Base "+b+" · index "+n+" · value "+exactPower9(b,n)
  },
  s9SignedIndices:{
    title:"Join, subtract or multiply the indices",
    fields:[["Base",2,10,1],["First index",-10,10,1],["Second index",-10,10,1],["Product, quotient or power",0,2,1],["Reveal result",0,1,1]],
    guide:["Set two indices. Multiply the powers. Start at the first index and move by the second.",
      "Switch to a quotient and watch the second move reverse. Then compare raising the first power to the second index.",
      "Make a final index of zero in three different ways. Explain which law you used each time."],
    result:v=>{const p=signedLaw9(v);return "Final index "+p.index+" · value "+p.value}
  },
  s9SplitPower:{
    title:"Match equivalent index cards",
    fields:[["Base",2,10,1],["Target index",-8,8,1],["First index",-6,6,1],["Use division",0,1,1],["Reveal partner",0,1,1]],
    guide:["Predict the second index needed to reach the target using multiplication. Check the two moves.",
      "Change the first index by one. Keep the same target and find the new partner. Switch to division and repeat.",
      "Describe the rule for the missing index. Explain why a check with one positive base is useful and why a general rule is stronger."],
    result:([b,t,m,d])=>"Partner "+(d?m-t:t-m)+" · target "+exactPower9(b,t)
  },
  s9PowerBox:{
    title:"Multiply side lengths written as powers",
    fields:[["Base",2,6,1],["Width index",-3,2,1],["Depth index",-3,2,1],["Height index",-3,2,1],["Show solid",0,1,1],["Turn (°)",0,359,1]],
    guide:["Find the area of the base rectangle. Read each side as a power of the chosen base in the same length unit.",
      "Show the cuboid and turn it. Predict the volume. Vary one index and keep the others fixed.",
      "Explain what happens to the volume if you add one to the width index and subtract one from the height index."],
    result:v=>{const p=powerBox9(v);return (v[4]?"Volume ":"Area ")+p.value+" · index "+p.exponent}
  }
};
export const isStageNineIndicesModel=(m:string):m is StageNineIndicesModel=>Object.hasOwn(stageNineIndicesLabs,m);
