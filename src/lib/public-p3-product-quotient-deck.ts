import {advancedLessons} from "./public-advanced-lessons";
import type {P3ProductQuotientModel} from "./public-p3-product-quotient-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ProductQuotientModel>();
const area="p3AreaRate",product="p3ProductTrace",quotient="p3QuotientTerms",hole="p3RatioHole",chain="p3ProductChain";
const start=(...v:number[])=>[...v,0];


section("Grow a rectangle",undefined,10,[1,3,5],
  "When the sides of a rectangle change from ~u,v~ to ~u+\\Delta u,v+\\Delta v~, the extra area is ~v\\Delta u+u\\Delta v+\\Delta u\\Delta v~. Divide by the time step h. For differentiable sides the last contribution tends to zero, giving ~(uv)'=u'v+uv'~.",
  ["See the limiting rate","Let ~u=3+t~ and ~v=4+2t~. At zero the extra area over a step h is ~4h+6h+2h^2~. The average rate is ~10+2h~. As h tends to zero the instantaneous rate is 10, also given by ~1(4)+3(2)~."]);
ask("Two growing sides","The sides of a rectangle are 5 cm and 3 cm and increase at 1 and 2 cm per second respectively. Find the instantaneous area rate in square centimetres per second.",
  area,start(1,3,1),13,"Each side rate multiplies the current length of the other side.",
  "The width change contributes ~1(3)=3~. The height change contributes ~5(2)=10~.",
  "The total is ~3+10=13~ square centimetres per second.");
ask("The corner term","For increases ~\\Delta u=h~ and ~\\Delta v=2h~, find the extra corner area when ~h=1/4~.",
  area,start(2,1,1),"1/8","The corner has two small sides.",
  "Its area is ~\\Delta u\\Delta v=h(2h)=2h^2~.",
  "At a quarter step this is ~2(1/4)^2=1/8~.");
ask("Average versus instantaneous","At side lengths 4 and 5, increases over a time step h are exactly h and ~2h~. For ~h=1/8~, by how much does the average area rate exceed the instantaneous rate?",
  area,start(3,2,3),"1/4","Use the corner area divided by h.",
  "The area increase is ~5h+8h+2h^2~. Divide by h to get ~13+2h~.",
  "The limiting rate is 13. The excess at ~h=1/8~ is ~2h=1/4~.");
ask("Competing changes","A rectangle has length 8 increasing at 2 units per second and width 3 decreasing at 1 unit per second. Find the signed rate of change of its area.",
  area,start(2,2,1),-2,"Use a negative rate for the shrinking side.",
  "The two product contributions are ~2(3)=6~ and ~8(-1)=-8~.",
  "The net rate is ~6-8=-2~ square units per second. The area is decreasing.");
ask("Find an unknown rate","At one instant ~u=6,v=4~ and ~u'=2~. If ~(uv)'=26~, find ~v'~.",
  area,start(4,1,2),3,"Set up a linear equation with both terms.",
  "The product rule gives ~26=2(4)+6v'~.",
  "Subtract 8 and divide by 6 to obtain ~v'=3~.");

section("Differentiate a product",undefined,11,[6,7,8,10],
  "Keep one factor unchanged in each term. For ~y=f(x)g(x)~, write ~y'=f'g+fg'~. Factor the result when you need zeros or signs. Use radians for trigonometric derivatives.",
  ["A product with a logarithm","For ~y=x^2\\ln x~ and ~x>0~, the two terms are ~2x\\ln x~ and ~x^2/x~. Combine to get ~y'=x(2\\ln x+1)~. At 1 the first contribution vanishes and the gradient is 1."]);
ask("Slope at the origin","Find the gradient of ~y=xe^x~ at zero.",
  product,start(0,0,0),1,"Differentiate x in the first contribution.",
  "The derivative is ~e^x+xe^x=(1+x)e^x~.",
  "At zero the slope is ~1(1)=1~, even though the height is zero.");
ask("Factor before solving","Where does ~y=xe^x~ have a stationary point? Give the x-coordinate.",
  product,start(-4,0,1),-1,"Look for a factor that cannot vanish.",
  "The derivative is ~e^x+xe^x=e^x(1+x)~.",
  "Since ~e^x>0~, only ~1+x=0~ is possible. The input is ~-1~.");
ask("A trigonometric factor","Find the gradient of ~y=x\\sin x~ at ~x=\\pi/2~.",
  product,start(6,1,0),1,"Evaluate both the sine and cosine at the given angle.",
  "The product rule gives ~y'=\\sin x+x\\cos x~.",
  "At ~\\pi/2~ this is ~1+(\\pi/2)(0)=1~.");
ask("One factor is zero","For ~f(x)=(x-2)\\ln x~, find ~f'(2)~ to 3 decimal places.",
  product,start(4,2,0),"0.693","A vanishing factor in the function need not produce a zero derivative.",
  "For ~x>0~, ~f'(x)=\\ln x+(x-2)/x~.",
  "At 2 only the logarithm remains. Its value is ~0.693147\\ldots~, giving ~0.693~.","precision");
ask("A stationary logarithmic product","For ~y=x\\ln x~ with ~x>0~, the stationary input is ~e^k~. Find k.",
  product,start(2,2,1),-1,"Simplify the second product term.",
  "Differentiating gives ~\\ln x+x(1/x)=\\ln x+1~.",
  "Set this to zero. Then ~\\ln x=-1~ and ~x=e^{-1}~, so ~k=-1~.");

section("Order the quotient terms",undefined,10,[11,12,14,15],
  "For ~y=u/v~ with ~v\\ne0~, write ~yv=u~. Applying the product rule gives ~y'v+yv'=u'~. Substitute ~y=u/v~ and isolate the derivative to obtain ~y'=(vu'-uv')/v^2~. The order of subtraction matters.",
  ["Keep a negative numerator","For ~y=(x+4)/(2x+3)~, exclude ~x=-3/2~. The numerator of the derivative is ~(2x+3)-2(x+4)=-5~. Thus ~y'=-5/(2x+3)^2~ and the slope at 1 is ~-1/5~."]);
ask("Read the local rates","At a point ~u=3,v=2,u'=4,v'=1~. Find the derivative of ~u/v~.",
  quotient,start(0,0,0),"5/4","Use the original denominator times the numerator rate first.",
  "The signed numerator is ~2(4)-3(1)=5~.",
  "The denominator is ~2^2=4~, giving ~5/4~.");
ask("Reverse the order","With ~u=3,v=2,u'=4,v'=1~, calculate the derivative of ~v/u~.",
  quotient,start(0,1,0),"-5/9","Reverse both the order of subtraction and the denominator.",
  "The numerator becomes ~3(1)-2(4)=-5~.",
  "Divide by ~3^2=9~ to obtain ~-5/9~.");
ask("Signed denominator","If ~u=6,v=-3,u'=2,v'=1~, find the derivative of ~u/v~.",
  quotient,start(5,0,0),"-4/3","The unsquared denominator in the numerator keeps its sign.",
  "Substitute to obtain ~(-3)(2)-6(1)=-12~ above the line.",
  "Below it ~(-3)^2=9~, so the rate is ~-12/9=-4/3~.");
ask("A linear quotient","For ~y=(3x-2)/(x+4)~, find the slope at ~x=1~.",
  quotient,start(1,0,0),"14/25","Differentiate the numerator and denominator separately.",
  "For ~x\\ne-4~, the numerator of the derivative is ~3(x+4)-(3x-2)=14~.",
  "The slope is ~14/(x+4)^2~. Substitution gives ~14/25~.");
ask("Balance the two terms","Suppose ~u=10,v=5~ and ~v'=3~. Find ~u'~ for which the quotient ~u/v~ has zero rate.",
  quotient,start(2,0,0),6,"Only the numerator must vanish since the denominator is non-zero.",
  "The zero rate condition is ~5u'-10(3)=0~.",
  "Solve ~5u'=30~ to obtain ~u'=6~.");

section("Keep any missing inputs",undefined,10,[16,17,19],
  "Simplifying before differentiating can shorten the algebra. Preserve every exclusion from the original expression, even if a cancelled factor disappears from the formula. A tangent needs a point on the curve.",
  ["A line with a gap","For ~y=(x^2-9)/(x-3)~, the graph follows ~y=x+3~ except at ~x=3~. The missing point is ~(3,6)~. The derivative is 1 everywhere on the original domain. There is no gradient at the missing point."]);
ask("Record a hole","For ~f(x)=(x^2-1)/(x-1)~, give the x-coordinate then the y-coordinate of the missing point on the simplified graph.",
  hole,start(4,0,0),[1,2],"Keep the original denominator zero in mind.",
  "Factoring gives ~(x-1)(x+1)/(x-1)=x+1~ for ~x\\ne1~.",
  "The line would give 2 at 1. Thus the missing point is ~(1,2)~.","ordered");
ask("An excluded negative input","Which expression describes the derivative of ~y=(x^2-1)/(x+1)~ on its full domain?",
  hole,start(-4,1,1),"1 for x ≠ −1","Cancel only after noting the restriction.",
  "The quotient equals ~x-1~ for ~x\\ne-1~.",
  "The derivative is 1 on that same domain. The input ~-1~ remains excluded.",
  ["1 for all x","1 for x ≠ −1","1 for x ≠ 1","0 for x ≠ −1"]);
ask("Differentiate near the gap","For ~y=x^2/x~, find the gradient at ~x=-1/10~.",
  hole,start(-1,2,0),1,"Check that the input differs from zero.",
  "On ~x\\ne0~, the function simplifies to ~y=x~ and the gradient is 1.",
  "The input ~-1/10~ is allowed, so the gradient is 1 there.");
ask("Retain a second restriction","For ~y=(x^2-4)/(x^2-x-2)~, give both excluded x values.",
  hole,start(-4,1,0),[-1,2],"Factorise the original denominator.",
  "The denominator is ~(x-2)(x+1)~. Its two zeros are 2 and ~-1~.",
  "The numerator contains ~x-2~, so the simplified quotient is ~(x+2)/(x+1)~. Both original restrictions remain.");
ask("Find a slope after cancellation","For ~g(x)=(x^2-4)/(x^2-x-2)~, calculate ~g'(1)~.",
  hole,start(4,1,1),"-1/4","Use the simplified quotient only on its allowed domain.",
  "For ~x\\ne-1,2~, write ~g(x)=(x+2)/(x+1)~. Its derivative is ~[(x+1)-(x+2)]/(x+1)^2~.",
  "At the allowed input 1 the slope is ~-1/(1+1)^2=-1/4~.");

section("Combine the rules",undefined,12,[21,22,24,27],
  "Identify the outer operation first. Each factor or each part of a quotient may itself be a composite. Keep the inner rates and factor the final expression to locate stationary inputs.",
  ["A product with an inner square","For ~y=xe^{1-x^2}~, differentiate the exponential to get ~-2xe^{1-x^2}~. The product derivative is ~e^{1-x^2}-2x^2e^{1-x^2}=(1-2x^2)e^{1-x^2}~. Thus ~x=\\pm1/\\sqrt2~ are stationary."]);
ask("A shrinking exponential factor","For ~f(x)=xe^{-x^2}~, write ~f'(1)=k/e~. Find k.",
  chain,start(4,0,0),-1,"The derivative of the exponent is negative twice x.",
  "The product and chain rules give ~f'(x)=e^{-x^2}-2x^2e^{-x^2}~.",
  "At 1 this is ~(1-2)e^{-1}=-1/e~, so ~k=-1~.");
ask("Locate both stationary inputs","For ~f(x)=xe^{-x^2}~, give the common value of ~x^2~ at the two stationary points.",
  chain,start(3,0,1),"1/2","The exponential factor is strictly positive.",
  "Setting ~f'(x)=e^{-x^2}(1-2x^2)=0~ gives ~1-2x^2=0~.",
  "Hence ~x^2=1/2~. The two inputs are ~\\pm1/\\sqrt2~.");
ask("A wave with a squared angle","For ~y=x\\sin(x^2)~, find the gradient at the positive x satisfying ~x^2=\\pi/2~.",
  chain,start(5,1,0),1,"Differentiate the sine with its own inner rate.",
  "The derivative is ~\\sin(x^2)+2x^2\\cos(x^2)~.",
  "At ~x^2=\\pi/2~, the terms are 1 and zero. The gradient is 1.");
ask("A denominator that never vanishes","Find both stationary x-coordinates of ~y=x/(1+x^2)~.",
  chain,start(4,2,1),[-1,1],"The denominator of the derivative is positive.",
  "The derivative is ~[(1+x^2)-x(2x)]/(1+x^2)^2=(1-x^2)/(1+x^2)^2~.",
  "The numerator vanishes at ~x=-1,1~. Both inputs are allowed.");
ask("Classify the right-hand turn","What kind of stationary point occurs at ~x=1~ on ~y=x/(1+x^2)~?",
  chain,start(4,2,1),"Maximum","Compare signs of the derivative on either side.",
  "The derivative has the sign of ~1-x^2~ because its denominator is positive.",
  "It is positive immediately before 1 and negative immediately after. The point is a maximum.",
  ["Minimum","Maximum","Stationary inflection","No point"]);
ask("A logarithmic quotient","For ~y=(\\ln x)/x~, find the positive stationary input to 3 decimal places.",
  product,start(4,2,1),"2.718","The derivative contains one minus the logarithm.",
  "For ~x>0~, the quotient rule gives ~y'=(1-\\ln x)/x^2~.",
  "The numerator vanishes when ~\\ln x=1~, giving ~x=e\\approx2.718~.","precision");
ask("A reciprocal exponential","For ~y=(1+x^2)/e^{2x}~, find the gradient at zero.",
  chain,start(0,0,0),-2,"Rewrite the reciprocal with a negative exponent if convenient.",
  "Write ~y=(1+x^2)e^{-2x}~. Then ~y'=2xe^{-2x}-2(1+x^2)e^{-2x}~.",
  "At zero the two terms are 0 and ~-2~, giving the gradient ~-2~.");

section("Choose a rule and check it",undefined,7,[28,29,30],
  "Differentiate one part at a time. In a quotient, preserve the subtraction order and square the denominator. Check that the original curve contains the point and that both contributions have been counted.",
  ["A quotient with a stationary point","For ~y=e^x/(x+1)~, restrict to ~x\\ne-1~. The numerator of the derivative is ~(x+1)e^x-e^x=xe^x~. Divide by ~(x+1)^2~. The slope changes from negative to positive at zero, giving a local minimum."]);
ask("Exit · a product at zero","Find the derivative of ~y=(2x+1)\\cos(3x)~ at zero.",
  product,start(0,1,0),2,"Account for the derivative of the linear factor.",
  "The derivative is ~2\\cos(3x)-3(2x+1)\\sin(3x)~.",
  "At zero only the first term remains and equals 2.");
ask("Exit · a quotient at zero","For ~f(x)=e^{2x}/(x+3)~, calculate ~f'(0)~.",
  quotient,start(0,0,0),"5/9","The numerator rate at zero is 2.",
  "For ~x\\ne-3~, the quotient derivative is ~[2e^{2x}(x+3)-e^{2x}]/(x+3)^2~.",
  "At zero this is ~(6-1)/9=5/9~.");
ask("Exit · simplify and restrict","For ~y=(x^3-8)/(x-2)~, give the excluded input followed by the gradient at ~x=1~.",
  hole,start(4,0,1),[2,4],"Use the difference of two cubes.",
  "The numerator equals ~(x-2)(x^2+2x+4)~. The simplified polynomial applies only for ~x\\ne2~.",
  "Its derivative is ~2x+2~, giving 4 at 1. The requested pair is 2 then 4.","ordered");

export const p3ProductQuotientDeck=assemble(advancedLessons.find(l=>l.id==="p3ProductQuotient")!,groups,cards,{model:area,seed:start(0,1,2)},{
  hook:"Suppose both sides of a rectangle grow. How much of the area change comes from the tiny corner, and what happens to its rate as the step shrinks?",
  objective:"Derive the product and quotient rules and use both with composite functions, original domains and stationary points.",
  success:"I can justify both terms, order a subtraction correctly, preserve exclusions and interpret the derivative.",
  codes:"9709 P3 · 3.4 Differentiation · Product and quotient rules",
  homework:"Find the gradient of ~x^3\\ln x~ at 1. Find and classify the stationary point of ~xe^{-2x}~. Differentiate ~(x^2-1)/(x^2+x)~ and list every exclusion from the original domain.",
  examples,notes:[
    ["Area","The corner term disappears after division by the step and passage to the limit."],
    ["Product","Differentiate each factor once while keeping its partner unchanged."],
    ["Quotient","Start with the numerator derivative times the denominator."],
    ["Restrictions","A removable gap in the curve is still an excluded input."],
    ["Composition","Differentiate the inner function inside each term."]
  ]
});
