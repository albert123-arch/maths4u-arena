import type {Activity} from "./public-activities";
import {outline,polar,shapes,type Vertex} from "./public-polygons-tools";

export function walkTurns9([n,k,step]:number[]){
  const vertices=outline(n,k);
  const turns=vertices.map(([x,y],i)=>{
    const [a,b]=vertices[(i+n-1)%n],[c,d]=vertices[(i+1)%n];
    const u=x-a,v=y-b,w=c-x,z=d-y;
    return Math.atan2(u*z-v*w,u*w+v*z)*180/Math.PI;
  });
  const done=Math.min(step,n),sum=turns.slice(0,done).reduce((s,x)=>s+x,0);
  const report=shapes[k-1]+" · "+done+" turns · total "+Math.round(sum*10)/10+"°";
  return {vertices,turns,done,sum,report};
}
export function honey9([sides,side]:number[]){
  const centres:Vertex[]=[[0,0],...Array.from({length:sides},(_,i)=>polar(Math.sqrt(3),60*i))];
  const tiles=centres.map(([x,y])=>outline(6,1).map(([a,b]):Vertex=>[a+x,b+y]));
  const joins=sides+Math.max(0,sides-1)+Number(sides===6);
  const edges=6*tiles.length-2*joins;
  return {tiles,joins,edges,report:tiles.length+" hexagons · "+edges+" outer edges · perimeter "+edges*side+" cm"};
}
export type Walk9Model="s9TraceTurns"|"s9Honey";
export const walk9Labs:Record<Walk9Model,Activity>={
  s9TraceTurns:{
    title:"Walk a changing outline",
    fields:[["Sides",4,12,1],["Regular, irregular or concave",1,3,1],["Turns taken",0,12,1],["Show turn table",0,1,1]],
    guide:["Start by approaching vertex A clockwise from the last vertex. The dashed line continues straight ahead. Compare this with the next direction.",
      "Advance around the outline, treating clockwise turns as positive. At a dent you turn the other way.",
      "Compare the signed total for three shapes with the same number of sides. Individual measurements are rounded to one decimal place."],
    result:v=>walkTurns9(v).report
  },
  s9Honey:{
    title:"Grow a honeycomb",
    fields:[["Neighbours",0,6,1],["Side length (cm)",1,12,1],["Mark shared sides",0,1,1],["Show perimeter",0,1,1]],
    guide:["Start with a single hexagon. Each neighbour shares a full side. Why can three hexagons meet with no gap?",
      "Count each common edge once as a join. Both copies of it must be removed from the perimeter count.",
      "Complete the ring. Predict what happens to the perimeter when the last tile touches three others."],
    result:v=>honey9(v).report
  }
};
export const isWalk9Model=(m:string):m is Walk9Model=>Object.hasOwn(walk9Labs,m);
