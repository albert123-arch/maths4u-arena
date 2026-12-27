import {additionalLessons} from "./public-additional-lessons";
import type {AmDefiniteIntegralsModel} from "./public-am-definite-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDefiniteIntegralsModel>();
const strip="amStripBounds",bounds="amBoundsDifference",directed="amDirectedIntegral",split="amSplitLimits",exact="amExactEndpoints";
const start=(...v:number[])=>[...v,0];

section("Trap an area between two sums",undefined,12,[1,2,3,4],
  "Start with a non-negative curve from x = 0 to x = 4. With n equal strips, each width is ~4/n~. Add the sampled heights and multiply by this width. For a rising curve the left ends give a lower estimate and the right ends give an upper estimate. For a falling curve the roles swap. Watch the uncovered gaps and the overhangs shrink as the strips get narrower.",
  ["From four strips to eight","For ~y=x^2~ with four strips of width 1, the left sum is ~0+1+4+9=14~. The right sum is ~1+4+9+16=30~. The gap is 16. Using eight strips halves the width and the gap. The true area lies between the two sums."]);
ask("Begin with two wide strips","For ~y=x^2~ from 0 to 4 use two equal strips. Give the left sum and then the right sum.",strip,start(2,1,0),[8,40],
  "Each strip is two units wide.","Use left heights 0 and 4. The estimate is ~2(0+4)=8~.",
  "Use right heights 4 and 16. The estimate is ~2(4+16)=40~. Both answers are in square units.","ordered");
ask("Lift the entire curve","A design uses ~y=1+x^2~ from 0 to 4. Using four equal rectangles, give the lower and upper area estimates in order.",strip,start(4,2,0),[18,34],
  "Adding 1 to every height adds a band of area 4.","Each width is 1. The increasing curve gives the lower sum ~1+2+5+10=18~ at the left ends.",
  "The right ends give ~2+5+10+17=34~. Both estimates increased by 4 from the unshifted curve.","ordered");
ask("Reverse the slope of the curve","For ~y=(4-x)^2~ on ~0\\le x\\le4~, take four equal strips. Which endpoint rule gives the lower sum, and what is its value?",strip,start(4,3,1),"Right ends, 14",
  "Sketch the first rectangle and note which corner lies lower.","The curve falls. Each right-hand height is the smaller height on its strip.",
  "The four right heights are 9, 4, 1 and 0. Their sum times width 1 gives 14.",
  ["Left ends, 14","Right ends, 30","Right ends, 14"]);
ask("Measure the effect of refinement","For ~y=x^2~ on ~[0,4]~, find the gap between the endpoint sums using eight strips and then sixteen strips.",strip,start(8,1,0),[8,4],
  "All interior heights occur once in each sum and cancel in the difference.","Only the last and first heights remain. The gap is ~\\frac4n(16-0)=64/n~.",
  "For eight strips this gives 8. For sixteen strips the gap is 4. The exact area is trapped in an interval half as wide.","ordered");
ask("Choose a strip count","For ~y=x^2~ between 0 and 4, what is the smallest positive integer number of equal strips for which the upper and lower endpoint estimates differ by at most 5 square units?",strip,start(12,1,1),13,
  "The gap in heights at the two outside endpoints is 16.","The gap in areas is ~64/n~. To make this at most 5 we need ~n\\ge64/5=12.8~.",
  "Choose 13 strips. Twelve give a gap greater than 5, while ~64/13<5~.");

section("Subtract the entire starting value",undefined,11,[6,7,8,10],
  "For a continuous function f with antiderivative F, ~\\int_a^b f(x)\\,\\mathrm dx=[F(x)]_a^b=F(b)-F(a)~. The lower position a is the start and the upper position b is the end. Evaluate the whole expression at each input. An arbitrary constant cancels. For a non-negative curve with ~a<b~ the integral gives the exact area.",
  ["Check the rectangle estimates","For ~y=x^2~, use ~F(x)=x^3/3~. The integral from 0 to 4 is ~4^3/3-0=64/3~. The result lies between 14 and 30, and also between the tighter eight-strip estimates ~35/2~ and ~51/2~."]);
ask("Use two cubes","Evaluate ~\\int_1^3 3x^2\\,\\mathrm dx~.",bounds,start(3,1,0),26,
  "Find a function whose derivative is ~3x^2~.","Use ~F(x)=x^3~. The end height is 27 and the start height is 1.",
  "Subtract to get ~27-1=26~. The lower limit is not zero here.");
ask("Keep a negative starting input in brackets","Find ~\\int_{-2}^1(4x+1)\\,\\mathrm dx~.",bounds,start(1,2,0),-3,
  "A negative input is not necessarily a negative height.","Use ~F(x)=2x^2+x~. Then ~F(1)=3~ and ~F(-2)=2(-2)^2-2=6~.",
  "The integral is ~3-6=-3~. Check by noting that the negative contribution is the larger one.");
ask("Subtract a negative height","For ~\\int_{-1}^2(3x^2-2x)\\,\\mathrm dx~, use ~F(x)=x^3-x^2~. Give the starting height and then the integral.",bounds,start(2,3,0),[-2,6],
  "Use brackets around the value at −1.","The starting height is ~(-1)^3-(-1)^2=-1-1=-2~. The ending height is ~8-4=4~.",
  "Therefore ~F(2)-F(-1)=4-(-2)=6~.","ordered");
ask("Move the antiderivative vertically","Two students use ~F(x)=x^2-3x~ and ~G(x)=x^2-3x+3~ for ~\\int_0^2(2x-3)\\,\\mathrm dx~. Select every correct statement.",bounds,start(2,4,3),"Both functions have the required derivative.|Both give an integral of −2.",
  "Change the constant and watch both bars.","The derivatives agree. The first calculation is ~(-2)-0=-2~. The second uses ~G(2)=1~ and ~G(0)=3~.",
  "The second difference is ~1-3=-2~ too. Adding 3 at both endpoints leaves the difference unchanged.",
  ["Both functions have the required derivative.","Both give an integral of −2.","The second integral is larger by 3."]);
ask("Keep the exact thirds","Evaluate ~\\int_{-2}^{3}x^2\\,\\mathrm dx~ as an exact fraction.",bounds,start(3,5,0),"35/3",
  "Cube the negative input before carrying out the subtraction.","Using ~F(x)=x^3/3~ gives ~F(3)=27/3~ and ~F(-2)=-8/3~.",
  "The integral is ~27/3-(-8/3)=35/3~. A positive result is consistent with the square.");

section("Give the limits a direction",undefined,10,[11,12,13],
  "For a forward interval, a part below the axis contributes negatively. Reversing the limits swaps the two endpoint values and negates the integral. Equal limits give zero wherever the function is continuous. The arrow records the direction. Compare the signed total with the amount of shading.",
  ["A return along a constant rate","For ~f(x)=5~, the integral from 1 to 4 is ~5(4-1)=15~. Going back gives ~5(1-4)=-15~. The geometric area of the rectangle is 15 square units in either drawing."]);
ask("Explain a zero with shading","For ~\\int_{-2}^2 2x\\,\\mathrm dx~, what is the integral and why?",directed,start(2,-2,1),"Zero because equal opposite contributions cancel.",
  "The graph crosses the axis at zero.","The left triangle contributes −4 and the right one contributes 4. Also ~[x^2]_{-2}^2=4-4=0~.",
  "The signed contributions cancel. The total geometric area is 8 square units.",
  ["Zero because no region is shaded.","Zero because equal opposite contributions cancel.","Eight because both regions add."]);
ask("Read an integral backwards","Find ~\\int_3^{-1}3\\,\\mathrm dx~.",directed,start(-1,3,2),-12,
  "The start is 3 and the end is −1.","The antiderivative is ~3x~. Substitute the end first to obtain ~3(-1)-3(3)~.",
  "This gives ~-3-9=-12~. The constant is positive but the direction is reversed.");
ask("Compare the two directions","For ~f(x)=1-2x~, give ~\\int_0^3 f(x)\\,\\mathrm dx~ and ~\\int_3^0 f(x)\\,\\mathrm dx~ in order.",directed,start(3,0,3),[-6,6],
  "Carry out one evaluation and swap the subtraction.","The antiderivative is ~x-x^2~. From 0 to 3 the result is ~3-9-0=-6~.",
  "From 3 to 0 the subtraction becomes ~0-(-6)=6~.","ordered");
ask("Interpret equal limits","The curve ~y=x^2+1~ is above the axis. Find ~\\int_2^2(x^2+1)\\,\\mathrm dx~.",directed,start(2,2,4),0,
  "Compare the two inputs before doing any algebra.","Both limits are 2. Any antiderivative gives ~F(2)-F(2)~.",
  "The difference is zero. The interval has no width even though the function value is 5.");
ask("Reverse a negative rate","Find ~\\int_3^{-2}(-2)\\,\\mathrm dx~.",directed,start(-2,3,5),10,
  "The negative function and the reversed direction both affect the sign.","Use ~F(x)=-2x~. The final value is 4 and the initial value is −6.",
  "The integral is ~4-(-6)=10~. Reversing the limits would give −10.");

section("Move an intermediate limit",undefined,9,[16,17,18],
  "On a continuous interval we may travel from a to t, then from t to b. Adding ~F(t)-F(a)~ and ~F(b)-F(t)~ gives ~F(b)-F(a)~. This even works when t is beyond an endpoint, provided the whole route stays in the domain.",
  ["The extra stretch cancels","For ~f(x)=2x~, travel from 0 to 4, then back to 3. The changes are ~16-0=16~ and ~9-16=-7~. Adding gives 9, exactly the change from 0 to 3."]);
ask("Split a rising rate","For ~f(x)=2x~, split the integral from 1 to 3 at 2. Give the first and second integrals in order.",split,start(2,1),[3,5],
  "Use ~F(x)=x^2~ at all three inputs.","From 1 to 2 we get ~4-1=3~. From 2 to 3 we get ~9-4=5~.",
  "The total is ~3+5=8~, equal to ~9-1~. The two equal widths give different changes.","ordered");
ask("Recover a missing part","The integral of ~3x^2~ from −1 to 2 is 9. Its integral from −1 to 0 is 1. Find its integral from 0 to 2.",split,start(0,2),8,
  "Use the common endpoint zero.","Let the missing integral be J. Then ~1+J=9~, so ~J=8~.",
  "Check with the primitive ~x^3~. Its change is ~2^3-0=8~.");
ask("Overshoot and return","For ~f(x)=4-2x~, go from 0 to 3 and back to 2. Give the integral from 0 to 3, then the integral from 3 to 2.",split,start(3,3),[3,1],
  "On the return the limits are reversed and the curve is below the axis.","Use ~F(x)=4x-x^2~. The three heights are ~F(0)=0~, ~F(3)=3~ and ~F(2)=4~.",
  "The changes are ~3-0=3~ and ~4-3=1~. The total is the direct change of 4.","ordered");
ask("Keep the split in a backward trip","For ~f(x)=2x+1~, give the integral from 2 to 0 followed by the integral from 0 to −2.",split,start(0,4),[-6,2],
  "The order of the endpoints matters on both parts.","A primitive is ~x^2+x~. Its values at 2, 0 and −2 are 6, 0 and 2 respectively.",
  "The first change is ~0-6=-6~. The second is ~2-0=2~. Their sum is −4.","ordered");
ask("Move the split without changing the result","For ~f(x)=3x^2-1~, let ~J(t)=\\int_{-2}^t f(x)\\,\\mathrm dx+\\int_t^2 f(x)\\,\\mathrm dx~. Select every true statement.",split,start(1,5),"~J(1)=12~|~J(3)=12~",
  "Try the split outside the direct interval as well as inside it.","The common endpoint terms cancel for any t because the function is continuous everywhere. Use ~F(x)=x^3-x~.",
  "The total is ~F(2)-F(-2)=6-(-6)=12~. Both suggested split points give 12.",
  ["~J(1)=12~","~J(3)=12~","~J(3)>J(1)~"]);

section("Test the interval and keep exact values",undefined,12,[21,22,24,26],
  "Before substituting, check that the integrand is continuous all the way from one limit to the other. A zero denominator can make ordinary endpoint subtraction invalid, even if both endpoint readings exist. For valid intervals keep logarithms and angles exact. Trigonometric angles are in radians.",
  ["An allowed reciprocal","For ~\\int_1^3 2/(x+1)\\,\\mathrm dx~, the break at −1 lies outside the interval. Endpoint subtraction gives ~2\\ln4-2\\ln2=2\\ln2~."]);
ask("Keep a logarithmic difference exact","Write ~\\int_1^4 2/x\\,\\mathrm dx~ as ~k\\ln2~. Find k.",exact,start(4,1),4,
  "The interval stays positive.","Use ~2\\ln x~ to obtain ~2(\\ln4-\\ln1)=2\\ln4~.",
  "Since ~\\ln4=2\\ln2~, the coefficient k is 4.");
ask("Spot an invalid cancellation","A student writes ~\\int_0^2\\frac1{x-1}\\,\\mathrm dx=\\ln1-\\ln1=0~. What goes wrong?",exact,start(2,2),"The denominator vanishes inside the interval.",
  "Inspect every point between 0 and 2.","At ~x=1~ the integrand is undefined. The two endpoints lie on different branches.",
  "The ordinary endpoint rule cannot be applied across this break. The equal endpoint expressions do not justify an integral of zero.",
  ["The denominator vanishes inside the interval.","Only the sign of the answer is wrong.","Nothing goes wrong."]);
ask("Stay on a negative branch","Express ~\\int_{-3}^{-2}\\frac4{2x+2}\\,\\mathrm dx~ as ~k\\ln2~. Find k.",exact,start(-2,3),-2,
  "Use the magnitudes of both denominator values.","The break at −1 is outside the interval. Use ~2\\ln\\lvert2x+2\\rvert~. The magnitudes are 4 at the start and 2 at the end.",
  "The result is ~2(\\ln2-\\ln4)=-2\\ln2~. A negative value agrees with the negative integrand.");
ask("Read a special angle","Evaluate ~\\int_0^{\\pi/6}3\\cos(3x)\\,\\mathrm dx~ exactly.",exact,start(2,4),1,
  "Apply the factor of 3 to each input before evaluating the sine.","The integral is ~[\\sin(3x)]_0^{\\pi/6}~.",
  "The angles are 0 and ~\\pi/2~. Subtract to get ~1-0=1~.");
ask("Check the starting cosine","Find ~\\int_{\\pi/4}^{\\pi/2}4\\sin(2x)\\,\\mathrm dx~.",exact,start(2,5),2,
  "The primitive is a negative multiple of cosine.","Use ~[-2\\cos(2x)]_{\\pi/4}^{\\pi/2}~. The upper value is ~-2\\cos\\pi=2~.",
  "The lower value is ~-2\\cos(\\pi/2)=0~. Thus the integral is 2.");
ask("Locate the first tangent break","Give the integral of ~2\\sec^2(2x)~ from 0 to ~\\pi/8~. Then give r such that the first positive excluded input is ~r\\pi~.",exact,start(1,6),[1,"1/4"],
  "Find the nearest input where the cosine is zero.","The break satisfies ~2x=\\pi/2~, so ~x=\\pi/4~. The requested interval ends before this point.",
  "The integral is ~[\\tan(2x)]_0^{\\pi/8}=1-0=1~. The second answer is ~r=1/4~.","ordered");
ask("Simplify a logarithmic upper limit","Evaluate ~\\int_0^{\\ln2}4e^{2x}\\,\\mathrm dx~.",exact,start(2,7),6,
  "Use ~e^{2\\ln2}=4~ at the upper endpoint.","The primitive is ~2e^{2x}~. At ~\\ln2~ its value is ~2\\times4=8~.",
  "At zero it is 2. The required difference is ~8-2=6~.");

section("Exit check",undefined,6,[28,29,30],
  "Decide whether the task asks for an estimate or an exact value. Inspect the interval, preserve its direction and subtract whole expressions. Split when it makes the calculation easier.",
  ["An exact midpoint estimate","The line ~y=3x~ from 0 to 2 has midpoint height 3. One rectangle of width 2 gives area 6. The exact integral ~[3x^2/2]_0^2=6~ agrees because the line rises at a constant rate."]);
ask("Check a midpoint sum","Use four midpoint rectangles for ~y=2x+1~ from 0 to 4. Give the midpoint estimate and then the exact integral.",strip,start(4,4,2),[20,20],
  "The first sample is at ~x=1/2~ and the last is at ~x=7/2~.","The four heights are 2, 4, 6 and 8 with width 1. The estimate is 20.",
  "The exact integral is ~[x^2+x]_0^4=16+4=20~. The equal areas on either side of each midpoint cancel the estimation errors.","ordered");
ask("Keep the entire lower expression","Find ~\\int_{-1}^{2}(6x^2-4x+1)\\,\\mathrm dx~.",bounds,start(2,6,0),15,
  "Use the same primitive at both inputs.","The primitive is ~2x^3-2x^2+x~. At 2 the value is ~16-8+2=10~.",
  "At −1 the value is ~-2-2-1=-5~. Subtracting gives ~10-(-5)=15~.");
ask("Split a final square","Split ~\\int_{-3}^2 x^2\\,\\mathrm dx~ at −1. Give the integral up to −1 and then the integral from −1 to 2.",split,start(-1,6),["26/3",3],
  "Keep the common factor ~1/3~ during the subtraction.","The first part is ~((-1)^3-(-3)^3)/3=26/3~.",
  "The second is ~(2^3-(-1)^3)/3=3~. They sum to ~35/3~, the direct result.","ordered");

export const amDefiniteIntegralsDeck=assemble(additionalLessons[110],groups,cards,{model:strip,seed:start(4,1,0)},{
  hook:"Four rectangles miss some of the area under a rising curve. Can a second set of rectangles tell us how large the error could be?",
  objective:"Bound a plane area with rectangles, evaluate definite integrals and use signed limits on continuous intervals.",
  success:"I can narrow the gap between estimates, subtract whole endpoint values, reverse or split a path and recognise an excluded input.",
  codes:"0606 · 14.13 · Definite integrals",
  homework:"Bound the area under ~y=x^2+2~ from 0 to 4 using four left-end rectangles and four right-end rectangles. Evaluate ~\\int_2^{-1}(3x^2+2)\\,\\mathrm dx~. Explain why endpoint subtraction works for ~1/(x-3)~ from 0 to 2 but fails from 2 to 4.",
  examples,notes:[
    ["Strips","Multiply each sampled height by the common width."],
    ["Bounds","A rising curve has the smaller height on the left of each strip."],
    ["Evaluation","Subtract the whole initial value from the final value."],
    ["Direction","Reversing the limits negates the integral. A split preserves the total."],
    ["Validity","Check every input between the endpoints, including the endpoints themselves."]
  ]
});
