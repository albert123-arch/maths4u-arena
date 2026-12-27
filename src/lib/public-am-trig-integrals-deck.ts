import {additionalLessons} from "./public-additional-lessons";
import type {AmTrigIntegralsModel} from "./public-am-trig-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTrigIntegralsModel>();
const sine="amSineIntegral",cosine="amCosineIntegral",sec="amSecIntegral",pair="amPairIntegral",fit="amTrigThroughPoint";
const start=(...v:number[])=>[...v,0];

section("Recover cosine from a sine gradient",undefined,9,[1,2,4],
  "All angles in this lesson are in radians. Since ~\\frac{\\mathrm d}{\\mathrm dx}\\cos x=-\\sin x~, an integral of sine needs a minus sign. Write ~u=ax+b~ with ~a\\ne0~. Then ~\\int w\\sin u\\,\\mathrm dx=-\\frac wa\\cos u+C~. Keep the angle unchanged. Trace a positive section of the sine wave below and watch the curve above rise.",
  ["Where the minus sign goes","To integrate ~10\\sin(5x)~, try ~A\\cos(5x)~. Differentiation gives multiplier ~-5A~. We need ~-5A=10~, so the family is ~-2\\cos(5x)+C~."]);
ask("Find a rising curve","Which full family has gradient ~\\sin x~ for every x?",sine,start(6,1,0),"~-\\cos x+C~",
  "At ~x=\\pi/2~ the gradient should be positive.","Cosine has derivative ~-\\sin x~. Multiplying it by −1 changes this to ~\\sin x~.",
  "Thus ~-\\cos x+C~ has the required derivative. The constant can be any real number.",
  ["~\\cos x+C~","~-\\cos x+C~","~-\\sin x+C~"]);
ask("Separate multiplier and starting height","Let ~F'(x)=6\\sin(2x)~ and write ~F(x)=A\\cos(2x)+2~. Find A, then ~F(0)~.",sine,start(0,2,2),[-3,-1],
  "The derivative of the inner angle contributes 2.","Differentiating gives ~-2A\\sin(2x)~. Match ~-2A=6~ to get ~A=-3~.",
  "Since ~\\cos0=1~, the starting height is ~-3+2=-1~.","ordered");
ask("Reverse a negative sine","When integrating ~-5\\sin(3x)~, what is the coefficient of ~\\cos(3x)~?",sine,start(2,3,0),"5/3",
  "The target and the derivative of cosine both contain a negative sign.","An integral ~A\\cos(3x)+C~ differentiates to ~-3A\\sin(3x)~.",
  "Solve ~-3A=-5~. We need the positive coefficient ~5/3~.");
ask("Read a shifted wave","Let ~F'(x)=4\\sin(2x+\\pi/6)~. Choose C = 0 in the integrated cosine form. Give the height and gradient at ~x=\\pi/6~, in order.",sine,start(2,4,0),[0,4],
  "Find the complete angle first.","The integral is ~-2\\cos(2x+\\pi/6)+C~. At the given input the angle is ~2(\\pi/6)+\\pi/6=\\pi/2~.",
  "With C = 0 the height is ~-2\\cos(\\pi/2)=0~. From the original gradient we get ~4\\sin(\\pi/2)=4~.","ordered");
ask("Account for a decreasing angle","Select every full family for ~\\int9\\sin(\\pi/2-3x)\\,\\mathrm dx~.",sine,start(0,5,0),"~3\\cos(\\pi/2-3x)+C~|~3\\sin(3x)+C~",
  "A negative inner rate can cancel the minus from cosine.","The inner derivative is −3, so the cosine coefficient is ~-9/(-3)=3~.",
  "Also ~\\cos(\\pi/2-3x)=\\sin(3x)~. Both expressions with positive coefficient 3 work.",
  ["~3\\cos(\\pi/2-3x)+C~","~-3\\cos(\\pi/2-3x)+C~","~3\\sin(3x)+C~"]);

section("Recover sine from a cosine gradient",undefined,10,[6,7,9,10],
  "Since ~\\frac{\\mathrm d}{\\mathrm dx}\\sin(ax+b)=a\\cos(ax+b)~, use ~\\int w\\cos(ax+b)\\,\\mathrm dx=\\frac wa\\sin(ax+b)+C~ for non-zero a. The shift b affects the angle at a given input. The coefficient depends on the signed rate a. Check both on the graph.",
  ["A phase shift","Integrate ~12\\cos(3x+\\pi/3)~. The angle has rate 3, so use ~4\\sin(3x+\\pi/3)+C~. At zero the height is ~4\\sin(\\pi/3)+C=2\\sqrt3+C~."]);
ask("Check a horizontal tangent","Let ~F'(x)=\\cos x~ with ~F(0)=0~. Give ~F(-\\pi/2)~ and ~F'(-\\pi/2)~ in order.",cosine,start(-6,1,0),[-1,0],
  "First find the constant in the sine family.","We get ~F(x)=\\sin x+C~. The given point makes ~C=0~.",
  "The sine at ~-\\pi/2~ is −1 and the cosine is 0. The curve is horizontal there.","ordered");
ask("Track a faster inner angle","Write the integral of ~8\\cos(4x)~ as ~A\\sin(4x)+C~. For C = 0, give A followed by the gradient at ~x=\\pi/4~.",cosine,start(3,2,0),[2,-8],
  "The gradient comes from the original cosine.","Matching ~4A=8~ gives ~A=2~.",
  "At ~x=\\pi/4~ the angle is ~\\pi~. The gradient is ~8\\cos\\pi=-8~, even though the height is zero.","ordered");
ask("Locate the new angle zero","For ~\\int-7\\cos(2x-\\pi/3)\\,\\mathrm dx~, give the sine coefficient. Then give the number r such that the inside angle is zero at ~x=r\\pi~.",cosine,start(2,3,0),["-7/2","1/6"],
  "The shift and the rate play different roles.","Divide −7 by the angle rate 2 to get ~-7/2~. The family is ~-\\tfrac72\\sin(2x-\\pi/3)+C~.",
  "Set ~2x-\\pi/3=0~. This gives ~x=\\pi/6~, so ~r=1/6~.","ordered");
ask("Check two equivalent sine forms","Which expressions give the full family of integrals of ~3\\cos(\\pi-x)~? Select all that apply.",cosine,start(0,4,0),"~-3\\sin(\\pi-x)+C~|~-3\\sin x+C~",
  "Use the derivative of the angle or simplify the cosine before integrating.","The inner rate is −1. This gives ~-3\\sin(\\pi-x)+C~.",
  "As ~\\sin(\\pi-x)=\\sin x~, the expression ~-3\\sin x+C~ works too. Its derivative is ~-3\\cos x=3\\cos(\\pi-x)~.",
  ["~3\\sin(\\pi-x)+C~","~-3\\sin(\\pi-x)+C~","~-3\\sin x+C~"]);
ask("Compare opposite peaks","If ~F'(x)=2\\cos(3x+\\pi/2)~, find ~F(\\pi/3)-F(0)~ exactly.",cosine,start(4,5,0),"-4/3",
  "Move from an angle of ~\\pi/2~ to one of ~3\\pi/2~.","The family is ~\\tfrac23\\sin(3x+\\pi/2)+C~. The sine changes from 1 to −1.",
  "The constant cancels, leaving ~\\tfrac23(-1-1)=-4/3~.");

section("Recognise the derivative of tangent",undefined,11,[11,12,14,15],
  "The secant of u is ~1/\\cos u~. For ~a\\ne0~, integrate ~w\\sec^2(ax+b)~ to obtain ~\\frac wa\\tan(ax+b)+C~. Work on one interval where the cosine is non-zero. A vertical guide marks each break. To find the breaks solve ~ax+b=\\pi/2+k\\pi~ for integer k.",
  ["A first excluded input","The integral of ~15\\sec^2(5x)~ is ~3\\tan(5x)+C~ between consecutive breaks. Moving right from zero, the first break occurs when ~5x=\\pi/2~, giving ~x=\\pi/10~."]);
ask("Name the correct family","For ~-\\pi/2<x<\\pi/2~, which family has derivative ~1/\\cos^2x~?",sec,start(3,1,0),"~\\tan x+C~",
  "Recognise the squared reciprocal.","The derivative of tangent is ~\\sec^2x=1/\\cos^2x~.",
  "Therefore ~\\tan x+C~ works across this interval. At its endpoints cosine is zero.",
  ["~\\sec x+C~","~-\\tan x+C~","~\\tan x+C~"]);
ask("Find a coefficient and a boundary","For ~\\int6\\sec^2(2x)\\,\\mathrm dx~, give the tangent coefficient. The first positive excluded input is ~r\\pi~. Give r second.",sec,start(3,2,0),[3,"1/4"],
  "Track the inner angle from zero to ~\\pi/2~.","Dividing by 2 gives the family ~3\\tan(2x)+C~ on each branch.",
  "At the first positive break ~2x=\\pi/2~, so ~x=\\pi/4~. Thus ~r=1/4~.","ordered");
ask("Check the branch to the left","Let ~F'(x)=-3\\sec^2(\\pi/4-x)~ on the branch containing 0. Give the coefficient of ~\\tan(\\pi/4-x)~ and the number r for the left boundary ~x=r\\pi~.",sec,start(0,3,0),[3,"-1/4"],
  "Decreasing x increases the angle.","The signed rate is −1, so ~-3/(-1)=3~. Use ~3\\tan(\\pi/4-x)+C~.",
  "Moving left from zero, solve ~\\pi/4-x=\\pi/2~. This gives ~x=-\\pi/4~, with ~r=-1/4~.","ordered");
ask("Identify every missing input","For ~2\\sec^2(x+\\pi/6)~ with ~-\\pi\\le x\\le\\pi~, select every excluded input.",sec,start(4,4,0),"~-2\\pi/3~|~\\pi/3~",
  "Cosine must vanish at the shifted angle.","The breaks satisfy ~x=\\pi/2-\\pi/6+k\\pi=\\pi/3+k\\pi~.",
  "The choices ~k=-1~ and ~k=0~ give ~-2\\pi/3~ and ~\\pi/3~. Only these two are in the required interval.",
  ["~-2\\pi/3~","~-\\pi/3~","~\\pi/3~","~2\\pi/3~"]);
ask("Test a comparison across zero","Suppose ~F'(x)=4\\sec^2(2x-\\pi/2)~ wherever defined. Does the derivative fix the value of ~F(\\pi/4)-F(-\\pi/4)~?",sec,start(0,5,0),"No. There is a break at zero.",
  "Inspect the whole interval between the inputs.","We obtain ~2\\tan(2x-\\pi/2)+C~ on each branch. At zero the cosine of the angle vanishes.",
  "The two tangent values happen to be zero. The constants on the two branches can differ, so the height difference is not fixed.",
  ["Yes. The difference is zero.","Yes. The difference is 4.","No. There is a break at zero."]);

section("Match both wave coefficients",undefined,12,[16,17,18,20],
  "Write the trial as ~F(x)=K\\cos(ax)+J\\sin(ax)+C~. Its derivative is ~aJ\\cos(ax)-aK\\sin(ax)~. Read each pair in cosine, sine order. The ring marks the target derivative. The moving dot uses your trial. Adjust K and J separately, then explain the change in each coordinate.",
  ["Two terms, one constant","Integrate ~10\\cos(2x)-6\\sin(2x)~. Solve ~2J=10~ and ~-2K=-6~. The result is ~3\\cos(2x)+5\\sin(2x)+C~. One arbitrary constant covers the whole sum."]);
ask("Reverse the coefficient order","Integrate ~2\\cos x+3\\sin x~ as ~K\\cos x+J\\sin x+C~. Give K then J.",pair,start(0,0,1),[-3,2],
  "The derivative of cosine supplies the sine term.","We need ~-K=3~ for sine and ~J=2~ for cosine.",
  "The integral is ~-3\\cos x+2\\sin x+C~. The requested pair is −3, 2.","ordered");
ask("Include a shared rate","If ~F'(x)=8\\cos(2x)-6\\sin(2x)~, find the coefficients of ~\\cos(2x)~ and ~\\sin(2x)~ in F, in that order.",pair,start(3,0,2),[3,4],
  "Both terms have the same inner rate.","Match ~-2K=-6~ and ~2J=8~. This gives ~K=3~ and ~J=4~.",
  "Check ~3\\cos(2x)+4\\sin(2x)+C~ by differentiation. The two multipliers are −6 for sine and 8 for cosine.","ordered");
ask("Correct one sign","The target gradient is ~-6\\cos(3x)+9\\sin(3x)~. A trial is ~3\\cos(3x)-2\\sin(3x)+C~. Which change corrects the trial?",pair,start(3,-2,3),"Change the cosine coefficient to −3.",
  "Differentiate each term of the proposed answer separately.","The trial gives ~-9\\sin(3x)-6\\cos(3x)~. Its sine contribution has the wrong sign.",
  "Changing the cosine coefficient from 3 to −3 restores ~+9\\sin(3x)~. Keep the sine coefficient −2.",
  ["Change the sine coefficient to 2.","Change the cosine coefficient to −3.","Change C to 9."]);
ask("Use a pair without fitting C","Given ~F'(x)=-2\\cos(2x)+4\\sin(2x)~, find the increase ~F(\\pi/2)-F(0)~.",pair,start(0,-1,4),4,
  "At each input the sine term in the antiderivative is zero.","Integrate to obtain ~-2\\cos(2x)-\\sin(2x)+C~. The multiplier of cosine is ~-4/2=-2~.",
  "The heights are ~2+C~ at ~\\pi/2~ and ~-2+C~ at zero. Their difference is 4.");
ask("Distinguish the two coordinate pairs","If ~F'(x)=-4\\cos x-5\\sin x~ and ~F(0)=5~, give ~F(\\pi/2)~ and ~F'(\\pi/2)~ in order.",pair,start(0,0,5),[-4,-5],
  "The height comes from F. The slope comes from the given expression.","The family is ~5\\cos x-4\\sin x+C~. At zero the height is ~5+C~, so ~C=0~.",
  "At ~\\pi/2~ only the sine contributions remain. They are −4 for height and −5 for gradient.","ordered");
ask("Recover an offset in a wave sum","A curve has gradient ~3\\cos(3x)+6\\sin(3x)~ and height 2 at zero. In the integrated sine and cosine form, give C then the height at ~x=-\\pi/6~.",pair,start(0,0,6),[4,3],
  "Find both coefficients before using the point at zero.","The family is ~-2\\cos(3x)+\\sin(3x)+C~. The point gives ~-2+C=2~, so ~C=4~.",
  "The new angle is ~-\\pi/2~. The height is ~0-1+4=3~.","ordered");

section("Fit a particular wave",undefined,12,[22,24,25],
  "A prescribed point fixes C on its continuous interval. Substitute the exact angle first. Use values such as ~\\sin(\\pi/2)=1~ and ~\\tan(\\pi/4)=1~. On the graph the ring marks the given point. Translate the curve through it and predict the other height before revealing the readings.",
  ["Shift the midline","Suppose ~F'(x)=5\\cos x~ and ~F(\\pi/2)=2~. Then ~F(x)=5\\sin x+C~ and ~5+C=2~, so ~C=-3~. At ~x=\\pi~ the sine is zero and the height is −3."]);
ask("Join opposite ends of a half wave","Suppose ~F'(x)=4\\sin(2x)~ and ~F(0)=1~. Give the constant in the cosine form, then ~F(\\pi/2)~.",fit,start(0,1),[3,5],
  "Use cosine at angles 0 and ~\\pi~.","Integrating gives ~-2\\cos(2x)+C~. At zero we have ~-2+C=1~, giving ~C=3~.",
  "The other height is ~-2\\cos\\pi+3=5~.","ordered");
ask("Find a height to the left","Let ~F'(x)=-6\\cos(3x)~ with ~F(\\pi/6)=-1~. Find ~F(0)~.",fit,start(0,2),1,
  "The initial angle in the condition is ~\\pi/2~.","We have ~F(x)=-2\\sin(3x)+C~. The given point implies ~-2+C=-1~.",
  "This fixes ~C=1~. At zero the sine is zero, leaving height 1.");
ask("Fit a shifted tangent","On ~-3\\pi/4<x<\\pi/4~, let ~F'(x)=3\\sec^2(x+\\pi/4)~ and ~F(0)=5~. Find ~F(-\\pi/4)~.",fit,start(0,3),2,
  "Both inputs are on the same branch.","The family is ~3\\tan(x+\\pi/4)+C~. Using ~\\tan(\\pi/4)=1~ gives ~3+C=5~, so ~C=2~.",
  "At ~-\\pi/4~ the angle becomes zero. Therefore ~F(-\\pi/4)=2~.");
ask("Move a falling angle to zero","If ~F'(x)=6\\sin(\\pi/2-2x)~ and ~F(0)=-2~, give C in the shifted cosine form and the height at ~\\pi/4~.",fit,start(0,4),[-2,1],
  "Remember both minus signs.","The coefficient is ~-6/(-2)=3~, giving ~F(x)=3\\cos(\\pi/2-2x)+C~. At zero the cosine vanishes, so ~C=-2~.",
  "At ~\\pi/4~ the angle is zero. The height is ~3-2=1~.","ordered");
ask("Check the gradient and the point","Which curve has gradient ~4\\cos(2x-\\pi/2)~ and passes through ~(\\pi/4,-1)~?",fit,start(0,5),"~2\\sin(2x-\\pi/2)-1~",
  "Eliminate wrong multipliers before using the point.","The sine term needs coefficient 2 because the inner rate is 2.",
  "At ~\\pi/4~ the angle is zero, so ~C=-1~. The resulting expression is ~2\\sin(2x-\\pi/2)-1~.",
  ["~4\\sin(2x-\\pi/2)-1~","~2\\sin(2x-\\pi/2)-1~","~2\\sin(2x-\\pi/2)+1~"]);
ask("Follow a descending tangent curve","On ~-\\pi/4<x<3\\pi/4~, let ~F'(x)=-2\\sec^2(\\pi/4-x)~ with ~F(0)=-1~. Find ~F(\\pi/4)~.",fit,start(0,6),-3,
  "The derivative is negative throughout the given interval.","Integration gives ~2\\tan(\\pi/4-x)+C~. At zero the tangent is 1. Therefore ~2+C=-1~, so ~C=-3~.",
  "The angle at ~x=\\pi/4~ is zero. We obtain −3, a decrease from −1.");

section("Exit check",undefined,6,[28,29,30],
  "Keep the full angle, including any shift. Divide by the signed rate, check the cosine derivative sign and include C. A secant squared term also needs a branch check.",
  ["Reverse and verify","The integral of ~-8\\cos(\\pi/3-4x)~ is ~2\\sin(\\pi/3-4x)+C~. The signed inner factor −4 restores the required −8."]);
ask("Recover a cosine with two negative factors","For ~\\int-12\\sin(\\pi/3-4x)\\,\\mathrm dx~, find the coefficient of ~\\cos(\\pi/3-4x)~.",sine,start(1,6,0),-3,
  "Differentiate the proposed cosine first.","Its derivative is ~4\\sin(\\pi/3-4x)~ because ~-1\\times(-4)=4~.",
  "We need ~4A=-12~. The family is ~-3\\cos(\\pi/3-4x)+C~.");
ask("Keep the shift when finding a break","For ~5\\sec^2(3x+\\pi/4)~, give the multiplier of tangent in its integral, then the fraction r for the first positive break ~r\\pi~.",sec,start(0,6,0),["5/3","1/12"],
  "At the break the inner angle first reaches ~\\pi/2~.","The family is ~\\tfrac53\\tan(3x+\\pi/4)+C~ on each continuous branch.",
  "Solving ~3x+\\pi/4=\\pi/2~ gives ~x=\\pi/12~, so ~r=1/12~.","ordered");
ask("Complete the last height check","Suppose ~F'(x)=9\\cos(3x+\\pi)~ and ~F(0)=2~. Give C in the shifted sine form and the height at ~\\pi/6~.",fit,start(0,7),[2,-1],
  "The starting angle is ~\\pi~ and the final angle is ~3\\pi/2~.","Integrate to obtain ~3\\sin(3x+\\pi)+C~. Since ~\\sin\\pi=0~, we have ~C=2~.",
  "At ~x=\\pi/6~ the sine is −1. Hence ~F(\\pi/6)=-3+2=-1~.","ordered");

export const amTrigIntegralsDeck=assemble(additionalLessons[107],groups,cards,{model:sine,seed:start(6,1,0)},{
  hook:"At the peak of a sine gradient the original curve is rising fastest. Which wave has that tangent?",
  objective:"Integrate sine, cosine and secant squared of linear angles in radians, then fit exact point conditions on valid intervals.",
  success:"I can explain the sign of each multiplier, match two wave terms, find breaks and check heights with exact angles.",
  codes:"0606 · 14.12 · Trigonometric integrals",
  homework:"Integrate ~7\\sin(2x-\\pi/3)~. Find the full family and first positive excluded input for ~12\\sec^2(4x+\\pi/6)~. If ~F'(x)=6\\cos(2x)+4\\sin(2x)~ and ~F(0)=1~, calculate ~F(\\pi/4)~.",
  examples,notes:[
    ["Radians","Keep the inner angle unchanged and divide by its signed rate."],
    ["Sine","Its integral uses negative cosine before division by the rate."],
    ["Cosine","Its integral uses positive sine before division by the rate."],
    ["Secant squared","Use tangent on an interval where the cosine stays non-zero."],
    ["Curve","Add one arbitrary constant on the chosen interval, then fit the point."]
  ]
});
