import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type ComplementModel="coBalance"|"coTable"|"coPlan";
const count=(name:string):Limit=>[name,0,500,1];
const chance:Limit=["P(A) in %",0,100,1];
export function grouping(values:number[]){
  const [a,b,c,i]=values;
  const n=a+b+c,k=values[i-1],rest=n-k;
  return {n,k,rest,label:"ABC"[i-1]};
}
export const complementLabs:Record<ComplementModel,Activity>={
  coBalance:{title:"One complete set",fields:[count("In A"),count("Outside A")],
    guide:["Change the two counts. Each object is equally likely.","Identify the part that belongs to A and the part outside A.","What stays fixed when one probability grows? What if there are no objects?"],
    result:([a,b])=>a+b?"P(A) = "+value(a,a+b)+" · P(not A) = "+value(b,a+b)+" · sum = 1.":"Add at least one object to define a probability."},
  coTable:{title:"Read the whole table",fields:[count("Count A"),count("Count B"),count("Count C"),["Exclude",1,3,1]],
    guide:["Use A, B and C for three separate categories covering every result.","Exclude one category and identify every row that still counts.","Does the denominator change when you choose a different category to exclude?"],
    result:v=>{
      const {rest,n,label}=grouping(v);
      return n?"P(not "+label+") = "+rest+"/"+n+" = "+value(rest,n)+".":"Record at least one observation.";
    }},
  coPlan:{title:"Predict both counts",fields:[chance,["Trials",1,1000,1],["Focus",0,1,1]],
    guide:["Choose the original event or its complement.","Change the number of trials until the highlighted expected count matches your target.","Can two fractional expectations add to a whole number? What happens if the event is certain?"],
    result:([p,n,other])=>"Expected "+(other?"not A":"A")+" = "+(other?100-p:p)*n/100+" · expected "+(other?"A":"not A")+" = "+(other?p:100-p)*n/100+" · total "+n+"."}
};
export const isComplementModel=(m:string):m is ComplementModel=>Object.hasOwn(complementLabs,m);
