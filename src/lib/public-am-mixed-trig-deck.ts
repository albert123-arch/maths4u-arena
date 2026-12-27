import {additionalLessons} from "./public-additional-lessons";
import type {AmMixedTrigModel} from "./public-am-mixed-trig-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMixedTrigModel>();
const plot="amRatioParabola",two="amIdentityOverlay",pair="amPartnerQuadratic",holes="amDomainHoles",mix="amMixedInput";
const start=(i:number,j:number,right=0,rad=0)=>[i,j,right,0,rad,0];
const angle=(i:number,k:number,h:number,right=0,rad=0)=>[i,k,h,right,0,rad,0];

section("Solve for a ratio first",undefined,10,[1,2,3,5],
  "Replace the repeated ratio by t. Solve the quadratic, then ask whether each root can be a value of that ratio. A single value of t may give several angles.",
  ["A root outside the strip","Solve ~3\\cos^2x-7\\cos x+2=0~ on ~0^\\circ\\le x<360^\\circ~. Put ~t=\\cos x~. Factor as ~(3t-1)(t-2)=0~. Reject 2 because cosine cannot exceed 1. From ~t=1/3~ get ~x=70.53^\\circ,289.47^\\circ~ to two decimal places."]);
ask("Two possible heights","A sensor records ~4\\sin^2x~. At which angles in degrees does it read 1 for ~0^\\circ\\le x<360^\\circ~?",plot,start(0,0),[30,150,210,330],
  "A positive square can come from either sign.","Solve ~4t^2-1=0~ with ~t=\\sin x~. The two heights are ~1/2~ and ~-1/2~.",
  "The upper pair gives 30° and 150°. The lower pair gives 210° and 330°.");
ask("One root at the edge","Solve ~2\\cos^2x+\\cos x-1=0~ on ~0\\le x<2\\pi~. Enter the coefficients k in ~x=k\\pi~.",plot,start(1,1,0,1),["1/3",1,"5/3"],
  "Use a quadratic with leading coefficient 2.","Write ~t=\\cos x~. Then ~(2t-1)(t+1)=0~, giving ~1/2~ and −1.",
  "The first value gives ~\\pi/3,5\\pi/3~. The second gives only π. The coefficients are ~1/3,1,5/3~.");
ask("An impossible height","Solve ~2\\sin^2x-5\\sin x+2=0~ in degrees on ~0^\\circ\\le x<360^\\circ~.",plot,start(0,2),[30,150],
  "Test each factor against the range of sine.","For ~t=\\sin x~ we have ~(2t-1)(t-2)=0~. The root 2 is impossible.",
  "Sine is ~1/2~ at 30° and 150°. Both fit the given interval.");
ask("A repeated factor","For ~0^\\circ\\le x<360^\\circ~, how many distinct ratio values ~t=\\cos x~ and how many distinct angles solve ~4\\cos^2x-4\\cos x+1=0~? Enter the counts in that order.",plot,start(1,3),[1,2],
  "A repeated root still represents just one height or horizontal coordinate.","The polynomial is ~(2t-1)^2~. It gives one value, ~t=1/2~.",
  "Cosine takes this value at 60° and 300°. The counts are 1 and 2.","ordered");
ask("Why is the graph clear of zero?","Why does ~1+\\sin^2x=0~ have no real solution on ~0^\\circ\\le x<360^\\circ~?",plot,start(0,7),"The left side is at least 1.",
  "Can the square of a real number be negative?","For every real angle, ~\\sin^2x\\ge0~.",
  "Adding 1 gives a value of at least 1. It cannot reach zero.",
  ["The left side is at least 1.","Sine has no negative values.","A quadratic always has two real roots."]);
ask("Discard a negative candidate","Solve ~2\\cos^2x+5\\cos x+2=0~ on ~0^\\circ\\le x<360^\\circ~. Give degrees.",plot,start(1,8),[120,240],
  "Use two positive constants in the factors.","For ~t=\\cos x~, the factors are ~(2t+1)(t+2)=0~. Reject −2.",
  "The remaining value ~-1/2~ gives 120° and 240°.");

section("Choose which ratio to keep",undefined,10,[7,8,10],
  "If a square is mixed with a different linear ratio, keep the linear ratio. Replace the square using ~\\sin^2x+\\cos^2x=1~. On a graph, solutions are the inputs where the two sides meet.",
  ["Keep the linear term","Solve ~\\sin^2x=\\cos x+1~ for ~0^\\circ\\le x<360^\\circ~. With ~t=\\cos x~, write ~1-t^2=t+1~. This gives ~t(t+1)=0~. Cosine zero gives 90° and 270°. Cosine −1 adds 180°."]);
ask("One contact at the bottom","Solve ~2\\cos^2x=1+\\sin x~ for ~0^\\circ\\le x<360^\\circ~ in degrees.",two,start(0,1),[30,150,270],
  "Keep sine. It appears to the first power.","Put ~t=\\sin x~. Then ~2(1-t^2)=1+t~, so ~(2t-1)(t+1)=0~.",
  "Sine ~1/2~ gives 30° and 150°. Sine −1 gives the third angle, 270°.");
ask("Check both ends of the graph","Solve ~2\\sin^2x=1-\\cos x~ on ~0^\\circ\\le x\\le360^\\circ~. Give degrees.",two,start(1,5,1),[0,120,240,360],
  "The same function value can occur at two distinct endpoints.","With ~t=\\cos x~ obtain ~2(1-t^2)=1-t~, giving ~(2t+1)(t-1)=0~.",
  "Cosine ~-1/2~ gives 120° and 240°. Cosine 1 gives both 0° and 360°.");
ask("Test the horizontal coordinate","Solve ~2\\sin^2x+5\\cos x=4~ on ~0^\\circ\\le x<360^\\circ~. Give degrees.",two,start(1,2),[60,300],
  "Compare the graph of twice the sine square with ~4-5\\cos x~.","Write ~t=\\cos x~. The equation becomes ~2t^2-5t+2=0~, or ~(2t-1)(t-2)=0~.",
  "Cosine 2 is impossible. The value ~1/2~ gives 60° and 300°.");
ask("A touch without a crossing","The curves ~y=4\\cos^2x~ and ~y=5-4\\sin x~ touch. Find their common x values on ~0\\le x<2\\pi~. Enter k for ~x=k\\pi~.",two,start(0,3,0,1),["1/6","5/6"],
  "The difference may reach zero without changing sign.","Using ~t=\\sin x~ gives ~4(1-t^2)=5-4t~, or ~(2t-1)^2=0~.",
  "The repeated value ~t=1/2~ gives two contacts at ~\\pi/6~ and ~5\\pi/6~.");
ask("Three points at two heights","Solve ~2\\cos^2x+\\sin x=1~ in degrees for ~0^\\circ\\le x<360^\\circ~.",two,start(0,5),[90,210,330],
  "Move the sine term to the other side to compare the two curves.","For ~t=\\sin x~, substitute ~2(1-t^2)+t=1~. This factors as ~(2t+1)(t-1)=0~.",
  "The height 1 gives 90°. The height ~-1/2~ gives 210° and 330°.");

section("Use a reciprocal square",undefined,12,[12,13,14,16],
  "Use ~\\sec^2x=1+\\tan^2x~ where cosine is non-zero. Use ~\\operatorname{cosec}^2x=1+\\cot^2x~ where sine is non-zero. A tangent or cotangent can lie outside the interval from −1 to 1.",
  ["Zero is a candidate","Solve ~\\sec^2x-\\tan x=1~ on ~0^\\circ\\le x<360^\\circ~. Put ~t=\\tan x~. Then ~1+t^2-t=1~, giving ~t(t-1)=0~. The zero factor gives 0° and 180°. The other gives 45° and 225°. Cosine is non-zero at each."]);
ask("Four diagonal directions","Solve ~\\sec^2x=2~ on ~0^\\circ\\le x<360^\\circ~. Give degrees.",pair,start(0,0),[45,135,225,315],
  "Subtract 1 to obtain a squared tangent.","From ~1+\\tan^2x=2~ we have ~\\tan x=1~ or ~\\tan x=-1~.",
  "The slopes give 45°, 225° and 135°, 315° respectively. None has zero cosine.");
ask("A slope below minus one","Solve ~\\sec^2x+\\tan x=3~ on ~0^\\circ\\le x<360^\\circ~. Enter all angles in increasing order in degrees to two decimal places.",pair,start(0,1),"45.00,116.57,225.00,296.57",
  "A tangent of −2 is allowed. Include trailing zeros.","Let ~t=\\tan x~. Then ~t^2+t-2=(t-1)(t+2)=0~. The unit slope gives 45° and 225°.",
  "For −2 add 180° and 360° to ~\\tan^{-1}(-2)~. In order the angles are 45.00°, 116.57°, 225.00° and 296.57°.","precision");
ask("Keep zero cotangent","Solve ~\\operatorname{cosec}^2x-\\cot x=1~ for ~0^\\circ\\le x<360^\\circ~. Give degrees.",pair,start(1,4),[45,90,225,270],
  "Use cosine over sine when cotangent is zero.","Write ~t=\\cot x~. Then ~1+t^2-t=1~, so ~t=0~ or ~t=1~.",
  "Cosine vanishes at 90° and 270°. Cotangent is 1 at 45° and 225°. Sine is non-zero at all four angles.");
ask("Both signs in radians","Solve ~\\operatorname{cosec}^2x=4~ for ~0\\le x<2\\pi~. Enter the coefficients k in ~x=k\\pi~.",pair,start(1,3,0,1),["1/6","5/6","7/6","11/6"],
  "Either use the cotangent square or take both signs of cosecant.","Cosecant can be 2 or −2. Thus sine is ~1/2~ or ~-1/2~.",
  "The angles are ~\\pi/6,5\\pi/6,7\\pi/6,11\\pi/6~. Each has non-zero sine.");
ask("Stop at the two slopes","For ~2\\sec^2x-\\tan x=3~ on ~0^\\circ\\le x<360^\\circ~, enter the two possible values of ~\\tan x~. Give the slopes only.",pair,start(0,7),["-1/2",1],
  "Substitute before expanding.","Let ~t=\\tan x~. Then ~2(1+t^2)-t=3~, giving ~2t^2-t-1=0~.",
  "Factor as ~(2t+1)(t-1)=0~. The slopes are ~-1/2~ and 1. Both occur in a full turn.");

section("Mark the forbidden inputs",undefined,10,[17,19,20],
  "Record the restrictions in the original equation. Clearing a denominator can give candidates outside that domain. When both tangent and cotangent occur, sine and cosine must both be non-zero.",
  ["A hole at zero","Solve ~\\frac{3\\cos^2x-\\cos x}{\\cos x}=0~ for ~0\\le x<2\\pi~. Require ~\\cos x\\ne0~. The numerator is ~\\cos x(3\\cos x-1)~, so keep only ~\\cos x=1/3~. To three significant figures the angles are 1.23 and 5.05 radians."]);
ask("Zeros of the numerator","Solve ~\\frac{2\\sin^2x-\\sin x}{\\sin x}=0~ on ~0^\\circ\\le x<360^\\circ~. Give degrees.",holes,start(0,0),[30,150],
  "Check the denominator before accepting a numerator zero.","Factor the numerator as ~\\sin x(2\\sin x-1)~. Sine zero would make the denominator zero.",
  "Only ~\\sin x=1/2~ remains. Its angles are 30° and 150°.");
ask("Remove two false candidates","Solve ~\\frac{2\\cos^2x+2\\cos x}{\\cos x}=0~ on ~0^\\circ\\le x<360^\\circ~. Give the angle in degrees.",holes,start(1,3),180,
  "A fraction is defined only with a non-zero denominator.","The numerator is ~2\\cos x(\\cos x+1)~. Reject 90° and 270° because cosine is zero there.",
  "The remaining factor requires ~\\cos x=-1~, giving 180°.");
ask("Tangent against cotangent","Solve ~\\tan x=3\\cot x~ on ~0^\\circ\\le x<360^\\circ~ in degrees.",holes,start(2,1),[60,120,240,300],
  "Both ratios must exist. Tangent cannot be zero here.","Put ~t=\\tan x~. Multiplying ~t=3/t~ by t gives ~t^2=3~, so ~t=\\pm\\sqrt3~.",
  "The positive slope gives 60° and 240°. The negative slope gives 120° and 300°. None lies on an axis.");
ask("Opposite signs","How many real solutions does ~\\tan x=-\\cot x~ have on ~0\\le x\\le2\\pi~?",holes,start(2,3,1,1),0,
  "On the common domain the product of tangent and cotangent is 1.","Multiply by tangent to obtain ~\\tan^2x=-1~. A real square cannot be negative.",
  "There are zero solutions. Neither endpoint is in the domain of cotangent.");
ask("A steeper pair","Solve ~\\tan x=4\\cot x~ for ~0^\\circ\\le x<360^\\circ~. Enter degrees in increasing order to two decimal places.",holes,start(2,2),"63.43,116.57,243.43,296.57",
  "Keep both signs of the slope and use all four quadrants.","Since ~\\sin x\\cos x\\ne0~, we have ~\\tan^2x=4~. Set ~a=\\tan^{-1}2\\approx63.434949^\\circ~.",
  "Use a, ~180^\\circ-a~, ~180^\\circ+a~ and ~360^\\circ-a~. This gives 63.43°, 116.57°, 243.43° and 296.57°.","precision");
ask("Which directions stay legal?","On ~0^\\circ\\le x\\le360^\\circ~, which of these directions solve ~\\tan x=\\cot x~? Select all that work.",holes,start(2,0,1),"45°|135°|315°",
  "Test only the listed directions. Exclude missing values of either ratio.","At 0° cotangent is missing. At 90° tangent is missing. The equation requires ~\\tan^2x=1~.",
  "The listed valid directions are 45°, 135° and 315°. The other solution, 225°, is outside the list.",
  ["0°","45°","90°","135°","315°"]);

section("Solve a linear combination",undefined,11,[23,24,25,26],
  "For ~a\\sin u+b\\cos u=0~ with a non-zero, first test cosine zero. The sine term would then be a or −a, so division by cosine is safe. Solve ~\\tan u=-b/a~ on the complete transformed interval.",
  ["A short interval can hide two roots","Solve ~\\sin(2x)+\\sqrt3\\cos(2x)=0~ for ~0^\\circ\\le x<180^\\circ~. Cosine zero fails. On ~0^\\circ\\le u<360^\\circ~, solve ~\\tan u=-\\sqrt3~ to get 120° and 300°. Divide by 2 to get 60° and 150°."]);
ask("Two equal signals","Solve ~\\sin(2x)-\\cos(2x)=0~ for ~0^\\circ\\le x<180^\\circ~. Give degrees.",mix,angle(0,2,0),[22.5,112.5],
  "If the cosine is zero, can the sine equal it?","The ratios cannot both be zero. Divide by cosine to get ~\\tan(2x)=1~.",
  "The angle ~2x~ is 45° or 225° in a full turn. Halve these to get 22.5° and 112.5°.");
ask("Step through a longer window","Let ~u=3x+30^\\circ~. Solve ~\\sin u-\\sqrt3\\cos u=0~ for ~0^\\circ\\le x<180^\\circ~. Give x in degrees.",mix,angle(4,3,1),[10,70,130],
  "List every value of u from 30° up to but excluding 570°.","Cosine zero fails, so solve ~\\tan u=\\sqrt3~. The angles are 60°, 240° and 420°.",
  "Subtract 30° and divide by 3. The inputs are 10°, 70° and 130°.");
ask("A rounded direction can mislead","Let ~u=2x-30^\\circ~. Solve ~4\\sin u+3\\cos u=0~ for ~0^\\circ\\le x<180^\\circ~. Enter x in increasing order in degrees to two decimal places.",mix,angle(3,2,-1),"86.57,176.57",
  "Keep the full calculator angle before adding 30° and halving.","Where cosine is zero the equation fails. Solve ~\\tan u=-3/4~ for ~-30^\\circ\\le u<330^\\circ~. Use ~u\\approx143.130102^\\circ,323.130102^\\circ~.",
  "Use ~x=(u+30^\\circ)/2~. The unrounded values begin 86.56505 and 176.56505, so both round up to 86.57° and 176.57°.","precision");
ask("The lower boundary works","Let ~u=3x-\\pi/6~. Solve ~\\sqrt3\\sin u+\\cos u=0~ for ~0\\le x<\\pi~. Enter each k in ~x=k\\pi~.",mix,angle(5,3,-1,0,1),[0,"1/3","2/3"],
  "The transformed lower bound is itself a solution.","Cosine zero fails. For ~-\\pi/6\\le u<17\\pi/6~, tangent is ~-1/\\sqrt3~ at ~-\\pi/6,5\\pi/6,11\\pi/6~.",
  "Add ~\\pi/6~ and divide by 3. This gives ~0,\\pi/3,2\\pi/3~. The next value π is excluded.");
ask("Three opposite readings","Solve ~\\sin(3x)+\\cos(3x)=0~ on ~0^\\circ\\le x<180^\\circ~. Give degrees.",mix,angle(1,3,0),[45,105,165],
  "Use a negative unit slope and step by 180° in the larger angle.","Cosine zero cannot solve this equation. Set ~\\tan(3x)=-1~ with ~0^\\circ\\le3x<540^\\circ~.",
  "The larger angles are 135°, 315° and 495°. Dividing by 3 gives 45°, 105° and 165°.");

section("Exit check",undefined,7,[28,29,30],
  "Select a substitution, record any restrictions, find the whole solution set and check it in the original equation.",
  ["A quick domain test","Does ~\\tan x=\\cot x~ hold at 90°? Cotangent is zero there, but tangent would require division by zero. Exclude the angle before multiplying either side."]);
ask("Exit · choose the linear ratio","Find every solution of ~2\\sin^2x=1+\\cos x~ on ~0^\\circ\\le x<360^\\circ~ in degrees.",two,start(1,1),[60,180,300],
  "Keep cosine and replace the sine square.","Write ~2(1-t^2)=1+t~ with ~t=\\cos x~. Then ~(2t-1)(t+1)=0~.",
  "Cosine ~1/2~ gives 60° and 300°. Cosine −1 adds 180°.");
ask("Exit · zero cotangent","Solve ~\\operatorname{cosec}^2x=1~ on ~0\\le x<2\\pi~. Give the coefficients k in ~x=k\\pi~.",pair,start(1,5,0,1),["1/2","3/2"],
  "What must the square of cotangent be?","The identity gives ~1+\\cot^2x=1~, so cotangent is zero.",
  "Cosine is zero and sine is non-zero at ~\\pi/2~ and ~3\\pi/2~. The coefficients are ~1/2~ and ~3/2~.");
ask("Exit · all three inputs","Let ~u=3x+30^\\circ~. Solve ~3\\sin u-4\\cos u=0~ for ~0^\\circ\\le x<180^\\circ~. Give x in increasing order in degrees to two decimal places.",mix,angle(2,3,1),"7.71,67.71,127.71",
  "Check cosine zero, then use the positive slope ~4/3~.","If cosine vanishes, the sine term is ~\\pm3~. Otherwise ~\\tan u=4/3~ on ~30^\\circ\\le u<570^\\circ~. The values begin 53.1301°, 233.1301° and 413.1301°.",
  "Subtract 30° and divide by 3 before rounding. The answers are 7.71°, 67.71° and 127.71°.","precision");

export const amMixedTrigDeck=assemble(additionalLessons[68],groups,cards,{model:plot,seed:start(1,2)},{
  hook:"A parabola cuts its axis twice. Could a rotating arm reach just one of those two values, yet do so at two different angles?",
  objective:"Solve quadratic and mixed trigonometric equations without losing solutions or admitting forbidden inputs.",
  success:"I can choose one ratio, test its range and domain, and recover every angle in the stated interval.",
  codes:"0606 · 10.5b · Quadratic and mixed trigonometric equations",
  homework:"On ~0^\\circ\\le x<360^\\circ~, solve ~2\\sin^2x-\\sin x-1=0~ and then ~\\sec^2x+\\tan x=1~. On ~0\\le x<\\pi~, solve ~\\sin(2x)-\\sqrt3\\cos(2x)=0~.",
  examples,notes:[
    ["Range","Keep sine and cosine between −1 and 1. Tangent and cotangent can take any real value."],
    ["Linear term","Keep the first power. Replace the square using the matching identity."],
    ["Domain","Mark forbidden inputs before clearing a denominator."],
    ["Both signs","Solve the entire quadratic and check every real root."],
    ["Combined angle","Transform the bounds. List every angle before converting back and rounding."]
  ]
});
