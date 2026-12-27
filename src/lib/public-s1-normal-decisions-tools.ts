import type {Activity} from "./public-activities";
import {normalCdf,normalQuantile} from "./s1-normal-model";
import {tableEntry} from "./public-s1-normal-tables-tools";

export type S1NormalDecisionsModel="s1BatchInverse"|"s1ConditionalBound"|"s1RealLimit"|"s1SourceChoice"|"s1NextHit"|"s1CriticalCount";
const targets=[.125,.19,.216,.25,.271,.343,.36,.4096,.488,.49,.512,.64,.6561,.729,.81,.9025,.95];
const limits=[[65,4,1,.05],[56,8,1,.1],[56,10,2,.19],[60,5,3,.271],[50,4,2,.1],[48,5,4,.05],[56,6,3,.2]];
const weights=[[.2,.6],[.1587,.5],[.1,.3],[.15,.55]];
const goals=[[.2,.9],[.25,.95],[.15,.95],[.1,.9],[.5,.99],[.1587,.9],[.3085,.95]];
const counts=[[100,.5,.1],[64,.5,.05],[100,.2,.1],[100,.8,.05],[36,.5,.025],[100,.5,.025],[100,.2,.131]];
const four=(a:number)=>(Math.round(a*1e4+1e-10)/1e4).toFixed(4);

function recover(conditional:boolean,step:number,index:number,anyHigh:boolean,scale:number){
  const given=index/2;
  const target=conditional?step/20:targets[step-1];
  const retained=conditional?tableEntry(-given):1;
  const left=conditional?1-retained*target:(anyHigh?1-target:target)**(1/index);
  const mean=scale===2?60:56,sd=scale===2?5:10,scoreOnly=conditional||scale===0;
  const z=normalQuantile(left),x=mean+sd*z;
  const title=conditional?"Among scores above "+given:anyHigh?"At least one high":"All below";
  const caption=conditional?"Fraction retained above cut = "+target:"Batch probability = "+target;
  const report="Single left area ≈ "+(conditional?Number(left.toFixed(6)):four(left))+". z ≈ "+z.toFixed(3)+"."+(scoreOnly?"":" Cut ≈ "+x.toFixed(2)+".");
  return {kind:"inverse" as const,conditional,anyHigh,given,target,retained,left,z,x,mean,sd,scoreOnly,title,caption,report,
    high:conditional?19:targets.length,
    hint:conditional?"Multiply the given tail area by the required fraction. Subtract from one before using the inverse.":
      "Find the probability that all are below the cut. Take the root for one reading before looking up the score."};
}

function mixture(step:number,index:number,n:number){
  const w=step/20,[a,b]=weights[index-1];
  const one=w*a+(1-w)*b;
  const fresh=1-(1-one)**n;
  const shared=w*(1-(1-a)**n)+(1-w)*(1-(1-b)**n);
  const report="Single rate "+four(one)+". Fresh ≈ "+four(fresh)+". Shared ≈ "+four(shared)+".";
  return {kind:"mixture" as const,w,a,b,n,one,fresh,shared,report,count:weights.length,high:20,
    title:"At least one hit in "+n+" trials",caption:"Share from A = "+5*step+"%",
    hint:"With fresh choices mix the rates first. With a shared source calculate each batch probability first and then weight the results."};
}

function attempts(step:number,index:number){
  const [p,target]=goals[index-1];
  const probabilities=Array.from({length:26},(_,n)=>1-(1-p)**n);
  const value=probabilities[step],first=probabilities.findIndex(v=>v>=target);
  const report="Chance ≈ "+four(value)+". "+(value>=target?"Target met.":"Below target.")+" First qualifying n = "+first+".";
  return {kind:"attempts" as const,p,target,probabilities,value,first,report,high:25,count:goals.length,
    title:"At least one hit · p = "+p,caption:"Number of trials = "+step,
    hint:"Use one minus the probability of no hits. Check the previous integer to establish the minimum."};
}

function threshold(critical:boolean,step:number,index:number,lower:boolean){
  const [n,p,alpha]=counts[critical?index-1:0];
  const [mean,sd,size,target]=critical?[Math.round(n*p),Math.sqrt(n*p*(1-p)),1,alpha]:limits[index-1];
  const sign=lower?-1:1;
  const cutoff=mean+sign*step;
  const edge=cutoff-(critical ? .5 : 0)*sign;
  const z=(edge-mean)/sd;
  const probability=lower?normalCdf(z):1-normalCdf(z)**size;
  const distance=sd*normalQuantile((1-target)**(1/size))+(critical ? .5 : 0);
  const best=mean+sign*Math.ceil(distance);
  const event=critical?"X "+(lower?"≤ ":"≥ ")+cutoff:"Largest reading > "+cutoff;
  const report=(critical?"Edge "+edge+". Approximate":"Batch")+" risk ≈ "+four(probability)+". "+
    (probability<=target?"Within limit.":"Too high.")+" "+(lower?"Greatest":"Least")+" k = "+best+".";
  return {kind:"threshold" as const,critical,n,p,mean,sd,size,target,lower,cutoff,edge,z,probability,best,event,report,
    title:event,caption:"Allowed probability ≤ "+target,high:critical?11:13,count:critical?counts.length:limits.length,
    hint:critical?"Use the included bar's outer edge towards the centre. Test the neighbouring integer using the corrected normal model.":
      "Turn the batch limit into a left area for one reading. A whole-number cutoff must still meet the limit after rounding."};
}

export function decisionTrial(model:S1NormalDecisionsModel,values:number[]){
  const [step,index,mode]=values,view=values.at(-1)!;
  const data=model==="s1BatchInverse"||model==="s1ConditionalBound"?recover(model==="s1ConditionalBound",step,index,model==="s1BatchInverse"&&mode===1,values[3]??0):
    model==="s1SourceChoice"?mixture(step,index,mode):model==="s1NextHit"?attempts(step,index):
    threshold(model==="s1CriticalCount",step,index,model==="s1CriticalCount"&&mode===1);
  return {...data,step,index,mode,view};
}

function lab(model:S1NormalDecisionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>decisionTrial(model,v).report};
}
export const s1NormalDecisionsLabs:Record<S1NormalDecisionsModel,Activity>={
  s1BatchInverse:lab("s1BatchInverse","Undo a batch probability",[["Target number",1,targets.length,1],["Readings",2,5,1],["At least one high",0,1,1],["Scale",0,2,1]],[
    "Choose the batch event and its probability.","Change the number of readings while keeping that probability fixed.","Explain why the single left area changes."
  ]),
  s1ConditionalBound:lab("s1ConditionalBound","Find a cut within a tail",[["Fraction in 5% steps",1,19,1],["Given limit in halves",-2,2,1]],[
    "Read the lower boundary of the retained tail.","Choose the fraction of that tail to keep.","Explain how to convert it into a cumulative area."
  ]),
  s1RealLimit:lab("s1RealLimit","Choose a whole-number limit",[["Cut above mean",1,13,1],["Case",1,limits.length,1]],[
    "Read the maximum allowed chance of a high reading.","Increase the cutoff until the batch risk fits.","Explain why rounding to the nearest integer may fail."
  ]),
  s1SourceChoice:lab("s1SourceChoice","Draw once or draw again?",[["Share in 5% steps",0,20,1],["Rates",1,weights.length,1],["Trials",2,5,1]],[
    "Give both sources a positive share.","Compare fresh selections with one shared source.","Explain why the results agree at the two ends of the rail."
  ]),
  s1NextHit:lab("s1NextHit","How many readings?",[["Trials",1,25,1],["Goal",1,goals.length,1]],[
    "Read the target probability.","Slide along the integer counts to find the first bar reaching the target.","Explain what the previous count proves."
  ]),
  s1CriticalCount:lab("s1CriticalCount","Find an integer count boundary",[["Distance from mean",1,11,1],["Case",1,counts.length,1],["Lower tail",0,1,1]],[
    "Check the two expected counts and choose the side.","Find a corrected tail that meets the limit.","Explain which adjacent count must fail in the approximation."
  ])
};
export const isS1NormalDecisionsModel=(key:string):key is S1NormalDecisionsModel=>Object.hasOwn(s1NormalDecisionsLabs,key);
