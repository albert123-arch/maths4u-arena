import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {normalEquation} from "./public-am-circle-tangents-tools";
import {circleCoefficients,generalForm,standardForm} from "./public-am-circle-equations-tools";

export type AmTwoCirclesModel="amCircleMeetings"|"amCentreLimits"|"amCancelCircles"|"amSharedChord"|"amSlopingChord";
type Pair=[number,number,number,number,number,number];
type Point=[number,number];
const centrePairs=[[0,0,3,4],[-2,-2,4,6],[-3,2,1,-1],[2,-1,2,5],[0,0,2,2],[-2,-1,1,-1]];
// Each triple gives the centre coordinates followed by the squared radius.
export const levelPairs:Pair[]=[
  [0,0,25,6,0,25],[-2,1,25,3,1,20],[1,-3,25,1,4,32],[-4,0,25,2,0,13],
  [0,0,25,3,0,4],[0,0,16,6,0,4],[0,0,25,2,0,45],[0,2,9,4,2,9],
  [2,0,10,2,4,10],[1,1,25,4,1,16],[0,0,4,5,0,4]
];
export const obliquePairs:Pair[]=[
  [0,0,25,4,2,5],[0,0,10,4,4,10],[0,0,10,3,3,16],[1,-1,13,3,3,5],
  [-1,-1,25,2,3,25],[2,-1,10,-2,3,10],[-3,0,25,1,-2,5],[2,-2,9,-1,2,4]
];
const cards=[...levelPairs,...obliquePairs];
const field=(s:string,lo:number,hi:number):Limit=>[s,lo,hi,1];
const view=field("View",0,2),radius=field("First radius",1,6),other=field("Second radius",1,6);
const fmt=(n:number)=>Number(n.toFixed(3));
const point=([x,y]:Point)=>"("+fmt(x)+", "+fmt(y)+")";
const root=(s:number)=>Number.isInteger(Math.sqrt(s))?String(Math.sqrt(s)):"√"+s;

export function compareCircles(a:number,b:number,r2:number,c:number,d:number,s2:number){
  const dx=c-a,dy=d-b,D=dx*dx+dy*dy;
  // Compare squared quantities to keep exact contact and coincident cases separate.
  const gap=D-r2-s2,det=4*r2*s2-gap*gap;
  const kind=D===0?r2===s2?"Coincident":"Concentric":
    det>0?"Two crossings":det===0?gap>0?"External contact":"Internal contact":gap>0?"Separate":"Nested";
  const U=2*dx,V=2*dy,W=c*c+d*d-a*a-b*b+r2-s2;
  const line=D?normalEquation(U,V,W):"";
  const p=D?(D+r2-s2)/(2*D):0;
  const mid:Point=[a+p*dx,b+p*dy];
  const k=D?Math.sqrt(Math.max(0,det))/(2*D):0;
  const points:Point[]=!D||det<0?[]:det===0?[mid]:
    [[mid[0]-k*dy,mid[1]+k*dx],[mid[0]+k*dy,mid[1]-k*dx]];
  const chord2=D&&det>0?det/D:0;
  return {D,kind,U,V,W,line,mid,points,chord2};
}

function expanded(x:number,y:number,s:number,k:number){
  const {D,E,F}=circleCoefficients(x,y,s);
  return generalForm(D,E,F,k);
}

export function pairTrial(model:AmTwoCirclesModel,values:number[]){
  const meet=model==="amCircleMeetings",limits=model==="amCentreLimits",subtract=model==="amCancelCircles";
  const level=model==="amSharedChord",slope=model==="amSlopingChord";
  const [i,j,h]=values,mode=values.at(-1)!;
  let pair:Pair;
  if(meet)pair=[-5,0,i*i,-5+h,0,j*j];
  else if(limits){
    const [x,y,u,v]=centrePairs[i-1];
    pair=[x,y,j*j,u,v,h*h];
  }else if(subtract)pair=cards[i-1];
  else if(level){
    const [x,y,r,u,v,s]=levelPairs[i-1];
    pair=[x,y,r,u,v,s+j];
  }else pair=obliquePairs[i-1];
  const [a,b,r2,c,d,s2]=pair;
  const shape=compareCircles(...pair);
  const {D,U,V,W,line,kind,mid,chord2,points}=shape;
  const r=Math.sqrt(r2),s=Math.sqrt(s2),distance=Math.sqrt(D);
  const header=meet||limits?"Radii "+r+" and "+s+" · distance "+root(D):"A "+point([a,b])+" · B "+point([c,d]);
  const note=meet?"Drag B horizontally":limits?"Compare "+Math.abs(r-s)+" and "+(r+s):
    "Squared radii "+r2+" and "+s2;
  const prompt=meet||limits?"How many points are shared?":subtract?"Which terms cancel?":level?"Find the chord or contact":"Where are the common points?";
  const answer=meet||limits?kind:subtract?line:points.length===1?"Contact "+point(mid):chord2?"Midpoint ≈ "+point(mid):kind;
  const first=subtract?expanded(a,b,r2,1):standardForm(a,b,r2);
  const second=subtract?expanded(c,d,s2,j):standardForm(c,d,s2);
  const reason:string[]=[];
  if(meet||limits){
    reason.push("d^2="+D,"(r-s)^2="+(r-s)**2+",\\quad(r+s)^2="+(r+s)**2);
  }else{
    if(subtract&&j!==1)reason.push("\\text{Divide the second equation by }"+j);
    reason.push("("+U+")x+("+V+")y="+W);
    if(level&&chord2)reason.push("L^2=4(r^2-AM^2)");
    if(slope)reason.push("\\text{Substitute into circle A.}");
  }
  const detail=points.length===2?"Common chord on "+line+". Endpoints ≈ "+points.map(point).join(" and ")+". Length ≈ "+fmt(Math.sqrt(chord2))+".":
    points.length===1?"One point ≈ "+point(mid)+".":kind==="Coincident"?"Every point is shared.":"No shared points.";
  const report=kind+". "+detail;
  return {...shape,meet,limits,subtract,level,slope,mode,a,b,c,d,r2,s2,r,s,distance,first,second,header,note,prompt,answer,reason,report};
}

export const amTwoCirclesLabs:Record<AmTwoCirclesModel,Activity>={
  amCircleMeetings:{
    title:"Move one centre",fields:[radius,other,field("Centre distance",0,13),view],
    guide:["Drag the square centre B along the horizontal axis. A is the fixed dot. Watch the two boundaries.",
      "Compare the centre distance with the sum and absolute difference of the radii. Try equal radii at zero distance.",
      "How can two discs overlap without their boundaries meeting?"],
    result:v=>pairTrial("amCircleMeetings",v).report
  },
  amCentreLimits:{
    title:"Change a radius",fields:[field("Centre pair",1,centrePairs.length),field("First radius",1,7),field("Second radius",1,7),view],
    guide:["The two centres stay fixed within each pair. A is a dot and B is a square. Try changing one radius at a time.",
      "For each meeting compare d² with the squared sum and squared difference of the radii.",
      "Can the moving circle touch the fixed circle at two different sizes?"],
    result:v=>pairTrial("amCentreLimits",v).report
  },
  amCancelCircles:{
    title:"Subtract two equations",fields:[field("Equation pair",1,cards.length),field("Second multiplier",1,3),view],
    guide:["Read the equations beneath the grid. Change the scale of the second equation without changing either circle.",
      "Make both squared coefficients 1 and subtract the second equation from the first. Follow the dashed line.",
      "Use pair 11. Does the resulting line guarantee a real chord?"],
    result:v=>pairTrial("amCancelCircles",v).report
  },
  amSharedChord:{
    title:"Find the midpoint of a shared chord",fields:[field("Pair",1,levelPairs.length),field("Change in second squared radius",-2,2),view],
    guide:["The two centres are level or directly above each other. Vary the squared radius of the dashed circle.",
      "The line of centres bisects the common chord at M when there are two intersections. Compare AM with the first radius r.",
      "Try pair 7. Must M lie between the centres?"],
    result:v=>pairTrial("amSharedChord",v).report
  },
  amSlopingChord:{
    title:"Locate both crossings",fields:[field("Pair",1,obliquePairs.length),field("Projection onto x-axis",0,1),view],
    guide:["Follow the line obtained by subtraction. The two circles and their common points are shown on the same grid.",
      "Project the points onto the x-axis and match each x-value to the y-value on the line.",
      "Use pair 8. What replaces the chord when there is only one common point?"],
    result:v=>pairTrial("amSlopingChord",v).report
  }
};
export const isAmTwoCirclesModel=(key:string):key is AmTwoCirclesModel=>Object.hasOwn(amTwoCirclesLabs,key);
