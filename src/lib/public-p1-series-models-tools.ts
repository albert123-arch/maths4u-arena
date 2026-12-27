import type {Activity} from "./public-activities";
import {arithmeticTerm} from "./public-am-arithmetic-terms-tools";
import {sumAP} from "./public-am-arithmetic-sums-tools";
import {gpTerm} from "./public-am-geometric-terms-tools";
import {finiteGP} from "./public-am-geometric-sums-tools";

export type P1SeriesModelsModel="p1PlanChange"|"p1ContractTotals"|"p1DepositTiming"|"p1RepeatedPath"|"p1LinkedStages";
const sameStart=[[80,20],[200,-20],[32000,1600],[640,80],[120,-30]];
const plans=[[22000,1500,20480,1.125],[24000,1200,22500,1.1],[80,20,64,1.25],[50,15,40,1.5],[27000,1000,25000,1.08]];
const payments=[[100,10],[80,25],[200,5],[500,2],[60,0]];
const motion=[[8,.5],[12,2/3],[10,.6],[16,.75],[6,.4]];
// First AP entry, index to adjust and amount added to that entry.
const adjustments=[[2,2,2],[12,2,3],[8,1,-1],[6,0,2],[5,2,-1]];
export const modelText=(x:number)=>Math.abs(x-Math.round(x*1000)/1000)<1e-8?String(Math.round(x*1000)/1000):"≈"+x.toFixed(3);
export function modelTrial(model:P1SeriesModelsModel,[n,k,control,view]:number[]){
  const choice=model==="p1PlanChange",contract=model==="p1ContractTotals",pay=model==="p1DepositTiming";
  const path=model==="p1RepeatedPath",link=model==="p1LinkedStages",compare=choice||contract;
  const [a,d,b,r]=contract?plans[k-1]:choice?[...sameStart[k-1],sameStart[k-1][0],1+sameStart[k-1][1]/sameStart[k-1][0]]:[0,0,0,1];
  const totals=compare&&control===1;
  const points=compare?Array.from({length:choice?8:10},(_,i)=>{
    const j=i+1,valid=arithmeticTerm(a,d,j)>=0;
    const left=totals?sumAP(a,d,j):arithmeticTerm(a,d,j),right=totals?finiteGP(b,r,j):gpTerm(b,r,j);
    return {j,left,right,valid,lead:valid&&right>left+1e-8};
  }):[];
  const current=points[n-1],firstLead=points.find(p=>p.lead)?.j;
  const [amount,rate]=pay?payments[k-1]:[0,0],factor=1+rate/100;
  const deposits=pay?Array.from({length:n},(_,i)=>{
    const at=i+1-control,periods=n-at;
    return {at,periods,future:amount*factor**periods};
  }):[];
  const balance=pay?finiteGP(amount,factor,n)*factor**control:0;
  const [height,rebound]=path?motion[k-1]:[0,0];
  const peaks=path?Array.from({length:n},(_,i)=>height*rebound**(i+1)):[];
  const last=peaks.at(-1)??0;
  const distance=path?height+2*finiteGP(height*rebound,rebound,n)-control*last:0;
  const full=path?height*(1+rebound)/(1-rebound):0;
  const [start,place,extra]=link?adjustments[k-1]:[0,0,0];
  const tryGap=(x:number)=>{
    const original=[start,start+x,start+2*x];
    const revised=original.map((v,i)=>i===place?v+extra:v);
    const [p,q,z]=revised,ratio=q/p,gp=q*q===p*z;
    const valid=gp&&(!control||(control===1?x>0:Math.abs(ratio)<1));
    return {x,original,revised,ratio,gp,valid,residual:q*q-p*z};
  };
  const trial=tryGap(n),options=link?Array.from({length:15},(_,i)=>tryGap(i-7)):[];
  const hits=options.filter(p=>p.valid).map(p=>p.x);
  const title=choice?"Same start, different forecasts":contract?"Compare two plans":pay?"When is each deposit made?":
    path?"Count each part of the journey":"Change one entry";
  const timing=control?"start":"end",stop=control?"peak":"return to floor";
  const caption=compare?"n = "+n+" · "+(totals?"totals to date":"amount in period n"):
    pay?n+" deposits · "+timing+" of period":path?"Bounce "+n+" · "+stop:
    "d = "+n+" · "+["Any GP","Rising AP","Convergent GP"][control];
  const hint=choice?"The two plans agree for two periods. Compare a fixed change with a fixed percentage. Reject negative stock predictions.":
    contract?"The plan with the larger current amount may still have the smaller total. Switch views and compare the first strict leads.":
    pay?"Value everything at the end of the last period. Each start deposit earns one extra period of growth.":
    path?"Count the initial fall once. Include two legs for each completed bounce and one upward leg when stopping at a peak.":
    "Write the three AP terms first. Change only the specified entry. Check both multiplications and apply the requested restriction.";
  const formula=compare?totals?"A_n=\\frac{n}{2}[2a+(n-1)d],\\quad B_n=b\\frac{r^n-1}{r-1}":"u_n=a+(n-1)d,\\quad v_n=br^{n-1}":
    pay?rate?"V="+amount+(control?"("+factor+")":"")+"\\frac{"+factor+"^{"+n+"}-1}{"+factor+"-1}":"V="+amount+"\\times "+n:
    path?"D_\\infty=h+\\frac{2hr}{1-r}":"b^2=ac";
  const f=modelText;
  const report=compare?"A · "+(current.valid?f(current.left):"outside stock model")+". B · "+f(current.right)+". First B lead in range · "+(firstLead??"none")+".":
    pay?"Growth periods "+deposits.map(p=>p.periods).join(", ")+". Balance "+f(balance)+". Contributions "+n*amount+".":
    path?"Peak "+n+" · "+f(last)+". Travel "+f(distance)+". Limiting distance "+f(full)+". Remaining "+f(full-distance)+".":
    "New terms "+trial.revised.join(", ")+". "+(trial.gp?"GP with ratio "+f(trial.ratio)+".":"Not a GP.")+" Valid integer trials · "+(hits.join(", ")||"none")+".";
  return {n,k,control,view,choice,contract,pay,path,link,compare,a,b,d,r,totals,points,current,firstLead,
    amount,rate,deposits,balance,height,rebound,peaks,last,distance,full,start,place,extra,trial,options,hits,title,caption,hint,formula,report};
}
function lab(title:string,model:P1SeriesModelsModel,field:Activity["fields"][number],count:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,["Case",1,count,1],option,["View",0,2,1]],guide,result:v=>modelTrial(model,v).report};
}
export const p1SeriesModelsLabs:Record<P1SeriesModelsModel,Activity>={
  p1PlanChange:lab("Compare additive and percentage changes","p1PlanChange",["Period n",1,8,1],sameStart.length,["Compare totals",0,1,1],[
    "Compare the first two values.","Predict which model is larger at the third position.","Switch to totals and consider the model limits."
  ]),
  p1ContractTotals:lab("Track annual and cumulative amounts","p1ContractTotals",["Year n",1,10,1],plans.length,["Compare totals",0,1,1],[
    "Find the first year when B pays more.","Switch to running totals.","Explain why the first leads need not occur together."
  ]),
  p1DepositTiming:lab("Place deposits on a timeline","p1DepositTiming",["Periods",1,8,1],payments.length,["Deposit at start",0,1,1],[
    "Count the deposits between time zero and the final time.","Inspect the number of growth periods for each one.","Move all deposits one period earlier."
  ]),
  p1RepeatedPath:lab("Trace the path after a drop","p1RepeatedPath",["Bounce number",1,6,1],motion.length,["Stop at peak",0,1,1],[
    "Start with one full drop.","Follow each rebound up and back down.","Stop at the last peak instead and compare the distance."
  ]),
  p1LinkedStages:lab("Turn three AP terms into a GP","p1LinkedStages",["AP step d",-7,7,1],adjustments.length,["Restriction",0,2,1],[
    "Build the AP using your chosen step.","Adjust one term and compare the products.","Check which steps also meet a sign or convergence condition."
  ])
};
export const isP1SeriesModelsModel=(key:string):key is P1SeriesModelsModel=>Object.hasOwn(p1SeriesModelsLabs,key);
