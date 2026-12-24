import type {Activity} from "./public-activities";

import {facts,near,samples} from "./public-quads-tools";
import type {Mesh,Point3} from "./public-solid-view";

export type PolygonFamilies8Model="s8FoldTurn"|"s8SolidCount"|"s8FamilyTree";
export function folds([n,axis,turn,reflect]:number[]){
  const matches=(reflect?axis:turn)%2===0;
  return {matches,angle:180*turn/n,mirror:90*axis/n,step:360/n};
}
export function makePolyhedron([n,apex]:number[]):Mesh{
  const base=Array.from({length:n},(_,i)=>i);
  const ring=(y:number)=>base.map((i):Point3=>{
    const a=(i*2+1)*Math.PI/n;
    return [Math.sin(a),y,Math.cos(a)];
  });
  const points=ring(-.82),faces=[base];
  if(apex)points.push([0,.98,0]);
  else{
    points.push(...ring(.82));
    faces.push(base.map(i=>i+n));
  }
  for(const i of base){
    const j=(i+1)%n;
    faces.push(apex?[i,j,n]:[i,j,j+n,i+n]);
  }
  return {points,faces};
}
export function meshCounts(v:number[]){
  const {points,faces}=makePolyhedron(v);
  const edges=faces.reduce((sum,f)=>sum+f.length,0)/2;
  return {vertices:points.length,edges,faces:faces.length};
}
export function familyPath(id:number){
  const shape=samples[id-1],info=facts(shape);
  const right=info.angles.every(a=>near(a,90)),same=info.sides.every(a=>near(a,info.sides[0]));
  const parents=info.pairs===2?["Parallelogram",...right?["Rectangle"]:[],...same?["Rhombus"]:[],...right&&same?["Square"]:[]]:
    info.pairs===1?["Trapezium",...info.equal?["Isosceles trapezium"]:[]]:info.name==="Kite"?["Kite"]:[];
  return {...info,shape,right,same,parents};
}
const degrees=(a:number)=>Number(a.toFixed(2))+"°";
export const polygonFamilies8Labs:Record<PolygonFamilies8Model,Activity>={
  s8FoldTurn:{
    title:"Fold or turn a regular polygon",
    fields:[["Sides",3,24,1],["Mirror position",0,47,1],["Half-steps turned",0,48,1],["Reflection instead of rotation",0,1,1],["Show every mirror",0,1,1]],
    guide:["Predict which positions give an exact match. The fixed polygon has a vertex at the top. The coloured dot tracks that vertex, but is not part of the outline.",
      "One turn step moves halfway to the next corner. Each mirror step turns the line by a quarter of the angle between neighbours. Compare the dashed image with the original and try both odd and even side counts.",
      "Count distinct mirror lines and the turns up to and including one full turn. Which rule works for every regular polygon?"],
    result:v=>{
      const {step,matches,angle,mirror}=folds(v);
      return (v[3]?"Line "+degrees(mirror%180)+" from vertical":"Turn "+degrees(angle))+(matches?" · match":" · different")+" · "+v[0]+" mirrors · order "+v[0]+" · first turn "+degrees(step);
    }
  },
  s8SolidCount:{
    title:"Count a prism or pyramid",
    fields:[["Base sides",3,12,1],["Prism (0) or pyramid (1)",0,1,1],["Turn (°)",0,359,1],["Tilt (°)",-85,85,1],["Trace hidden edges",0,1,1]],
    guide:["Count the corners of one base first. Predict how many more vertices are needed above it.",
      "Drag to rotate and tilt to see below. Trace the hidden edges and count each edge only once. Swap a prism for a pyramid with the same base.",
      "Increase the side count by one. Compare changes in V, F and E. Why does V + F − E stay the same?"],
    result:v=>{
      const {vertices,edges,faces}=meshCounts(v);
      return (v[1]?"Pyramid":"Prism")+" · V "+vertices+" · F "+faces+" · E "+edges+" · V + F − E = "+(vertices+faces-edges);
    }
  },
  s8FamilyTree:{
    title:"Follow a quadrilateral through the family tree",
    fields:[["Shape card",1,8,1],["Clues revealed",0,3,1],["Trace all families",0,1,1]],
    guide:["Predict the most specific name. We use exactly one parallel pair for a trapezium and two distinct lengths for a kite.",
      "Reveal clues one at a time. Follow all branches that apply. A square can reach the same box along two paths.",
      "Try to reverse each family statement. Which card proves the reverse false?"],
    result:([id])=>{
      const {parents}=familyPath(id);
      return ["Quadrilateral",...parents].join(" · ");
    }
  }
};
export const isPolygonFamilies8Model=(m:string):m is PolygonFamilies8Model=>Object.hasOwn(polygonFamilies8Labs,m);
