import type {Activity} from "./public-activities";
import {probabilityLabel as p} from "./public-s1-sample-spaces-tools";

export type S1TreeMixturesModel="s1SourceTree"|"s1SourceUpdate"|"s1MixtureScale"|"s1SharedSource"|"s1SecondChance";
export function treeMixturesTrial(model:S1TreeMixturesModel,[step,k,c,view]:number[]){
  const tree=model==="s1SourceTree",update=model==="s1SourceUpdate",scale=model==="s1MixtureScale",
    shared=model==="s1SharedSource",retry=model==="s1SecondChance";
  const den=update||scale?10:5,prior=step;
  const [a,b]=scale?[[8,3],[2,7],[6,6],[9,1]][k]:retry?[[4,2],[2,3],[1,4],[3,3]][k]:[k,c];
  const leaves=[prior*a,prior*(den-a),(den-prior)*b,(den-prior)*(den-b)];
  const base=den**2,hit=leaves[0]+leaves[2],miss=base-hit;
  const conditional=(v:number,total:number)=>total?p(v,total):"not defined";
  const givenS=conditional(leaves[0],hit),givenF=conditional(leaves[1],miss);
  const target=scale?[45,50,60,70,90,34][c]:50;
  const feasible=Math.min(a,b)*10<=target&&target<=Math.max(a,b)*10;
  const required=!feasible?"Impossible":a===b?"Any share":p(Math.abs(target-10*b),Math.abs(10*(a-b)));
  const twice=prior*a*a+(den-prior)*b*b,product=hit*hit,excess=den*twice-product;
  const repeat=retry?c:0,now=hit*den,rescue=miss*repeat,final=now+rescue;
  const pass=retry?[leaves[0]*den,leaves[1]*repeat,leaves[2]*den,leaves[3]*repeat]:[];
  const title=tree?"Weight each route":update?"Update the source after a signal":scale?"Find a mixture that fits":
    shared?"Keep or redraw the source":"Stop at the first pass";
  const caption="Share from A · "+p(prior,den);
  const report=tree?"Success "+p(hit,base)+". Failure "+p(miss,base)+".":
    update?"A given S "+givenS+". A given F "+givenF+".":
    scale?"Success "+hit+"%. Target "+target+"%. Required A share · "+required+".":
    shared?"Same source "+p(twice,125)+". Fresh choices "+p(product,625)+". Gap "+p(excess,625)+".":
    "Pass "+p(final,125)+". Retry given pass "+conditional(rescue,final)+".";
  const formula=tree?"P(S)=\\frac{"+leaves[0]+"+"+leaves[2]+"}{25}":
    update?hit?"P(A\\mid S)=\\frac{"+leaves[0]+"}{"+hit+"}":"P(S)=0":
    scale?"\\frac{"+a+"}{10}x+\\frac{"+b+"}{10}(1-x)=\\frac{"+target+"}{100}":
    shared?"\\frac{"+twice+"}{125}-\\left(\\frac{"+hit+"}{25}\\right)^2=\\frac{"+excess+"}{625}":
    "P(\\text{pass})=\\frac{"+now+"+"+rescue+"}{125}";
  const hint=tree?"First find the source, then follow the conditional branch. Add the two leaves marked S, including each source weight exactly once.":
    update?"Each square is one probability unit in a hundred. Restrict the denominator to the observed signal. If it has no squares the conditional cannot be calculated.":
    scale?"Let x be the share from A. A mixture lies between its two source rates. Equal rates give a constant total. The exact share can lie between slider positions.":
    shared?"Given one source the two attempts are independent. Square each source rate before weighting. Two independent fresh choices instead give the square of the overall rate.":
    "Only first failures get a retry. For each source multiply the failure branch by the retry pass chance. Add these rescued paths to the immediate passes.";
  return {tree,update,scale,shared,retry,step,k,c,view,prior,a,b,den,leaves,base,hit,miss,givenS,givenF,target,feasible,required,
    twice,product,excess,repeat,now,rescue,final,pass,title,caption,report,formula,hint};
}
function lab(title:string,model:S1TreeMixturesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>treeMixturesTrial(model,v).report};
}
const fifths:Activity["fields"]=[["A fifths",1,4,1],["S in A fifths",0,5,1],["S in B fifths",0,5,1]];
export const s1TreeMixturesLabs:Record<S1TreeMixturesModel,Activity>={
  s1SourceTree:lab("Trace a two-source tree","s1SourceTree",fifths,[
    "Read the source shares first.","Change a branch and watch its complement.","Reconcile the four paths before selecting successes."
  ]),
  s1SourceUpdate:lab("Restrict a hundred squares","s1SourceUpdate",[["A tenths",1,9,1],["S in A tenths",0,10,1],["S in B tenths",0,10,1]],[
    "Count all marked squares and the marked ones in A.","Change the prior share without changing either rate.","Try identical rates, then an impossible observation."
  ]),
  s1MixtureScale:lab("Recover a source share","s1MixtureScale",[["A tenths",0,10,1],["Rate pair",0,3,1],["Target",0,5,1]],[
    "Find the two endpoint rates.","Move the mixture towards the target.","Compare a unique answer, no solution and a constant rate."
  ]),
  s1SharedSource:lab("Compare two sampling rules","s1SharedSource",fifths,[
    "Compare two successes with a single source and with a fresh choice each time.","Set the two rates equal.","Change the source share and predict when the difference grows."
  ]),
  s1SecondChance:lab("Allow one retry on failure","s1SecondChance",[["A fifths",1,4,1],["First rates",0,3,1],["Retry fifths",0,5,1]],[
    "Track immediate passes through A and B.","Apply the retry rate only to failures.","Find the proportion of all passes that required the retry."
  ])
};
export const isS1TreeMixturesModel=(key:string):key is S1TreeMixturesModel=>Object.hasOwn(s1TreeMixturesLabs,key);
