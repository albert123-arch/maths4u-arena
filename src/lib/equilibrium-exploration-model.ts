/** Coplanar static models only. Never extrapolate a valid drawing into post-limit dynamics. */
export const radians=(degrees:number)=>degrees*Math.PI/180;
export const degrees=(radians:number)=>radians*180/Math.PI;
const finite=(...values:number[])=>{if(values.some(v=>!Number.isFinite(v)))throw Error("Use finite model values.");};
export function forceMoment(force:number,distance:number,angle:number){finite(force,distance,angle);if(force<0||distance<0)throw Error("Force magnitude and distance must be non-negative.");const moment=force*distance*Math.sin(radians(angle));return {moment:Math.abs(moment)<1e-10?0:moment,arm:Math.abs(distance*Math.sin(radians(angle)))};}

export function beamReactions(weight:number,load:number,x:number){finite(weight,load,x);if(weight<=0||load<0||x<0||x>8)throw Error("Keep the load on the 8 m beam, with positive beam weight.");const rb=(2*weight+load*(x-2))/4,ra=weight+load-rb;return {ra,rb,gx:(4*weight+x*load)/(weight+load),valid:ra>=-1e-10&&rb>=-1e-10};}
export function hingedHorizontalRod(weight:number,load:number,angle:number){finite(weight,load,angle);if(weight<0||load<0||angle<=0||angle>=180)throw Error("An upward string must make a nonzero angle to the rod.");const tension=(weight/2+load)/Math.sin(radians(angle)),hx=tension*Math.cos(radians(angle)),hy=weight+load-tension*Math.sin(radians(angle));return {tension,hx,hy,magnitude:Math.hypot(hx,hy),direction:degrees(Math.atan2(hy,hx))};}

export function arcCentre(radius:number,totalAngle:number){finite(radius,totalAngle);if(radius<=0||totalAngle<=0||totalAngle>2*Math.PI)throw Error("Use positive radius and an arc angle up to one complete turn.");return radius*Math.sin(totalAngle/2)/(totalAngle/2);}
export function dWire(radius:number,densityRatio:number){finite(radius,densityRatio);if(radius<=0||densityRatio<0)throw Error("Radius must be positive and density nonnegative.");return {arc:2*radius/Math.PI,x:2*densityRatio*radius/(2+densityRatio*Math.PI),y:0};}

export function sectorCentre(radius:number,totalAngle:number){return 2*arcCentre(radius,totalAngle)/3;}
export function rectangularLaminaHole(side:number,hx:number,hy:number){finite(side,hx,hy);if(side<=0||side>=8||hx-side/2<0||hx+side/2>10||hy-side/2<0||hy+side/2>8)throw Error("The square hole must be contained in the 10 by 8 rectangle.");const area=80-side*side;return {area,x:(400-side*side*hx)/area,y:(320-side*side*hy)/area};}

export function axialCylinderHemisphere(height:number,densityRatio:number,cavityRadius:number=1,removed=false){finite(height,densityRatio,cavityRadius);if(height<=0||densityRatio<=0||cavityRadius<=0||cavityRadius>1||removed&&cavityRadius>height)throw Error("Use positive dimensions, density and a contained hemispherical cavity.");const mass=removed?-2*cavityRadius**3/3:2*densityRatio/3,component=removed?height-3*cavityRadius/8:height+3/8,total=height+mass;if(total<=0)throw Error("Remaining mass must be positive.");return {mass,total,component,centroid:(height*height/2+mass*component)/total};}
