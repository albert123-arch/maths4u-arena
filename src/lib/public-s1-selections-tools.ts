import type {Activity} from "./public-activities";
import {arrangements,choose} from "./public-s1-distinct-arrangements-tools";

export type S1SelectionsModel="s1AssignRoles"|"s1CategorySplit"|"s1SelectionTail"|"s1NamedMembers"|"s1CountCopies";
const bin=(n:number,r:number)=>"\\binom{"+n+"}{"+r+"}";
const sum=(xs:number[])=>xs.reduce((s,x)=>s+x,0);
export function selectionsTrial(model:S1SelectionsModel,[step,k,c,view]:number[]){
  const roles=model==="s1AssignRoles",split=model==="s1CategorySplit",tail=model==="s1SelectionTail",
    named=model==="s1NamedMembers",copies=model==="s1CountCopies";
  const size=roles?step:k,n=roles?k:named?c:9;
  const seats=roles?c:0,subsets=choose(n,size),labels=arrangements(size,seats),plans=subsets*labels;
  const [a,b]=[[5,4],[4,6],[6,6]][roles||named||tail&&c===6?0:tail?Math.floor(c/2):c];
  const upper=tail&&c%2===0,terms=Array.from({length:size+1},(_,x)=>{
    const y=size-x,count=choose(a,x)*choose(b,y);
    const keep=tail?(c===6?Math.min(x,y)>=step:upper?x>=step:x<=step):copies?x*y>0:x===step;
    return {x,y,count,keep,weight:x*y};
  });
  const row=terms.find(u=>u.x===step);
  const x=step,y=size-step,ca=choose(a,x),cb=choose(b,y);
  const eligible=terms.filter(t=>t.keep&&t.count),accepted=sum(eligible.map(t=>t.count));
  const excluded=choose(a+b,size)-accepted;
  const constructions=sum(eligible.map(t=>t.count*t.weight));
  const factor=row&&row.keep&&row.count?row.weight:0;
  const uniform=new Set(eligible.map(t=>t.weight)).size===1;
  const cases=[choose(n-2,size),2*choose(n-2,size-1),choose(n-2,size-2)];
  const rule=["Neither","Exactly one","Both","Not both","Both or neither","At least one","A in and B out"][named?step:0];
  const active=[[0],[1],[2],[0,1],[0,2],[1,2],[1]][named?step:0];
  const memberCount=named&&step===6?cases[1]/2:sum(active.map(i=>cases[i]));
  const title=roles?"Choose a team and give roles":split?"Build one composition":
    tail?"Choose a range of teams":named?"Two named candidates":"How many ways to build it?";
  const caption=roles?"Team size · "+size:split||copies?"Members from A · "+x:
    tail?c===6?"At least "+step+" from each":(upper?"At least ":"At most ")+step+" from A":rule;
  const report=roles?"Teams "+subsets+". Assignments per team "+labels+". Total "+plans+".":
    split?"Choices from A "+ca+". Choices from B "+cb+". Teams "+ca*cb+".":
    tail?"Accepted "+accepted+". Excluded "+excluded+".":named?"Accepted teams "+memberCount+".":
    (factor?"Copies per selected team "+factor+".":"No mixed team at this split.")+" Mixed teams "+accepted+". Constructions "+constructions+".";
  const formula=roles?plans?bin(n,size)+"\\times "+labels+"="+plans:"0\\text{ possible outcomes}":
    split?ca*cb?bin(a,x)+bin(b,y)+"="+ca*cb:"0\\text{ possible teams}":
    tail?(eligible.map(t=>t.count).join("+")||"0")+"="+accepted:
    named?(step===6?bin(n-2,size-1):active.map(i=>cases[i]).join("+"))+"="+memberCount:
    a+"\\times "+b+"\\times "+bin(a+b-2,size-2)+"="+constructions;
  const hint=roles?"Every subset has a unique complement. Count teams first, then assign different people to any named posts.":
    split?"Choose each category independently once the two required numbers are fixed. Reject a negative or unavailable number of members.":
    tail?"Each team has just one number of members from A. Sum the accepted counts or subtract the others from the total.":
    named&&step===6?"Only A serves. Take half of the exactly-one case by symmetry, or choose all remaining members from the unnamed pool.":
    named?"Keep the two named candidates separate from the remaining pool. Exactly one gives two choices of name before filling the open places.":
    "Choosing one initial member of each category distinguishes two people inside a finished team. Count those possible initial pairs. A single divisor works only if the number stays the same for all mixed teams.";
  return {roles,split,tail,named,copies,step,k,c,view,size,n,seats,subsets,labels,plans,a,b,upper,terms,row,x,y,ca,cb,
    eligible,accepted,excluded,constructions,factor,uniform,cases,rule,active,memberCount,title,caption,report,formula,hint};
}
function lab(title:string,model:S1SelectionsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>selectionsTrial(model,v).report};
}
const pool:Activity["fields"]=[["Members from A",0,5,1],["Team size",3,5,1],["Pool",0,2,1]];
export const s1SelectionsLabs:Record<S1SelectionsModel,Activity>={
  s1AssignRoles:lab("Team or assignment","s1AssignRoles",[["Team size",0,6,1],["Candidates",6,10,1],["Named posts",0,2,1]],[
    "Count a team with no roles.","Compare with choosing those who stay behind.","Assign a chair and a different deputy."
  ]),
  s1CategorySplit:lab("Prescribe the composition","s1CategorySplit",pool,[
    "Choose a required number from A.","Check how many must come from B.","Try a case that the pool cannot supply."
  ]),
  s1SelectionTail:lab("At least or at most","s1SelectionTail",[["Threshold",0,5,1],["Team size",3,5,1],["Pool and rule",0,6,1]],[
    "Move the minimum number from A.","Compare with a maximum at the same level.","Check that the accepted and excluded counts add to all teams."
  ]),
  s1NamedMembers:lab("Follow two candidates","s1NamedMembers",[["Membership rule",0,6,1],["Team size",3,5,1],["Candidates",6,10,1]],[
    "Compare neither, exactly one and both.","Allow every team except those containing both.","Replace this with a rule requiring both or neither."
  ]),
  s1CountCopies:lab("Detect variable overcounting","s1CountCopies",pool,[
    "Choose an initial member from each category.","Count the possible initial pairs inside a single mixed team.","Change the composition and test whether the multiplier is constant."
  ])
};
export const isS1SelectionsModel=(key:string):key is S1SelectionsModel=>Object.hasOwn(s1SelectionsLabs,key);
