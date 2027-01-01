import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function stages(kind:"drop"|"rise"|"through"|"above"|"twin",i:number,j:number){
  const twin=kind==="twin",through=kind==="through",rise=kind==="rise",above=kind==="above";
  const flat=through||twin,sign=rise?-1:1,g=flat?0:10;
  const l=twin?4:2,k=twin?(j?25:16):through?(j?36:16):rise?(j?25:20):(j?40:20);
  const other=25,initial=twin?(i?.75:1):through?(i?-3:-2.75):rise?(i?3.4:3.2):above?(i?-1.5:-1):i?.5:1;
  const stretch=(y:number)=>Math.max(0,(twin?y:Math.abs(y))-l);
  const right=(y:number)=>twin?Math.max(0,6-y-l):0;
  const U=(y:number)=>k*stretch(y)**2/2+other*right(y)**2/2-g*y;
  const H=U(initial),edge=through?-l:twin?2:l,hit=through?l:twin?4:l;
  const speed2=2*(H-U(edge));
  const turn=rise?edge-speed2/(2*g):hit+(g+Math.sqrt(g*g+k*speed2))/k;
  const knots=flat?[[0,initial],[4,edge],[12,hit],[16,turn]]:[[0,initial],[8,edge],[16,turn]];
  const at=(n:number)=>{
    const h=knots.findIndex(([step])=>step>=n),[u,a]=knots[Math.max(0,h-1)],[v,b]=knots[h];
    const y=u===v?a:a+(b-a)*(n-u)/(v-u);
    const A=k*stretch(y),B=other*right(y);
    const force=(twin||y>=0?-A:A)+B;
    const speed=n===0||n===16?0:Math.sqrt(Math.max(0,2*(H-U(y))));
    const boundary=Math.abs(edge-y)<1e-8||Math.abs(hit-y)<1e-8;
    const state=boundary?"Zero tension at boundary":A>0?(twin?"Left cord active":"Cord active"):B>0?"Right cord active":"No active cord";
    return {y,A,B,force,speed,state,acc:g+force,V:U(y)};
  };
  const title={drop:"Fall before stretching",rise:"Rise beyond natural length",through:"Across a fixed point",above:"From above the peg",twin:"Change the active cord"}[kind];
  const guide=(twin?"Fixed points at 0 and 6 m. Both natural lengths 4 m. Left stiffness "+k+" N/m and right 25 N/m.":
    "A cord fixed at zero has natural length 2 m and stiffness "+k+" N/m. "+(through||above?"The bead passes the ideal anchor unobstructed.":""))+
    (flat?" Smooth horizontal rail. Positive right.":" Vertical path. Positive down. Use g = 10 m/s².")+
    " Release 1 kg at y = "+initial+" m. The slider follows position in stages. Its playback rate is for inspection.";
  const tip=rise?"After the upward handover only weight acts. Check the turning position stays below the peg.":
    flat?"Speed stays constant in the slack interval. Check the next tension points back towards its own anchor.":
    "Use the actual distance from the peg. Gravity acts throughout. At natural length tension is zero and velocity is continuous.";
  const report="Boundary speed = "+f(Math.sqrt(speed2))+" m/s. First turn at y = "+f(turn)+" m.";
  const rows=knots.map(([n],h)=>{
    const p=at(n);
    return [h===0?"Start":n===16?"Turn":flat?"Edge "+h:"Edge",f(p.y),f(sign*p.speed),f(p.force)];
  });
  return {twin,through,rise,above,flat,sign,g,l,k,other,initial,U,H,edge,hit,speed2,turn,knots,at,title,guide,tip,report,rows,
    formula:"x=\\max(0,L-l),\\quad E=\\tfrac12kx^2",
    columns:["Point","y (m)","v (m/s)","Pull (N)"],caption:"Position, velocity and net elastic force in the signed direction"};
}

export type FMSlackStagesModel="fmSlackStagesDrop"|"fmSlackStagesRise"|"fmSlackStagesThrough"|"fmSlackStagesAbove"|"fmSlackStagesTwin";
export function slackTrial(model:FMSlackStagesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSlackStagesDrop")return stages("drop",i,j);
  if(model==="fmSlackStagesRise")return stages("rise",i,j);
  if(model==="fmSlackStagesThrough")return stages("through",i,j);
  if(model==="fmSlackStagesAbove")return stages("above",i,j);
  return stages("twin",i,j);
}

const lab=storyLabs(slackTrial,"Position step");
export const fmSlackStagesLabs={
  fmSlackStagesDrop:lab("fmSlackStagesDrop","Follow the falling load","Release at 0.5 m","Use 40 N/m"),
  fmSlackStagesRise:lab("fmSlackStagesRise","Leave a stretched state","Start at 3.4 m","Use 25 N/m"),
  fmSlackStagesThrough:lab("fmSlackStagesThrough","Cross an ideal anchor","Start at −3 m","Use 36 N/m"),
  fmSlackStagesAbove:lab("fmSlackStagesAbove","Fall past the peg","Start 1.5 m above","Use 40 N/m"),
  fmSlackStagesTwin:lab("fmSlackStagesTwin","Transfer between cords","Start at 0.75 m","Match stiffnesses")
};
export const isFMSlackStagesModel=(key:string):key is FMSlackStagesModel=>Object.hasOwn(fmSlackStagesLabs,key);
