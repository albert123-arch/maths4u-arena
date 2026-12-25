import type {Activity} from "./public-activities";

export type Gradient8Model="s8RiseRun"|"s8TwoPoints"|"s8LineFamily";
export function riseRun([m,c,x,step]:number[]){
  const a=m*x+c,b=m*(x+step)+c;
  return {a,b,step,rise:b-a};
}
export function signedRatio(a:number,b:number){
  if(!b)return "no quotient";
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const d=gcd(Math.abs(a),Math.abs(b)),n=a*Math.sign(b)/d;
  return String(n)+(Math.abs(b)===d?"":"/"+Math.abs(b)/d);
}
export function fromTwo([x,y,u,w]:number[]){
  const dx=u-x,dy=w-y;
  if(dx===0)return {kind:dy?"vertical":"same point",dx,dy} as const;
  return {kind:"line",dx,dy,m:dy/dx,c:(y*u-w*x)/dx,gradient:signedRatio(dy,dx),intercept:signedRatio(y*u-w*x,dx)} as const;
}
export function lineFamily([m,c,n,d,x]:number[]){
  const a=m*x+c,b=n*x+d;
  const kind=m===n?c===d?"same line":"parallel":c===d?"shared y-intercept":"cross once";
  return {a,b,kind};
}
const gradient=(a:string):[string,number,number,number]=>[a,-10,10,1];
const intercept=(a:string):[string,number,number,number]=>[a,-60,60,1];
const input=(a:string):[string,number,number,number]=>[a,-15,15,1];
export const gradient8Labs:Record<Gradient8Model,Activity>={
  s8RiseRun:{
    title:"A step along a line",
    fields:[gradient("Gradient m"),intercept("Starting value c"),input("Start x"),["Horizontal change",-8,8,1],["Show step triangle",0,1,1]],
    guide:["Predict the change in y when x increases by one. Reveal the triangle and compare its horizontal and vertical changes.",
      "Try a longer step. Now step to the left. Compare the two signed changes and divide the vertical change by the horizontal one.",
      "Which quantities stay fixed if the starting point moves? What happens when the step has zero width?"],
    result:v=>{const {step,rise}=riseRun(v);return "Horizontal "+step+" · vertical "+rise+" · "+(step?"gradient "+rise/step:"one point gives no ratio")}
  },
  s8TwoPoints:{
    title:"Recover a rule from two points",
    fields:[input("First x"),intercept("First y"),input("Second x"),intercept("Second y"),["Mark vertical-axis crossing",0,1,1]],
    guide:["Calculate both changes using the same order. Predict the line and its crossing of the vertical axis.",
      "Read the signed changes and use one point to test the constant term. Move the second point to reverse the direction of travel.",
      "Try two different points with equal x values. Compare this vertical line with repeating just one point."],
    result:v=>{
      const r=fromTwo(v);
      return r.kind==="line"?"Gradient "+r.gradient+" · y-intercept "+r.intercept:
        r.kind==="vertical"?"Vertical line · no finite gradient":"Same point · many possible lines";
    }
  },
  s8LineFamily:{
    title:"What changes when one number moves?",
    fields:[gradient("A gradient"),intercept("A y-intercept"),gradient("B gradient"),intercept("B y-intercept"),input("Centre x")],
    guide:["Use the buttons to match one coefficient. Look at the aligned table and predict whether the lines meet.",
      "Compare the outputs for successive inputs and the gap between the two outputs. Match both coefficients and inspect the two traces.",
      "Explain how the same gradient can describe two distinct lines. What can you conclude when only the intercepts agree?"],
    result:v=>{const {a,b,kind}=lineFamily(v);return "A "+a+" · B "+b+" · "+kind}
  }
};
export const isGradient8Model=(m:string):m is Gradient8Model=>Object.hasOwn(gradient8Labs,m);
