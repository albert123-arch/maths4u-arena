import type {Activity} from "./public-activities";

export type IntegerProductsModel="ipTrail"|"ipFacts"|"ipWheel"|"ipFrame";

export function stopList([step,count]:number[]){
  return Array.from({length:count+1},(_,i)=>i*step||0);
}
export function factFamily([step,count]:number[]){
  const total=count*step||0;
  return [count,step,total];
}
export const wheelDivisors=[2,3,4,6];
export function wheelTotals(centre:number){
  return wheelDivisors.map(n=>n*centre||0);
}
export function frameProducts(corners:number[]){
  return corners.map((n,i)=>n*corners[(i+1)%4]||0);
}
export const integerProductsLabs:Record<IntegerProductsModel,Activity>={
  ipTrail:{title:"Count equal jumps",fields:[["Change per jump",-100,100,1],["Jumps",0,12,1],["Show end",0,1,1]],
    guide:["Start at zero. Which way should each jump go?","Keep the jump size fixed. Add one jump at a time, then reverse the sign of the step. Reveal the end to check.","Why does changing just the sign reflect the final point in zero? Try zero jumps."],
    result:v=>"Displacement "+stopList(v).at(-1)+" · distance "+Math.abs(v[0]*v[1])},
  ipFacts:{title:"Undo a multiplication",fields:[["Value per group",-100,100,1],["Groups",1,20,1],["Missing value",0,2,1]],
    guide:["Predict the missing value from the other two.","Hide the total, then hide the value per group. Compare the two calculations. Keep the group count positive.","Why does multiplying by the number of groups check the answer to the division?"],
    result:v=>{
      const [n,a,total]=factFamily(v);
      return "Total "+total+" · "+total+" ÷ "+n+" = "+a;
    }},
  ipWheel:{title:"Division wheel",fields:[["Centre",-30,30,1],["Hide centre",0,1,1]],
    guide:["Each outside total divided by its spoke number gives the centre.","Predict all four totals. Change the centre by 1 and compare how far the totals move. Hide the centre and recover it.","Which two totals are always in the ratio 1 to 2 when the centre is non-zero?"],
    result:([c])=>"Centre "+c+" · clockwise totals "+wheelTotals(c).join(", ")},
  ipFrame:{title:"Four products around a square",fields:[["A",-15,15,1],["B",1,15,1],["C",1,15,1],["D",1,15,1],["Hide corners",0,1,1]],
    guide:["Start at A, the top left. Multiply adjacent corners for each edge.","Change just A. Which edges change? Hide the corners, choose a possible B, then try to find the rest.","Why must top times bottom equal left times right? Can two different sets of corners fit the same edges?"],
    result:v=>"Top, right, bottom, left · "+frameProducts(v.slice(0,4)).join(", ")}
};
export const isIntegerProductsModel=(m:string):m is IntegerProductsModel=>Object.hasOwn(integerProductsLabs,m);
