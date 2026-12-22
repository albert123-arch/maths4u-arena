import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {compassPoint} from "./public-scale-drawings-tools";

export type RightTriangleRatiosModel="rtMissing"|"rtSides"|"rtSimilar"|"rtLength"|"rtAngle"|"rtRibbon"|"rtChord"|"rtJourney"|"rtLinked"|"rtUnit"|"rtExact";
export const rad=Math.PI/180;
export const approx=(v:number)=>Number(v.toFixed(5));
export const functions=["tan","sin","cos"];
export const roles=["adjacent","opposite","hypotenuse"];
export function dimensions([degrees,side,value]:number[]){
  const a=degrees*rad,hyp=value/[Math.cos(a),Math.sin(a),1][side];
  return {adj:hyp*Math.cos(a),opp:hyp*Math.sin(a),hyp};
}
export function recover([mode,n,d]:number[]){
  if(mode&&n>=d)return null;
  const a=mode===0?Math.atan2(n,d):mode===1?Math.asin(n/d):Math.acos(n/d);
  return {degrees:a/rad,adj:mode===2?n:mode===0?d:Math.sqrt(d*d-n*n),
    opp:mode===2?Math.sqrt(d*d-n*n):n,hyp:mode===0?Math.hypot(n,d):d};
}
export function linked([left,right,h]:number[]){
  const a=h/Math.tan(left*rad),b=h/Math.tan(right*rad);
  return {a,b,span:a+b,leftSide:Math.hypot(a,h),rightSide:Math.hypot(b,h)};
}
export function chord([r,d]:number[]){
  if(d>=r)return null;
  return {half:Math.sqrt((r-d)*(r+d)),angle:Math.acos(d/r)/rad};
}
export function unit(angle:number){
  const x=Math.cos(angle*rad),y=Math.sin(angle*rad);
  return {x,y,tangent:angle%180===90?null:y/x};
}
export const exactRows=[
  ["0","1","0"],["1/2","√3/2","√3/3"],["√2/2","√2/2","1"],
  ["√3/2","1/2","√3"],["1","0","not defined"]
];
export const exactAngles=[0,30,45,60,90];
const side=(label:string):Limit=>[label,1,100,0.1];
const flag=(name:string):Limit=>[name,0,1,1];
const acute=(name:string):Limit=>[name,1,89,1];
const unitResult=(x:number,y:number,t:number|null)=>"sin "+approx(y)+" · cos "+approx(x)+" · tan "+(t===null?"not defined":approx(t));
export const rightTriangleRatiosLabs:Record<RightTriangleRatiosModel,Activity>={
  rtMissing:{
    title:"Recover the missing leg",fields:[side("Known leg"),side("Hypotenuse"),flag("BC given"),flag("Mark C"),flag("Reveal leg")],
    guide:["Identify the leg needed for the ratio.","Subtract squares, then check the positive square root. Swap which leg is given.","Why must the known leg be strictly shorter than AC?"],
    result:([n,h,b])=>h>n?(b?"AB":"BC")+" ≈ "+approx(Math.sqrt(h*h-n*n)):"No right triangle · AC must be longer."
  },
  rtSides:{
    title:"Move the reference angle",fields:[side("AB"),side("BC"),flag("Mark C"),flag("Label roles")],
    guide:["Find the side facing the right angle at B.","Change the marked corner from A to C. Label the sides and compare the two views.","Which name stays with the same side?"],
    result:([a,b,c])=>"Opposite "+(c?"AB":"BC")+" · adjacent "+(c?"BC":"AB")+" · AC ≈ "+approx(Math.hypot(a,b))
  },
  rtSimilar:{
    title:"Stretch a right triangle",fields:[side("Base"),side("Height"),["Scale factor",1,5,0.5],flag("Compare copies")],
    guide:["Predict which ratios will survive an enlargement.","Show the second triangle. Change only the scale factor, then change only the original height.","What is different about changing just one side?"],
    result:([a,b,k])=>"Scaled legs "+approx(k*a)+" and "+approx(k*b)+" · both tangents "+approx(b/a)
  },
  rtLength:{
    title:"Reconstruct the three sides",fields:[acute("Angle in degrees"),["Known side (A O H)",0,2,1],side("Given length"),flag("Label lengths")],
    guide:["Predict which length will be longest. Choose the side you know.","Label the lengths. Keep the angle fixed and double the given length. Now keep the hypotenuse fixed and change the angle.","When is a division needed to recover the hypotenuse?"],
    result:v=>{const p=dimensions(v);return "Adjacent "+approx(p.adj)+" · opposite "+approx(p.opp)+" · hypotenuse "+approx(p.hyp);}
  },
  rtAngle:{
    title:"Recover an acute angle",fields:[["Ratio (tan sin cos)",0,2,1],side("Numerator"),side("Denominator"),flag("Mark angle")],
    guide:["Choose a ratio with the two given sides. Check that the hypotenuse is longest.","Test a ratio above 1 in each mode. When a triangle exists, reveal its angle in degrees.","Why does a tangent of 2 make sense while a sine of 2 does not?"],
    result:v=>{const p=recover(v);return p?"Angle ≈ "+approx(p.degrees)+"° · other angle ≈ "+approx(90-p.degrees)+"°":"No acute angle · the hypotenuse must be longer.";}
  },
  rtRibbon:{
    title:"Slide the end of a ribbon",fields:[side("Perpendicular"),["Offset",-40,40,1],flag("Show shortest path")],
    guide:["Predict which point on the rail is closest to the peg.","Slide the endpoint past the perpendicular foot. Compare the two signs of the same offset.","Why does no diagonal beat the perpendicular distance?"],
    result:([h,x])=>"Ribbon ≈ "+approx(Math.hypot(x,h))+" · shortest "+h+" · angle from vertical ≈ "+approx(Math.atan2(Math.abs(x),h)/rad)+"°"
  },
  rtChord:{
    title:"Bisect a chord",fields:[side("Radius"),["Distance to chord",0,100,0.1],flag("Show radii")],
    guide:["Imagine dropping a perpendicular from the centre to a chord.","Show the two radii. Vary the distance from the centre and compare the half-chords.","What happens when the distance is zero or reaches the radius?"],
    result:v=>{const p=chord(v);return p?"Chord ≈ "+approx(2*p.half)+" · central angle ≈ "+approx(2*p.angle)+"°":v[0]===v[1]?"Tangent · one point of contact.":"No intersection.";}
  },
  rtJourney:{
    title:"Resolve a journey",fields:[["Bearing",0,359,1],side("Distance"),flag("Show components")],
    guide:["Decide the signs of east and north before calculating.","Show the components. Compare 030° and 060°, then add 180° to each bearing.","How does the north reference change which component uses cosine?"],
    result:([a,d])=>{const p=compassPoint(a,d);return "East "+approx(p.x)+" · north "+approx(-p.y);}
  },
  rtLinked:{
    title:"Link two right triangles",fields:[acute("Left angle"),acute("Right angle"),side("Height"),flag("Split base")],
    guide:["Find the length shared by the two right triangles.","Keep the height fixed and increase just the left angle. Split the base and check the two runs.","When do both sloping lengths agree?"],
    result:v=>{const p=linked(v);return "Left run "+approx(p.a)+" · right run "+approx(p.b)+" · base "+approx(p.span);}
  },
  rtUnit:{
    title:"Project a unit radius",fields:[["Angle in degrees",0,360,1],flag("Show projections"),flag("Reflect in x-axis")],
    guide:["Predict the signs of the horizontal and vertical coordinates.","Show the projections. Reflect the point and compare its sine and cosine. Try a vertical radius.","When can the ratio of the coordinates not be calculated?"],
    result:([a,,mirror])=>{const p=unit(mirror?360-a:a);return unitResult(p.x,p.y,p.tangent);}
  },
  rtExact:{
    title:"Build an exact value",fields:[["Angle index",0,4,1],flag("Show exact ratios")],
    guide:["Select 30°, 45° or 60° and identify the two legs.","Compare the diagonal of a unit square with half of an equilateral triangle. Move to 0° or 90° to see the limiting position.","Which ratio has a zero denominator at 90°?"],
    result:([i])=>"sin "+exactRows[i][0]+" · cos "+exactRows[i][1]+" · tan "+exactRows[i][2]
  }
};
export const isRightTriangleRatiosModel=(m:string):m is RightTriangleRatiosModel=>Object.hasOwn(rightTriangleRatiosLabs,m);
