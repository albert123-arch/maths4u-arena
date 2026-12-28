import type {Activity} from "./public-activities";

export type S1CumulativeModel="s1RunningCount"|"s1CountAt"|"s1QuantileAt"|"s1TwoCuts"|"s1QuartileLevels";
const times=[0,4,10,16,24];
const samples=[[8,24,24,24],[12,12,24,12],[20,30,20,30]];
export const cfLabel=(x:number)=>String(+x.toFixed(3));
export function cumulativeTrial(model:S1CumulativeModel,[step,k,c,view]:number[]){
  const build=model==="s1RunningCount",forward=model==="s1CountAt",inverse=model==="s1QuantileAt",
    interval=model==="s1TwoCuts",quartiles=model==="s1QuartileLevels";
  const freq=[...samples[k-1]];
  if(build)freq[1]=c;
  if(quartiles){freq[1]+=c;freq[2]-=c}
  const sums=[0];
  for(const n of freq)sums.push(sums.at(-1)!+n);
  const total=sums[4],f=cfLabel;
  function count(x:number){
    const i=times.findIndex((hi,i)=>i>0&&x<=hi)-1;
    return sums[i]+freq[i]*(x-times[i])/(times[i+1]-times[i]);
  }
  // If a class is empty, return the first boundary that reaches the requested level.
  function quantile(r:number){
    const i=sums.findIndex((hi,i)=>i>0&&hi>=r)-1;
    return times[i]+(times[i+1]-times[i])*(r-sums[i])/freq[i];
  }
  const pct=inverse?(c?100-5*step:5*step):0;
  const target=quartiles?total*step/4:total*pct/100;
  const x=build?times[step]:forward||interval?step:quantile(target);
  const y=count(x),tail=total-y,from=Math.min(x,c),to=Math.max(x,c);
  const lower=interval?count(from):0,upper=interval?count(to):total,diff=upper-lower;
  const q=[1,2,3].map(i=>quantile(total*i/4)),iqr=q[2]-q[0];
  const i=times.findIndex((hi,j)=>j>0&&x<=hi)-1;
  const title=build?"Accumulate at upper boundaries":forward?"Read up, then across":inverse?"Read across, then down":
    interval?"Compare two cumulative heights":"Move counts between classes";
  const caption=build?"Classes included · "+step:inverse?(c?"Upper ":"Lower ")+5*step+"%":
    quartiles?["Lower quartile","Median","Upper quartile"][step-1]:"Moving cut · "+step+" s";
  const leg=times.includes(x)?"Count":"Estimated count";
  const report=build?"Boundary "+x+" s. Total so far "+y+". Last increase "+(step?freq[step-1]:0)+".":
    forward?(c?"At least ":"Below ")+step+" s. "+leg+" "+f(c?tail:y)+" of "+total+".":
    inverse?"Cumulative level "+f(target)+" of "+total+". Estimated cut ≈ "+f(x)+" s.":
    interval?"From "+from+" to "+to+" s. Model count "+f(diff)+". Share ≈ "+f(100*diff/total)+"%.":
    "Quartiles in seconds ≈ "+q.map(f).join(", ")+". IQR ≈ "+f(iqr)+" s.";
  const formula=build?step?sums[step-1]+"+"+freq[step-1]+"="+y:"C(0)=0":
    forward?c?total+"-"+f(y)+"="+f(tail):
      sums[i]+"+"+freq[i]+"\\left(\\frac{"+(x-times[i])+"}{"+(times[i+1]-times[i])+"}\\right)="+f(y):
    interval?f(upper)+"-"+f(lower)+"="+f(diff):
    times[i]+"+\\frac{"+f(target)+"-"+sums[i]+"}{"+freq[i]+"}\\times "+(times[i+1]-times[i])+"\\approx "+f(x);
  const hint=build?"Mark zero at the lower boundary. A zero class frequency gives a horizontal segment.":
    forward?"Start on the time axis. Subtract the cumulative count from the final total for the other side.":
    inverse?"For an upper percentage, remove that percentage from 100 first. Multiply the remaining proportion by the sample size.":
    interval?"Subtract the lower cumulative count from the upper one. Each cut can move past the other.":
    "The three levels stay fixed when you move readings between classes. Watch the horizontal positions change.";
  return {step,k,c,view,build,forward,inverse,interval,quartiles,freq,times,sums,total,count,quantile,target,x,y,tail,
    from,to,lower,upper,diff,q,iqr,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CumulativeModel,main:Activity["fields"][number],other:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],other,["View",0,2,1]],guide,result:v=>cumulativeTrial(model,v).report};
}
export const s1CumulativeLabs:Record<S1CumulativeModel,Activity>={
  s1RunningCount:lab("Build the graph","s1RunningCount",["Classes included",0,4,1],["Second frequency",0,30,1],[
    "Start with zero completed groups.","Advance by one class at a time.","Make the second frequency zero and inspect the graph."
  ]),
  s1CountAt:lab("Find a count","s1CountAt",["Time",0,24,1],["Right tail",0,1,1],[
    "Choose a time on the horizontal axis.","Trace the guides to the cumulative count.","Find the complementary count and check the sum."
  ]),
  s1QuantileAt:lab("Find a percentile","s1QuantileAt",["Steps of 5%",1,19,1],["Upper tail",0,1,1],[
    "Choose a lower percentage.","Convert the level to a time.","Change to an upper percentage and explain the new level."
  ]),
  s1TwoCuts:lab("Read between two times","s1TwoCuts",["First cut",0,24,1],["Second cut",0,24,1],[
    "Select two times.","Compare their cumulative heights.","Make the times equal and explain the zero difference."
  ]),
  s1QuartileLevels:lab("Trace the three quartiles","s1QuartileLevels",["Quartile",1,3,1],["Move to class 2",-10,10,1],[
    "Compare quarter, half and three-quarter levels.","Move readings from class 3 into class 2, or reverse with a negative value.","Track the quartiles and the middle spread."
  ])
};
export const isS1CumulativeModel=(key:string):key is S1CumulativeModel=>Object.hasOwn(s1CumulativeLabs,key);
