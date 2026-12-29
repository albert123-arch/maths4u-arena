import {advancedLessons} from "./public-advanced-lessons";
import type {FSPiecewiseTransformModel} from "./public-fs-piecewise-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPiecewiseTransformModel>();
const join="fsMapBreakpoint",gap="fsReflectGap",two="fsSymmetricPreimage",clip="fsClippedSquare",fold="fsFoldContributions";
const start=(...v:number[])=>[...v,0];

section("Carry every change of rule",undefined,10,[1,2,4],
  "Let F and f be the input cumulative distribution function (CDF) and probability density function (PDF). Write G and g for the corresponding output functions. List every endpoint and every change of formula. Apply the transformation to each one. For an increasing rule, invert the event on each output interval. Carry the earlier probability forward at every join.",
  ["Move a jump in density","Suppose f is ~1/3~ on ~[0,1)~, then ~2/3~ on ~[1,2]~ and zero elsewhere. For ~Y=3X+2~, the marked inputs 0, 1 and 2 become 2, 5 and 8. The CDF starts at 0, rises as ~(y-2)/9~ from 2 to 5, then as ~1/3+2(y-5)/9~ up to 8 and stays at 1. The two interior density heights are ~1/9~ and ~2/9~."]);
ask("Move an internal join","The density of X changes rule at 1 inside the support ~[0,3]~. For ~Y=2X+1~, give the left endpoint, internal join and right endpoint on the output axis.",
  join,start(3,0),[1,3,7],"Use the forward rule at all three marked inputs.",
  "The endpoints map to ~2(0)+1=1~ and ~2(3)+1=7~.",
  "The internal join maps to ~2(1)+1=3~. The ordered list is 1, 3, 7.","ordered");
ask("Transport the early cumulative branch","X has density ~1/2~ on ~[0,1)~, ~1/4~ on ~[1,3]~ and zero elsewhere. For ~Y=2X+1~, find ~G(2)~.",
  join,start(2,1),"1/4","The input cutoff lies before the change of rule.",
  "The condition ~2X+1\\le2~ gives ~X\\le1/2~.",
  "Integrating the first density over width ~1/2~ gives ~1/4~.");
ask("Pick up the earlier probability","The density of X is ~1/2~ on ~[0,1)~ and ~1/4~ on ~[1,3]~, zero elsewhere. With ~Y=2X+1~, find ~G(6)~.",
  join,start(6,1),"7/8","Find the input cut and include both density pieces.",
  "The input event is ~X\\le5/2~. The first piece contributes ~1/2~.",
  "Add the next width times its height, ~1/2+(3/2)(1/4)=7/8~.");
ask("Write the later output branch","For ~Y=2X+1~, X has PDF ~1/2~ on ~[0,1)~ and ~1/4~ on ~[1,3]~, zero elsewhere. Which formula gives ~G(y)~ for ~3<y\\le7~?",
  join,start(5,1),"1/2 + (y − 3)/8","At 3 the CDF must already have reached one half.",
  "The inverse input is ~(y-1)/2~. Measure the extra width beyond 1 to obtain ~(y-3)/2~.",
  "Multiplying this by ~1/4~ and adding the first area gives ~1/2+(y-3)/8~. The level at 7 is 1.",
  ["(y − 3)/8","1/2 + (y − 3)/8","1/2 + (y − 1)/8","(y − 1)/4"]);
ask("Check the density heights","A transformed CDF equals ~(y-1)/4~ from 1 to 3 and ~1/2+(y-3)/8~ from 3 to 7, with outer levels 0 and 1. Give the first then second interior density height.",
  join,start(4,1),"1/4,1/8","Differentiate each formula where it is smooth.",
  "The slopes are ~1/4~ for ~1<y<3~ and ~1/8~ for ~3<y<7~.",
  "The areas are ~2/4~ and ~4/8~, so their sum is one. The density is zero outside the support.","ordered");

section("Reverse separated pieces",undefined,10,[6,7,9,10],
  "With a decreasing transformation, reorder the images before selecting branches. A gap between two input intervals becomes a gap between the reversed images. The output CDF stays at the total mass of all earlier output blocks over that gap. It need not have the same level as the old plateau.",
  ["Reverse a gap by subtraction","Suppose X has density ~1/4~ on ~[1,2]~ and ~3/4~ on ~[4,5]~, zero elsewhere. For ~Y=6-X~, the second input block maps to ~[1,2]~, with mass ~3/4~. The first maps to ~[4,5]~, with mass ~1/4~. The output CDF therefore stays at ~3/4~ from 2 to 4."]);
ask("Place a reflected gap","X has positive density on ~[0,1]~ and ~[2,4]~ only. If ~Y=4-X~, give the lower then upper boundary of the gap between the output blocks.",
  gap,start(5,0),[2,3],"Map both ends of the missing input interval and sort their images.",
  "The gap has input boundaries 1 and 2. They map to ~4-1=3~ and ~4-2=2~.",
  "The missing output interval is ~2<Y<3~, so enter 2 then 3.","ordered");
ask("Read a reflected plateau","X has density ~1/4~ on ~[0,1]~, ~3/8~ on ~[2,4]~ and zero elsewhere. For ~Y=4-X~, find ~G(2.5)~.",
  gap,start(5,0),"3/4","A lower output event uses the upper input area.",
  "The condition ~X\\ge1.5~ retains precisely the right input block.",
  "Its area is ~2(3/8)=3/4~. The output cumulative level stays at this value throughout the gap.");
ask("Find the density in the first image","The PDF of X is ~1/4~ on ~[0,1]~ and ~3/8~ on ~[2,4]~, zero elsewhere. For ~Y=4-X~, find ~g(1)~.",
  gap,start(2,1),"3/8","Locate the input value and check the stretch factor.",
  "The output 1 corresponds to the input ~4-1=3~, inside the second block.",
  "Reflection leaves lengths unchanged. The density at 1 is therefore ~3/8~.");
ask("Span a reflected gap","For ~Y=4-X~, the density of X is ~1/4~ on ~[0,1]~, ~3/8~ on ~[2,4]~ and zero elsewhere. Find ~\\mathrm P(1<Y<3.5)~.",
  gap,start(7,1),"1/2","Use the active output widths from 1 to 2 and from 3 to 3.5.",
  "The first part contributes ~1(3/8)=3/8~. The intervening gap contributes zero.",
  "The final part contributes ~(1/2)(1/4)=1/8~. Together the probability is ~1/2~.");
ask("Reflect and stretch a gap","X has density only on ~[1,2]~ and ~[4,6]~, positive throughout each. For ~Y=14-2X~, give the output gap boundaries in increasing order.",
  gap,start(6,0),[6,10],"A decreasing rule swaps the order of the two gap boundaries.",
  "The missing interval in the input lies between 2 and 4. The rule maps these to 10 and 6.",
  "Thus the gap extends from 6 to 10. Its width is twice the original gap width.","ordered");

section("Find the whole inverse interval",undefined,11,[11,12,14,15],
  "When the support crosses zero, a square or absolute value can accept inputs from both sides. For ~Y=X^2~ and ~y\\ge0~, use ~-\\sqrt y\\le X\\le\\sqrt y~. For ~Y=|X|~ use ~-y\\le X\\le y~. Evaluate the difference of the input CDF at both ends, using its full rule. For negative y both output CDFs are zero.",
  ["Use both roots","Let X be uniform on ~[-3,3]~ and ~Y=X^2~. For ~0\\le y\\le9~, the accepted input interval has length ~2\\sqrt y~, so ~G(y)=\\sqrt y/3~. For example ~G(4)=2/3~. Above 9 it is one, and below zero it is zero. Differentiating gives ~1/(6\\sqrt y)~ for ~0<y<9~."]);
ask("Recover both input limits","X takes values from −2 to 2. For ~Y=X^2~, give the input interval endpoints satisfying ~Y\\le9/4~, in order.",
  two,start(6,0),"-3/2,3/2","Use both signed square roots.",
  "The condition is ~|X|\\le3/2~. Both endpoints lie within the input support.",
  "The required interval is ~[-3/2,3/2]~.","ordered");
ask("Include the negative inputs","X is uniform on ~[-2,2]~. For ~Y=X^2~, find ~\\mathrm P(Y\\le1)~.",
  two,start(4,0),"1/2","The inverse event has two boundaries even though the output is non-negative.",
  "The accepted input interval is ~[-1,1]~, of length 2.",
  "Divide by the full width 4 to get ~1/2~. Taking only the interval from 0 to 1 would lose half the event.");
ask("Differentiate the folded CDF","For X uniform on ~[-2,2]~ and ~Y=X^2~, what is the PDF of Y on ~0<y<4~?",
  two,start(5,0),"1/(4√y)","Obtain the cumulative probability from the length before differentiating.",
  "The length is ~2\\sqrt y~, so ~G(y)=2\\sqrt y/4=\\sqrt y/2~.",
  "Thus ~g(y)=1/(4\\sqrt y)~. Its integral to 4, using a lower limit tending to zero, equals one.",
  ["1/(8√y)","1/(4√y)","√y/2","1/4"]);
ask("Use the same interval for an absolute value","For X uniform on ~[-2,2]~ and ~Z=|X|~, find ~\\mathrm P(Z\\le1.5)~.",
  two,start(6,1),"3/4","A distance at most 1.5 allows a displacement of either sign.",
  "The input interval runs from −1.5 to 1.5.",
  "Its length is 3 out of 4. The probability is ~3/4~.");
ask("Use two disjoint outer pieces","If X is uniform on ~[-2,2]~, calculate ~\\mathrm P(1<X^2<9/4)~.",
  two,start(6,0),"1/4","Remove the smaller central interval from the larger one.",
  "The condition gives ~1<|X|<3/2~, with two separate intervals each of width ~1/2~.",
  "Together they have width 1 out of 4, so the probability is ~1/4~.");

section("Clip the interval to the support",undefined,10,[16,17,19],
  "On an asymmetric support, the two ends of a growing inverse interval may hit the boundaries at different times. For X supported on ~[a,b]~ and ~Y=X^2~, intersect ~[-\\sqrt y,\\sqrt y]~ with ~[a,b]~. On each non-empty piece of the output range rewrite the two limits. Check that G is continuous where the rule changes.",
  ["Stop at the nearer boundary","For X uniform on ~[-2,4]~ and ~Y=|X|~, the input width is ~2y~ up to ~y=2~, then ~2+y~ up to ~y=4~. Divide each by 6. The branches meet at ~G(2)=2/3~, and ~G(4)=1~. The density changes from ~1/3~ to ~1/6~ as only one end continues to grow."]);
ask("Locate the first change of rule","X is uniform on ~[-1,3]~ and ~Y=X^2~. At which positive y does the left edge of the inverse interval first reach the support boundary?",
  clip,start(4,0),1,"Solve for the value at which the negative root reaches −1.",
  "As y increases from zero, the left edge is ~-\\sqrt y~ until it reaches −1.",
  "Solving ~-\\sqrt y=-1~ gives ~y=1~. The positive edge can continue further.");
ask("Use two growing sides","If X is uniform on ~[-1,3]~ and ~Y=X^2~, calculate ~G(1/4)~.",
  clip,start(2,0),"1/4","Both roots still lie in the support.",
  "The interval is ~[-1/2,1/2]~. Its width is 1.",
  "Divide by the complete support width 4. The cumulative probability is ~1/4~.");
ask("Hold the left side fixed","For X uniform on ~[-1,3]~ and ~Y=X^2~, calculate ~G(4)~.",
  clip,start(8,0),"3/4","The raw inverse interval extends below the smallest possible input.",
  "The event gives ~-2\\le X\\le2~. Intersecting with the support leaves ~[-1,2]~.",
  "The retained width is 3. Hence the probability is ~3/4~.");
ask("Select the second CDF formula","X is uniform on ~[-1,3]~ and ~Y=X^2~. Which rule gives the CDF for ~1<y\\le9~?",
  clip,start(7,1),"(1 + √y)/4","Only the right end of the accepted interval moves.",
  "The valid interval is ~[-1,\\sqrt y]~, with width ~1+\\sqrt y~.",
  "Dividing by 4 gives ~(1+\\sqrt y)/4~. It approaches ~1/2~ at 1 and equals 1 at 9.",
  ["√y/2","(1 + √y)/4","(√y − 1)/4","1/2 + √y/2"]);
ask("Find the density after clipping","If X is uniform on ~[-1,3]~ and ~Y=X^2~, find ~g(4)~ for the transformed PDF.",
  clip,start(8,1),"1/16","Use the branch where the accepted input width is ~1+\\sqrt y~.",
  "For ~1<y<9~, differentiate ~G(y)=(1+\\sqrt y)/4~ to get ~g(y)=1/(8\\sqrt y)~.",
  "At 4 this is ~1/(8\\times2)=1/16~. Both sides are no longer contributing to the derivative.");

section("Fold an asymmetric density",undefined,12,[21,22,24,26],
  "For ~Y=|X|~ with both preimages in the support, ~G(y)=F(y)-F(-y)~ for positive y. The chain rule gives ~g(y)=f(y)+f(-y)~ on smooth branches. Equal widths imply equal areas only when the input probabilities match. If one side has ended, only the other moving boundary contributes.",
  ["Try a sloping input","Suppose ~f(x)=(2+x)/4~ on ~[-1,1]~ and zero elsewhere. For ~Y=|X|~ and ~0<y<1~, the density is ~(2+y)/4+(2-y)/4=1~. Thus ~G(y)=y~ on the unit interval. For example the two areas up to radius ~1/2~ are ~7/32~ and ~9/32~, adding to ~1/2~."]);
ask("Measure just the left area","X has PDF ~(x+1)/2~ on ~[-1,1]~ and zero elsewhere. Find ~\\mathrm P(-1/2<X<0)~.",
  fold,start(4,0),"3/16","The height rises across this half-interval.",
  "The primitive is ~x^2/4+x/2~.",
  "At zero this gives 0. At ~-1/2~ it gives ~1/16-1/4=-3/16~. The difference is ~3/16~.");
ask("Compare the positive side","The PDF is ~(x+1)/2~ on ~[-1,1]~, zero elsewhere. Find ~\\mathrm P(0<X<1/2)~.",
  fold,start(4,0),"5/16","The width matches the negative half-interval but the heights are greater.",
  "Integrate to obtain ~[x^2/4+x/2]_0^{1/2}~.",
  "The probability is ~1/16+1/4=5/16~. This explains why doubling one side would fail.");
ask("Combine unequal contributions","For X with PDF ~(x+1)/2~ on ~[-1,1]~, zero elsewhere, find ~\\mathrm P(|X|\\le1/2)~.",
  fold,start(4,0),"1/2","Add the two sides or integrate across zero in one step.",
  "The left area is ~3/16~ and the right area is ~5/16~, using the primitive ~x^2/4+x/2~.",
  "Their sum is ~8/16=1/2~. The symmetric event has unequal contributions.");
ask("Differentiate both input limits","The input density is ~(x+1)/2~ on ~[-1,1]~ and zero elsewhere. For ~Y=|X|~, what constant value does the output density have on ~0<y<1~?",
  fold,start(6,0),1,"Differentiate ~F(y)-F(-y)~ with the chain rule.",
  "The result is ~g(y)=f(y)+f(-y)~ since differentiating the second input adds another minus sign.",
  "Here ~(y+1)/2+(1-y)/2=1~. The integral over the unit interval is one.");
ask("Fold a symmetric curve","The input density is ~3x^2/2~ on ~[-1,1]~ and zero elsewhere. For ~Y=|X|~, find ~G(1/2)~.",
  fold,start(4,1),"1/8","Now symmetry permits doubling the positive area.",
  "The positive contribution is ~[x^3/2]_0^{1/2}=1/16~.",
  "The negative side contributes the same, giving ~1/8~ in total.");
ask("Compare a square with a fold","For density ~3x^2/2~ on ~[-1,1]~ and zero elsewhere, find ~\\mathrm P(X^2\\le9/16)~.",
  fold,start(6,1),"27/64","Translate the square into an absolute-value threshold first.",
  "The event is ~|X|\\le3/4~. By symmetry the area is ~2\\int_0^{3/4}3x^2/2\\,dx~.",
  "The result is ~(3/4)^3=27/64~.");
ask("Spot a missing branch","For a continuous X supported on ~[-1,1]~, which expression always gives ~\\mathrm P(|X|\\le y)~ for ~0<y<1~, even without symmetry?",
  fold,start(3,0),"F(y) − F(−y)","Identify the full accepted input interval.",
  "The event is ~-y\\le X\\le y~.",
  "Subtract the lower cumulative level from the upper. A single endpoint carries no probability.",
  ["F(y)","2F(y) − 1","F(−y) − F(y)","F(y) − F(−y)"]);

section("Assemble a complete folded model",undefined,7,[28,29,30],
  "Map every boundary, write the accepted input set and split it wherever the PDF changes. Test that the cumulative values agree at joins and that all output density pieces together have area one. Use a limit at any unbounded density endpoint.",
  ["Change the longer side","For X uniform on ~[-3,1]~ and ~Y=|X|~, the CDF is zero for negative y, ~y/2~ from 0 to 1, then ~(y+1)/4~ to 3, and one above 3. Differentiation gives heights ~1/2~ and ~1/4~. The total is ~1(1/2)+2(1/4)=1~."]);
ask("Locate a folded breakpoint","A density is ~1/4~ on ~[-2,0)~ and ~1/2~ on ~[0,1]~, zero elsewhere. For ~Y=|X|~, give the internal positive join then the largest output.",
  clip,start(4,0),[1,2],"Compare the distances of the support endpoints from zero.",
  "The positive input side ends when the radius reaches 1. The negative side continues to radius 2.",
  "The output has an interior join at 1 and ends at 2.","ordered");
ask("Fold two different constant heights","The PDF of X is ~1/4~ on ~[-2,0)~ and ~1/2~ on ~[0,1]~, zero elsewhere. With ~Y=|X|~, find ~G(1.5)~.",
  fold,start(5,0),"7/8","Only the negative side still grows after radius one.",
  "The input event is ~-1.5\\le X\\le1~ after clipping. Its two areas are ~(3/2)(1/4)=3/8~ and ~1(1/2)=1/2~.",
  "The cumulative value is ~3/8+1/2=7/8~.");
ask("Check both output slopes","X has PDF ~1/4~ on ~[-2,0)~ and ~1/2~ on ~[0,1]~, zero elsewhere. For ~Y=|X|~, give g on ~0<y<1~ then on ~1<y<2~.",
  fold,start(6,0),"3/4,1/4","Count the active input boundaries separately on each branch.",
  "On the first interval both sides contribute, giving ~1/4+1/2=3/4~. On the second only the negative side contributes ~1/4~.",
  "Each width is one. The two areas add to one, and the density vanishes outside the output support.","ordered");

export const fsPiecewiseTransformDeck=assemble(advancedLessons.find(l=>l.id==="fsPiecewiseTransform")!,groups,cards,{model:join,seed:start(3,0)},{
  hook:"A display reports only the size of a measurement error. How can two different signed readings contribute to the same small output?",
  objective:"Move every change of rule and every gap, and derive piecewise distributions by identifying all accepted input intervals.",
  success:"I can clip an event at the support, add unequal contributions and verify a complete output CDF and its density.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Piecewise transformations",
  homework:"X is uniform from −2 to 3 and Y = X². Identify the output support and the internal join. Derive the complete CDF and the two density branches. Verify the probability between 1 and 6.25 by measuring the original input intervals.",
  examples,notes:[
    ["Breakpoints","Apply the forward rule at every formula change."],
    ["Gaps","Reorder decreasing images before finding the flat CDF section."],
    ["Squares","Include both signs, then intersect with the support."],
    ["Folding","Add the two contributions when both limits move."],
    ["Verification","Check agreement at each join and unit total area."]
  ]
});
