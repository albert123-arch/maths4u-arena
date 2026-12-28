import type {Activity} from "./public-activities";
import {choose} from "./public-s1-distinct-arrangements-tools";
import {binomialRow} from "./public-s1-binomial-models-tools";
import {ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1SuccessSequencesModel="s1FinishIndex"|"s1TwoTimes"|"s1MeetingClocks"|"s1FiniteBag"|"s1StopRace";
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
const histories=["SS","FF","SFS","SFF","FSS","FSF"];
export function successSequencesTrial(model:S1SuccessSequencesModel,[step,k,c,view]:number[]){
  const finish=model==="s1FinishIndex",both=model==="s1TwoTimes",clocks=model==="s1MeetingClocks",
    bag=model==="s1FiniteBag",race=model==="s1StopRace";
  const time=finish?step:both?k:4,rank=finish?c+2:2,a=finish?k:both?c:2;
  const prior=binomialRow(time-1,a,4),current=binomialRow(time,a,4);
  const ways=choose(time-1,rank-1),on=(prior.weights[rank-1]??0)*a,by=sum(current.weights.slice(rank));
  const first=both?step:1,possible=first<time,one=possible?a**2*(4-a)**(time-2):0;
  const m=clocks?step:2,pa=clocks?k:2,pb=clocks?c:1;
  const waits=(v:number)=>Array.from({length:m},(_,i)=>v*(4-v)**i*4**(m-1-i));
  const left=waits(pa),right=waits(pb),cells=left.map(u=>right.map(v=>u*v));
  const equal=sum(cells.map((row,i)=>row[i])),inside=sum(left)*sum(right),den=16**m;
  const marks=bag?k:2,draw=bag?step:1,replace=bag&&c===1;
  const slots=Array.from({length:6},(_,i)=>choose(5-i,marks-1));
  const sets=choose(6,marks),average=p(sum(slots.map((w,i)=>w*(i+1))),sets);
  const next=replace?p(marks,6):draw<=7-marks?p(marks,7-draw):"unreachable";
  const point=replace?p((6-marks)**(draw-1)*marks,6**draw):p(slots[draw-1],sets);
  const wins=race?step:4;
  const paths=histories.map(s=>{
    const win=s.endsWith("S"),success=s.split("S").length-1;
    const w=wins**success*(8-wins)**(s.length-success)*8**(3-s.length);
    const keep=!race||((k===0||win===(k===1))&&(c===0||s.length===c+1));
    return {s,w,win,keep};
  });
  const selected=sum(paths.filter(v=>v.keep).map(v=>v.w));
  const winWeight=sum(paths.filter(v=>v.win).map(v=>v.w)),expected=p(sum(paths.map(v=>v.w*v.s.length)),512);
  const title=finish?"Fix the last trial":both?"Specify both successes":clocks?"Two independent clocks":
    bag?"First mark in a bag":"First to two";
  const caption=finish?"Final trial · "+step:both?"First success · "+step:clocks?"Deadline · "+step:
    bag?"Draw number · "+step:"Chance of S · "+p(step,8);
  const report=finish?"On trial "+time+" · "+p(on,current.total)+". By then "+p(by,current.total)+".":
    both?"Pair probability "+p(one,current.total)+". Given second time "+p(one,on)+".":
    clocks?"Tie by deadline "+p(equal,den)+". Both finish "+p(inside,den)+". Conditional tie "+p(equal,inside)+".":
    bag?"Next chance "+next+". First here "+point+". Mean "+(replace?p(6,marks):average)+".":
    "Selected "+p(selected,512)+". Win "+p(winWeight,512)+". Mean length "+expected+".";
  const formula=finish?"P(S_{"+rank+"}="+time+")=\\frac{"+on+"}{"+current.total+"}":
    both?"P(S_1="+first+"\\mid S_2="+time+")=\\frac{"+one+"}{"+on+"}":
    clocks?"P(A=B\\mid A,B\\le "+m+")=\\frac{"+equal+"}{"+inside+"}":
    bag?replace?"P(T="+draw+")=\\left(\\frac{"+(6-marks)+"}{6}\\right)^{"+(draw-1)+"}\\frac{"+marks+"}{6}":
    "P(T="+draw+")=\\frac{"+slots[draw-1]+"}{"+sets+"}":
    "P(\\text{selection})=\\frac{"+selected+"}{512}";
  const hint=finish?"S with subscript j is the trial of success number j. Leave one success for the last trial. For the cumulative event simply count at least j successes by the deadline.":
    both?"Specifying both positions leaves no free order before the second success. Given its time, all earlier positions for the first success have equal weight.":
    clocks?"A and B record the first successes. A tie is on the diagonal. Conditioning on both finishing by the deadline restricts the denominator to the entire grid.":
    bag?replace?"After replacement every independent draw starts with all six items. The mean wait is the reciprocal of the success probability.":
    "Without replacement the mark positions form equally likely subsets. Fix the first mark and place every other mark strictly later.":
    "Each row is a complete history. SS and FF terminate after two trials. Only the two mixed prefixes can reach trial three. Win means two successes first.";
  return {finish,both,clocks,bag,race,step,k,c,view,time,rank,a,ways,prior,current,on,by,first,possible,one,m,pa,pb,cells,equal,inside,den,
    marks,draw,replace,slots,sets,average,next,point,paths,selected,winWeight,expected,title,caption,report,formula,hint};
}
function lab(title:string,model:S1SuccessSequencesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>successSequencesTrial(model,v).report};
}
export const s1SuccessSequencesLabs:Record<S1SuccessSequencesModel,Activity>={
  s1FinishIndex:lab("Fix the last success","s1FinishIndex",[["Trial",2,7,1],["Success quarters",1,3,1],["Third success",0,1,1]],[
    "Choose the success number and the final trial.","Compare the earlier count with the fixed final outcome.","Compare the exact time with completion by that time."
  ]),
  s1TwoTimes:lab("Pin both positions","s1TwoTimes",[["First",1,6,1],["Second",2,6,1],["Success quarters",1,3,1]],[
    "Choose the time of the second success.","Move the first success and watch for impossible pairs.","Compare the joint probability with a conditional one."
  ]),
  s1MeetingClocks:lab("Meet before a deadline","s1MeetingClocks",[["Deadline",1,4,1],["A quarters",1,3,1],["B quarters",1,3,1]],[
    "Set two independent success chances.","Count ties up to the chosen deadline.","Condition on both clocks finishing within the grid."
  ]),
  s1FiniteBag:lab("Return or remove","s1FiniteBag",[["Draw",1,6,1],["Marks",1,5,1],["Replace",0,1,1]],[
    "Place marks among six positions.","Compare later chances after unmarked draws.","Return each item instead and compare the two means."
  ]),
  s1StopRace:lab("End a race immediately","s1StopRace",[["Success eighths",1,7,1],["Winner",0,2,1],["Length",0,2,1]],[
    "Read every history until two successes or two failures.","Filter by winner and then duration.","Add the retained probabilities and check the mean length of the full race."
  ])
};
export const isS1SuccessSequencesModel=(key:string):key is S1SuccessSequencesModel=>Object.hasOwn(s1SuccessSequencesLabs,key);
