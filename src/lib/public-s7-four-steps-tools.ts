import type {Activity} from "./public-activities";

export const directions=["East","North","West","South"];
const moves=[[1,0],[0,1],[-1,0],[0,-1]];
export function follow(steps:number[]){
  const points=[[0,0]];
  for(const k of steps){
    const [x,y]=points[points.length-1],[dx,dy]=moves[k-1];
    points.push([x+dx,y+dy]);
  }
  return points;
}
export function routeLayers(n:number){
  let counts=new Map<string,number>([["0,0",1]]);
  for(let i=0;i<n;i++){
    const next=new Map<string,number>();
    for(const [point,count] of counts){
      const [x,y]=point.split(",").map(Number);
      for(const [dx,dy] of moves){
        const target=[x+dx,y+dy].join(",");
        next.set(target,(next.get(target)??0)+count);
      }
    }
    counts=next;
  }
  return counts;
}
export type FourStepsModel="s7GridWalk"|"s7WalkEnds";
export const fourStepsLabs:Record<FourStepsModel,Activity>={
  s7GridWalk:{title:"Plan four moves",
    fields:[["First move",1,4,1],["Second move",1,4,1],["Third move",1,4,1],["Fourth move",1,4,1],["Moves shown",0,4,1]],
    guide:["Start at the origin. Use east, north, west or south for each one-unit step. You may return to a point or retrace a step.",
      "Predict the finish, then show one step at a time. Record the position after each step. Use the move buttons to change the path.",
      "Exchange the first two moves. Which entries in the position table could change? Does the endpoint depend on the order?"],
    result:v=>{const [x,y]=follow(v.slice(0,v[4])).at(-1)!;return "After "+v[4]+" · ("+x+", "+y+")";}},
  s7WalkEnds:{title:"Which points can we reach?",
    fields:[["Number of steps",0,5,1],["Target x",-5,5,1],["Target y",-5,5,1],["Reveal all finishes",0,1,1]],
    guide:["Mark a target and decide whether exactly the selected number of one-unit steps could reach it. No diagonal steps are allowed.",
      "Reveal the endpoints. Compare the pattern for 2, 3, 4 and 5 steps. Look along each horizontal row. Count once per point, then investigate different paths to a single point.",
      "Why do neighbouring grid points alternate? If you can reach a point, explain how to reach it again with exactly two extra steps."],
    result:([n,x,y])=>{const counts=routeLayers(n);return counts.size+" possible finishes · paths to target "+(counts.get(x+","+y)??0);}}
};
export const isFourStepsModel=(m:string):m is FourStepsModel=>Object.hasOwn(fourStepsLabs,m);
