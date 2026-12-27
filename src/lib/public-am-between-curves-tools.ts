import type {Activity} from "./public-activities";
import {areaPieces,cubicRule,type Cubic} from "./public-am-axis-areas-tools";
import {value} from "./public-fractions-tools";

export type AmBetweenCurvesModel="amCurveContact"|"amLineRegion"|"amDoubleCurve"|"amSwitchOrder"|"amJoinedRegions";
type Pair=[f:string,g:string,first:Cubic,second:Cubic,a:number,b:number,crossings:number[],touches?:number[]];
const pairs:Record<AmBetweenCurvesModel,Pair[]>={
  amCurveContact:[
    ["x^2+1","2x+4",[1,0,1],[4,2],-3,5,[-1,3]],
    ["5-x^2","x+3",[5,0,-1],[3,1],-2,2,[-2,1]],
    ["x-6","x^2-7",[-6,1],[-7,0,1],0,1,[]],
    ["x^2-4x+7","3",[7,-4,1],[3,0],0,4,[],[2]],
    ["2x^2","3x-1",[0,0,2],[-1,3],0,2,[0.5,1]]
  ],
  amLineRegion:[
    ["3x+2","x^2+2",[2,3],[2,0,1],0,3,[0,3]],
    ["7-x^2","3",[7,0,-1],[3,0],-2,2,[-2,2]],
    ["x^2-x-4","4x-4",[-4,-1,1],[-4,4],0,5,[0,5]],
    ["2x+5","x^2-3x+1",[5,2],[1,-3,1],1,3,[]],
    ["x^2+2x-2","2x-1",[-2,2,1],[-1,2],-1,1,[-1,1]],
    ["x^2+3x+2","4x+4",[2,3,1],[4,4],-1,2,[-1,2]]
  ],
  amDoubleCurve:[
    ["6-x^2","x^2-2",[6,0,-1],[-2,0,1],-2,2,[-2,2]],
    ["2x^2+x","x^2+3x+3",[0,1,2],[3,3,1],-1,3,[-1,3]],
    ["5x-x^2+1","1+3x-2x^2",[1,5,-1],[1,3,-2],-2,0,[-2,0]],
    ["-6-x^2","2x-x^2-10",[-6,0,-1],[-10,2,-1],0,2,[2]],
    ["x^3+2x","x^2+2x",[0,2,0,1],[0,2,1],0,1,[1],[0]],
    ["3x^2-13","x^2-5",[-13,0,3],[-5,0,1],-1,1,[]]
  ],
  amSwitchOrder:[
    ["x^2+2x","3x+2",[0,2,1],[2,3],0,3,[2]],
    ["2x-1","x^2-4",[-1,2],[-4,0,1],1,4,[3]],
    ["x^2-2x+3","2",[3,-2,1],[2,0],-1,3,[],[1]],
    ["2x^2-2x+1","x^2+1",[1,-2,2],[1,0,1],1,4,[2]],
    ["2x^3-x^2+1","x^3+1",[1,0,-1,2],[1,0,0,1],-1,2,[1],[0]],
    ["2x^2","6x-4",[0,0,2],[-4,6],0,4,[1,2]]
  ],
  amJoinedRegions:[
    ["x^3+1","4x+1",[1,0,0,1],[1,4],-2,2,[-2,0,2]],
    ["x^3-4x^2+5x","2x",[0,5,-4,1],[0,2],0,3,[0,1,3]],
    ["2x^3-5x","2x^2-x",[0,-5,0,2],[0,-1,2],-1,2,[-1,0,2]],
    ["x^3-x^2","2x^2-2x",[0,0,-1,1],[0,-2,2],0,2,[0,1,2]],
    ["x^3-3x^2-8x+1","x^2-3x+1",[1,-8,-3,1],[1,-3,1],-1,5,[-1,0,5]],
    ["x^3-2x^2-5x","3x",[0,-5,-2,1],[0,3],-2,4,[-2,0,4]],
    ["x^3-4x+1","x^2-3",[1,-4,0,1],[-3,0,1],-2,2,[-2,1,2]]
  ]
};

// Coordinates advance in twelfths. A cubic primitive can introduce four powers and a factor of 3 or 4.
export function gapText(n:number){
  const scale=12**5;
  return value(Math.round(n*scale),scale).replace("-","−");
}
export function betweenTrial(model:AmBetweenCurvesModel,[k,i,flat,swap,view]:number[]){
  const [first,second,u,v,a,b,zeros,touches=[]]=pairs[model][i-1];
  const f=cubicRule(u),g=cubicRule(v),contact=model==="amCurveContact",order=swap?"g − f":"f − g";
  const firstRule=swap?g:f,otherRule=swap?f:g;
  const difference=(t:number)=>firstRule.f(t)-otherRule.f(t);
  const primitive=(t:number)=>firstRule.primitive(t)-otherRule.primitive(t);
  const x=a+(b-a)*k/12,edge=contact?b:x;
  const bands=areaPieces(primitive,a,edge,zeros);
  const leftCurve=flat?difference:firstRule.f,rightCurve=flat?()=>0:otherRule.f;
  const heights=[0];
  for(let j=0;j<=144;j++){
    const t=a+(b-a)*j/144;
    heights.push(leftCurve(t),rightCurve(t));
  }
  const min=Math.min(...heights),max=Math.max(...heights);
  const contacts=[...zeros,...touches].sort((a,b)=>a-b);
  const side=touches.includes(x)?"touch":zeros.includes(x)?x===a||x===b?"endpoint":"crossing":f.f(x)>g.f(x)?"f higher":"g higher";
  const report=contact?"x = "+gapText(x)+" · "+side+" · height "+gapText(Math.abs(difference(x))):
    order+" · signed "+gapText(bands.net)+" · area "+gapText(bands.area);
  return {first,second,a,b,contacts,zeros,touches,x,k,i,flat,swap,view,min,max,contact,order,
    f:f.f,g:g.f,leftCurve,rightCurve,difference,primitive,side,edge,...bands,report,count:pairs[model].length};
}

const setup=(id:AmBetweenCurvesModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[[id==="amCurveContact"?"Probe":"Right boundary",0,12,1],["Pair",1,pairs[id].length,1],
    ["Gap graph",0,1,1],["Reverse order",0,1,1],["View",0,2,1]],result:v=>betweenTrial(id,v).report
});
export const amBetweenCurvesLabs:Record<AmBetweenCurvesModel,Activity>={
  amCurveContact:setup("amCurveContact","Inspect a vertical strip",[
    "Move the probe across the window.","Find where the strip has zero height.","Compare the order on each side of the contact."
  ]),
  amLineRegion:setup("amLineRegion","Cut a region with a line",[
    "Identify the boundaries of the region.","Move the right edge to reveal the strips.","Reverse the order and compare the integral with the area."
  ]),
  amDoubleCurve:setup("amDoubleCurve","Straighten one boundary",[
    "Choose a pair of curves.","Show the gap graph to bring the second boundary to zero.","Check which vertical lengths stay the same."
  ]),
  amSwitchOrder:setup("amSwitchOrder","Change the upper rule",[
    "Move through an intersection.","Compare the signed pieces on its two sides.","Check whether the higher graph changes at a touch."
  ]),
  amJoinedRegions:setup("amJoinedRegions","Measure neighbouring regions",[
    "Find three consecutive meetings.","Stop at the middle one and record the area.","Complete the second region and compare its size with the first."
  ])
};
export const isAmBetweenCurvesModel=(key:string):key is AmBetweenCurvesModel=>Object.hasOwn(amBetweenCurvesLabs,key);
