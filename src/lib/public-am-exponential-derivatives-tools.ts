import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmExponentialDerivativesModel="amNaturalSlope"|"amLiftExp"|"amLinearExp"|"amBentExp"|"amBalanceExp";
type Exponent={
  display:string;tex:string;factor:string;scale:number;u:(x:number)=>number;rate:(x:number)=>number;
};
export const curvedExponents:Exponent[]=[
  {display:"x² − 1",tex:"x^2-1",factor:"2x",scale:1,u:x=>x*x-1,rate:x=>2*x},
  {display:"1 − x²",tex:"1-x^2",factor:"-2x",scale:1,u:x=>1-x*x,rate:x=>-2*x},
  {display:"−x²",tex:"-x^2",factor:"-6x",scale:3,u:x=>-x*x,rate:x=>-2*x},
  {display:"x² − x",tex:"x^2-x",factor:"(2x-1)",scale:1,u:x=>x*x-x,rate:x=>2*x-1},
  {display:"x³ − x",tex:"x^3-x",factor:"2(3x^2-1)",scale:2,u:x=>x*x*x-x,rate:x=>3*x*x-1},
  {display:"sin x",tex:"\\sin x",factor:"\\cos x\\,",scale:1,u:Math.sin,rate:Math.cos},
  {display:"x² + x",tex:"x^2+x",factor:"(2x+1)",scale:1,u:x=>x*x+x,rate:x=>2*x+1}
];
const multiples=(c:number)=>c===1?"":c===-1?"-":String(c);
const plus=(c:number,x="")=>c?(c<0?" - ":" + ")+(x?multiples(Math.abs(c)):Math.abs(c))+x:"";
const signedSteps=[.25,.1,.05,.01,.001];
export function expRateTrial(model:AmExponentialDerivativesModel,v:number[]){
  const [k,p,q,r]=v,view=v.at(-1)!;
  const chord=model==="amNaturalSlope",linear=model==="amLinearExp",bend=model==="amBentExp";
  const lifted=model==="amLiftExp",balance=model==="amBalanceExp";
  const h=linear?r:0,b=linear?q:1;
  const curve=bend?curvedExponents[p-1]:null;
  const a=chord?1:curve?.scale??p;
  const extra=balance?q:0,lift=lifted?q:0;
  const logTicks=chord||lifted||balance;
  const x=logTicks?k*Math.LN2/8:linear?h+k/16:k/8;
  const step=chord?signedSteps[p]*(q?-1:1):0;
  const exponent=curve?.u??((t:number)=>b*(t-h));
  const rate=curve?.rate??(()=>b);
  const point=(t:number)=>{
    const part=a*Math.exp(exponent(t));
    return {y:part+extra*t+lift,m:part*rate(t)+extra};
  };
  const {y,m}=point(x);
  const estimate=chord?y*Math.expm1(step)/step:0;
  const inner=curve?.tex??(b?multiples(b)+(h?"(x"+plus(-h)+")":"x"):"0");
  const derivative=curve?.factor??multiples(a*b);
  const expression=a?multiples(a)+"e^{"+inner+"}"+plus(extra,"x")+plus(lift):extra?multiples(extra)+"x":String(lift);
  const tex=a&&b?derivative+"e^{"+inner+"}"+plus(extra):String(extra);
  const power=curve?.display??inner;
  const display=expression.replace("e^{"+inner+"}",power==="x"?"eˣ":"e^("+power+")");
  const title="y = "+display.replaceAll("-","−");
  const ticks:[number,string][]=logTicks?[[-Math.LN2,"−ln 2"],[0,"0"],[Math.LN2,"ln 2"]]:
    [-1,0,1].map(t=>{const n=h+t*(linear ? .5:1);return [n,decimal(n)];});
  const left=h-(linear ? .5:1),right=h+(linear ? .5:1);
  const mark=logTicks&&k?(k<0?"−":"")+(Math.abs(k)===8?"ln 2":multiples(Math.abs(k))+" ln 2 / 8"):decimal(x);
  // A translation must not change the plotted tangent angle by rescaling the axes.
  const fixed=Math.ceil(Math.abs(a)*Math.E)+5;
  let top=lifted||balance?fixed:1,lower=balance?fixed:1;
  for(let i=0;i<=128;i++){
    const z=point(left+(right-left)*i/128);
    top=Math.max(top,Math.ceil(Math.abs(z.y)));
    lower=Math.max(lower,Math.ceil(Math.abs(z.m)));
  }
  const panelTitle=curve?"Exponent = "+curve.display:chord?"Compare the chord and tangent":
    linear?"Exponent rate = "+decimal(b):lifted?"Vertical shift = "+decimal(lift):"Straight term slope = "+decimal(extra);
  const guide=chord?"Shrink the step from both sides. Compare the solid chord with the dashed tangent and the gradient with the height.":
    lifted?"Lift the curve without changing its multiplier. Compare the lower reading before and after the lift.":
    linear?"The rail is centred where x equals the shift. Read the exponent there. Change its rate and watch the tangent.":
    bend?"Move between negative and positive inputs. Test whether the exponent is rising, falling or momentarily flat.":
    "The straight term adds the same gradient at every input. Adjust it to make the dashed tangent horizontal.";
  const report="Height "+decimal(y)+" · gradient "+decimal(m)+(chord?" · chord "+decimal(estimate):
    bend||linear?" · exponent "+decimal(exponent(x))+" · inner rate "+decimal(rate(x)):"");
  return {title,panelTitle,point,view,x,k,y,m,chord,step,estimate,mark,ticks,left,right,top,lower,expression,tex,guide,report,
    linear,bend,lifted,balance};
}

const probe:Limit=["Rail position",-8,8,1],view:Limit=["View",0,2,1];
const scale:Limit=["Multiplier",-4,4,1];
export const amExponentialDerivativesLabs:Record<AmExponentialDerivativesModel,Activity>={
  amNaturalSlope:{
    title:"A slope that matches a height",fields:[probe,["Closeness",0,4,1],["Step left",0,1,1],view],
    guide:["Start at zero with a positive step.","Narrow the gap. Try a negative step as well.",
      "Move to ln 2 and compare the slope with the new height."],
    result:v=>expRateTrial("amNaturalSlope",v).report
  },
  amLiftExp:{
    title:"Move the curve up and down",fields:[probe,scale,["Vertical shift",-5,5,1],view],
    guide:["Choose a negative multiplier.","Change only the vertical shift and trace the lower dot.",
      "Adjust the multiplier until the slope at zero is three."],
    result:v=>expRateTrial("amLiftExp",v).report
  },
  amLinearExp:{
    title:"Control a linear exponent",fields:[probe,scale,["Rate of exponent",-3,3,1],["Shift",-1,1,1],view],
    guide:["Move the probe to the centre and predict the value of the exponential factor.",
      "Flip the rate and compare the gradients.","Set the rate to zero. Explain the horizontal tangent."],
    result:v=>expRateTrial("amLinearExp",v).report
  },
  amBentExp:{
    title:"Follow a changing inner rate",fields:[probe,["Curve",1,curvedExponents.length,1],view],
    guide:["Choose a curve and predict the sign of the slope at each end.",
      "Move through zero and compare the inner rate with the gradient.","Use the two graphs to explain a zero gradient."],
    result:v=>expRateTrial("amBentExp",v).report
  },
  amBalanceExp:{
    title:"Balance an exponential and a straight line",fields:[probe,scale,["Linear coefficient",-5,5,1],view],
    guide:["Compare the gradients at zero and ln 2.","Change the straight term. Which difference stays fixed?",
      "Choose a negative linear coefficient. Try to make the gradient zero at the left end of the rail."],
    result:v=>expRateTrial("amBalanceExp",v).report
  }
};
export const isAmExponentialDerivativesModel=(key:string):key is AmExponentialDerivativesModel=>Object.hasOwn(amExponentialDerivativesLabs,key);
