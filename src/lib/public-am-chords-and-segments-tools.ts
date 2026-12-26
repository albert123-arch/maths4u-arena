import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple,toRadians} from "./public-am-radians-tools";

export type AmChordsAndSegmentsModel="amRightChord"|"amHalfAngleChord"|"amSegmentBorder"|"amCutSegment"|"amComplementarySegment";
const field=(label:string,lo:number,hi:number,step=1):Limit=>[label,lo,hi,step];
const view=field("View",0,2),radius=field("Radius in cm",3,15),side=field("Longer arc",0,1);

// Each card gives the radius and the perpendicular distance from the centre.
export const chordCards=[[5,3],[13,5],[10,8],[17,8],[13,12],[25,7],[15,9],[10,6],[5,4],[25,24]];
export const chordTurns=[
  ...Array.from({length:28},(_,i)=>{const angle=(i+4)/10;return {angle,label:String(angle),tex:String(angle)};}),
  ...[30,60,90,120,150,180].map(deg=>({angle:toRadians(deg),...piMultiple(deg)}))
].sort((a,b)=>a.angle-b.angle);
export function chordMark(angle:number){
  let best=0;
  for(let i=1;i<chordTurns.length;i++){
    if(Math.abs(chordTurns[i].angle-angle)<Math.abs(chordTurns[best].angle-angle))best=i;
  }
  return best+1;
}
const mark=field("Angle mark",1,chordTurns.length);
export const chordLayers=["Sector","Triangle","Segment"];
export function segmentGeometry(r:number,angle:number){
  const half=r*Math.sin(angle/2),chord=2*half;
  const distance=angle===Math.PI?0:r*Math.cos(angle/2);
  const smallArc=r*angle,largeArc=r*(2*Math.PI-angle);
  const sector=r*smallArc/2,triangle=half*distance;
  const small=sector-triangle,large=Math.PI*r*r-small;
  return {half,chord,distance,smallArc,largeArc,sector,triangle,small,large};
}

export function chordExperiment(model:AmChordsAndSegmentsModel,values:number[]){
  const right=model==="amRightChord",direct=model==="amHalfAngleChord";
  const border=model==="amSegmentBorder",layers=model==="amCutSegment",compare=model==="amComplementarySegment";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [r,height]=right?chordCards[u-1]:[u,0];
  const given=chordTurns[right?0:v-1];
  const angle=right?2*Math.acos(height/r):given.angle;
  const geometry=segmentGeometry(r,angle);
  const {chord,distance,smallArc,largeArc,sector,triangle,small,large}=geometry;
  const longer=(border||compare)&&w===1,diameter=angle===Math.PI;
  const arc=longer?largeArc:smallArc,perimeter=arc+chord;
  const area=longer?large:small;
  const part=diameter?"Semicircle":longer?"Major segment":"Minor segment";
  const title="Radius "+r+" cm · "+given.label+" rad";
  const reason:string[]=[];
  let header=title,answer="",report="",prompt="";
  if(right){
    const c=Math.round(chord);
    header=v===0?"Radius "+r+" cm · OM "+height+" cm":v===1?"Radius "+r+" cm · AB "+c+" cm":"OM "+height+" cm · AB "+c+" cm";
    answer=String(v===0?c:v===1?height:r);
    prompt=v===0?"Find the chord AB":v===1?"Find the distance OM":"Find the radius OA";
    reason.push("OA^2=OM^2+AM^2","AM=AB/2");
    report="AB = "+c+" cm. OM = "+height+" cm. Radius = "+r+" cm.";
  }else if(direct){
    prompt=diameter?"Check the diameter":"Find AB from the half-angle";
    reason.push("\\frac{AB}{2}="+r+"\\sin\\left(\\frac{"+given.tex+"}{2}\\right)");
    answer=chord.toFixed(2);
    report="Chord ≈ "+answer+" cm. Distance from centre ≈ "+distance.toFixed(2)+" cm.";
  }else if(border){
    prompt=part+" · trace the edge";
    reason.push("P=\\text{arc}+AB","P="+r+"("+(longer?"2\\pi-":"")+given.tex+")+2("+r+")\\sin\\frac{"+given.tex+"}{2}");
    answer=perimeter.toFixed(2);
    report="Arc ≈ "+arc.toFixed(4)+" cm. Chord ≈ "+chord.toFixed(4)+" cm. Perimeter ≈ "+answer+" cm.";
  }else if(layers){
    prompt=w===0?"Start with the sector":w===1?diameter?"The triangle has zero area":"Remove the triangle":"What remains after subtraction?";
    reason.push("A_{\\text{sector}}=\\tfrac12 r^2\\theta","A_{\\text{triangle}}=\\tfrac12 r^2\\sin\\theta");
    answer=[sector,triangle,small][w].toFixed(2);
    report="Sector ≈ "+sector.toFixed(4)+" cm². Triangle ≈ "+triangle.toFixed(4)+" cm². "+chordLayers[w]+" area to 2 d.p. ≈ "+answer+" cm².";
  }else{
    prompt=diameter?"Two equal halves":longer?"Which area must be added?":"Which area must be removed?";
    reason.push("A_{\\text{small}}=\\tfrac12 r^2(\\theta-\\sin\\theta)");
    if(longer)reason.push("A_{\\text{large}}=\\pi r^2-A_{\\text{small}}");
    answer=area.toFixed(2);
    report=part+" area ≈ "+answer+" cm². Whole disc ≈ "+(Math.PI*r*r).toFixed(2)+" cm².";
  }
  return {right,direct,border,layers,compare,u,v,w,mode,r,angle,...geometry,longer,diameter,arc,
    perimeter,area,part,header,reason,answer,report,prompt};
}

export const amChordsAndSegmentsLabs:Record<AmChordsAndSegmentsModel,Activity>={
  amRightChord:{
    title:"Bisect a chord",fields:[field("Card",1,chordCards.length),field("Unknown",0,2),field("Fold",0,1),view],
    guide:["The perpendicular from O meets AB at M. Fold one right triangle over the other to compare AM and BM.",
      "Change which length is hidden. Find the missing length and check it before changing cards.",
      "Can you explain why a chord farther from the centre of the same circle must be shorter?"],
    result:v=>chordExperiment("amRightChord",v).report
  },
  amHalfAngleChord:{
    title:"Sweep a chord across the disc",fields:[radius,mark,view],
    guide:["Slide either endpoint around the upper semicircle. Each angle mark uses radians and the scale includes familiar fractions of a turn.",
      "Look at one right triangle. Predict the chord from the sine of half the central angle. Try a diameter.",
      "Why does the calculation need both a half-angle and a final factor of two?"],
    result:v=>chordExperiment("amHalfAngleChord",v).report
  },
  amSegmentBorder:{
    title:"Walk around a segment",fields:[radius,mark,side,view],
    guide:["Follow the arc and return along the chord. The two coloured pieces below represent their lengths on a common scale.",
      "Change to the opposite arc. The endpoints stay fixed. Compare the two perimeters and explain the difference.",
      "What is counted twice if you add both perimeters?"],
    result:v=>chordExperiment("amSegmentBorder",v).report
  },
  amCutSegment:{
    title:"Separate sector, triangle and segment",fields:[radius,mark,field("Layer",0,2),view],
    guide:["Start with the sector, identify the triangle with two radius sides, then display the curved piece that remains.",
      "Keep the radius fixed and widen the angle until you get a semicircle. Watch the area of the triangle.",
      "Which angle gives the greatest area for the triangle? When can the sector and the segment have equal areas?"],
    result:v=>chordExperiment("amCutSegment",v).report
  },
  amComplementarySegment:{
    title:"Compare the pieces of a disc",fields:[radius,mark,side,view],
    guide:["The chord divides the whole disc into two pieces. The given angle is the smaller central angle or a straight angle.",
      "Shade each piece in turn. The larger piece includes the triangle between the two radii.",
      "Can you obtain the larger area both by addition and by subtraction from the whole disc?"],
    result:v=>chordExperiment("amComplementarySegment",v).report
  }
};
export const isAmChordsAndSegmentsModel=(key:string):key is AmChordsAndSegmentsModel=>Object.hasOwn(amChordsAndSegmentsLabs,key);
