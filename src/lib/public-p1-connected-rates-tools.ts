import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1TimeRatesModel="p1NetFeed"|"p1ExpandingOutline"|"p1RecoverInput"|"p1RigidArm"|"p1ShortIncrement";
const widths=[3,4,6,8];
const planes=["Disc · radius","Disc · diameter","Square · side","Rectangle · sides x and 3x","Circle · diameter"];
const laws=[
  {label:"x²−4x+8",tex:"x^2-4x+8",derivative:"2x-4",value:(x:number)=>x*x-4*x+8,rate:(x:number)=>2*x-4},
  {label:"9/x",tex:"9/x",derivative:"-9/x^2",value:(x:number)=>9/x,rate:(x:number)=>-9/x**2},
  {label:"x³−3x",tex:"x^3-3x",derivative:"3x^2-3",value:(x:number)=>x**3-3*x,rate:(x:number)=>3*x*x-3},
  {label:"(2x+1)²",tex:"(2x+1)^2",derivative:"4(2x+1)",value:(x:number)=>(2*x+1)**2,rate:(x:number)=>4*(2*x+1)},
  {label:"√x",tex:"\\sqrt x",derivative:"1/(2\\sqrt x)",value:Math.sqrt,rate:(x:number)=>.5/Math.sqrt(x)},
  {label:"x²",tex:"x^2",derivative:"2x",value:(x:number)=>x*x,rate:(x:number)=>2*x}
];
const gaps=[-.2,-.1,-.06,-.05,-.02,-.01,0,.01,.02,.05,.06,.1,.2];
const lengths=[5,10,15];
export const shortRate=(n:number)=>decimal(+n.toFixed(5));
export function timeTrial(model:P1TimeRatesModel,v:number[]){
  const [step,k,control,view]=v,i=k-1;
  const feed=model==="p1NetFeed",plane=model==="p1ExpandingOutline",inverse=model==="p1RecoverInput",
    arm=model==="p1RigidArm",small=model==="p1ShortIncrement";
  const width=feed?widths[i]:1,gain=step/2,net=gain-control;
  const length=arm?lengths[i]:1,x=arm?step*length/10:step;
  const law=laws[i],pi=plane&&(k<=2||k===5),radial=plane&&k===1,perimeter=plane&&k===5;
  const gap=small?gaps[control]:0;
  const value=feed?(z:number)=>z/width:plane?(z:number)=>[z*z,z*z/4,z*z,3*z*z,z][i]:
    arm?(z:number)=>Math.sqrt(length*length-z*z):law.value;
  const y=value(x);
  const factor=feed?1/width:plane?[2*x,x/2,2*x,6*x,1][i]:arm?-x/y:law.rate(x);
  const input=feed?net:plane||arm?control/2:inverse?factor===0?null:control/factor:gap;
  const output=inverse?control:factor*input!;
  const actual=value(x+gap)-y,residual=actual-output;
  const label=(n:number)=>shortRate(n)+(pi&&n!==0?"π":"");
  const unit=perimeter?" cm/s":" cm²/s";
  const title=feed?"Strip width "+width+" cm":plane?planes[i]:arm?"Rigid arm · length "+length+" m":"y = "+law.label;
  const caption=feed?"Feed "+step*30+" cm²/min":plane?(radial?"Radius":pi?"Diameter":"Side")+" = "+x+" cm":
    arm?"x = "+x+" m · y ≈ "+shortRate(y)+" m":"Input x = "+x;
  const area=["A=\\pi x^2","A=\\pi x^2/4","A=x^2","A=3x^2","C=\\pi x"];
  const der=["2\\pi x","\\pi x/2","2x","6x","\\pi"];
  const formula=feed?"A="+width+"l,\\quad\\frac{dl}{dt}=\\frac{1}{"+width+"}\\frac{dA}{dt}":
    plane?area[i]+",\\quad\\frac{d"+(perimeter?"C":"A")+"}{dt}="+der[i]+"\\frac{dx}{dt}":
    arm?"y=\\sqrt{"+length**2+"-x^2},\\quad\\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}":
    "y="+law.tex+",\\quad "+(small?"\\Delta y\\approx ("+law.derivative+")\\Delta x":"\\frac{dy}{dt}=("+law.derivative+")\\frac{dx}{dt}");
  const hint=feed?"Convert the incoming area to square centimetres per second. Subtract the loss, then divide by the fixed width.":
    plane?"The dashed outline predicts the size a quarter second later at a steady input rate. Compare the factors for the same disc described by radius and by diameter.":
    arm?"The pivot is fixed. The end moves along a quarter circle. Right and up are positive. Follow the two components of the tangent velocity.":
    inverse?"Work back from the output. Test a flat tangent with zero and with nonzero output rate. The multiplier must be nonzero before you divide.":
    "The tangent predicts a change. Compare it with the true change on the curve, then move the step towards zero. The vertical scale adjusts to the two changes.";
  const report=feed?"Net area rate "+shortRate(net)+" cm²/s. Length rate "+shortRate(output)+" cm/s.":
    plane?"Input rate "+shortRate(input!)+" cm/s. "+(perimeter?"Circumference":"Area")+" rate "+label(output)+unit+".":
    arm?"Horizontal "+shortRate(input!)+" m/s. Vertical "+shortRate(output)+" m/s. Speed "+shortRate(Math.hypot(input!,output))+" m/s.":
    inverse?"Slope "+shortRate(factor)+". Output rate "+control+". "+(input===null?control===0?"Input rate is not determined.":"No finite input rate works.":"Input rate "+shortRate(input)+"."):
    "Step "+shortRate(gap)+". Estimate "+shortRate(output)+". True change "+shortRate(actual)+". True minus estimate "+shortRate(residual)+".";
  return {step,k,control,view,feed,plane,inverse,arm,small,width,gain,net,length,x,y,pi,radial,perimeter,gap,
    value,factor,input,output,actual,residual,label,unit,title,caption,formula,hint,report};
}

function lab(title:string,model:P1TimeRatesModel,first:Activity["fields"][number],cases:number,
  third:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[first,["Case",1,cases,1],third,["View",0,2,1]],guide,result:v=>timeTrial(model,v).report};
}
export const p1TimeRatesLabs:Record<P1TimeRatesModel,Activity>={
  p1NetFeed:lab("Balance a strip of material","p1NetFeed",["Feed in 30 cm²/min steps",0,12,1],widths.length,["Loss in cm²/s",0,5,1],[
    "Find a feed that balances the loss.","Predict the direction of the free end for a larger loss.","Double the width and compare the length rates."
  ]),
  p1ExpandingOutline:lab("Change a moving boundary","p1ExpandingOutline",["Length in cm",1,8,1],planes.length,["Twice length rate",-4,4,1],[
    "Vary the input size at a fixed rate.","Change between radius and diameter and match the same physical disc.","Compare the area and circumference rates."
  ]),
  p1RecoverInput:lab("Recover a missing rate","p1RecoverInput",["Input x",1,7,1],laws.length,["Output rate",-6,6,1],[
    "Pick an output rate and track the local slope.","Read the required input rate.","Test both possible outcomes at slope zero."
  ]),
  p1RigidArm:lab("Follow a rotating arm","p1RigidArm",["Tenths of the length",0,9,1],lengths.length,["Twice horizontal rate",-4,4,1],[
    "Move the tip along its circular path.","Read the horizontal and vertical velocity components.","Reverse the motion and compare the speeds."
  ]),
  p1ShortIncrement:lab("Test a tangent estimate","p1ShortIncrement",["Input x",1,9,1],laws.length,["Step choice",0,12,1],[
    "Choose a positive or negative step.","Compare the tangent change with the curve change.","Shrink the step and compare the signed error."
  ])
};
export const isP1TimeRatesModel=(key:string):key is P1TimeRatesModel=>Object.hasOwn(p1TimeRatesLabs,key);
