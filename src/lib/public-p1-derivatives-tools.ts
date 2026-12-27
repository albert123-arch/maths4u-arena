import type {Activity} from "./public-activities";
import {decimal,expression,polynomial,steps,type Coefficients} from "./public-am-derived-function-tools";
import {powerTerm} from "./public-am-power-derivatives-tools";
import {value} from "./public-fractions-tools";

export type P1DerivativesModel="p1ChordLimit"|"p1DerivativeTrace"|"p1RationalSlope"|"p1ChainFactors"|"p1FiniteSlope";
const chords:[Coefficients,number][]=[
  [[0,1,1,0],2],[[1,0,-2,1],1],[[0,-1,4,1],-1],[[1,0,0,0],-1],[[0,0,-3,5],2]
];
const curves:Coefficients[]=[[2,-3,4,7],[1,-2,-5,4],[0,4,-3,6],[-1,0,6,-2],[0,0,5,1],[1,-3,0,8]];
// a x^(p/q), with p/q in lowest terms.
const powers=[[6,1,2],[4,3,2],[3,-2,1],[6,-1,2],[3,2,3],[3,4,3],[2,5,2],[4,-3,1]];
type Composition=[Coefficients,number,number];
const chains:Composition[]=[
  [[0,0,3,-1],4,1],[[0,1,0,2],3,1],[[0,0,-2,5],-2,1],[[0,1,0,5],1,2],
  [[0,0,2,1],3,2],[[0,1,-2,3],-1,1],[[0,-1,0,6],2,1]
];
const domains:Composition[]=[
  [[0,0,2,-2],1,2],[[0,1,0,-4],-1,1],[[0,-1,0,9],1,2],
  [[0,1,0,0],1,2],[[0,0,1,1],-1,2],[[0,1,0,0],3,2]
];
const tex=(s:string)=>s.replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3");
export const slopeText=(x:number|null)=>x===null?"—":decimal(x);
export function derivativeTrial(model:P1DerivativesModel,[step,k,control,view]:number[]){
  const chord=model==="p1ChordLimit",trace=model==="p1DerivativeTrace",power=model==="p1RationalSlope";
  const domain=model==="p1FiniteSlope";
  const caption="Input x = "+decimal(step);
  if(chord||trace){
    const [coeff,x]=chord?chords[k-1]:[curves[k-1],step] as const;
    const [c,a,b]=coeff;
    const first:Coefficients=[0,3*c,2*a,b],second:Coefficients=[0,0,6*c,2*a];
    const f=polynomial(coeff),g=polynomial(first);
    const h=chord?steps[step]*(control?-1:1):1;
    const m=f.slope(x),next=g.slope(x),secant=f.chord(x,h);
    const line=trace&&control?g:f;
    const y=line.value(x),slope=line.slope(x);
    const title=(trace&&control?"f′(x) = ":"f(x) = ")+expression(trace&&control?first:coeff);
    const hint=chord?"For each non-zero step divide the signed rise by the signed step. Move in from both sides. Read the limiting gradient on the dashed tangent.":
      "A tangent to the original curve measures the first derivative. A tangent to the first derivative graph measures the second derivative.";
    const formula=chord?"\\frac{f(a+h)-f(a)}{h}="+tex(decimal(secant)):
      "f'(x)="+tex(expression(first))+",\\quad f''(x)="+tex(expression(second));
    const report=chord?"Step "+decimal(h)+". Chord "+decimal(secant)+". Limit "+decimal(m)+".":
      "Value "+decimal(f.value(x))+". First "+decimal(m)+". Second "+decimal(next)+". Displayed slope "+decimal(slope)+".";
    return {kind:"graph" as const,step,k,control,view,chord,x,line,h,y,m,next,slope,secant,title,report,hint,formula,
      caption:chord?"Step h = "+decimal(h):caption};
  }
  if(power){
    const [a,p,q]=powers[k-1],gain=control?-a:a;
    const rule=powerTerm(gain,p,q),{y,m,note}=rule.read(step);
    const exponent=value(p,q);
    const title="y = "+decimal(gain)+" × x^("+exponent+")";
    const formula="y="+gain+"x^{"+exponent+"},\\quad y'="+rule.factor+"x^{"+rule.index+"}";
    const hint="Multiply by the exponent and subtract one from it. Check the original domain first. An odd root can have a negative input.";
    const report="Value "+slopeText(y)+". Gradient "+slopeText(m)+". "+(note||"Finite slope")+".";
    return {kind:"power" as const,step,k,control,view,gain,p,q,rule,exponent,y,m,note,title,formula,hint,report,caption};
  }
  const [coeff,p,q]=(domain?domains:chains)[k-1];
  const inner:Coefficients=[coeff[0],coeff[1],coeff[2],coeff[3]+(domain?control:0)];
  const f=polynomial(inner);
  const read=(x:number)=>{
    const u=f.value(x),inside=f.slope(x);
    const {y,m:outer}=powerTerm(1,p,q).read(u);
    // At the origin (x²)^(3/2) = |x|³ has slope zero, while sqrt(x²) has a corner.
    const square=domain&&!control&&(k===4||k===6)&&x===0;
    const m=square&&p===3?0:outer===null?null:outer*inside;
    const status=y===null?"Outside the domain":square&&p===1?"Corner":m===null?"No finite two-sided slope":"Finite slope";
    return {u,inside,y,outer,m,status};
  };
  const {u,inside,y,outer,m,status}=read(step);
  const proposed=!domain&&control?outer:m;
  const title="u = "+expression(inner)+" · y = u^("+value(p,q)+")";
  const formula="u'="+tex(expression([0,0,2*inner[1],inner[2]]))+",\\quad "+
    (m===null||outer===null?"y=u^{"+value(p,q)+"}":"y'="+value(p,q)+"u^{"+value(p-q,q)+"}u'");
  const hint=domain?"Test the inside value first. At a zero of the inner function inspect the whole expression for an endpoint, a corner or a smooth join.":
    "Calculate the outer rate at the inner value. Multiply by the inner rate at x. Compare with a calculation that omits the inner rate.";
  const report="Inner value "+decimal(u)+". Inner rate "+decimal(inside)+". Outer rate "+slopeText(outer)+". Gradient "+slopeText(m)+". "+
    status+"."+(!domain&&control&&m!==null?" Outer rate alone "+(outer===m?"agrees here.":"fails here."):"");
  return {kind:"composite" as const,step,k,control,view,u,inside,y,outer,m,proposed,status,domain,read,p,q,title,formula,hint,report,caption};
}
function lab(title:string,model:P1DerivativesModel,field:Activity["fields"][number],count:number,action:string,guide:Activity["guide"]):Activity{
  return {title,fields:[field,["Case",1,count,1],[action,0,1,1],["View",0,2,1]],guide,result:v=>derivativeTrial(model,v).report};
}
export const p1DerivativesLabs:Record<P1DerivativesModel,Activity>={
  p1ChordLimit:lab("Shrink a chord","p1ChordLimit",["Closeness",0,6,1],chords.length,"Approach from left",[
    "Move the second point closer while the first stays fixed.","Compare the two gradients at the smallest gap.","Approach from the other side and predict the limit."
  ]),
  p1DerivativeTrace:lab("Differentiate twice","p1DerivativeTrace",["Input x",-3,3,1],curves.length,"Plot first derivative",[
    "Follow the tangent at the selected input.","Switch to the graph of the first derivative without moving x.","Compare the two slopes and the original height."
  ]),
  p1RationalSlope:lab("Read a rational exponent","p1RationalSlope",["Input x",-8,8,1],powers.length,"Reverse coefficient",[
    "Compare the old and new powers.","Test positive inputs, negative inputs and zero.","Reverse the coefficient and compare both the value and the slope."
  ]),
  p1ChainFactors:lab("Combine two rates","p1ChainFactors",["Input x",-4,4,1],chains.length,"Omit inner rate",[
    "Follow the input to the inner value and then to the output.","Compare the two factors of the derivative.","Drop the inner rate and look for a misleading agreement."
  ]),
  p1FiniteSlope:lab("Check where the derivative exists","p1FiniteSlope",["Input x",-4,4,1],domains.length,"Add one inside",[
    "Compare the two rows of integer samples.","Find a defined value without a finite two-sided slope.","Lift the inside by one and test the changed domain."
  ])
};
export const isP1DerivativesModel=(key:string):key is P1DerivativesModel=>Object.hasOwn(p1DerivativesLabs,key);
