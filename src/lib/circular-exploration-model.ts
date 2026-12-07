/** §3.3 models. Inertial frame, g=10 unless explicitly supplied. */
export const CIRCULAR_G=10;
const valid=(values:number[],positive:number[]=[])=>{if(values.some(v=>!Number.isFinite(v))||positive.some(v=>v<=0))throw Error('Use finite values and positive masses and lengths.');};
export function angularMotion(radius:number,omega:number,mass:number){valid([radius,omega,mass],[radius,mass]);if(omega<0)throw Error('Use a non-negative angular speed.');return{radius,omega,mass,speed:radius*omega,radialAcceleration:radius*omega*omega,radialResultant:mass*radius*omega*omega,period:omega?2*Math.PI/omega:undefined,frequency:omega/(2*Math.PI)};}
