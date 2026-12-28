import {advancedLessons} from "./public-advanced-lessons";
import type {P3ReciprocalFunctionsModel} from "./public-p3-reciprocal-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ReciprocalFunctionsModel>();
const wheel="p3RatioWheel",sec="p3Secant",csc="p3Cosecant",cot="p3Cotangent",bars="p3ReciprocalIdentity";
const start=(...v:number[])=>[...v,0];


section("Read the unit circle",undefined,10,[1,3,4,5],
  "A point on the unit circle has coordinates ~(\\cos x,\\sin x)~. Use ~\\sec x=1/\\cos x~, ~\\operatorname{cosec} x=1/\\sin x~ and ~\\cot x=\\cos x/\\sin x~. Check for a zero denominator before dividing. A reciprocal keeps the sign of its non-zero input.",
  ["Use the coordinates in order","A radius ends at ~(-3/5,4/5)~. The signs place x in quadrant II. Invert each coordinate to get ~\\sec x=-5/3~ and ~\\operatorname{cosec} x=5/4~. Divide the horizontal coordinate by the vertical one to get ~\\cot x=-3/4~."]);
ask("A short horizontal projection","The unit circle point for x is ~(5/13,-12/13)~. Find ~\\sec x~.",
  wheel,start(20,0,0),"13/5","Choose the cosine coordinate first.",
  "The horizontal coordinate gives ~\\cos x=5/13~. It is positive and non-zero.",
  "Invert to obtain ~\\sec x=1/(5/13)=13/5~.");
ask("Downward projection","For a point on the unit circle the vertical coordinate is ~-8/17~. Find the cosecant of the angle.",
  wheel,start(14,1,0),"-17/8","The vertical coordinate is the sine.",
  "Since ~\\sin x=-8/17~, cosecant exists and is negative.",
  "The reciprocal is ~\\operatorname{cosec} x=1/(-8/17)=-17/8~.");
ask("A ray through a lattice point","A ray from the origin passes through ~(-7,24)~. What is the cotangent of its direction angle?",
  wheel,start(7,2,0),"-7/24","Both coordinates are divided by the same radius.",
  "The radius to the given point is ~\\sqrt{49+576}=25~, so cosine and sine are ~-7/25~ and ~24/25~.",
  "Their quotient is ~(-7/25)/(24/25)=-7/24~.");
ask("Follow a clockwise turn","Which of the three reciprocal functions are negative at ~-120^\\circ~? Select all that apply.",
  wheel,start(16,0,-1),"sec|cosec","Use a coterminal angle between zero and one full turn.",
  "Adding ~360^\\circ~ gives ~240^\\circ~, in quadrant III. Both coordinates are negative.",
  "Secant and cosecant are negative. Cotangent is positive because the two coordinates have equal signs.",
  ["sec","cosec","cot"]);
ask("Identify an axis exception","Which statement holds at ~x=\\pi/2~?",
  wheel,start(6,2,0),"cot x = 0","Use cosine divided by sine to check cotangent.",
  "Here ~\\cos x=0~ and ~\\sin x=1~. Thus secant and tangent have zero denominators.",
  "Cosecant is one and ~\\cot x=0/1=0~.",
  ["sec x = 0","cot x = 0","cosec x = 0","tan x = 0"]);

section("Trace cosine and secant",undefined,11,[6,8,9],
  "Cosine has zeros at ~90^\\circ+180^\\circ k~ for integers k. These become vertical asymptotes of secant. The period of secant is ~360^\\circ~. Its values satisfy ~y\\le -1~ or ~y\\ge1~. The two curves meet at the extremes of cosine.",
  ["A branch on either side of a pole","As x approaches ~90^\\circ~ from below, cosine tends to zero through positive values and secant grows without bound. Just above ~90^\\circ~, cosine is negative and secant is very negative. At ~180^\\circ~ both functions have value ~-1~."]);
ask("Beyond the first turn","Evaluate ~\\sec 480^\\circ~.",
  sec,start(8,1,1),-2,"Subtract a whole turn.",
  "The angle reduces to ~120^\\circ~ and ~\\cos120^\\circ=-1/2~.",
  "Take the reciprocal to obtain ~\\sec480^\\circ=-2~.");
ask("First missing angle","Find the smallest positive x in degrees where ~\\sec(3x)~ has a vertical asymptote.",
  sec,start(6,1,0),30,"The first positive zero of cosine is at a right angle.",
  "The first denominator zero occurs when ~3x=90^\\circ~.",
  "Dividing by 3 gives ~x=30^\\circ~.");
ask("A restricted sketch","List all x in degrees where ~y=\\sec x~ has a vertical asymptote on ~-180^\\circ\\le x\\le270^\\circ~. Include any endpoints.",
  sec,start(18,0,-1),[-90,90,270],"Step by half turns from the first cosine zero in the interval.",
  "The zeros of cosine are ~x=90^\\circ+180^\\circ k~ for integers k.",
  "The permitted integers are ~-1,0,1~. They give ~-90^\\circ,90^\\circ,270^\\circ~ respectively.");
ask("Test the range","Which values can ~2\\sec x+1~ take? Select all that apply.",
  sec,start(12,1,0),"−1|3|5","Transform the two intervals of the range separately.",
  "For ~\\sec x\\le-1~ we get ~2\\sec x+1\\le-1~. For ~\\sec x\\ge1~ we get ~2\\sec x+1\\ge3~.",
  "The values −1, 3 and 5 are attained. Zero and 2 lie in the gap.",
  ["−1","0","2","3","5"]);
ask("Both negative branches","Solve ~\\sec x=-2~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  sec,start(16,1,0),[120,240],"Look for cosine equal to the reciprocal.",
  "Since ~\\cos x=-1/2~, the reference angle is ~60^\\circ~ and cosine is negative.",
  "Quadrants II and III give ~180^\\circ-60^\\circ=120^\\circ~ and ~180^\\circ+60^\\circ=240^\\circ~.");

section("Trace sine and cosecant",undefined,10,[11,12,14,15],
  "Cosecant is undefined at ~x=k\\pi~ for any integer k. Its period is ~2\\pi~ and it cannot take values strictly between ~-1~ and 1. Between successive asymptotes, its sign agrees with sine.",
  ["A reflected branch","On ~\\pi<x<2\\pi~, sine is negative. At ~x=3\\pi/2~ its value is ~-1~, so cosecant reaches its greatest value on this interval, ~-1~. Approaching either endpoint from within, cosecant decreases without bound."]);
ask("A negative input in radians","Evaluate ~\\operatorname{cosec}(-\\pi/6)~.",
  csc,start(22,1,-1),-2,"Sine is an odd function.",
  "Since ~\\sin(-\\pi/6)=-1/2~, the reciprocal exists.",
  "Hence ~\\operatorname{cosec}(-\\pi/6)=-2~.");
ask("Count the missing points","How many vertical asymptotes of ~y=\\operatorname{cosec} x~ have x-coordinates in ~[-360^\\circ,720^\\circ]~?",
  csc,start(24,1,1),7,"Count both endpoints when they are zeros of sine.",
  "The missing inputs are multiples of ~180^\\circ~. The multiplier runs from ~-2~ through 4.",
  "There are ~4-(-2)+1=7~ integers and therefore seven asymptotes.");
ask("A shifted minimum","What is the minimum of ~3\\operatorname{cosec} x-5~ for ~0<x<\\pi~?",
  csc,start(6,1,0),-2,"Find the largest positive sine on this interval.",
  "The maximum sine is 1, attained at ~x=\\pi/2~. The minimum positive cosecant is then 1.",
  "Apply the scale and shift to get ~3(1)-5=-2~.");
ask("Read a scaled period","What is the least positive period of ~y=\\operatorname{cosec}(4x)~ in degrees?",
  csc,start(3,0,0),90,"Measure how far x moves when the argument advances a full turn.",
  "Cosecant repeats after ~360^\\circ~. A half turn reverses its sign.",
  "Solve ~4P=360^\\circ~ to obtain ~P=90^\\circ~.");
ask("Two crossings above the axis","Find all angles in degrees satisfying ~\\operatorname{cosec} x=2~ on ~0^\\circ<x<180^\\circ~.",
  csc,start(2,1,0),[30,150],"A positive cosecant of two means a sine of one half.",
  "We need ~\\sin x=1/2~, with reference angle ~30^\\circ~.",
  "The two solutions are ~30^\\circ~ and ~180^\\circ-30^\\circ=150^\\circ~. Neither makes the denominator zero.");

section("Distinguish tangent and cotangent",undefined,10,[16,18,20],
  "Use ~\\cot x=\\cos x/\\sin x~ whenever sine is non-zero. The expression ~1/\\tan x~ agrees only where tangent exists and is non-zero. Each cotangent branch decreases, crossing zero midway between two successive asymptotes. Its period is ~\\pi~.",
  ["Keep a genuine zero","At ~270^\\circ~, tangent has a zero denominator. Cotangent is still defined since sine is ~-1~. Its value is ~0/(-1)=0~. Using only ~1/\\tan x~ would miss this zero."]);
ask("Midpoint of a branch","Evaluate ~\\cot(5\\pi/2)~.",
  cot,start(6,1,1),0,"Subtract two pi, then read the two coordinates.",
  "At ~\\pi/2~ the cosine is zero and the sine is one.",
  "Their quotient is zero. This is a zero of cotangent, not an asymptote.");
ask("A signed reciprocal","Find ~\\cot(-45^\\circ)~.",
  cot,start(21,1,-1),-1,"Read the signs of cosine and sine separately.",
  "The coordinates have equal magnitudes. Cosine is positive and sine is negative.",
  "Their quotient is ~-1~.");
ask("Crossings in a half-open interval","Solve ~\\cot x=1~ in degrees for ~-90^\\circ\\le x<360^\\circ~.",
  cot,start(3,1,0),[45,225],"When is cosine equal to non-zero sine?",
  "Cotangent equals one first at ~45^\\circ~. Its period is ~180^\\circ~.",
  "The adjacent solutions are ~-135^\\circ~ and ~225^\\circ~. The previous one is too small and the next is ~405^\\circ~, leaving 45 and 225.");
ask("Translate a pole","Find the first positive asymptote position in degrees for ~y=\\cot(2x-50^\\circ)~.",
  cot,start(0,0,0),25,"Set the argument to an integer multiple of a half turn.",
  "A zero of sine requires ~2x-50^\\circ=180^\\circ k~.",
  "Hence ~x=25^\\circ+90^\\circ k~. The first positive value is 25.");
ask("Compare periods","Give the least positive periods of ~\\tan(3x)~ and ~\\cot(2x)~ in degrees, in that order.",
  cot,start(15,1,0),[60,90],"Each basic graph repeats after a half turn.",
  "For tangent, solve ~3P=180^\\circ~. This gives ~60^\\circ~.",
  "For cotangent, solve ~2P=180^\\circ~, giving ~90^\\circ~.","ordered");

section("Derive and use the square identities",undefined,12,[21,22,24,27],
  "Divide ~\\sin^2 x+\\cos^2 x=1~ by ~\\cos^2 x~ to obtain ~1+\\tan^2 x=\\sec^2 x~. Divide instead by ~\\sin^2 x~ to obtain ~1+\\cot^2 x=\\operatorname{cosec}^2 x~. The divisor must be non-zero. Use the quadrant when taking a square root.",
  ["Recover a signed value","In quadrant II, ~\\tan x=-8/15~. Then ~\\sec^2 x=1+64/225=289/225~. Cosine is negative in this quadrant, so ~\\sec x=-17/15~."]);
ask("Use a known square","Given ~\\tan^2 x=7/9~, find ~\\sec^2 x~.",
  bars,start(3,0,0),"16/9","What is left after division by cosine squared?",
  "Dividing the unit circle identity by ~\\cos^2 x~ gives ~\\tan^2 x+1=\\sec^2 x~.",
  "Add ~7/9+9/9=16/9~.");
ask("Subtract the unit term","If ~\\operatorname{cosec} x=-13/5~, find ~\\cot^2 x~.",
  bars,start(14,1,0),"144/25","Square the given value before subtracting.",
  "The identity is ~\\operatorname{cosec}^2 x=1+\\cot^2 x~.",
  "Thus ~\\cot^2 x=169/25-1=144/25~.");
ask("Select a sign after rooting","An angle lies in quadrant III with ~\\tan x=3/4~. Find ~\\sec x~.",
  bars,start(14,0,0),"-5/4","The sign of secant is the sign of cosine.",
  "We have ~\\sec^2 x=1+9/16=25/16~.",
  "Cosine is negative in quadrant III. Take the negative root to get ~-5/4~.");
ask("Cosecant in quadrant IV","Given ~\\cot x=-5/12~ and ~270^\\circ<x<360^\\circ~, find ~\\operatorname{cosec} x~.",
  bars,start(20,1,0),"-13/12","Cosecant follows the sign of sine.",
  "Use ~\\operatorname{cosec}^2 x=1+25/144=169/144~.",
  "The sine is negative, so the cosecant is ~-13/12~.");
ask("Factor before evaluating","For ~\\sec x=5/3~, find ~(\\sec x-1)(\\sec x+1)~.",
  bars,start(4,0,0),"16/9","Use a difference of squares.",
  "The product is ~\\sec^2 x-1=\\tan^2 x~ wherever secant exists.",
  "Substitution gives ~25/9-1=16/9~.");
ask("Simplify on the original domain","For ~\\sin x\\ne0~, what is the constant value of ~\\sin^2 x(1+\\cot^2 x)~?",
  bars,start(1,1,0),1,"Replace the bracket by a squared reciprocal.",
  "The bracket is ~\\operatorname{cosec}^2 x=1/\\sin^2 x~.",
  "The product is therefore one. The cancelled denominator still excludes multiples of ~\\pi~.");
ask("Find the lost angles","If we divide the unit circle identity by ~\\cos^2 x~, which angles in ~0^\\circ\\le x<360^\\circ~ must be excluded? Give both in degrees.",
  bars,start(6,0,0),[90,270],"Inspect the proposed divisor before dividing.",
  "The divisor vanishes exactly when ~\\cos x=0~.",
  "These are the two intersections of the unit circle with the vertical axis, at ~90^\\circ~ and ~270^\\circ~.");

section("Check signs, domains and periods",undefined,7,[28,29,30],
  "Reduce the angle using a valid period. Check the denominator, choose the sign and verify the result in the original definition.",
  ["One ray, two readings","At ~-210^\\circ~, add a turn to obtain ~150^\\circ~. The sine is ~1/2~, so cosecant is 2. The cosine is ~-\\sqrt3/2~, giving ~\\cot x=-\\sqrt3~."]);
ask("Exit · pass a full turn","Find ~\\operatorname{cosec} 570^\\circ~.",
  csc,start(14,1,1),-2,"Locate the reduced angle in its quadrant.",
  "Subtract ~360^\\circ~ to get ~210^\\circ~. Its sine is ~-1/2~.",
  "Taking the reciprocal gives ~-2~.");
ask("Exit · locate cotangent zeros","Find every zero of cotangent in degrees on ~0^\\circ\\le x\\le360^\\circ~.",
  cot,start(18,1,0),[90,270],"Check the numerator and denominator separately.",
  "For ~\\cos x/\\sin x=0~, cosine must vanish while sine remains non-zero.",
  "Cosine vanishes at ~90^\\circ~ and ~270^\\circ~, with sines 1 and ~-1~. Both work.");
ask("Exit · determine a signed tangent","In quadrant II, ~\\sec x=-13/12~. Find ~\\tan x~.",
  bars,start(10,0,0),"-5/12","Subtract one from the squared secant and choose the tangent sign.",
  "The identity gives ~\\tan^2 x=169/144-1=25/144~.",
  "In quadrant II sine is positive and cosine is negative. Their quotient is ~-5/12~.");

export const p3ReciprocalFunctionsDeck=assemble(advancedLessons.find(l=>l.id==="p3ReciprocalFunctions")!,groups,cards,{model:wheel,seed:start(8,0,0)},{
  hook:"At a right angle the tangent has no value. Can cotangent still be zero? Test the coordinates before taking a reciprocal.",
  objective:"Connect six trigonometric graphs, evaluate reciprocal functions at angles of any magnitude and use the square identities with correct domains.",
  success:"I can locate the zeros and asymptotes, explain the signs and choose a valid divisor when deriving an identity.",
  codes:"9709 P3 · 3.3 Trigonometry · Reciprocal functions and identities",
  homework:"Sketch cosine and secant on ~-180^\\circ\\le x\\le540^\\circ~, marking every vertical asymptote. Find the cosecant in quadrant III when ~\\cot x=7/24~. Solve ~\\cot x=-1~ on ~0\\le x<2\\pi~ in radians.",
  examples,notes:[
    ["Coordinates","The horizontal coordinate is cosine. The vertical one is sine."],
    ["Poles","A zero of the denominator is excluded. Check the ratio before drawing a branch."],
    ["Periods","Secant and cosecant repeat after a full turn. Cotangent repeats after half a turn."],
    ["Zero","Where cosine vanishes, cotangent is zero and tangent has no value."],
    ["Squares","Divide the unit circle identity by an allowed square and recover the sign from the quadrant."]
  ]
});
