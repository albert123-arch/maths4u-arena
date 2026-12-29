import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1SeriesPatternsModel="fp1SeriesStride"|"fp1SeriesAdjacent"|"fp1SeriesPairs"|"fp1SeriesTriples"|"fp1SeriesOmit";
export function patternTrial(model:FP1SeriesPatternsModel,values:number[]):ProofTrial{
  const [i,j]=values,indices=listFrom(1,i);
  if(model==="fp1SeriesStride"||model==="fp1SeriesAdjacent"){
    const stride=model==="fp1SeriesStride";
    const bases=indices.map(r=>stride?3*r+1:2*r);
    const terms=bases.map(v=>stride?(j?v:v*v):v*v-1+j);
    const total=terms.reduce((s,v)=>s+v,0);
    const expression=stride?(j?"(3r+1)":"(3r+1)^2"):j?"(2r)^2":"(2r-1)(2r+1)";
    return {title:stride?"Count terms before squaring":"An odd pair around an even number",
      formula:"\\sum_{r=1}^{n}"+expression,caption:"n = "+i+" · last term highlighted",
      guide:stride?"The numbers below the bars are indices. Start the bases at four and step by three. Compare the bases with their squares.":
        "Each index r selects the odd numbers just below and above twice r. Compare their product with the square of the number between them.",
      hint:stride?"Index one requires zero steps. The number of steps to a later base is one less than the index.":
        "Each pair gives one less than the middle square. For n pairs the two totals differ by n.",
      bridge:stride?"4+3(r-1)=3r+1":"(2r-1)(2r+1)=4r^2-1",
      report:"Index = "+i+". "+(stride?"Base":"Midpoint")+" = "+bases[i-1]+". Last = "+terms[i-1]+". Sum = "+total+".",
      panel:{kind:"bars",values:terms,labels:indices.map(String),mark:i-1,summary:"Sum = "+total},
      table:valuesTable("Indices and values",["Index",stride?"Base":"Midpoint","Term"],indices.map((r,h)=>[String(r),String(bases[h]),String(terms[h])]))};
  }
  const pairs=model==="fp1SeriesPairs",triple=model==="fp1SeriesTriples",omitLast=!pairs&&!triple&&!j;
  const rows=indices.map(r=>pairs?[(j?1:-1)*(2*r-1)**3,(j?-1:1)*(2*r)**3]:
    [(3*r-2)**2,(3*r-1)**2,(triple&&!j?-1:1)*(3*r)**2]);
  const sums=rows.map(row=>row[0]+row[1]+(pairs||omitLast?0:row[2]));
  let total=0;
  const table=valuesTable("Totals by group",["Group","Group sum","Running sum"],indices.map((r,h)=>[String(r),String(sums[h]),String(total+=sums[h])]));
  const formula=pairs?(j?"(2r-1)^3-(2r)^3":"(2r)^3-(2r-1)^3"):
    "(3r-2)^2+(3r-1)^2"+(omitLast?"":triple&&!j?"-(3r)^2":"+(3r)^2");
  return {title:pairs?"Two terms per pair":triple?"Three terms per group":"Which squares count?",formula,
    caption:i+" "+(i===1?"group":"groups")+" · sum = "+total,
    guide:pairs?"Each row shows two consecutive signed cubes in their original order. The right column gives the pair total. Swap both signs to reverse the difference.":
      triple?"Read the signs before adding each row. The first group can be negative even when the running sum later becomes positive.":
      "The final column gives the total for each row. Crossed entries are omitted from that total. Restore them to compare with the complete sum.",
    hint:pairs?"Subtracting the expanded cubes cancels the cubic powers. The remaining expression is a quadratic in the pair number.":
      triple?"Changing a negative square to a positive one adds twice that square. Omitting the square would add only one copy.":
      "The omitted bases are three times the group numbers. Their squares are nine times the corresponding group numbers squared.",
    bridge:pairs?(j?"-12r^2+6r-1":"12r^2-6r+1"):triple?(j?"27r^2-18r+5":"9r^2-18r+5"):
      j?"\\sum_{k=1}^{3n}k^2":"\\sum_{k=1}^{3n}k^2-9\\sum_{k=1}^n k^2",
    report:"Groups = "+i+". Terms counted = "+i*(pairs||omitLast?2:3)+". Last group = "+sums[i-1]+". Sum = "+total+".",
    panel:{kind:"groups",rows,omitLast},table};
}
function lab(key:FP1SeriesPatternsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>patternTrial(key,v).report};
}
export const fp1SeriesPatternsLabs:Record<FP1SeriesPatternsModel,Activity>={
  fp1SeriesStride:lab("fp1SeriesStride","Index a progression of squares",[["terms",1,8,1],["Show the bases only",0,1,1],["View",0,2,1]],[
    "Start with the first base.","Compare the step between bases.","Identify the last index before summing."
  ]),
  fp1SeriesAdjacent:lab("fp1SeriesAdjacent","Spot a difference of squares",[["terms",1,8,1],["Show the middle squares",0,1,1],["View",0,2,1]],[
    "Identify each pair of odd factors.","Replace the product by the square of the midpoint.","Count the unit differences."
  ]),
  fp1SeriesPairs:lab("fp1SeriesPairs","Pair alternating cubes",[["pairs",1,6,1],["Reverse every sign",0,1,1],["View",0,2,1]],[
    "Read the odd and even powers separately.","Combine each row.","Explain what changes when the first sign changes."
  ]),
  fp1SeriesTriples:lab("fp1SeriesTriples","Repeat a block of three signs",[["groups",1,6,1],["Make the final term positive",0,1,1],["View",0,2,1]],[
    "Locate the last index in each block.","Combine the signed squares.","Compare the change with twice the last square."
  ]),
  fp1SeriesOmit:lab("fp1SeriesOmit","Remove every third square",[["groups",1,6,1],["Restore multiples of three",0,1,1],["View",0,2,1]],[
    "Read the consecutive square values.","Leave out the crossed entries.","Compare the removed amount with nine times a square sum."
  ])
};
export const isFP1SeriesPatternsModel=(key:string):key is FP1SeriesPatternsModel=>Object.hasOwn(fp1SeriesPatternsLabs,key);
