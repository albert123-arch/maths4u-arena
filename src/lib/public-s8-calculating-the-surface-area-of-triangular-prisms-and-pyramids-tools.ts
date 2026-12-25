import type {Activity} from "./public-activities";
import type {Mesh} from "./public-solid-view";

export type PrismSurfaces8Model="s8TriangleNet"|"s8PyramidNet";
export const triangleEnds8=[
  [3,4,0],[5,12,0],[8,15,0],[6,4,3],[8,3,4],[10,12,5],[12,8,6]
];
export const pyramidSides8=[[6,5],[8,5],[10,13],[12,10],[14,25],[16,10]];
export function triangleNet8([shape,l,k,,pair]:number[]){
  const [b,h,x]=triangleEnds8[shape-1].map(n=>n*k);
  const a=Number(Math.hypot(b-x,h).toFixed(6)),c=Number(Math.hypot(x,h).toFixed(6));
  const widths=[b,a,c],ends=b*h,areas=[ends,...widths.map(w=>w*l)];
  const perimeter=a+b+c;
  return {a,b,c,h,x,widths,l,perimeter,ends,wrap:perimeter*l,total:ends+perimeter*l,marked:areas[pair]};
}
export function pyramidNet8([shape,k]:number[]){
  const [b,s]=pyramidSides8[shape-1].map(n=>n*k);
  const vertical=Math.sqrt(s*s-b*b/4),one=b*s/2;
  return {b,s,vertical,one,sides:4*one,base:b*b,total:b*b+4*one};
}
export function squarePyramid8(v:number[]):Mesh{
  const {b,vertical}=pyramidNet8(v),r=b/2,y=-vertical/4;
  return {points:[[-r,y,-r],[r,y,-r],[r,y,r],[-r,y,r],[0,y+vertical,0]],faces:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]};
}
export const prismSurfaces8Labs:Record<PrismSurfaces8Model,Activity>={
  s8TriangleNet:{
    title:"Match the prism to its net",
    fields:[["End design",1,7,1],["Length between ends",1,50,.5],["End scale",.5,3,.5],["Turn (°)",0,359,1],["Mark ends, base, right or left",0,3,1],["Look from below",0,1,1]],
    guide:["Turn the prism until you see a triangular end. Match its three sides to the widths of the rectangles in the net.",
      "Highlight each group. Add both triangles once and the three rectangles separately. Change only the length between the ends.",
      "Explain which areas change. Compare the sum of the rectangular areas with the perimeter of the end times the length."],
    result:v=>{const p=triangleNet8(v);return "Marked "+p.marked+" · both ends "+p.ends+" · wrap "+p.wrap+" · total "+p.total}
  },
  s8PyramidNet:{
    title:"Find the height on a triangular face",
    fields:[["Pyramid design",1,6,1],["Scale",.5,3,.5],["Turn (°)",0,359,1],["Mark square base",0,1,1],["Look from below",0,1,1]],
    guide:["Compare the dashed height up a triangular face with the vertical height through the centre. Which becomes a line in the flat net?",
      "Match four equal triangles to the square base. Turn the solid and look underneath to find the fifth face.",
      "Explain why a roof covering and a closed model can require different areas of material."],
    result:v=>{const p=pyramidNet8(v);return "One triangle "+p.one+" · four "+p.sides+" · base "+p.base+" · total "+p.total}
  }
};
export const isPrismSurfaces8Model=(m:string):m is PrismSurfaces8Model=>Object.hasOwn(prismSurfaces8Labs,m);
