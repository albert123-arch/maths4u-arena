import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {degree} from "./public-fm-vertical-arc";

function dome(kind:"crest"|"release"|"end",step:number,r:number,q:number,m:number,cut:number){
  const atTop=kind==="crest",u2=10*r*q,release=(2+q)/3;
  const stop=atTop?1:Math.max(cut,release),phi=Math.acos(stop)*step/16;
  const c=Math.cos(phi),v2=u2+20*r*(1-c);
  const N=m*(10*c-v2/r);
  const status=atTop?(q>1?"Contact impossible":q===1?"Immediate release":"Contact possible"):
    step<16?"On surface":cut>release?"Track ends":cut===release?"Release at edge":"Natural release";
  const formula="R=mg\\cos\\phi-mv^2/a";
  const guide="A "+m+" kg particle is on the outside of a smooth arc of radius "+r+" m. Use g = 10 m/s². "+
    (atTop?"Vary the ratio q of squared crest speed to ga. A negative reading is a failed trial.":
    "The initial ratio q = u²/(ga) is "+q+". Move along the arc up to the first event."+(cut?" The rim has cosine "+cut+".":""))+
    " The sloping radius starts at the upward vertical. The tangent arrow gives the direction of motion.";
  const tip="Gravity acts inwards at the top and the support acts outwards. On descent cosine decreases, so the larger of the edge and release cosines is encountered first.";
  const report=status+". Required R = "+f(N)+" N. Angle = "+f(degree(phi))+"°.";
  const rows=[["Launch v²",f(u2)],["Current v²",f(v2)],["Current cosine",f(c)],["Release cosine",q<=1?f(release):"No contact"]];
  if(cut)rows.push(["Rim cosine",f(cut)]);
  return {arc:true as const,kind,m,r,q,u2,release,stop,cut,c,phi,v2,N,status,guide,tip,formula,report,rows,
    control:atTop?"q = "+f(q):"Angle = "+f(degree(phi))+"°",columns:["Quantity","Value"],caption:"Outer arc · squared speeds in m²/s²"};
}

function joined(test:boolean,step:number,S:number,c:number,limit:boolean){
  const R=5,alpha=Math.acos(c),si=Math.sin(alpha),H=(R+S)*(1-c);
  const min=20*H,max=20*R*(1-c)+10*S*c;
  const u2=test?8*step:20*R*(1-c)+10*S*(limit?c:.5);
  const join2=u2-20*R*(1-c),top2=u2-min;
  const before=10*c+join2/R,after=10*c-join2/S;
  const viable=top2>1e-8&&after>=-1e-8;
  const status=test?(min>=max?"No speed works":top2<=1e-8?"Too slow":!viable?"Too fast":"Can cross"):
    step<8?"Valley":step===8?"At the join":"Crest arc";
  const path=(t:number)=>{
    const first=t<8,a=alpha*(first?t:16-t)/8;
    const x=first?R*Math.sin(a):(R+S)*si-S*Math.sin(a);
    const y=first?R*(1-Math.cos(a)):H-S*(1-Math.cos(a));
    const v2=u2-20*y,N=10*Math.cos(a)+(first?v2/R:-v2/S);
    return {x,y,a,v2,N};
  };
  const p=path(test?8:step);
  const guide="A 1 kg particle climbs a smooth valley (radius 5 m) into a convex crest (radius "+S+" m). The common tangent has cosine "+c+". Use g = 10 m/s². "+
    (test?"Test squared launch speeds for passing the crest. The dot marks the join, even for impossible trials.":
    "The initial speed squared is "+f(u2)+" m²/s². Trace the track. At the join the display uses the crest side.");
  const tip="Speed is continuous. The normal can jump because the centre of curvature changes sides. The crest arc needs least support at its entry. Passing over the top requires positive speed there.";
  const formula="2gH<u^2\\le 2gR(1-c)+gSc";
  const report=status+". Rise = "+f(H)+" m. "+(min>=max?"Empty interval.":f(min)+" < u² ≤ "+f(max)+" m²/s².");
  const rows=[["Bottom v²",f(u2)],["Join v²",join2>=-1e-8?f(join2):"Unreachable"],["Crest v²",top2>=-1e-8?f(top2):"Below zero"],
    ["Valley exit R (N)",join2>=-1e-8?f(before):"Unreachable"],["Crest entry R (N)",join2>=-1e-8?f(after):"Unreachable"]];
  return {arc:false as const,test,R,S,c,alpha,si,H,min,max,u2,join2,top2,before,after,viable,status,p,path,guide,tip,formula,report,rows,
    control:test?"Launch v² = "+f(u2)+" m²/s²":"Track step "+step+" of 16",columns:["Trial","Calculated"],caption:"Candidate values · squared speeds in m²/s²"};
}

export type FMTrackContactModel="fmTrackContactCrest"|"fmTrackContactRelease"|"fmTrackContactEnd"|"fmTrackContactJoin"|"fmTrackContactBounds";
export function trackTrial(model:FMTrackContactModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmTrackContactCrest")return dome("crest",values[0],i?4:2,values[0]/10,j?2:1,0);
  if(model==="fmTrackContactRelease")return dome("release",values[0],j?5:2,i?.7:.25,1,0);
  if(model==="fmTrackContactEnd")return dome("end",values[0],5,i?.7:.25,1,j?.9:.8);
  if(model==="fmTrackContactJoin")return joined(false,values[0],i?10:5,.8,!!j);
  return joined(true,values[0],i?8:10,j?.6:.8,false);
}

const lab=storyLabs(trackTrial,"Trial step");
export const fmTrackContactLabs={
  fmTrackContactCrest:lab("fmTrackContactCrest","Test a convex crest","Double radius to 4 m","Double mass to 2 kg"),
  fmTrackContactRelease:lab("fmTrackContactRelease","Find the natural release","Raise the launch ratio to 0.7","Increase radius to 5 m"),
  fmTrackContactEnd:lab("fmTrackContactEnd","Decide which event occurs first","Raise the launch ratio to 0.7","Shorten the arc to cosine 0.9"),
  fmTrackContactJoin:lab("fmTrackContactJoin","Cross a change of curvature","Double crest radius to 10 m","Make the join limiting"),
  fmTrackContactBounds:lab("fmTrackContactBounds","Test the complete speed window","Use crest radius 8 m","Steepen to cosine 0.6")
};
export const isFMTrackContactModel=(key:string):key is FMTrackContactModel=>Object.hasOwn(fmTrackContactLabs,key);
