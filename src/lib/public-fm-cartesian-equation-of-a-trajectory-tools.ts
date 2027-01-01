import {storyLabs} from "./public-fm-story";
import {flight} from "./public-fm-projectile";
import {motionValue as f} from "./public-m1-motion";

function cartesian(kind:"clock"|"angle"|"height"|"recover"|"symmetry",ux:number,uy:number,h=0){
  const a=flight(ux,uy,h),A=uy/ux,C=5/ux**2;
  const Y=(x:number)=>h+A*x-C*x*x;
  const line=(x:number)=>h+A*x;
  const drop=(x:number)=>C*x*x;
  const formula=kind==="angle"?"y=x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta}":
    kind==="recover"?"u_x=\\sqrt{g/(2C)},\\quad u_y=Au_x":"y=h+Ax-Cx^2";
  const question={
    clock:"Eliminate time. Compare the straight path without gravity with the actual height.",
    angle:"Set the launch slope and initial speed. Watch how the quadratic coefficient depends on horizontal velocity.",
    height:"Set the release level above the floor. Compare the constant term with the vertical displacement.",
    recover:"Recover both launch components from the slope and the coefficient of the squared term.",
    symmetry:"Check the heights at x and R − x on level ground. R is the full range."
  };
  const slope=3*uy===4*ux?"4/3":f(A);
  const given=kind==="recover"?"A = "+slope+", C = 1/"+f(1/C)+" per metre.":
    kind==="angle"?"Initial speed "+f(a.start.speed)+" m/s, tangent of launch angle "+slope+".":
    "Launch components ("+ux+", "+uy+") m/s.";
  const guide=question[kind]+" "+given+" Start at "+h+" m. Use g = 10 m/s². The dashed line ignores gravity. The vertical segment measures the drop from that line.";
  const tip=kind==="symmetry"?"Here R = A/C, so y = Cx(R − x). Swapping the two horizontal distances leaves the product unchanged.":
    "Use t = x divided by horizontal speed. Gravity subtracts 5t² metres, so doubling the horizontal distance multiplies that drop by four.";
  const report="A = "+slope+". C = 1/"+f(1/C)+" per metre. Components = ("+ux+", "+uy+") m/s. Range = "+f(a.end.x)+" m.";
  const rows=[0,4,8,12,16].map(n=>{const x=a.at(n).x;return [f(x),f(line(x)),f(drop(x)),f(Y(x))]});
  return {...a,A,C,line,drop,Y,kind,guide,tip,formula,report,rows,columns:["x","Line","Drop","Height"],caption:"Straight line and trajectory, all distances in metres"};
}

export type FMTrajectoryModel="fmTrajectoryClock"|"fmTrajectoryAngle"|"fmTrajectoryFloor"|"fmTrajectoryInverse"|"fmTrajectoryMirror";
export function cartesianTrial(model:FMTrajectoryModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmTrajectoryClock")return cartesian("clock",i?20:10,j?15:10);
  if(model==="fmTrajectoryAngle")return cartesian("angle",(i?15:20)*(1+j),(i?20:15)*(1+j));
  if(model==="fmTrajectoryFloor")return cartesian("height",10,j?-5:5,i?15:10);
  if(model==="fmTrajectoryInverse")return cartesian("recover",j?20:10,(j?20:10)*(i?1.5:.5));
  return cartesian("symmetry",i?20:10,j?15:10);
}

const lab=storyLabs(cartesianTrial,"Horizontal position");
export const fmTrajectoryLabs={
  fmTrajectoryClock:lab("fmTrajectoryClock","Replace time by position","Horizontal speed 20 m/s","Vertical speed 15 m/s"),
  fmTrajectoryAngle:lab("fmTrajectoryAngle","Investigate the angle formula","Steeper launch","Double launch speed"),
  fmTrajectoryFloor:lab("fmTrajectoryFloor","Shift the vertical origin","Height 15 m","Launch downwards"),
  fmTrajectoryInverse:lab("fmTrajectoryInverse","Read the launch from a curve","Choose slope 1.5","Reduce C to 1/80 per metre"),
  fmTrajectoryMirror:lab("fmTrajectoryMirror","Reflect the horizontal position","Widen the range","Raise the peak")
};
export const isFMTrajectoryModel=(key:string):key is FMTrajectoryModel=>Object.hasOwn(fmTrajectoryLabs,key);
