import type {Activity} from "./public-activities";
import {exactPi} from "./public-p1-radians-tools";

export type P1SegmentsModel="p1SplitChord"|"p1ChordTest"|"p1TriangleSweep"|"p1SegmentLayers"|"p1CutDisc";
const pi=Math.PI;
const show=(v:number)=>String(Number(v.toFixed(4)));

export function segmentTrial(model:P1SegmentsModel,[step,i,j,view]:number[]){
  const split=model==="p1SplitChord",test=model==="p1ChordTest",sweep=model==="p1TriangleSweep";
  const layers=model==="p1SegmentLayers",cut=model==="p1CutDisc";
  const valid=!test||step<=2*i;
  const minor=test?2*Math.asin(Math.min(1,step/(2*i))):cut?2*Math.acos(Math.abs(step)/10):step*pi/12;
  const major=minor<pi&&((test&&j===1)||(cut&&step<0));
  const angle=major?2*pi-minor:minor;
  const chord=2*i*Math.sin(minor/2),distance=i*Math.cos(minor/2);
  const triangle=chord*distance/2,sector=i*i*minor/2;
  const small=sector-triangle,large=pi*i*i-small;
  const area=major?large:small,arc=i*angle,perimeter=arc+chord;
  const exact=exactPi(Math.max(1,step),12).text;
  const state=minor===pi?"Semicircle":major?"Major segment":"Minor segment";
  let title="",caption="",hint="",report="",tex="";
  if(split){
    title=j?"Bisect the chord":"Join O to A and B";
    caption="r = "+i+" cm · angle AOB = "+exact+" rad";
    hint="The radii are equal. Fold along the perpendicular from O to AB to see two congruent right triangles. M is halfway along AB.";
    tex="AM="+i+"\\sin\\left("+exactPi(step,24).tex+"\\right)";
    report="Half chord "+show(chord/2)+" cm. AB ≈ "+show(chord)+" cm. OM ≈ "+show(distance)+" cm.";
  }else if(test){
    title=valid?state:"Can this chord fit?";
    caption="r = "+i+" cm · proposed chord "+step+" cm";
    hint="A chord cannot exceed the diameter. If it fits, find the smaller angle first. Decide which arc you want.";
    tex=valid?"\\theta_{\\rm small}=2\\arcsin\\frac{"+step+"}{"+2*i+"}":step+">2\\times"+i;
    report=valid?"Smaller angle ≈ "+show(minor)+" rad. Selected arc ≈ "+show(arc)+" cm. Selected angle ≈ "+show(angle)+" rad.":
      "Impossible chord. The diameter is only "+2*i+" cm.";
  }else if(sweep){
    title=j?"Compare supplementary angles":"Base and height";
    caption="r = "+i+" cm · angle AOB = "+step*15+"°";
    hint="Compare the height of the triangle with half the chord. Supplementary angles swap these two lengths.";
    tex="T=\\tfrac12\\times"+i+"^2\\sin\\left("+exactPi(step,12).tex+"\\right)";
    report="Base ≈ "+show(chord)+" cm. Height ≈ "+show(distance)+" cm. Triangle ≈ "+show(triangle)+" cm². "+
      (step===6?"Maximum area.":"Same area at "+(12-step)*15+"°.");
  }else if(layers){
    title=["Start with the sector","Remove the triangle","Keep the curved piece"][j];
    caption="r = "+i+" cm · angle AOB = "+exact+" rad";
    hint="A segment lies between a chord and its arc. Keep full calculator precision for the sector and triangle before subtracting.";
    tex="S=\\tfrac12\\times"+i+"^2\\left(\\theta-\\sin\\theta\\right)";
    report="Sector ≈ "+show(sector)+" cm². Triangle ≈ "+show(triangle)+" cm². Segment ≈ "+show(small)+" cm².";
  }else{
    title=state+(j?" · boundary":" · area");
    caption="r = "+i+" cm · cut at "+step*10+"% of r";
    hint="Keep the piece to the right of the cut. A negative position puts the centre inside it. The straight cut is part of both boundaries.";
    tex=j?"P=r\\theta+AB":"S=\\tfrac12 r^2(\\theta-\\sin\\theta)";
    report="Angle ≈ "+show(angle)+" rad. Area ≈ "+show(area)+" cm². Perimeter ≈ "+show(perimeter)+" cm.";
  }
  return {step,i,j,view,split,test,sweep,layers,cut,valid,major,minor,angle,chord,distance,triangle,sector,
    small,large,area,arc,perimeter,title,caption,hint,tex,report};
}

function lab(model:P1SegmentsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>segmentTrial(model,v).report};
}
export const p1SegmentsLabs:Record<P1SegmentsModel,Activity>={
  p1SplitChord:lab("p1SplitChord","Bisect a chord",[["Steps of 15°",1,11,1],["Radius",2,16,1],["Show midpoint",0,1,1]],[
    "Join the endpoints to the centre.","Reveal M and identify the opposite side for the half-angle.","Predict the distance from O to the chord as the angle grows."
  ]),
  p1ChordTest:lab("p1ChordTest","Recover an angle from a chord",[["Chord",2,24,1],["Radius",3,14,1],["Long arc",0,1,1]],[
    "Try a chord almost as long as a diameter.","Switch arcs and compare the two angles.","Increase the chord until it no longer fits."
  ]),
  p1TriangleSweep:lab("p1TriangleSweep","Make the largest triangle",[["Steps of 15°",1,11,1],["Radius",3,16,1],["Compare",0,1,1]],[
    "Change the angle between the radii.","Compare two triangles with supplementary angles.","Find when the triangles coincide and explain the maximum."
  ]),
  p1SegmentLayers:lab("p1SegmentLayers","Take a triangle out of a sector",[["Steps of 15°",1,11,1],["Radius",2,16,1],["Layer",0,2,1]],[
    "Mark the sector and identify the two radii.","Separate the triangle along its base.","Compare the remaining curved area with the full sector."
  ]),
  p1CutDisc:lab("p1CutDisc","Slide a cut through a disc",[["Cut in tenths",-9,9,1],["Radius",2,16,1],["Boundary",0,1,1]],[
    "Move the chord through the centre.","Keep the region on the right and compare opposite positions.","Trace the perimeter and see why both pieces need the chord."
  ])
};
export const isP1SegmentsModel=(key:string):key is P1SegmentsModel=>Object.hasOwn(p1SegmentsLabs,key);
