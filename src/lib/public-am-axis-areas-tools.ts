import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";
import {piMultiple} from "./public-am-radians-tools";

export type AmAxisAreasModel="amAxisRoots"|"amAxisOneSide"|"amAxisCrossing"|"amAxisTotals"|"amAxisWave";
type PolynomialModel=Exclude<AmAxisAreasModel,"amAxisWave">;
export type Cubic=[constant:number,linear:number,quadratic?:number,cubic?:number];
type Curve=[label:string,coefficients:Cubic,a:number,b:number,crossings:number[],touches?:number[]];
const curves:Record<PolynomialModel,Curve[]>={
  amAxisRoots:[
    ["(x-1)(x-3)",[3,-4,1],0,4,[1,3]],
    ["(x+1)^2",[1,2,1],-3,1,[],[-1]],
    ["x(x-2)^2",[0,4,-4,1],-1,3,[0],[2]],
    ["x^3-4x",[0,-4,0,1],-2,2,[-2,0,2]],
    ["(2x-1)(x-2)",[2,-5,2],0,2,[.5,2]],
    ["(x+2)^2(x-1)",[-4,0,3,1],-2.5,1.5,[1],[-2]]
  ],
  amAxisOneSide:[
    ["x^2+2",[2,0,1],0,3,[]],
    ["x^2-4",[-4,0,1],-2,2,[-2,2]],
    ["-(x-1)^2",[-1,2,-1],-1,3,[],[1]],
    ["x(4-x)",[0,4,-1],0,4,[0,4]],
    ["2x-8",[-8,2],1,3,[]]
  ],
  amAxisCrossing:[
    ["2x-2",[-2,2],0,3,[1]],
    ["3-x",[3,-1],1,6,[3]],
    ["x^2-1",[-1,0,1],0,2,[1]],
    ["x^2-2x",[0,-2,1],0,3,[0,2]],
    ["(x-1)^3",[-1,3,-3,1],0,3,[1]],
    ["4-x^2",[4,0,-1],0,3,[2]]
  ],
  amAxisTotals:[
    ["x^3-x",[0,-1,0,1],-1,1,[-1,0,1]],
    ["x^2-4",[-4,0,1],-3,3,[-2,2]],
    ["x^2-4x+3",[3,-4,1],0,4,[1,3]],
    ["x^3-3x^2",[0,0,-3,1],-1,4,[3],[0]],
    ["2x",[0,2],-3,2,[0]],
    ["x-2",[-2,1],0,6,[2]],
    ["x^2-1",[-1,0,1],-2,3,[-1,1]]
  ]
};
// Wave endpoints and zeros are in units of pi/4.
type Wave=[label:string,sine:boolean,scale:number,rate:number,a:number,b:number,zeros:number[]];
const waves:Wave[]=[
  ["\\sin x",true,1,1,0,8,[0,4,8]],
  ["2\\cos x",false,2,1,0,4,[2]],
  ["\\sin(2x)",true,1,2,0,4,[0,2,4]],
  ["-3\\sin x",true,-3,1,0,2,[0]],
  ["\\cos x",false,1,1,-2,6,[-2,2,6]],
  ["4\\cos(2x)",false,4,2,0,3,[1,3]]
];

export const areaRead=(n:number)=>decimal(Number(n.toFixed(5)));
export function cubicRule([r,q,p=0,h=0]:Cubic){
  const f=(x:number)=>((h*x+p)*x+q)*x+r;
  const primitive=(x:number)=>x*(r+x*(q/2+x*(p/3+x*h/4)));
  return {f,primitive};
}

export function areaPieces(primitive:(x:number)=>number,a:number,b:number,zeros:number[]){
  const cuts=[a,...zeros.filter(x=>x>a&&x<b),b];
  const pieces=cuts.slice(1).map((right,i)=>{
    const left=cuts[i],change=primitive(right)-primitive(left);
    return {left,right,change};
  });
  const above=pieces.reduce((sum,d)=>sum+Math.max(0,d.change),0);
  const below=pieces.reduce((sum,d)=>sum+Math.max(0,-d.change),0);
  return {pieces,above,below,net:above-below,area:above+below};
}

export function polynomialAreaText(v:number){
  // For integer coefficients and inputs in eighths, 12 * 8^4 clears all denominators.
  const scale=12*8**4;
  return value(Math.round(v*scale),scale).replace("-","−");
}
const angle=(x:number)=>{
  const tick=Math.round(x*32/Math.PI);
  return (tick<0?"−":"")+piMultiple(Math.abs(tick),32).label;
};

function axisFunction(model:AmAxisAreasModel,i:number){
  if(model!=="amAxisWave"){
    const list=curves[model],[label,coefficients,a,b,zeros,touches=[]]=list[i-1];
    return {label,...cubicRule(coefficients),a,b,zeros,touches,count:list.length,axis:areaRead,format:polynomialAreaText};
  }
  const [label,sine,m,n,start,end,roots]=waves[i-1];
  const point=(j:number)=>j*Math.PI/4;
  const f=(x:number)=>m*(sine?Math.sin(n*x):Math.cos(n*x));
  const primitive=(x:number)=>m/n*(sine?-Math.cos(n*x):Math.sin(n*x));
  return {label,f,primitive,a:point(start),b:point(end),zeros:roots.map(point),touches:[] as number[],count:waves.length,axis:angle,format:areaRead};
}

export function axisAreaTrial(model:AmAxisAreasModel,[k,i,fold,view]:number[]){
  const d=axisFunction(model,i),roots=model==="amAxisRoots",running=model==="amAxisTotals",wave=model==="amAxisWave";
  const point=(j:number)=>d.a+(d.b-d.a)*j/8,x=point(k);
  const measure=(end:number)=>areaPieces(d.primitive,d.a,end,d.zeros);
  const current=measure(roots?d.b:x),full=measure(d.b);
  const contacts=[...d.zeros,...d.touches].sort((a,b)=>a-b);
  const atRoot=contacts.some(t=>Math.abs(t-x)<1e-9);
  const side=atRoot?d.touches.includes(x)?"touch":x===d.a||x===d.b?"endpoint zero":"crossing":d.f(x)>0?"above":"below";
  const peak=Math.max(...Array.from({length:161},(_,t)=>Math.abs(d.f(point(t/20)))));
  const report=roots?"x = "+d.axis(x)+" · "+side+" · internal sign changes "+(current.pieces.length-1):
    "Above "+d.format(current.above)+" · below "+d.format(current.below)+" · signed "+d.format(current.net)+" · area "+d.format(current.area);
  return {...d,...current,k,i,fold,view,roots,running,wave,measure,full,x,contacts,side,peak,report};
}

const view:Limit=["View",0,2,1];
const setup=(id:AmAxisAreasModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[[id==="amAxisRoots"?"Probe":"Right boundary",0,8,1],["Curve",1,id==="amAxisWave"?waves.length:curves[id].length,1],
    ["Reflect below",0,1,1],view],result:v=>axisAreaTrial(id,v).report
});
export const amAxisAreasLabs:Record<AmAxisAreasModel,Activity>={
  amAxisRoots:setup("amAxisRoots","Cross or touch the axis",[
    "Move the probe to a zero.","Compare the sign on its two sides.","Identify just the interior zeros where the sign changes."
  ]),
  amAxisOneSide:setup("amAxisOneSide","Measure a region on one side",[
    "Drag the right boundary.","Compare the integral with the geometric area.","Reflect the parts below the axis and check their size."
  ]),
  amAxisCrossing:setup("amAxisCrossing","Split the region at a crossing",[
    "Slide the boundary across a zero.","Check the contribution on each side.","Reflect the lower region to see why the two magnitudes add."
  ]),
  amAxisTotals:setup("amAxisTotals","Track the two running totals",[
    "Move the boundary through each shaded region.","Watch the lower graph of the two totals.","Explain when the signed total falls but the area rises."
  ]),
  amAxisWave:setup("amAxisWave","Compare areas in radians",[
    "Identify the zeros of the wave.","Move the boundary through a full lobe.","Reflect the negative part and compare the two totals."
  ])
};
export const isAmAxisAreasModel=(key:string):key is AmAxisAreasModel=>Object.hasOwn(amAxisAreasLabs,key);
