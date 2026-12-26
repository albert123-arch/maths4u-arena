import {piMultiple} from "./public-am-radians-tools";
import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {waveAngle,waveName,waveNumber,waveRates,waveValue} from "./public-am-amplitude-period-tools";

export type AmScaledWavesModel="amWaveSketch"|"amWaveShift"|"amFractionWave"|"amWaveWindow"|"amWaveFit";
type Wave=[fn:number,a:number,b:number,c:number];
export const sketchCards:Wave[]=[
  [0,2,1,1],[1,3,1,-2],[0,3,2,-1],[1,4,3,2],
  [0,2,.5,-3],[1,2,2,1],[0,4,1.5,-2],[1,5,.5,1]
];
export const fractionCards:Wave[]=[
  [0,2,1/2,1],[1,3,1/3,-1],[0,4,1/4,-2],[1,2,1/6,2],[0,3,1/8,0],
  [1,2,3/2,1],[0,3,2/3,1],[1,2,3/4,-1],[0,4,5/6,2],[1,3,3/8,-2]
];
const field=(name:string,lo:number,hi:number):Limit=>[name,lo,hi,1];
const view=field("View",0,2),rad=field("Radian display",0,1),step=field("Quarter step",0,4);
const card=field("Curve card",1,sketchCards.length),height=field("Vertical factor",1,5);
const tidy=(x:number)=>Math.round(x*1e10)/1e10;
const display=(x:number)=>(Number.isInteger(x)?"":"≈ ")+waveNumber(x);
export const snapSketchY=(y:number)=>Math.max(-9,Math.min(9,Math.round((180-y)/12)));
export const snapQuarter=(x:number)=>Math.max(0,Math.min(4,Math.round((x-46)/90)));
export const snapBoundary=(x:number)=>Math.max(-6,Math.min(6,Math.round((x-226)/30)));

export function windowValues([fn,a,b,c]:Wave,lo:number,hi:number){
  const quarter=90/b;
  const points=[lo,hi];
  for(let n=Math.ceil(lo/quarter);n<=Math.floor(hi/quarter);n++){
    const x=tidy(n*quarter);
    if(x>lo&&x<hi)points.push(x);
  }
  const samples=points.sort((x,y)=>x-y).map(x=>({x,y:tidy(waveValue(fn,a,b,c,x)!)}));
  const ys=samples.map(p=>p.y);
  return {samples,min:Math.min(...ys),max:Math.max(...ys)};
}

export function sketchTrial(model:AmScaledWavesModel,v:number[]){
  const sketch=model==="amWaveSketch",move=model==="amWaveShift",frac=model==="amFractionWave";
  const crop=model==="amWaveWindow",fit=model==="amWaveFit";
  const [i,j,k]=v,mode=v.at(-1)!,rad=v.at(-2)===1;
  const wave:Wave=move?[i,j,1,k]:(frac?fractionCards:sketchCards)[i-1];
  const [fn,a,b,c]=wave,t=360/b,quarter=t/4;
  const lo=crop?j*t/8:0,hi=crop?k*t/8:t;
  const left=crop?-6*t/8:0,right=crop?6*t/8:t;
  const {min,max,samples}=windowValues(wave,lo,hi);
  const angle=(x:number)=>waveAngle(x,rad);
  const index=frac||sketch?j:0;
  const x=index*quarter,y=tidy(waveValue(fn,a,b,c,x)!);
  const trial:Wave=fit?[fn,j,waveRates[k-1],v[3]]:move?[fn,a,b,0]:[fn,a,1,c];
  const hit=fit?wave.every((n,m)=>trial[m]===n):sketch&&k===y;
  const target=waveName(...wave),other=waveName(...trial);
  const header=fit?"Try y = "+other:"y = "+target;
  const note=sketch?"x = "+angle(x)+" · trial y = "+waveNumber(k):
    move?"Dashed curve · "+other:frac?"Input "+angle(90*j)+" at x = "+angle(x):
    crop?"From "+angle(lo)+" to "+angle(hi):"Match the dashed target";
  const prompt=sketch?"Drag to place the next point":move?"Which points move together?":frac?"Follow a quarter turn":
    crop?"Drag either end of the domain":"Compare height, gap and centre";
  const summary=sketch?(hit?"Point fits":"Try y = "+waveNumber(y)):
    move?"Midline "+waveNumber(c)+" · range "+min+" to "+max:
    frac?"Quarter step "+angle(quarter)+" · y = "+waveNumber(y):
    crop?"Min "+display(min)+" · max "+display(max):
    hit?"All three settings match":a!==j?"Check the vertical span":c!==v[3]?"Check the midline":"Check the horizontal scale";
  const report=header+". "+note+". "+summary+"."+(fit?" Target y = "+target+".":sketch||frac?" Point ("+angle(x)+", "+waveNumber(y)+").":"");
  const reason:string[]=[];
  if(crop){
    reason.push(angleTex(lo,rad)+"\\le x\\le "+angleTex(hi,rad));
    reason.push("\\text{Check ends and turning points}");
  }else if(fit){
    reason.push("a=\\frac{"+max+"-("+min+")}{2}", "c=\\frac{"+max+"+("+min+")}{2}");
    reason.push("b=\\frac{360^\\circ}{"+t+"^\\circ}");
  }else if(move){
    reason.push("y_{\\rm new}=y_{\\rm old}"+(c<0?"-":"+")+Math.abs(c));
    reason.push((c-a)+"\\le y\\le "+(c+a));
  }else{
    reason.push("\\text{Quarter step}="+angleTex(quarter,rad));
    reason.push("bx="+angleTex(90*index,rad));
  }
  return {sketch,move,frac,crop,fit,mode,rad,wave,fn,a,b,c,t,quarter,lo,hi,left,right,samples,min,max,angle,index,x,y,trial,hit,
    target,other,header,note,prompt,summary,report,reason};
}
function angleTex(x:number,rad:boolean){
  if(!rad)return x+"^\\circ";
  return (x<0?"-":"")+piMultiple(Math.round(Math.abs(x)*24),4320).tex;
}

export const amScaledWavesLabs:Record<AmScaledWavesModel,Activity>={
  amWaveSketch:{
    title:"Place the five points",fields:[card,step,field("Trial height",-9,9),rad,view],
    guide:["Start at the left end. Use the quarter step to choose a point. Drag vertically to predict its height.",
      "Check your point, go to the next one and compare sine with cosine. Earlier points show the part already sketched.",
      "Can the last point have the same height as the first but be at the opposite stage of the cycle?"],
    result:v=>sketchTrial("amWaveSketch",v).report
  },
  amWaveShift:{
    title:"Slide the midline",fields:[field("Sine or cosine",0,1),height,field("Vertical shift",-4,4),rad,view],
    guide:["The dashed curve shows the wave before translation. Move the solid curve up and down.",
      "Compare the five pairs of points at the same inputs. Read the new bounds.",
      "Can the whole wave lie above the axis? Test what happens when the shift equals the amplitude."],
    result:v=>sketchTrial("amWaveShift",v).report
  },
  amFractionWave:{
    title:"Move the landmarks",fields:[field("Fraction card",1,fractionCards.length),step,rad,view],
    guide:["Drag along the graph to select a quarter step. Read x and the input bx separately.",
      "Each window spans one full cycle. Watch the axis labels when the fraction changes.",
      "Switch to radians. Which fractions give a wider curve than the one with input x?"],
    result:v=>sketchTrial("amFractionWave",v).report
  },
  amWaveWindow:{
    title:"Restrict the domain",fields:[card,field("Left eighth",-6,0),field("Right eighth",1,6),rad,view],
    guide:["Drag the left or right boundary in steps of an eighth of a period. Both ends are included.",
      "Only the solid section counts. Compare the endpoints with the turning points that remain inside.",
      "When does narrowing the interval change the maximum? Approximate readings use three decimal places."],
    result:v=>sketchTrial("amWaveWindow",v).report
  },
  amWaveFit:{
    title:"Fit the dashed curve",fields:[card,height,field("Multiplier card",1,waveRates.length),field("Midline",-3,3),rad,view],
    guide:["Rebuild a dashed target from its maximum, minimum and period. Its starting point tells you whether it is a sine or cosine wave.",
      "Adjust the vertical factor, midline and input multiplier until the curves agree everywhere.",
      "Why can two different curves agree at both ends of the window?"],
    result:v=>sketchTrial("amWaveFit",v).report
  }
};
export const isAmScaledWavesModel=(key:string):key is AmScaledWavesModel=>Object.hasOwn(amScaledWavesLabs,key);
