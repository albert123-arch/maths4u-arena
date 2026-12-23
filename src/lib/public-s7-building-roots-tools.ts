import type {Activity} from "./public-activities";

export type BuildingRootsModel="s7CubeSum"|"s7PowerGap";
export function cubeBorder(n:number){
  const outer=n*(n+1)/2,inner=outer-n;
  return {inner,outer,area:outer**2,added:outer**2-inner**2};
}
export function powerGap(n:number,p:number){
  const first=n**p,second=(n+1)**p;
  return {first,second,gap:second-first};
}
export const buildingRootsLabs:Record<BuildingRootsModel,Activity>={
  s7CubeSum:{title:"Fit a sum of cubes into a square",fields:[["Last number cubed",1,9,1],["Draw unit grid",0,1,1]],
    guide:["Each L-shaped band adds a cube number of unit squares. Predict how far the next square extends.","Build from 1. For the third band compare the area of the new square with the previous one. Count the extra units without counting a corner twice.","Why does adding the first n cube numbers give a square? Explain the two rectangles in the newest band."],
    result:([n])=>{
      const {outer,area,added}=cubeBorder(n);
      return "New band "+added+" · side "+outer+" · total "+area;
    }},
  s7PowerGap:{title:"Compare consecutive powers",fields:[["First base",1,15,1],["Power",2,3,1]],
    guide:["Predict the gap between two neighbouring powers.","The second bar repeats the first and adds a striped part. Switch between squares and cubes for the same starting number.","How does the gap change as you increase the base? Can you show why consecutive squares differ by an odd number?"],
    result:([n,p])=>{
      const {first,second,gap}=powerGap(n,p);
      return second+" − "+first+" = "+gap;
    }}
};
export const isBuildingRootsModel=(m:string):m is BuildingRootsModel=>Object.hasOwn(buildingRootsLabs,m);
