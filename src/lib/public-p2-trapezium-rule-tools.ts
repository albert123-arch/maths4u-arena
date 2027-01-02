import type {Activity} from "./public-activities";

export type P2TrapeziumRuleModel="p2Strips"|"p2NodeWeights"|"p2Ordinates"|"p2ChordError"|"p2Refine";
// Keep the unrounded calculator values separate from the six-place display.
const samples=[
  {name:"reciprocal",tex:"\\frac{1}{1+x}",a:0,b:1,f:(x:number)=>1/(1+x),integral:Math.LN2},
  {name:"square root",tex:"\\sqrt{1+x}",a:0,b:1,f:(x:number)=>Math.sqrt(1+x),integral:2*(2*Math.SQRT2-1)/3},
  {name:"sine",tex:"\\sin x",a:0,b:Math.PI/2,f:Math.sin,integral:1},
  {name:"decay",tex:"e^{-x^2}",a:0,b:1,f:(x:number)=>Math.exp(-x*x),integral:0.746824132812427},
  {name:"logarithm",tex:"\\ln x",a:1,b:2,f:Math.log,integral:2*Math.LN2-1},
  {name:"rational",tex:"\\frac{1}{1+x^2}",a:0,b:2,f:(x:number)=>1/(1+x*x),integral:Math.atan(2)}
];
const data=[1,3,4,2,5];
const read=(x:number)=>Number(x.toFixed(6));

export function trapeziumTrial(model:P2TrapeziumRuleModel,values:number[]){
  const [probe,i,j,view]=values;
  const weights=model==="p2NodeWeights",table=model==="p2Ordinates",error=model==="p2ChordError",refine=model==="p2Refine";
  const mixed=refine&&i===2,line=error?i===2:model==="p2Strips"&&i===1;
  const cap=(error||refine)&&i===1,reverse=error&&j===1;
  const sample=table?samples[i]:null;
  const a=sample?sample.a:mixed?-1:0,b=sample?sample.b:mixed?1:weights&&i?2:4,n=weights?4:probe,h=(b-a)/n;
  function f(x:number){
    if(weights){
      const k=Math.min(3,Math.floor(x/h));
      return data[k]+(x/h-k)*(data[k+1]-data[k]);
    }
    if(sample)return sample.f(x);
    if(mixed)return 3+x**3;
    const z=reverse?4-x:x;
    return line?1+z:cap?1+2*z-z*z/4:1+z*z/4;
  }
  const z=reverse?"(4-x)":"x";
  const expression=weights?"h="+h:sample?sample.tex:mixed?"3+x^3":
    line?reverse?"5-x":"1+x":cap?"1+2"+z+"-\\tfrac14"+z+"^2":"1+\\tfrac14"+z+"^2";
  const points=Array.from({length:n+1},(_,k)=>({x:a+k*h,y:f(a+k*h),weight:k===0||k===n?1:2}));
  const bracket=points.reduce((s,p)=>s+p.weight*p.y,0),estimate=h*bracket/2;
  const mid=points.slice(0,n).map(p=>({x:p.x+h/2,y:f(p.x+h/2)}));
  const fine=estimate/2+h/2*mid.reduce((s,p)=>s+p.y,0);
  const exact=weights?null:sample?sample.integral:mixed?6:line?12:cap?44/3:28/3;
  const delta=exact===null?null:estimate-exact;
  const direction=delta===null?"":Math.abs(delta)<1e-10?"Exact":delta>0?"Overestimate":"Underestimate";
  const node=weights?points[probe]:null;
  const focus=node?"Weight "+node.weight+" at x = "+node.x:"n = "+n+" · h = "+read(h);
  const title=weights?"Trace one measured height":table?"From values to chords":error?"Where are the chords?":
    refine?"Bisect every strip":"Build equal strips";
  const note=node?"The selected height belongs to "+node.weight+(node.weight===1?" strip.":" strips.")+
    " Its term inside the bracket is "+node.weight*node.y+".":
    mixed?"Here opposite gaps cancel by symmetry. Exact agreement on this cubic does not make the chords follow the curve.":
    line?"A chord joins points on the line itself. There is no gap, even with a single strip.":
    table&&(i===3||i===5)?"The curve changes its bend. Measure the combined effect by comparing the sum with the reference integral.":
    cap||table&&i?"Look between two nodes. The straight chord runs below the curve, so the strip contributes too little.":
    "Look between two nodes. The straight chord runs above the curve, so the strip contributes too much.";
  const caption=weights?"Move the highlighted node":"Slide to change n";
  const report=focus+". T = "+read(estimate)+". "+(refine?"T at 2n = "+read(fine)+". ":"")+
    (weights?"Bracket = "+bracket+".":direction+". Integral ≈ "+read(exact!)+".");
  return {functions:samples.map(s=>s.name),probe,i,j,view,weights,table,error,refine,a,b,n,h,f,expression,points,estimate,bracket,mid,fine,exact,
    direction,node,focus,title,note,caption,report};
}

function lab(key:P2TrapeziumRuleModel,title:string,option:string,toggle:string,guide:Activity["guide"]):Activity{
  const node=key==="p2NodeWeights",refine=key==="p2Refine";
  return {title,fields:[[node?"Node index":"Number of strips",node?0:1,node||refine?4:8,1],
    [option,0,key==="p2Ordinates"?samples.length-1:key==="p2ChordError"||refine?2:1,1],[toggle,0,1,1],["View",0,2,1]],
    guide,result:v=>trapeziumTrial(key,v).report};
}

export const p2TrapeziumRuleLabs:Record<P2TrapeziumRuleModel,Activity>={
  p2Strips:lab("p2Strips","Build the rule","Use a line","Shade strips",[
    "Start with one chord. Find the mean of its two heights.","Try four strips. Count the heights, including both ends.",
    "Switch to a straight line. Which changes when you slide, the width or the total?"
  ]),
  p2NodeWeights:lab("p2NodeWeights","Count shared sides","Halve spacing","List heights",[
    "Move to an end and count the shaded strips.","Move one node in. Which two areas use this height?",
    "Halve the spacing without changing the heights. Predict the new estimate."
  ]),
  p2Ordinates:lab("p2Ordinates","Use calculator values","Function","List heights",[
    "List the heights at both ends.","Double the number of strips. Which old values can you keep?",
    "Switch functions and predict the sign of the error before checking."
  ]),
  p2ChordError:lab("p2ChordError","Test the sketch","Bowl, arch or line","Reverse x",[
    "Look at the gap between each chord and the curve.","Reflect the graph horizontally. What happens to the gap?",
    "Compare a bowl, an arch and a line. Decide which estimate is exact."
  ]),
  p2Refine:lab("p2Refine","Reuse the old nodes","Bowl, arch or cubic","Add finer chords",[
    "Choose two strips and mark each midpoint.","Add the finer chords and compare the two estimates.",
    "Choose the cubic. Where does one chord add too much and another too little?"
  ])
};
export const isP2TrapeziumRuleModel=(key:string):key is P2TrapeziumRuleModel=>Object.hasOwn(p2TrapeziumRuleLabs,key);
