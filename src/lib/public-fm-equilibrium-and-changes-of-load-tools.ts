import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function balance(kind:"hang"|"change"|"support"|"slope"|"release",n:number,i:number,j:number){
  const stand=kind==="support",slope=kind==="slope",change=kind==="change",release=kind==="release";
  const spring=stand||change,old=release?(j?2.4:2):.4;
  const m=stand?(i?2.4:1.6):slope?2:release?(i?3:1):change?(i?1.2:.4):(i?2:1);
  const l=stand?(j?1.6:1.2):slope?1:change?1.5:release?2:j?1:2;
  const k=change?(j?40:20):40,modulus=k*l;
  const sn=slope?(i?.8:.6):1,cs=slope?(i?.6:.8):0,h=slope&&j?10:0;
  const weight=m*10,R=weight*cs+h*sn,D=weight*sn-h*cs;
  const x=n/20,L=stand?l-x:l+x,E=k*x,net=D-E,acc=net/m;
  const eq=D/k,previous=old*10/k;
  const name=stand?"compression":"extension",unit=slope?"down the slope":"downwards";
  const title={hang:"A hanging mass",change:"Two load readings",support:"A spring below",slope:"A horizontal pull",release:"The instant of release"}[kind];
  const setup=stand?"The vertical spring supports the load from below. Find a positive working length.":
    slope?"The plane rises to the right with sine "+sn+". The cord pulls uphill. An extra horizontal force of "+h+" N acts to the right. The plane is smooth.":
    change?"Compare settled loads of 0.4 and 1.2 kg on the same suspended spring. Find the length change.":
    release?"Replace the old "+old+" kg load on the hanging string without impulse. Choose Old position for the instant of release. Compare with the new balance point.":
    "Slide the load on the hanging string to the position where it would stay at rest.";
  const guide=setup+" Load "+f(m)+" kg, natural length "+l+" m, modulus "+modulus+" N. Use g = 10 m/s². Positive "+unit+".";
  const tip=slope?"The horizontal force reduces the required tension but increases normal reaction. Resolve along and perpendicular to the plane.":
    release?"At release only the mass changes. At a new equilibrium the elastic force balances the new weight.":
    "Balance the upward elastic force with weight. Use the resulting "+name+" to find the loaded length.";
  const report="Elastic force = "+f(E)+" N. Resultant = "+f(net)+" N. Acceleration = "+f(acc)+" m/s². Equilibrium "+name+" = "+f(eq)+" m."+(slope?" Normal reaction = "+f(R)+" N.":"");
  const line=(key:string,u:number)=>[key,f(stand?l-u:l+u),f(k*u),f(D-k*u)];
  const rows=[...((release||change)?[line("Old position",previous)]:[]),line("Trial",x),line("Balance",eq)];
  return {kind,stand,slope,change,release,spring,m,l,k,modulus,sn,cs,h,weight,R,D,x,L,E,net,acc,eq,old,previous,name,title,guide,tip,report,rows,
    formula:slope?"ma=mg\\sin\\theta-H\\cos\\theta-kx":"ma=mg-kx,\\quad k=\\lambda/l",
    columns:["Position","Length (m)","Elastic (N)","Net (N)"],caption:"Forces for the selected load at each position"};
}

export type FMLoadBalanceModel="fmLoadBalanceHang"|"fmLoadBalanceChange"|"fmLoadBalanceSupport"|"fmLoadBalanceSlope"|"fmLoadBalanceRelease";
export function loadTrial(model:FMLoadBalanceModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmLoadBalanceHang")return balance("hang",values[0],i,j);
  if(model==="fmLoadBalanceChange")return balance("change",values[0],i,j);
  if(model==="fmLoadBalanceSupport")return balance("support",values[0],i,j);
  if(model==="fmLoadBalanceSlope")return balance("slope",values[0],i,j);
  return balance("release",values[0],i,j);
}

const lab=storyLabs(loadTrial,"Deformation");
export const fmLoadBalanceLabs={
  fmLoadBalanceHang:lab("fmLoadBalanceHang","Balance a suspended load","Use a 2 kg mass","Fit a 1 m cord"),
  fmLoadBalanceChange:lab("fmLoadBalanceChange","Read two settled loads","Add 0.8 kg","Double stiffness"),
  fmLoadBalanceSupport:lab("fmLoadBalanceSupport","Check a spring support","Increase to 2.4 kg","Set free length to 1.6 m"),
  fmLoadBalanceSlope:lab("fmLoadBalanceSlope","Balance an inclined load","Use sine 0.8","Pull right with 10 N"),
  fmLoadBalanceRelease:lab("fmLoadBalanceRelease","Change the load without impulse","Fit 3 kg instead of 1 kg","Start from 2.4 kg")
};
export const isFMLoadBalanceModel=(key:string):key is FMLoadBalanceModel=>Object.hasOwn(fmLoadBalanceLabs,key);
