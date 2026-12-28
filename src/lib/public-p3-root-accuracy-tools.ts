import type {Activity} from "./public-activities";

export type P3RootAccuracyModel="p3HalfPlace"|"p3CubicDigits"|"p3SmallFigures"|"p3DecadeStep"|"p3NegativeBand";

export function accuracyTrial(model:P3RootAccuracyModel,values:number[]){
  const [probe,i,j,view]=values,cube=model==="p3CubicDigits",small=model==="p3SmallFigures",
    decade=model==="p3DecadeStep",negative=model==="p3NegativeBand",sig=small||decade;
  const target=cube?4+2*j:small?j?.0043:.0037:decade?j?100.04:99.98:negative?7+j:5+j;
  const places=small?4+i:2+i,digits=sig?3+i:places;
  const scale=10**places;
  const anchor=small?j?.0656:.0608:decade?10:negative?j?-2.828:-2.646:cube?j?1.634:1.379:j?2.449:2.236;
  const tick=(n:number)=>Math.round(anchor*scale)+(decade&&n>4?10:1)*(n-4);
  const prev=tick(probe-1),mark=tick(probe),next=tick(probe+1);
  const f=(x:number)=>cube?x**3+x-target:x*x-target;
  const a=(prev+mark)/(2*scale),b=(mark+next)/(2*scale),fa=f(a),fb=f(b),certified=fa*fb<0;
  const format=(n:number)=>(tick(n)/scale).toFixed(decade&&n>=4?places-1:places);
  const candidate=format(probe),before=format(probe-1),after=format(probe+1);
  const rule=(cube?"x^3+x":"x^2")+"-"+target;
  const precision=digits+(sig?" s.f.":" d.p.");
  const title=cube?"Test a cubic estimate":small?"Start at the first non-zero digit":decade?"Cross a power of ten":
    negative?"Keep negative bounds in order":"Justify the last decimal place";
  const hint=cube?"The cubic is strictly increasing. Opposite signs certify its unique real root, even if a displayed residual looks tiny.":
    small?"Leading zeros fix the scale. Start counting significant figures at the first non-zero digit.":
    decade?"At ten the two steps differ. Take the midpoint with each neighbour separately, even if the target has trailing zeros.":
    negative?"Here the square decreases as x increases. The positive sign can come first when testing the negative root.":
    "The positive square root is on the increasing branch. Check both midpoints with the neighbouring rounded values.";
  const caption=certified?"Root certified":(fa>0)!==negative?"Try a lower value":"Try a higher value";
  const lower=String(Number(a.toFixed(places+1))),upper=String(Number(b.toFixed(places+1)));
  const sign=(v:number)=>v>0?"+":"−";
  const report=candidate+" to "+precision+" Bounds "+lower+" and "+upper+". Signs "+sign(fa)+" then "+sign(fb)+". "+caption+".";
  return {probe,i,j,view,rule,negative,decade,sig,digits,precision,scale,prev,mark,next,a,b,fa,fb,sign,lower,upper,
    f,candidate,before,after,title,hint,certified,caption,report};
}
function lab(model:P3RootAccuracyModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Candidate step",0,8,1],["Extra digit",0,1,1],[variant,0,1,1],["View",0,2,1]],guide,
    result:v=>accuracyTrial(model,v).report};
}
export const p3RootAccuracyLabs:Record<P3RootAccuracyModel,Activity>={
  p3HalfPlace:lab("p3HalfPlace","Build a rounding interval","Target 6",[
    "Choose a candidate.","Read the two halfway points.","Move one step at a time until the signs differ."
  ]),
  p3CubicDigits:lab("p3CubicDigits","Verify a cubic root","Target 6",[
    "Test neighbouring candidates.","Keep the sign of each residual.","Add a digit and check a narrower interval."
  ]),
  p3SmallFigures:lab("p3SmallFigures","Locate the first significant digit","Target 0.0043",[
    "Identify the place of the final digit.","Find the half-step in that place.","Keep enough digits to see both signs."
  ]),
  p3DecadeStep:lab("p3DecadeStep","Round near ten","Target 100.04",[
    "Move the candidate through ten.","Compare the two steps on either side.","Check which midpoint moves further."
  ]),
  p3NegativeBand:lab("p3NegativeBand","Bracket the negative root","Target 8",[
    "Read the lower boundary first.","Compare the sign order with a positive square root.","Find the certified negative value."
  ])
};
export const isP3RootAccuracyModel=(key:string):key is P3RootAccuracyModel=>Object.hasOwn(p3RootAccuracyLabs,key);
