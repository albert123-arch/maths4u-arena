import type {Activity} from "./public-activities";
import {arrangements as fact,choose} from "./public-s1-distinct-arrangements-tools";

export type S1AllocationsModel="s1ReserveGroup"|"s1EqualGroups"|"s1AnchorTeam"|"s1SeatPairs"|"s1EmptyPlaces";
const bin=(n:number,r:number)=>"\\binom{"+n+"}{"+r+"}";
export function allocationsTrial(model:S1AllocationsModel,[step,k,c,view]:number[]){
  const labelled=model==="s1ReserveGroup",swap=model==="s1EqualGroups",anchor=model==="s1AnchorTeam",
    seats=model==="s1SeatPairs",spaces=model==="s1EmptyPlaces";
  const sizes=swap?[step,k,c]:labelled?[step,c,k-step-c]:[2,2,2];
  const [u,v,w]=sizes,n=u+v+w,first=choose(n,u),second=choose(n-u,v),allocations=first*second;
  const divisor=swap?sizes.every(x=>x===u)?6:new Set(sizes).size===2?2:1:1;
  const divisions=allocations/divisor;
  const rule=["No restriction","B with A","B away from A","B and C away from A"][anchor?step:0];
  const pool=anchor?2*k-1-[0,1,1,2][step]:3,take=anchor?k-1-Number(step===1):1;
  const teams=choose(pool,take),mult=anchor&&c?2:1,anchored=teams*mult;
  const cols=seats||spaces?k:3,rows=seats?c:2,total=cols*rows;
  const indices=Array.from({length:total},(_,i)=>i);
  const seatMode=["Same row","Different rows","Neighbours in a row","Same column","No horizontal contact","Same row with a gap","Neighbours and two vacancies"][seats?step:0];
  function allowed(i:number,j:number){
    const same=Math.floor(i/cols)===Math.floor(j/cols),near=same&&Math.abs(i-j)===1;
    return i!==j&&[same,!same,near,i%cols===j%cols,!near,same&&!near,near][seats?step:0];
  }
  const partners=indices.map(i=>indices.filter(j=>allowed(i,j)));
  const pairCount=partners.reduce((s,x)=>s+x.length,0),orders=fact(total-2)/(seats&&step===6?2:1),seatings=pairCount*orders;
  const empty=spaces?step:0,mode=spaces?c:0;
  const vacancyRule=["Anywhere","Front row only","Same number in each row","No adjacent spaces in a row","Both rows have people"][mode];
  const terms=Array.from({length:empty+1},(_,f)=>{
    const b=empty-f;
    const ok=(mode!==1||b===0)&&(mode!==2||f===b)&&(mode!==4||Math.max(f,b)<cols);
    const choices=(r:number)=>mode===3?choose(cols+1-r,r):choose(cols,r);
    return {f,b,count:ok?choices(f)*choices(b):0};
  });
  const locations=terms.reduce((s,t)=>s+t.count,0),people=total-empty,filled=locations*fact(people);
  const example=terms.find(t=>t.count>0);
  const vacant=(i:number)=>{
    if(!example)return false;
    const offset=i%cols,quota=i<cols?example.f:example.b;
    return mode===3?offset%2===0&&offset/2<quota:offset<quota;
  };
  const title=labelled?"Allocate two teams":swap?"Exchange equal-sized groups":anchor?"Start with the team of A":
    seats?"Seat A and B in labelled rows":"Choose the empty seats";
  const caption=labelled?"First group size · "+u:swap?"Size of group one · "+u:anchor?rule:seats?seatMode:"Vacancies · "+empty;
  const report=labelled?w<0?"Not enough people. Allocations 0.":"Allocations "+allocations+". Unassigned "+w+".":swap?"Labelled "+allocations+". Divisor "+divisor+". Divisions "+divisions+".":
    anchor?"Choices for the team of A "+teams+". Total "+anchored+".":seats?"Ordered seat pairs "+pairCount+". Total "+seatings+".":
    "Vacancy patterns "+locations+". Total "+filled+".";
  const formula=labelled||swap?w<0?"0\\text{ feasible allocations}":bin(n,u)+bin(n-u,v)+(swap?"\\div "+divisor:"")+"="+divisions:
    anchor?bin(pool,take)+"\\times "+mult+"="+anchored:seats?pairCount+"\\times "+(step===6?"\\frac{"+(total-2)+"!}{2!}":(total-2)+"!")+"="+seatings:
    locations+"\\times "+people+"!="+filled;
  const hint=labelled?"Fill the first named group and choose the second from those left. The remaining people form a single reserve pool.":
    swap?"Start with named destinations. Remove only permutations of group labels that preserve the prescribed sizes.":
    anchor?"Identify one team by A. Decide who must join or avoid A, then choose the rest. Two different team names give two possible destinations for the team of A.":
    seats?"Add up the allowed seats for B over all possible seats for A. The illustration fixes A in seat 1 as an example. Neighbours must be in the same row.":
    "Choose positions for the vacancies, then arrange the distinct people. The empty seats have no individual labels to permute.";
  return {labelled,swap,anchor,seats,spaces,step,k,c,view,sizes,u,v,w,n,first,second,allocations,divisor,divisions,rule,pool,take,teams,
    mult,anchored,cols,rows,total,indices,seatMode,partners,pairCount,orders,seatings,empty,vacancyRule,terms,locations,people,filled,
    example,vacant,title,caption,report,formula,hint};
}
function lab(title:string,model:S1AllocationsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>allocationsTrial(model,v).report};
}
export const s1AllocationsLabs:Record<S1AllocationsModel,Activity>={
  s1ReserveGroup:lab("Fill labelled groups","s1ReserveGroup",[["First group",1,4,1],["People",6,9,1],["Second group",1,4,1]],[
    "Set both group sizes.","Watch the size of the reserve pool.","Try a request larger than the supply."
  ]),
  s1EqualGroups:lab("Remove group labels","s1EqualGroups",[["First size",1,3,1],["Second size",1,3,1],["Third size",1,4,1]],[
    "Start with three equal groups.","Change the size of just one group.","Make all three sizes different and compare the divisors."
  ]),
  s1AnchorTeam:lab("Use a fixed member","s1AnchorTeam",[["Membership rule",0,3,1],["Team size",2,5,1],["Named teams",0,1,1]],[
    "Identify one team by A.","Require B to join A or stay apart.","Give the teams distinct names and compare the count."
  ]),
  s1SeatPairs:lab("Compare row restrictions","s1SeatPairs",[["Seat rule",0,6,1],["Columns",3,4,1],["Rows",2,3,1]],[
    "Fix A at the start of the first row.","Compare sharing a row and sitting side by side.","Check the number of choices for B at each possible seat for A."
  ]),
  s1EmptyPlaces:lab("Place identical vacancies","s1EmptyPlaces",[["Vacancies",0,4,1],["Columns",3,4,1],["Vacancy rule",0,4,1]],[
    "Choose two empty positions.","Split them evenly between the two rows.","Forbid adjacent gaps and test the end of a row."
  ])
};
export const isS1AllocationsModel=(key:string):key is S1AllocationsModel=>Object.hasOwn(s1AllocationsLabs,key);
