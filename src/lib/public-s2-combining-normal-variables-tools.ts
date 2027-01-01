import {storyLabs} from "./public-fm-story";
import {normalCdf,normalQuantile} from "./s1-normal-model";
import {probabilityLabel} from "./public-s2-poisson";

const fmt=(v:number)=>String(Number(v.toFixed(4)));
function mix(kind:"map"|"sum"|"gap"|"batch"|"limit",n:number,i:number,j:number){
  const map=kind==="map",sum=kind==="sum",gap=kind==="gap",batch=kind==="batch",limit=kind==="limit";
  const m=n+1,a=(i?-1:1)*(j?1:2),b=i?2:1;
  const mean=map?10:sum?10+b*12:gap?(i?0:3):batch?4*m:i?45:22;
  const variance=map?4*a*a:sum?9+16*b*b:batch?4*(i?m*m:m):25;
  const sd=Math.sqrt(variance),target=(2+n)/20;
  const cut=map?6+n/2:sum?mean+n-8:gap?n-8:batch?mean+m*(j?2:1):
    mean+sd*normalQuantile(j?1-target:target);
  const low=map||batch||(gap&&!j)||(limit&&j)?cut:sum&&j?cut-5:undefined;
  const high=map||batch||(gap&&!j)||(limit&&j)?undefined:sum&&j?cut+5:cut;
  const z=(cut-mean)/sd;
  const probability=(high===undefined?1:normalCdf((high-mean)/sd))-(low===undefined?0:normalCdf((low-mean)/sd));
  const name=map?"R":sum?"T":gap?"D":batch?"S":"L";
  const event=low===undefined?name+" < "+fmt(cut):high===undefined?name+" > "+fmt(cut):fmt(low)+" < T < "+fmt(high);
  const reverse=6+(cut-10)/a;
  const formula=map?"R=10"+(a<0?"-":"+")+Math.abs(a)+"(X-6)":sum?"T=X+"+(i?"2":"")+"Y":gap?"D=X-Y":
    batch?(i?"S=mX":"S=X_1+\\cdots+X_m"):"L=X+Y";
  const title=map?"Reverse the score":sum?"Combine independent times":gap?"Which is larger?":
    batch?"Batch risk":"Work back from an area";
  const guide=map?"X is normal with mean 6 and SD 2. Move the threshold on R. Reverse the sign and check which side of the original X boundary gives the shaded event.":
    sum?"Independent normal times X and Y have means 10 and 12, with SDs 3 and 4. Move the cut, or make it the centre of a band of width 10.":
    gap?"Independent normal scores X and Y have SDs 3 and 4. X has mean 24 and Y has mean "+(i?24:21)+". Move the required difference. At zero, compare the two scores directly.":
    batch?"Each normal reading has mean 4 and SD 2. Change the batch size. The shaded event is an average above "+(j?6:5)+". Compare independent readings with one reading used repeatedly.":
    "L is the sum of independent normal variables with means "+(i?"24 and 21":"10 and 12")+" and SDs 3 and 4. Set the shaded probability and locate the corresponding cut.";
  const tip=map?"Changing the sign preserves this symmetric distribution, but reverses the inequality when solving for X.":
    sum?"When Y is doubled its variance is multiplied by four. A band needs the difference of two lower areas.":
    gap?"A negative difference means the second score is larger. The variance uses both positive contributions.":
    batch?"The SD of the total is proportional to the square root of m for independent observations, but to m for a repeated observation.":
    "For a right-tail target, use one minus the target as the input to the inverse standard normal function.";
  const foot=map?"Same event · X "+(a>0?"> ":"< ")+fmt(reverse):
    sum&&j?"Band centre "+fmt(cut):limit?"Target area "+fmt(target):"Standardised cut "+fmt(z);
  const report=title+" · "+event+". Mean "+mean+", SD "+fmt(sd)+". Probability "+probabilityLabel(probability)+". "+foot+".";
  const rows=[["Mean",String(mean)],["Variance",String(variance)],["SD",fmt(sd)],["Event",event],["Area",probabilityLabel(probability)]];
  if(map)rows.push(["Input cut",fmt(reverse)]);
  return {kind,title,formula,guide,tip,report,rows,columns:["Quantity","Value"],caption:"Normal model for "+name,
    mean,variance,sd,low,high,cut,event,probability,target,foot,a,b,m,reverse};
}

export type S2NormalMixModel="s2NormalMixReflect"|"s2NormalMixTotal"|"s2NormalMixDifference"|"s2NormalMixBatch"|"s2NormalMixQuantile";
export function mixTrial(model:S2NormalMixModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2NormalMixReflect")return mix("map",n,i,j);
  if(model==="s2NormalMixTotal")return mix("sum",n,i,j);
  if(model==="s2NormalMixDifference")return mix("gap",n,i,j);
  if(model==="s2NormalMixBatch")return mix("batch",n,i,j);
  return mix("limit",n,i,j);
}

const lab=storyLabs(mixTrial,"Model step");
export const s2NormalMixLabs={
  s2NormalMixReflect:lab("s2NormalMixReflect","Reverse a score","Use a negative multiplier","Use scale magnitude 1"),
  s2NormalMixTotal:lab("s2NormalMixTotal","Add normal times","Double Y","Use a band of width 10"),
  s2NormalMixDifference:lab("s2NormalMixDifference","Compare two scores","Set equal means","Use the lower tail"),
  s2NormalMixBatch:lab("s2NormalMixBatch","Compare batch risks","Repeat a single reading","Require an average above 6"),
  s2NormalMixQuantile:lab("s2NormalMixQuantile","Find a service limit","Use means 24 and 21","Set a right-tail target")
};
export const isS2NormalMixModel=(key:string):key is S2NormalMixModel=>Object.hasOwn(s2NormalMixLabs,key);
