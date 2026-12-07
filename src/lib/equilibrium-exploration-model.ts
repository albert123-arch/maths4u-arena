/** Coplanar static models only. Never extrapolate a valid drawing into post-limit dynamics. */
export const radians=(degrees:number)=>degrees*Math.PI/180;
export const degrees=(radians:number)=>radians*180/Math.PI;
const finite=(...values:number[])=>{if(values.some(v=>!Number.isFinite(v)))throw Error("Use finite model values.");};
export function forceMoment(force:number,distance:number,angle:number){finite(force,distance,angle);if(force<0||distance<0)throw Error("Force magnitude and distance must be non-negative.");const moment=force*distance*Math.sin(radians(angle));return {moment:Math.abs(moment)<1e-10?0:moment,arm:Math.abs(distance*Math.sin(radians(angle)))};}
