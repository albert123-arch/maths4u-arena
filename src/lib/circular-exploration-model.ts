/** §3.3 models. Inertial frame, g=10 unless explicitly supplied. */
export const CIRCULAR_G=10;
const valid=(values:number[],positive:number[]=[])=>{if(values.some(v=>!Number.isFinite(v))||positive.some(v=>v<=0))throw Error('Use finite values and positive masses and lengths.');};
export function angularMotion(radius:number,omega:number,mass:number){valid([radius,omega,mass],[radius,mass]);if(omega<0)throw Error('Use a non-negative angular speed.');return{radius,omega,mass,speed:radius*omega,radialAcceleration:radius*omega*omega,radialResultant:mass*radius*omega*omega,period:omega?2*Math.PI/omega:undefined,frequency:omega/(2*Math.PI)};}

export type HorizontalModel='disc'|'counterweight'|'cylinder'|'linked';
export function horizontalCircle(mode:HorizontalModel,m:number,r:number,w:number,mu:number,otherMass:number,outerRadius:number){
 valid([m,r,w,mu,otherMass,outerRadius],[m,r,otherMass]);if(w<0||mu<0)throw Error('Angular speed and friction coefficient must be non-negative.');const g=CIRCULAR_G;
 if(mode==='linked'){if(outerRadius<=r)throw Error('The outer radius must exceed the inner radius.');const outerT=otherMass*outerRadius*w*w,innerT=outerT+m*r*w*w;return{normal:m*g,friction:0,maximum:0,tension:innerT,outerT,feasible:true,direction:'No friction: smooth disc',lower:0,upper:undefined};}
 if(mode==='cylinder'){const normal=m*r*w*w;return{normal,friction:m*g,maximum:mu*normal,tension:0,feasible:m*g<=mu*normal+1e-10,direction:'Upwards',lower:mu>0?Math.sqrt(g/(mu*r)):undefined,upper:undefined};}
 const tension=mode==='counterweight'?otherMass*g:0,normal=m*g,friction=m*r*w*w-tension,maximum=mu*normal;
 return{normal,friction,maximum,tension,feasible:Math.abs(friction)<=maximum+1e-10,direction:Math.abs(friction)<1e-10?'Zero':friction>0?'Inward':'Outward',lower:Math.sqrt(Math.max(0,(tension-maximum)/(m*r))),upper:Math.sqrt((tension+maximum)/(m*r))};
}

export type OrbitModel='pendulum'|'bowl'|'cone';
export function conicalOrbit(mode:OrbitModel,size:number,depth:number,mass:number,alpha=30){valid([size,depth,mass,alpha],[size,depth,mass]);const g=CIRCULAR_G;if(mode==='cone'){if(alpha<=0||alpha>=90)throw Error('Use a semi-vertical angle strictly between zero and ninety degrees.');const a=alpha*Math.PI/180,r=depth*Math.tan(a),v=Math.sqrt(g*depth),omega=v/r;return{radius:r,depth,omega,speed:v,force:mass*g/Math.sin(a),period:2*Math.PI/omega,angle:a};}if(depth>=size)throw Error('The depth must be below the length/radius and positive. The zero-radius static case is not a horizontal orbit.');const radius=Math.sqrt(size*size-depth*depth),omega=Math.sqrt(g/depth);return{radius,depth,omega,speed:radius*omega,force:mass*g*size/depth,period:2*Math.PI/omega,angle:Math.acos(depth/size)};}
