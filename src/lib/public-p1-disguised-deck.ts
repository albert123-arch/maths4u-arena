import {advancedLessons} from "./public-advanced-lessons";
import type {P1DisguisedModel} from "./public-p1-disguised-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1DisguisedModel>();
const powers="p1SquareInputs",roots="p1RootInputs",inner="p1InnerInputs",angles="p1AngleInputs",inverse="p1ReciprocalInputs";
const start=(...v:number[])=>[...v,0];

const level=(u:number,card:number)=>start(2*u,card);

section("See a quadratic in a square",undefined,10,[1,2,3,5],
  "Look for an expression and its square. Call the repeated expression u and solve the resulting quadratic in u. Then solve the original substitution for x at each allowed level. In the graph, drag the horizontal line or choose a root to see how many x-values produce that output.",
  ["From two levels to four inputs","For ~x^4-10x^2+9=0~, put ~u=x^2~. Then ~(u-1)(u-9)=0~. Both levels are positive, so ~x=\\pm1~ or ~x=\\pm3~. Each of the four inputs works in the original equation."]);
ask("Two squares, four inputs","Solve ~x^4-13x^2+36=0~ for all real x.",
  powers,level(1,1),[-3,-2,2,3],"Use u = x². Both values of u are perfect squares.",
  "Write ~u^2-13u+36=(u-4)(u-9)=0~. This gives ~x^2=4~ or ~x^2=9~.",
  "Return from each positive level with both signs. The distinct solutions are −3, −2, 2 and 3.");
ask("Reject an impossible level","Find every real solution of ~x^4-3x^2-4=0~.",
  powers,level(-1,2),[-2,2],"Which values can x² actually take?",
  "The equation becomes ~(u-4)(u+1)=0~ with ~u=x^2~. The possible levels from the quadratic are 4 and −1.",
  "A real square cannot be negative. From ~x^2=4~, keep ~x=-2~ and ~x=2~.");
ask("What happens at level zero?","List the distinct real solutions of ~x^4=9x^2~.",
  powers,level(0,3),[-3,0,3],"Keep the zero factor before taking either square root.",
  "Put ~u=x^2~. The equation factors as ~u(u-9)=0~.",
  "The level 0 gives just ~x=0~. The level 9 gives ~x=\\pm3~. Dividing by ~x^2~ would lose zero.");
ask("Repeated in u","How many distinct real values of x solve ~x^4-8x^2+16=0~?",
  powers,level(2,4),2,"A repeated level is used once, but it can still produce two inputs.",
  "The quadratic in ~u=x^2~ is ~(u-4)^2=0~, giving one distinct level, 4.",
  "The original equation is ~(x^2-4)^2=0~. There are two distinct real roots, −2 and 2.");
ask("Exact square roots","Select every solution of ~2x^4-11x^2+5=0~. Each card represents a pair of values.",
  powers,level(0,5),"~x=\\pm\\sqrt5~|~x=\\pm\\frac{\\sqrt2}{2}~","Factor (2u − 1)(u − 5) before returning to x.",
  "Substitution gives ~(2u-1)(u-5)=0~. Thus ~x^2=1/2~ or ~x^2=5~.",
  "The square root of a half is ~\\sqrt2/2~. Take both signs for each level.",
  ["~x=\\pm5~","~x=\\pm\\sqrt5~","~x=\\pm\\frac12~","~x=\\pm\\frac{\\sqrt2}{2}~"]);

section("The principal square root",undefined,10,[6,7,8,9],
  "For ~u=\\sqrt{x-p}~, the input must satisfy ~x\\ge p~ and the output must satisfy ~u\\ge0~. Reject a negative u before squaring. For each surviving level, use ~x=p+u^2~ and check it in the original equation.",
  ["A negative candidate","For ~x+2\\sqrt{x}-8=0~, put ~u=\\sqrt{x}~. The product ~(u+4)(u-2)~ vanishes at −4 or 2. Only 2 is possible. The answer ~x=4~ checks since ~4+4-8=0~. Squaring −4 instead would give an invalid 16."]);
ask("Return by squaring","Solve ~x-5\\sqrt{x}+6=0~ over the reals.",
  roots,level(1,1),[4,9],"With u = √x the first term is u².",
  "The equation becomes ~u^2-5u+6=(u-2)(u-3)=0~. Both 2 and 3 are non-negative.",
  "Square each level once. The inputs are 4 and 9. They give ~4-10+6=0~ and ~9-15+6=0~.");
ask("A sign test before squaring","Find the real solution of ~2x+\\sqrt{x}-3=0~.",
  roots,level(-1.5,2),1,"Reject any negative value of the principal square root.",
  "Substitute ~u=\\sqrt{x}~. Factor ~2u^2+u-3=(2u+3)(u-1)~.",
  "The level ~-3/2~ is impossible. From ~u=1~ get ~x=1~. This gives ~2+1-3=0~.");
ask("A fractional output","Find both real solutions of ~2x-7\\sqrt{x}+3=0~.",
  roots,level(.5,3),[.25,9],"Square the whole fraction when recovering x.",
  "Write ~(2u-1)(u-3)=0~ with ~u=\\sqrt{x}~. The levels are ~1/2~ and 3.",
  "Both are allowed, so ~x=(1/2)^2=1/4~ or ~x=3^2=9~.");
ask("A shifted starting point","Solve ~x-2=3\\sqrt{x-2}~ for real x.",
  roots,level(0,4),[2,11],"Let u be the entire square root. Keep u = 0.",
  "The domain is ~x\\ge2~. The substitution ~u=\\sqrt{x-2}~ gives ~u(u-3)=0~.",
  "Both levels are possible. From ~x=2+u^2~ obtain 2 and 11. At the first value both sides are zero.");
ask("Neither candidate survives","How many real solutions does ~x+1+4\\sqrt{x+1}+3=0~ have?",
  roots,level(-1,5),0,"Test the signs of both levels.",
  "For ~u=\\sqrt{x+1}~, the equation is ~u^2+4u+3=(u+1)(u+3)=0~.",
  "The levels −1 and −3 are both negative. No principal square root can give either level, so there are no real solutions.");
ask("Keep the translation","For ~x-1-5\\sqrt{x-1}+4=0~, find the sum of the real solutions.",
  roots,level(2,6),19,"After solving for u, restore x = 1 + u².",
  "Setting ~u=\\sqrt{x-1}~ gives ~(u-1)(u-4)=0~. The levels 1 and 4 are valid.",
  "The inputs are ~1+1=2~ and ~1+16=17~. Their sum is 19.");

section("A quadratic inside a quadratic",undefined,11,[12,13,14],
  "A repeated expression such as ~x^2+bx~ can be negative. Complete its square to identify the minimum. Compare each proposed u with that minimum, then solve a separate equation in x for every possible level.",
  ["A negative level can work","If ~u=x^2-6x=(x-3)^2-9~ and ~(u+5)(u+10)=0~, the level −10 lies below the minimum. The level −5 gives ~(x-3)^2=4~, so ~x=1~ or 5."]);
ask("Do not expand the fourth power","Solve ~(x^2-2x)^2=3(x^2-2x)~ for all real x.",
  inner,level(0,1),[-1,0,2,3],"Factor in u = x² − 2x first.",
  "The equation is ~u(u-3)=0~. From ~x^2-2x=0~ get ~x=0,2~.",
  "The other level gives ~x^2-2x-3=(x-3)(x+1)=0~, so also take −1 and 3.");
ask("One touch and two crossings","Put ~u=x^2+4x~. Find all real x for which ~u^2-u-20=0~.",
  inner,level(-4,2),[-5,-2,1],"The inner expression has minimum −4.",
  "Factor as ~(u-5)(u+4)=0~. Since ~u=(x+2)^2-4~, the lower level −4 gives just ~x=-2~.",
  "For ~u=5~ solve ~(x+2)^2=9~. The two further roots are −5 and 1.");
ask("Compare with the minimum","Solve ~(x^2-4x)^2=25~ in real numbers.",
  inner,level(-5,3),[-1,5],"A square equal to 25 gives levels 5 and −5. Compare each with the inner minimum.",
  "Write ~x^2-4x=(x-2)^2-4~. The least level is −4, so −5 is impossible.",
  "For the remaining level 5 solve ~(x-2)^2=9~. Thus ~x=-1~ or ~x=5~.");
ask("A sum of four inputs","With ~u=x^2+x~, find the sum of the distinct real inputs for which ~u^2-8u+12=0~.",
  inner,level(2,4),-2,"Solve x² + x = 2 and x² + x = 6 separately.",
  "The levels are 2 and 6. The first gives ~(x+2)(x-1)=0~, the second ~(x+3)(x-2)=0~.",
  "The four distinct inputs are −3, −2, 1 and 2. Their sum is −2.");
ask("Discover a repeated block","For ~x^4-6x^3+5x^2+12x=0~, try ~u=x^2-3x~. Select all real solutions, grouped in pairs.",
  inner,level(1,5),"~x=-1,4~|~x=0,3~","Subtract the expansion of u² from the polynomial.",
  "Expanding ~u^2~ gives ~x^4-6x^3+9x^2~. The remaining terms are ~-4x^2+12x=-4u~, giving ~u(u-4)=0~.",
  "For ~u=0~ get 0 and 3. For ~u=4~ solve ~(x-4)(x+1)=0~ to get 4 and −1.",
  ["~x=-1,4~","~x=1,-4~","~x=0,3~","~x=0,-3~"]);

section("An angle can have several partners",undefined,12,[17,18,19,20],
  "Work in degrees on ~0^\\circ\\le x<360^\\circ~. For ~u=\\sin x~ or ~u=\\cos x~, keep only levels between −1 and 1 inclusive. Tangent has period 180° and is undefined at 90° and 270°. After solving the quadratic, use the graph to find every angle at each permitted level.",
  ["Keep the second angle","Let ~u=\\sin x~ in ~2\\sin^2 x+\\sin x-1=0~. The factors are ~2u-1~ and ~u+1~. At level ~1/2~ the angles are 30° and 150°. At level −1 the only angle is 270°."]);
ask("Count the zero level once per input","Solve ~2\\sin^2 x-\\sin x=0~ for ~0^\\circ\\le x<360^\\circ~. Enter all angles in degrees.",
  angles,level(0,1),[0,30,150,180],"Factor out sin x. Do not divide by it.",
  "With ~u=\\sin x~, solve ~u(2u-1)=0~. At level 0, the allowed angles are 0° and 180°. The endpoint 360° is excluded.",
  "At level ~1/2~, include both 30° and 150°. These four angles give all the solutions.");
ask("One cosine level at the bottom","Solve ~2\\cos^2 x+\\cos x-1=0~ for ~0^\\circ\\le x<360^\\circ~. Give all values in degrees.",
  angles,level(-1,2),[60,180,300],"Find the angles for cosine −1 and cosine 1/2.",
  "Write ~(2u-1)(u+1)=0~ for ~u=\\cos x~. The level −1 occurs only at 180°.",
  "The level ~1/2~ occurs at 60° and 300°. Combine these with 180°.");
ask("Two tangent levels","Find every solution of ~\\tan^2 x=1~ for ~0^\\circ\\le x<360^\\circ~. Give the angles in degrees.",
  angles,level(1,3),[45,135,225,315],"Both 1 and −1 square to 1. Tangent repeats after 180°.",
  "The level ~\\tan x=1~ gives 45° and 225°. The level ~\\tan x=-1~ gives 135° and 315°.",
  "All four angles lie in the interval and none is a point where tangent is undefined.");
ask("A level beyond the graph","Solve ~2\\sin^2 x+3\\sin x-2=0~ for ~0^\\circ\\le x<360^\\circ~. Enter all angles in degrees.",
  angles,level(-2,4),[30,150],"Test both roots against the range of sine.",
  "Factor the quadratic as ~(2u-1)(u+2)=0~, where ~u=\\sin x~. The level −2 is impossible.",
  "The surviving level ~1/2~ gives 30° and 150°. Both satisfy the original equation.");
ask("A zero factor in cosine","How many distinct solutions has ~\\cos^2 x+\\cos x=0~ on ~0^\\circ\\le x<360^\\circ~?",
  angles,level(0,5),3,"Keep the zero factor as well as the −1 level.",
  "The factorisation is ~\\cos x(\\cos x+1)=0~. Cosine is zero at 90° and 270°.",
  "The other level, −1, gives 180°. There are three angles.");
ask("An inverse key gives only one angle","Let ~\\alpha~ be the acute angle with ~\\tan\\alpha=2~. Select all solutions of ~\\tan^2 x-\\tan x-2=0~ for ~0^\\circ\\le x<360^\\circ~.",
  angles,level(2,6),"~\\alpha~|~180^\\circ+\\alpha~|~135^\\circ,315^\\circ~","Solve the quadratic in tan x. Add 180° to one representative of each level.",
  "The product ~(u-2)(u+1)~ vanishes at 2 and −1. The first level gives ~\\alpha~ and ~180^\\circ+\\alpha~.",
  "For the negative level take 135° and 315°. Reflection to ~180^\\circ-\\alpha~ would give tangent −2.",
  ["~\\alpha~","~180^\\circ-\\alpha~","~180^\\circ+\\alpha~","~135^\\circ,315^\\circ~"]);

section("A second test for a reciprocal",undefined,10,[23,24,25],
  "For a new challenge let ~u=x+1/x~, with ~x\\ne0~. Returning to x gives ~x^2-ux+1=0~. Its discriminant is ~u^2-4~. Only levels at or above 2 or at or below −2 can occur. A level equal to 2 or −2 gives just one distinct input.",
  ["A missing level","Suppose ~(u-1)(u-5/2)=0~. Level 1 gives ~x^2-x+1=0~, with negative discriminant. At level ~5/2~, solve ~2x^2-5x+2=0~ to get 2 and ~1/2~. Check that both give ~x+1/x=5/2~."]);
ask("Two boundary levels","Solve ~(x+1/x)^2=4~ for all real ~x\\ne0~.",
  inverse,level(2,1),[-1,1],"Both 2 and −2 are possible levels. Each is a boundary.",
  "When ~x+1/x=2~, multiplying by x gives ~(x-1)^2=0~, so ~x=1~.",
  "When ~x+1/x=-2~, the equation becomes ~(x+1)^2=0~, giving ~x=-1~. Neither is zero.");
ask("Check both discriminants","Let ~u=x+1/x~ for ~x\\ne0~. Select the full set of real x solving ~u^2-4u+3=0~.",
  inverse,level(1,2),"~x=\\dfrac{3\\pm\\sqrt5}{2}~","The quadratic in u has two real roots, but one may give no real x.",
  "The levels are 1 and 3. At level 1 the equation ~x^2-x+1=0~ has discriminant −3 and no real solution.",
  "At level 3, ~x^2-3x+1=0~ gives ~x=(3\\pm\\sqrt5)/2~. Both are non-zero.",
  ["~x=1,3~","~x=\\dfrac{3\\pm\\sqrt5}{2}~","~x=\\dfrac{-3\\pm\\sqrt5}{2}~","~x=1,\\dfrac{3\\pm\\sqrt5}{2}~"]);
ask("A pair and its negatives","Solve ~4(x+1/x)^2=25~ for every real ~x\\ne0~.",
  inverse,level(-2.5,3),[-2,-.5,.5,2],"Take both signs to get u = ±5/2. Clear the denominator for each.",
  "For ~u=5/2~, solve ~(2x-1)(x-2)=0~. This gives ~1/2~ and 2.",
  "For ~u=-5/2~, solve ~(2x+1)(x+2)=0~. This gives ~-1/2~ and −2. Keep all four values.");
ask("A repeated input counts once","For ~u=x+1/x~ with ~x\\ne0~, find the sum of all distinct real x solving ~2u^2-u-10=0~.",
  inverse,level(-2,4),1.5,"Factor the quadratic in u, then check whether each resulting equation in x has a repeated root.",
  "The factorisation ~(2u-5)(u+2)=0~ gives ~u=5/2~ or ~-2~. The first level gives 2 and ~1/2~.",
  "The second gives ~(x+1)^2=0~, hence just −1. The sum is ~2+1/2-1=3/2~.");
ask("A symmetric quartic","Divide ~x^4-7x^2+1=0~ by ~x^2~ and use ~u=x+1/x~. Give the number of distinct real solutions for x.",
  inverse,level(3,5),4,"First check zero. Remember the middle term in the square of x + 1/x.",
  "Zero fails the original equation. After division ~x^2+1/x^2=7~, giving ~u^2=9~.",
  "Each level, 3 and −3, gives discriminant ~9-4=5>0~ in x. The two pairs cannot overlap, so there are four solutions.");

section("Exit check",undefined,7,[28,29,30],
  "Write the substitution, solve the quadratic, filter the levels, then find all valid inputs and check them. Pay attention to whether the question asks for an intermediate root, an original input or a count.",
  ["An input check","For ~x-4\\sqrt{x}=0~, put ~u=\\sqrt{x}~. The levels 0 and 4 are non-negative, giving inputs 0 and 16. Both work. The intermediate 4 itself fails since ~4-4\\sqrt4=-4~."]);
ask("Report the original variable","Which is the complete real solution of ~x^4-6x^2-7=0~?",
  powers,level(-1,6),"~x=\\pm\\sqrt7~","Reject a negative square, then take both signs for the surviving square.",
  "With ~u=x^2~, solve ~(u-7)(u+1)=0~. The candidate −1 is outside the range of a real square.",
  "Recover both ~x=\\sqrt7~ and ~x=-\\sqrt7~. Substitution gives ~49-42-7=0~.",
  ["~x=-1,7~","~x=\\sqrt7~","~x=\\pm\\sqrt7~","~x=\\pm7~"]);
ask("A valid negative input","Solve ~x+\\sqrt{x+2}=0~ over the reals.",
  roots,level(-2,7),-1,"Use u = √(x + 2). Its output is non-negative, but x can be negative.",
  "The domain is ~x\\ge-2~. With ~x=u^2-2~ the equation becomes ~(u+2)(u-1)=0~. Keep only ~u=1~.",
  "Then ~x=1-2=-1~. The check is ~-1+\\sqrt1=0~.");
ask("A turn with an excluded endpoint","Solve ~2\\cos^2 x-3\\cos x+1=0~ for ~0^\\circ\\le x<360^\\circ~. Enter all angles in degrees.",
  angles,level(0,7),[0,60,300],"One level is 1. Look carefully at both ends of the interval.",
  "With ~u=\\cos x~, the equation is ~(2u-1)(u-1)=0~. At ~u=1/2~, take 60° and 300°.",
  "At ~u=1~, keep 0° and exclude 360°. The three distinct solutions are 0°, 60° and 300°.");

export const p1DisguisedDeck=assemble(advancedLessons.find(l=>l.id==="p1Disguised")!,groups,cards,{model:powers,seed:level(0,1)},{
  hook:"Two roots of a quadratic can lead to zero, one, two, three or four inputs. What decides how many answers survive?",
  objective:"Recognise an equation that is quadratic in a function of x and recover every allowed value of x.",
  success:"I can identify the repeated expression, reject impossible outputs and account for all inputs, including zero and interval endpoints.",
  codes:"9709 P1 · 1.1 Quadratics · Quadratics in disguise",
  homework:"Solve ~x^4-7x^2-18=0~ and ~x-2\\sqrt{x+1}-2=0~ over the reals. Find all solutions to ~2\\sin^2 x-3\\sin x+1=0~ for ~0^\\circ\\le x<360^\\circ~.",
  examples,notes:[
    ["Spot the pattern","Look for the same expression appearing once and squared."],
    ["New variable","Write the range of u before solving in the new variable."],
    ["Back to x","Each permitted level can give several inputs. Count each distinct x once."],
    ["Angles","Check the unit, the interval and the period. Do not include undefined angles."],
    ["Verification","Substitute into the original equation, including any denominators or roots."]
  ]
});
