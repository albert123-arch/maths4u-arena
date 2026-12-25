import type {Activity} from "./public-activities";
export type DataDisplays8Model="s8RoomPairs"|"s8RoomGroups";
export const rooms8=[[22,12],[26,16],[30,14],[35,20],[40,18],[44,24],[48,28],[52,22],[55,32],[58,26],[60,34],[62,28],[65,30],[70,36],[72,40],[76,34],[80,42],[85,38],[90,46],[92,12]];
export function roomGroups8([a,b]:number[]){
  const groups:number[][]=[[],[],[],[]];
  rooms8.forEach(([x,y],i)=>groups[Number(x<a)*2+Number(y<b)].push(i+1));
  const [both,area,people,neither]=groups.map(g=>g.length);
  return {groups,both,area,people,neither,any:both+area+people};
}
export const dataDisplays8Labs:Record<DataDisplays8Model,Activity>={
  s8RoomPairs:{
    title:"Follow paired measurements",
    fields:[["Room number",1,20,1],["Show coordinates",0,1,1],["Show all records",0,1,1],["Use first 19 records only",0,1,1]],
    guide:["Each dot records a floor area and an opening-hour visitor count for one fictional exhibition room. Find room 9 using the coordinate guides.",
      "Inspect room 20. Compare the pattern with and without that record. Removing a point here only tests its effect on your interpretation.",
      "Describe the association without assuming a cause. Suggest a reason to check the unusual room before making a prediction."],
    result:([n,,,exclude])=>{const i=exclude&&n===20?19:n;const [x,y]=rooms8[i-1];return "Room "+i+" · "+x+" m² · "+y+" visitors"}
  },
  s8RoomGroups:{
    title:"From a Venn diagram to a two-way table",
    fields:[["Floor area boundary",20,100,5],["Visitor boundary",5,50,5],["Show table",0,1,1],["List room numbers",0,1,1]],
    guide:["Group A contains rooms at least as large as the area boundary. Group B contains rooms with at least the selected number of visitors.",
      "Select the table and list the rooms. Check where rooms exactly on a boundary belong. In a Carroll diagram the two yes or no decisions identify one cell.",
      "Raise just one boundary. Explain which rooms move, and why all four cells still add to twenty."],
    result:v=>{const r=roomGroups8(v);return "Both "+r.both+" · A only "+r.area+" · B only "+r.people+" · neither "+r.neither}
  }
};
export const isDataDisplays8Model=(m:string):m is DataDisplays8Model=>Object.hasOwn(dataDisplays8Labs,m);
