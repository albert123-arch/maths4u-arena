import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MixedIntegrationModel} from "./public-fp2-integration-mixed-examination-problems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MixedIntegrationModel>();
const a="fp2MixedIntegrationRoot",b="fp2MixedIntegrationPower",c="fp2MixedIntegrationChain",d="fp2MixedIntegrationShell",e="fp2MixedIntegrationLimit";
const start=(...v:number[])=>[...v,0];

section("Read the structure",undefined,10,[1,2,4],
  "Before committing to a method, check for a derivative in the numerator, a square to complete or a product to integrate by parts. For a definite integral change both limits with the variable. Use a substitution with a known sign for the square root.",
  ["Two paths to an exact value","Let ~A=\\int_0^4 dx/\\sqrt{9+x^2}~. Try ~x=3\\sinh u~. The radical and the derivative both equal ~3\\cosh u>0~. Thus ~A=\\sinh^{-1}(4/3)=\\ln((4+5)/3)=\\ln3~. Check by differentiating ~\\ln(x+\\sqrt{x^2+9})~. In the model change to u and inspect the new limits."]);
ask("Find the hidden centre","Write ~\\int_2^4 dx/\\sqrt{20+4x-x^2}~ as ~\\sin^{-1}(1/\\sqrt A)~. Find A.",
  a,start(4,0),6,"Complete the square under the root.",
  "Write ~20+4x-x^2=24-(x-2)^2~. Put ~u=(x-2)/\\sqrt{24}~.",
  "The integral is ~[\\sin^{-1}u]_0^{2/\\sqrt{24}}=\\sin^{-1}(1/\\sqrt6)~.");
ask("Select a branch","With ~x=4\\cosh u~, ~u\\ge0~, find the value of ~\\int_5^{17/2}dx/\\sqrt{x^2-16}~ as ~\\ln A~. Enter A.",
  a,start(5,1),2,"The inverse can be written using ~x+\\sqrt{x^2-16}~.",
  "On this interval ~4\\sinh u~ is positive, so only ~du~ remains. The new limits are ~\\ln((5+3)/4)=\\ln2~ and ~\\ln((17/2+15/2)/4)=\\ln4~.",
  "The difference is ~\\ln4-\\ln2=\\ln2~.");
ask("Recover an inverse area","Write ~\\int_0^1 \\tan^{-1}x\\,dx=A\\pi+B\\ln2~. Enter A and B.",
  a,start(3,0),["1/4","-1/2"],"Differentiate the inverse tangent in integration by parts.",
  "The boundary term is ~[x\\tan^{-1}x]_0^1=\\pi/4~. Subtract ~\\int_0^1 x/(1+x^2)\\,dx~.",
  "The integral subtracted is ~\\frac12\\ln2~, so the coefficients are ~1/4,-1/2~.","ordered");
ask("Spot a scaled derivative","If ~\\int_0^{\\ln2}\\frac{\\sinh x}{2+\\cosh x}\\,dx=\\ln A~, determine A.",
  a,start(4,1),"13/12","Use the denominator itself as the variable.",
  "Set ~u=2+\\cosh x~. The limits become 3 and ~2+5/4=13/4~.",
  "The answer is ~[\\ln u]_3^{13/4}=\\ln(13/12)~.");
ask("Remove a product","Let ~\\int_0^{\\ln3}x\\cosh x\\,dx=A\\ln3+B~. Give the ordered pair A and B.",
  a,start(6,1),["4/3","-2/3"],"Integrate the hyperbolic factor.",
  "Integration by parts gives ~[x\\sinh x-\\cosh x]_0^{\\ln3}~.",
  "At the top ~\\sinh(\\ln3)=4/3~ and ~\\cosh(\\ln3)=5/3~. The value is ~\\frac43\\ln3-5/3+1~.","ordered");

section("Use an earlier result",undefined,10,[6,7,9,10],
  "If the integrand contains a variable power, compare neighbouring indices. A common factor can cancel the denominator. For a product with a power of sine or cosine, try differentiating one factor in integration by parts. Record the base index, the first valid step and every boundary term.",
  ["Recover the previous index","Let ~I_n=\\int_0^1 x^n/(1+x)\\,dx~ for integers ~n\\ge0~. Adding ~I_n+I_{n-1}~ cancels the denominator and leaves ~\\int_0^1x^{n-1}\\,dx=1/n~ for ~n\\ge1~. Since ~I_0=\\ln2~, obtain ~I_1=1-\\ln2~. Toggle the predecessor and compare the two areas."]);
ask("Identify the valid recurrence","For ~I_n=\\int_0^1 x^n/(1+x)\\,dx~, which expression equals ~I_n~ for every integer ~n\\ge1~?",
  b,start(3,0),"~1/n-I_{n-1}~","Add the two integrands before integrating.",
  "The numerator ~x^{n-1}(1+x)~ cancels the denominator, leaving ~x^{n-1}~.",
  "Its integral is ~1/n~, so ~I_n=1/n-I_{n-1}~.",["~1/(n+1)-I_{n-1}~","~1/n+I_{n-1}~","~1/n-I_{n-1}~"]);
ask("Compute the second area","Given ~I_n=1/n-I_{n-1}~ and ~I_0=\\ln2~, write ~I_2=A+B\\ln2~. Enter A and B.",
  b,start(2,1),["-1/2",1],"Work through the first step before the second.",
  "The first step gives ~I_1=1-\\ln2~.",
  "Then ~I_2=1/2-(1-\\ln2)=\\ln2-1/2~.","ordered");
ask("Eliminate the logarithm","With ~I_n=\\int_0^1 x^n/(1+x)\\,dx~, find ~I_4-I_2~ without evaluating either integral separately.",
  b,start(4,0),"-1/12","Introduce the common middle index.",
  "We have ~I_4+I_3=1/4~ and ~I_3+I_2=1/3~.",
  "Subtract to obtain ~I_4-I_2=1/4-1/3=-1/12~. Higher powers lower the area here.");
ask("Derive a different step","Let ~J_n=\\int_0^{\\pi/2}\\cos^n x\\,dx~. For ~n\\ge2~, use parts with ~\\cos^{n-1}x~ and ~\\cos x\\,dx~. Find ~J_5/J_3~.",
  b,start(5,1),"4/5","The endpoint product contains both sine and a positive power of cosine.",
  "The boundary term vanishes. Parts gives ~J_n=(n-1)\\int_0^{\\pi/2}\\cos^{n-2}x\\sin^2x\\,dx=(n-1)(J_{n-2}-J_n)~.",
  "Rearranging yields ~nJ_n=(n-1)J_{n-2}~. Set ~n=5~ to get ~4/5~.");
ask("Turn a recurrence into volume","The region under ~y=\\cos^3 x~ for ~0\\le x\\le\\pi/2~ rotates about the x-axis. Use ~nJ_n=(n-1)J_{n-2}~, where ~J_n=\\int_0^{\\pi/2}\\cos^n x\\,dx~. Find volume divided by ~\\pi^2~.",
  b,start(6,0),"5/32","Square the radius before choosing the index.",
  "The volume is ~\\pi J_6~. Starting from ~J_0=\\pi/2~, obtain ~J_6=(5/6)(3/4)(1/2)(\\pi/2)~.",
  "Hence ~J_6=5\\pi/32~ and the volume is ~5\\pi^2/32~.");

section("Build the length element",undefined,11,[11,12,14,15],
  "Read the variables before differentiating. In Cartesian form use ~\\sqrt{1+(dy/dx)^2}~ per unit x. For a parameter take the magnitude of the velocity. In polar form combine the radial and transverse rates. An artificial sign change can hide a second part of the distance.",
  ["A chain between two supports","A chain has ~y=2\\cosh(x/2)~ from ~-2\\ln3~ to ~2\\ln3~. Its slope is ~\\sinh(x/2)~, so ~ds/dx=\\cosh(x/2)~. The right half has length ~[2\\sinh(x/2)]_0^{2\\ln3}=8/3~. Reflection gives total length ~16/3~. Keep the length element for the next investigation."]);
ask("Restore the horizontal scale","For ~y=5\\cosh(x/5)~ from zero to ~5\\ln2~, calculate the arc length.",
  c,start(4,0),"15/4","The scale cancels on differentiation and reappears on integration.",
  "The derivative is ~\\sinh(x/5)~, giving length rate ~\\cosh(x/5)~.",
  "The integral is ~5\\sinh(\\ln2)=5(2-1/2)/2=15/4~.");
ask("Use the support height","A symmetric chain ~y=2\\cosh(x/2)~ has supports at height 5 on opposite sides of the origin. Write its total length as ~C\\sqrt{21}~. Find C.",
  c,start(6,1),2,"Let the right support occur at ~x=b~ and avoid solving explicitly for b.",
  "We have ~\\cosh(b/2)=5/2~, so ~\\sinh(b/2)=\\sqrt{25/4-1}=\\sqrt{21}/2~.",
  "Twice the half length gives ~4\\sinh(b/2)=2\\sqrt{21}~.");
ask("Simplify two velocity components","For ~x=t^3/3-t,\\ y=t^2~, find the distance travelled as t goes from 1 to 3.",
  c,start(5,0),"32/3","Look for a square after adding the squared rates.",
  "The squared speed is ~(t^2-1)^2+4t^2=(t^2+1)^2~.",
  "Integrating gives ~[t^3/3+t]_1^3=12-4/3=32/3~.");
ask("Compare length with radial growth","A spiral ~r=e^{5\\theta/12}~ is followed outwards. Find the ratio of length travelled to increase in radius over any nonzero interval.",
  c,start(7,1),"13/5","Express the polar length rate in terms of the radial rate.",
  "Since ~dr/d\\theta=5r/12~, we have ~ds/d\\theta=\\sqrt{r^2+(5r/12)^2}=13r/12~.",
  "Divide the two rates to get ~ds/dr=13/5~. This is constant, so the same ratio holds for the whole interval.");
ask("Split a polar arc","For ~r=1+\\cos\\theta~, find the exact arc length for ~2\\pi/3\\le\\theta\\le4\\pi/3~. Write it as ~A+B\\sqrt3~ and enter A and B.",
  c,start(8,1),[8,-4],"Locate the zero of the half-angle cosine.",
  "The length rate is ~2\\lvert\\cos(\\theta/2)\\rvert~. Reflection makes the two sides of ~\\pi~ equal.",
  "The length is ~2[4\\sin(\\theta/2)]_{2\\pi/3}^\\pi=8-4\\sqrt3~.","ordered");

section("Reuse a length calculation",undefined,10,[16,17,19],
  "A curve generates a surface by rotation. Use ~dS=2\\pi\\rho\\,ds~, where ~\\rho~ is the distance to the axis. A volume calculation uses a disc area times axial thickness instead. Carry the earlier expression for ~ds~ into the integral before using a double-angle identity.",
  ["Sweep the right half of the chain","Rotate ~y=2\\cosh(x/2)~ for ~0\\le x\\le2\\ln3~ about the x-axis. Using ~ds=\\cosh(x/2)\\,dx~, obtain ~S=4\\pi\\int_0^{2\\ln3}\\cosh^2(x/2)\\,dx~. Since ~2\\cosh^2(x/2)=1+\\cosh x~, this is ~2\\pi[x+\\sinh x]_0^{2\\ln3}=\\pi(4\\ln3+80/9)~. Check the reflected wall on the model."]);
ask("Set up only","Rotate ~y=3\\cosh(x/3)~ around the x-axis. Which expression gives ~dS/dx~ on the positive branch?",
  d,start(0,4,0),"~6\\pi\\cosh^2(x/3)~","Use the circumference and the length factor.",
  "The radius is ~3\\cosh(x/3)~. From the gradient ~\\sinh(x/3)~, the length factor is ~\\cosh(x/3)~.",
  "Multiplying gives ~6\\pi\\cosh^2(x/3)~. The question ends at the setup.",["~6\\pi\\cosh^2(x/3)~","~9\\pi\\cosh^2(x/3)~","~6\\pi\\cosh(x/3)~"]);
ask("Evaluate the whole wall","Rotate ~y=2\\cosh(x/2)~ about the x-axis for ~-2\\ln2\\le x\\le2\\ln2~. Express curved area divided by ~\\pi~ as ~A\\ln2+B~. Enter A and B.",
  d,start(1,5,1),[8,"15/2"],"The two halves have equal area.",
  "With the length factor ~\\cosh(x/2)~, the full area divided by ~\\pi~ is ~8\\int_0^{2\\ln2}\\cosh^2(x/2)\\,dx=4[x+\\sinh x]_0^{2\\ln2}~.",
  "Since ~\\sinh(\\ln4)=15/8~, the result is ~8\\ln2+15/2~.","ordered");
ask("Change the axis","Turn ~y=2\\cosh(x/2)~ for ~0\\le x\\le b~ about the y-axis, where ~b>0~. Which integral gives the curved area?",
  d,start(2,3,0),"~2\\pi\\int_0^b x\\cosh(x/2)\\,dx~","The axis changes the radius. The same curve has the same slant element.",
  "The horizontal distance to the y-axis is x, and ~ds=\\cosh(x/2)\\,dx~.",
  "Integrate ~2\\pi x\\cosh(x/2)~ from 0 to b.",["~2\\pi\\int_0^b x\\sinh(x/2)\\,dx~","~2\\pi\\int_0^b x\\cosh(x/2)\\,dx~","~\\pi\\int_0^b x^2\\,dx~"]);
ask("Hence use parts","Evaluate ~2\\int_0^{2\\ln2}x\\cosh(x/2)\\,dx~ as ~A\\ln2+B~. Enter A and B.",
  d,start(7,4,0),[6,-2],"Take x as the factor to differentiate.",
  "A primitive is ~4x\\sinh(x/2)-8\\cosh(x/2)~. At ~x=2\\ln2~ it is ~6\\ln2-10~.",
  "At zero the primitive equals ~-8~. Subtract to get ~6\\ln2-2~.","ordered");
ask("Test a ratio","For ~y=a\\cosh(x/a)~ with ~a>0~ on ~[0,b]~, ~b>0~, rotate about the x-axis. If a is 6, find the ratio of the disc volume to the curved area.",
  d,start(6,4,1),3,"Look for a common integral.",
  "Write ~K=\\int_0^b\\cosh^2(x/a)\\,dx~. The volume is ~\\pi a^2 K~ and the area is ~2\\pi aK~.",
  "Their ratio is ~a/2=3~ units of length.");

section("Connect a bound to a limit",undefined,12,[21,22,24,26],
  "Identify the grid and check how its width changes. When n increases, a shrinking gap can pin down a limit. For a fixed infinite series compare its partial sums with an integral and use monotonicity.",
  ["A hidden rectangle sum","For ~f(x)=(2+x)^{-2}~ over ~[0,2]~ with n strips, the right sum is ~R_n=\\frac2n\\sum_{k=1}^n(2+2k/n)^{-2}~. The integral is ~1/4~. The gap is ~\\frac2n(1/4-1/16)=3/(8n)~. Hence ~R_n<1/4<R_n+3/(8n)~, so ~R_n\\to1/4~."]);
ask("Match a hidden multiple","For ~R_n=\\frac2n\\sum_{k=1}^n(2+2k/n)^{-2}~, find C in ~R_n=C\\sum_{k=1}^n n/(n+k)^2~.",
  e,start(4,0),"1/2","Factor ~2/n~ out of the bracket before squaring.",
  "The squared bracket is ~4(n+k)^2/n^2~.",
  "The width times the reciprocal gives ~n/(2(n+k)^2)~, so ~C=1/2~.");
ask("Use a squeeze","Suppose ~R_n<1/4<R_n+3/(8n)~. Evaluate ~\\lim_{n\\to\\infty}(6R_n-1)~.",
  e,start(6,1),"1/2","Isolate ~R_n~ between two expressions with the same limit.",
  "Rearranging gives ~1/4-3/(8n)<R_n<1/4~, so ~R_n\\to1/4~.",
  "The limit is ~6(1/4)-1=1/2~.");
ask("Set the target","For the same rectangle model, find the smallest n for which ~3/(8n)~ is strictly less than ~0.001~.",
  e,start(8,0),376,"The gap must be below one thousandth.",
  "Solving ~3/(8n)<1/1000~ gives ~n>375~.",
  "Equality at 375 fails the strict test, so choose 376.");
ask("Move to a different grid","Express ~\\lim_{n\\to\\infty}\\sum_{k=1}^n 2n/(4n^2+k^2)~ as ~\\tan^{-1}A~. Find A.",
  e,start(5,1),"1/2","Factor out the width ~1/n~ and identify a scaled inverse tangent.",
  "The limit is ~\\int_0^1 2/(4+x^2)\\,dx~.",
  "The primitive is ~\\tan^{-1}(x/2)~, so the value is ~\\tan^{-1}(1/2)~.");
ask("Control the remainder","The sum ~\\sum_{k=1}^\\infty 2/(k+2)^2~ is truncated after six terms. Give its lower and upper integral estimates for the omitted tail.",
  e,start(7,1),["2/9","1/4"],"The first omitted index is seven.",
  "The positive decreasing function ~2/(x+2)^2~ has a finite integral at infinity. The lower tail integral starts at 7 and gives ~2/9~.",
  "The upper integral begins at 6 and gives ~2/8=1/4~.","ordered");
ask("Force divergence","A lower bound for ~\\sum_{k=1}^n3/(3k+2)~ comes from integrating ~3/(3x+2)~ over ~[1,n+1]~. For ~n=10~, write this bound as ~\\ln A~ and enter A.",
  e,start(9,0),7,"Integrate before substituting the upper endpoint.",
  "The lower bound is ~[\\ln(3x+2)]_1^{n+1}=\\ln((3n+5)/5)~.",
  "Setting ~n=10~ gives ~\\ln7~. Since the bound grows without limit, the series diverges.");
ask("Analyse a claim","A decreasing positive function has integral 4 on a fixed interval. Its left and right sums differ by ~1/n~ for n equal strips. Which statement follows?",
  e,start(8,1),"Both sums tend to four","Compare each error with the full gap.",
  "The left sum is at least 4 and the right sum is at most 4. Each error is at most ~1/n~.",
  "Both errors tend to zero, so both estimates tend to 4.",["Every right sum equals four","The integral exceeds the left sum","Both sums tend to four"]);

section("Explain the final choice",undefined,7,[28,29,30],
  "State the link between the data and your method before doing the algebra. Keep exact constants, give a justified interval and check whether the result represents a length, area, volume or bound. Test a recurrence on its first valid index.",
  ["A weighted exponential","For ~K_n=\\int_0^1x^ne^x\\,dx~, integration by parts gives ~K_n=e-nK_{n-1}~ for ~n\\ge1~. Here ~K_0=e-1~, so ~K_1=1~ and ~K_2=e-2~. Each evaluation is positive and smaller than the previous one because the factor x lies between zero and one."]);
ask("Exit · Keep the endpoint term","Given ~K_n=e-nK_{n-1}~ and ~K_0=e-1~, write ~K_3=Ae+B~. Enter A and B.",
  b,start(3,0),[-2,6],"Compute each intervening term.",
  "The first steps are ~K_1=e-(e-1)=1~ and ~K_2=e-2~.",
  "Therefore ~K_3=e-3(e-2)=-2e+6~.","ordered");
ask("Exit · Follow a parameter","The profile ~x=3\\cos t,\\ y=3\\sin t~, ~0\\le t\\le\\pi/3~, rotates about the x-axis. Find its curved area divided by ~\\pi~.",
  d,start(0,4,0),9,"Combine the height with the parametric speed.",
  "Speed is 3 and the radius is ~3\\sin t~. This gives ~S/\\pi=18\\int_0^{\\pi/3}\\sin t\\,dt~.",
  "The value is ~18(1-\\cos(\\pi/3))=9~.");
ask("Exit · Merge two methods","Let ~L=\\lim_{n\\to\\infty}\\sum_{k=1}^n1/\\sqrt{9n^2+k^2}~. Write ~L=\\ln A~ and enter the exact expression for A by choosing it below.",
  a,start(4,1),"~(1+\\sqrt{10})/3~","Extract ~1/n~. Then use a hyperbolic substitution.",
  "The limit is ~\\int_0^1 dx/\\sqrt{9+x^2}~. Set ~x=3\\sinh u~. The radical cancels the derivative.",
  "The upper limit becomes ~\\sinh^{-1}(1/3)=\\ln((1+\\sqrt{10})/3)~. The lower limit is zero.",["~1+\\sqrt{10}~","~(1+\\sqrt{10})/3~","~\\sqrt{10}/3~"]);

export const fp2MixedIntegrationDeck=assemble(advancedLessons.find(l=>l.id==="fp2MixedIntegration")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Which part of an earlier calculation can save you the most work in a new problem?",
  objective:"Connect exact integrals, recurrences, geometry and bounds while justifying each choice of method.",
  success:"I can select a method without a topic cue and use an earlier result to check the next step.",
  codes:"9231 Further Pure Mathematics 2 · Integration · 2.4",
  homework:"Evaluate ~\\int_0^{\\ln2}\\cosh^2 x\\,dx~. For ~I_n=\\int_0^1x^n/(1+x)\\,dx~ find ~I_3~. Find the length of ~y=3\\cosh(x/3)~ from ~-3\\ln3~ to ~3\\ln3~.",
  examples,notes:[
    ["Substitution","Change the differential and the limits together."],
    ["Recurrence","State the base, the index range and the endpoint terms."],
    ["Geometry","Start from ~ds~. For a surface multiply by the circumference."],
    ["Bounds","Locate a sample relative to each strip before writing the inequality."],
    ["Limit","Factor out the width and check continuity across the interval."]
  ]
});
