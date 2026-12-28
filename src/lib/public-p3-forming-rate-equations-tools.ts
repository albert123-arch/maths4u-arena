import type {Activity} from "./public-activities";

export type P3RateEquationsModel="p3FlowSigns"|"p3ProportionSlope"|"p3CalibratePower"|"p3InverseSpeed"|"p3BalanceFlow";
export const rateText=(x:number)=>String(Number(x.toFixed(4)));

export function rateTrial(model:P3RateEquationsModel,values:number[]){
  const [probe,i,j,view]=values,flow=model==="p3FlowSigns",direct=model==="p3ProportionSlope",
    calibrate=model==="p3CalibratePower",inverse=model==="p3InverseSpeed",balance=model==="p3BalanceFlow";
  const gain=flow?(i?8:5):(i?12:8),loss=j?6:2,power=i+1,observed=j?8:4;
  const k=direct?(i?0.2:0.1):calibrate?observed/4**power:inverse?(j?24:12):balance?(j?0.4:0.2):gain-loss;
  const lo=inverse?1:0,step=direct||balance?10:1,hi=lo+8*step,x=lo+probe*step;
  const f=(n:number)=>flow?16+k*n:direct?(j?-1:1)*k*n:calibrate?k*n**power:inverse?k/n**power:gain-k*n;
  const y=f(x),rate=flow?k:y,reference=calibrate?4:balance?gain/k:null;
  const yMin=direct?-20:balance?-24:0,yMax=flow?72:direct?20:calibrate?36:24;
  const title=flow?"From two flows to a gradient":direct?"Proportional gain or loss?":calibrate?"Fit the observed rate":
    inverse?"Slow down with distance":"Balance gain and loss";
  const xName=flow?"Time (min)":inverse?"Distance (m)":"Amount (L)";
  const yName=flow?"Volume (L)":inverse?"Speed (m/s)":direct?"Rate (L/h)":"Rate (L/min)";
  const label=flow?"t":inverse?"x":"q",rateLabel=flow?"dV/dt":inverse?"dx/dt":"dq/dt";
  const unit=flow||calibrate||balance?"L/min":direct?"L/h":"m/s";
  const formula=flow?"\\frac{\\mathrm d V}{\\mathrm d t}="+gain+"-"+loss:
    direct?"\\frac{\\mathrm d q}{\\mathrm d t}="+(j?"-":"")+rateText(k)+"q":
    calibrate?"\\frac{\\mathrm d q}{\\mathrm d t}=kq"+(i?"^2":""):
    inverse?"\\frac{\\mathrm d x}{\\mathrm d t}=\\frac{"+k+"}{"+(i?"x^2":"x")+"}":
    "\\frac{\\mathrm d q}{\\mathrm d t}="+gain+"-"+rateText(k)+"q";
  const note=flow?"Initially 16 L. Inflow "+gain+" L/min and outflow "+loss+" L/min.":
    direct?"The vertical coordinate is the signed rate. Time is measured in hours.":
    calibrate?"At 4 L the rate is "+observed+" L/min. The ring marks this observation.":
    inverse?"The distance x is positive. One tick moves the probe one metre.":
    "The ring marks the balance. A positive rate increases q and a negative rate decreases it.";
  const hint=flow?"Read the change in V per minute from the slope. The starting volume affects the intercept.":
    direct?"For positive q, divide the signed rate by q. Compare the result before and after reversing the sign.":
    calibrate?"Divide the observed rate by "+(i?"the square of 4":"4")+". Now double the amount.":
    inverse?"Double x and compare speeds. Then change the power in the denominator.":
    "Set the right side equal to zero. Check the signs on either side of that amount.";
  const status=(flow?"V":label)+(rate>0?" is increasing":rate<0?" is decreasing":" is stationary");
  const detail=flow?"V = "+rateText(y)+" L. ":calibrate?"k = "+rateText(k)+". ":balance?"Balance at "+rateText(gain/k)+" L. ":"";
  const caption=label+" = "+x+" · "+(flow?"V = "+rateText(y)+" L":"rate = "+rateText(rate)+" "+unit);
  const report=label+" = "+x+". "+detail+rateLabel+" = "+rateText(rate)+" "+unit+". "+status+".";
  return {probe,i,j,view,flow,direct,calibrate,inverse,balance,gain,loss,power,observed,k,lo,hi,step,x,y,f,rate,
    reference,yMin,yMax,title,xName,yName,label,formula,note,hint,status,caption,report};
}
function lab(model:P3RateEquationsModel,title:string,probe:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[probe,0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>rateTrial(model,v).report};
}
export const p3RateEquationsLabs:Record<P3RateEquationsModel,Activity>={
  p3FlowSigns:lab("p3FlowSigns","Read a signed gradient","Minutes","Faster inflow","Faster outflow",[
    "Read the initial level.","Increase the outflow.","Compare the two volumes one minute apart."
  ]),
  p3ProportionSlope:lab("p3ProportionSlope","Reverse a proportional rate","Tens of litres","Double factor","Loss",[
    "Choose a positive amount.","Double the amount and compare the rates.","Change from gain to loss."
  ]),
  p3CalibratePower:lab("p3CalibratePower","Calibrate from one observation","Litres","Square law","Double observation",[
    "Find the marked observation.","Compare two laws passing through it.","Which law predicts a greater rate at eight litres?"
  ]),
  p3InverseSpeed:lab("p3InverseSpeed","Distinguish inverse laws","Metres beyond 1","Inverse square","Double constant",[
    "Test the speed at two metres.","Double the distance.","Compare reciprocal and inverse-square models."
  ]),
  p3BalanceFlow:lab("p3BalanceFlow","Test either side of equilibrium","Tens of litres","More inflow","Double loss factor",[
    "Find the amount at zero net rate.","Try an amount above it.","Change the loss factor and locate the new balance."
  ])
};
export const isP3RateEquationsModel=(key:string):key is P3RateEquationsModel=>Object.hasOwn(p3RateEquationsLabs,key);
