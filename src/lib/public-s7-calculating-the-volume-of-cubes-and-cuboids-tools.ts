import type {Activity} from "./public-activities";

export function buildVolume([w,d,h]:number[]){
  return {layer:w*d,total:w*d*h};
}
export function stepVolume([a,b,d,h,k]:number[]){
  const base=(a+b)*d*h,cap=a*d*k,tower=a*d*(h+k),low=b*d*h;
  return {base,cap,tower,low,removed:b*d*k,total:base+cap};
}
export function recast([a,b,c,e]:number[]){
  const total=a*b*c,block=e**3;
  return {total,block,count:Math.floor(total/block),rest:total%block};
}
export type VolumeLayersModel="s7BuildVolume"|"s7StepSolid"|"s7Recast";
export const volumeLayersLabs:Record<VolumeLayersModel,Activity>={
  s7BuildVolume:{title:"Look inside a layer",
    fields:[["Length",1,20,1],["Depth",1,20,1],["Height",1,20,1],["Turn (°)",0,359,1],["Whole, separate top or one layer",0,2,1]],
    guide:["Drag the cuboid or use the turn buttons. Estimate the number of unit cubes in one horizontal layer, including the cubes you cannot see.",
      "Show one layer. Count the rows and columns on its top. Restore the whole solid and separate the top layer.",
      "Change the height. Which two dimensions give the number of cubes added each time?"],
    result:v=>{const r=buildVolume(v);return r.layer+" per layer · "+r.total+" cubic units in the whole block";}
  },
  s7StepSolid:{title:"Two cuts through a step",
    fields:[["Tall part length",1,12,1],["Low part length",1,12,1],["Shared depth",1,12,1],["Low height",1,12,1],["Extra height",1,12,1],["Turn (°)",0,359,1],["Vertical cut",0,1,1]],
    guide:["The step extends through the whole depth. Find the length of the base and the height of the taller end.",
      "The coloured pieces show one way of cutting the step. Change the cut and identify the three lengths of each new cuboid.",
      "Compare the two sums. Which cuboid would you remove from a larger block to check your total?"],
    result:v=>{const f=stepVolume(v);return (v[6]?f.tower+" + "+f.low:f.base+" + "+f.cap)+" = "+f.total+" cubic units";}
  },
  s7Recast:{title:"Melt and make equal cubes",
    fields:[["Block length",1,20,1],["Block depth",1,20,1],["Block height",1,20,1],["New cube edge",1,12,1],["Turn (°)",0,359,1],["Show one new cube",0,1,1]],
    guide:["Compare the original cuboid with one proposed cube at the same scale. The edges do not need to fit because the material melts first.",
      "Find both volumes. Divide by the volume of one new cube and count only whole cubes.",
      "Change the edge until nothing remains. What happens if one new cube would need more material than the block contains?"],
    result:v=>{const r=recast(v);return r.count+" complete · "+r.rest+" cubic units left";}
  }
};
export const isVolumeLayersModel=(m:string):m is VolumeLayersModel=>Object.hasOwn(volumeLayersLabs,m);
