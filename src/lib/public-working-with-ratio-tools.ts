import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type WorkingRatioModel="wrParts"|"wrDouble"|"wrMissing"|"wrAlloy"|"wrShare"|"wrWalk";
export const rounded=(n:number)=>Number(n.toFixed(5));
export function reduceParts(a:number,b:number){
  let m=a,n=b;
  while(n)[m,n]=[n,m%n];
  return {factor:m,left:a/m,right:b/m};
}
export function divideTotal([total,a,b,c]:number[]){
  const parts=a+b+c,one=total/parts;
  return {parts,one,amounts:(c?[a,b,c]:[a,b]).map(n=>one*n)};
}
export function compareProducts([a,b,c,d]:number[]){
  return {first:a*d,second:b*c,equal:a*d===b*c};
}
const term=(label:string):Limit=>[label,1,2400,1],small=(label:string):Limit=>[label,1,24,1],
  quarter=(label:string):Limit=>[label,.25,200,.25];
export const workingRatioLabs:Record<WorkingRatioModel,Activity>={
  wrParts:{
    title:"Reduce two strips",fields:[term("First amount"),term("Second amount"),["Group by common factor",0,1,1]],
    guide:["Use one unit for both amounts before comparing. The total length of both coloured strips represents the whole.",
      "Group by the highest common factor. Each new block represents the same amount in both strips. Long strips show a count instead of tiny divisions.",
      "Compare the first strip with the second, then with the whole. How does the second term change?"],
    result:([a,b])=>{const r=reduceParts(a,b);return "Common factor "+r.factor+" · ratio "+r.left+" : "+r.right+" · total "+(a+b);}
  },
  wrDouble:{
    title:"Double number line",fields:[quarter("Top step"),quarter("Bottom step"),["Number of steps",1,40,1]],
    guide:["Each pair of ticks gives corresponding amounts. The two lines may use different units.",
      "Change the number of steps and compare the end labels. For a unit rate, start with a step of one on the appropriate line.",
      "Why does doubling the number of steps preserve the comparison?"],
    result:([a,b,n])=>"Top "+a*n+" · bottom "+b*n+" · bottom per top "+rounded(b/a)
  },
  wrMissing:{
    title:"Balance two equivalent ratios",fields:[quarter("First term"),quarter("Second term"),quarter("New first term"),quarter("Trial last term")],
    guide:["For positive terms a : b and c : d the ratios agree exactly when a × d equals b × c.",
      "Change the missing term to balance the products. If the exact result is between slider steps, solve by division and record the exact value separately.",
      "What would happen to d if you tripled c and left the original ratio unchanged?"],
    result:v=>{const {first,second,equal}=compareProducts(v);return "Products "+first+" and "+second+(equal?" · equal":" · unequal");}
  },
  wrAlloy:{
    title:"Twenty-four parts by mass",fields:[["Carats",1,24,1],["Alloy mass (g)",1,480,1],["Show masses",0,1,1]],
    guide:["Here c carat gold has c of its 24 equal mass parts made of gold. The unshaded cells represent the other metals.",
      "Change the purity and mass separately. Reveal the masses or compare the cell counts. The carat scale describes a fraction by mass.",
      "What changes when an alloy is twice as heavy but has the same purity?"],
    result:([c,m])=>"Gold "+rounded(c*m/24)+" g · other metals "+rounded((24-c)*m/24)+" g"
  },
  wrShare:{
    title:"Divide a total",fields:[["Whole",1,5000,1],small("Parts A"),small("Parts B"),["Parts C",0,24,1],["Reveal shares",0,1,1]],
    guide:["Set C to zero for two recipients. All parts are equal in value even when the shares differ.",
      "Predict one part by dividing the whole by the sum of the terms. Reveal the shares. Check the unrounded values sum to the original total.",
      "If you double every term and leave the total fixed, what happens to each share?"],
    result:v=>{const {one,amounts}=divideTotal(v);return "One part "+rounded(one)+" · shares "+amounts.map(rounded).join(", ");}
  },
  wrWalk:{
    title:"Walk a rectangle",fields:[small("Horizontal parts"),small("Vertical parts"),small("Length per part"),["Sides walked",0,4,1]],
    guide:["Each horizontal side uses the first term. Each vertical side uses the second. Multiply both by the same length per part.",
      "Walk one side at a time and compare the distance after two and four sides. Change the length per part without changing the shape.",
      "If both lengths double, what happens to the perimeter and area?"],
    result:([a,b,k,n])=>"Walked "+(Math.ceil(n/2)*a+Math.floor(n/2)*b)*k+" · perimeter "+2*k*(a+b)+" · area "+a*b*k*k
  }
};
export const isWorkingRatioModel=(m:string):m is WorkingRatioModel=>Object.hasOwn(workingRatioLabs,m);
