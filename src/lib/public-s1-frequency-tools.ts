import type {Activity} from "./public-activities";
import {moments,codeLabel as f} from "./public-s1-coding-tools";

export type S1FrequencyModel="s1RowProducts"|"s1RankBlocks"|"s1MidpointTotals"|"s1UnknownCount"|"s1MedianClass";
const points=[[1,3,5,7],[0,2,5,6],[2,4,6,10]];
const counts=[[2,4,5,1],[3,2,4,3],[4,3,2,1]];
const limits=[[0,4,10,16,24],[0,6,12,18,24],[0,2,8,16,24]];
const weights=[[4,8,6,2],[2,5,9,4],[6,9,3,2]];
export function frequencyTrial(model:S1FrequencyModel,[step,k,c,view]:number[]){
  const products=model==="s1RowProducts",ranks=model==="s1RankBlocks",midpoint=model==="s1MidpointTotals",
    unknown=model==="s1UnknownCount",median=model==="s1MedianClass",grouped=midpoint||median;
  const edges=limits[k-1],fs=[...(grouped?weights:counts)[k-1]];
  if(products||ranks||median)fs[c-1]=step;
  if(unknown){
    if(k===3)fs.splice(0,4,3,4,step,5);
    else fs[2]=step;
  }
  const rows=fs.map((n,i)=>{
    const a=edges[i],b=edges[i+1],m=(a+b)/2;
    const x=grouped?m:points[k-1][i],pos=fs.slice(0,i).reduce((s,y)=>s+y,0);
    return {a,b,m,x,n,weight:x*n,second:x*x*n,pos,end:pos+n,obs:a+(b-a)*step/10};
  });
  const totals=moments(rows.flatMap(r=>Array<number>(r.n).fill(r.x)));
  const N=totals.n,low=Math.ceil(N/2),high=Math.floor(N/2)+1;
  const at=(rank:number)=>rows.find(r=>r.end>=rank)!.x;
  const exact=(at(low)+at(high))/2;
  const segment=rows.find(r=>r.end>=N/2)!;
  const share=(N/2-segment.pos)/segment.n;
  const cut=segment.a+(segment.b-segment.a)*share;
  const actual=moments(rows.flatMap(r=>Array<number>(r.n).fill(r.obs)));
  const diff=totals.sum-c*N;
  const status=diff===0?"Exact match":diff<0?"Below target":"Above target";
  const title=products?"Every row contributes":ranks?"Locate the central positions":midpoint?"Look inside the groups":
    unknown?"Try an integer frequency":"Interpolate the halfway level";
  const caption=midpoint?"Position · "+step*10+"% across":unknown?"Trial count · "+step:"Frequency in row "+c+" · "+step;
  const report=products?"Count "+N+". Sum "+totals.sum+". Mean ≈ "+f(totals.mean)+".":
    ranks?(low===high?"Rank "+low:"Ranks "+low+" and "+high)+". Median "+exact+".":
    midpoint?(c?"SD":"Mean")+" estimate ≈ "+f(c?totals.sd:totals.mean)+". Actual ≈ "+f(c?actual.sd:actual.mean)+".":
    unknown?"Count "+N+". Sum "+totals.sum+". "+status+".":
    "Halfway level "+N/2+". Previous count "+segment.pos+". Median ≈ "+f(cut)+".";
  const formula=products?"\\bar x=\\frac{"+totals.sum+"}{"+N+"}":
    ranks?"\\frac{"+at(low)+"+"+at(high)+"}{2}="+exact:
    midpoint?c?"\\sqrt{\\frac{"+totals.squares+"}{"+N+"}-\\left(\\frac{"+totals.sum+"}{"+N+"}\\right)^2}":"\\frac{"+totals.sum+"}{"+N+"}":
    unknown?totals.sum+"-"+c+"("+N+")="+diff:
    segment.a+"+\\frac{"+N/2+"-"+segment.pos+"}{"+segment.n+"}\\times "+(segment.b-segment.a)+"\\approx "+f(cut);
  const hint=products?"The frequency counts copies. Check the sum of the row products against the sum of the dots.":
    ranks?"Read the positions from the running total column. If two positions straddle a boundary, average their values.":
    midpoint?"Moving all observations within their classes leaves the midpoint estimates unchanged.":
    unknown?"A valid count must make the total equal to the target mean times the new size.":
    "The dashed guides meet at the halfway level. A straight segment assumes uniform spread inside the class.";
  return {step,k,c,view,products,ranks,midpoint,unknown,median,grouped,rows,edges,totals,N,low,high,exact,segment,share,cut,
    actual,diff,status,title,caption,report,formula,hint};
}
function lab(title:string,model:S1FrequencyModel,main:Activity["fields"][number],extra:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],extra,["View",0,2,1]],guide,result:v=>frequencyTrial(model,v).report};
}
export const s1FrequencyLabs:Record<S1FrequencyModel,Activity>={
  s1RowProducts:lab("Expand one row","s1RowProducts",["Frequency",0,10,1],["Row",1,4,1],[
    "Choose a row and count its copies.","Add a copy and compare both totals.","Set its frequency to zero and inspect the mean."
  ]),
  s1RankBlocks:lab("Locate the middle block","s1RankBlocks",["Frequency",0,10,1],["Row",1,4,1],[
    "Read the central rank or ranks.","Trace them back to the frequency table.","Make a central pair straddle two blocks."
  ]),
  s1MidpointTotals:lab("Use two moment columns","s1MidpointTotals",["Tenths across",1,9,1],["Use SD",0,1,1],[
    "Compare the weighted midpoint sum with the total of the hidden values.","Move the readings within their classes.","Switch to standard deviation."
  ]),
  s1UnknownCount:lab("Test a missing count","s1UnknownCount",["Third frequency",0,12,1],["Target mean",2,6,1],[
    "Compare the two totals.","Move the third frequency to make them equal.","Change the target and look for a case with no integer solution."
  ]),
  s1MedianClass:lab("Trace the median","s1MedianClass",["Frequency",1,12,1],["Row",1,4,1],[
    "Read the frequency before the median class.","Move up to the halfway level.","Change a frequency until the median reaches a class boundary."
  ])
};
export const isS1FrequencyModel=(key:string):key is S1FrequencyModel=>Object.hasOwn(s1FrequencyLabs,key);
