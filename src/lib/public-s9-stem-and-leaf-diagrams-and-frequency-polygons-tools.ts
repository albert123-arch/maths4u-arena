import type {Activity} from "./public-activities";

export type StemsPolygons9Model="s9PairedLeaves"|"s9MidpointPlot";
export const pairedSamples9=[
  [[12,15,18,18,21,24,26,32],[13,17,19,20,22,22,27,30]],
  [[41,43,44,46,47,50,51],[36,41,45,46,52,54,55]],
  [[10,12,12,14,17,21,25,25],[11,13,15,15,18,19,20,23]],
  [[31,32,33,34,35,36,39,44,46],[26,27,31,32,35,38,41,47,48]]
];
export function pairedLeaves9([set,split,rank]:number[]){
  const pair=pairedSamples9[set-1],values=pair.flat(),start=Math.floor(Math.min(...values)/10),end=Math.floor(Math.max(...values)/10);
  const rows=Array.from({length:(end-start+1)*(split+1)},(_,i)=>{
    const stem=start+Math.floor(i/(1+split)),lo=10*stem+(split?5*(i%2):0),hi=lo+(split?5:10);
    const leaves=pair.map(v=>v.filter(x=>x>=lo&&x<hi).map(x=>x%10));
    return {stem,band:split?(i%2?"5–9":"0–4"):"",left:leaves[0].reverse(),right:leaves[1]};
  });
  const stats=pair.map(v=>{
    const half=(v.length-1)/2;
    return {median:(v[Math.floor(half)]+v[Math.ceil(half)])/2,range:v[v.length-1]-v[0],item:v[Math.min(rank,v.length)-1]};
  });
  return {pair,rows,stats,n:pair[0].length};
}
export function plotPairs9([set,index]:number[]){
  const mass=set===2,start=mass?40:0,width=mass?4:10;
  const first=mass?[2,7,9,5,1]:[2,6,8,3,1],second=mass?[1,3,6,8,6]:[1,2,5,7,5];
  const mids=first.map((_,i)=>start+width*(i+.5));
  return {first,second,start,width,mids,x:mids[index-1],y:first[index-1],z:second[index-1]};
}
export const stemsPolygons9Labs:Record<StemsPolygons9Model,Activity>={
  s9PairedLeaves:{
    title:"Order leaves from the centre",
    fields:[["Sample pair",1,4,1],["Split each stem",0,1,1],["Rank from smallest",1,9,1],["Compare summaries",0,1,1]],
    guide:["Read from the stem outwards. Repeated leaves record repeated measurements. Use rank to find the middle values.",
      "Split each row into 0–4 and 5–9. Check that no leaf changes its value or disappears. A blank half-row can be informative.",
      "Compare the medians and ranges. For an even number of observations find the mean of the middle two. A rank beyond the sample stops at the last observation."],
    result:v=>pairedLeaves9(v).stats.map(r=>"Median "+r.median+" · range "+r.range).join(" / ")
  },
  s9MidpointPlot:{
    title:"From classes to connected points",
    fields:[["Context",1,2,1],["Class number",1,5,1],["Classes drawn",1,5,1],["Compare groups",0,1,1],["Show bars",0,1,1]],
    guide:["Read each interval as including its lower end only. Find the midpoint by averaging the endpoints.",
      "Hide the bars and add a point at a time. Join adjacent midpoints, keeping both groups on the same scales.",
      "A point represents the whole interval. Can you find two different lists of values that give exactly the same graph?"],
    result:v=>{const r=plotPairs9(v);return "First ("+r.x+", "+r.y+") · second ("+r.x+", "+r.z+")"}
  }
};
export const isStemsPolygons9Model=(m:string):m is StemsPolygons9Model=>Object.hasOwn(stemsPolygons9Labs,m);
