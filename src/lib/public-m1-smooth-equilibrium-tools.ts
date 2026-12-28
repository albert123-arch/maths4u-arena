import type {Activity} from "./public-activities";

export type M1SmoothEquilibriumModel="m1LevelPull"|"m1SmoothSlope"|"m1SidePull"|"m1TiltedRope"|"m1Knot";
const deg=Math.PI/180,unit="\\,\\mathrm N";
const sin=(a:number)=>Math.sin(a*deg),cos=(a:number)=>Math.cos(a*deg);
const show=(v:number)=>Number(v.toFixed(2));
export function smoothTrial(model:M1SmoothEquilibriumModel,values:number[]){
  const [probe,i,j,view]=values,level=model==="m1LevelPull",slope=model==="m1SmoothSlope",
    side=model==="m1SidePull",tilted=model==="m1TiltedRope",knot=model==="m1Knot";
  const W=level?40:tilted?(j?80:40):i?60:30;
  const a=level?0:tilted?(i?40:30):knot?15+5*probe:10+5*probe;
  const b=level?(i?60:30)*(j?-1:1):knot?(j?a:30):tilted?10*probe:side&&!j?-a:0;
  const downhill=W*sin(a),inward=W*cos(a);
  const load=level?10*probe:knot?W*cos(a)/sin(a+b):downhill/cos(b);
  const left=knot?W*cos(b)/sin(a+b):level?load*cos(b):0;
  const required=knot?0:inward-load*sin(b);
  const normal=Math.abs(required)<1e-9?0:required;
  const R=Math.max(0,normal),possible=normal>=0,threshold=!knot&&normal===0;
  const title=level?"Support a load on a table":slope?"Hold parallel to a ramp":side?"Compare two directions":
    tilted?"Raise the rope":"Balance a junction";
  const formula=level?"P="+load+unit+",\\quad\\theta="+b+"^\\circ":
    "W="+W+unit+",\\quad\\alpha="+a+"^\\circ"+(tilted||knot?",\\quad\\beta="+b+"^\\circ":"");
  const caption=knot?"L ≈ "+show(left)+" N, T ≈ "+show(load)+" N":
    !possible?"Contact cannot hold":threshold?"R = 0 N · Contact limit":
    (level?"Q ≈ "+show(left):"T ≈ "+show(load))+" N, R ≈ "+show(R)+" N";
  const report=knot?caption+". Horizontal parts cancel. Vertical total = "+W+" N upward before the weight.":
    (level?"Opposing force Q ≈ "+show(left):"Tension T ≈ "+show(load))+" N. "+
      (possible?"R ≈ "+show(R)+" N. "+(threshold?"Contact limit.":"In equilibrium."):
        "Required R ≈ "+show(normal)+" N. Negative reaction impossible. Contact is lost.");
  const hint=level?"The opposing force cancels the horizontal part of P. An upward component reduces the reaction and a downward one increases it.":
    slope?"The parallel tension cancels the downhill part of the weight. The reaction cancels the part into the plane.":
    side?"A horizontal pull has a component into the slope. To compare it with a parallel pull, keep the load and slope fixed.":
    tilted?"First choose the tension to cancel downhill motion. If a negative reaction would be required, the particle cannot remain in contact.":
    "The two horizontal components must be equal. The two upward components must sum to W. Compare the tensions when the angles match.";
  const guide=level?"W is 40 N. Vary P in newtons. Q acts left. The angle is measured from the rightward horizontal.":
    slope?"Vary the slope. Select Show components to see the weight projections as dashed lines. They are parts of W.":
    side?"Vary the slope and switch between a horizontal and a parallel tension.":
    tilted?"Vary the rope angle above the ramp. The tension is set by balance along the ramp. Only possible support forces are drawn.":
    "Change the left angle. The left tension L and right tension T make angles α and β above the horizontal.";
  return {probe,i,j,view,level,slope,side,tilted,knot,W,a,b,downhill,inward,load,left,normal,R,possible,threshold,
    title,formula,caption,report,hint,guide};
}
function lab(model:M1SmoothEquilibriumModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[model==="m1LevelPull"?"Force step":"Angle step",0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>smoothTrial(model,v).report};
}
export const m1SmoothEquilibriumLabs:Record<M1SmoothEquilibriumModel,Activity>={
  m1LevelPull:lab("m1LevelPull","Test a smooth table","Steeper angle","Push down",[
    "Increase the pull until contact is just lost.","Increase the angle.","Change to a downward push and compare reactions."
  ]),
  m1SmoothSlope:lab("m1SmoothSlope","Resolve the weight","Double weight","Show components",[
    "Change the slope angle.","Compare the tension and reaction near forty-five degrees.","Double the weight."
  ]),
  m1SidePull:lab("m1SidePull","Turn a horizontal pull","Double weight","Parallel pull",[
    "Choose a ramp angle.","Turn the pull parallel to the slope.","Observe how the reaction changes."
  ]),
  m1TiltedRope:lab("m1TiltedRope","Check for lift-off","Steeper slope","Double weight",[
    "Raise the rope.","Find the first setting with zero reaction.","Raise it further and check whether equilibrium is possible."
  ]),
  m1Knot:lab("m1Knot","Solve for two tensions","Double load","Equal angles",[
    "Change the angle of the left string.","Make the arrangement symmetric.","Check the effect of doubling the load."
  ])
};
export const isM1SmoothEquilibriumModel=(key:string):key is M1SmoothEquilibriumModel=>Object.hasOwn(m1SmoothEquilibriumLabs,key);
