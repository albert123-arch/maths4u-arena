import type {Activity} from "./public-activities";
import {arrangements as fact,choose} from "./public-s1-distinct-arrangements-tools";

export type S1MixedCountingModel="s1NamedProgramme"|"s1TileWeights"|"s1ConditionRow"|"s1CompletePairs"|"s1MarkedPair";
function ratio(n:number,d:number){
  let a=n,b=d;
  while(b)[a,b]=[b,a%b];
  return n===d?"1":!n?"0":n/a+"/"+d/a;
}
const sum=(values:number[])=>values.reduce((s,x)=>s+x,0);
function paired(p:number,r:number,j:number){
  const singles=r-2*j;
  return singles<0?0:choose(p,j)*choose(p-j,singles)*2**singles;
}
export function mixedCountingTrial(model:S1MixedCountingModel,[step,k,c,view]:number[]){
  const programme=model==="s1NamedProgramme",tiles=model==="s1TileWeights",row=model==="s1ConditionRow",
    pairs=model==="s1CompletePairs",marked=model==="s1MarkedPair";
  const r=programme?step:3,rule=programme?c:0;
  const limit=["First if selected","Either end if selected","Cannot open","Required at an end","All positions open"][rule];
  const permitted=[1,2,r-1,2,r][rule];
  const without=rule===3?0:fact(k-1,r),withName=permitted*fact(k-1,r-1),programmes=without+withName;
  const a=tiles?k:2,b=tiles?c:2;
  const labels=["AA","AB","AC","BB","BC"];
  const counts=[choose(a,2),a*b,a,choose(b,2),b];
  const selected=tiles?[[0],[1],[2],[3],[4],[1,2,4],[0,1,2]][step]:[0];
  const physical=sum(counts),visible=counts.filter(Boolean).length;
  const weight=sum(selected.map(i=>counts[i])),hits=selected.filter(i=>counts[i]).length;
  const tileRule=tiles?[...labels,"Different letters","At least one A"][step]:"";
  const both=2*fact(k-2),one=2*fact(k-1)-both;
  const cases=[fact(k)-2*one-both,one,one,both];
  const condition=row?["All rows","At least one neighbour","A next to B","Not both neighbours"][c]:"";
  const possible=row?[[0,1,2,3],[1,2,3],[1,3],[0,1,2]][c]:[0];
  const wanted=row?[[0],[1],[2],[3],[1,2],[1,2,3]][step]:[0];
  const event=row?["Neither","A alone","C alone","Both","Exactly one","At least one"][step]:"";
  const size=pairs?c:4,j=pairs?step:1,singles=size-2*j;
  const ways=[0,1,2].map(x=>paired(k,size,x));
  const info=marked?["All groups","At least one of A and B","Some complete pair","Just one complete pair","No complete pair"][step]:"";
  const matrix=[0,1,2].map(q=>[0,1,2].map(x=>{
    const y=x-Number(q===2);
    const count=y<0?0:choose(2,q)*paired(k-1,4-q,y);
    const allowed=marked&&[true,q>=1,x>=1,x===1,x===0][step];
    return {x,q,count,allowed};
  }));
  const cells=matrix.flat().filter(cell=>cell.allowed);
  const numerator=marked?sum(cells.filter(cell=>cell.q===c).map(cell=>cell.count)):
    pairs?ways[j]:row?sum(possible.filter(i=>wanted.includes(i)).map(i=>cases[i])):weight;
  const denominator=marked?sum(cells.map(cell=>cell.count)):pairs?choose(2*k,size):row?sum(possible.map(i=>cases[i])):physical;
  const fraction=ratio(numerator,denominator);
  const title=programme?"Choose talks and set the order":tiles?"Weigh the letter patterns":row?"Restrict the row count":
    pairs?"Count complete pairs":"Follow one marked pair";
  const caption=programme?"Talks selected · "+r:tiles?"Pattern · "+tileRule:row?"Beside B · "+event:pairs?"Complete pairs · "+j:info;
  const report=programme?"Without A "+without+". With A "+withName+". Total "+programmes+".":
    tiles?"Physical probability "+fraction+". Uniform patterns "+ratio(hits,visible)+".":
    "Favourable "+numerator+". Eligible "+denominator+". Probability "+fraction+".";
  const formula=programme?without+"+"+permitted+"\\times "+fact(k-1,r-1)+"="+programmes:
    tiles?"\\frac{"+weight+"}{"+physical+"}\\quad\\text{and}\\quad\\frac{"+hits+"}{"+visible+"}":
    pairs?numerator?"\\binom{"+k+"}{"+j+"}\\binom{"+(k-j)+"}{"+singles+"}2^{"+singles+"}="+numerator:"0\\text{ possible groups}":
    "P=\\frac{"+numerator+"}{"+denominator+"}";
  const hint=programme?"Count programmes omitting A separately. When A is present, choose its place and arrange the remaining talks without repetition.":
    tiles?"The physical draw chooses two individual tiles uniformly without replacement. For the comparison, choose uniformly from the visible patterns that can occur.":
    row?"Only neighbours A and C matter. The four cases are disjoint. The information fixes the denominator. Count favourable rows only among those retained.":
    pairs?"Choose the complete pairs. Pick the remaining pair labels from different unused pairs, then choose one member from each of those.":
    "Four people are chosen. A and B form a designated pair. When both are present they contribute one complete pair to the column total. Count only the cells kept by the information.";
  return {programme,tiles,row,pairs,marked,step,k,c,view,r,rule,limit,permitted,without,withName,programmes,a,b,labels,counts,selected,
    physical,visible,weight,hits,tileRule,both,one,cases,condition,possible,wanted,event,size,j,singles,ways,info,matrix,cells,
    numerator,denominator,fraction,title,caption,report,formula,hint};
}
function lab(title:string,model:S1MixedCountingModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>mixedCountingTrial(model,v).report};
}
export const s1MixedCountingLabs:Record<S1MixedCountingModel,Activity>={
  s1NamedProgramme:lab("Select and order","s1NamedProgramme",[["Programme length",2,5,1],["Available talks",5,8,1],["Rule for A",0,4,1]],[
    "Compare programmes with A and without A.","Restrict A to either end.","Make A compulsory and compare the count."
  ]),
  s1TileWeights:lab("Compare two random experiments","s1TileWeights",[["Pattern index",0,6,1],["Copies of A",2,4,1],["Copies of B",1,3,1]],[
    "Compare two individual pattern weights.","Make one pattern impossible.","Compare a uniform physical draw with a uniform choice of possible patterns."
  ]),
  s1ConditionRow:lab("Change the denominator","s1ConditionRow",[["Target event",0,5,1],["People",4,8,1],["Given information",0,3,1]],[
    "Locate the two individual adjacency events.","Keep rows where at least one occurs.","Test exactly one and both using the reduced denominator."
  ]),
  s1CompletePairs:lab("Choose pairs and singles","s1CompletePairs",[["Complete pairs",0,2,1],["Available pairs",3,6,1],["Group size",3,5,1]],[
    "Start with all singles.","Choose one complete pair and keep singles in separate pairs.","Check the sum of the three cases."
  ]),
  s1MarkedPair:lab("Condition on complete pairs","s1MarkedPair",[["Condition",0,4,1],["Available pairs",4,6,1],["Members of AB",0,2,1]],[
    "Choose four people from the given pairs.","Keep only groups containing a complete pair.","Test whether A and B form that pair."
  ])
};
export const isS1MixedCountingModel=(key:string):key is S1MixedCountingModel=>Object.hasOwn(s1MixedCountingLabs,key);
