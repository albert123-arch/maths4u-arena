import {advancedLessons} from "./public-advanced-lessons";
import type {P1IntervalsModel} from "./public-p1-intervals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1IntervalsModel>();
const cut="p1LevelCuts",ends="p1EndTests",tan="p1TangentSearch",turn="p1ManyTurns",move="p1TranslateInputs",keep="p1KeepBoth";
const start=(...v:number[])=>[...v,0];


section("Read every crossing",undefined,8,[1,2,4],
  "Draw the curve and a horizontal line at the required value. Each intersection supplies one angle. An inverse key returns a principal angle. Look for the other points at the same height and check how many turns the interval contains. A line touching a maximum gives a single point of contact there.",
  ["A negative sine","Solve ~\\sin x=-1/2~ for ~0^\\circ\\le x<360^\\circ~. The principal angle is −30°. The reference angle is 30° and the height is negative in quadrants III and IV. The angles are ~180^\\circ+30^\\circ=210^\\circ~ and ~360^\\circ-30^\\circ=330^\\circ~."]);
ask("One line, two intersections","Solve ~2\\sin x=1~ for ~0^\\circ\\le x<360^\\circ~. Give both angles in degrees.",
  cut,start(5,0,0),[30,150],"Use a horizontal line at height one half. Reflect the first point across the vertical axis of the unit circle.",
  "Divide by 2. The principal angle with sine ~1/2~ is 30°.",
  "The second angle is ~180^\\circ-30^\\circ=150^\\circ~. The sine is negative in the lower half, so these are the only two answers.");
ask("Left of the vertical axis","Find every x in degrees with ~\\cos x=-1/2~ and ~-180^\\circ<x\\le180^\\circ~.",
  cut,start(-5,1,1),[-120,120],"Use the symmetry of cosine about zero.",
  "The principal angle is 120°. Reflection in the horizontal axis gives the same horizontal coordinate at −120°.",
  "Both lie inside the interval. The graph meets the level twice, at −120° and 120°.");
ask("Test the height before using an inverse","How many solutions of ~5\\cos x=6~ lie in ~-360^\\circ\\le x\\le360^\\circ~?",
  cut,start(12,1,2),0,"Compare the required height with the full range of cosine.",
  "The equation requires ~\\cos x=6/5=1.2~. The maximum possible value of cosine is 1.",
  "There are no intersections with a line at height 1.2, so the number of solutions is 0.");
ask("Round after the second angle","For ~0^\\circ\\le x<360^\\circ~, solve ~\\sin x=0.7~. Give the larger solution in degrees to 2 decimal places.",
  cut,start(7,0,0),"135.57","The larger solution lies in quadrant II. Use the unrounded inverse value.",
  "The first angle is ~\\sin^{-1}(0.7)=44.427004\\ldots^\\circ~. The other angle is supplementary to it.",
  "Subtract from 180° before rounding. This gives ~135.572995\\ldots^\\circ~, or 135.57°.","precision");

section("Work with the stated endpoints",undefined,8,[5,7,8],
  "A square bracket includes an endpoint. A round bracket excludes it. Angles that differ by one turn count separately if both inputs belong to the interval. If two methods give exactly the same angle, count that angle once. Always substitute the endpoints into the original equation.",
  ["One change in the interval","For ~\\sin x=0~ on ~[0^\\circ,360^\\circ]~, the answers are 0°, 180° and 360°. Changing the domain to ~[0^\\circ,360^\\circ)~ removes 360°. Changing it to ~(0^\\circ,360^\\circ)~ removes 0° as well."]);
ask("Both ends belong","Solve ~\\cos x=0~ in degrees for ~-90^\\circ\\le x\\le270^\\circ~.",
  ends,start(-3,1,0),[-90,90,270],"Start at the left endpoint and mark vertical directions every half turn.",
  "The endpoint −90° is a zero of cosine. Add 180° twice to obtain 90° and 270°.",
  "The right endpoint is included, so all three inputs belong to the set. The first and last are distinct angle values.");
ask("Open at both ends","How many values of x satisfy ~\\sin x=0~ on ~-180^\\circ<x<180^\\circ~?",
  ends,start(-6,0,3),1,"List the zeros on the closed interval first.",
  "On the closed interval the zeros are −180°, 0° and 180°.",
  "Both ends are excluded by strict inequalities. Only 0° remains, giving one solution.");
ask("One closed endpoint in radians","For ~-\\pi<x\\le\\pi~, solve ~\\sin x=0~. Give the coefficients k of all answers ~x=k\\pi~.",
  ends,start(-6,0,2),[0,1],"The left endpoint and the right endpoint represent different inputs. Check each inequality.",
  "The candidates from ~-\\pi~ to ~\\pi~ inclusive are ~-\\pi~, 0 and ~\\pi~.",
  "Reject ~-\\pi~ and retain the other two. The coefficients are 0 and 1.");
ask("A repeated contact","How many distinct solutions does ~\\sin x=1~ have from −360° to 360° inclusive?",
  cut,start(10,0,2),2,"A horizontal line through a crest touches the curve at one point per cycle.",
  "A positive maximum occurs at 90°. One full turn earlier it occurs at −270°.",
  "No other crest lies in the interval. The principal angle and its supplement coincide at 90°, so the total is two.");

section("Use the shorter period of tangent",undefined,9,[9,10,12],
  "Tangent measures a slope. Opposite rays have the same slope, so tangent repeats after 180° or π radians. Draw each branch separately. Move from one intersection to the next by one period, and stop at the specified limits. A vertical asymptote is never a solution.",
  ["Begin with a negative angle","For ~\\tan x=-1~ on ~0^\\circ\\le x<360^\\circ~, the principal value is −45°. Add 180° to obtain 135° and then 315°. Both have negative tangent. Adding again would leave the interval."]);
ask("Opposite rays","Solve ~\\tan x=\\sqrt3~ for ~-180^\\circ\\le x<180^\\circ~. Give the angles in degrees.",
  tan,start(3,0,0),[-120,60],"Find the principal angle, then move one half turn to the left.",
  "The principal angle is 60°. Subtracting 180° gives −120°, on a different branch.",
  "Adding 180° to 60° gives 240°, beyond the upper limit. The two answers are −120° and 60°.");
ask("A negative slope in radians","For ~-\\pi\\le x<\\pi~, solve ~\\tan x=-\\sqrt3/3~. Give all coefficients of π.",
  tan,start(-1,0,1),["-1/6","5/6"],"The reference angle is ~\\pi/6~. Use one tangent period.",
  "The principal angle is ~-\\pi/6~. Adding π gives ~5\\pi/6~.",
  "Moving one further period in either direction takes us outside the interval. Enter ~-1/6~ and ~5/6~.");
ask("Zeros or gaps?","Select every solution of ~\\tan x=0~ on ~-180^\\circ\\le x<180^\\circ~.",
  tan,start(0,0,0),"−180°|0°","A zero requires zero sine and non-zero cosine.",
  "The horizontal rays in the interval are at −180° and 0°. Each has zero sine and cosine equal to 1 or −1.",
  "At −90° and 90° tangent has a gap. The angle 180° is excluded by the upper limit.",
  ["−180°","−90°","0°","90°","180°"]);
ask("Shift a tangent equation","Solve ~\\tan(x+30^\\circ)=-1~ on ~-180^\\circ\\le x<180^\\circ~. Give all angles x in degrees.",
  tan,start(-2,1,0),[-75,105],"Add the offset to both interval bounds. Reverse the shift only after collecting all input angles.",
  "Let ~u=x+30^\\circ~. Then ~-150^\\circ\\le u<210^\\circ~. The tangent is −1 at ~u=-45^\\circ~ and ~135^\\circ~ in that interval.",
  "Subtract 30° from both. This gives ~x=-75^\\circ~ and ~105^\\circ~.");

section("Transform the full interval",undefined,9,[13,14,16],
  "For an equation in ~u=bx~, multiply the endpoints as well as the unknown angle. First find every allowed u. Then divide each by b to recover x. A single turn in x can contain several turns in the inside angle. Keep exact multiples of π whenever possible.",
  ["A stretched input","Solve ~\\cos(3x)=0~ for ~0^\\circ\\le x<180^\\circ~. The inside angle lies in ~[0^\\circ,540^\\circ)~. Its zeros are 90°, 270° and 450°. Dividing each by 3 gives 30°, 90° and 150°."]);
ask("A doubled angle","Find all solutions in degrees of ~\\sin(2x)=1/2~ on ~0^\\circ\\le x<180^\\circ~.",
  turn,start(1,2,0),[15,75],"The doubled input covers one whole turn. Find the two inside angles first.",
  "With ~u=2x~, the interval becomes ~0^\\circ\\le u<360^\\circ~. The required angles are 30° and 150°.",
  "Divide both values by 2 to obtain 15° and 75°. Both satisfy the original equation.");
ask("Cross two complete turns","For ~-\\pi\\le x\\le\\pi~, solve ~\\cos(2x)=1/2~. Give all coefficients k in ~x=k\\pi~.",
  turn,start(1,2,3),["-5/6","-1/6","1/6","5/6"],"List the solutions between ~-2\\pi~ and ~2\\pi~ before halving.",
  "The input ~2x~ equals ~\\pm\\pi/3~ or ~\\pm5\\pi/3~ in this interval. Neither endpoint has cosine ~1/2~.",
  "Halve all four inputs. The coefficients are ~-5/6,-1/6,1/6,5/6~.");
ask("Three turns with a negative level","How many distinct solutions does ~\\sin(3x)=-\\sqrt2/2~ have for ~-\\pi\\le x\\le\\pi~?",
  turn,start(-2,3,2),6,"Count the cycles in the inside-angle interval. Is the level at an extreme?",
  "The interval for ~3x~ runs from ~-3\\pi~ to ~3\\pi~, a width of ~6\\pi~. It contains three full cycles.",
  "The level lies strictly between −1 and 0. It cuts each cycle twice and misses both endpoints. There are six solutions.");
ask("The last admissible angle","Find the greatest solution in degrees of ~\\cos(3x)=-1/2~ for ~0^\\circ\\le x<180^\\circ~.",
  turn,start(-1,3,1),160,"Carry the search past 360° in the inside angle.",
  "The inside angle ~3x~ runs from 0° up to but excluding 540°. Its possible values are 120°, 240° and 480°.",
  "Divide by 3 to obtain 40°, 80° and 160°. The greatest is 160°.");

section("Follow an endpoint through a shift",undefined,10,[17,19,21],
  "If the input is ~u=bx+c~, map each endpoint by the whole expression. When b is negative, the upper endpoint becomes the lower one. Its inclusion or exclusion travels with it. After solving for u, use ~x=(u-c)/b~. Check the original limits again, especially if a candidate lies exactly on a boundary.",
  ["A reversed interval","Let ~u=60^\\circ-2x~ with ~0^\\circ\\le x<180^\\circ~. The value 0° maps to 60° and is included. The value 180° maps to −300° and is excluded. Thus ~-300^\\circ<u\\le60^\\circ~. If ~\\sin u=0~, the values are −180° and 0°. They give ~x=120^\\circ~ and ~30^\\circ~."]);
ask("Track the open end","Let ~u=30^\\circ-2x~ for ~-90^\\circ\\le x<180^\\circ~. Choose the interval for u.",
  move,start(2,1,1),"~(-330^\\circ,210^\\circ]~","Calculate the endpoint images separately. Which image is larger?",
  "At the included endpoint −90°, the new angle is ~30^\\circ+180^\\circ=210^\\circ~.",
  "At the excluded endpoint 180°, the new angle would be −330°. In increasing order the interval is ~(-330^\\circ,210^\\circ]~.",
  ["~[-330^\\circ,210^\\circ)~","~(-330^\\circ,210^\\circ]~","~[-150^\\circ,390^\\circ)~","~(-330^\\circ,210^\\circ)~"]);
ask("Undo a negative multiplier","Solve ~\\cos(30^\\circ-2x)=1/2~ for ~-90^\\circ\\le x<180^\\circ~. Give all answers in degrees.",
  move,start(2,1,1),[-15,45,165],"Work in the transformed interval. Remember the solution one full turn before 60°.",
  "The input u lies in ~(-330^\\circ,210^\\circ]~. Cosine is ~1/2~ at ~u=-300^\\circ,-60^\\circ,60^\\circ~ there.",
  "Use ~x=(30^\\circ-u)/2~. The answers in increasing order are −15°, 45° and 165°. All three are in the original interval.");
ask("Keep a lower boundary solution","Find every solution in degrees of ~\\tan(2x+45^\\circ)=1~ on ~-90^\\circ\\le x<180^\\circ~.",
  move,start(3,4,3),[-90,0,90],"The input starts at −135° and approaches 405°. Check each boundary.",
  "In ~[-135^\\circ,405^\\circ)~ the tangent is 1 at −135°, 45° and 225°. The next angle 405° is excluded.",
  "Subtract 45° and divide by 2. Keep −90°, 0° and 90°. The excluded input would have given 180°.");
ask("When only one angle fits","Find the only value of x in degrees that solves ~\\sin(x-30^\\circ)=-1/2~ on ~-90^\\circ\\le x<180^\\circ~.",
  move,start(-2,3,2),0,"Subtract 30° from both bounds before looking for angles.",
  "The inside angle lies in ~[-120^\\circ,150^\\circ)~. The candidates with sine ~-1/2~ nearest this interval are −150°, −30° and 210°.",
  "Only −30° lies in the interval. Adding 30° gives ~x=0^\\circ~, which satisfies the original equation.");
ask("Count the solutions after reversal","How many solutions of ~\\tan(-3x-45^\\circ)=1~ lie in ~-90^\\circ\\le x<180^\\circ~?",
  move,start(-3,0,3),5,"For the input angle, the right end is now the included end.",
  "The input u ranges over ~(-585^\\circ,225^\\circ]~. Starting at 225° and stepping back by 180° gives 225°, 45°, −135°, −315° and −495°.",
  "The next value is below the lower bound. Undoing the substitution gives −90°, −30°, 30°, 90° and 150°. The count is five.");

section("Preserve both factors",undefined,10,[22,24,27],
  "When an equation is a product equal to zero, solve each factor separately on the given interval. Dividing by a factor that may vanish can lose answers. Combine the two lists without duplicates. If the original expression contains a denominator, reject every input where that denominator vanishes.",
  ["Two factors can share a solution","Solve ~\\sin x(1+\\cos x)=0~ on ~0^\\circ\\le x<360^\\circ~. Sine gives 0° and 180°. The other factor requires ~\\cos x=-1~, giving 180° again. The complete set contains two angles, 0° and 180°."]);
ask("A division that loses roots","A student divides ~\\sin x(2\\cos x-1)=0~ by ~\\sin x~ on ~0^\\circ\\le x<360^\\circ~ and solves only ~2\\cos x-1=0~. Give the missed angles in degrees.",
  keep,start(1,0,0),[0,180],"Compare both factors with the second factor alone.",
  "The cosine equation gives 60° and 300°. The removed factor is zero at 0° and 180°.",
  "Neither sine zero appears in the cosine list. The missing angles are 0° and 180°.");
ask("Join two root lists","Solve ~\\cos x(2\\sin x+1)=0~ for ~0^\\circ\\le x<360^\\circ~. Give every answer in degrees.",
  keep,start(-1,1,0),[90,210,270,330],"One factor identifies the vertical directions. The second needs a negative sine.",
  "The cosine factor gives 90° and 270°. The second factor gives ~\\sin x=-1/2~, hence 210° and 330°.",
  "The two lists have no common angle. The set is 90°, 210°, 270° and 330°.");
ask("Recognise a duplicate","How many distinct solutions of ~\\sin x(\\cos x-1)=0~ lie in ~0^\\circ\\le x<360^\\circ~?",
  keep,start(2,0,0),2,"Look for a point that appears in both lists.",
  "The sine zeros are 0° and 180°. The cosine is 1 only at 0° in this interval.",
  "The value 0° has already been recorded. There are two distinct solutions.");
ask("Restore a denominator restriction","Solve ~\\dfrac{\\sin x\\cos x}{\\cos x}=0~ for ~0^\\circ\\le x<360^\\circ~. Select all valid answers.",
  keep,start(0,0,0),"0°|180°","The model lists the numerator zeros. Test the original denominator at each of them.",
  "The product in the numerator vanishes at 0°, 90°, 180° and 270°. The denominator vanishes at 90° and 270°.",
  "Reject the two values with zero denominator. At 0° and 180° the quotient exists and equals zero.",
  ["0°","90°","180°","270°"]);
ask("A product in radians","For ~0\\le x<2\\pi~, find all coefficients k in the solutions ~x=k\\pi~ of ~\\cos x(1+\\sin x)=0~.",
  keep,start(-2,1,0),["1/2","3/2"],"Convert the two vertical directions in the model to radians.",
  "Cosine vanishes at ~\\pi/2~ and ~3\\pi/2~. The other factor vanishes when ~\\sin x=-1~, giving ~3\\pi/2~ once more.",
  "The coefficients are ~1/2~ and ~3/2~. The repeated input contributes only one answer.");
ask("Factor before searching","Solve ~2\\sin x\\cos x=\\sin x~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  keep,start(1,0,0),[0,60,180,300],"Move everything to the left. Factor out sine without dividing by it.",
  "The equation becomes ~\\sin x(2\\cos x-1)=0~. Sine gives 0° and 180°, while cosine equal to ~1/2~ gives 60° and 300°.",
  "Each value makes one factor zero. In order they are 0°, 60°, 180° and 300°.");

section("Exit check",undefined,6,[28,29,30],
  "Check the angle unit, interval length and both boundary symbols. Make a final substitution into the original equation. Decide whether any answer was missed, repeated or admitted by a forbidden division.",
  ["A boundary after doubling","For ~\\cos(2x)=1~ on ~0\\le x<2\\pi~, the inside angle belongs to ~[0,4\\pi)~. It can be 0 or ~2\\pi~. The value ~4\\pi~ is excluded. Halving leaves 0 and π."]);
ask("A double-angle zero","Solve ~\\sin(2x)=0~ in degrees for ~0^\\circ\\le x<180^\\circ~.",
  turn,start(0,2,0),[0,90],"The upper bound for the input angle is strict.",
  "The inside angle lies in ~[0^\\circ,360^\\circ)~. The zeros are 0° and 180°.",
  "Halving gives 0° and 90°. The value 180° is outside the specified interval for x.");
ask("Shift and check in radians","Solve ~\\tan(x+\\pi/6)=-1~ on ~-\\pi\\le x<\\pi~. Give the coefficients of π.",
  tan,start(-2,1,1),["-5/12","7/12"],"The inside angle lies in ~[-5\\pi/6,7\\pi/6)~.",
  "In this interval the tangent is −1 at ~-\\pi/4~ and ~3\\pi/4~.",
  "Subtract ~\\pi/6~ from each angle. The answers are ~-5\\pi/12~ and ~7\\pi/12~, giving the coefficients ~-5/12~ and ~7/12~.");
ask("The full shifted set","Find every solution of ~\\sin(2x+60^\\circ)=0~ in degrees on ~-90^\\circ\\le x<180^\\circ~.",
  move,start(4,4,0),[-30,60,150],"Write the entire interval for ~2x+60^\\circ~. Count its multiples of 180°.",
  "The transformed interval is ~[-120^\\circ,420^\\circ)~. The possible input angles are 0°, 180° and 360°.",
  "Subtract 60° and divide by 2. The solutions are −30°, 60° and 150°, all within the original bounds.");

export const p1IntervalsDeck=assemble(advancedLessons.find(l=>l.id==="p1Intervals")!,groups,cards,{model:cut,seed:start(7,0,2)},{
  hook:"A calculator gives one angle. Can the same horizontal line meet the curve four times in the interval on your screen?",
  objective:"Find every solution of a trigonometric equation on a finite interval, including shifted and multiple angles.",
  success:"I can transform the interval, collect all allowed angles, undo the substitution and check the original endpoints and restrictions.",
  codes:"9709 P1 · 1.5 Trigonometry · Equations on intervals",
  homework:"Solve ~\\cos x=-\\sqrt2/2~ for ~-\\pi\\le x<\\pi~. Solve ~\\sin(3x-30^\\circ)=0~ for ~0^\\circ<x\\le180^\\circ~. Find all roots of ~\\sin x(2\\cos x+1)=0~ on ~[0,2\\pi)~.",
  examples,notes:[
    ["Start","Use an inverse value to locate a first crossing. Find every other point at the same height."],
    ["Period","A full repeat takes 360° for sine and cosine or 180° for tangent."],
    ["Bounds","Transform both endpoints and carry their inclusion conditions along with them."],
    ["Recover","For ~u=bx+c~, use ~x=(u-c)/b~ on each admissible u."],
    ["Check","Keep both zero factors, reject forbidden inputs and remove repeated angles."]
  ]
});
