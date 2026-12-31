import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {directImpact} from "./public-fm-impact";

function equal(m:number,u:number,e:number){
  return directImpact({m,M:m,u,U:0,e},[0,0,0,0],"","");
}

function arc(edge:boolean,e:number,value:number){
  const g=10,h=edge?value:0,u=edge?equal(1,8,e).V:value,v=edge?0:10*e;
  const duration=(v+Math.sqrt(v*v+2*g*h))/g;
  const peak=h+v*v/(2*g),range=u*duration;
  const scale=Math.min(324/range,165/peak);
  const at=(frame:number)=>{
    const t=duration*frame/16,x=u*t,y=Math.max(0,h+v*t-g*t*t/2);
    return {t,x,y,X:58+scale*x,Y:249-scale*y,vy:v-g*t};
  };
  const path=Array.from({length:81},(_,n)=>at(n/5)).map(p=>p.X+","+p.Y).join(" ");
  const setup=edge?"A strikes a stationary equal particle B at a table edge at 8 m/s. Pair e = "+e+". B leaves horizontally from "+h+" m. Track B only.":
    "A smooth floor receives a particle at ("+u+", −10) m/s. Floor e = "+e+". Track the motion after contact.";
  return {kind:"arc" as const,edge,g,e,h,u,v,peak,duration,range,at,path,
    formula:"x=u_xt,\\quad y=h+u_yt-\\tfrac12gt^2",
    guide:setup+" Use g = 10 m/s² and ignore air resistance. Predict the range before changing one setting.",
    tip:edge?"Use the shared momentum and restitution equations for the launch speed. The fall time depends on height alone.":
      "The tangent speed survives. The normal rebound speed sets the flight duration. Only the flight is shown.",
    report:"Launch = ("+f(u)+", "+f(v)+") m/s. Range = "+f(range)+" m.",
    columns:["Stage","t (s)","x (m)","y (m)"],caption:"Position after the impact, to 3 d.p. where needed",
    rows:[0,8,16].map((n,i)=>{const p=at(n);return [["Launch","Halfway","Arrival"][i],f(p.t),f(p.x),f(p.y)]})};
}

function spring(e:number,k:number){
  const m=2,pair=equal(m,8,e),speed=pair.V,omega=Math.sqrt(k/m);
  const max=speed/omega,duration=Math.PI/(2*omega);
  const at=(n:number)=>{
    const t=duration*n/16,x=max*Math.sin(omega*t),v=speed*Math.cos(omega*t);
    return {t,x,v,K:m*v*v/2,E:k*x*x/2};
  };
  return {kind:"spring" as const,e,k,m,pair,max,duration,at,
    formula:"\\tfrac12 m v_B^2=\\tfrac12 k x_{\\max}^2",
    guide:"Two 2 kg carts collide with e = "+e+". A enters at 8 m/s. B is stationary against a relaxed spring of stiffness "+k+" N/m. Neglect its impulse during contact. Follow B to maximum compression on a smooth track.",
    tip:"Use the energy of B just after contact. For the animation the exact displacement is sinusoidal, with angular frequency equal to the square root of stiffness divided by mass.",
    report:"B starts at "+f(speed)+" m/s. Maximum compression = "+f(max)+" m.",
    columns:["Stage","x (m)","KE (J)","Spring (J)"],caption:"Compression and energy of B and the spring, to 3 d.p. where needed",
    rows:[0,8,16].map((n,i)=>{const p=at(n);return [["Start","Half time","Limit"][i],f(p.x),f(p.K),f(p.E)]})};
}

function loop(u:number,e:number){
  const m=1,g=10,r=2,pair=equal(m,u,e),speed=pair.V;
  const complete=speed**2>=5*g*r;
  // All presets have v² > 2gr. Contact therefore lasts beyond the side of the circle.
  const limit=complete?Math.PI:Math.acos((2*g*r-speed*speed)/(3*g*r));
  const at=(n:number)=>{
    const angle=n*limit/16,h=r*(1-Math.cos(angle)),v2=speed*speed-2*g*h;
    const N=m*(v2/r+g*Math.cos(angle));
    return {angle,h,v2,N:Math.max(0,N),x:220+94*Math.sin(angle),y:163+94*Math.cos(angle)};
  };
  const last=at(16),status=complete?"Reaches the top":"Loses contact";
  return {kind:"circle" as const,u,e,m,g,r,pair,complete,limit,at,status,
    formula:"N=m(v^2/r+g\\cos\\theta)",
    guide:"A strikes stationary B at "+u+" m/s. Equal 1 kg masses, pair e = "+e+". B enters the inside of a smooth vertical loop at its base. Radius 2 m, g = 10 m/s². Step by angle from the downward radius. Where can contact fail?",
    tip:"Use energy to find speed, then take inward as positive. Stop if the required reaction would turn negative. The diagram advances by angle, not elapsed time.",
    report:status+" at "+f(last.angle*180/Math.PI)+"°. Entry speed = "+f(speed)+" m/s.",
    columns:["Stage","h (m)","v (m/s)","N (N)"],caption:"Height, speed and inward reaction, to 3 d.p. where needed",
    rows:[0,8,16].map((n,i)=>{const p=at(n);return [["Base","Half arc","End"][i],f(p.h),f(Math.sqrt(p.v2)),f(p.N)]})};
}

function drag(e:number,c:number){
  const m=2,speed=12*e,limit=m*speed/c;
  const at=(n:number)=>{
    const t=n/4,v=speed*Math.exp(-c*t/m);
    return {t,v,x:limit*(1-v/speed),force:-c*v,X:54+20.5*n,Y:250-170*v/9};
  };
  const path=Array.from({length:81},(_,n)=>at(n/5)).map(p=>p.X+","+p.Y).join(" ");
  return {kind:"drag" as const,speed,m,c,limit,at,path,
    formula:"m\\frac{dv}{dt}=-cv,\\qquad v(0)=12e",
    guide:"A 2 kg slider rebounds from a fixed wall at t = 0. Approach speed 12 m/s, e = "+e+". Take outward as positive. Resistance after impact is "+c+" times speed in SI units. Compare speed with distance over 4 s.",
    tip:"Separate variables after the impulse. Speed decays exponentially. The area under the graph is distance, which approaches a finite limit even though speed stays positive at every finite time.",
    report:"Initial speed = "+f(speed)+" m/s. Limiting distance = "+f(limit)+" m.",
    columns:["t (s)","v (m/s)","x (m)","Force (N)"],caption:"State after the wall impulse, to 3 d.p. where needed",
    rows:[0,4,8,16].map(n=>{const p=at(n);return [f(p.t),f(p.v),f(p.x),f(p.force)]})};
}

export type FMCombinedModel="fmCombinedProjectile"|"fmCombinedSpring"|"fmCombinedLoop"|"fmCombinedDrag"|"fmCombinedEdge";
export function combinedTrial(model:FMCombinedModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmCombinedProjectile")return arc(false,i?0.8:0.5,j?9:6);
  if(model==="fmCombinedSpring")return spring(i?1:0.5,j?200:50);
  if(model==="fmCombinedLoop")return loop(i?12:10,j?1:0.5);
  if(model==="fmCombinedDrag")return drag(i?0.75:0.5,j?2:1);
  return arc(true,i?1:0.5,j?20:5);
}

const lab=storyLabs(combinedTrial,"Motion step");
export const fmCombinedLabs={
  fmCombinedProjectile:lab("fmCombinedProjectile","Launch from the floor","Raise e to 0.8","Increase the tangent to 9"),
  fmCombinedSpring:lab("fmCombinedSpring","Compress a spring after contact","Make the impact elastic","Quadruple the stiffness"),
  fmCombinedLoop:lab("fmCombinedLoop","Check the contact condition","Raise approach speed to 12","Make the impact elastic"),
  fmCombinedDrag:lab("fmCombinedDrag","Resist the rebound","Raise e to 0.75","Double the drag coefficient"),
  fmCombinedEdge:lab("fmCombinedEdge","Find the landing point","Make the pair elastic","Raise the table to 20 m")
};
export const isFMCombinedModel=(key:string):key is FMCombinedModel=>Object.hasOwn(fmCombinedLabs,key);
