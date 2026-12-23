import type {Activity} from "./public-activities";

export function turnKind(n:number){
  return n===0?"zero":n<90?"acute":n===90?"right":n<180?"obtuse":n===180?"straight":n<360?"reflex":"full turn";
}

export function sectors([half,a,b,c,count]:number[]){
  const total=half?180:360,left=total-a-b-c;
  return {total,left,each:left/count,parts:[a,b,c].filter(Boolean)};
}

export function rayPair([a,b,x]:number[]){
  return {gap:360-a-b,y:360-a-b-x};
}

// Base angles at A and C, above and below the internal diagonal AC.
export const joins=[
  [45,45,45,75],[38,65,72,42],[50,50,70,70],[36,36,36,36],
  [52,38,52,38],[55,70,55,70],[30,30,30,30],[72,36,72,36],
  [25,48,40,72],[36,54,72,54],[42,64,67,48],[45,45,45,45],
  [32,42,32,42],[110,25,110,25],[60,30,60,30],[45,60,75,45]
];
export function cornerAngles([a,c,b,d]:number[]){
  return [a+b,180-a-c,c+d,180-b-d];
}
export function glue([a,c,swap]:number[]){
  if(a+c>=180)return null;
  return [a,c,swap?c:a,swap?a:c];
}
export function quadCaption(pair:number[]|null){
  if(!pair)return "Choose two angles totalling less than 180°";
  const corners=cornerAngles(pair);
  return corners.map((n,i)=>"ABCD"[i]+" "+n+"°").join(" · ")+(corners.includes(180)?" · straight corner, outline is a triangle":" · sum 360°");
}
export function pieces([a,b,c]:number[]){
  return [a,b,c,12-a-b-c].map(v=>v*30);
}

export type OneFullTurnModel="s7Sweep"|"s7Sectors"|"s7MoveRay"|"s7Corners"|"s7Glue"|"s7Thirty";
export const oneFullTurnLabs:Record<OneFullTurnModel,Activity>={
  s7Sweep:{title:"Follow a rotating beam",
    fields:[["Turn in degrees",0,360,1],["Clockwise",0,1,1],["Quarter marks",0,1,1]],
    guide:["Start on the ray pointing right. Estimate how many right angles the beam will pass.","Change the turn one degree at a time near 90°, 180° and 360°. Reverse its direction.","Explain how the same end ray could show a small turn or a reflex angle."],
    result:([a])=>a+"° · "+turnKind(a)+" · "+(360-a)+"° left in a revolution"},
  s7Sectors:{title:"Complete a fan",
    fields:[["Full (0) or half (1)",0,1,1],["First angle",0,359,1],["Second angle",0,359,1],["Third angle",0,359,1],["Equal gaps",1,12,1],["Show divisions",0,1,1]],
    guide:["Choose a straight line or a full revolution. Enter up to three known sectors. A zero leaves a sector out.","Predict the size of the uncovered part. Divide that part between the equal gaps and show the divisions.","How can you tell if the given angles already use too much space?"],
    result:v=>{
      const {left,each}=sectors(v);
      return left<=0?"No positive gap remains":"Remaining "+left+"° · each gap "+(Number.isInteger(each)?each:left+"/"+v[4])+"°";
    }},
  s7MoveRay:{title:"Slide a ray between two stops",
    fields:[["First fixed angle",10,160,1],["Second fixed angle",10,160,1],["Moving angle x",1,330,1],["Show y",0,1,1]],
    guide:["The two fixed sectors share a point with x and y. Work out how much is left for x and y together.","Move the ray to enlarge x in steps of 5°. Compare the change in y.","Explain why a fixed sum can have several pairs of answers. Add a condition to pick just one."],
    result:v=>{const {gap,y}=rayPair(v);return y>0?"x + y = "+gap+"° · y = "+y+"°":"Choose x smaller than "+gap+"°";}},
  s7Corners:{title:"Move four corners to a point",
    fields:[["Drawing",1,joins.length,1],["Draw AC",0,1,1],["Gather corners",0,1,1]],
    guide:["Copy a quadrilateral. Mark A, B, C and D in order. Trace each interior angle including any reflex one.","Gather the four angles. Return to the outline and draw AC to count the triangles. Change the drawing.","Would a dart have the same sum? Explain why the triangle argument needs an internal diagonal."],
    result:([index])=>quadCaption(joins[index-1])},
  s7Glue:{title:"Build a shape with twin triangles",
    fields:[["Upper angle at A",15,130,1],["Upper angle at C",15,130,1],["Swap lower ends",0,1,1],["Gather corners",0,1,1]],
    guide:["Copy triangle ABC below AC. First put the same angles together at the ends of the join.","Swap the ends of the lower copy. Predict which of the four boundary angles will change. Check for a straight corner.","How many different shapes can two matching triangles make? Try each shared side."],
    result:v=>quadCaption(glue(v))},
  s7Thirty:{title:"Share twelve angle pieces",
    fields:[["Pieces at A",1,5,1],["Pieces at B",1,5,1],["Pieces at C",1,5,1]],
    guide:["Each piece is worth 30°. Start with twelve and give three corners between one and five pieces each.","Try to leave between one and five pieces for the final corner. List your results in increasing order.","How do you know when the last angle is too large for a convex shape?"],
    result:v=>{const d=pieces(v)[3];return d<=0?"No pieces left for D":"D = "+d+"° · "+(d<180?"all below 180°":"not strictly convex");}}
};
export const isOneFullTurnModel=(m:string):m is OneFullTurnModel=>Object.hasOwn(oneFullTurnLabs,m);
