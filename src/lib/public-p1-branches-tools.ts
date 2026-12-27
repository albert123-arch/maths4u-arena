import type {Activity} from "./public-activities";

export type P1BranchesModel="p1HorizontalCut"|"p1UndoChain"|"p1BranchSign"|"p1FallingBranch"|"p1BranchLimits"|"p1ReciprocalUndo"|"p1BackCheck";
export const branchValue=(n:number)=>Number(n.toFixed(4))===n?String(n):"≈ "+Number(n.toFixed(4));
const shift=(n:number)=>n<0?"+"+(-n):n>0?"-"+n:"";
const domain=(h:number,side:number)=>side<0?"x ≤ "+h:side>0?"x ≥ "+h:"All real x";
const roots=(s:number)=>s<0?[]:s===0?[0]:[-Math.sqrt(s),Math.sqrt(s)];

function lineTest(y:number,i:number,side:number,quadratic:boolean,falling=false){
  const h=quadratic?i:0;
  const rules=[
    {tex:"2-x",fn:(x:number)=>2-x,solutions:[2-y],injective:true},
    {tex:"x^2-1",fn:(x:number)=>x*x-1,solutions:roots(y+1),injective:false},
    {tex:"x^3",fn:(x:number)=>x*x*x,solutions:[Math.cbrt(y)],injective:true},
    {tex:"\\lvert x\\rvert",fn:Math.abs,solutions:y<0?[]:y?[ -y,y ]:[0],injective:false}
  ];
  const {tex,fn,solutions,injective}=falling?
    {tex:"10-2(x"+shift(h)+")^2",fn:(x:number)=>10-2*(x-h)**2,solutions:roots((10-y)/2).map(x=>x+h),injective:false}:quadratic?
    {tex:"(x"+shift(h)+")^2+2",fn:(x:number)=>(x-h)**2+2,solutions:roots(y-2).map(x=>x+h),injective:false}:rules[i-1];
  const hits=solutions.filter(x=>side*(x-h)>=0),one=injective||side!==0;
  const info=hits.length?hits.map(branchValue).join(" and "):"none";
  return {kind:"curve" as const,tex:"f(x)="+tex,y,h,fn,side,hits,one,quadratic,
    title:domain(h,side),caption:"Horizontal line at y = "+y,
    hint:quadratic?"Choose the side that puts the recovered input inside the stated domain.":
      "One repeated height is enough to disprove one-one behaviour. A single successful trial cannot prove it.",
    report:"Inputs: "+info+". "+(one?"One-one.":"Many-one.")+
      (falling&&side?" Inverse for t ≤ 10: "+h+(side>0?" + ":" − ")+"√((10 − t)/2).":quadratic&&side?" Inverse for t ≥ 2: "+h+(side>0?" + ":" − ")+"√(t − 2).":"")};
}

function undo(x:number,i:number,reverse:boolean){
  const {tex,inv,steps,values}=[
    {tex:"3x+2",inv:"(x-2)/3",steps:["× 3","+ 2","− 2","÷ 3"],values:[3*x,3*x+2,x-2,(x-2)/3]},
    {tex:"6-2x",inv:"(6-x)/2",steps:["× (−2)","+ 6","− 6","÷ (−2)"],values:[-2*x,6-2*x,x-6,(6-x)/2]},
    {tex:"(x+3)^3",inv:"\\sqrt[3]{x}-3",steps:["+ 3","Cube","Cube root","− 3"],values:[x+3,(x+3)**3,Math.cbrt(x),Math.cbrt(x)-3]},
    {tex:"x/2-4",inv:"2(x+4)",steps:["÷ 2","− 4","+ 4","× 2"],values:[x/2,x/2-4,x+4,2*(x+4)]}
  ][i-1];
  const k=reverse?2:0,answer=values[k+1],title=reverse?"Inverse path":"Forward path";
  return {kind:"chain" as const,tex:"f(x)="+tex,inverse:inv,title,caption:"Starting value = "+x,
    steps:steps.slice(k,k+2),path:[x,values[k],answer],answer,
    hint:"Reverse the order and undo each operation. A reciprocal would divide 1 by the output.",
    report:title+": "+[x,values[k],answer].map(branchValue).join(" → ")+"."};
}

function interval(y:number,i:number,mask:number){
  const [a,b]=[[1,4],[-2,1],[2,4],[-2,0]][i-1];
  const f=(x:number)=>(x-1)**2-1,dir=a>=1?1:-1;
  const left=!(mask&1),right=!(mask&2);
  const input={a,b,left,right},range=dir>0?{a:f(a),b:f(b),left,right}:{a:f(b),b:f(a),left:right,right:left};
  const ok=(y>range.a||y===range.a&&range.left)&&(y<range.b||y===range.b&&range.right);
  const x=ok?1+dir*Math.sqrt(y+1):null;
  const name=(r:typeof input,s:string)=>r.a+(r.left?" ≤ ":" < ")+s+(r.right?" ≤ ":" < ")+r.b;
  return {kind:"interval" as const,tex:"f(x)=(x-1)^2-1",y,input,range,x,dir,
    title:dir>0?"Increasing branch":"Decreasing branch",caption:"Try inverse input t = "+y,
    hint:"Map each endpoint along with its open or closed marker. A decreasing rule reverses the order.",
    report:"Inverse domain: "+name(range,"t")+". Inverse range: "+name(input,"x")+". "+
      (x===null?"Input excluded.":"Recovered input: "+branchValue(x)+".")};
}

function fraction(t:number,h:number,k:number){
  const den=t-k,x=den===0?null:h+6/den;
  return {kind:"fraction" as const,tex:"f(x)=\\frac{6}{x"+shift(h)+"}"+shift(-k),inverse:"\\frac{6}{x"+shift(k)+"}"+shift(-h),
    title:"Solve f(x) = t",caption:"Requested output t = "+t,
    steps:["Subtract "+(k<0?"("+k+")":k),"Divide 6 by this value","Add "+(h<0?"("+h+")":h)],
    path:[t,den,den===0?null:6/den,x],x,h,k,
    hint:"The reciprocal term cannot equal zero. Identify the excluded output before dividing.",
    report:"Exclude x = "+h+" from f and t = "+k+" from the inverse. "+
      (x===null?"No input produces this output.":"Recovered input: "+branchValue(x)+".")};
}

function roundTrip(x:number,h:number,side:number){
  const y=(x-h)**2+2,z=h+side*Math.abs(x-h),ok=x===z;
  return {kind:"back" as const,tex:"f(x)=(x"+shift(h)+")^2+2",inverse:h+(side>0?"+":"-")+"\\sqrt{x-2}",
    title:domain(h,side),caption:"Test x = "+x,ok,z,
    steps:["Square shift, add 2",side>0?"Right root":"Left root"],path:[x,y,z],
    hint:"Use the polynomial for the trial. The first arrow is valid for the restricted function only on the stated side.",
    report:ok?"Valid round trip: "+x+" → "+y+" → "+z+".":"Outside the domain. The formula returns "+z+" instead of "+x+"."};
}

export function branchTrial(model:P1BranchesModel,[step,index,choice,view]:number[]){
  const data=model==="p1FallingBranch"?lineTest(step,index,choice,true,true):
    model==="p1HorizontalCut"||model==="p1BranchSign"?lineTest(step,index,choice,model==="p1BranchSign"):
    model==="p1UndoChain"?undo(step,index,!!choice):model==="p1BranchLimits"?interval(step,index,choice):
    model==="p1ReciprocalUndo"?fraction(step,index,choice):roundTrip(step,index,choice===0?-1:1);
  return {...data,step,index,choice,view};
}
function lab(model:P1BranchesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>branchTrial(model,v).report};
}
export const p1BranchesLabs:Record<P1BranchesModel,Activity>={
  p1HorizontalCut:lab("p1HorizontalCut","Sweep a horizontal line",[["Height",-3,5,1],["Rule",1,4,1],["Side",-1,1,1]],[
    "Test different heights on a complete graph.","Switch to just one side of zero.","Use a repeated height or a monotonicity argument to decide if an inverse exists."
  ]),
  p1UndoChain:lab("p1UndoChain","Run a machine backwards",[["Start",-8,8,1],["Rule",1,4,1],["Reverse",0,1,1]],[
    "Choose a rule and record an output.","Reverse the machine and start at that output.","Explain how the order changes."
  ]),
  p1BranchSign:lab("p1BranchSign","Choose a square root sign",[["Height",-1,11,1],["Axis",-2,2,1],["Side",-1,1,1]],[
    "Find both inputs at a height above the vertex.","Keep only the left or the right branch.","Relate the sign to the axis of symmetry."
  ]),
  p1FallingBranch:lab("p1FallingBranch","Invert below a maximum",[["Height",-1,11,1],["Axis",-2,2,1],["Side",-1,1,1]],[
    "Compare heights above and below 10.","Check which side the domain permits.","Isolate the square before choosing the root sign."
  ]),
  p1BranchLimits:lab("p1BranchLimits","Carry endpoints across",[["Inverse input",-1,10,1],["Interval",1,4,1],["Open ends",0,3,1]],[
    "Trace an output back to its source.","Open an endpoint on a decreasing branch.","Explain which end must open on the inverse domain."
  ]),
  p1ReciprocalUndo:lab("p1ReciprocalUndo","Reverse a shifted reciprocal",[["Target",-4,6,1],["Input gap",-2,2,1],["Output gap",-2,2,1]],[
    "Ask the function to produce a target.","Move the target onto the excluded output.","Show why division stops there."
  ]),
  p1BackCheck:lab("p1BackCheck","Test a proposed inverse",[["Trial input",-4,4,1],["Axis",-2,2,1],["Right branch",0,1,1]],[
    "Send a permitted input forwards and back.","Try the same formula from the opposite branch.","Explain where the identity holds."
  ])
};
export const isP1BranchesModel=(key:string):key is P1BranchesModel=>Object.hasOwn(p1BranchesLabs,key);
