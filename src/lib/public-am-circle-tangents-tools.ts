import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmCircleTangentsModel="amNormalTurn"|"amTangentTest"|"amParallelTouch"|"amContactFoot"|"amOutsideTangent";
type Point=[number,number];
export const tangentCentres:Point[]=[[0,0],[2,-1],[-3,2],[1,3],[-2,-2],[3,0],[0,-3]];
export const rimMarks:Point[]=[[5,0],[4,3],[3,4],[0,5],[-3,4],[-4,3],[-5,0],[-4,-3],[-3,-4],[0,-5],[3,-4],[4,-3]];
export const trialDirections:Point[]=[[3,-4],[4,-3],[1,0],[4,3],[3,4],[0,1],[1,-1],[1,1]];
const field=(name:string,lo:number,hi:number):Limit=>[name,lo,hi,1];
const view=field("View",0,2),centre=field("Centre card",1,tangentCentres.length),mark=field("Rim mark",0,11);
const pair=([x,y]:Point)=>"("+x+", "+y+")";
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
const coefficient=(n:number)=>n===1?"":n===-1?"-":String(n);
export function normalEquation(u:number,v:number,k:number){
  const g=gcd(gcd(Math.abs(u),Math.abs(v)),Math.abs(k))*((u||v)<0?-1:1);
  if(!u&&!v)throw new RangeError("A non-zero normal is needed");
  const a=u/g,b=v/g;
  return (a?coefficient(a)+"x":"")+(b?(a&&b>0?"+":"")+coefficient(b)+"y":"")+" = "+k/g;
}
export function closestRim(dx:number,dy:number){
  const scores=rimMarks.map(([u,v])=>u*dx+v*dy);
  return scores.indexOf(Math.max(...scores));
}
export function externalContacts(a:number,b:number,r:number,d:number):Point[]{
  if(Math.abs(d)<r)return [];
  if(Math.abs(d)===r)return [[a+d,b]];
  const x=a+r*r/d,h=r*Math.sqrt(d*d-r*r)/Math.abs(d);
  return [[x,b+h],[x,b-h]];
}
export function tangentTrial(model:AmCircleTangentsModel,values:number[]){
  const turn=model==="amNormalTurn",test=model==="amTangentTest",parallel=model==="amParallelTouch";
  const foot=model==="amContactFoot",outside=model==="amOutsideTangent";
  const [i,j,t]=values,mode=values.at(-1)!;
  const [a,b]=tangentCentres[i-1],O:Point=[a,b];
  const [u,v]=rimMarks[outside?0:j],r=outside?j:5;
  const P:Point=[a+u,b+v],Q:Point=[a-u,b-v];
  const base=a*u+b*v,k=base+25,other=base-25;
  const equation=normalEquation(u,v,k),second=normalEquation(u,v,other);
  const slope=v?ratioLabel(-u,v):"vertical";
  const [dx,dy]=test?trialDirections[t]:[-v,u];
  const dot=u*dx+v*dy;
  const exact=trialDirections.findIndex(([x,y])=>u*x+v*y===0);
  const trial=normalEquation(-dy,dx,-dy*P[0]+dx*P[1]);
  const along=-2*dot/(dx*dx+dy*dy);
  const next:Point=[P[0]+along*dx,P[1]+along*dy];
  const shifted=foot?t:0;
  const M:Point=[a+u*(25+shifted)/25,b+v*(25+shifted)/25];
  const line=normalEquation(u,v,k+shifted);
  const d=outside?t:0,E:Point=[a+d,b];
  const contacts=externalContacts(a,b,r,d);
  const length2=d*d-r*r;
  const reason:string[]=[];
  let header="O "+pair(O)+" · P "+pair(P),note="Drag P to a new mark",question="What is the tangent gradient?";
  let summary=equation,report="Tangent "+equation+". "+(v?"Gradient "+slope+".":"Vertical tangent.");
  if(outside){
    header="O "+pair(O)+" · radius "+r;
    note="E "+pair(E)+" · slide E horizontally";
    question="How many tangents pass through E?";
    summary=["No tangents","One tangent","Two tangents"][contacts.length];
    reason.push("OE^2=("+d+")^2,\\quad r^2="+r*r);
    if(contacts.length===2)reason.push("ET^2=OE^2-r^2="+length2);
    else reason.push(contacts.length?"OE=r":"OE<r");
    report=summary+". "+(contacts.length===2?"Each squared tangent length is "+length2+".":
      contacts.length?"E is the contact point. The tangent is x = "+E[0]+".":"E lies inside the circle.");
  }else if(foot){
    header="O "+pair(O)+" · radius 5";note=line;
    question="Is the perpendicular length 5?";
    summary=shifted<0?"Two crossings":shifted===0?"Contact "+pair(P):"No crossing";
    reason.push("OM=\\frac{"+(25+shifted)+"}{\\sqrt{"+(u*u+v*v)+"}}");
    if(!shifted)reason.push("M=("+P[0]+","+P[1]+")");
    report="OM = "+(25+shifted)/5+". "+summary+".";
  }else if(test){
    note="Trial line "+trial;question="Does this line touch or cross?";
    summary=dot===0?"Tangent at P":"A second crossing";
    reason.push("("+u+")("+dx+")+("+v+")("+dy+")="+dot);
    report=summary+". "+(dot===0?"The directions are perpendicular.":"The tangent is "+equation+".");
  }else if(parallel){
    note=["At P","At the opposite point Q","Both parallel lines"][t];
    question="How far apart are the lines?";
    summary=t===0?equation:t===1?second:"Separation = 10";
    reason.push("Q=(2a-x_P,2b-y_P)","PQ=2r=10");
    report="At P, "+equation+". At Q "+pair(Q)+", "+second+". Separation 10.";
  }else{
    if(u&&v)reason.push("m_{OP}=\\frac{"+v+"}{"+u+"}","m_{\\rm tangent}=-\\frac{"+u+"}{"+v+"}");
    else reason.push(v?"y="+P[1]:"x="+P[0]);
    reason.push("("+u+")(x-("+P[0]+"))+("+v+")(y-("+P[1]+"))=0");
  }
  return {turn,test,parallel,foot,outside,mode,O,P,Q,E,M,u,v,r,dx,dy,dot,exact,next,shifted,line,contacts,length2,
    equation,second,slope,header,note,question,summary,reason,report};
}

export const amCircleTangentsLabs:Record<AmCircleTangentsModel,Activity>={
  amNormalTurn:{
    title:"Turn the radius and tangent together",fields:[centre,mark,view],
    guide:["Drag the contact point P round the circle of radius 5. It snaps to grid points. O is the centre.",
      "Compare the changes in x and y along OP. Turn the direction through a right angle to follow the tangent.",
      "What happens when the radius becomes horizontal or vertical?"],
    result:v=>tangentTrial("amNormalTurn",v).report
  },
  amTangentTest:{
    title:"Test a line through P",fields:[centre,mark,field("Trial direction",0,trialDirections.length-1),view],
    guide:["Every trial line goes through P. A second mark appears if the line crosses the circle again.",
      "Try each direction. Perpendicular steps (u, v) and (h, k) satisfy uh + vk = 0, including vertical lines.",
      "Which condition is missing when a line passes through P but also crosses the circle elsewhere?"],
    result:v=>tangentTrial("amTangentTest",v).report
  },
  amParallelTouch:{
    title:"Travel to the opposite contact",fields:[centre,mark,field("Show P, Q or both",0,2),view],
    guide:["O is the centre. The points P and Q are opposite ends of a diameter.",
      "Compare the two tangents. Move P and check whether the distance between the lines changes.",
      "How do the coordinates of O and P give the coordinates of Q?"],
    result:v=>tangentTrial("amParallelTouch",v).report
  },
  amContactFoot:{
    title:"Find the perpendicular foot",fields:[centre,mark,field("Offset in fifths of a unit",-8,8),view],
    guide:["The square M marks the nearest point on the line to O. The circle has radius 5.",
      "Shift the line without changing its gradient. The distance OM changes by one fifth of a unit per step.",
      "When is M on the circle? Explain why it must then be the contact point."],
    result:v=>tangentTrial("amContactFoot",v).report
  },
  amOutsideTangent:{
    title:"Draw tangents from a moving point",fields:[centre,field("Radius",2,6),field("Horizontal change from O",-11,11),view],
    guide:["Drag the square E across the horizontal line through O. The coloured lines are the possible tangents.",
      "At an outside point, join O to each contact T. Triangle OTE has a right angle at T.",
      "What happens to both tangent lengths as E approaches the circle?"],
    result:v=>tangentTrial("amOutsideTangent",v).report
  }
};
export const isAmCircleTangentsModel=(key:string):key is AmCircleTangentsModel=>Object.hasOwn(amCircleTangentsLabs,key);
