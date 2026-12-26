import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmExponentialModel="amBaseCurves"|"amSecant"|"amExpShift";
export const bases=[2,Math.E,3,0.5];
export const names=["2","e","3","½"];
export const steps=[0.5,0.25,0.1,0.05,0.01];
const base:Limit=["Base choice",0,bases.length-1,1];
const show=(value:number,places=4)=>String(Number(value.toFixed(places))).replace("-","−");
const factor=(value:number)=>value===1?"":value===-1?"-":String(value);

export function baseData([index,x,compare]:number[]){
  const b=bases[index],readings=bases.map(a=>a**x);
  const formula="y="+(index===3?"\\left(\\frac12\\right)":names[index])+"^{x}";
  const report="Base "+names[index]+". At x = "+show(x)+", y ≈ "+show(readings[index],5)+". "+
    (b>1?"Increasing":"Decreasing")+" with horizontal asymptote y = 0.";
  return {b,x,compare,readings,formula,report};
}

export function slopeData([index,zoom]:number[]){
  const b=bases[index],h=steps[zoom],left=b**(-h),right=b**h;
  const gradient=(right-left)/(2*h);
  const report="Base "+names[index]+". With h = "+h+", chord gradient ≈ "+show(gradient,6)+
    ". Tangent gradient at (0, 1) "+(index===1?"= 1.":b<Math.E?"< 1.":"> 1.");
  return {b,h,left,right,gradient,report};
}

export function shiftData([size,flip,rate,reverse,a,c]:number[]){
  const k=flip?-size:size,n=reverse?-rate:rate,y0=k+a;
  const f=(x:number)=>k*Math.exp(n*x)+a;
  const formula="y="+factor(k)+"e^{"+factor(n)+"x}"+(a>0?"+":"")+(a||"");
  const ratio=(c-a)/k;
  const x=ratio>0?Math.log(ratio)/n:null;
  const increasing=k*n>0;
  const report="Asymptote y = "+show(a)+". Intercept (0, "+show(y0)+"). "+
    (increasing?"Increasing":"Decreasing")+" with y "+(k>0?">":"<")+" "+show(a)+
    ". At height "+show(c)+(x===null?" there is no crossing.":" there is one crossing at x ≈ "+show(x)+".");
  return {k,n,a,c,y0,f,x,increasing,formula,report};
}

export const amExponentialLabs:Record<AmExponentialModel,Activity>={
  amBaseCurves:{
    title:"Change the base",
    fields:[base,["Probe x",-2,2,0.5],["Compare curves",0,1,1]],
    guide:["Rank the four outputs at a positive input. Predict the order at a negative input.",
      "Move the probe across zero. Pick a base to highlight its graph and compare the table values.",
      "Which point belongs to every curve? Why does the order reverse across the vertical axis?"],
    result:values=>baseData(values).report
  },
  amSecant:{
    title:"Zoom towards the tangent",
    fields:[base,["Magnification",0,steps.length-1,1]],
    guide:["Which base gives a tangent of gradient 1 at the common point (0, 1)?",
      "Choose a base. Bring the two points closer by reducing h. The axes zoom together. Compare the chord with the dashed line of gradient 1.",
      "What happens to the chord gradient as h shrinks? Why is a chord only an estimate of the tangent?"],
    result:values=>slopeData(values).report
  },
  amExpShift:{
    title:"Move the curve and test a height",
    fields:[["Size of k",1,4,1],["Negate k",0,1,1],["Size of n",1,3,1],["Negate n",0,1,1],
      ["Vertical shift a",-6,6,1],["Test height c",-6,6,1]],
    guide:["Predict the intercept and which side of the horizontal asymptote the curve occupies.",
      "Change one setting at a time. Reverse n, then reverse k. Move the test line to the asymptote or to the horizontal axis.",
      "Which change reverses the direction without changing the range? Can the curve reach its asymptote?"],
    result:values=>shiftData(values).report
  }
};
export const isAmExponentialModel=(key:string):key is AmExponentialModel=>Object.hasOwn(amExponentialLabs,key);
