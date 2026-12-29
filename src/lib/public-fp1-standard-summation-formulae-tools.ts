import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1SeriesPowerSumsModel="fp1SumIndex"|"fp1SumPair"|"fp1SumCubeBorder"|"fp1SumCubicParts"|"fp1SumRecover";
export function powerSumTrial(model:FP1SeriesPowerSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const indices=listFrom(1,i),triangle=i*(i+1)/2,squares=i*(i+1)*(2*i+1)/6;
  if(model==="fp1SumCubeBorder"){
    const area=(triangle-j*i)**2;
    return {title:"A square built in layers",formula:"\\sum_{r=1}^n r^3=\\left(\\frac{n(n+1)}2\\right)^2",
      caption:"n = "+i+" · "+(j?"previous square":"complete square"),
      guide:"Each corner layer increases the side by its index. Hide the last layer to compare the area with the previous square. At index one the previous area is zero.",
      hint:"The side lengths differ by n and add to the square of n. The difference of their squares is therefore the cube of n.",
      bridge:"T_n^2-T_{n-1}^2=n\\cdot n^2=n^3",
      report:"Full side = "+triangle+". Last cube = "+i**3+". Shaded area = "+area+".",
      panel:{kind:"cubeSquare",size:i,previous:!!j},
      table:valuesTable("Cubes and completed squares",["Index","Layer","Area"],indices.map(r=>[String(r),String(r**3),String((r*(r+1)/2)**2)]))};
  }
  if(model==="fp1SumCubicParts"){
    const values=[triangle**2,(j?-1:3)*squares,(j?-2:2)*triangle];
    const total=values.reduce((a,b)=>a+b,0),labels=["Cubes","Squares","Linear"];
    return {title:"Three contributions",formula:j?"\\sum_{r=1}^n r(r+1)(r-2)":"\\sum_{r=1}^n r(r+1)(r+2)",
      caption:"n = "+i+" · signed contributions",
      guide:"Each bar is a whole sum after expansion. Read negative contributions below the zero line and combine all three values.",
      hint:"First multiply the two brackets. Then multiply each term by the index. Only the coefficient of the cubic term stays fixed when the sign changes.",
      bridge:j?"r(r+1)(r-2)=r^3-r^2-2r":"r(r+1)(r+2)=r^3+3r^2+2r",
      report:"Cubes = "+values[0]+". Squares = "+values[1]+". Linear = "+values[2]+". Total = "+total+".",
      panel:{kind:"bars",values,labels,mark:1,summary:"Total = "+total},
      table:valuesTable("Apply each coefficient",["Power","Sum","Contribution"],[triangle**2,squares,triangle].map((v,h)=>[labels[h],String(v),String(values[h])]))};
  }
  if(model==="fp1SumRecover"){
    const target=110+15*j,total=65+15*i;
    return {title:"Which coefficient fits?",formula:"\\sum_{r=1}^5(r^2+br+2)="+target,
      caption:"b = "+i+" · five terms",
      guide:"Keep all five indices. Move the coefficient b until the trial total agrees with the target. Estimate the change per unit of b before moving it.",
      hint:"The five squares add to 55. The constant contributes ten. A unit increase in b adds the sum of the first five integers.",
      bridge:"55+15b+10="+target,
      report:"Trial total = "+total+". Target = "+target+". Target minus trial = "+(target-total)+".",
      panel:{kind:"compare",left:["Trial",String(total),"b = "+i],right:["Target",String(target),"five terms"],match:total===target,verdict:total===target?"Exact match":total<target?"Increase b":"Decrease b"},
      table:valuesTable("Five terms at the trial value",["Index","Variable part","Full term"],listFrom(1,5).map(r=>[String(r),String(i*r),String(r*r+i*r+2)]))};
  }
  const first=model==="fp1SumIndex",terms=indices.map(r=>first?3*r+(j?0:2):r*(r+j));
  let total=0;
  const rows=valuesTable("Direct addition",["Index","Term","Running sum"],terms.map((v,k)=>[String(k+1),String(v),String(total+=v)]));
  const formula=first?(j?"3r":"3r+2"):j?"r(r+1)":"r^2";
  return {title:first?"One term for each index":"Squares and consecutive products",formula:"\\sum_{r=1}^n("+formula+")",
    caption:"n = "+i+" · last term highlighted",
    guide:"Read the index under each bar and the term above it. The highlighted bar is the final term. The total includes every bar.",
    hint:first?"The constant two contributes once per index. Removing it reduces the sum by twice the number of terms.":
      "Each product is a square plus its index. The difference between the two sums is a triangular number.",
    bridge:first?(j?"3\\frac{n(n+1)}2":"3\\frac{n(n+1)}2+2n"):
      j?"\\frac{n(n+1)(2n+1)}6+\\frac{n(n+1)}2":"\\frac{n(n+1)(2n+1)}6",
    report:"Terms = "+i+". Last = "+terms.at(-1)+". Sum = "+total+".",
    panel:{kind:"bars",values:terms,labels:indices.map(String),mark:i-1,summary:"Total = "+total},table:rows};
}
function lab(key:FP1SeriesPowerSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>powerSumTrial(key,v).report};
}
export const fp1SeriesPowerSumsLabs:Record<FP1SeriesPowerSumsModel,Activity>={
  fp1SumIndex:lab("fp1SumIndex","Expand the sigma notation",[["upper limit",1,8,1],["Drop the constant",0,1,1],["View",0,2,1]],[
    "Read the value at each index.","Identify the last term.","Compare the total after dropping the constant."
  ]),
  fp1SumPair:lab("fp1SumPair","Move from squares to products",[["upper limit",1,8,1],["Add the index to its square",0,1,1],["View",0,2,1]],[
    "Read the square at each index.","Change to a product of neighbours.","Compare the increase with a triangular number."
  ]),
  fp1SumCubeBorder:lab("fp1SumCubeBorder","Assemble a square from cubes",[["upper limit",1,8,1],["Hide the final layer",0,1,1],["View",0,2,1]],[
    "Compare the inner and outer squares.","Measure the added area.","Match the last layer to the last cube."
  ]),
  fp1SumCubicParts:lab("fp1SumCubicParts","Split a cubic product",[["upper limit",1,8,1],["Replace plus two by minus two",0,1,1],["View",0,2,1]],[
    "Expand before adding.","Track the three signed contributions.","Factor the total and compare."
  ]),
  fp1SumRecover:lab("fp1SumRecover","Find a coefficient from a total",[["coefficient",0,8,1],["Raise the target by fifteen",0,1,1],["View",0,2,1]],[
    "Keep the upper limit fixed.","Watch the total as the coefficient changes.","Determine the exact step size and solve."
  ])
};
export const isFP1SeriesPowerSumsModel=(key:string):key is FP1SeriesPowerSumsModel=>Object.hasOwn(fp1SeriesPowerSumsLabs,key);
