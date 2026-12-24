import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";

export function shareClue([a,b,n,mode]:number[]){
  const parts=[a+b,a,b,Math.abs(a-b)][mode-1];
  return parts?{parts,unit:value(n,parts),first:value(a*n,parts),second:value(b*n,parts),total:value((a+b)*n,parts)}:null;
}
export function wholeSets([a,b,n]:number[]){
  const h=highestFactor(a,b),u=a/h,v=b/h,size=u+v,sets=Math.floor(n/size);
  return {u,v,size,sets,left:n%size,A:sets*u,B:sets*v};
}
export type RatioSharesModel="s7ShareClue"|"s7WholeSets";
export const ratioSharesLabs:Record<RatioSharesModel,Activity>={
  s7ShareClue:{title:"Which length is known?",
    fields:[["Parts A",1,16,1],["Parts B",1,16,1],["Known amount",1,900,1],["Total, A, B or gap",1,4,1],["Reveal shares",0,1,1]],
    guide:["Each box represents one equal part. The bracket marks the information you have. Decide how many boxes it covers.",
      "Predict the value of a single box. Reveal the two shares and check the known amount. Try the same number on a different bracket.",
      "Can a positive gap fit two equal bars? If A has fewer parts than B, which end of the gap should you use?"],
    result:v=>{const s=shareClue(v);return s?"One part "+s.unit+" · A "+s.first+" · B "+s.second+" · total "+s.total:"Equal shares cannot have a positive gap.";}
  },
  s7WholeSets:{title:"Pack whole objects",
    fields:[["Parts A",1,16,1],["Parts B",1,16,1],["Objects available",1,500,1],["Use simplest ratio",0,1,1]],
    guide:["The top row is a recipe. A square is one object of type A and a circle is one of type B. Build as many complete repeats as the supply allows.",
      "Switch to the smallest repeat. How many spare objects remain now? Find the smallest increase in the supply that would complete one more repeat.",
      "Does a non-integer value for a part in the original ratio always mean you cannot share whole objects? Explain with a reducible ratio."],
    result:v=>{const r=wholeSets(v);return "Smallest set "+r.u+":"+r.v+" · A "+r.A+" · B "+r.B+" · left "+r.left;}
  }
};
export const isRatioSharesModel=(m:string):m is RatioSharesModel=>Object.hasOwn(ratioSharesLabs,m);
