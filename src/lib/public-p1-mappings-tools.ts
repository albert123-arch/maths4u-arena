import type {Activity} from "./public-activities";

export type P1MappingsModel="p1ArrowMap"|"p1RuleInputs"|"p1AllowedSet"|"p1IntervalImage"|"p1ReverseMap"|"p1FollowRules";
const inputs=[-2,-1,0,1,2];
const outputs=[0,1,2,3,4];
const diagrams=[
  [[4],[1],[0],[1],[4]],
  [[1],[3],[0],[4],[2]],
  [[2],[1],[0,3],[1],[2]],
  [[0],[1],[],[3],[4]],
  [[2],[2],[2],[2],[2]]
];
const rules=[
  {tex:"2x+1",map:(x:number)=>2*x+1},{tex:"x^2-3",map:(x:number)=>x*x-3},
  {tex:"4-x",map:(x:number)=>4-x},{tex:"3x",map:(x:number)=>3*x}
];
const restrictions=[
  {formula:"\\sqrt{x+2}",root:-2,pole:null,limit:null,domain:"x ≥ −2"},
  {formula:"\\dfrac1{x-1}",root:null,pole:1,limit:null,domain:"x ≠ 1"},
  {formula:"\\dfrac{\\sqrt{x+2}}{x-1}",root:-2,pole:1,limit:null,domain:"x ≥ −2, x ≠ 1"},
  {formula:"\\dfrac{\\sqrt{x+2}}{x-1},\\quad x<4",root:-2,pole:1,limit:4,domain:"−2 ≤ x < 4, x ≠ 1"},
  {formula:"\\dfrac{1}{\\sqrt{x-1}}",root:1,pole:1,limit:null,domain:"x > 1"},
  {formula:"\\dfrac{\\sqrt{x+2}}{x-1},\\quad x<2",root:-2,pole:1,limit:2,domain:"−2 ≤ x < 2, x ≠ 1"},
  {formula:"3x,\\quad -2<x\\le4",root:null,pole:null,limit:null,domain:"−2 < x ≤ 4"}
];
const intervals=[
  {l:-2,r:3,left:true,right:true,rule:0,range:"0 ≤ y ≤ 9"},
  {l:0,r:3,left:false,right:true,rule:0,range:"0 < y ≤ 9"},
  {l:-2,r:2,left:true,right:false,rule:0,range:"0 ≤ y ≤ 4"},
  {l:-2,r:2,left:false,right:false,rule:0,range:"0 ≤ y < 4"},
  {l:-2,r:2,left:true,right:false,rule:1,range:"−1 < y ≤ 7"},
  {l:-1,r:3,left:false,right:true,rule:2,range:"−3 < y ≤ 6"}
];

function arrows(reverse:boolean,step:number,index:number){
  const diagram=diagrams[index-1];
  const range=[...new Set(diagram.flat())].sort((a,b)=>a-b);
  const valid=diagram.every(row=>row.length===1);
  const one=valid&&range.length===inputs.length;
  const matches=reverse?inputs.filter((_,i)=>diagram[i].includes(step)):diagram[step+2];
  const status=!valid?"Not a function.":one?"One-one function.":"Many-one function.";
  const report=status+" "+(reverse?"Inputs for "+step:"Outputs for "+step)+": "+(matches.join(", ")||"none")+".";
  return {kind:"arrows" as const,inputs,outputs,diagram,range,reverse,matches,valid,one,report,
    title:reverse?"Follow arrows back":"Check every input",caption:(reverse?"Output":"Input")+" = "+step,
    hint:reverse?"An inverse on the range needs exactly one original input for every reached output. Switch diagrams to test this.":
      "A function needs one arrow from each listed input. Different inputs may point to the same output."};
}

function trace(chain:boolean,x:number,index:number){
  const a=chain?(index%2?0:1):index-1,b=a===0?1:0;
  const first=rules[a],second=rules[b],middle=first.map(x);
  const y=chain?second.map(middle):middle;
  const order=a===0?"gf":"fg";
  return {kind:"trace" as const,chain,x,middle,y,first,second,order,title:chain?order+" · start with "+order[1]:"Evaluate the rule",
    caption:"Start at x = "+x,report:(chain?order:"f")+"("+x+") = "+y+".",
    hint:chain?"Read the letters from right to left. The result of the first calculation becomes the next input.":
      "Replace every occurrence of x with the same input. Put brackets around negative inputs before squaring."};
}

function checkDomain(x:number,index:number){
  const rule=restrictions[index-1];
  const tests=[
    {name:"Root is real",pass:rule.root===null||x>=rule.root},
    {name:"Avoid a zero divisor",pass:x!==rule.pole},
    {name:"Stated limit",pass:index===7?x>-2&&x<=4:rule.limit===null||x<rule.limit}
  ];
  const valid=tests.every(t=>t.pass);
  return {kind:"domain" as const,...rule,tests,valid,title:"Can x = "+x+" enter?",caption:"Trial input = "+x,
    report:"x = "+x+" is "+(valid?"allowed.":"excluded.")+" Domain: "+rule.domain+".",
    hint:"All restrictions must hold together. Zero under a square root is allowed unless that root is a divisor."};
}

function image(step:number,index:number){
  const interval=intervals[index-1],{l,r,left,right,rule}=interval;
  const x=step/2;
  const f=(v:number)=>rule===0?v*v:rule===1?3-2*v:6-(v-2)**2;
  const formula=["x^2","3-2x","6-(x-2)^2"][rule];
  const valid=(x>l||left&&x===l)&&(x<r||right&&x===r);
  const domain=l+(left?" ≤ ":" < ")+"x"+(right?" ≤ ":" < ")+r;
  return {kind:"image" as const,interval,f,formula,x,y:f(x),valid,domain,title:domain,caption:"Trial input = "+x,
    report:"x = "+x+(valid?" gives "+f(x)+".":" is excluded.")+" Range: "+interval.range+".",
    hint:"Look at the entire curve, including its turning point. An open endpoint can share its height with a point that is included."};
}

export function mappingTrial(model:P1MappingsModel,[step,index,view]:number[]){
  const data=model==="p1ArrowMap"||model==="p1ReverseMap"?arrows(model==="p1ReverseMap",step,index):
    model==="p1AllowedSet"?checkDomain(step,index):model==="p1IntervalImage"?image(step,index):
    trace(model==="p1FollowRules",step,index);
  return {...data,step,index,view};
}

const lab=(model:P1MappingsModel,title:string,lo:number,hi:number,cases:number,guide:Activity["guide"]):Activity=>({
  title,fields:[[model==="p1ReverseMap"?"Output":model==="p1IntervalImage"?"Input in halves":"Input",lo,hi,1],
    ["Example",1,cases,1],["View",0,2,1]],guide,result:v=>mappingTrial(model,v).report
});
export const p1MappingsLabs:Record<P1MappingsModel,Activity>={
  p1ArrowMap:lab("p1ArrowMap","One arrow per input",-2,2,5,[
    "Pick an input and trace its arrow.","Switch to a diagram with two arrows or a missing arrow.","Explain which departures from one arrow break the definition."
  ]),
  p1RuleInputs:lab("p1RuleInputs","Put a number into a rule",-5,5,4,[
    "Choose a negative input.","Change the rule without changing the input.","Explain the effect of squaring the input before subtracting."
  ]),
  p1AllowedSet:lab("p1AllowedSet","Test the restrictions",-5,5,restrictions.length,[
    "Try the endpoint of the square root.","Test the excluded divisor and then the stated limit.","Explain why one failed test rules out an input."
  ]),
  p1IntervalImage:lab("p1IntervalImage","Trace the heights",-6,6,6,[
    "Locate the open and filled endpoints.","Move the input past the turning point and compare the heights.","Explain which heights occur and which are only approached."
  ]),
  p1ReverseMap:lab("p1ReverseMap","Read a mapping backwards",0,4,5,[
    "Choose a possible output.","Count how many inputs reach it and switch diagrams.","Explain when the reversed arrows define a function on the range."
  ]),
  p1FollowRules:lab("p1FollowRules","Read a pair of rules",-4,4,2,[
    "Set the starting number.","Swap the order and inspect the intermediate result.","Explain why gf and fg can give different final outputs."
  ])
};
export const isP1MappingsModel=(key:string):key is P1MappingsModel=>Object.hasOwn(p1MappingsLabs,key);
