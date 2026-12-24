import type {Activity} from "./public-activities";

export type Plotting8Model="s8PlotTable"|"s8TestPair"|"s8PlotPair";
export const lineValue=(m:number,c:number,x:number)=>m*x+c;
export const plotTable=([m,c,x]:number[])=>Array.from({length:5},(_,i)=>{
  const input=x+i-2;
  return [input,lineValue(m,c,input)];
});
export const onGrid=(x:number,y:number,sx:number,sy:number)=>Math.abs(x)<=10*sx&&Math.abs(y)<=10*sy;
export function visibleLine(m:number,c:number,sx:number,sy:number){
  const x=10*sx,y=10*sy;
  if(!m)return Math.abs(c)>y?null:[-x,c,x,c];
  const a=(-y-c)/m,b=(y-c)/m,l=Math.max(-x,Math.min(a,b)),r=Math.min(x,Math.max(a,b));
  return l>r?null:[l,m*l+c,r,m*r+c];
}
export function testPair([m,c,x,y,sx,sy]:number[]){
  const expected=lineValue(m,c,x);
  return {expected,error:y-expected,visible:onGrid(x,y,sx,sy)};
}
export function comparePlots([m,c,n,d,x]:number[]){
  const first=lineValue(m,c,x),second=lineValue(n,d,x);
  return {first,second,gap:Math.abs(first-second)};
}
const rate=(name:string):[string,number,number,number]=>[name,-10,10,.5];
const start=(name:string):[string,number,number,number]=>[name,-90,90,1];
const xField=():[string,number,number,number]=>["Input x",-60,60,.5];
const scale=(axis:string):[string,number,number,number]=>[axis+" units per square",1,10,1];
export const plotting8Labs:Record<Plotting8Model,Activity>={
  s8PlotTable:{
    title:"From a table to a straight line",
    fields:[rate("Multiplier m"),start("Constant c"),["Input x",-60,60,.25],scale("Horizontal"),scale("Vertical"),["0 table, 1 plot, 2 line",0,2,1]],
    guide:["Choose a centre input and predict the five outputs using y = mx + c. Draw axes and label each scale before you plot.",
      "Plot the pairs, then draw the line. Change just one scale. If a point falls outside the window, find a scale that includes it.",
      "Describe the effect on the picture and on the coordinates. How could a third point check your first two?"],
    result:v=>{
      const [m,c,x,sx,sy]=v;
      return "Point ("+x+", "+lineValue(m,c,x)+") · "+plotTable(v).filter(([u,w])=>onGrid(u,w,sx,sy)).length+" of 5 in view";
    }
  },
  s8TestPair:{
    title:"Test a point, even off the grid",
    fields:[rate("Multiplier m"),start("Constant c"),xField(),["Proposed y",-180,180,.5],scale("Horizontal"),scale("Vertical")],
    guide:["Use the proposed x in the equation and predict y. Check the square marker against the correct point on the line.",
      "Move the proposed y until the two markers coincide. Try a point outside the grid. Change scale without changing the coordinates.",
      "Why does an equation test work even when no suitable scale fits both markers?"],
    result:v=>{
      const {expected,error,visible}=testPair(v);
      return "Expected "+expected+" · "+(error?"proposed minus expected "+error:"on the line")+" · candidate "+(visible?"in view":"off grid");
    }
  },
  s8PlotPair:{
    title:"Two lines on the same axes",
    fields:[rate("A multiplier"),start("A constant"),rate("B multiplier"),start("B constant"),xField(),scale("Horizontal"),scale("Vertical")],
    guide:["Predict the height of each line when the input is zero. Then compare both outputs for one other input.",
      "Move the input to search for equal outputs. Change one constant and try again.",
      "Explain what the vertical separation represents. Can two lines agree at more than one input without agreeing at every input?"],
    result:v=>{const {first,second,gap}=comparePlots(v);return "A "+first+" · B "+second+" · vertical gap "+gap}
  }
};
export const isPlotting8Model=(m:string):m is Plotting8Model=>Object.hasOwn(plotting8Labs,m);
