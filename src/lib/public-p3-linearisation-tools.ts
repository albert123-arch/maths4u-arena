import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3LinearisationModel="p3ChooseAxes"|"p3PowerPlot"|"p3ExpPlot"|"p3NaturalPlot"|"p3FitPlot";
const read=(x:number)=>String(Number(x.toFixed(5)));
const exponents=[-2,-1,-0.5,0.5,1.5,2];
const observations=[[-1,-1,1,3],[-2,3,2,1],[-1,2,2,-1],[1,1,2,3],[-2,-2,2,0]];
const labels=["log x","x","t"];

export function linearisationTrial(model:P3LinearisationModel,values:number[]){
  const axes=model==="p3ChooseAxes",power=model==="p3PowerPlot",growth=model==="p3ExpPlot",
    continuous=model==="p3NaturalPlot",fit=model==="p3FitPlot";
  const [probe,i,j,view]=values,kind=fit?j:continuous?2:growth?1:0;
  const ln=kind===2,law=kind===0,base=ln?Math.E:10;
  const [u,p,v,q]=observations[fit?i:0];
  const m=fit?(q-p)/(v-u):axes?exponents[i]:power?i/2:i/4;
  const c=fit?p-u*m:axes?1:j,raw=axes&&j===0;
  const z=axes?probe/10:power?probe/4:probe/2;
  const line=(r:number)=>c+m*r;
  const input=(r:number)=>law?10**r:r;
  const output=(r:number)=>base**line(r);
  const x=input(z),y=output(z),A=base**c,b=base**m;
  const horizontal=raw?"x":labels[kind],vertical=ln?"ln Q":"log y";
  const axis=(r:number)=>raw?input(r):r;
  const equation=polyTerms([m,c]).replace("x",law?"\\log x":ln?"t":"x");
  const formula=(ln?"\\ln Q=":"\\log y=")+equation;
  const expression=fit?"("+u+","+p+"),\\quad("+v+","+q+")":
    law?"y="+A+"x^{"+m+"}":ln?"Q=e^{"+c+"}e^{"+m+"t}":"y="+A+"(10^{"+m+"})^x";
  const title=axes?"Test a horizontal scale":power?"Read the slope and intercept":
    growth?"Follow a one-unit step":continuous?"Compare equal time intervals":"Recover a law from two points";
  const caption=horizontal+" = "+read(axis(z))+" · "+vertical+" = "+read(line(z));
  const factor=law?"n = "+m:ln?"k = "+m:"b ≈ "+read(b);
  const report=(axes?(raw?"Curved. ":"Straight. "):"")+"Straight-line gradient = "+m+". Intercept = "+c+
    ". A ≈ "+read(A)+". "+factor+". "+(ln?"Q":"y")+" ≈ "+read(y)+".";
  const hint=axes?"Change only the horizontal scale. A constant rise for equal changes in log x signals a power law.":
    power?"At log x = 0 the input is one. Undo the vertical logarithm to read A. Use the slope itself for the power.":
    growth?"A step of one in x adds the slope to log y. This multiplies y by ten raised to the slope.":
    continuous?"A unit of time changes ln Q by k. Exponentiate the intercept to recover the amount at zero.":
    "Divide the vertical change by the horizontal change. The same two coordinates describe different laws when you change the axis labels.";
  return {axes,power,growth,continuous,fit,probe,i,j,view,kind,ln,law,raw,u,p,v,q,m,c,z,line,input,output,x,y,A,b,
    horizontal,vertical,axis,formula,expression,title,caption,report,hint,read};
}
function lab(model:P3LinearisationModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>linearisationTrial(model,v).report};
}
export const p3LinearisationLabs:Record<P3LinearisationModel,Activity>={
  p3ChooseAxes:lab("p3ChooseAxes","Choose the horizontal variable",[["Sample",0,10,1],["Power index",0,5,1],["Log input",0,1,1]],[
    "Look at the gaps between points.","Switch between x and log x.","Compare the curve with the chord for several powers."
  ]),
  p3PowerPlot:lab("p3PowerPlot","Identify a power and a coefficient",[["Quarter steps",-4,4,1],["Twice n",-4,4,1],["Intercept",-1,1,1]],[
    "Locate log x = 0.","Change the power and watch the gradient triangle.","Shift the line and read the value of y at x = 1."
  ]),
  p3ExpPlot:lab("p3ExpPlot","Recover a multiplier",[["Half steps",-4,4,1],["Four times slope",-4,4,1],["Intercept",-1,1,1]],[
    "Read two heights one unit apart.","Compare the difference with the gradient.","Change the sign and compare the multiplier with one."
  ]),
  p3NaturalPlot:lab("p3NaturalPlot","Estimate a continuous rate",[["Half steps",0,8,1],["Four times k",-4,4,1],["Intercept",-1,1,1]],[
    "Read the height at t = 0.","Compare the initial amount and current amount.","Change the slope to model growth or decay."
  ]),
  p3FitPlot:lab("p3FitPlot","Read a transformed data pair",[["Half steps",-4,4,1],["Data pair",0,4,1],["Axis pair",0,2,1]],[
    "Measure the rise and run between the marked points.","Estimate the vertical intercept.","Change the axes and recover the appropriate constants."
  ])
};
export const isP3LinearisationModel=(key:string):key is P3LinearisationModel=>Object.hasOwn(p3LinearisationLabs,key);
