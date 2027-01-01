import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function hold(kind:"disc"|"pair"|"pull"|"weight"|"drum",u:number,i:boolean,j:boolean){
  const g=10,drum=kind==="drum",pair=kind==="pair",hanging=kind==="weight";
  const r=drum?(i?3:2):pair?2:kind==="disc"?(j?1:.5):1;
  const m=kind==="disc"&&i?4:2;
  const mu=drum?(j?.8:.5):pair?(i?.9:.4):kind==="pull"?(j?.2:.4):hanging?(j?.5:.3):.6;
  const tension=hanging?(i?20:10):kind==="pull"?(i?16:8):0;
  const inner=j?.5:1,innerMu=.3;
  const required=m*r*u,N=drum?required:m*g,F=drum?m*g:required-tension;
  const limit=mu*N,innerF=inner*u,innerCap=innerMu*g;
  const min=drum?g/(mu*r):Math.max(0,(tension-mu*m*g)/(m*r));
  const max=drum?null:Math.min((tension+mu*m*g)/(m*r),pair?innerCap/inner:Infinity);
  const gap=Math.min(limit-Math.abs(F),pair?innerCap-innerF:Infinity);
  const status=gap< -1e-8?"Cannot hold":gap<1e-8?"Limiting":"Can hold";
  const guide={
    disc:"A "+m+" kg puck rests at radius "+r+" m on a disc. Only friction supplies the horizontal force. The coefficient is 0.6.",
    pair:"Independent marks on a disc. Inner: 1 kg at "+inner+" m, coefficient 0.3. Outer: 2 kg at 2 m, coefficient "+mu+". Test both before deciding.",
    pull:"A 2 kg slider is 1 m from the axis on a level disc. A radial string pulls inwards with "+tension+" N. The coefficient is "+mu+". Positive friction is inward.",
    weight:"A 2 kg slider moves with a disc at radius 1 m. A light string passes through a smooth central hole to a stationary "+tension/g+" kg mass. The disc coefficient is "+mu+".",
    drum:"A 2 kg particle touches the inside of a rotating vertical cylinder of radius "+r+" m, with no floor support. The coefficient is "+mu+". The wall normal supplies the inward force."
  }[kind]+" Use g = 10 m/s². Vary u, the square of the angular speed. The diagram tests the proposed motion even when grip fails.";
  const formula=drum?"N=mru,\\quad mg\\le\\mu N":tension?"F=mru-T,\\quad \\lvert F\\rvert\\le\\mu mg":"F=mru,\\quad F\\le\\mu mg";
  const tip=drum?"Friction points upwards. Faster rotation increases the available friction by increasing the normal.":
    pair?"Compare each particle with its own friction limit. The smaller upper bound governs the pair.":
    "Take inward as positive. Check both signs of friction and discard negative values of u.";
  const direction=drum?"Upwards":F>0?"Inwards":F<0?"Outwards":"Zero";
  const report="Required friction"+(pair?" (outer)":"")+" = "+f(F)+" N. "+status+". "+
    (max===null?"u ≥ "+f(min):f(min)+" ≤ u ≤ "+f(max))+" rad²/s².";
  const rows=pair?[["Inner",f(innerF),f(innerCap)],["Outer",f(F),f(limit)]]:
    [[drum?"Vertical":"Radial",f(F),f(limit)]];
  return {kind,r,m,mu,u,required,tension,inner,innerF,innerCap,N,F,limit,min,max,gap,status,guide,formula,tip,direction,report,
    rows,columns:["Friction","Signed (N)","Limit (N)"],caption:"Check each contact",control:"u = "+u+" rad²/s²"};
}

export type FMHorizontalModel="fmHorizontalDisc"|"fmHorizontalPair"|"fmHorizontalPull"|"fmHorizontalWeight"|"fmHorizontalDrum";
export function gripTrial(model:FMHorizontalModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmHorizontalDisc")return hold("disc",values[0],!!i,!!j);
  if(model==="fmHorizontalPair")return hold("pair",values[0],!!i,!!j);
  if(model==="fmHorizontalPull")return hold("pull",values[0],!!i,!!j);
  if(model==="fmHorizontalWeight")return hold("weight",values[0],!!i,!!j);
  return hold("drum",values[0],!!i,!!j);
}

const lab=storyLabs(gripTrial,"Squared angular speed");
export const fmHorizontalLabs={
  fmHorizontalDisc:lab("fmHorizontalDisc","Test a turntable","Double mass to 4 kg","Move to radius 1 m"),
  fmHorizontalPair:lab("fmHorizontalPair","Which particle slips?","Roughen the outer track","Move the inner mark inwards"),
  fmHorizontalPull:lab("fmHorizontalPull","Find the friction reversal","Increase inward pull to 16 N","Reduce coefficient to 0.2"),
  fmHorizontalWeight:lab("fmHorizontalWeight","Balance a hanging mass","Raise hanging mass to 2 kg","Use coefficient 0.5"),
  fmHorizontalDrum:lab("fmHorizontalDrum","Stay on a rotating wall","Increase radius to 3 m","Raise coefficient to 0.8")
};
export const isFMHorizontalModel=(key:string):key is FMHorizontalModel=>Object.hasOwn(fmHorizontalLabs,key);
