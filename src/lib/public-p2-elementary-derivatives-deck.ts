import {advancedLessons} from "./public-advanced-lessons";
import {assemble,type Card} from "./public-lesson";
import {p3ElementaryDerivativesDeck as source} from "./public-p3-elementary-derivatives-deck";

// Share the original cards except where the model or question requires inverse tangent.
const cards=source.fullLesson.map((q):Card=>{
  if(q.model==="p3TanGradient")return {...q,model:"p2TanGradient"};
  if(q.model==="p3ChainGradient")return {...q,model:"p2ChainGradient"};
  return q;
});
function replace(n:number,card:Omit<Card,"n">){
  cards[n-1]={n,...card};
}
replace(18,{
  title:"Double the angle first",prompt:"Find the gradient of ~y=\\tan(2x)~ at ~x=\\pi/6~.",
  model:"p2TanGradient",seed:[2,1,1,0],answer:"8",format:"value",
  hint:"Find the angle at which to evaluate secant squared. Keep the inner factor.",
  steps:[
    "With ~u=2x~, the rates are ~du/dx=2~ and ~dy/du=\\sec^2 u~. Thus ~dy/dx=2\\sec^2(2x)~.",
    "At ~x=\\pi/6~, the inner angle is ~\\pi/3~. Its cosine is ~1/2~, so the gradient is ~2/(1/2)^2=8~."
  ]
});
replace(19,{
  title:"Reverse the inner rate",prompt:"For ~f(x)=\\tan(-2x)~, find ~f'(\\pi/12)~.",
  model:"p2TanGradient",seed:[1,3,1,0],answer:"-8/3",format:"value",
  hint:"The secant is squared. The factor from the inner derivative is not squared.",
  steps:[
    "The angle decreases at rate ~-2~, so ~f'(x)=-2\\sec^2(-2x)~ wherever the cosine is non-zero.",
    "Here ~-2x=-\\pi/6~ and ~\\cos^2(-\\pi/6)=3/4~. The gradient is ~-2/(3/4)=-8/3~."
  ]
});
replace(20,{
  title:"Two parallel tangents",prompt:"On ~-\\pi/2<x<\\pi/2~, where does ~y=\\tan x~ have gradient 2? Enter both coefficients of ~\\pi~.",
  model:"p2TanGradient",seed:[3,0,1,0],answer:"-1/4,1/4",format:"set",
  hint:"Write the derivative in terms of cosine and use both sides of zero.",
  steps:[
    "Set ~1/\\cos^2 x=2~, so ~\\cos^2 x=1/2~. Cosine is positive throughout the interval. We need ~\\cos x=\\sqrt2/2~.",
    "This happens at ~x=-\\pi/4~ and ~x=\\pi/4~. Both have non-zero cosine. The coefficients are ~-1/4~ and ~1/4~."
  ]
});
replace(23,{
  title:"The same gradient twice",prompt:"Find both inputs at which ~y=\\ln(1+x^2)~ has gradient ~4/5~.",
  model:"p2ChainGradient",seed:[2,1,0,0],answer:"1/2,2",format:"set",
  hint:"The logarithm has a positive argument for all real x. Clear the denominator and factorise.",
  steps:[
    "Differentiate the inner function to get ~2x~. The gradient condition is ~2x/(1+x^2)=4/5~, so ~4x^2-10x+4=0~.",
    "Divide by 2 and factorise to obtain ~(2x-1)(x-2)=0~. Both ~1/2~ and 2 give the required slope."
  ]
});
replace(27,{
  title:"One horizontal tangent",prompt:"For ~f(x)=\\ln(1+x^2)-x~, find the only input where the tangent is horizontal.",
  model:"p2ChainGradient",seed:[4,1,0,0],answer:"1",format:"value",
  hint:"Compare the gradient of the logarithm with the gradient of the straight line.",
  steps:[
    "The two derivatives give ~f'(x)=2x/(1+x^2)-1=-(x-1)^2/(1+x^2)~.",
    "The denominator is positive. The numerator vanishes only at ~x=1~. The slope is negative on both sides, so this is not a turning point."
  ]
});
replace(29,{
  title:"Exit · scale both axes",prompt:"Find the gradient of ~y=3\\tan(x/2)~ at ~x=\\pi/3~.",
  model:"p2TanGradient",seed:[2,0,1,0],answer:"2",format:"value",
  hint:"Account for the outside 3 and the inside half separately.",
  steps:[
    "Multiply the outer rate by ~1/2~ to obtain ~dy/dx=(3/2)\\sec^2(x/2)~.",
    "At ~x=\\pi/3~ the angle is ~\\pi/6~. Its cosine squared is ~3/4~, giving ~(3/2)/(3/4)=2~."
  ]
});

const groups=source.groups.slice(),examples=source.examples.slice();
groups[3]={...groups[3],title:"Differentiate the tangent function",
  aim:"In radians, ~d(\\tan u)/dx=u'\\sec^2 u~. Before substituting, check ~\\cos u\\ne0~. The square is positive wherever defined, so the inner rate determines the sign."};
examples[3]=["A negative slope between two breaks",
  "For ~y=\\tan(\\pi/4-x)~, put ~u=\\pi/4-x~. The inner rate is ~-1~, giving ~dy/dx=-\\sec^2 u~. At zero the slope is ~-2~. At ~x=-\\pi/4~ the inner angle is ~\\pi/2~, so the curve has no point there."];
export const p2ElementaryDerivativesDeck=assemble(advancedLessons.find(l=>l.id==="p2ElementaryDerivatives")!,
  groups,cards,source.intro,{
    hook:source.hook,success:source.success,examples,
    objective:"Differentiate sums and compositions of exponential, logarithmic, sine, cosine and tangent functions. Check the domain before finding a gradient.",
    codes:"9709 P2 · 2.4 Differentiation · Elementary derivatives and the chain rule",
    homework:"Find the gradient of ~e^{1-3x}~ at ~x=1/3~. State the domain of ~\\ln(4-x^2)~ and find its gradient at 1. Find both inputs where ~y=2\\tan x~ has gradient 8 on ~0\\le x<\\pi~.",
    notes:[...source.notes!.slice(0,4),["Tangent","Multiply secant squared by the inner derivative. Exclude angles where cosine is zero."]]
  });
