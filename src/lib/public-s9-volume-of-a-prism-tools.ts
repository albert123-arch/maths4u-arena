import type {Activity} from "./public-activities";
import type {Point3} from "./public-solid-view";

export type PrismVolume9Model="s9LayerPrism"|"s9BoredCylinder"|"s9Immersion";
export const sectionNames9=["Rectangle","Right triangle","Trapezium","Stepped end","House end"];
export function layerPrism9([width,height,length,shape,progress]:number[]){
  const w=width/2,h=height/2;
  const nodes=[
    [[-w,-h],[w,-h],[w,h],[-w,h]],
    [[-w,-h],[w,-h],[-w,h]],
    [[-w,-h],[w,-h],[w/2,h],[-w/2,h]],
    [[-w,-h],[w,-h],[w,0],[0,0],[0,h],[-w,h]],
    [[-w,-h],[w,-h],[w,0],[0,h],[-w,0]]
  ][shape-1];
  const area=width*height*[1,.5,.75,.75,.75][shape-1];
  const section=(percent:number):Point3[]=>nodes.map(([x,y])=>[x,y,length*(.5-percent/100)]);
  return {area,total:area*length,swept:area*length*progress/100,front:section(0),back:section(100),slice:section(progress)};
}
export function bore9([radius,height,hole,progress]:number[]){
  const inner=radius*hole/100,area=radius**2-inner**2;
  return {inner,area,total:area*height,swept:area*height*progress/100};
}
export function immersion9([width,depth,edge,percent]:number[]){
  const hidden=edge*percent/100,displaced=edge*edge*hidden,rise=displaced/(width*depth);
  return {rise,displaced,water:12+rise,bottom:12+rise-hidden};
}
export const tidyVolume9=(x:number)=>Number(x.toFixed(5));
const turn:Activity["fields"][number]=["Turn (degrees)",0,359,1];
const layers:Activity["fields"][number]=["Length swept (%)",0,100,5];
export const prismVolume9Labs:Record<PrismVolume9Model,Activity>={
  s9LayerPrism:{
    title:"Sweep a constant cross-section",
    fields:[["Bounding width",.5,60,.5],["Bounding height",.5,60,.5],["Length",.5,80,.5],["End shape",1,5,1],layers,turn,["Show calculation",0,1,1]],
    guide:["Choose an end. The trapezium has a top half as wide as its base. The step removes a quarter of the bounding rectangle. The house has walls half as high as the whole end.",
      "Slide the copper section from one end to the other. Compare its area and the volume swept. Turn the model and look directly at the end.",
      "Find three different end shapes with the same area in the same bounding rectangle. Which dimensions matter for volume?"],
    result:v=>{const r=layerPrism9(v);return "Section "+r.area+" · swept "+tidyVolume9(r.swept)+" · total "+r.total}
  },
  s9BoredCylinder:{
    title:"Slide a circle or a ring",
    fields:[["Outer radius",.5,40,.5],["Length",.5,80,.5],["Hole radius (% of outer)",0,90,5],layers,turn,["Show calculation",0,1,1]],
    guide:["Start with a solid cylinder. Follow the circular section towards the far end. All lengths use the same unit.",
      "Introduce a central hole running the whole length. Predict the fraction of volume removed when the hole radius is half the outer radius.",
      "Compare a thick washer and a long pipe. Reveal the coefficients of π. Values with many decimal places are rounded to five places."],
    result:v=>{const r=bore9(v);return "Section "+tidyVolume9(r.area)+"π · material "+tidyVolume9(r.total)+"π"}
  },
  s9Immersion:{
    title:"Lower a cube into water",
    fields:[["Inside width (cm)",12,30,1],["Inside depth (cm)",12,30,1],["Cube edge (cm)",2,10,1],["Cube height submerged (%)",0,100,5],turn,["Show displacement",0,1,1]],
    guide:["A tank 30 cm high contains water 12 cm deep. Hold a solid cube level. Move it down without spilling any water.",
      "The percentage measures the part of the cube below the new surface. Compare displaced volume with base area times the rise.",
      "Try a wider tank with the same submerged cube. Explain why the water level changes by a smaller amount."],
    result:v=>{const r=immersion9(v);return "Displaced "+tidyVolume9(r.displaced)+" cm³ · rise ≈ "+tidyVolume9(r.rise)+" cm"}
  }
};
export const isPrismVolume9Model=(m:string):m is PrismVolume9Model=>Object.hasOwn(prismVolume9Labs,m);
