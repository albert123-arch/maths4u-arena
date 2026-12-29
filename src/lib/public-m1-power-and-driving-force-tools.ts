import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1DrivingPowerModel="m1PowerInterval"|"m1EngineCurve"|"m1SteadyRoad"|"m1LevelResponse"|"m1HillResponse";
export function powerTrial(model:M1DrivingPowerModel,values:number[]){
  const [probe,i,j,view]=values,interval=model==="m1PowerInterval",curve=model==="m1EngineCurve",
    steady=model==="m1SteadyRoad",level=model==="m1LevelResponse",hill=model==="m1HillResponse";
  const work=i?240:120,run=10+5*probe,wait=j?10:0,time=run+wait;
  const speed=steady?(i?20:10):6+2*probe;
  const m=hill?1200:1000,R=curve?0:level?(j?1500:500):600;
  const grade=(steady?probe/100:hill?0.05:0)*(j?-1:1);
  const weightPart=m*10*grade;
  const need=R+weightPart;
  const available=(i?2:1)*(level?30000:24000);
  const force=steady?need:curve&&j?1200*(1+i):available/speed;
  const power=force*speed/1000,net=force-need,a=net/m;
  const state=steady?force<0?"Brake":force>0?"Drive":"Coast":net<0?"Slowing":net>0?"Speeding up":"Steady";
  const title=interval?"Average useful output":curve?"Driving force against speed":steady?"Maintain steady speed":
    level?"Level road · instantaneous":"Hill · instantaneous";
  const formula=interval?"P_{\\rm avg}=\\frac{W}{t}":curve?"P=Fv":steady?"P=(R+mg\\sin\\alpha)v":
    level?"ma=\\frac{P}{v}-R":"ma=\\frac{P}{v}-R-mg\\sin\\alpha";
  const caption=interval?"Running time = "+run+" s":steady?"Signed slope sine = "+f(grade):"Speed = "+speed+" m/s";
  const report=interval?"Elapsed time = "+time+" s. Average power = "+f(work/time)+" kW. Running average = "+f(work/run)+" kW.":
    curve?"Driving force = "+f(force)+" N. Power = "+f(power)+" kW.":
    state+". Driving force = "+f(force)+" N. "+(steady?"Signed power = "+f(power)+" kW.":
    "Acceleration = "+f(a)+" m/s². Net power = "+f(net*speed/1000)+" kW.");
  const guide=(interval?"A lift delivers "+work+" kJ of useful work. Its pause, when selected, adds time but no useful work. Compare the two intervals.":
    curve?"The graph shows force in newtons against speed in m/s. "+(j?"Hold force fixed and compare the required power.":"Hold power fixed. Double the speed and compare the force."):
    "A "+m+" kg vehicle faces "+R+" N of resistance. "+(steady?"Hold speed at "+speed+" m/s. A negative driving force means braking is required.":
    "Power at the wheels is "+available/1000+" kW. Find the instantaneous acceleration.")+
    (level?"":" Uphill slope sine is positive and downhill negative. Take g = 10 m/s². The diagram exaggerates the slope."))+
    " Values use up to three decimal places.";
  const hint=interval?"Divide kilojoules by seconds to obtain kilowatts. Include a pause only for a whole-interval average.":
    curve?"The product of the two graph coordinates gives power in watts. The constant-power model needs positive speed.":
    "Resolve along the road. Subtract resistance and the signed uphill weight component from the force at the wheels.";
  return {probe,i,j,view,interval,curve,steady,level,hill,work,run,wait,time,speed,m,R,grade,weightPart,need,available,force,power,
    net,a,state,title,formula,caption,report,guide,hint};
}
function lab(key:M1DrivingPowerModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>powerTrial(key,v).report};
}
export const m1DrivingPowerLabs:Record<M1DrivingPowerModel,Activity>={
  m1PowerInterval:lab("m1PowerInterval","Choose a time interval","Time step","Double work","Add 10 s pause",[
    "Select a running time.","Add a pause without changing the useful work.","Compare running and overall averages."
  ]),
  m1EngineCurve:lab("m1EngineCurve","Explore a power curve","Speed step","Double output","Hold force fixed",[
    "Select two speeds in a ratio of two.","Compare driving forces.","Hold the force fixed and measure the new power."
  ]),
  m1SteadyRoad:lab("m1SteadyRoad","Drive, coast or brake","Slope step","Double speed","Downhill",[
    "Increase the climb.","Reverse the slope.","Find the coasting gradient before braking is needed."
  ]),
  m1LevelResponse:lab("m1LevelResponse","Find the steady speed","Speed step","Double power","Triple resistance",[
    "Convert power to drive.","Increase resistance.","Find zero acceleration and compare nearby speeds."
  ]),
  m1HillResponse:lab("m1HillResponse","Budget power on a hill","Speed step","Double power","Downhill",[
    "Calculate the force at the wheels.","Compare the uphill and downhill accelerations.","Check the net rate of gain of kinetic energy."
  ])
};
export const isM1DrivingPowerModel=(key:string):key is M1DrivingPowerModel=>Object.hasOwn(m1DrivingPowerLabs,key);
