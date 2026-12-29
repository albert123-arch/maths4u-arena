import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";
import {barKey} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
export type FSChiNormalModel="fsTrueBoundaries"|"fsNormalOpen"|"fsKnownNormal"|"fsFitBoth"|"fsSymmetricEnds";
// Integrate the standard density from zero by its positive series
// Phi(z) - 1/2 = phi(z) (z + z^3/3 + z^5/(3*5) + ...).
export function boundedPhi(z:number){
  if(!Number.isFinite(z)||Math.abs(z)>4)throw new RangeError("Use a standardised cut within four standard deviations.");
  let term=z,area=z;
  for(let k=1;k<=64;k++){
    term*=z*z/(2*k+1);
    area+=term;
  }
  return .5+normalDensity(z)*area;
}
function groups(n:number,cuts:number[]){
  const p=[0,...cuts.map(boundedPhi),1];
  return p.slice(1).map((v,k)=>n*(v-p[k]));
}
const bell={lo:-4,hi:4,value:(z:number)=>normalDensity(z)};
const grid={x:[-4,-2,0,2,4],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:"z",curves:[bell]};
export function normalFitTrial(model:FSChiNormalModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsTrueBoundaries"){
    const raw=94+i,a=raw-j/2,b=a+2,lo=(a-100)/2,hi=(b-100)/2,p=boundedPhi(hi)-boundedPhi(lo);
    return {title:"Which limits belong here?",formula:"X\\sim\\mathrm{N}(100,2^2)",
      caption:j?"Rounded readings "+raw+" and "+(raw+1):"Exact values from "+raw+" to below "+(raw+2),
      guide:"The graph uses standard units. Compare 200 exact measurements with the same experiment reported to the nearest unit. Each recorded integer covers half a unit on either side.",
      hint:"Read the true lower and upper limits first. Subtract 100 from each and divide by two. Subtract the two cumulative probabilities.",
      report:"Limits = "+a+" and "+b+". z = "+lo+" and "+hi+". Expected count = "+show(200*p,3)+".",
      chart:{...grid,shades:[{...bell,lo,hi}],marks:[lo,hi].map(x=>({x,y:normalDensity(x),project:true}))}};
  }
  if(model==="fsNormalOpen"){
    const z=.5+i/4,x=j?-z:z,cut=40+4*x,p=boundedPhi(-z);
    return {title:"The support continues",formula:"X\\sim\\mathrm{N}(40,4^2)",
      caption:j?"Below "+cut:"From "+cut+" upwards",
      guide:"For 200 observations compare the two tails at equal distances from the specified mean. The plot stops at four standard deviations. The probability includes the entire tail.",
      hint:"Use the left cumulative probability or the complement on the right. Symmetry gives equal areas for the two settings at the same index.",
      report:"z = "+x+". Probability = "+show(p,5)+". Expected count = "+show(200*p,3)+".",
      chart:{...grid,shades:[j?{...bell,hi:x}:{...bell,lo:x}],marks:[{x,y:normalDensity(x),project:true}]}};
  }
  if(model==="fsKnownNormal"){
    const d=i+1,a=combine([16+d,34-d,34-d,16+d],groups(100,[-1,0,1]),[1,1,1,1],["<65","65–70","70–75","75+"],j);
    return {title:"A known standard deviation",formula:"\\sigma=5,\\quad z=(x-70)/5",
      caption:"100 readings · each outer count = "+(16+d),
      guide:"Test a normal model with standard deviation 5. The boundaries are 65, 70 and 75. Use 70 as a specified mean or as the sample mean in a separate fitted test. "+barKey,
      hint:"The probabilities are unchanged in these two tests. Estimating the mean costs one degree of freedom. Compare the appropriate upper 5% points.",
      report:(j?"Fitted mean. ":"Specified mean. ")+a.result,...a.plot};
  }
  if(model==="fsFitBoth"){
    const a=combine([7+i,24-i,39,24-i,7+i],groups(101,[-1.5,-.5,.5,1.5]),[1,1,1,1,1],["<44","44–48","48–52","52–56","56+"],2-j);
    return {title:"Five groups, two estimates",formula:"\\bar x=50,\\quad s^2=1600/100",
      caption:"101 values · each tail count = "+(7+i),
      guide:"Compare samples with the same mean 50 and sum of squared deviations 1600. The boundaries are 44, 48, 52 and 56. Either fit both parameters or take the variance 16 as known. "+barKey,
      hint:"Both analyses use a standard deviation of four. At 5% use row 2 for both estimates or row 3 when only the mean was estimated.",
      report:(j?"One estimate. ":"Two estimates. ")+a.result,...a.plot};
  }
  const a=combine([0,19+i,41-i,41-i,19+i,0],groups(120,[-2,-1,0,1,2]),j?[2,1,1,2]:[1,1,1,1,1,1],
    j?["<17","17–20","20–23","23+"]:["<14","14–17","17–20","20–23","23–26","26+"]);
  return {title:"Two unobserved regions",formula:"X\\sim\\mathrm{N}(20,3^2)",
    caption:"120 values · each end observed 0",
    guide:"Use the boundaries 14, 17, 20, 23 and 26. Every reading lies between 14 and 26, but the specified normal law extends beyond both. Test at 5%. "+barKey,
    hint:"The empty classes each have a positive expectation below five. Add each to its immediate neighbour. The new end classes are open and retain the missing probability.",
    report:"Groups = "+a.e.length+". "+a.result,...a.plot};
}
function lab(key:FSChiNormalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>normalFitTrial(key,v).report};
}
export const fsChiNormalLabs:Record<FSChiNormalModel,Activity>={
  fsTrueBoundaries:lab("fsTrueBoundaries","Exact or rounded?",[["boundary index",0,8,1],["Record to the nearest unit",0,1,1],["View",0,2,1]],[
    "Read the unrounded interval.","Shift to the boundaries of two integer readings.","Compare the shaded areas."
  ]),
  fsNormalOpen:lab("fsNormalOpen","Read either open tail",[["tail index",0,8,1],["Inspect the lower tail",0,1,1],["View",0,2,1]],[
    "Standardise the chosen cut.","Include the whole infinite tail.","Find the matching cut on the other side."
  ]),
  fsKnownNormal:lab("fsKnownNormal","Four groups around the mean",[["spread step",0,8,1],["Estimate the mean from the sample",0,1,1],["View",0,2,1]],[
    "Read the probabilities at the cuts.","Test the given mean.","Compare the test if the mean was estimated."
  ]),
  fsFitBoth:lab("fsFitBoth","Fit the location and spread",[["tail transfer",0,8,1],["Supply the variance in advance",0,1,1],["View",0,2,1]],[
    "Recover the standard deviation.","Fit the mean from the observations.","Compare the two reference rows."
  ]),
  fsSymmetricEnds:lab("fsSymmetricEnds","Retain both empty tails",[["outer transfer",0,8,1],["Combine both tails",0,1,1],["View",0,2,1]],[
    "Check every expectation.","Join both outer pairs.","Check the final test at 5%."
  ])
};
export const isFSChiNormalModel=(key:string):key is FSChiNormalModel=>Object.hasOwn(fsChiNormalLabs,key);
