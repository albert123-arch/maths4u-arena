import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {uniformOrbit} from "./public-fm-orbit";

function swing(kind:"line"|"resolve"|"inverse"|"bowl"|"cone",width:number,height:number,k:number,m:number){
  const r=width*k,d=height*k,L=Math.hypot(r,d),cone=kind==="cone",bowl=kind==="bowl";
  const ratio=cone?d/r:r/d,u=10*ratio/r,omega=Math.sqrt(u),period=2*Math.PI/omega;
  const up=10*m,inward=up*ratio,magnitude=Math.hypot(up,inward),speed=r*omega;
  const at=(step:number)=>uniformOrbit(r,omega,step*period/16);
  const names={line:"Tension",resolve:"Tension",inverse:"Tension",bowl:"Normal",cone:"Normal"};
  const intro={
    line:"A light string of length "+f(L)+" m supports a 1 kg bob. The vertical drop is "+d+" m. Trace the smaller horizontal circle swept by the bob.",
    resolve:"The bob has mass "+m+" kg. Its orbit radius is "+r+" m. Its centre stays 4 m below the fixed point. Compare the tension with the weight.",
    inverse:"The measured squared angular speed is "+f(u)+" rad²/s² and the orbit radius is "+r+" m. Recover the vertical drop and string length.",
    bowl:"A "+m+" kg bead circles inside a smooth spherical bowl of radius 5 m. Its orbit is "+d+" m below the sphere centre. Follow the contact normal.",
    cone:"A 2 kg bead circles inside a smooth cone at radius "+r+" m, "+d+" m above the vertex. Use the slope of the wall to find the direction perpendicular to it."
  }[kind];
  const guide=intro+" Use g = 10 m/s². The sloping force acts upwards and inwards. The downward arrow is weight. Use the axial section to read true lengths. Playback covers one period.";
  const formula=cone?"\\frac{N_{\\rm in}}{N_{\\rm up}}=\\frac{h}{r},\\quad v^2=gh":
    "r^2+d^2="+(bowl?"R":"L")+"^2,\\quad \\omega^2=g/d";
  const tip=cone?"The normal is perpendicular to the generator. The ratio of inward to upward components is rise divided by run. The vertex is below the orbit.":
    "Divide inward by vertical force balance. The horizontal radius cancels only for a genuine orbit. The vertical drop fixes the period.";
  const report="Orbit radius = "+f(r)+" m. "+(cone?"Height":bowl?"Depth":"Drop")+" = "+f(d)+" m. "+
    names[kind]+" = "+f(magnitude)+" N. Period = "+f(period)+" s.";
  const rows=[["Radius (m)",f(r)],[cone?"Rise (m)":"Drop (m)",f(d)],[cone?"Slant (m)":bowl?"Sphere radius (m)":"Length (m)",f(L)],
    ["Up (N)",f(up)],["Inward (N)",f(inward)],["Speed (m/s)",f(speed)],["ω² (rad²/s²)",f(u)]];
  return {kind,cone,bowl,r,d,L,m,u,up,inward,magnitude,speed,period,at,formula,guide,tip,report,rows,
    columns:["Quantity","Value"],caption:"Resolved "+names[kind].toLowerCase()+" and orbit data"};
}

export type FMConicalModel="fmConicalRadius"|"fmConicalResolve"|"fmConicalInverse"|"fmConicalBowl"|"fmConicalCone";
export function pendulumTrial(model:FMConicalModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmConicalRadius")return swing("line",i?4:3,i?3:4,j?2:1,1);
  if(model==="fmConicalResolve")return swing("resolve",j?6:3,4,1,i?4:2);
  if(model==="fmConicalInverse")return swing("inverse",j?1.5:3,i?2.5:5,1,1);
  if(model==="fmConicalBowl")return swing("bowl",i?4:3,i?3:4,1,j?3:1);
  return swing("cone",3,i?2.25:4,j?2:1,2);
}

const lab=storyLabs(pendulumTrial,"Orbit step");
export const fmConicalLabs={
  fmConicalRadius:lab("fmConicalRadius","See the orbit radius","Move to the wider orbit","Double all lengths"),
  fmConicalResolve:lab("fmConicalResolve","Resolve the string tension","Double the mass","Double the orbit radius"),
  fmConicalInverse:lab("fmConicalInverse","Reconstruct the string","Double squared angular speed","Halve the radius"),
  fmConicalBowl:lab("fmConicalBowl","Track the sphere normal","Use depth 3 m","Triple particle mass"),
  fmConicalCone:lab("fmConicalCone","Trace the cone normal","Reduce slope to 0.75","Double orbit radius")
};
export const isFMConicalModel=(key:string):key is FMConicalModel=>Object.hasOwn(fmConicalLabs,key);
