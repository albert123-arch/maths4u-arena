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
 return {time:t,x:flight.ux*t,y:Math.max(0,flight.launchHeight+flight.uy*t-projectileGravity*t*t/2),vx:flight.ux,vy:flight.uy-projectileGravity*t,speed:Math.hypot(flight.ux,flight.uy-projectileGravity*t),direction:Math.hypot(flight.ux,flight.uy-projectileGravity*t)<1e-10?undefined:Math.atan2(flight.uy-projectileGravity*t,flight.ux)*180/Math.PI};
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

export function projectileTargetAngles(speed:number,distance:number,targetHeight:number,launchHeight=0){
 if(![speed,distance,targetHeight,launchHeight].every(Number.isFinite)||speed<=0||speed>200||distance<=0||distance>1000||targetHeight<0||launchHeight<0)throw Error("Use positive speed and horizontal distance and non-negative heights.");
 const a=projectileGravity*distance*distance/(2*speed*speed),b=targetHeight-launchHeight+a,disc=distance*distance-4*a*b;
 if(disc< -1e-10*Math.max(1,distance*distance))return [];
 const root=Math.sqrt(Math.abs(disc)<=1e-10*Math.max(1,distance*distance)?0:Math.max(0,disc));
 return [...new Set([(distance-root)/(2*a),(distance+root)/(2*a)])].map(k=>{const angle=Math.atan(k)*180/Math.PI,flight=projectileFlight(speed,angle,launchHeight),time=distance/flight.ux;return {angle,k,flight,time,direction:Math.atan2(flight.uy-projectileGravity*time,flight.ux)*180/Math.PI};}).filter(v=>v.time>0&&v.time<=v.flight.time+1e-9);
}

export function projectileFromPointAndDirection(x:number,y:number,slope:number,launchHeight=0){
 if(![x,y,slope,launchHeight].every(Number.isFinite)||x<=0||y<0||launchHeight<0)throw Error("Use a positive horizontal position and non-negative heights.");
 const curvature=((y-launchHeight)/x-slope)/x,linear=slope+2*curvature*x,flight=projectileFromTrajectory(linear,curvature,launchHeight),time=x/flight.ux;
 if(time>flight.time+1e-9)throw Error("The stated point lies after ground impact.");return {flight,time};
}
export function projectilePerpendicularImpact(ux:number,uy:number,slope:number){
 if(![ux,uy,slope].every(Number.isFinite)||ux<=0||slope<=0)throw Error("Use a positive horizontal component and a rising ramp gradient.");
 const flight=projectileFlight(Math.hypot(ux,uy),Math.atan2(uy,ux)*180/Math.PI),time=(uy+ux/slope)/projectileGravity;
 if(time<=0||time>=flight.time-1e-9)return undefined;const p=projectilePoint(flight,time),foot=p.x-p.y/slope,other=2*(uy-slope*ux)/projectileGravity-time;
 if(foot<0||other>1e-9&&other<time-1e-9)return undefined;
 return {flight,time,point:p,foot,slope};
}

export function projectileWall(speed:number,angle:number,distance:number,wallHeight:number,launchHeight=0){
 if(![distance,wallHeight].every(Number.isFinite)||distance<=0||wallHeight<0)throw Error("Use a positive wall distance and non-negative wall height.");
 const flight=projectileFlight(speed,angle,launchHeight),arrival=flight.ux>0?distance/flight.ux:Infinity;
 const reaches=Number.isFinite(arrival)&&arrival<=flight.time+1e-9,point=reaches?projectilePoint(flight,arrival):undefined,clearance=point?point.y-wallHeight:undefined;
 const blocked=point!==undefined&&clearance!<=1e-9;return {flight,arrival:reaches?arrival:undefined,point,clearance,blocked,stopTime:blocked?arrival:flight.time};
}
export function projectileIncline(ux:number,uy:number,slope:number){
 if(![ux,uy,slope].every(Number.isFinite)||ux<=0||slope<0)throw Error("Use a positive horizontal component and a non-negative rising gradient.");
 const flight=projectileFlight(Math.hypot(ux,uy),Math.atan2(uy,ux)*180/Math.PI),time=2*(uy-slope*ux)/projectileGravity;
 if(time<=1e-10)return undefined;const p=projectilePoint(flight,time);return {flight,time,point:p,slope,distanceAlong:Math.hypot(p.x,p.y)};
}
export function projectileWallThreshold(angle:number,distance:number,wallHeight:number,launchHeight=0){
 if(![angle,distance,wallHeight,launchHeight].every(Number.isFinite)||angle<=-90||angle>=90||distance<=0||wallHeight<0||launchHeight<0)throw Error("Check the fixed-angle wall data.");
 const a=angle*Math.PI/180,vertical=launchHeight+distance*Math.tan(a)-wallHeight;
 if(vertical<=0)return undefined;return Math.sqrt(projectileGravity*distance**2/(2*Math.cos(a)**2*vertical));
}

export function smoothSurfaceRebound(vx:number,vy:number,surfaceAngle:number,restitution:number){
 if(![vx,vy,surfaceAngle,restitution].every(Number.isFinite)||restitution<0||restitution>1)throw Error("Use finite components and 0 ≤ e ≤ 1.");
 const a=surfaceAngle*Math.PI/180,nx=-Math.sin(a),ny=Math.cos(a),normal=vx*nx+vy*ny,tangent=vx*Math.cos(a)+vy*Math.sin(a);
 if(normal>=0)throw Error("The incident velocity must approach the chosen outward normal.");
 return {vx:vx-(1+restitution)*normal*nx,vy:vy-(1+restitution)*normal*ny,normal,tangent};
}
export function projectileFloorRebound(ux:number,uy:number,restitution:number,launchHeight=0){
 if(![ux,uy,restitution,launchHeight].every(Number.isFinite)||ux<0||uy<0||restitution<0||restitution>1)throw Error("Use non-negative launch components and 0 ≤ e ≤ 1.");
 const first=projectileFlight(Math.hypot(ux,uy),Math.atan2(uy,ux)*180/Math.PI,launchHeight),impact=projectilePoint(first,first.time),outgoingY=-restitution*impact.vy,second=projectileFlight(Math.hypot(ux,outgoingY),Math.atan2(outgoingY,ux)*180/Math.PI);
 return {first,impact,outgoingX:ux,outgoingY,second,totalTime:first.time+second.time,totalRange:impact.x+second.range};
}

export function projectileRampRelease(bottomSpeed:number,rise:number,angle:number){
 if(![bottomSpeed,rise,angle].every(Number.isFinite)||bottomSpeed<0||rise<0||angle<0||angle>90)throw Error("Use non-negative speed and rise and an upward ramp angle.");
 const speedSquared=bottomSpeed**2-2*projectileGravity*rise;if(speedSquared<0)return undefined;const speed=Math.sqrt(speedSquared);return {speed,flight:projectileFlight(speed,angle,rise)};
}
export function projectileCircleRelease(initialSpeed:number,radius:number,lowestHeight:number){
 if(![initialSpeed,radius,lowestHeight].every(Number.isFinite)||initialSpeed<0||radius<=0||lowestHeight<0)throw Error("Use positive radius and non-negative speed and lowest height.");
 const cosine=(2*projectileGravity*radius-initialSpeed**2)/(3*projectileGravity*radius);if(cosine< -1-1e-12||cosine>1e-12)return undefined;
 const c=Math.max(-1,Math.min(0,cosine)),sine=Math.sqrt(1-c*c),speedSquared=-projectileGravity*radius*c,speed=Math.sqrt(speedSquared),height=lowestHeight+radius*(1-c),vx=speed*c,vy=speed*sine;
 return {angle:Math.acos(c)*180/Math.PI,height,vx,vy,speedSquared,greatestHeight:height+vy**2/(2*projectileGravity)};
}
