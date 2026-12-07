/** Uniform gravity; every displayed point is stopped at the first ground contact. */
export const projectileGravity=10;
export function projectileFlight(speed:number,angleDegrees:number,launchHeight=0){
 if(![speed,angleDegrees,launchHeight].every(Number.isFinite)||speed<0||speed>200||angleDegrees< -90||angleDegrees>90||launchHeight<0||launchHeight>1000)throw Error("Use a non-negative speed and height and an angle from −90° to 90°.");
 const angle=angleDegrees*Math.PI/180,ux=Math.abs(Math.cos(angle))<1e-12?0:speed*Math.cos(angle),uy=speed*Math.sin(angle),time=Math.max(0,(uy+Math.sqrt(uy*uy+2*projectileGravity*launchHeight))/projectileGravity);
 return {ux,uy,launchHeight,time,range:ux*time,greatestHeight:launchHeight+(uy>0?uy*uy/(2*projectileGravity):0),vertical:ux===0};
}
export type ProjectileFlight=ReturnType<typeof projectileFlight>;
export function projectilePoint(flight:ProjectileFlight,time:number){
 if(!Number.isFinite(time))throw Error("Choose a finite elapsed time.");const t=Math.max(0,Math.min(flight.time,time));
 return {time:t,x:flight.ux*t,y:Math.max(0,flight.launchHeight+flight.uy*t-projectileGravity*t*t/2),vx:flight.ux,vy:flight.uy-projectileGravity*t,speed:Math.hypot(flight.ux,flight.uy-projectileGravity*t),direction:Math.atan2(flight.uy-projectileGravity*t,flight.ux)*180/Math.PI};
}

export function projectileHeightCrossings(flight:ProjectileFlight,targetHeight:number){
 if(!Number.isFinite(targetHeight)||targetHeight<0||targetHeight>1000)throw Error("Use a non-negative target height.");
 const disc=flight.uy**2+2*projectileGravity*(flight.launchHeight-targetHeight);if(disc< -1e-10)return [];
 const root=Math.sqrt(Math.abs(disc)<=1e-10*Math.max(1,flight.uy**2)?0:Math.max(0,disc));return [...new Set([(flight.uy-root)/projectileGravity,(flight.uy+root)/projectileGravity].filter(t=>t>=-1e-10&&t<=flight.time+1e-10).map(t=>Math.max(0,Math.min(flight.time,t))))];
}

export function projectileFromTrajectory(linear:number,curvature:number,launchHeight=0){
 if(!Number.isFinite(linear)||!Number.isFinite(curvature)||curvature<=0)throw Error("Use y = Ax − Cx² with finite A and C > 0.");
 const ux=Math.sqrt(projectileGravity/(2*curvature)),uy=linear*ux;return projectileFlight(Math.hypot(ux,uy),Math.atan2(uy,ux)*180/Math.PI,launchHeight);
}
