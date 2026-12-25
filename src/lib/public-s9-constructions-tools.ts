import type {Activity} from "./public-activities";
export type PlanPoint9=[number,number];
export function polar9([x,y]:PlanPoint9,r:number,angle:number):PlanPoint9{
  const t=angle*Math.PI/180;
  return [x+r*Math.cos(t),y-r*Math.sin(t)];
}
export function compass9([mode,mm,step]:number[]){
  const o:PlanPoint9=[160,213],r=mm*2,right=mode===2,angle=right?90:60;
  const a=polar9(o,r,0),b=polar9(o,r,angle),c=polar9(o,r,180);
  const p:PlanPoint9=[a[0]+b[0]-o[0],b[1]];
  const up=polar9(o,.75*r,90),down=polar9(o,.75*r,270);
  const stages=[
    right?"Mark A and C on opposite sides of O with OA = OC.":"Draw OA. Keep the opening OA.",
    right?"Use matching openings greater than OA from A and C. Draw the two crossings.":"Draw arcs of radius OA from O and A. Mark the upper crossing B.",
    right?"Join the crossings. Mark B on the perpendicular with OB = OA.":"Join OB and AB to complete an equilateral triangle.",
    "With opening OA, draw arcs from A and B to meet at P away from O.",
    "Draw OP. The equal radii and shared OP give two congruent triangles."
  ];
  return {o,r,a,b,c,p,up,down,right,angle,action:stages[step-1],report:angle+"° split into "+angle/2+"° and "+angle/2+"°"};
}
export function ring9([type,r,step]:number[]){
  const n=[3,4,6,8][type-1],centre:PlanPoint9=[198,175],circle=2.6*r,delta=360/n;
  const around=(k:number)=>Array.from({length:k},(_,i)=>polar9(centre,circle,90-i*360/k));
  const six=n===3||n===6,marks=around(six?6:4),vertices=around(n);
  const inner=vertices.map(([x,y],i):PlanPoint9=>[(x+vertices[(i+1)%n][0])/2,(y+vertices[(i+1)%n][1])/2]);
  const stages=["Draw a circle. Mark its centre and a starting point.",
    six?"Step the unchanged radius round the circle six times.":"Draw a diameter and construct its perpendicular through the centre.",
    n===3?"Mark every second division.":n===8?"Bisect the four right angles at the centre.":"Use each of the marked divisions.",
    "Join the chosen points in order and close the polygon.",
    "Construct every side midpoint and join the midpoints in order."];
  return {n,centre,circle,delta,marks,vertices,inner,action:stages[step-1],report:n+" sides · central angle "+delta+"° · interior angle "+(180-delta)+"°"};
}
export function sweep9([a,b,minus]:number[]){
  const first=a*15,second=b*15,angle=first+(minus?-second:second);
  return {first,second,angle,report:"Angle between outer rays "+Math.abs(angle)+"°"};
}
export type Arcs9Model="s9CompassSteps"|"s9Inscribe"|"s9JoinAngles";
export const arcs9Labs:Record<Arcs9Model,Activity>={
  s9CompassSteps:{
    title:"Compass and straightedge",
    fields:[["Equilateral or perpendicular",1,2,1],["OA in mm",25,50,1],["Step",1,5,1]],
    guide:["Construct on paper with a sharp pencil. Keep every working arc. Only use a protractor at the end to check.",
      "Advance one step at a time. Note which compass openings stay equal and which may change.",
      "Change OA. Explain why every angle is unchanged."],
    result:v=>compass9(v).report
  },
  s9Inscribe:{
    title:"One circle, four polygons",
    fields:[["Triangle, square, hexagon or octagon",1,4,1],["Radius in mm",20,55,1],["Step",1,5,1]],
    guide:["Choose an outline. Recreate the divisions with a compass and straightedge.",
      "Compare equal central angles and equal chords. What else is needed to call a polygon regular?",
      "Connect the side midpoints. Is the new polygon regular? Explain by symmetry."],
    result:v=>ring9(v).report
  },
  s9JoinAngles:{
    title:"Assemble a larger angle",
    fields:[["First angle in steps of 15°",1,6,1],["Second angle in steps of 15°",1,6,1],["Turn back",0,1,1],["Show measure",0,1,1]],
    guide:["Make a 15° angle by bisecting 60° twice. Choose two constructible angles.",
      "Place them consecutively with a common vertex. Turn back to take a difference instead.",
      "Describe exactly which arcs you would draw for each part without using a protractor."],
    result:v=>sweep9(v).report
  }
};
export const isArcs9Model=(m:string):m is Arcs9Model=>Object.hasOwn(arcs9Labs,m);
