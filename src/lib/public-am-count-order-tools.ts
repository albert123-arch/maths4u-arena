import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmCountOrderModel="amSwapTest"|"amRowStarters"|"amPairGrid"|"amTeamList"|"amRoleCount";
const field=(label:string,lo:number,hi:number):Limit=>[label,lo,hi,1];
const order=field("Record positions",0,1),view=field("View",0,2);

// All cards are distinct. The empty row has one completion.
export function placementCount(n:number,r:number){
  if(r>n)return 0;
  let count=1;
  for(let i=0;i<r;i++)count*=n-i;
  return count;
}

function rows(pool:string):string[]{
  if(!pool)return [""];
  return [...pool].flatMap(c=>rows(pool.replace(c,"")).map(rest=>c+rest));
}

function groups(pool:string,r:number):string[]{
  if(r===0)return [""];
  if(pool.length<r)return [];
  const rest=pool.slice(1);
  return [...groups(rest,r-1).map(team=>pool[0]+team),...groups(rest,r)];
}

export function countOrder(model:AmCountOrderModel,values:number[]){
  const swap=model==="amSwapTest",tree=model==="amRowStarters",grid=model==="amPairGrid";
  const teams=model==="amTeamList",roles=model==="amRoleCount";
  const [n,k,j]=values,mode=values.at(-1)!;
  const pool="ABCDEFGHI".slice(0,n);
  const r=teams||roles?k:grid?2:n;
  const ordered=tree||!teams&&(roles?j===1:k===1);
  const choices=Array.from({length:r},(_,i)=>n-i);
  const perms=placementCount(n,r),copies=placementCount(r,r),sets=perms/copies;
  const total=ordered?perms:sets;

  const before=pool.slice(0,r);
  const after=!swap?before:j===0?before[1]+before[0]+before.slice(2):j===1?[...before].reverse().join(""):before.slice(1)+before[0];
  const starter=pool[k%n];
  const lines=tree?rows(pool.replace(starter,"")).map(t=>starter+t):roles?rows(before):[];
  const partner=pool[1+j%(n-1)];
  const pairs=grid?[...pool].flatMap((a,i)=>[...pool].flatMap((b,l)=>i===l||!ordered&&i>l?[]:[a+b])):[];
  const lists=teams?groups(pool,r).map(team=>({team,out:[...pool].filter(c=>!team.includes(c)).join("")})):[];
  const sizes=teams?Array.from({length:n+1},(_,i)=>placementCount(n,i)/placementCount(i,i)):[];
  const reason:string[]=[];
  let report:string;
  const calc=choices.join("\\times ");
  if(swap){
    const record=(row:string)=>ordered?"\\mathtt{"+row+"}":"\\{"+[...row].sort().join(",")+"\\}";
    reason.push(record(before)+(ordered?"\\ne ":"=")+record(after));
    report=ordered?"Permutation. The move changes the record. "+perms+" possible orders.":"Combination. The same members remain. One group.";
  }else if(tree){
    reason.push(calc+"="+perms,n+"!="+perms);
    report=n+" possible starters. "+lines.length+" rows per starter. "+perms+" line-ups.";
  }else if(grid){
    reason.push(calc+"="+perms);
    if(!ordered)reason.push(perms+"\\div 2="+sets);
    report=ordered?perms+" ordered pairs. Reversing a pair changes it.":
      sets+" unordered "+(sets===1?"pair":"pairs")+". Each mirror pair counts once.";
  }else if(teams){
    if(r<=n)reason.push(n+"-"+r+"="+(n-r));
    else reason.push(r+">"+n);
    report=r>n?"No groups. Too few available cards.":sets+" "+(sets===1?"group":"groups")+" of size "+r+". Leave out "+(n-r)+".";
  }else{
    reason.push(calc+"="+perms);
    if(!ordered)reason.push(perms+"\\div "+copies+"="+sets);
    report=ordered?perms+" assignments to labelled positions.":sets+" "+(sets===1?"team":"teams")+". "+copies+" orders represent each team.";
  }
  return {model,n,r,k,j,mode,pool,swap,tree,grid,teams,roles,ordered,choices,perms,copies,sets,total,
    before,after,starter,lines,partner,pairs,lists,sizes,reason,report};
}

export const amCountOrderLabs:Record<AmCountOrderModel,Activity>={
  amSwapTest:{
    title:"Would exchanging two cards change the record?",fields:[field("Cards",2,5),order,field("Move",0,2),view],
    guide:["Read the letters before and after the move. Predict what an observer would write down.",
      "Change the rule between positions and membership. Reverse the row, then move the first card to the end.",
      "Which rule detects every change of position? Why can a team stay the same?"],
    result:v=>countOrder("amSwapTest",v).report
  },
  amRowStarters:{
    title:"Build every row with a fixed first card",fields:[field("Line-up size",3,5),field("Starter shift",0,4),view],
    guide:["Hold the first card still. Enumerate the orders of the cards left over.",
      "Advance the first card. Check whether any row from the previous list appears again.",
      "Explain why the number per starter stays constant and how to find the total."],
    result:v=>countOrder("amRowStarters",v).report
  },
  amPairGrid:{
    title:"Fold a grid of pairs",fields:[field("Available cards",2,8),order,field("Partner shift",0,6),view],
    guide:["Read the row letter first and the column letter second. Why is the diagonal forbidden?",
      "Move the highlighted pair. Change the rule so that positions no longer matter.",
      "Explain why exactly one member of every reflected pair survives."],
    result:v=>countOrder("amPairGrid",v).report
  },
  amTeamList:{
    title:"Choose a team or list those left out",fields:[field("Available cards",4,6),field("Group size",0,6),view],
    guide:["List groups in alphabetical order. Each group has a unique set of cards left out.",
      "Try each size from one to the full pool. Change to the size left out and compare the bars.",
      "Can you explain the matching counts? What happens if the group is too large?"],
    result:v=>countOrder("amTeamList",v).report
  },
  amRoleCount:{
    title:"How many records describe one team?",fields:[field("Available people",4,9),field("Places",2,4),order,view],
    guide:["Inspect all orders of the same people. Imagine each position has a different job.",
      "Switch from distinct jobs to one team. Change the number of places and compare the number of copies.",
      "Why is the number of copies determined by the group size, even when more people become available?"],
    result:v=>countOrder("amRoleCount",v).report
  }
};
export const isAmCountOrderModel=(key:string):key is AmCountOrderModel=>Object.hasOwn(amCountOrderLabs,key);
