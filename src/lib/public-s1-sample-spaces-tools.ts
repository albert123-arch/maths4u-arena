import type {Activity} from "./public-activities";

export type S1SampleSpacesModel="s1SumGrid"|"s1DieTrial"|"s1EventRegions"|"s1EventTest"|"s1SpinWeights";
export function probabilityLabel(n:number,d:number){
  if(!n)return "0";
  if(n===d)return "1";
  let x=n,y=d;
  while(y)[x,y]=[y,x%y];
  return n/x+"/"+d/x;
}
const seq=(n:number)=>Array.from({length:n},(_,i)=>i+1);
const sum=(ns:number[])=>ns.reduce((s,x)=>s+x,0);
export function dieTrial(rolls:number,sixWeight:number,batch:number){
  // A repeatable stream lets the learner extend a batch without changing its first 120 rolls.
  const counts=[0,0,0,0,0,0];
  let state=48271*batch;
  for(let i=0;i<rolls;i++){
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    counts[Math.min(5,Math.floor((5+sixWeight)*state/4294967296))]++;
  }
  return counts;
}
export function sampleSpacesTrial(model:S1SampleSpacesModel,[step,k,c,view]:number[]){
  const grid=model==="s1SumGrid",trial=model==="s1DieTrial",regions=model==="s1EventRegions",
    compare=model==="s1EventTest",spinner=model==="s1SpinWeights";
  const sides=grid?k:6,values=seq(sides),rule=grid?c:0;
  const totals=values.map(i=>values.map(j=>i+j));
  const accepts=(s:number)=>rule===0?s===step:rule===1?s>=step:s<step;
  const good=totals.flat().filter(accepts).length,all=sides*sides;
  const rolls=trial?120*step:120,bias=trial?[1,2,5][k]:1;
  const observed=trial?dieTrial(rolls,bias,c):[],expected=seq(6).map(i=>rolls*(i===6?bias:1)/(5+bias));
  const [n,a,b]=[[24,12,8],[30,12,10],[36,18,12]][regions?c:0];
  const overlap=regions?step:0,pieces=[a-overlap,overlap,b-overlap,n-a-b+overlap];
  const target=regions?k:0,regionRule=["A or B","Both","Exactly one","Neither","Not A","A alone","Not both"][target];
  const pick=[[0,1,2],[1],[0,2],[3],[2,3],[0],[0,2,3]][target];
  const kept=sum(pick.map(i=>pieces[i]));
  const count=compare?2*k:6,first=compare&&c?"Odd":"Even",second=compare?
    ["Odd","Multiple of 3","Multiple of 4","At most 2","At most 3","Even","Above the maximum","Any label"][step]:"Odd";
  const labels=seq(count).map(i=>({i,inA:i%2===(compare?c:0),
    inB:[i%2===1,i%3===0,i%4===0,i<=2,i<=3,i%2===0,false,true][compare?step:0]}));
  const na=labels.filter(v=>v.inA).length,nb=labels.filter(v=>v.inB).length,ab=labels.filter(v=>v.inA&&v.inB).length;
  const independent=na*nb===count*ab,exclusive=ab===0;
  const weights=spinner?[step,k,1]:[1,1,1],sectors=sum(weights);
  const spinRule=["Two reds","Exactly one red","Same colour","Different colours","No red","Red and blue"][spinner?c:0];
  const cells=weights.map((x,i)=>weights.map((y,j)=>{
    const red=Number(i===0)+Number(j===0);
    return {i,j,weight:x*y,hit:[red===2,red===1,i===j,i!==j,red===0,i+j===1][spinner?c:0]};
  }));
  const win=sum(cells.flat().filter(x=>x.hit).map(x=>x.weight));
  const p=probabilityLabel;
  const title=grid?"Two distinguishable dice":trial?"Compare a batch with a model":regions?"Four disjoint regions":
    compare?"Test the event relation":"Weight the nine outcomes";
  const caption=grid?["Total equal to ","Total at least ","Total below "][rule]+step:trial?"Rolls · "+rolls:
    regions?"In both · "+overlap:compare?"B · "+second:"Red sectors · "+step;
  const report=grid?"Favourable "+good+" of "+all+". Probability "+p(good,all)+".":
    trial?"Sixes "+observed[5]+" of "+rolls+". Model probability "+p(bias,5+bias)+".":
    regions?regionRule+". Count "+kept+". Probability "+p(kept,n)+".":
    compare?"Intersection "+p(ab,count)+". Product "+p(na*nb,count*count)+". "+(independent?"Independent.":"Dependent.")+(exclusive?" Mutually exclusive.":" Can occur together."):
    spinRule+". Weight "+win+" of "+sectors**2+". Probability "+p(win,sectors**2)+".";
  const formula=grid?"P=\\frac{"+good+"}{"+sides+"^2}":trial?"\\hat{p}=\\frac{"+observed[5]+"}{"+rolls+"},\\quad p=\\frac{"+bias+"}{"+(5+bias)+"}":
    regions?"P=\\frac{"+pick.map(i=>pieces[i]).join("+")+"}{"+n+"}":
    compare?"\\frac{"+ab+"}{"+count+"}"+(independent?"=":"\\ne")+"\\frac{"+na+"}{"+count+"}\\times\\frac{"+nb+"}{"+count+"}":
    "P=\\frac{"+win+"}{"+sectors+"^2}";
  const hint=grid?"Each ordered pair is equally likely. Count cells rather than possible totals. A total near the middle can be made in more ways.":
    trial?"Faces 1 to 5 have one weight each. Face 6 has the weight shown. A model gives expected frequencies, and repeated batches fluctuate around them.":
    regions?"Fill the intersection first, subtract it from both event counts and find the remainder outside the union.":
    compare?"No common outcome means mutual exclusion. Independence requires the probability of the intersection to equal the product, even if one probability is zero.":
    "The two spins are independent. Multiply sector counts along each ordered colour pair. Add the weights of the chosen cells and divide by the total number of ordered sector pairs.";
  return {grid,trial,regions,compare,spinner,step,k,c,view,sides,values,rule,totals,accepts,good,all,rolls,bias,observed,expected,n,a,b,
    overlap,pieces,regionRule,pick,kept,count,first,second,labels,na,nb,ab,independent,exclusive,weights,sectors,spinRule,cells,win,title,caption,report,formula,hint};
}
function lab(title:string,model:S1SampleSpacesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>sampleSpacesTrial(model,v).report};
}
export const s1SampleSpacesLabs:Record<S1SampleSpacesModel,Activity>={
  s1SumGrid:lab("Trace totals in a grid","s1SumGrid",[["Total",2,12,1],["Faces per die",4,6,1],["Comparison",0,2,1]],[
    "Find a total with just one ordered outcome.","Move the target to the middle.","Change to a range of totals and find its complement."
  ]),
  s1DieTrial:lab("Roll a model die","s1DieTrial",[["Batches of 120",1,5,1],["Bias setting",0,2,1],["Sample",1,12,1]],[
    "Compare the first 120 rolls with the model.","Extend the same sample to 600 rolls.","Change the weight of a six and repeat with new samples."
  ]),
  s1EventRegions:lab("Combine events without duplication","s1EventRegions",[["Intersection",0,8,1],["Event",0,6,1],["Population",0,2,1]],[
    "Keep the two event counts fixed.","Change their overlap and watch the outside count.","Compare inclusive or, exactly one and neither."
  ]),
  s1EventTest:lab("Test independence and exclusion","s1EventTest",[["Event B",0,7,1],["Half the labels",3,6,1],["Odd A",0,1,1]],[
    "Read the shared outcomes.","Compare the intersection with the product of the two probabilities.","Test an impossible event before making a general claim."
  ]),
  s1SpinWeights:lab("Compare colour and sector pairs","s1SpinWeights",[["Red sectors",1,4,1],["Blue sectors",1,4,1],["Event",0,5,1]],[
    "Start with one sector of each colour.","Add extra red sectors and compare the weights.","Find the probability of matching colours and its complement."
  ])
};
export const isS1SampleSpacesModel=(key:string):key is S1SampleSpacesModel=>Object.hasOwn(s1SampleSpacesLabs,key);
