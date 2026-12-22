import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ScaleDrawingsModel="sdCompass"|"sdRuler"|"sdRoom"|"sdSight"|"sdField";
export const metres=(mm:number,n:number)=>mm*n/1000;
export const rounded=(x:number)=>Number(x.toFixed(3));
export const bearingText=(angle:number)=>String((angle%360+360)%360).padStart(3,"0")+"°";
// Clockwise from north in screen coordinates.
export function compassPoint(angle:number,r:number){
  const a=angle*Math.PI/180;
  return {x:r*Math.sin(a),y:-r*Math.cos(a)};
}
export function field([ab,ac,bc]:number[]){
  if(ab>=ac+bc||ac>=ab+bc||bc>=ab+ac)return null;
  const foot=(ab*ab+ac*ac-bc*bc)/(2*ab);
  const height=Math.sqrt(Math.max(0,ac*ac-foot*foot));
  return {foot,height,area:ab*height/2};
}
export function sight([run,rise,n]:number[]){
  return {angle:Math.atan2(rise,run)*180/Math.PI,distance:metres(Math.hypot(run,rise),n),height:metres(rise,n)};
}
const scale:Limit=["Scale denominator",10,50000,10];
const mm=(name:string):Limit=>[name+" (mm)",10,100,1];
const toggle=(name:string):Limit=>[name,0,1,1];
export const scaleDrawingsLabs:Record<ScaleDrawingsModel,Activity>={
  sdCompass:{
    title:"Turn the drawing ray",fields:[["Clockwise turn",0,359,1],mm("Ray"),scale,toggle("Return direction")],
    guide:["Use the north arrow as zero. Predict which side of north a turn of 300° reaches.","Turn clockwise, then change the length without changing the angle. Add the opposite direction.","How do the two directions differ? Does the scale affect the turn?"],
    result:([a,d,n,reverse])=>bearingText(a)+" · "+metres(d,n)+" m"+(reverse?" · return "+bearingText(a+180):"")
  },
  sdRuler:{
    title:"Move a ruler under the plan",fields:[["Start mark (mm)",0,20,1],mm("Segment"),scale,toggle("Show difference")],
    guide:["Use the marks shown on the drawing. The size of your screen is irrelevant.","Move the start mark and track both readings. Now double the denominator with the segment fixed.","Which change doubles the real distance and which leaves it unchanged?"],
    result:([start,len,n])=>(start+len)+" − "+start+" = "+len+" mm · "+metres(len,n)+" m"
  },
  sdRoom:{
    title:"Lay a grid over a room",fields:[mm("Width"),mm("Depth"),scale,toggle("Grid at 1 cm")],
    guide:["Count whole and partial centimetres along each edge.","Switch on the centimetre grid. Double the denominator while keeping both plan lengths fixed.","Why does the real area change by a different factor from the real perimeter?"],
    result:([w,h,n])=>metres(w,n)+" m × "+metres(h,n)+" m · "+(w*h*n*n/1000000)+" m²"
  },
  sdSight:{
    title:"Compare the two horizontals",fields:[mm("Run"),mm("Rise"),scale,toggle("Upper horizontal")],
    guide:["Use the dashed horizontal through the lower point as the baseline. Predict the angle of elevation.","Show the upper horizontal. Change the run while holding the rise fixed, then change the scale alone.","Why do the angles of elevation and depression agree? What distance does the vertical measure?"],
    result:v=>{const p=sight(v);return "Rise "+p.height+" m · sight line ≈ "+rounded(p.distance)+" m · angle ≈ "+rounded(p.angle)+"°";}
  },
  sdField:{
    title:"Construct a triangular field",fields:[mm("AB"),mm("AC"),mm("BC"),scale,["Construction stage",0,3,1],toggle("Reflect in AB")],
    guide:["Set AB as the base on your own paper. Decide whether the two remaining sides can meet above the line.","Use the steps to draw arcs centred at A and B. Mark C at their intersection. Reflect C and compare the two heights.","What if one length equals or exceeds the sum of the other two?"],
    result:v=>{
      const p=field(v),n=v[3];
      return p?"Perpendicular ≈ "+rounded(p.height)+" mm · real height ≈ "+rounded(metres(p.height,n))+" m · area ≈ "+rounded(p.area*n*n/1000000)+" m²":"No triangle · check the three lengths.";
    }
  }
};
export const isScaleDrawingsModel=(model:string):model is ScaleDrawingsModel=>Object.hasOwn(scaleDrawingsLabs,model);
