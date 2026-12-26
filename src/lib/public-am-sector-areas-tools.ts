import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple,toDegrees,toRadians} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmSectorAreasModel="amDiscShare"|"amSectorScale"|"amSectorInverse"|"amSectorSlices"|"amSectorDesign";
const field=(label:string,lo:number,hi:number,step=1):Limit=>[label,lo,hi,step];
const view=field("View",0,2),radius=field("Radius in cm",2,15);
export const inverseData=[
  [8,15],[10,22],[6,40],[9,12],[12,8],[7,24],
  [5,56],[4,9],[15,16],[8,30],[14,5],[10,48]
];
export const unknownTypes=["Angle","Radius","Radius and angle"];
export const sliceCounts=[4,8,16,32,64];
// Each card gives half the perimeter and the target area. Check any real roots geometrically.
export const designData=[[13,40],[14,48],[14,49],[13,30],[16,48],[13,36],[15,54],[15,50],[14,24],[18,80],[21,108],[13,43]];
export function sectorDesign(card:number,r:number){
  const [h,A]=designData[card-1];
  const P=2*h,delta=h*h-4*A;
  const roots=delta<0?[]:delta===0?[h/2]:[(h-Math.sqrt(delta))/2,(h+Math.sqrt(delta))/2];
  const angle=(x:number)=>2*(h-x)/x;
  const feasible=(x:number)=>angle(x)>0&&angle(x)<2*Math.PI;
  const valid=roots.filter(feasible),trial=r*(h-r),possible=feasible(r);
  const matches=possible&&trial===A;
  const turns=valid.map(x=>ratioLabel(2*(h-x),x));
  const result=valid.map((x,i)=>x+" cm at "+turns[i]+" rad").join(" and ");
  const reject=valid.length===roots.length?"":" The smaller root needs more than a full turn.";
  const message=!possible?"The angle exceeds one turn.":matches?"This radius works.":trial<A?"The trial area is too small.":"The trial area is too large.";
  return {h,P,A,roots,valid,turns,trial,possible,matches,result,reject,message,angle:angle(r)};
}

// Each pair of adjacent wedges contributes two half-chords to the long side.
export function sliceShape(r:number,s:number,n:number){
  const half=s/(2*r*n),a=r*Math.sin(half),b=r*Math.cos(half);
  return {a,b,short:b,long:n*a,sag:r-b,angle:half*2};
}

export function sectorExperiment(model:AmSectorAreasModel,values:number[]){
  const exact=model==="amDiscShare",scale=model==="amSectorScale",inverse=model==="amSectorInverse";
  const slices=model==="amSectorSlices",design=model==="amSectorDesign";
  const [u,v,w]=values,mode=values.at(-1)!;
  const trial=design?sectorDesign(u,v):null;
  const [r,t]=inverse?inverseData[u-1]:trial?[v,0]:[u,v];
  const angle=trial?trial.angle:exact?toRadians(v):slices?v/r:t/10;
  const deg=exact?v:toDegrees(angle);
  const area=trial?trial.trial:exact?r*r*angle/2:slices?r*v/2:r*r*t/20;
  const length=trial?trial.P-2*r:exact?r*angle:slices?v:r*t/10;
  const n=slices?sliceCounts[w-1]:0;
  const reason:string[]=[];
  let header="",prompt="",report="",answer="";
  if(exact){
    const theta=piMultiple(v);
    header="Radius "+r+" cm · "+theta.label+" rad";
    prompt="What fraction of the disc is shaded?";
    answer=piMultiple(v*r*r,360).label;
    report="Fraction of disc = "+ratioLabel(v,360)+". Area = "+answer+" cm².";
    reason.push("A=\\frac{\\theta}{2\\pi}\\times\\pi r^2","A=\\frac12("+r+")^2\\times "+theta.tex);
  }else if(inverse){
    header="Area "+area+" cm² · "+(v===0?"radius "+r+" cm":v===1?angle+" rad":"arc "+length+" cm");
    prompt=v===0?"Recover the angle":v===1?"Recover the radius":"Find the radius and angle";
    if(v===0){
      answer=String(angle);
      reason.push("\\theta=\\frac{2("+area+")}{"+r+"^2}");
      report="Angle = "+angle+" rad.";
    }else if(v===1){
      answer=String(r);
      reason.push("r=\\sqrt{\\frac{2("+area+")}{"+angle+"}}");
      report="Radius = "+r+" cm.";
    }else{
      answer=r+","+angle;
      reason.push("r=\\frac{2("+area+")}{"+length+"}","\\theta=\\frac{"+length+"}{r}");
      report="Radius = "+r+" cm. Angle = "+angle+" rad.";
    }
  }else if(slices){
    header="Radius "+r+" cm · arc "+v+" cm";
    prompt="Which length approaches half the arc?";
    answer=String(area);
    report="Half the arc = "+v/2+" cm. Area = "+answer+" cm².";
    reason.push("A=\\tfrac12 r(r\\theta)=\\tfrac12 rs","A=\\tfrac12("+r+")("+v+")");
  }else if(trial){
    header="Perimeter "+trial.P+" cm · area "+trial.A+" cm²";
    prompt=trial.message;
    answer=trial.valid.join(",")||"none";
    report=trial.roots.length?"Possible sectors · "+trial.result+"."+trial.reject:"No sector fits. The largest area is "+trial.h**2/4+" cm².";
    reason.push("s="+trial.P+"-2r",trial.A+"=r("+trial.h+"-r)","0<\\frac{"+trial.P+"-2r}{r}<2\\pi");
  }else{
    header="Radius "+r+" cm · "+angle+" rad";
    prompt="How does area change with radius?";
    answer=String(area);
    report="Area = "+area+" cm². Arc = "+length+" cm.";
    reason.push("A=\\tfrac12("+r+")^2("+angle+")");
  }
  return {exact,scale,inverse,slices,design,u,v,w,mode,r,angle,deg,area,length,n,trial,
    reason,answer,header,prompt,report};
}

export const amSectorAreasLabs:Record<AmSectorAreasModel,Activity>={
  amDiscShare:{
    title:"Colour a fraction of a disc",fields:[radius,field("Degrees",15,360,15),view],
    guide:["Drag the endpoint. Each of the 24 equal wedges is one twenty-fourth of the disc.",
      "Start with a familiar fraction of a turn. Change to the rest of the disc and check that the areas add to the area of the circle.",
      "How does using radians simplify the product of the fraction and the area of the disc?"],
    result:v=>sectorExperiment("amDiscShare",v).report
  },
  amSectorScale:{
    title:"Scale a sector on a grid",fields:[radius,field("Tenths of a radian",1,60),view],
    guide:["Each small square has side 1 cm. Move the end of the arc or use the angle buttons.",
      "Double the radius at a fixed angle. Compare the area and the arc length before and after. Restore the radius and double only the angle.",
      "Which change quadruples the area? Which change doubles it?"],
    result:v=>sectorExperiment("amSectorScale",v).report
  },
  amSectorInverse:{
    title:"Reconstruct a sector",fields:[field("Card",1,inverseData.length),field("Unknown",0,2),view],
    guide:["Use the area and one more measurement to recover the missing information.",
      "Switch the unknown on the same card. With a known arc, first find the radius from twice the area divided by the arc length.",
      "How do you check that a recovered radius and angle give the original area?"],
    result:v=>sectorExperiment("amSectorInverse",v).report
  },
  amSectorSlices:{
    title:"Rearrange equal wedges",fields:[field("Radius in cm",3,12),field("Arc in cm",3,18),field("Slice stage",1,5),view],
    guide:["The same pieces appear above and below. Alternate the curved edges along the top and bottom without cutting anything away.",
      "Double the number of pieces. Watch the top and bottom straighten. Compare the horizontal side with half the arc and the height with the radius.",
      "Use the limiting rectangle to predict the area. Can you prove it exactly with the arc formula?"],
    result:v=>sectorExperiment("amSectorSlices",v).report
  },
  amSectorDesign:{
    title:"Find all possible designs",fields:[field("Design",1,designData.length),field("Trial radius in cm",1,12,.5),view],
    guide:["Move the trial radius in half-centimetre steps along the graph. The curve gives the area calculated from the fixed perimeter. The horizontal line is the target area.",
      "Try each intersection. The dashed part of the curve requires at least one full turn, so it cannot describe a sector with two exposed radii.",
      "Find a design with two valid radii, one with a repeated root and one with an impossible smaller root. How can the angle test tell them apart?"],
    result:v=>sectorExperiment("amSectorDesign",v).report
  }
};
export const isAmSectorAreasModel=(key:string):key is AmSectorAreasModel=>Object.hasOwn(amSectorAreasLabs,key);
