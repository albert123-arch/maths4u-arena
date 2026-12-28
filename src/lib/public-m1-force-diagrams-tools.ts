import type {Activity} from "./public-activities";

export type M1ForceDiagramsModel="m1Weight"|"m1Contact"|"m1Connection"|"m1Balance"|"m1ThirdLaw";

const unit="\\,\\mathrm{N}";
const pretty=(v:number)=>Number(v.toFixed(2));
export function forceTrial(model:M1ForceDiagramsModel,values:number[]){
  const [probe,i,j,view]=values,weight=model==="m1Weight",contact=model==="m1Contact",
    connection=model==="m1Connection",balance=model==="m1Balance",pair=model==="m1ThirdLaw";
  const mass=2+probe,g=i?5:10,W=weight?mass*g:50;
  const angle=probe*5*(j?-1:1),a=angle*Math.PI/180;
  const R=W*Math.cos(a),friction=i?W*Math.abs(Math.sin(a)):0,down=W*Math.abs(Math.sin(a))-friction;
  const link=i?180-probe*10:probe*10,direction=link+(j?180:0);
  const force=10*(probe+1),fixed=i?60:40,left=j?force:fixed,right=j?fixed:force,net=right-left;
  const onA=i?force:-force,onB=-onA;
  const title=weight?"One particle at rest":contact?"Contact on a slope":connection?"Force from the link":
    balance?"Opposing horizontal pulls":"One interaction, two bodies";
  const formula=weight?"m="+mass+"\\,\\mathrm{kg},\\quad g="+g+"\\,\\mathrm{m\\,s^{-2}}":
    contact?"W=50"+unit+",\\quad \\theta="+Math.abs(angle)+"^\\circ":
    connection?"\\theta="+probe*10+"^\\circ,\\quad "+(j?"P":"T")+"=30"+unit:
    balance?"L="+left+unit+",\\quad P="+right+unit:"|F|="+force+unit;
  const caption=weight?"W = "+W+" N, "+(j?"T":"R")+" = "+W+" N":
    contact?"R ≈ "+pretty(R)+" N, F ≈ "+pretty(friction)+" N":
    connection?(j?"Push away from the anchor":"Pull towards the anchor"):
    balance?net===0?"In equilibrium":Math.abs(net)+" N to the "+(net>0?"right":"left"):
    "Force on B = "+force+" N "+(onB>0?"right":"left");
  const report=weight?caption+". The upward "+(j?"tension":"normal reaction")+" balances the weight.":
    contact?caption+". "+(down>0?"Downslope resultant ≈ "+pretty(down)+" N.":"In equilibrium."):
    connection?(j?"Compression":"Tension")+" at "+direction%360+"° anticlockwise from the right. "+caption+".":
    balance?"Horizontal resultant = "+net+" N. "+caption+".":
    "On A = "+onA+" N. On B = "+onB+" N. Positive means right.";
  const hint=weight?"Changing gravity changes weight. The mass stays fixed. The balancing force acts on the same particle.":
    contact?"Weight stays vertical. The normal reaction turns with the surface. On a smooth incline there is no force to cancel the downhill component.":
    connection?"Imagine cutting the link. A taut string pulls towards its anchor. A compressed strut pushes away from it.":
    balance?"Take right as positive and subtract the left pull. Reversing the rig changes the sign of a non-zero resultant.":
    "The two forces are equal in size and opposite in direction. Only one acts on B. Isolating B leaves the interaction unchanged.";
  const guide=weight?"Vary the mass in kg. Compare weight W with reaction R or tension T.":
    contact?"Vary the slope in degrees. Choose a smooth plane or enough friction F to hold the particle. R is the normal reaction. Values use up to two decimal places.":
    connection?"Vary the angle to the horizontal in degrees. Only the force from the link is shown. The ring is the anchor.":
    balance?"Vary one pull in newtons on a smooth horizontal table. W and R are both 50 N. L pulls left and P pulls right.":
    "Vary the force in newtons between two magnets. Only their mutual forces are shown.";
  return {probe,i,j,view,weight,contact,connection,balance,pair,mass,g,W,angle,R,friction,down,link,direction,
    force,left,right,net,onA,onB,title,formula,caption,report,hint,guide};
}
function lab(model:M1ForceDiagramsModel,title:string,rail:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[rail,0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>forceTrial(model,v).report};
}
export const m1ForceDiagramsLabs:Record<M1ForceDiagramsModel,Activity>={
  m1Weight:lab("m1Weight","Balance a weight","Mass step","Half gravity","Suspend",[
    "Pick a mass.","Change gravity while keeping the mass fixed.","Replace the support by a vertical string."
  ]),
  m1Contact:lab("m1Contact","Model the contact","Slope step","Static friction","Reverse slope",[
    "Tilt a smooth plane.","Supply enough friction for rest.","Reverse the slope and track the reaction."
  ]),
  m1Connection:lab("m1Connection","Choose the link","Angle step","Anchor left","Compressed strut",[
    "Choose an anchor direction.","Replace the string by a strut in compression.","Check the arrow after moving the anchor."
  ]),
  m1Balance:lab("m1Balance","Find a balance","Pull step","Fixed pull 60 N","Reverse rig",[
    "Vary the pull to reach balance.","Move away from equilibrium.","Reverse the rig and compare resultants."
  ]),
  m1ThirdLaw:lab("m1ThirdLaw","Separate the bodies","Force step","Attract","Isolate B",[
    "Look at the repelling pair.","Switch to attraction.","Isolate B and identify the force from A."
  ])
};
export const isM1ForceDiagramsModel=(key:string):key is M1ForceDiagramsModel=>Object.hasOwn(m1ForceDiagramsLabs,key);
