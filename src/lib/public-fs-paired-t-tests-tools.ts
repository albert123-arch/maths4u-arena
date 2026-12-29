import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {sampleSummary} from "./public-fs-inference";
import {student} from "./public-fs-student";
import {tailChart} from "./public-fs-test-graph";
export type FSPairedTModel="fsPairedObservations"|"fsDifferenceStrip"|"fsCrossProducts"|"fsPairedDirection"|"fsPairedTarget";
const decide=(e:boolean)=>e?"Reject H₀.":"Do not reject H₀.";
export function pairedTrial(model:FSPairedTModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPairedObservations"){
    const A=[10,13,8,14,11,15,12,9,16],B=[12,12,11,14,15,13,13,9,17];
    const a=A[i-1],b=B[i-1],points=A.map((x,k)=>({x,y:B[k],second:k!==i-1,project:k===i-1}));
    return {title:"One dot represents one person",formula:j?"D=X_{\\rm before}-X_{\\rm after}":"D=X_{\\rm after}-X_{\\rm before}",
      caption:"Pair "+i+" · before "+a+" · after "+b,
      guide:"The horizontal axis is the before score x and the vertical axis is the after score y. Points on the diagonal represent zero changes. Select a participant to read both scores.",
      hint:"Above the diagonal, after exceeds before. The coordinates stay fixed when you change the subtraction order, but every nonzero difference changes sign.",
      report:"Difference = "+(j?a-b:b-a)+". Mean difference = "+show((j?-1:1)*sampleSummary(B.map((v,k)=>v-A[k])).mean)+". Pairs = 9.",
      chart:{x:[6,9,12,15,18],y:[0,3,6,9,12,15,18],vertical:"after",horizontal:"x",
        curves:[{lo:6,hi:18,value:x=>x}],marks:points}};
  }
  if(model==="fsDifferenceStrip"){
    const centre=i-4,d=[-3,-1,0,1,3].map(v=>centre+v*[1,2,0][j]),a=sampleSummary(d);
    return {title:"Each pair supplies one value",formula:"s_D^2=\\frac{\\sum(d-\\bar d)^2}{5-1}",
      caption:"Differences · "+d.join(", "),
      guide:"The horizontal axis indexes the five pairs. The solid line is the mean of the differences. Shift all five points together. Spread settings 0, 1 and 2 show the original, doubled and zero deviations from the mean.",
      hint:"Keep zero differences. They count as observations of a genuine pair. Halving or doubling deviations affects the estimated standard error even when the mean stays fixed.",
      report:"Mean = "+a.mean+". Within sum = "+a.ss+". Variance estimate = "+a.s2+". SE = "+a.se+".",
      chart:{x:[1,2,3,4,5],y:[-10,-5,0,5,10],vertical:"change",horizontal:"i",
        curves:[{lo:1,hi:5,value:()=>centre}],marks:d.map((y,k)=>({x:k+1,y}))}};
  }
  if(model==="fsCrossProducts"){
    const A=[10,12,14,16,18],B=[9,13,16,19,23].map(v=>v+i-4);
    if(j)B.reverse();
    const sum=A.reduce((s,x,k)=>s+x*B[k],0),d=A.map((x,k)=>B[k]-x),a=sampleSummary(d);
    const squares=d.reduce((s,v)=>s+v*v,0);
    return {title:"Why the products matter",formula:"\\sum d^2=\\sum x^2+\\sum y^2-2\\sum xy",
      caption:"After · "+B.join(", "),
      guide:"Before scores are 10, 12, 14, 16, 18. Each dot uses one before score x and its after score y. Slide all after scores together. Reversing their list deliberately breaks the original pairing.",
      hint:"Reordering leaves each column total and sum of squares intact. The cross products change because different numbers are multiplied. Restore the original matching before inference.",
      report:"Σxy = "+sum+". Σd² = "+squares+". Mean change = "+a.mean+". Sample variance = "+a.s2+".",
      chart:{x:[8,11,14,17,20],y:[0,7,14,21,28],vertical:"after",horizontal:"x",
        curves:[{lo:8,hi:20,value:x=>x}],marks:A.map((x,k)=>({x,y:B[k]}))}};
  }
  if(model==="fsPairedDirection"){
    const change=[-3,-2.25,-2,-1.5,0,1.5,2,2.25,3][i],t=change*(j?-1:1),L=student(8),c=L.quantile(j?.95:.05);
    return {title:"The same claim in two conventions",formula:j?"D=X-Y,\\quad H_1:\\mu_D>0":"D=Y-X,\\quad H_1:\\mu_D<0",
      caption:"Mean time change (Y − X) = "+change,
      guide:"Nine independent pairs have normal time differences with sample standard deviation 3 seconds. X is before and Y is after. Test for faster performance at 5%. Only the sign convention changes.",
      hint:"Reversing the differences reverses the statistic and reflects the rejection region. Squared deviations and the conclusion stay the same.",
      report:"t = "+t+". Boundary = "+c.toFixed(3)+". p = "+L.cdf(j?-t:t).toFixed(5)+". "+decide(j?t>=c:t<=c),
      chart:tailChart(t,c,j?"right":"left",{axis:"t",density:L.density})};
  }
  const gain=i/2,L=student(4),c=L.quantile(.95),t=gain-j;
  return {title:"How much improvement?",formula:"t=\\frac{\\bar d-"+j+"}{\\sqrt{5/5}}",
    caption:"Mean gain = "+gain+" · target = "+j,
    guide:"Five independent pairs have normally distributed gains. The unbiased variance estimate is 5. Test for a mean gain above the target at 5%. The shaded area is the upper critical region.",
    hint:"Subtract the hypothesised gain before standardising. The standard error is one point. An improvement above zero can be easier to establish than an improvement above one.",
    report:"SE = 1. t = "+t+". Critical mean gain = "+show(c+j,3)+". "+decide(t>=c),
    chart:tailChart(t,c,"right",{axis:"t",density:L.density,radius:5})};
}
function lab(key:FSPairedTModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pairedTrial(key,v).report};
}
export const fsPairedTLabs:Record<FSPairedTModel,Activity>={
  fsPairedObservations:lab("fsPairedObservations","Follow the same participant",[["pair number",1,9,1],["Define before minus after",0,1,1],["View",0,2,1]],[
    "Select a complete pair.","Subtract in the stated order.","Reverse the convention for every participant."
  ]),
  fsDifferenceStrip:lab("fsDifferenceStrip","Read five signed differences",[["mean index",0,8,1],["spread setting",0,2,1],["View",0,2,1]],[
    "Track each signed difference.","Compare with the horizontal mean.","Double the deviations about this mean."
  ]),
  fsCrossProducts:lab("fsCrossProducts","Preserve the matching",[["shift index",0,8,1],["Reverse the after list",0,1,1],["View",0,2,1]],[
    "Keep each after value with its owner.","Check the sum of cross products.","Break the matching and compare the spreads."
  ]),
  fsPairedDirection:lab("fsPairedDirection","Choose the direction of change",[["change index",0,8,1],["Define a saving as positive",0,1,1],["View",0,2,1]],[
    "Define the change in time.","Evaluate the lower test for faster times.","Reverse the differences and reverse the alternative."
  ]),
  fsPairedTarget:lab("fsPairedTarget","Allow for a target improvement",[["gain index",0,8,1],["Require an extra point",0,1,1],["View",0,2,1]],[
    "Compare the observed mean gain with zero.","Test whether the gain exceeds one point.","Read the results for the same observations."
  ])
};
export const isFSPairedTModel=(key:string):key is FSPairedTModel=>Object.hasOwn(fsPairedTLabs,key);
