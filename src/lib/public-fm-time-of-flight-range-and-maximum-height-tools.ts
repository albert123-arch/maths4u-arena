import {storyLabs} from "./public-fm-story";
import {flight} from "./public-fm-projectile";
import {motionValue as f} from "./public-m1-motion";

function timing(kind:"level"|"peak"|"pair"|"drop"|"gate",ux:number,uy:number,h=0,target=0){
  const a=flight(ux,uy,h),hits=a.timesAt(target);
  const notes={
    level:"Locate the first return to launch height. Compare its time with the time to the apex.",
    peak:"Read the peak above the ground. Subtract the launch height to find the rise.",
    pair:"Exchange the components without changing the speed. Compare the two ranges and flight times.",
    drop:"Compare the impact time with twice the peak time. The landing level is below the launch.",
    gate:"Identify the times at which the ball reaches "+target+" m above ground. Check the sign of the vertical velocity at each crossing."
  };
  const title={level:"Return to launch height",peak:"Peak height and rise",pair:"Complementary directions",drop:"From a raised platform",gate:"A height sensor"}[kind];
  const guide=notes[kind]+" Launch at ("+ux+", "+uy+") m/s from "+h+" m, with g = 10 m/s². The diamond marks the apex and the round markers show equal time steps.";
  const tip=kind==="pair"?"The same product of horizontal and vertical components gives the same range on level ground. The larger upward component gives a longer flight.":
    kind==="gate"?"The two times are symmetric about the peak time. At the peak they coincide and above it there are no real times.":
    "The peak occurs when vertical velocity vanishes. Use the later ground root to calculate range. Doubling the time to the peak works only for equal levels.";
  const report="Flight time = "+f(a.duration)+" s. Range = "+f(a.end.x)+" m. Rise = "+f(a.high-h)+" m."+
    (kind==="gate"?" Sensor times = "+hits.map(t=>f(t)).join(" and ")+" s.":"");
  const rows=[["Launch",a.start],["Peak",a.peak],["Landing",a.end]] as const;
  return {...a,kind,title,hits,target,guide,tip,report,
    rows:rows.map(([name,p])=>[name,f(p.t),f(p.x),f(p.y)]),
    formula:kind==="pair"?"R=2u_xu_y/g":kind==="peak"?"H=h+u_y^2/(2g)":"y=h+u_yt-gt^2/2",
    columns:["Event","t (s)","x (m)","y (m)"],caption:"Release, highest point and first landing"};
}

export type FMFlightEventsModel="fmFlightEventsReturn"|"fmFlightEventsRise"|"fmFlightEventsExchange"|"fmFlightEventsFloor"|"fmFlightEventsCross";
export function eventTimeTrial(model:FMFlightEventsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmFlightEventsReturn")return timing("level",i?18:12,j?15:10);
  if(model==="fmFlightEventsRise")return timing("peak",10,j?20:10,i?10:0);
  if(model==="fmFlightEventsExchange")return timing("pair",(i?12:16)*(1+j),(i?16:12)*(1+j));
  if(model==="fmFlightEventsFloor")return timing("drop",9,j?10:5,i?15:10);
  return timing("gate",j?20:10,20,0,i?20:15);
}

const lab=storyLabs(eventTimeTrial,"Time through flight");
export const fmFlightEventsLabs={
  fmFlightEventsReturn:lab("fmFlightEventsReturn","Measure a complete flight","Use 18 m/s horizontally","Launch at 15 m/s upwards"),
  fmFlightEventsRise:lab("fmFlightEventsRise","Separate rise from height","Start at 10 m","Double the upward speed"),
  fmFlightEventsExchange:lab("fmFlightEventsExchange","Swap velocity components","Swap components","Double both speeds"),
  fmFlightEventsFloor:lab("fmFlightEventsFloor","Follow a raised launch","Start at 15 m","Raise vertical speed to 10 m/s"),
  fmFlightEventsCross:lab("fmFlightEventsCross","Match a sensor to both crossings","Raise sensor to 20 m","Double horizontal speed")
};
export const isFMFlightEventsModel=(key:string):key is FMFlightEventsModel=>Object.hasOwn(fmFlightEventsLabs,key);
