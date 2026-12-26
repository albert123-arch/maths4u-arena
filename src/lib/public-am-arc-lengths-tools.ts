import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple,toDegrees,toRadians} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmArcLengthsModel="amRimFraction"|"amRimTape"|"amMissingArcData"|"amEdgeWalk"|"amCurvedBand";
const field=(label:string,lo:number,hi:number,step=1):Limit=>[label,lo,hi,step];
const view=field("View",0,2),radius=field("Radius in cm",2,20),sweep=field("Tenths of a radian",1,60);

// The angle is stored as a whole number of tenths. The measurements on the cards are exact.
export const arcPairs=[
  [8,15],[5,24],[9,14],[6,45],[12,8],[10,36],
  [4,55],[15,12],[7,25],[14,15],[16,6],[18,35]
];
export const edgeParts=["Arc","First radius","Second radius","Chord"];
export function arcExperiment(model:AmArcLengthsModel,values:number[]){
  const fraction=model==="amRimFraction",tape=model==="amRimTape",missing=model==="amMissingArcData";
  const walk=model==="amEdgeWalk",band=model==="amCurvedBand";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [r,t]=missing?arcPairs[u-1]:[u,band?w:v];
  const angle=fraction?toRadians(v):t/10,deg=fraction?v:toDegrees(angle);
  const width=band?v:0,outer=r+width;
  const arc=fraction?r*angle:r*t/10,perimeter=fraction?r*(angle+2):r*(t+20)/10;
  const knownP=missing&&w===1,findR=missing&&v===1;
  const given=knownP?perimeter:arc;
  const mask=walk?w:0,correct=mask===7;
  const sectorBand=((2*r+width)*t+20*width)/10;
  const exact=piMultiple(r*v),theta=piMultiple(v),share=ratioLabel(v,360);
  const degreesLabel=fraction?v+"°":angle+" rad";
  const reason:string[]=[];
  let answer="",report="",header="",prompt="";
  if(fraction){
    answer=exact.label;
    header="Radius "+r+" cm · "+theta.label+" rad";
    prompt="What fraction of the rim is marked?";
    reason.push("\\frac{s}{2\\pi r}=\\frac{\\theta}{2\\pi}",
      "s=2\\pi("+r+")\\times\\frac{"+v+"}{360}");
    report="Fraction of a turn = "+share+". Arc = "+answer+" cm.";
  }else if(missing){
    answer=String(findR?r:angle);
    header=(knownP?"Perimeter ":"Arc ")+given+" cm · "+(findR?angle+" rad":"radius "+r+" cm");
    prompt=findR?"Find the radius":"Find the angle in radians";
    reason.push(knownP?"P=r(2+\\theta)":"s=r\\theta");
    if(findR)reason.push("r=\\frac{"+given+"}{"+(knownP?"2+":"")+angle+"}");
    else reason.push("\\theta=\\frac{"+given+"}{"+r+"}"+(knownP?"-2":""));
    report=findR?"Radius = "+answer+" cm.":"Angle = "+answer+" rad.";
  }else if(walk){
    header="Radius "+r+" cm · "+degreesLabel;
    prompt=correct?"Exactly one complete boundary":mask&8?"Does the chord follow the edge?":"Trace the whole edge";
    answer=String(perimeter);
    reason.push("s="+r+"\\times "+angle,"P=s+2("+r+")");
    report="Arc = "+arc+" cm. Sector perimeter = "+answer+" cm. "+(correct?"Your edges match.":"Choose the arc and both radii.");
  }else if(band){
    header="Inner radius "+r+" cm · width "+width+" cm";
    prompt="Which straight pieces are exposed?";
    answer=String(sectorBand);
    reason.push("R="+r+"+"+width,"P=("+outer+"+"+r+")\\times "+angle+"+2("+width+")");
    report="Arcs = "+outer*t/10+" cm and "+arc+" cm. Ends = "+2*width+" cm in total. Perimeter = "+answer+" cm.";
  }else{
    header="Radius "+r+" cm · "+degreesLabel;
    prompt="How far does the tip travel?";
    answer=String(arc);
    reason.push("s=r\\theta="+r+"\\times "+angle);
    report="Arc = "+answer+" cm. Sector perimeter = "+perimeter+" cm.";
  }
  return {fraction,tape,missing,walk,band,mode,u,v,w,r,deg,angle,width,outer,
    arc,perimeter,
    knownP,findR,given,mask,correct,theta,share,header,prompt,answer,report,reason};
}

export const amArcLengthsLabs:Record<AmArcLengthsModel,Activity>={
  amRimFraction:{
    title:"Measure a fraction of a turn",fields:[radius,field("Degrees",15,360,15),view],
    guide:["Move the end of the arc anticlockwise. The strip shows the same fraction of a whole circumference.",
      "Use the buttons to compare a quarter turn, its longer partner and a full turn. Keep the angle fixed and change the radius.",
      "Can you cancel the full turn in radians against the circumference to recover the arc formula?"],
    result:v=>arcExperiment("amRimFraction",v).report
  },
  amRimTape:{
    title:"Unroll a curved tape",fields:[radius,sweep,view],
    guide:["The diagram rescales to fit. The straight strip and the arc use the same scale. Each tick marks one more radius length.",
      "Start with one radian. Double the radius, then restore it and double the angle. Compare the lengths.",
      "If the new radius is twice as large, which change of angle keeps the length fixed?"],
    result:v=>arcExperiment("amRimTape",v).report
  },
  amMissingArcData:{
    title:"Recover a missing measurement",fields:[field("Card",1,arcPairs.length),field("Find radius",0,1),field("Use perimeter",0,1),view],
    guide:["Use the given length and the remaining measurement. A highlighted curve gives an arc and the entire outline gives a perimeter.",
      "Swap the unknown. Switch between an arc and a perimeter for the same sector. Solve again before you check.",
      "When should you subtract two radii, and when do you have to factor out the radius instead?"],
    result:v=>arcExperiment("amMissingArcData",v).report
  },
  amEdgeWalk:{
    title:"Trace the sector boundary",fields:[radius,sweep,field("Edge selection",0,15),view],
    guide:["Select the pieces that follow the edge of the shaded sector. Selected pieces appear in a solid highlight.",
      "Try a small turn and then a reflex turn. Test whether the dashed chord belongs to the boundary in either case.",
      "Compare the length you need for the curved edge with the length for the whole outline."],
    result:v=>arcExperiment("amEdgeWalk",v).report
  },
  amCurvedBand:{
    title:"Measure the edge of a circular band",fields:[field("Inner radius in cm",2,10),field("Width in cm",1,6),sweep,view],
    guide:["The two arcs share a centre and an angle. The two short ends each have length equal to the width.",
      "Change the angle with the pointer. Increase the inner radius keeping the width fixed, then change only the width.",
      "Which change affects both curved lengths? Which change also affects the straight ends?"],
    result:v=>arcExperiment("amCurvedBand",v).report
  }
};
export const isAmArcLengthsModel=(key:string):key is AmArcLengthsModel=>Object.hasOwn(amArcLengthsLabs,key);
