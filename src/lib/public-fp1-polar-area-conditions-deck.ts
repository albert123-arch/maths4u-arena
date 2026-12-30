import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarConditionsModel} from "./public-fp1-polar-area-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarConditionsModel>();
const a="fp1PolarBisect",b="fp1PolarTargetScale",c="fp1PolarExponential",d="fp1PolarVariable",e="fp1PolarPartial";
const start=(...v:number[])=>[...v,0];

section("Divide an area by a ray",undefined,10,[1,2,4],
  "Measure swept area from the original lower angle up to a variable angle t. For a fraction p solve ~A(t)=pA(b)~ and check the interval.",
  ["Half of a spiral sector","For ~r=2\\theta~ from zero to 3 radians the area up to t is ~2t^3/3~. The total is 18, so a bisector satisfies ~2t^3/3=9~. The valid angle is ~t=\\sqrt[3]{27/2}~. At the angular midpoint only one eighth of the area has been swept."]);
ask("Measure at the angular midpoint","For ~r=\\theta~ on ~[0,2]~, what fraction of the total area lies between zero and 1 radian?",
  a,start(5,0),"1/8","First express the area as a function of the upper limit.",
  "The area up to t is ~\\tfrac12\\int_0^t\\theta^2\\,d\\theta=t^3/6~.",
  "The ratio is ~A(1)/A(2)=1/8~.");
ask("Find the bisecting ray","For ~r=\\theta~ from zero to 2 radians, give the angle dividing the area equally to three decimal places.",
  a,start(8,0),"1.587","Use half of the total area.",
  "Solving ~t^3/6=\\tfrac12(8/6)~ gives ~t^3=4~.",
  "The root in the interval is ~1.587401\\ldots~, giving 1.587 radians.","precision");
ask("A new power law","For ~r=\\sqrt{2\\theta}~ from zero to 2 radians, the angle t bisects the area. Find ~t^2~.",
  a,start(7,1),2,"Squaring the radius removes the square root.",
  "Here ~A(t)=\\int_0^t\\theta\\,d\\theta=t^2/2~ and ~A(2)=2~.",
  "Setting ~t^2/2=1~ gives ~t^2=2~.");
ask("A prescribed ratio","For ~r=\\sqrt{2\\theta}~ on ~[0,2]~, the ray at t divides the area in the ratio ~9:16~, smaller piece first. Find t in radians.",
  a,start(6,1),"6/5","The first piece is nine parts out of 25.",
  "Use ~t^2/2=(9/25)(2)~, so ~t^2=36/25~.",
  "Only the positive root ~6/5~ is in the interval.");
ask("Start away from the pole","For ~r=\\theta~ on ~[1,3]~, a ray at t divides the swept area equally. Find ~t^3~.",
  a,start(9,0),14,"Subtract the initial contribution at 1.",
  "Equating areas gives ~t^3-1=27-t^3~ after multiplying by 6.",
  "Thus ~2t^3=28~, so ~t^3=14~.");

section("Recover a positive scale",undefined,10,[6,7,9,10],
  "If ~r=af(\\theta)~ with ~a>0~, fixed angular bounds give ~A(a)=a^2A(1)~. Check that the bounds do stay fixed before using this shortcut.",
  ["A scale fixed by one petal","For ~r=a\\sin2\\theta~ the first petal runs from zero to ~\\pi/2~ for every positive a. Its area is ~\\tfrac12 a^2(\\pi/4)=a^2\\pi/8~. A target of ~9\\pi/2~ gives ~a^2=36~, so ~a=6~."]);
ask("Match a target","For ~r=a\\sqrt{1+\\cos\\theta}~ on ~[0,\\pi]~, the area is ~2\\pi~. Find positive a.",
  b,start(4,0),2,"The cosine integrates to zero over these limits.",
  "The equation is ~\\tfrac12a^2[\\theta+\\sin\\theta]_0^\\pi=2\\pi~.",
  "So ~a^2=4~ and ~a=2~.");
ask("Square a bracket","For ~r=a(1+\\cos\\theta)~ on ~[0,\\pi]~, the area is ~27\\pi/4~. Find positive a.",
  b,start(6,1),3,"Use the integral of cosine squared over a half turn.",
  "The integral of ~1+2\\cos\\theta+\\cos^2\\theta~ is ~3\\pi/2~ over this interval.",
  "Thus ~3\\pi a^2/4=27\\pi/4~ and ~a=3~.");
ask("A fractional change of size","Two cardioids have equations ~r=a(1+\\cos\\theta)~ and ~r=b(1+\\cos\\theta)~ with positive scales. Their full areas have ratio ~9:25~ in that order. Find ~a/b~.",
  b,start(3,1),"3/5","The shape factors cancel.",
  "The ratio of the areas is ~a^2/b^2~.",
  "Taking the positive square root gives ~a/b=3/5~.");
ask("Recover a scale from a difference","Between ~r=a\\sqrt{1+\\cos\\theta}~ and ~r=2\\sqrt{1+\\cos\\theta}~ on ~[0,\\pi]~, the area is ~6\\pi~ and ~a>2~. Find a.",
  b,start(5,0),4,"Use the same angular interval for both areas.",
  "The difference is ~\\pi(a^2-4)/2=6\\pi~.",
  "Then ~a^2=16~. The required scale is 4.");
ask("Check whether the shortcut applies","For ~r=a\\cos\\theta~ outside ~r=2~, with ~a>2~, why can the shaded area fail to scale as ~a^2~?",
  b,start(8,0),"The crossing angle changes with a","Locate the upper crossing.",
  "At a crossing, ~\\cos\\theta=2/a~.",
  "As a changes, both the limits and the relative size of the excluded disc change.",["The radius must be constant","Cosine cannot be integrated","The crossing angle changes with a","The factor one half changes"]);

section("Integrate by parts",undefined,11,[11,12,14,15],
  "When squaring the radius gives an angle times an exponential, differentiate the angle and integrate the exponential. Keep the lower endpoint contribution.",
  ["A growing boundary","For ~r^2=4\\theta e^\\theta~ from zero to 2, integrate ~2\\theta e^\\theta~. Integration by parts gives ~2\\theta e^\\theta-2e^\\theta~. Its endpoint values are ~2e^2~ and ~-2~, so the area is ~2e^2+2~."]);
ask("A vanishing endpoint term","For ~r^2=2\\theta e^\\theta~, find the area from zero to 1 radian.",
  c,start(5,0),1,"An antiderivative can be zero at the upper limit.",
  "Integration by parts gives ~F(\\theta)=(\\theta-1)e^\\theta~.",
  "Then ~F(1)-F(0)=0-(-1)=1~.");
ask("Reverse the exponent","For ~r^2=2\\theta e^{-\\theta}~ between zero and 1 radian, the area is ~1-b/e~ with integer b. Find b.",
  c,start(5,1),2,"The primitive of the exponential carries a minus sign.",
  "Integrate by parts to get ~-(\\theta+1)e^{-\\theta}~.",
  "At the limits this gives ~-2/e+1~, so ~b=2~.");
ask("Keep two non-zero limits","For ~r^2=2\\theta e^{-\\theta}~, calculate the area from 1 to 2 radians to three decimal places.",
  c,start(8,1),"0.330","Use the primitive at both endpoints.",
  "The value is ~[-(\\theta+1)e^{-\\theta}]_1^2=2/e-3/e^2~.",
  "This is ~0.329753\\ldots~, which rounds to 0.330.","precision");
ask("Twice the growth rate","For ~r^2=2\\theta e^{2\\theta}~ on ~[0,1]~, the area is ~a(e^2+1)~ where a is rational. Give a.",
  c,start(4,0),"1/4","Integrating the exponential introduces a half each time.",
  "A primitive of ~\\theta e^{2\\theta}~ is ~\\tfrac14(2\\theta-1)e^{2\\theta}~.",
  "Subtracting its endpoint values gives ~(e^2+1)/4~.");
ask("Use a logarithmic limit","For ~r^2=2\\theta e^\\theta~ from zero to ~\\ln2~, the area is ~a\\ln2+b~ for integers a and b. Enter ~a,b~.",
  c,start(3,0),[2,-1],"At the upper limit the exponential equals two.",
  "Apply ~[(\\theta-1)e^\\theta]_0^{\\ln2}~.",
  "This gives ~2(\\ln2-1)+1=2\\ln2-1~.","ordered");

section("Substitute before solving",undefined,10,[16,17,19],
  "When a sine accompanies a function of cosine, change variables and transform both limits. Use the sign of the area to check the direction.",
  ["A rational primitive","For ~r^2=12\\sin\\theta/(3+\\cos\\theta)^2~ from zero to π, put ~u=3+\\cos\\theta~. The area is ~-6\\int_4^2u^{-2}\\,du=6[1/u]_4^2=3/2~. The minus from the differential cancels the one from integration."]);
ask("Transform the limits","For ~u=2+\\cos\\theta~, as the angle increases from zero to ~\\pi/2~, give the start and end values of u in order.",
  d,start(3,0),[3,2],"Keep the orientation of the sweep.",
  "At zero the cosine is one. At ~\\pi/2~ it is zero.",
  "The new limits are 3 and 2.","ordered");
ask("The first quadrant","For ~r^2=8\\sin\\theta/(2+\\cos\\theta)^2~, find the area from zero to ~\\pi/2~.",
  d,start(3,0),"2/3","Use the decreasing variable ~u=2+\\cos\\theta~.",
  "The area becomes ~-4\\int_3^2u^{-2}\\,du~.",
  "Thus ~A=4(1/2-1/3)=2/3~.");
ask("The full upper sweep","Find the area for ~r^2=8\\sin\\theta/(2+\\cos\\theta)^2~ between zero and π.",
  d,start(6,0),"8/3","At π the denominator bracket equals one.",
  "With ~u=2+\\cos\\theta~ the area is ~4[1/u]_3^1~.",
  "The value is ~4(1-1/3)=8/3~.");
ask("Divide the upper sweep equally","For ~r^2=8\\sin\\theta/(2+\\cos\\theta)^2~ on ~[0,\\pi]~, a ray at ~k\\pi~ halves the area. Find k.",
  d,start(4,0),"2/3","The target is half of ~8/3~.",
  "Solve ~4(1/(2+\\cos t)-1/3)=4/3~ to get ~2+\\cos t=3/2~.",
  "Thus ~\\cos t=-1/2~ and the required angle is ~2\\pi/3~.");
ask("A reversed bracket","For ~r^2=8\\sin\\theta/(2-\\cos\\theta)^2~ from zero to ~\\pi/2~, calculate the area.",
  d,start(3,1),2,"The substitution now has a positive differential.",
  "Set ~u=2-\\cos\\theta~ so the integral is ~4\\int_1^2u^{-2}\\,du~.",
  "The area is ~4(1-1/2)=2~.");

section("Split the new denominator",undefined,12,[21,22,24,26],
  "With ~u=\\cos\\theta~, the factor ~\\sin\\theta~ is absorbed by the differential. Factor the new denominator and check the signs in the logarithms.",
  ["A symmetric product","For ~r^2=8\\sin\\theta/(4-\\cos^2\\theta)~ over ~[0,\\pi/2]~, the area is ~4\\int_0^1du/(4-u^2)~. Split the integrand into ~1/(2-u)+1/(2+u)~. A primitive is ~\\ln((2+u)/(2-u))~, giving area ~\\ln3~."]);
ask("Find a repeated numerator","Suppose ~6/(4-u^2)=A/(2-u)+A/(2+u)~. Find A.",
  e,start(1,0),"3/2","Multiply through by both factors.",
  "The right numerator simplifies to ~A(2+u)+A(2-u)=4A~.",
  "Hence ~4A=6~, giving ~A=3/2~.");
ask("Select the correct primitive","Which expression differentiates to ~1/(2-u)+1/(2+u)~ on ~[-1,1]~?",
  e,start(2,0),"~\\ln((2+u)/(2-u))~","The inner derivative in the first fraction is negative.",
  "A primitive of ~1/(2-u)~ is ~-\\ln(2-u)~.",
  "Add ~\\ln(2+u)~ and combine the logarithms as a quotient.",["~\\ln(4-u^2)~","~\\ln((2+u)/(2-u))~","~\\ln((2-u)/(2+u))~","~1/(4-u^2)~"]);
ask("Find the log coefficient","For ~r^2=12\\sin\\theta/(4-\\cos^2\\theta)~ over ~[0,\\pi/2]~, the area is ~k\\ln3~. Give k.",
  e,start(3,0),"3/2","Reverse the new limits to integrate from zero to one.",
  "The area is ~6\\int_0^1du/(4-u^2)~.",
  "This gives ~\\tfrac32[\\ln((2+u)/(2-u))]_0^1=\\tfrac32\\ln3~.");
ask("Check a full area","For ~r^2=12\\sin\\theta/(4-\\cos^2\\theta)~, find the area over ~[0,\\pi]~ to three decimal places.",
  e,start(6,0),"3.296","Reflection in the vertical axis preserves the sine and cosine squared.",
  "Both halves contribute ~\\tfrac32\\ln3~.",
  "The area is ~3\\ln3=3.295836\\ldots~, giving 3.296.","precision");
ask("Change the factors","For ~r^2=12\\sin\\theta/(9-\\cos^2\\theta)~ from zero to ~\\pi/2~, the area is ~\\ln b~. Find b.",
  e,start(3,1),2,"Factor the denominator using 3.",
  "The transformed integral is ~6\\int_0^1du/(9-u^2)~.",
  "This gives ~[\\ln((3+u)/(3-u))]_0^1=\\ln2~.");
ask("Set a log target","For ~r^2=12\\sin\\theta/(4-\\cos^2\\theta)~, the area from zero to t is ~\\tfrac32\\ln(9/5)~, where ~0<t<\\pi~. Find ~\\cos t~.",
  e,start(2,0),"1/2","Write the integral with limits ~\\cos t~ and one.",
  "With ~c=\\cos t~, the area equals ~\\tfrac32\\ln(3(2-c)/(2+c))~.",
  "Equating arguments gives ~15(2-c)=9(2+c)~, so ~c=1/2~.");
ask("Rule out a singularity","For ~a>0~, which condition ensures that ~a^2-\\cos^2\\theta~ is strictly positive throughout ~[0,\\pi]~?",
  e,start(6,1),"~a>1~","Use the largest possible squared cosine.",
  "The least denominator is ~a^2-1~ at either endpoint.",
  "Strict positivity gives ~a^2>1~. Since a is positive, this requires ~a>1~.",["~a>0~","~a\\ge1~","~a>1~","~a<1~"]);

section("Exit check",undefined,7,[28,29,30],
  "Choose a method from the squared radius. Use the original limits to verify each value obtained from the area equation.",
  ["Two checks on a target","For ~r=a\\sqrt{\\sin\\theta}~ on ~[0,\\pi]~, the area is ~\\tfrac12 a^2[-\\cos\\theta]_0^\\pi=a^2~. If the target is 9, only ~a=3~ gives a non-negative radius throughout. Reflection confirms the first quadrant contributes ~9/2~."]);
ask("Exit · an area fraction","For ~r=\\sqrt{6\\theta}~ between zero and 3 radians, what angle in radians encloses the first ninth of the area?",
  a,start(4,1),1,"The cumulative area is proportional to the square of the angle.",
  "The required ratio is ~t^2/9=1/9~.",
  "Thus ~t^2=1~ and ~t=1~ lies in the interval.");
ask("Exit · a decay constant","For ~r^2=8\\theta e^{-\\theta}~ between zero and 1 radian, express the area as ~a+b/e~ with integer coefficients. Give ~a,b~.",
  c,start(5,1),[4,-8],"Keep the factor one half.",
  "The primitive is ~-4(\\theta+1)e^{-\\theta}~.",
  "Subtracting the value at zero gives ~4-8/e~.","ordered");
ask("Exit · recover a numerator","For ~r^2=k\\sin\\theta/(2+\\cos\\theta)^2~ between zero and π the area is 5. Find k.",
  d,start(3,0),15,"The area is linear in k.",
  "Put ~u=2+\\cos\\theta~. The area becomes ~\\tfrac{k}{2}[1/u]_3^1=k/3~.",
  "Hence ~k/3=5~ and ~k=15~.");

export const fp1PolarConditionsDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarConditions")!,groups,cards,{model:a,seed:start(5,0)},{
  hook:"A ray sweeps along a spiral whose radius increases steadily. Is a turn through half the angle enough to sweep out half the area?",
  objective:"Recover unknown angles and parameters by building an area equation and choosing an integration method.",
  success:"I can justify a root by its interval, keep the lower limit in integration by parts and check a substitution using the sign of the area.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Advanced area problems",
  homework:"For ~r=3\\theta~ on ~[1,5]~, find the ray bisecting the area. For ~r^2=6\\theta e^{2\\theta}~, calculate the area over ~[0,1]~. For ~r^2=16\\sin\\theta/(9-\\cos^2\\theta)~, use partial fractions to find the area over ~[0,\\pi]~.",
  examples,notes:[
    ["Inverse area","Solve ~A(t)=pA(b)~ with t in the original interval."],
    ["Scale","Fixed limits and a radial multiplier a give an area multiplier ~a^2~."],
    ["Parts","Use ~\\int u\\,dv=uv-\\int v\\,du~ and evaluate both endpoints."],
    ["Substitution","If ~u=\\cos\\theta~, remember ~du=-\\sin\\theta\\,d\\theta~."],
    ["Logs","Check the signs of both factors before combining logarithms."]
  ]
});
