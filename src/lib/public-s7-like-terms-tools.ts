import type {Activity} from "./public-activities";
import {combine,reduceNumbers,unitTerm} from "./public-simplifying-tools";

export type LikeTermsModel="s7Pyramid"|"s7Products"|"s7Strips";
export const blocks=["Left","Centre","Right","Left sum","Right sum","Top"];
export function termPyramid([a,b,c,y]:number[]){
  const m=y?0:b,n=y?b:0;
  return [[a,0],[m,n],[c,0],[a+m,n],[m+c,n],[a+2*m+c,2*n]].map(row=>combine(row,["x","y"]));
}
export function stripSum([a,d,b,e,minus]:number[]){
  const [num,den]=reduceNumbers(a*e+(minus?-b:b)*d,d*e);
  return {num,den,term:unitTerm(num,"x")+(den===1?"":"/"+den)};
}
export const likeTermsLabs:Record<LikeTermsModel,Activity>={
  s7Pyramid:{title:"An algebra wall",fields:[["Left x count",-9,9,1],["Centre count",-9,9,1],["Right x count",-9,9,1],["Use y in centre",0,1,1],["Hidden brick",0,6,1]],
    guide:["Each upper brick is the sum of the two touching bricks below. Which terms can be collected?","Hide a brick. Work forwards by adding or backwards by subtracting. Switch the centre between x and y.","Why does the centre count twice in the top? How can you check a proposed missing brick?"],
    result:v=>{
      const labels=termPyramid(v);
      return "Middle "+labels[3]+" and "+labels[4]+" · top "+labels[5];
    }},
  s7Products:{title:"Line up matching products",fields:[["Copies of xy",-12,12,1],["Copies of yx",-12,12,1],["Copies of x",-12,12,1],["Copies of y",-12,12,1],["Reverse yx",0,1,1]],
    guide:["Which pieces contain both x and y?","Reverse yx into xy. Combine the number of copies, keeping the signs. Compare x and y separately.","Why does switching the order in a product work, while removing a letter changes the term?"],
    result:([a,b,c,d])=>"Collected · "+combine([a+b,c,d],["xy","x","y"])},
  s7Strips:{title:"Fractions of the same x",fields:[["First numerator",1,8,1],["First denominator",2,12,1],["Second numerator",1,8,1],["Second denominator",2,12,1],["Subtract",0,1,1]],
    guide:["Use x as the same whole in each row. Which fractions of it are marked?","Compare two rows using the same unit length. Change one denominator, then write both fractions using a common denominator.","What happens if the second strip is longer and you subtract it? How do you represent a negative result?"],
    result:v=>"Combined term · "+stripSum(v).term}
};
export const isLikeTermsModel=(m:string):m is LikeTermsModel=>Object.hasOwn(likeTermsLabs,m);
