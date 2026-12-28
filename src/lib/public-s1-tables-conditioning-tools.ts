import type {Activity} from "./public-activities";
import {probabilityLabel as p} from "./public-s1-sample-spaces-tools";

export type S1TablesConditioningModel="s1MarginRepair"|"s1GivenGroup"|"s1RateBalance"|"s1SharedJoint"|"s1MissingCell";
const frames=[[60,24,30],[48,18,16],[40,20,12],[42,15,13]];
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
export function tablesConditioningTrial(model:S1TablesConditioningModel,[step,k,c,view]:number[]){
  const repair=model==="s1MarginRepair",given=model==="s1GivenGroup",balance=model==="s1RateBalance",
    reverse=model==="s1SharedJoint",missing=model==="s1MissingCell";
  const [size,row,col]=frames[repair||balance?k:0];
  const [base,left,top]=[[50,20,15],[60,24,18],[36,12,12],[30,12,0]][given?k:0];
  const [onlyA,onlyB]=[[3,8],[5,6],[4,5],[2,7]][missing?k:0];
  const rateB=reverse?k:2,rateA=reverse?c:3,prior=reverse?step:4;
  const x=reverse?prior*rateB*rateA:given?(top?3*c:0):step;
  const a=reverse?5*prior*rateA:given?left:missing?x+onlyA:row;
  const b=reverse?5*prior*rateB:given?top:missing?x+onlyB:col;
  const n=reverse?50*rateA:given?base:missing?x+onlyA+onlyB+c:size;
  const cells=[x,a-x,b-x,n-a-b+x],possible=cells.every(u=>u>=0);
  const matrix=[[x,a-x,a],[b-x,cells[3],n-a],[b,n-b,n]];
  const rule=repair?c:0,pick=[[0,1,2],[3],[1,2],[1],[2]][rule];
  const event=["A or B","Neither","Exactly one","A only","B only"][rule],selected=sum(pick.map(i=>cells[i]));
  const which=given?step:0,group=[[0,2],[0,1],[0,2],[2,3],[1,3],[0,1,2,3],[1,3]][which];
  const favourable=[0,0,2,2,1,0,3][which],denom=sum(group.map(i=>cells[i])),num=cells[favourable];
  const condition=["A given B","B given A","Not A given B","B given not A","A given not B","Both","Not A given not B"][which];
  const reverseRates=balance&&c===1;
  const margins=reverseRates?[b,n-b]:[a,n-a],positive=reverseRates?[x,a-x]:[x,b-x];
  const common=reverseRates?a:b,expected=a*b,observed=x*n;
  const independent=observed===expected;
  const pair=x*c,target=onlyA*onlyB;
  const required=(missing?p(target,c):p(expected,n)).replace(/\/1$/,"");
  const priorLabel=p(prior,10),bRate=p(rateB,5),aRate=p(rateA,5);
  const title=repair?"Reconstruct four counts":given?"Keep only the given group":balance?"Compare proportions":
    reverse?"Recover the other marginal":"Solve a missing count";
  const caption=repair||balance?"In both · "+x:given?condition:reverse?"P(A) · "+priorLabel:"Trial value of x · "+step;
  const report=repair?event+". Count "+selected+". Probability "+p(selected,n)+".":
    given?condition+". "+(denom?"Count "+num+" of "+denom+". Probability "+p(num,denom)+".":"Empty group. Conditional probability is not defined."):
    balance?"Joint "+p(x,n)+". Product "+p(expected,n*n)+". "+(independent?"Independent.":"Dependent."):
    reverse?"Joint "+p(x,n)+". Implied P(B) "+p(b,n)+". "+(possible?"Valid probabilities.":"Impossible table."):
    "Diagonal products "+pair+" and "+target+". Required x "+required+". "+(independent?"Independent.":"Dependent.");
  const formula=repair?"P=\\frac{"+pick.map(i=>cells[i]).join("+")+"}{"+n+"}":
    given?denom?"P=\\frac{"+num+"}{"+denom+"}":"P(B)=0":
    balance?"\\frac{"+x+"}{"+n+"}"+(independent?"=":"\\ne")+"\\frac{"+a+"}{"+n+"}\\times\\frac{"+b+"}{"+n+"}":
    reverse?"P(B)=\\frac{"+x+"}{"+n+"}\\div\\frac{"+rateA+"}{5}":
    x+"\\times"+c+(independent?"=":"\\ne")+onlyA+"\\times"+onlyB;
  const hint=repair?"Use the overlap once. Subtract it from each margin to get the two single-event counts, then find the remainder.":
    given?"Only outcomes in the indicated group can contribute. If the group is empty the conditional probability is not defined.":
    balance?"Independence requires the same proportion in both groups. Check the exact products before judging bars that look almost equal.":
    reverse?"Use the two ways to find the same intersection. Subtract the union from one. Even plausible individual probabilities can require a negative fourth cell.":
    "For counts x, u, v, w in reading order, independence gives x(x + u + v + w) = (x + u)(x + v). Cancel common terms to get xw = uv. A count must be a whole number.";
  return {repair,given,balance,reverse,missing,step,k,c,view,x,a,b,n,cells,possible,matrix,pick,event,selected,group,favourable,denom,num,
    condition,reverseRates,margins,positive,common,expected,observed,independent,pair,target,required,priorLabel,bRate,aRate,title,caption,report,formula,hint};
}
function lab(title:string,model:S1TablesConditioningModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>tablesConditioningTrial(model,v).report};
}
export const s1TablesConditioningLabs:Record<S1TablesConditioningModel,Activity>={
  s1MarginRepair:lab("Rebuild a table from its margins","s1MarginRepair",[["Both",0,12,1],["Margins",0,3,1],["Event",0,4,1]],[
    "Hold the row and column totals fixed.","Move one more person into the overlap and track all four counts.","Compare the change in the union with the change in exactly one."
  ]),
  s1GivenGroup:lab("Switch the conditioning group","s1GivenGroup",[["Target",0,6,1],["Population",0,3,1],["Overlap setting",0,3,1]],[
    "Find the group after the word given.","Reverse the condition and compare the denominators.","Try a population with nobody in B."
  ]),
  s1RateBalance:lab("Test an exact balance","s1RateBalance",[["Both",0,12,1],["Margins",0,3,1],["Reverse",0,1,1]],[
    "Align the two proportions.","Check the whole population and the product of the margins.","Swap the roles of A and B and test a near miss."
  ]),
  s1SharedJoint:lab("Link two directions of conditioning","s1SharedJoint",[["A tenths",1,9,1],["B given A fifths",1,5,1],["A given B fifths",1,5,1]],[
    "Find the intersection from A.","Keep that intersection while changing the reverse rate.","Test whether there is enough probability left outside the union."
  ]),
  s1MissingCell:lab("Make two diagonal products equal","s1MissingCell",[["Trial count",0,15,1],["Other pair",0,3,1],["Neither",2,6,1]],[
    "Move the unknown count and watch the total change.","Make the two diagonal products equal.","Find a case where no whole count works."
  ])
};
export const isS1TablesConditioningModel=(key:string):key is S1TablesConditioningModel=>Object.hasOwn(s1TablesConditioningLabs,key);
