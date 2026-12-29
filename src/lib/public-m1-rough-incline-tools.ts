import type {Activity} from "./public-activities";
import {staticFriction,forceValue as f} from "./public-m1-static-friction";

export type M1RoughInclineModel="m1WeightSlope"|"m1SlideSense"|"m1ParallelPull"|"m1AngledPull"|"m1ReturnSlope";
export function inclineTrial(model:M1RoughInclineModel,values:number[]){
  const [probe,i,j,view]=values,weight=model==="m1WeightSlope",slide=model==="m1SlideSense",
    pull=model==="m1ParallelPull",angled=model==="m1AngledPull",turn=model==="m1ReturnSlope";
  const steep=(slide||turn)&&i,m=weight&&i?10:angled?4:5,W=10*m;
  const theta=weight?probe*5:Math.atan(steep?4/3:3/4)*180/Math.PI;
  const sin=weight?Math.sin(theta*Math.PI/180):steep?.8:.6,cos=weight?Math.cos(theta*Math.PI/180):steep?.6:.8;
  const G=W*sin,H=W*cos,P=pull||angled?5*probe:0,along=angled?.8*P:P,out=angled?(i?-.6:.6)*P:0;
  const mu=weight?0:slide||turn?probe/8:(angled?j:i)?.5:.25;
  const R=H-out,support=R>=0,test=staticFriction(R,mu,G-along);
  const hold=turn&&!!j&&test.possible,down=turn?!!j&&!hold:(slide||pull)&&!!j;
  const friction=!support?0:hold?G-along:(down?1:-1)*mu*R;
  const a=support?(along-G+friction)/m:null;
  const phase=weight?"Smooth plane":!support?"Contact lost":hold?test.limiting?"Limiting balance":"Remains at rest":
    down?turn?"Slides back":"Moving downhill":"Moving uphill";
  const caption=weight?"Slope = "+theta+"° · mass = "+m+" kg":angled?"P = "+P+" N · "+(i?"into":"away from")+" plane":
    pull?"P = "+P+" N · μ = "+mu:"μ = "+mu+" · slope = "+f(theta)+"°";
  const formula=weight?"mg\\sin\\theta,\\quad mg\\cos\\theta":
    angled?"R=mg\\cos\\theta"+(i?"+":"-")+"0.6P":
    turn&&j?"mg\\sin\\theta\\le\\mu R\\ \\text{ for rest}":
    (pull?"P":"")+"-mg\\sin\\theta"+(down?"+":"-")+"\\mu R=ma";
  const report=phase+". "+(support?"R = "+f(R)+" N. Signed friction = "+f(friction)+" N. Acceleration = "+f(a!)+" m/s².":
    "The required reaction would be "+f(R)+" N. The contact model ends.")+
    (weight?" Down slope = "+f(G)+" N. Into plane = "+f(H)+" N.":"");
  const guide=weight?"Tilt the track. Switch from weight W to its two components. The normal component balances R.":
    slide?"Use uphill as positive. Reverse the direction of sliding and compare friction with the component of weight.":
    pull?"The applied force P always points up the plane. Change the motion as well as the size of P.":
    angled?"A 4 kg load slides uphill. The force has components 0.8P uphill and 0.6P normal to the plane. Compare pulling outwards and pushing inwards.":
    "A sliding block reaches zero speed. Test whether static friction can hold it, using the same coefficient for rest and sliding.";
  const hint=weight?"At zero slope the weight points into the plane. The downhill component increases as the slope gets steeper.":
    angled?"The surface can push only. If an outward pull exceeds the inward weight component, do not continue with a negative reaction.":
    turn?"Compare the required friction with its limit. At rest, use only the amount needed. For a return the friction points uphill.":
    "Friction opposes sliding. When motion reverses, its sign reverses too.";
  return {probe,i,j,view,weight,slide,pull,angled,turn,m,W,G,H,theta,sin,cos,P,along,out,mu,R,support,test,hold,down,
    friction,a,phase,title:phase+" · uphill positive",caption,formula,report,
    guide:guide+" Use g = 10 m/s². Readings use up to three decimal places.",hint};
}
function lab(key:M1RoughInclineModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>inclineTrial(key,v).report};
}
export const m1RoughInclineLabs:Record<M1RoughInclineModel,Activity>={
  m1WeightSlope:lab("m1WeightSlope","Resolve a weight","Slope step","Double mass","Show components",[
    "Start on a horizontal surface.","Resolve the weight.","Change the slope and check the reaction."
  ]),
  m1SlideSense:lab("m1SlideSense","Reverse sliding friction","Friction step","Steeper plane","Slide down",[
    "Set a coefficient of friction.","Compare opposite directions of sliding.","Increase the coefficient and test the acceleration sign."
  ]),
  m1ParallelPull:lab("m1ParallelPull","Pull along the slope","Pull step","Double friction coefficient","Slide down",[
    "Find the drive for constant uphill speed.","Reverse the motion.","Recover the balance with a different drive."
  ]),
  m1AngledPull:lab("m1AngledPull","Lift or press into the slope","Force step","Press inwards","Double friction coefficient",[
    "Add an outward component.","Test for loss of contact.","Reverse the normal component and compare friction."
  ]),
  m1ReturnSlope:lab("m1ReturnSlope","Will the block return?","Friction step","Steeper plane","Test at rest",[
    "Send a block uphill.","Test whether it returns at zero speed.","Adjust the coefficient to locate limiting balance."
  ])
};
export const isM1RoughInclineModel=(key:string):key is M1RoughInclineModel=>Object.hasOwn(m1RoughInclineLabs,key);
