import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
export type OrganisingModel="orgTally"|"orgList"|"orgClass"|"orgMean"|"orgStem"|"orgPair"|"orgRows"|"orgLookup";

export const slips="ABACB BACAA CCABB ABACB".replaceAll(" ","");
export function tally(n:number){
  return ["A","B","C"].map(v=>[...slips.slice(0,n)].filter(x=>x===v).length);
}
export const list=[2,0,1,3,2,2,4,1,2,0,3,4,2,1,3,2];
export const times=[2,5,8,9,10,10,12,14,15,16,18,19,20,22,25,29];
export const sorted=(v:number[])=>[...v].sort((a,b)=>a-b);
export const total=(v:number[])=>v.reduce((sum,n)=>sum+n,0);
export function median(values:number[]){
  const v=sorted(values),i=Math.floor(v.length/2);
  return v.length%2?v[i]:(v[i-1]+v[i])/2;
}
export function frequency(n:number){
  const v=list.slice(0,n);
  return [0,1,2,3,4].map(k=>v.filter(x=>x===k).length);
}
export function classes(width:number,right:number){
  return Array.from({length:30/width},(_,i)=>{
    const lo=i*width,hi=lo+width;
    const members=times.filter(n=>right?lo<n&&n<=hi:lo<=n&&n<hi);
    return {lo,hi,mid:(lo+hi)/2,members,n:members.length,label:lo+(right?" < x ≤ ":" ≤ x < ")+hi};
  });
}
export function estimated(width:number,right:number){
  return total(classes(width,right).map(row=>row.n*row.mid))/times.length;
}
export const stems=[
  [27,14,30,12,24,18,21,14,36,29,21,32],
  [19,20,11,31,23,27,23,35,21,39],
  [40,17,32,16,17,35,11,33,39]
];
export function leaves(v:number[],ordered=true){
  const raw=ordered?sorted(v):v;
  return [1,2,3,4].map(stem=>raw.filter(x=>Math.floor(x/10)===stem).map(x=>x%10));
}
export const labels=["Studio","Garden","Gallery"];
export const visitors=[
  [0,0],[1,2],[0,1],[0,0],[1,1],[1,0],[0,2],[1,2],
  [0,1],[0,0],[1,1],[1,2],[0,0],[1,0],[0,1],[1,2],
  [0,2],[1,1],[1,2],[0,0]
];
export function sessions(n:number){
  const cells=[[0,0,0],[0,0,0]];
  for(const [a,b] of visitors.slice(0,n))cells[a][b]++;
  const sums=cells[0].map((k,i)=>k+cells[1][i]);
  return [...cells,sums].map(row=>[...row,total(row)]);
}
export const capacity=[[24,18,30],[20,25,16],[28,15,32]];
export const fares=[[180,230,310],[270,350,440],[420,550,680]];
export const rowNames=[["Mon","Tue","Wed"],["Child","Student","Adult"]];
export const cols=[["Oak","Elm","Pine"],["East","West","North"]];
export function lookup([kind,row,col]:number[]){
  const table=kind===1?capacity:fares;
  return table[row-1][col-1];
}
const heads:Limit=["Records",1,20,1],width:Limit=["Class width",5,15,5],inc:Limit=["Include upper end",0,1,1];
const order:Limit=["Order leaves",0,1,1];
function result(model:OrganisingModel,v:number[]){
  const [a,b,c]=v;
  switch(model){
    case "orgTally":return "A, B, C · "+tally(a).join(", ")+" · total "+a;
    case "orgList":return "Frequencies "+frequency(a).join(", ")+" · sum of values "+total(list.slice(0,a));
    case "orgClass":return "Frequencies "+classes(a,b).map(row=>row.n).join(", ")+" · total "+times.length;
    case "orgMean":return "Midpoint estimate "+estimated(a,b)+" · exact mean "+total(times)/times.length;
    case "orgStem":{
      const numbers=stems[a===4?0:a-1].slice(0,b),scale=a===4?10:1;
      return numbers.length+" leaves · median "+median(numbers)/scale+" · range "+(Math.max(...numbers)-Math.min(...numbers))/scale;
    }
    case "orgPair":return "A median "+median(stems[0])+" · B median "+median(stems[1])+" · sizes 12 and 10";
    case "orgRows":{
      const [am,pm,sums]=sessions(a);
      return "Morning "+am[3]+" · afternoon "+pm[3]+" · venue totals "+sums.slice(0,3).join(", ");
    }
    case "orgLookup":return rowNames[a-1][b-1]+" · "+cols[a-1][c-1]+" · "+lookup(v)+(a===1?" seats":" cents");
  }
}
function lab(model:OrganisingModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const organisingLabs:Record<OrganisingModel,Activity>={
  orgTally:lab("orgTally","Sort the response slips",[heads],
    ["How many responses belong in the tally so far?","Read left to right, top row first. Transfer one response at a time or take the whole stack. Reverse one step to check the last mark.","How does a fifth stroke help you find a counting error?"]),
  orgList:lab("orgList","Individual values and frequencies",[["Records",1,16,1],["Sort values",0,1,1]],
    ["Which row represents a genuine zero?","Add observations and switch between raw and sorted order. Compare the frequencies with the list.","Why is the sum of the values different from the total frequency?"]),
  orgClass:lab("orgClass","Move the class boundaries",[width,inc],
    ["Which class should receive an observation exactly on a boundary?","Keep the readings fixed. Change the width or move equality from the lower end to the upper end.","What must stay unchanged when the intervals are altered?"]),
  orgMean:lab("orgMean","Replace a class by its midpoint",[width,inc],
    ["What has been lost after grouping?","Multiply each midpoint by its frequency. Change the boundaries and compare the estimate with the exact mean of the readings.","Why might two valid groupings give different estimates?"]),
  orgStem:lab("orgStem","Place each leaf",[["List",1,4,1],["Record limit",1,12,1],order],
    ["Which digit identifies a row and which is a leaf?","Take the available records in order. Switch to ordered leaves. Try list 3 and check the missing twenties.","How does the key let you reconstruct every original observation?"]),
  orgPair:lab("orgPair","Back-to-back samples",[["View",1,3,1]],
    ["Which leaves sit closest to the stem?","Compare the samples side by side, then read one at a time. Look at the direction of the left leaves.","Can a row with more leaves still represent a smaller proportion?"]),
  orgRows:lab("orgRows","Enter the visitors",[heads,["Show totals",0,1,1]],
    ["Which single cell receives the next visitor?","Read the latest booking. Add one visitor at a time, then check the row totals and column totals.","Why must the grand total equal the number of bookings processed?"]),
  orgLookup:lab("orgLookup","Find a reference entry",[["Table",1,2,1],["Row",1,3,1],["Column",1,3,1]],
    ["What quantity and unit are shown in this table?","Select a row and a column. Switch from seats to fares and check the unit before computing.","When should you add entries and when should you compare them?"])
};
export const isOrganisingModel=(m:string):m is OrganisingModel=>Object.hasOwn(organisingLabs,m);
