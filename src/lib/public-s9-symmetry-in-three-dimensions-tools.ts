import type {Activity} from "./public-activities";
import type {Point3} from "./public-solid-view";

// The bounding box is centred at the origin. A mirror of a union of axis-aligned
// cubes must preserve the three face-normal directions, up to sign and permutation.
// It can reverse one coordinate or exchange two, with signs. These are all nine.
const normals:Point3[]=[[1,0,0],[0,0,1],[0,1,0],[1,0,1],[1,0,-1],[1,1,0],[1,-1,0],[0,1,1],[0,1,-1]];
export const mirrorLabels9=["Left and right","Front and back","Horizontal middle","Vertical diagonal 1","Vertical diagonal 2","Slope across width 1","Slope across width 2","Slope across depth 1","Slope across depth 2"];
export function towerCode9(heights:number[]){
  return 1+heights.reduce((s,h,i)=>s+(h-1)*3**i,0);
}
const dot=(p:Point3,q:Point3)=>p.reduce((s,x,i)=>s+x*q[i],0);
export function flipPoint9(p:Point3,k:number){
  const n=normals[k-1],factor=2*dot(n,p)/dot(n,n);
  return p.map((x,j)=>x-factor*n[j]) as Point3;
}
export function blockMirror9([code,k]:number[]){
  const heights=Array.from({length:9},(_,i)=>1+Math.floor((code-1)/3**i)%3);
  const h=Math.max(...heights);
  const cells=heights.flatMap((n,i)=>Array.from({length:n},(_,j):Point3=>[i%3-1,j-(h-1)/2,Math.floor(i/3)-1]));
  const keys=new Set(cells.map(p=>p.join(",")));
  const unmatched=(t:number)=>cells.map(p=>flipPoint9(p,t)).filter(p=>!keys.has(p.join(",")));
  const valid=normals.flatMap((_,i)=>unmatched(i+1).length?[]:[i+1]);
  const n=normals[k-1],zero=n.indexOf(0),a=(zero+1)%3,b=(zero+2)%3;
  const plane=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]):Point3=>{
    const p:Point3=[0,0,0];
    p[zero]=1.75*u;
    p[a]=n[b]*1.75*v;
    p[b]=-n[a]*1.75*v;
    return p;
  });
  return {heights,cells,plane,valid,misses:unmatched(k)};
}
export type MirrorPlanes9Model="s9BlockMirror";
export const mirrorPlanes9Labs:Record<MirrorPlanes9Model,Activity>={
  s9BlockMirror:{
    title:"Build a solid on nine columns",
    fields:[["Design number",1,19683,1],["Mirror candidate",1,9,1],["Turn (degrees)",0,359,1],["Show reflection",0,1,1]],
    guide:["Read the plan from back to front as seen at zero turn. Tap a height to cycle from one to three cubes. There are no gaps under a cube.",
      "Try a plane through the centre of the bounding box. Predict whether every cube has a partner, then reveal the reflected centres. A dot at an empty position rules the plane out.",
      "The nine candidates cover three straight cuts and six diagonal cuts. A mirror must take the flat outside faces to faces with the same three possible directions. Make a design with no mirror planes."],
    result:v=>{const p=blockMirror9(v);return p.cells.length+" cubes · "+p.valid.length+" mirror planes · "+(p.misses.length?"no match":"match")}
  }
};
export const isMirrorPlanes9Model=(m:string):m is MirrorPlanes9Model=>Object.hasOwn(mirrorPlanes9Labs,m);
