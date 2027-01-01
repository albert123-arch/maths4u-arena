import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function strings(kind:"resolve"|"slack"|"gauge",step:number,r:number,h:number,k:number,m:number){
  const L=Math.hypot(r,h),D=Math.hypot(r,k),gauge=kind==="gauge";
  const u=gauge?(2*step*(h+k)/D+10*m)/(m*h):step;
  const upper=L*m*(10+k*u)/(h+k),lower=D*m*(h*u-10)/(h+k);
  const status=Math.abs(lower)<1e-8?"Zero lower tension":lower<0?"Impossible pair":"Both taut";
  const report="Upper = "+f(upper)+" N. Lower = "+f(lower)+" N. "+status+".";
  const guide="A "+m+" kg particle turns at radius "+r+" m. The top pin is "+h+" m above it and the bottom pin is "+k+" m below. "+
    (gauge?"The rail sets the measured lower tension. Reconstruct u = ω².":"Vary u = ω². A dashed lower string marks a non-positive calculated tension.")+
    " Use g = 10 m/s². Arrows show the directions of pulls with positive tension.";
  const tip="Let A and B be upper and lower tension divided by the respective lengths. The lower pull acts down as well as inwards. A negative result rules out the proposed geometry.";
  const formula="hA-kB=mg,\\quad A+B=mu";
  const control=gauge?"Lower pull = "+2*step+" N":"u = "+step+" rad²/s²";
  const rows=[["Upper length (m)",f(L)],["Lower length (m)",f(D)],["Upper pull (N)",f(upper)],
    ["Lower pull (N)",f(lower)],["ω² (rad²/s²)",f(u)],["Boundary ω²",f(10/h)]];
  return {r,h,k,m,L,D,u,upper,lower,status,report,guide,tip,formula,control,rows,
    columns:["Quantity","Value"],caption:"Trial with both lengths fixed",pair:true,pendulum:false};
}

function stretch(pendulum:boolean,step:number,modulus:number,m:number){
  const a=2,L=2+(pendulum?1:0)+step/8,upper=modulus*(L-a)/a;
  const allowed=pendulum?upper>10*m:upper>0;
  const h=pendulum?Math.min(L,10*m*L/upper):0,r=Math.sqrt(Math.max(0,L*L-h*h));
  const u=allowed?upper/(m*L):0;
  const status=allowed?"Steady orbit":pendulum?(upper===10*m?"Vertical only":"Too little tension"):"No tension";
  const report="Tension = "+f(upper)+" N. "+status+". "+(allowed?"Orbit radius = "+f(r)+" m.":"No non-zero orbit.");
  const guide="A "+m+" kg particle on a light elastic string of natural length 2 m and modulus "+modulus+" N "+
    (pendulum?"is suspended from a fixed point. Use g = 10 m/s². Test whether the trial length permits a horizontal orbit. A vertical line shows the trial when there is no such orbit.":
      "moves on a smooth horizontal table. The string lies along a radius. Adjust the actual length and watch the orbit change.");
  const formula="T=\\lambda\\frac{L-a}{a},\\quad T=mL\\omega^2";
  const tip=pendulum?"The vertical component must equal mg. A non-zero radius requires T greater than mg. Use d = mgL/T and test d < L.":
    "The entire stretched length is the radius. Extension alone determines the tension for a given natural length and modulus.";
  const rows=[["Length (m)",f(L)],["Extension (m)",f(L-a)],["Tension (N)",f(upper)],
    ["ω² (rad²/s²)",allowed?f(u):"No orbit"],["Radius (m)",allowed?f(r):"No orbit"]];
  if(pendulum)rows.push(["Drop (m)",allowed?f(h):"No orbit"]);
  return {r,h,k:0,m,L,D:0,u,upper,lower:0,status,report,guide,tip,formula,control:"Length = "+f(L)+" m",rows,
    columns:["Quantity","Value"],caption:"Elastic constraint",pair:false,pendulum};
}

export type FMConstraintsModel="fmConstraintsResolve"|"fmConstraintsSlack"|"fmConstraintsRead"|"fmConstraintsDisc"|"fmConstraintsOrbit";
export function constraintTrial(model:FMConstraintsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmConstraintsResolve")return strings("resolve",values[0],3,4,i?8:4,j?2:1);
  if(model==="fmConstraintsSlack")return strings("slack",values[0],3,i?5:2.5,j?4:1.25,1);
  if(model==="fmConstraintsRead")return strings("gauge",values[0],i?4:3,4,3,j?2:1);
  if(model==="fmConstraintsDisc")return stretch(false,values[0],i?40:20,j?2:1);
  return stretch(true,values[0],i?40:20,j?2:1);
}

const lab=storyLabs(constraintTrial,"Trial step");
export const fmConstraintsLabs={
  fmConstraintsResolve:lab("fmConstraintsResolve","Resolve two tensions","Double lower drop to 8 m","Double mass to 2 kg"),
  fmConstraintsSlack:lab("fmConstraintsSlack","Check the lower string","Raise upper pin to 5 m","Lower bottom pin to 4 m"),
  fmConstraintsRead:lab("fmConstraintsRead","Read a tension gauge","Move to radius 4 m","Double mass to 2 kg"),
  fmConstraintsDisc:lab("fmConstraintsDisc","Stretch an elastic radius","Double modulus to 40 N","Double mass to 2 kg"),
  fmConstraintsOrbit:lab("fmConstraintsOrbit","Test an elastic pendulum","Double modulus to 40 N","Double mass to 2 kg")
};
export const isFMConstraintsModel=(key:string):key is FMConstraintsModel=>Object.hasOwn(fmConstraintsLabs,key);
