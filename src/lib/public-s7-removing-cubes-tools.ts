import type {Activity} from "./public-activities";
import type {Point3} from "./public-solid-view";

export const cuts=["Whole cube","Top front right corner","Top front edge","Inside top face","Two neighbours on top","Vertical tunnel"];
export const cubeViews=["Explore","Front","Right","Top"];
export const steps:Point3[]=[[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[-1,0,0],[1,0,0]];

export function carve([n,mode]:number[]){
  const last=n-1,middle=Math.floor(last/2);
  const inside=(x:number,y:number,z:number)=>Math.min(x,y,z)>=0&&Math.max(x,y,z)<n;
  const missing=(x:number,y:number,z:number)=>{
    if(mode===5)return x===middle&&z===middle;
    if(y!==last)return false;
    if(mode===1)return x===last&&z===last;
    if(mode===2)return x===middle&&z===last;
    return z===middle&&(mode===3?x===middle:mode===4&&(x===middle||x===middle+1));
  };
  const plan=[new Set<string>(),new Set<string>(),new Set<string>()];
  let lost=0,gained=0,area=0;
  const blocks:{position:Point3;outer:number[];fresh:number[]}[]=[];
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){
    const cut=missing(x,y,z),outer:number[]=[],fresh:number[]=[];
    steps.forEach(([i,j,k],face)=>{
      if(!inside(x+i,y+j,z+k)){
        if(cut)lost++;
        else outer.push(face);
      }else if(!cut&&missing(x+i,y+j,z+k)){
        fresh.push(face);
        gained++;
      }
    });
    if(!cut){
      plan[0].add(x+","+y);plan[1].add(z+","+y);plan[2].add(x+","+z);
      area+=outer.length+fresh.length;
      blocks.push({position:[x-last/2,y-last/2,z-last/2],outer,fresh});
    }
  }
  return {blocks,lost,gained,area,volume:blocks.length,views:plan.map(s=>s.size)};
}

export type RemovingCubesModel="s7CutLab";
export const removingCubesLabs:Record<RemovingCubesModel,Activity>={
  s7CutLab:{title:"What changes when a cube goes?",
    fields:[["Original edge",3,6,1],["Cut · none, corner, edge, face, pair or tunnel",0,5,1],["Turn (°)",0,359,1],["View · explore, front, right or top",0,3,1],["Count faces",0,1,1]],
    guide:["Start with the full cube. Predict the change in volume and surface area before moving to the next cut. Every little cube has edge one unit.",
      "Turn the model. Dashed outlines mark newly exposed faces. Compare faces lost on the outside with faces uncovered inside the cut. The six cuts are separate experiments.",
      "Try a top view and a front view. A filled square in an outline can hide a missing cube further along the same line of sight. Which view shows the tunnel?"],
    result:v=>{const r=carve(v);return "Volume "+r.volume+" cubic units · surface area "+r.area+" square units";}
  }
};
export const isRemovingCubesModel=(m:string):m is RemovingCubesModel=>Object.hasOwn(removingCubesLabs,m);
