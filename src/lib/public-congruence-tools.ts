import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type CongruenceModel="cgMove"|"cgMeasure"|"cgCut"|"cgFacts"|"cgCompass"|"cgFold";
const edge=(name:string):Limit=>[name,1,12,1];
const turn:Limit=["Turn",0,270,90];
const flag=(name:string):Limit=>[name,0,1,1];
export const facts=[
  ["SSS","Three sides","AB, BC and AC"],
  ["SAS","Two sides and their included angle","AB, angle B and BC"],
  ["ASA","Two angles and the side between","Angle A, AB and angle B"],
  ["RHS","Right angle, hypotenuse and one other side","Angle B is 90°, AC and AB"],
  ["AAA","Three angles","Angles A, B and C"]
];
export function rayIntersections(radius:number){
  // Intersect y = 0 with the circle of centre (8,6). Exclude a zero base.
  if(radius<6)return [];
  if(radius===6)return [8];
  const offset=Math.sqrt(radius*radius-36);
  return [8-offset,8+offset].filter(n=>n>0);
}
export const congruenceLabs:Record<CongruenceModel,Activity>={
  cgMove:{
    title:"Trace and turn",fields:[turn,flag("Reflect"),["Scale (%)",70,125,5],flag("Overlay")],
    guide:["The dots mark the same corner on the two patterns.","Lay the copy over the original, undo the reflection and turn it to fit. Change the size and try again.","What does an exact match require beyond having equal angles?"],
    result:([t,r,k,over])=>k!==100?"Similar, different sizes":"Congruent · "+(over&&!t&&!r?"exact fit on the screen":"a rigid motion gives an exact fit")
  },
  cgMeasure:{
    title:"Same area or exact fit?",fields:[edge("Width A"),edge("Height A"),edge("Width B"),edge("Height B")],
    guide:["Compare rectangles drawn with the same unit.","Try equal areas, then try equal perimeters. Match the edges after a quarter turn.","Does the area alone tell you the dimensions?"],
    result:([w,h,x,y])=>"Areas "+w*h+" and "+x*y+" · perimeters "+2*(w+h)+" and "+2*(x+y)+" · "+
      (w===x&&h===y||w===y&&h===x?"congruent":"not congruent")
  },
  cgCut:{
    title:"Divide a rectangular tile",fields:[["Top mark",0,10,1],["Bottom mark",0,10,1],flag("Turn left piece")],
    guide:["Both marks are measured from the left of a 10 by 6 tile.","Rotate the left piece through 180° about the centre. Move a mark until it covers the right piece exactly.","What do the two mark distances add to when the pieces match?"],
    result:([a,b])=>"Areas "+3*(a+b)+" and "+3*(20-a-b)+" · "+(a+b===10?"congruent by a half turn":a+b===0||a+b===20?"cut on an edge":"unequal areas")
  },
  cgFacts:{
    title:"Read only the marks",fields:[["Fact set",1,5,1],flag("Show test")],
    guide:["Identical marks stand for given equalities. Ignore any unmarked features.","Switch between sets of facts. Decide whether the facts force the same size, then show the test.","Which angle is between two known sides? Which side is opposite a right angle?"],
    result:([set])=>facts[set-1][0]+(set===5?" · angles alone give similarity":" · the facts guarantee congruence")
  },
  cgCompass:{
    title:"A circle meets a ray",fields:[["Radius QR",4,12,1],flag("Show triangles")],
    guide:["P is the start of the ray. Q is 8 units along and 6 units above P. The distance PQ is 10.","R lies to the right of P and on the circle centred at Q. Try radii 5, 6, 7 and 10.","Why might two sides and an angle away from their join fit two triangles?"],
    result:([r])=>{
      const pts=rayIntersections(r);
      return pts.length+" possible "+(pts.length===1?"triangle":"triangles")+(pts.length?" · PR ≈ "+pts.map(x=>Number(x.toFixed(2))).join(" or "):"");
    }
  },
  cgFold:{
    title:"Fold a kite",fields:[edge("Left reach"),edge("Right reach"),["Top height",4,10,1],flag("Fold left")],
    guide:["The horizontal line meets the vertical diagonal TB at O at a right angle.","Fold L across TB. Keep the heights fixed and vary the right reach until L lands on R.","Which segments are common to both triangles? Which equalities need a reason?"],
    result:([l,r,h])=>l===r?"Congruent halves · TL = TR and BL = BR":"Unequal reaches · areas "+l*(h+4)/2+" and "+r*(h+4)/2
  }
};
export const isCongruenceModel=(m:string):m is CongruenceModel=>Object.hasOwn(congruenceLabs,m);
