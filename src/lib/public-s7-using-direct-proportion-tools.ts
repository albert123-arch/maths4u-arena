import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export const oatBites=[["Oats (g)",120],["Dates (g)",72],["Apple (g)",150],["Water (ml)",90],["Oil (ml)",15]] as const;
export function resizeBites(n:number){
  return oatBites.map(([label,amount])=>({label,original:amount,one:value(amount,6),scaled:value(amount*n,6)}));
}
export function rateTable([a,b,n]:number[]){
  return {one:value(b,a),factor:value(n,a),target:value(b*n,a),batches:Math.floor(n/a),extra:n%a};
}
export type UnitRatesModel="s7RateRoute"|"s7OatBites";
export const unitRatesLabs:Record<UnitRatesModel,Activity>={
  s7RateRoute:{title:"Choose a route to the target",
    fields:[["Starting units",1,24,1],["Starting amount",1,2400,1],["Target units",1,60,1],["Via one unit",0,1,1],["Show result",0,1,1]],
    guide:["Compare the two bars. They use the same scale. Every tick of width represents one input unit with the same amount.",
      "Try a whole number of batches. Then try a target just above the starting number. Switch between using the multiplier and going through one unit.",
      "What stays constant along both rows? Give an example where rounding the middle amount could spoil the result."],
    result:v=>{const r=rateTable(v);return "For one "+r.one+" · multiplier "+r.factor+" · target "+r.target;}
  },
  s7OatBites:{title:"Resize a five-ingredient recipe",
    fields:[["Servings wanted",1,36,1],["Ingredient",1,5,1],["Show one serving",0,1,1],["Show target amounts",0,1,1]],
    guide:["One tray serves six. Choose an ingredient. Count full trays and use the remaining fraction of a tray to predict the amount.",
      "Reveal one portion, then all target amounts. Check which ingredients are measured in grams and which in millilitres.",
      "Double the servings. Does the ratio of dates to oats change? Design a different five-ingredient recipe and ask a partner to resize it."],
    result:([n,i])=>{const r=resizeBites(n)[i-1];return r.label+" · one "+r.one+" · for "+n+" servings "+r.scaled;}
  }
};
export const isUnitRatesModel=(m:string):m is UnitRatesModel=>Object.hasOwn(unitRatesLabs,m);
