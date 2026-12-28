import type {Activity} from "./public-activities";

export type P3ModulusGraphsModel="p3ModDistance"|"p3FoldLine"|"p3ModBranches"|"p3ModRange"|"p3LevelCrossings";
const slopes=[-2,-1,1,2];
const corners=[[-1,-2],[1,2],[0,0],[2,-1],[-2,1]];
const coefficient=(a:number)=>a===1?"":a===-1?"-":String(a);
const term=(v:number)=>v===0?"":(v>0?"+":"")+v;
const line=(a:number,b:number)=>coefficient(a)+"x"+term(b);
function fraction(n:number,d:number){
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const g=gcd(Math.abs(n),Math.abs(d));
  return String(n*Math.sign(d)/g)+(g===Math.abs(d)?"":"/"+Math.abs(d)/g);
}

export function modulusGraphsTrial(model:P3ModulusGraphsModel,[step,k,c,view]:number[]){
  const distance=model==="p3ModDistance",fold=model==="p3FoldLine",branches=model==="p3ModBranches",
    range=model==="p3ModRange",level=model==="p3LevelCrossings";
  const [centre,v]=level?corners[c]:range?[1,c]:[distance?k:0,0];
  const a=fold?slopes[k]:branches?[2,-2,3,-3][k]:1,b=fold||branches?c:-centre;
  const scale=distance?c:range||level?slopes[k]:1;
  const inside=(x:number)=>a*x+b,f=(x:number)=>scale*Math.abs(inside(x))+v;
  const h=-b/a,label=fraction(-b,a),reflect=2*h-step;
  const left=-scale*Math.abs(a),right=-left;
  const linear=(s:number)=>line(s,v+s*b/a);
  const y=f(step),intercept=f(0);
  const radius=(step-v)/scale;
  const hits=level&&radius>=0?(radius===0?[h]:[h-radius,h+radius]):[];
  const expression=coefficient(scale)+"|"+line(a,b)+"|"+term(v);
  const rule=scale>0?"≥":"≤";
  const title=distance?"Equal distances":fold?"Fold a straight line":branches?"Read the two branches":
    range?"Move the extreme value":"Count level crossings";
  const caption=level?"Level y = "+step:"Input x = "+step;
  const report=distance?"Distance "+Math.abs(step-h)+". Height "+y+". Reflected input "+reflect+".":
    fold?"Inside "+inside(step)+". Height "+y+". Corner x = "+label+".":
    branches?"Corner x = "+label+". Left slope "+left+". Right slope "+right+". Height "+y+".":
    range?"Range y "+rule+" "+v+". At zero "+intercept+". Height "+y+".":
    "Intersections "+hits.length+"."+(hits.length?" Inputs "+hits.join(", ")+".":"");
  const formula=distance?"f("+step+")="+coefficient(scale)+"|"+step+term(-h)+"|="+y:
    level?"|x"+term(-h)+"|="+fraction(step-v,scale):
    range?"f(x)"+(scale>0?"\\ge ":"\\le ")+v:
    "f(x)=\\begin{cases}"+linear(left)+"&x<"+label+"\\\\"+linear(right)+"&x\\ge "+label+"\\end{cases}";
  const hint=distance?"The centre is the input giving zero. Reflect the probe through the centre. Scaling the vertical output leaves the two inputs the same distance from it.":
    fold?"Keep points of the straight line on or above the horizontal axis. Reflect only negative heights in that axis. The zero of the line stays fixed.":
    branches?"Test the sign inside the modulus on each side of the corner. Where it is negative, negate the entire expression. The two formulae agree at the corner.":
    range?"The outside multiplier determines whether the graph opens upwards or downwards. Moving the graph vertically shifts the range boundary by the same amount.":
    "Subtract the corner height and divide by the outside multiplier. A positive distance gives two inputs, zero gives the corner alone and a negative distance gives none.";
  return {distance,fold,branches,range,level,step,k,c,view,a,b,v,scale,inside,f,h,label,reflect,left,right,linear,y,intercept,
    radius,hits,expression,rule,title,caption,report,formula,hint};
}
function lab(title:string,model:P3ModulusGraphsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>modulusGraphsTrial(model,v).report};
}
export const p3ModulusGraphsLabs:Record<P3ModulusGraphsModel,Activity>={
  p3ModDistance:lab("Measure from a centre","p3ModDistance",[["Input",-5,5,1],["Centre",-3,3,1],["Scale",1,3,1]],[
    "Move the input to the centre.","Compare the distances of the two points.","Change the scale and check what stays fixed."
  ]),
  p3FoldLine:lab("Reflect negative heights","p3FoldLine",[["Input",-4,4,1],["Gradient",0,3,1],["Intercept",-3,3,1]],[
    "Compare the dashed line with the solid graph.","Move a point from one side of the corner to the other.","Change the sign of the line gradient."
  ]),
  p3ModBranches:lab("Find a branch formula","p3ModBranches",[["Input",-4,4,1],["Gradient",0,3,1],["Constant",-3,3,1]],[
    "Locate the zero of the linear argument.","Read the gradient of the highlighted branch.","Check both formulae where the graph turns."
  ]),
  p3ModRange:lab("Find the extreme and range","p3ModRange",[["Input",-3,5,1],["Multiplier",0,3,1],["Shift",-3,3,1]],[
    "Follow the corner as the graph moves vertically.","Reverse the outside sign.","Check which side of the boundary contains every output."
  ]),
  p3LevelCrossings:lab("Sweep a horizontal line","p3LevelCrossings",[["Level",-3,4,1],["Multiplier",0,3,1],["Corner",0,4,1]],[
    "Predict how often a level meets the graph.","Slide through the corner.","Compare the midpoint of two crossings with the corner input."
  ])
};
export const isP3ModulusGraphsModel=(key:string):key is P3ModulusGraphsModel=>Object.hasOwn(p3ModulusGraphsLabs,key);
