import type {Activity} from "./public-activities";
import {arrangements as fact,choose} from "./public-s1-distinct-arrangements-tools";

export type S1RepeatedObjectsModel="s1VisibleRows"|"s1PairTable"|"s1SeparateGaps"|"s1CounterRuns"|"s1JoinedEvents";
export function repeatedObjectsTrial(model:S1RepeatedObjectsModel,[step,k,c,view]:number[]){
  const visible=model==="s1VisibleRows",pairs=model==="s1PairTable",gaps=model==="s1SeparateGaps",
    runs=model==="s1CounterRuns",shared=model==="s1JoinedEvents";
  const a=visible?step:2,b=visible?k:2;
  const left=visible&&c?"A":"",right=visible&&c>1?c===2?"A":"B":"";
  const remainingA=a-left.length-Number(right==="A"),remainingB=b-Number(right==="B");
  const feasible=remainingA>=0;
  const free=remainingA+remainingB+2,labelled=fact(free);
  const divisor=feasible?fact(remainingA)*fact(remainingB):0;
  const patterns=feasible?labelled/divisor:0;
  const example=feasible?left+"A".repeat(remainingA)+"CD"+"B".repeat(remainingB)+right:"";
  const p=pairs?k+4:6,mult=pairs?2**c:1;
  const total=mult*fact(p)/4,single=mult*fact(p-1)/2,both=mult*fact(p-2);
  const parts=[total-2*single+both,single-both,single-both,both];
  const events=["Neither pair","First only","Second only","Both pairs","At least one pair","Exactly one pair","First joined"];
  const selected=[[0],[1],[2],[3],[1,2,3],[1,2],[1,3]][pairs?step:0];
  const pairCount=selected.reduce((n,i)=>n+parts[i],0);
  const internal=(gaps&&(c===1||c===4))||(runs&&c%2===1),distinct=gaps&&c>=3;
  const skipStart=internal||(gaps&&c===2);
  const available=Array.from({length:k+1},(_,i)=>i).filter(x=>(x>0||!skipStart)&&(x<k||!internal));
  const g=available.length,m=runs?(c<2?3:4):gaps?step:2,used=runs||gaps?step:1;
  const ways=choose(g,used),lengths=runs?choose(m-1,used-1):distinct?fact(m):1;
  const gapCount=fact(k)*ways*lengths;
  const layout=Array.from({length:k+1},(_,x)=>{
    const pos=available.indexOf(x);
    return !gapCount||pos<0||pos>=used?0:pos===0?1+m-used:1;
  });
  const n=shared?k:5,hits=(c?1:2)*fact(n-1),overlap=c===2?0:(c?1:2)*fact(n-2);
  const slices=[fact(n)-2*hits+overlap,2*(hits-overlap),overlap];
  const joined=[...slices,slices[1]+slices[2]][shared?step:0];
  const rule=["A next to B and B next to C","AB and BC in that order","AB and CB in that order"][c%3];
  const target=["Neither","Exactly one","Both","At least one"][shared?step:0];
  const title=visible?"Count visible strings":pairs?"Two separate pairs":gaps?"Choose distinct gaps":runs?"Split counters into runs":"When pairs share a person";
  const caption=visible?"Copies of A · "+a:pairs?events[step]:gaps?"Special counters · "+m:runs?"Number of runs · "+used:target;
  const report=visible?feasible?"Free places "+free+". Labelled "+labelled+". Visible "+patterns+".":"Too few A tiles. Count 0.":
    pairs?events[step]+". Count "+pairCount+".":
    gaps?"Gaps "+g+". Gap sets "+ways+". Total "+gapCount+".":
    runs?"Gaps "+g+". Run patterns "+lengths+". Total "+gapCount+".":
    "Each event "+hits+". Both "+overlap+"."+(step===2?"":" "+target+" "+joined+".");
  const formula=visible?feasible?"\\frac{"+free+"!}{"+remainingA+"!"+remainingB+"!}="+patterns:"1<2":
    pairs?selected.map(i=>parts[i]).join("+")+"="+pairCount:
    shared?[""+fact(n)+"-2("+hits+")+"+overlap,"2("+hits+"-"+overlap+")",""+overlap,"2("+hits+")-"+overlap][step]+"="+joined:
    !gapCount?"0\\text{ feasible placements}":k+"!\\binom{"+g+"}{"+used+"}"+(runs?"\\binom{"+(m-1)+"}{"+(used-1)+"}":distinct?"\\times "+m+"!":"")+"="+gapCount;
  const hint=visible?"Remove the fixed letters before giving temporary labels to the rest. Divide by the number of ways to swap equal free letters.":
    pairs?"The four cells do not overlap. A block of two identical tiles admits one order. A block of two different tiles admits two.":
    gaps?"Arrange the ordinary pieces once. Choose gaps, using at most one counter in each. Only distinct counters need an ordering factor.":
    runs?"Each occupied gap contains one run. Split the counters into positive run lengths by choosing cuts between consecutive counters.":
    "The two events overlap only if B can satisfy both neighbour rules at once. To count exactly one event remove the overlap from each event.";
  return {visible,pairs,gaps,runs,shared,step,k,c,view,a,b,left,right,remainingA,remainingB,feasible,free,labelled,divisor,patterns,
    example,p,mult,total,single,both,parts,events,selected,pairCount,internal,distinct,skipStart,available,g,m,used,ways,lengths,gapCount,
    layout,n,hits,overlap,slices,joined,rule,target,title,caption,report,formula,hint};
}
function lab(title:string,model:S1RepeatedObjectsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>repeatedObjectsTrial(model,v).report};
}
export const s1RepeatedObjectsLabs:Record<S1RepeatedObjectsModel,Activity>={
  s1VisibleRows:lab("Remove temporary labels","s1VisibleRows",[["Copies of A",1,4,1],["Copies of B",1,3,1],["Fixed ends",0,3,1]],[
    "Start with no fixed ends.","Reserve one A at the start.","Try reserving both ends when only one A is available."
  ]),
  s1PairTable:lab("Separate four cases","s1PairTable",[["Event",0,6,1],["Other tiles",1,4,1],["Distinct pairs",0,2,1]],[
    "Read the four disjoint counts.","Compare exactly one pair with at least one.","Replace equal tiles by distinct partners and inspect the factors."
  ]),
  s1SeparateGaps:lab("Separate special counters","s1SeparateGaps",[["Counters",0,6,1],["Ordinary pieces",2,5,1],["Rule",0,4,1]],[
    "Count the gaps including both ends.","Block one or both end gaps.","Give the special counters different labels and compare the count."
  ]),
  s1CounterRuns:lab("Make exactly one pair","s1CounterRuns",[["Runs",1,4,1],["Ordinary pieces",2,5,1],["Counter rule",0,3,1]],[
    "Start with three identical counters in one run.","Split the triple into two runs and compare their possible lengths.","Repeat with four counters and try to isolate a single pair."
  ]),
  s1JoinedEvents:lab("Check a shared member","s1JoinedEvents",[["Event",0,3,1],["People",4,8,1],["Direction",0,2,1]],[
    "Find all ways B can touch A and C.","Require each pair to be read in order.","Try to give B two different immediate predecessors."
  ])
};
export const isS1RepeatedObjectsModel=(key:string):key is S1RepeatedObjectsModel=>Object.hasOwn(s1RepeatedObjectsLabs,key);
