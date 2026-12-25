import type {Activity} from "./public-activities";
const show=(n:number)=>Number(n.toFixed(3));
export function gapParts9([a,b,n,mode]:number[]){
  const parts=[a,b,Math.abs(b-a)][mode],one=parts?n/parts:null;
  const report=one===null?"Equal shares cannot have a positive gap":"One part "+show(one)+" · A "+show(a*one)+" · B "+show(b*one)+" · total "+show((a+b)*one);
  return {parts,one,report};
}
export function windowTest9(v:number[]){
  const weights=v.slice(1,v[0]+1),total=(weights.length-2)*180,count=weights.reduce((a,b)=>a+b);
  const angles=weights.map(w=>total*w/count),possible=weights.every(w=>total*w<180*count);
  const report=angles.map(n=>show(n)+"°").join(" · ")+(possible?" · strictly convex possible":" · fails strict convexity");
  return {weights,total,angles,report};
}
export type BackRatio9Model="s9GapParts"|"s9WindowTest";
export const backRatio9Labs:Record<BackRatio9Model,Activity>={
  s9GapParts:{
    title:"Locate the known amount",
    fields:[["A parts",1,24,1],["B parts",1,24,1],["Known amount",1,1000,1],["Known A, B or gap",0,2,1],["Show amounts",0,1,1]],
    guide:["Choose whether the known amount is A, B or the difference. The marker spans exactly those parts.",
      "Find the value of one part and reconstruct both shares. Check both the ratio and the chosen amount.",
      "Try equal counts with a positive gap. When people are involved, reject fractional counts. Values are displayed to at most three decimal places."],
    result:v=>gapParts9(v).report
  },
  s9WindowTest:{
    title:"Test a polygon window",
    fields:[["Number of sides",3,5,1],["First weight",1,12,1],["Second weight",1,12,1],["Third weight",1,12,1],["Fourth weight",1,12,1],["Fifth weight",1,12,1],["Show angle sizes",0,1,1]],
    guide:["Each strip represents one interior angle. Use the first three, four or five weights to match the chosen polygon.",
      "Compare the bars with the dashed line at 180°. A strictly convex window needs every angle below 180°.",
      "Use (number of sides − 2) × 180° for the total. Explain why an angle equal to 180° removes a genuine corner. Values are rounded to at most three decimals."],
    result:v=>windowTest9(v).report
  }
};
export const isBackRatio9Model=(m:string):m is BackRatio9Model=>Object.hasOwn(backRatio9Labs,m);
