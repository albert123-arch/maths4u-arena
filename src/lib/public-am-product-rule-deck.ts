import {additionalLessons} from "./public-additional-lessons";
import type {AmProductRuleModel} from "./public-am-product-rule-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmProductRuleModel>();
const area="amGrowingArea",data="amProductReadings",poly="amPolynomialProduct",wave="amWaveProduct",mix="amMixedProduct";
const start=(...v:number[])=>[...v,0];

section("Grow a rectangle",undefined,10,[1,2,3,5],
  "Let u and v be the width and height in centimetres. Both change with time in seconds. The area is ~A=uv~. The width adds a strip at rate ~u'v~, and the height adds another at rate ~uv'~. For a short time step h there is also a small corner. Watch what happens to its area divided by h.",
  ["Where does the corner go?","Start with width 3, height 4 and constant side rates 1 and 2. After h seconds the area is ~(3+h)(4+2h)=12+10h+2h^2~. Divide the increase by h to get ~10+2h~. As h shrinks to zero the corner contribution ~2h~ vanishes. The instantaneous rate is 10 square centimetres per second."]);
ask("Separate the two strips","A rectangle has width 5 cm and height 3 cm. The width grows at 2 cm/s and the height at 1 cm/s. Give the two contributions to the area rate, width change first, in square centimetres per second.",area,start(0,5,3,2,1),[6,5],
  "Pair each side rate with the other side length.","The width contributes ~u'v=2(3)=6~.",
  "The height contributes ~uv'=5(1)=5~. Both terms have units of area per second.","ordered");
ask("Combine the rates","A display is 4 cm wide and 6 cm high. Its width and height are increasing at 1 cm/s and 2 cm/s respectively. Find its instantaneous area rate in square centimetres per second.",area,start(2,4,6,1,2),14,
  "Keep each side length once and each rate once.","The width contributes ~1(6)=6~. The height contributes ~4(2)=8~.",
  "The total area rate is ~6+8=14~.");
ask("Measure a finite increase","A panel starts at 5 cm by 3 cm. The sides grow steadily at 2 cm/s and 1 cm/s respectively for half a second. What is the average area rate over this time in square centimetres per second?",area,start(1,5,3,2,1),12,
  "Calculate the new area. Include the corner for a finite step.","The new dimensions are 6 cm by 3.5 cm. The area grows from 15 to 21 square centimetres.",
  "Divide the increase by the time. The average rate is ~6/0.5=12~. The initial rate was 11.");
ask("Hold one dimension fixed","A strip is 4 cm wide and 6 cm high. The width is fixed. The height grows at 2 cm/s. Find the area rate in square centimetres per second.",area,start(0,4,6,0,2),8,
  "There is no new strip on the right.","The width term is zero because ~u'=0~.",
  "The contribution from the height is ~4(2)=8~. There is no extra corner.");
ask("Shrink the corner","The side rates stay at 1 cm/s and 2 cm/s. When the time step h is halved, what happens to the corner area divided by h?",area,start(0,3,4,1,2),"It halves.",
  "Separate the corner area from its contribution to the average rate.","The extra corner measures h by ~2h~, so its area is ~2h^2~.",
  "Dividing by h gives ~2h~. Halving h halves this contribution, while the area itself falls to one quarter.",
  ["It stays fixed.","It halves.","It falls to one quarter.","It doubles."]);

section("Use four readings at one input",undefined,10,[6,7,8,10],
  "For differentiable functions u and v of x, the product rule is ~(uv)'=u'v+uv'~. A prime denotes differentiation with respect to x. In each term one factor changes and the other keeps its value. Evaluate all four readings at the same x. The bars point left for negative contributions and right for positive ones.",
  ["Two rates can cancel","Suppose ~u=3~, ~v=2~, ~u'=3~ and ~v'=-2~ at one input. The value of the product is 6. The two contributions are ~3(2)=6~ and ~3(-2)=-6~, giving a horizontal tangent even though each factor is changing."]);
ask("Follow the diagonals","At a point, ~u=2~, ~u'=3~, ~v=-4~ and ~v'=5~. Give ~u'v~ and ~uv'~ in order.",data,start(3,2,-4,5),[-12,10],
  "Multiply each primed entry by the unprimed entry of the other factor.","The first contribution is ~3(-4)=-12~.",
  "The other is ~2(5)=10~. Adding the two would give a gradient of −2.","ordered");
ask("Reject a product of derivatives","At ~x=1~, the readings are ~u=3~, ~u'=-2~, ~v=4~ and ~v'=1~. What is the derivative of ~uv~ there?",data,start(-2,3,4,1),-5,
  "Multiplying just the two rates would give −2. Check both terms.","The contributions are ~(-2)(4)=-8~ and ~3(1)=3~.",
  "The total is ~-8+3=-5~.");
ask("A zero value can leave a slope","At a point, ~u=0~, ~u'=4~, ~v=-3~ and ~v'=2~. Find the gradient of the product.",data,start(4,0,-3,2),-12,
  "Check which term contains u and which contains its rate.","The second contribution is ~uv'=0~.",
  "The first contribution is ~u'v=4(-3)=-12~. The graph can cross the axis with this slope.");
ask("Decide which readings matter","At a given input ~v=0~. Which other readings are needed in general to evaluate ~(uv)'~ there? Select all that apply.",data,start(2,3,0,-1),"The value of u|The rate of v",
  "Set v to zero in the formula before making your choices.","The term ~u'v~ vanishes for every finite value of ~u'~.",
  "The remaining term is ~uv'~. It requires the value of u and the rate of v.",
  ["The rate of u","The value of u","The rate of v"]);
ask("Find a missing rate","At one input ~u=2~, ~u'=3~ and ~v=-1~. The product has gradient 5. What is ~v'~?",data,start(3,2,-1,1),4,
  "Call the missing rate r and form a linear equation.","The product rule gives ~3(-1)+2r=5~.",
  "Hence ~2r=8~ and ~r=4~. Test this in the table.");

section("Check by expansion",undefined,12,[11,12,15,16],
  "When a product can be expanded, its expanded derivative is a useful independent check. Keep brackets around each unchanged factor. If a factor is a composite function, use the chain rule to differentiate that factor.",
  ["Two ways to get the same line","For ~y=(x-2)(x+5)~, the product rule gives ~y'=(x+5)+(x-2)=2x+3~. Expansion gives ~y=x^2+3x-10~, which has exactly the same derivative."]);
ask("Add two linear contributions","Find the gradient of ~y=(x+1)(x+4)~ at ~x=1~.",poly,start(2,1),7,
  "Each factor has derivative 1.","The gradient is ~(x+4)+(x+1)=2x+5~.",
  "At 1 this is 7. Expanding first gives ~x^2+5x+4~, confirming the result.");
ask("Keep the full quadratic","For ~f(x)=(2x-1)(x^2+1)~, calculate ~f'(1)~.",poly,start(2,2),6,
  "The constant inside the quadratic survives in one term.","Differentiate to get ~2(x^2+1)+(2x-1)2x~.",
  "At 1 the contributions are 4 and 2, giving 6.");
ask("Collect a coefficient","After differentiating ~y=x^2(3-x)~ and collecting terms, what is the coefficient of ~x^2~ in the derivative?",poly,start(4,3),-3,
  "Look for a squared term in both contributions.","The derivative is ~2x(3-x)-x^2~.",
  "This simplifies to ~6x-3x^2~, so the coefficient is −3. It also follows from differentiating ~3x^2-x^3~.");
ask("Test a root of the product","For ~y=(x^2-4)(x+3)~, give the height and gradient at ~x=-2~ in order.",poly,start(-4,4),[0,-4],
  "The first factor is zero, but its derivative is non-zero.","At −2 the factors are 0 and 1, giving height zero.",
  "The derivative is ~2x(x+3)+(x^2-4)~. It gives ~(-4)(1)+0=-4~.","ordered");
ask("Differentiate a cubed factor","Find the gradient of ~y=x(x+1)^3~ at ~x=1~.",poly,start(2,5),20,
  "Use the chain rule on the second factor.","The gradient is ~(x+1)^3+3x(x+1)^2~.",
  "At 1 the result is ~8+3(4)=20~.");
ask("Combine a line with a root","Find the exact gradient of ~y=(x+1)\\sqrt{x+3}~ at ~x=1~.",poly,start(2,6),"5/2",
  "Write the square root as a power with exponent one half.","The derivative is ~\\sqrt{x+3}+\\frac{x+1}{2\\sqrt{x+3}}~.",
  "At 1 this gives ~2+\\frac{2}{4}=\\frac52~.");

section("Differentiate products in radians",undefined,11,[17,19,20],
  "Use radians for all angles. In a product such as ~u\\cos v~, the second contribution is ~-u\\sin(v)v'~. Check the sign from differentiating cosine and the factor from differentiating the angle separately.",
  ["A check at a zero","For ~y=x\\cos x~, the gradient is ~\\cos x-x\\sin x~. At zero this equals 1 even though the product itself vanishes there."]);
ask("Balance sine against cosine","Take ~u=\\sin x~ and ~v=\\cos x~. At ~x=\\frac{\\pi}{4}~ give the values of ~u'v~ and ~uv'~ in order.",wave,start(3,1),["1/2","-1/2"],
  "Use the squares of the two trigonometric values.","The first contribution is ~\\cos^2 x=\\frac12~.",
  "The other is ~-\\sin^2 x=-\\frac12~. Their sum is zero.","ordered");
ask("A peak in only one factor","Find the gradient of ~y=x\\sin x~ at ~x=\\frac{\\pi}{2}~.",wave,start(6,2),1,
  "Sine is at its peak. The factor x is still rising.","The derivative is ~\\sin x+x\\cos x~.",
  "At the given angle this gives ~1+\\frac{\\pi}{2}(0)=1~.");
ask("Keep a multiple of π exact","The gradient of ~y=x\\cos(2x)~ at ~x=\\frac{\\pi}{4}~ is ~k\\pi~. Find k.",wave,start(3,3),"-1/2",
  "The angle changes twice as fast as x.","The derivative is ~\\cos(2x)-2x\\sin(2x)~.",
  "At the given input this is ~0-2(\\frac{\\pi}{4})(1)=-\\frac{\\pi}{2}~, so ~k=-\\frac12~.");
ask("Combine two angles","Calculate the gradient of ~y=\\sin(2x)\\cos x~ at ~x=\\frac{\\pi}{3}~.",wave,start(4,4),"-5/4",
  "The first angle is in the second quadrant.","The gradient is ~2\\cos(2x)\\cos x-\\sin(2x)\\sin x~.",
  "At this input we get ~2(-\\frac12)(\\frac12)-(\\frac{\\sqrt3}{2})^2=-\\frac12-\\frac34=-\\frac54~.");
ask("Check an endpoint first","A learner wants the gradient of ~y=x\\tan x~ at ~x=\\frac{\\pi}{2}~. Which conclusion is correct?",wave,start(6,5),"There is no point on the curve there.",
  "Test each original factor first.","The cosine of the angle is zero, so the tangent function is undefined.",
  "The product has no real value there. The product rule requires both factors to be differentiable at the input.",
  ["The gradient is zero.","The gradient is one.","There is no point on the curve there."]);

section("Connect products with earlier rules",undefined,11,[23,25,26],
  "The derivative of a product uses both original factors. For an exponential keep its exponent intact and multiply by the inner rate. For a natural logarithm first require a positive argument, then divide the inner rate by that argument.",
  ["Keep the two roles separate","For ~f(x)=(x-2)e^{2x}~, the first contribution is ~e^{2x}~ and the second is ~2(x-2)e^{2x}~. Hence ~f'(0)=1-4=-3~."]);
ask("Keep a term at zero","A learner thinks ~y=xe^x~ has gradient zero at zero. What is the actual gradient?",mix,start(0,1),1,
  "The derivative of the first factor is 1.","We have ~y'=e^x+xe^x~.",
  "At zero the second contribution vanishes. The first is ~e^0=1~.");
ask("Two negative factors","Find the gradient of ~y=(2x-1)e^{-3x}~ at zero.",mix,start(0,2),5,
  "The derivative of the exponential contains a negative factor.","The derivative is ~2e^{-3x}-3(2x-1)e^{-3x}~.",
  "At zero this becomes ~2-3(-1)=5~.");
ask("Use a shifted exponent","For ~g(x)=(x^2+1)e^{x-1}~, evaluate ~g'(1)~.",mix,start(2,3),4,
  "At this input the exponent is zero.","The two terms are ~2xe^{x-1}~ and ~(x^2+1)e^{x-1}~.",
  "At 1 each term equals 2. Their sum is 4.");
ask("Simplify a logarithmic product","For ~y=x\\ln x~ with ~x>0~, what is the gradient at 1?",mix,start(2,4),1,
  "The logarithm is zero at 1. Check the contribution involving its derivative.","The product rule gives ~\\ln x+x(1/x)=\\ln x+1~.",
  "Since ~\\ln1=0~, the gradient is 1.");
ask("Shift a logarithm","Calculate ~f'(0)~ for ~f(x)=(x+2)\\ln(x+1)~.",mix,start(0,5),2,
  "The input is valid because the logarithm has argument 1.","For ~x>-1~ we have ~f'(x)=\\ln(x+1)+\\frac{x+2}{x+1}~.",
  "At zero this equals ~0+2/1=2~.");
ask("Apply the rule again","For ~y=e^x\\sin x~, find the second derivative at zero.",mix,start(0,6),2,
  "Factor out the exponential after the first differentiation.","First ~y'=e^x(\\sin x+\\cos x)~. The product rule again gives ~y''=e^x(\\sin x+\\cos x)+e^x(\\cos x-\\sin x)~.",
  "Collect the terms to obtain ~2e^x\\cos x~. At zero this is 2.");

section("Exit check",undefined,6,[28,29,30],
  "Pair each rate with the other value and add. Check both the domain and any inner derivatives. Use a second method when an expansion or identity is available.",
  ["Check by a double angle","For ~y=\\sin x\\cos x~ the product rule gives ~\\cos^2 x-\\sin^2 x=\\cos(2x)~. Using ~y=\\frac12\\sin(2x)~ gives the same result."]);
ask("Exit · reconstruct a rate","At one input ~u=-3~, ~v=2~ and ~v'=-1~. The product has gradient −5. Find ~u'~.",data,start(1,-3,2,-1),-4,
  "Isolate the unknown rate after accounting for the other contribution.","If ~u'=r~, the equation is ~2r+(-3)(-1)=-5~.",
  "Thus ~2r=-8~ and ~r=-4~.");
ask("Exit · test a double angle","Find the gradient of ~y=2\\sin x\\cos x~ at ~x=\\frac{\\pi}{3}~.",wave,start(4,6),-1,
  "Use the product rule and check with a trigonometric identity.","The gradient is ~2\\cos^2 x-2\\sin^2 x=2\\cos(2x)~.",
  "It equals ~2\\cos(2\\pi/3)=2(-\\frac12)=-1~.");
ask("Exit · collect two exact terms","For ~f(x)=x^2\\ln x~, express ~f'(2)~ as ~a\\ln2+b~. Give the integers a and b in order.",mix,start(4,7),[4,2],
  "Simplify the part containing the reciprocal before evaluating.","For ~x>0~, ~f'(x)=2x\\ln x+x^2(1/x)=2x\\ln x+x~.",
  "At 2 this is ~4\\ln2+2~, so the required pair is 4 and 2.","ordered");

export const amProductRuleDeck=assemble(additionalLessons[95],groups,cards,{model:area,seed:start(0,3,4,1,2)},{
  hook:"When two sides grow at once, where does the extra corner go in the instantaneous area rate?",
  objective:"Differentiate products of two functions using both contributions, with algebraic, trigonometric, exponential and logarithmic factors.",
  success:"I can justify the two terms, evaluate a product gradient from four readings and check a composite factor or an excluded input.",
  codes:"0606 · 14.4 · Products of functions",
  homework:"Find the gradient of ~x^2(x-3)~ at 1 by two methods. Find the gradient of ~x\\cos x~ at π in radians. Give the domain of ~x\\ln(x-1)~ and its gradient at 2.",
  examples,notes:[
    ["Pairing","Differentiate one factor and keep the other unchanged."],
    ["Addition","Add both contributions and retain their signs."],
    ["Zero factor","A zero height alone need not mean a zero slope."],
    ["Composite factors","Apply the chain rule within the factor that changes."],
    ["Domain","Test each original factor before evaluating."]
  ]
});
