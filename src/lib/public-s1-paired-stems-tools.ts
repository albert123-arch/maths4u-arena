import type {Activity} from "./public-activities";
import {rankSummary} from "./public-s1-stem-reading-tools";

export type S1PairedStemsModel="s1ReadPair"|"s1GrowPair"|"s1ComparePair"|"s1LostDigit"|"s1PoolGroups";
const pairs=[
  [[12,16,16,20,22,25,26,35],[14,18,20,23,24,26,29,32]],
  [[17,21,22,23,25,26,28,30],[13,15,19,19,27,31,32,42]],
  [[19,20,22,24,24,25,26,27],[17,19,19,24,24,29,31,38]]
];
const order=[4,0,6,1,3,5,7,2];
const puzzles=[
  {known:[12,16,18,21,29,30,38],at:4,target:188},
  {known:[10,17,20,22,25,28,36],at:4,target:186},
  {known:[13,14,16,18,20,26,33],at:5,target:165}
];
export const pairLabel=(x:number)=>String(+x.toFixed(3)).replace("-","−");
export function groupStats(data:number[]){
  const n=data.length,total=data.reduce((s,x)=>s+x,0),squares=data.reduce((s,x)=>s+x*x,0);
  const mean=total/n,variance=squares/n-mean**2;
  return {...rankSummary(data),total,squares,mean,variance,sd:Math.sqrt(Math.max(0,variance))};
}
export function pairedStems(model:S1PairedStemsModel,[step,k,c,view]:number[]){
  const read=model==="s1ReadPair",build=model==="s1GrowPair",compare=model==="s1ComparePair",
    lost=model==="s1LostDigit",pool=model==="s1PoolGroups";
  const [a,b]=pairs[k-1],p=puzzles[k-1],candidate=20+step;
  const trial=p.known.toSpliced(p.at,0,candidate);
  const allowed=trial.every((v,i)=>!i||v>=trial[i-1]),target=p.target+c;
  const draw=(side:number[],index:number)=>build&&index===c?order.slice(0,step).map(i=>side[i]):side;
  const A=groupStats(lost?trial:pool?a.slice(0,c):draw(a,0));
  const B=groupStats(compare?b.map(x=>x+step):pool?b.slice(0,step):draw(b,1));
  const combined=groupStats(A.data.concat(B.data)),left=c===0;
  const current=left?A:B;
  const value=read?current.data[step-1]:build?(left?a:b)[order[step-1]]:0;
  const mark=read?step-1:current.data.lastIndexOf(value);
  const rows=Array.from({length:4},(_,i)=>i+1).map(stem=>{
    const side=(d:number[])=>d.flatMap((v,j)=>Math.floor(v/10)===stem?[{leaf:v%10,index:j}]:[]);
    return {stem,a:side(A.data),b:side(B.data)};
  });
  const which=left?"A":"B",f=pairLabel;
  const measure=c===0?"IQR":"range",spread=(g:typeof A)=>c===0?g.iqr:g.range;
  const verdict=!allowed?"Out of order":A.total===target?"Fits both conditions":A.total<target?"Total too low":"Total too high";
  const title=read?"Follow one group":build?"Build a mirrored row":compare?"Compare times in seconds":lost?"Test the missing leaf":"Join two samples";
  const caption=read?"Rank "+step+" on "+which:build?"Readings on "+which+" · "+step:
    compare?"Shift B by "+f(step)+" s":lost?"Trial digit · "+step:"Readings from B · "+step;
  const report=read||build?which+" gives "+value+" s. A has "+A.n+" leaves. B has "+B.n+" leaves.":
    compare?"Median A "+A.centre.value+" s, B "+B.centre.value+" s. A "+measure+" "+spread(A)+" s, B "+measure+" "+spread(B)+" s.":
    lost?"Trial "+candidate+". Total "+A.total+". Target "+target+". "+verdict+".":
    "Size "+combined.n+". Sum "+combined.total+". Mean ≈ "+f(combined.mean)+" s. SD ≈ "+f(combined.sd)+" s.";
  const formula=read||build?"10\\times"+Math.floor(value/10)+"+"+value%10+"="+value:
    compare?"\\mathrm{median}_B-\\mathrm{median}_A="+(B.centre.value-A.centre.value):
    lost?"\\sum x="+(A.total-candidate)+"+"+candidate+"="+A.total:
    "\\sigma^2=\\frac{"+combined.squares+"}{"+combined.n+"}-\\left(\\frac{"+combined.total+"}{"+combined.n+"}\\right)^2";
  const hint=read||build?"Start beside the stem and move outwards. A grows to the left. B grows to the right.":
    compare?"Adding a constant shifts the median and both quartiles equally. Look for a change in the spread.":
    lost?"Test the digit against the neighbours in the original row as well as the required sum.":
    "Pool the counts, sums and sums of squares separately. Averages of group standard deviations can miss differences in centres.";
  return {read,build,compare,lost,pool,step,k,c,view,A,B,combined,left,mark,value,rows,which,measure,spread,
    candidate,trial,allowed,target,at:p.at,verdict,title,caption,report,formula,hint};
}
function lab(title:string,model:S1PairedStemsModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Case",1,3,1],control,["View",0,2,1]],guide,result:v=>pairedStems(model,v).report};
}
export const s1PairedStemsLabs:Record<S1PairedStemsModel,Activity>={
  s1ReadPair:lab("Read either side","s1ReadPair",["Rank",1,8,1],["Side B",0,1,1],[
    "Follow ranks away from the central stem.","Switch sides without changing the rank.","Decode both marked values using the key."
  ]),
  s1GrowPair:lab("Insert in mirrored order","s1GrowPair",["Readings",1,8,1],["Side B",0,1,1],[
    "Build a row one observation at a time.","Check the order beside the stem.","Repeat for the opposite side and check the two sample sizes."
  ]),
  s1ComparePair:lab("A faster group or a steadier one?","s1ComparePair",["Shift B",-3,6,1],["Use range",0,1,1],[
    "Compare the two median positions.","Shift every B value equally.","Switch between IQR and range and decide what stayed fixed."
  ]),
  s1LostDigit:lab("Restore a digit","s1LostDigit",["Leaf",0,9,1],["Target change",-3,3,1],[
    "Change the unknown leaf on stem 2.","Test the total and row order separately.","Change the target and look for impossible conditions."
  ]),
  s1PoolGroups:lab("Combine observed times","s1PoolGroups",["B count",2,8,1],["A count",2,8,1],[
    "Include the first few ordered times from each side.","Increase one count and compare weights.","Check the pooled totals, mean and descriptive standard deviation."
  ])
};
export const isS1PairedStemsModel=(key:string):key is S1PairedStemsModel=>Object.hasOwn(s1PairedStemsLabs,key);
