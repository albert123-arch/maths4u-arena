import {advancedLessons} from "./public-advanced-lessons";
import type {P1CompositeModel} from "./public-p1-composite-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1CompositeModel>();
const order="p1CompositionOrder",fit="p1DomainFit",cut="p1InputCut",track="p1RangeTrack",hole="p1CancelledHole";
const start=(...v:number[])=>[...v,0];


section("Substitute the entire rule",undefined,10,[1,2,4,6],
  "The composite ~gf(x)=g(f(x))~ applies f first. Call its output u and replace every occurrence of u in g by the whole expression for f. Keep the brackets until you expand. Unless restricted, a polynomial here acts on all real numbers.",
  ["Why order matters","Take ~f(x)=x-2~ and ~g(x)=3x~. Then ~gf(x)=3(x-2)=3x-6~, whereas ~fg(x)=3x-2~. At 4 these give 6 and 10. The same rules in a different order need not give the same function."]);
ask("Substitute before expanding","For ~f(x)=2x-1~ and ~g(x)=x^2+2~, choose the expanded form of ~gf(x)~.",
  order,start(3,1,0),"~4x^2-4x+3~","The full linear expression goes inside the square.",
  "Apply f to obtain ~2x-1~. Then ~g(2x-1)=(2x-1)^2+2~.",
  "Expand the square to ~4x^2-4x+1~ and add 2. The result is ~4x^2-4x+3~.",
  ["~4x^2+3~","~4x^2-4x+3~","~2x^2+3~","~4x^2-1~"]);
ask("Reverse the substitution","Let ~f(x)=2x-1~ and ~g(x)=x^2+2~. Find ~fg(-3)~.",
  order,start(-3,1,1),21,"The square acts on −3 before the doubling.",
  "Calculate ~g(-3)=(-3)^2+2=11~. This is the value entering f.",
  "The result is ~f(11)=2(11)-1=21~.");
ask("Apply the same rule twice","For ~f(x)=2x-1~, solve ~ff(x)=17~.",
  order,start(2,1,2),5,"Write f of f of x, avoiding a product of outputs.",
  "We have ~ff(x)=2(2x-1)-1=4x-3~. The equation is ~4x-3=17~.",
  "Thus ~4x=20~ and ~x=5~. Check the path from 5 to 9 to 17.");
ask("Recover a hidden input","Let ~f(x)=3-x~ and ~g(x)=2x+5~. Solve ~gf(x)=15~.",
  order,start(1,2,0),-2,"Run the two operations forward symbolically or undo g first.",
  "The composite is ~2(3-x)+5=11-2x~. Set this equal to 15.",
  "We get ~-2x=4~, so ~x=-2~. Indeed ~f(-2)=5~ and ~g(5)=15~.");
ask("Compare two outputs","Let ~f(x)=x^2~ and ~g(x)=x+4~. Find ~gf(-3)~ followed by ~fg(-3)~.",
  order,start(-3,3,0),[13,1],"Write two separate paths with the same starting input.",
  "For gf, square first and then add 4, obtaining ~9+4=13~.",
  "For fg, add 4 before squaring, giving ~(-3+4)^2=1~. The order requested is 13, 1.","ordered");
ask("A coincidence at one input","For ~f(x)=x^2~ and ~g(x)=x+4~, find the only x at which ~gf(x)=fg(x)~.",
  order,start(0,3,1),-1.5,"Expand both sides. The square terms cancel.",
  "Set ~x^2+4=(x+4)^2=x^2+8x+16~. Cancelling the squared terms leaves ~4=8x+16~.",
  "Thus ~x=-12/8=-3/2~. Equality here does not mean that the rules agree everywhere.");

section("Compare two sets before composing",undefined,10,[7,8,10],
  "For gf to be defined on the entire stated domain of f, every output of f must lie in the domain of g. In symbols ~\\operatorname{range}(f)\\subseteq\\operatorname{dom}(g)~. Check open ends and any missing interior points. One successful input alone cannot establish this inclusion.",
  ["An open end decides","Take ~f(x)=2x-1~ for ~0\\le x<3~ and ~g(u)=1/\\sqrt{5-u}~. The range of f is ~-1\\le u<5~ and g requires ~u<5~. The entire range fits. Including 3 in the first domain would send 5 into a zero divisor."]);
ask("Prepare the landing interval","For ~f(x)=2x-1~ on ~0\\le x\\le3~, enter the lowest and highest values in its range, in that order.",
  fit,start(3,1,0),[-1,5],"Use the fact that the slope is positive.",
  "The minimum occurs at 0 and gives ~f(0)=-1~. The maximum occurs at 3 and gives ~f(3)=5~.",
  "Both ends are included, and every intermediate value occurs. Enter −1 followed by 5.","ordered");
ask("Which outer rules fit?","The range of f is ~-1\\le u\\le5~. Select every outer rule with its largest real domain that accepts this entire range.",
  fit,start(3,1,0),"~g(u)=\\sqrt{5-u}~|~g(u)=\\sqrt{u+1}~","Test both ends and any zero divisor inside the interval.",
  "On the whole interval ~5-u\\ge0~ and ~u+1\\ge0~. Each root can take the value zero.",
  "The reciprocal root is undefined at 5. The rule with divisor ~u-2~ is undefined at the interior value 2.",
  ["~g(u)=\\sqrt{5-u}~","~g(u)=1/\\sqrt{5-u}~","~g(u)=1/(u-2)~","~g(u)=\\sqrt{u+1}~"]);
ask("One bad input","Let ~f(x)=2x-1~ on ~0\\le x\\le4~ and ~g(u)=1/(u-5)~. Find the input that prevents gf from being defined on all of this interval.",
  fit,start(4,3,0),3,"Which input sends 5 to g?",
  "The forbidden input for g is 5. Solve ~f(x)=5~, giving ~2x-1=5~.",
  "The solution ~x=3~ is in the domain of f. This one input rules out gf on the entire interval.");
ask("Move a boundary","Let ~f(x)=2x-1~ on ~0\\le x\\le b~ with ~b>0~. Let ~g(u)=\\sqrt{5-u}~. Find the greatest b for which gf exists on the whole stated interval.",
  fit,start(4,1,0),3,"Compare the largest possible output with 5.",
  "Every output must satisfy ~u\\le5~. The maximum is ~2b-1~, so ~2b-1\\le5~.",
  "This gives ~b\\le3~. Equality works because the outer root may equal zero. The greatest b is 3.");
ask("Same rule, different endpoint","For ~f(x)=2x-1~ and ~g(u)=1/\\sqrt{5-u}~, select every domain of f on which the full composite gf can be formed.",
  fit,start(3,2,0),"~0\\le x<3~|~0\\le x\\le2~","An input of 5 is forbidden for g.",
  "Require ~2x-1<5~, which gives ~x<3~. Every input of f must satisfy this strict condition.",
  "The interval ending just before 3 works, as does the closed interval ending at 2. Including 3 or any larger value fails.",
  ["~0\\le x\\le3~","~0\\le x<3~","~0\\le x\\le2~","~0<x<4~"]);

section("Restrict the first domain explicitly",undefined,12,[12,13,15,17],
  "If the sets do not fit, state that the original composite fails on the whole domain. To construct a new composite, keep only those original inputs whose images are allowed by the outer function. Call that restricted first function F. The requested restricted composite is then gF.",
  ["A new first domain","Suppose ~f(x)=x+2~ is defined on all real numbers and ~g(u)=\\sqrt u~. The output at −3 is negative, so gf cannot be formed on the entire real line. Restrict f to ~x\\ge-2~. Now ~gF(x)=\\sqrt{x+2}~ on the entire new domain."]);
ask("Turn a root into a bound","Take ~f(x)=4-x~ on the real numbers and ~g(u)=\\sqrt u~. Find the largest real input allowed after restricting f for gF.",
  cut,start(5,2,1),4,"The intermediate value must be non-negative.",
  "We require ~4-x\\ge0~. Rearranging gives ~x\\le4~.",
  "The endpoint is valid because ~g(0)=0~. The largest input is 4.");
ask("Exclude the boundary","Let ~f(x)=2x-2~ for real x and ~g(u)=1/\\sqrt u~. Choose the largest domain for the restriction F that allows gF.",
  cut,start(1,3,2),"~x>1~","The intermediate value must be strictly positive.",
  "A positive radicand is needed because the root is a divisor. Require ~2x-2>0~.",
  "Solve to get ~x>1~. The boundary at 1 gives zero and cannot be used.",
  ["~x\\ge1~","~x>1~","~x\\ne1~","~x<1~"]);
ask("A split input set","The first rule is ~f(x)=x^2-4~ on all real numbers and ~g(u)=\\sqrt u~. Select every listed input that can remain in the domain of F.",
  cut,start(0,4,1),"−3|−2|2|5","Look for non-negative values of the quadratic.",
  "We need ~x^2-4\\ge0~. This means ~x\\le-2~ or ~x\\ge2~.",
  "Both boundary values work. The permitted listed values are −3, −2, 2 and 5.",
  ["−3","−2","−1","0","2","5"]);
ask("Two forbidden inputs","For real x take ~f(x)=x^2-4~ and ~g(u)=1/u~. Which two inputs must be removed to obtain the largest domain for gF?",
  cut,start(2,4,3),[-2,2],"Negative outputs are allowed for this outer rule.",
  "The only forbidden input for g is zero. Solve ~x^2-4=0~.",
  "Both −2 and 2 must be removed. All other inputs, including zero, give an allowed intermediate value.");
ask("An upper and lower limit","Restrict ~f(x)=9-x^2~ so that its outputs are in the real domain of ~g(u)=1/\\sqrt u~. How many integers remain in the largest possible domain?",
  cut,start(3,5,2),5,"Strict positivity is required inside the denominator's root.",
  "Require ~9-x^2>0~, giving ~-3<x<3~.",
  "The remaining integers are −2, −1, 0, 1 and 2. There are five.");
ask("Do not forget the original interval","The rule ~f(x)=x^2-4~ is defined for ~-3\\le x<2~. Take ~g(u)=\\sqrt u~. Which domain for F keeps exactly the permitted inputs?",
  cut,start(-2,4,1),"~{-3}\\le x\\le{-2}~","Intersect the two allowed rays with the stated interval.",
  "The outer condition gives ~x\\le-2~ or ~x\\ge2~. The original domain stops before 2, so the second ray contributes nothing.",
  "Within the first ray the allowed values extend from −3 to −2, including both ends.",
  ["~x\\le-2~","~{-3}\\le x\\le{-2}~","~{-3}\\le x<2~","~x\\ge2~"]);

section("Follow the range through both rules",undefined,11,[18,19,21,22],
  "First find the set of all intermediate values. Apply the outer function only to that set. For a square, the value closest to zero gives the lower end of the range. Test whether the boundary heights are actually reached.",
  ["A square after a shift","For ~f(x)=x-1~ with ~-2\\le x\\le2~, the intermediate range is ~-3\\le u\\le1~. With ~g(u)=u^2~ this becomes ~0\\le y\\le9~. At ~x=1~ the intermediate value is zero. Checking only the original endpoints would miss this minimum."]);
ask("Between the two rules","For ~f(x)=x-3~ on ~-2\\le x\\le2~, give the least and greatest intermediate outputs in that order before applying ~g(u)=u^2~.",
  track,start(0,3,0),[-5,-1],"The first rule just subtracts 3.",
  "The first rule is increasing. Its endpoint values are ~-2-3=-5~ and ~2-3=-1~.",
  "Every value between them occurs. The intermediate interval is ~-5\\le u\\le-1~.","ordered");
ask("A square of negative inputs","For ~f(x)=x-3~ on ~-2\\le x\\le2~ and ~g(u)=u^2~, find the minimum and maximum values of gf in that order.",
  track,start(2,3,0),[1,25],"Zero is outside the intermediate range.",
  "The intermediate interval is ~-5\\le u\\le-1~. All these values are negative, so squaring reverses their order.",
  "The nearest value to zero gives ~(-1)^2=1~. The farthest gives ~(-5)^2=25~. Both are attained.","ordered");
ask("Two ways to reach the same height","Take ~f(x)=x~ on ~-2<x\\le2~ and ~g(u)=u^2~. Find the maximum of gf.",
  track,start(-4,0,1),4,"The right endpoint can reach a height lost at the left endpoint.",
  "The value −2 is absent, but 2 is allowed. All intermediate values have absolute value at most 2.",
  "The largest square is ~2^2=4~. It occurs at the included right endpoint.");
ask("Can the output be zero?","For ~f(x)=x-2~ on ~-2\\le x<2~ and ~g(u)=u^2~, choose the range of gf.",
  track,start(4,2,2),"~0<y\\le16~","Find exactly where the intermediate interval ends.",
  "The intermediate values satisfy ~-4\\le u<0~. The square decreases towards zero but never reaches it.",
  "At ~u=-4~ the output is 16. The correct range is ~0<y\\le16~.",
  ["~0\\le y\\le16~","~0<y\\le16~","~0<y<16~","~{-4}\\le y<0~"]);
ask("A turning point survives","Take ~f(x)=x+1~ on ~-2<x<2~ and ~g(u)=u^2~. Which range does gf have?",
  track,start(-2,-1,3),"~0\\le y<9~","Check both zero and the farthest endpoint of the intermediate interval.",
  "Now ~-1<u<3~, including zero at ~x=-1~. The least square is therefore zero.",
  "The height 9 needs 3 or −3. Neither belongs, but the positive values approach 3. Hence ~0\\le y<9~.",
  ["~0<y<9~","~1<y<9~","~0\\le y<9~","~0\\le y\\le9~"]);

section("Preserve a missing value",undefined,10,[23,24,26],
  "Simplification can hide a restriction. Keep the domain of the original first rule alongside the new expression. If a simplified line is missing an input, see which output is lost too. The lab tracks a hole on each number line.",
  ["Cancellation with a condition","Let ~f(x)=1/(x-2)~ for ~x\\ne2~ and ~g(u)=2/u+1~ for ~u\\ne0~. No value of f is zero, so all original inputs work. Then ~gf(x)=2(x-2)+1=2x-3~ with ~x\\ne2~. The missing output is 1."]);
ask("Which input is still missing?","Set ~f(x)=1/(x+1)~ and ~g(u)=2/u~ on their largest real domains. Which input is absent from the domain of gf after simplification?",
  hole,start(-1,-1,0),-1,"Test the original first rule.",
  "The first denominator vanishes at −1, which is excluded. Every allowed value of f is non-zero, so g accepts all of them.",
  "Although ~gf(x)=2(x+1)~, the original input −1 is still missing.");
ask("Which output is lost?","For ~f(x)=1/(x-1)~ and ~g(u)=2/u-2~, which single real value is missing from the range of gf?",
  hole,start(1,1,-2),-2,"Find the height of the simplified line at the forbidden input.",
  "The first rule requires ~x\\ne1~ and never outputs zero. The composite becomes ~2(x-1)-2~ for those inputs.",
  "The height −2 requires ~2(x-1)=0~. This would force the missing input 1. All other heights occur.");
ask("An equation with a trap","Let ~f(x)=1/x~ and ~g(u)=2/u+2~ on their largest domains. How many real solutions does ~gf(x)=2~ have?",
  hole,start(0,0,2),0,"Keep the forbidden input beside the simplified rule.",
  "The simplified equation is ~2x+2=2~ with ~x\\ne0~. Algebra alone gives the candidate zero.",
  "Zero has no image under f and must be rejected. No real solution remains.");
ask("Find a valid preimage","Let ~f(x)=1/(x+2)~ and ~g(u)=2/u+1~. Solve ~gf(x)=11~ on its actual domain.",
  hole,start(1,-2,1),3,"Simplify and check the candidate in the original rules.",
  "We need ~x\\ne-2~. Substitution gives ~2(x+2)+1=11~, so ~2x=6~.",
  "The solution 3 is allowed. Indeed ~f(3)=1/5~ and ~g(1/5)=11~.");
ask("Compare the rules as functions","Suppose ~f(x)=1/(x-2)~ and ~g(u)=2/u~ have their largest domains. The rule ~h(x)=2x-4~ is defined on all reals. Which statements are true?",
  hole,start(2,2,0),"They agree wherever gf is defined|Their domains differ","An expression and its domain together specify a function.",
  "For every ~x\\ne2~, the value of gf is ~2(x-2)=2x-4~. At 2 only h has a value.",
  "The domains differ. Also h reaches zero, while gf cannot, so the two ranges differ too.",
  ["They agree wherever gf is defined","They are identical functions","Their domains differ","Their ranges are equal"]);

section("Exit check",undefined,7,[28,29,30],
  "Write down which function acts first, confirm that its entire range fits and retain all original restrictions. For a final range, inspect both endpoint images and any turning point reachable through the first rule.",
  ["Check a whole domain","For ~f(x)=x^2+1~ on the reals and ~g(u)=\\sqrt{u-1}~, every output of f is at least 1. Hence gf is defined everywhere and ~gf(x)=\\sqrt{x^2}=|x|~. Its range is all non-negative reals."]);
ask("Exit · substitute twice","For ~f(x)=3-x~ and ~g(x)=2x+5~, find ~fg(-2)~ and ~gf(-2)~ in that order.",
  order,start(-2,2,1),[2,15],"Use the two possible intermediate values.",
  "Compute ~g(-2)=1~ and then ~f(1)=2~.",
  "For the other order, ~f(-2)=5~ and ~g(5)=15~. Enter 2 followed by 15.","ordered");
ask("Exit · a strict outer rule","Let ~f(x)=2x-1~ for ~0\\le x\\le b~, where b is a positive integer, and ~g(u)=1/\\sqrt{5-u}~. Find the greatest b for which the entire range of f fits.",
  fit,start(3,2,0),2,"The value 5 itself would cause a zero divisor.",
  "We must have ~2b-1<5~, so ~b<3~.",
  "The greatest integer allowed is 2. Taking 3 would include an input with no second image.");
ask("Exit · a shift followed by a square","Let ~f(x)=x+2~ on ~-2<x\\le2~ and ~g(u)=u^2~. Select the range of gf.",
  track,start(-4,-2,1),"~0<y\\le16~","The intermediate interval is entirely positive.",
  "Adding 2 gives ~0<u\\le4~. Squaring is increasing on this interval.",
  "The lower limit 0 is excluded but the height 16 is attained at ~x=2~. Thus ~0<y\\le16~.",
  ["~0\\le y\\le16~","~0<y<16~","~0<y\\le16~","~4\\le y\\le16~"]);

export const p1CompositeDeck=assemble(advancedLessons.find(l=>l.id==="p1Composite")!,groups,cards,{model:order,seed:start(4,4,0)},{
  hook:"Both endpoints can pass through two rules while an input in the middle fails. How can we decide whether a composite works for the whole domain?",
  objective:"Form composites in the correct order, check range inclusion and determine actual domains and ranges.",
  success:"I can state when gf exists on the whole domain of f, make any restriction explicit and keep missing inputs after simplifying.",
  codes:"9709 P1 · 1.2 Functions · Composition and domains",
  homework:"For ~f(x)=2x-1~ and ~g(x)=x^2+2~, solve ~fg(x)=21~. Restrict ~h(x)=x^2-9~ so that ~1/\\sqrt{h(x)}~ exists. Find the range of ~(x-1)^2~ on ~-2<x\\le2~. Show endpoint inclusion in each domain or range.",
  examples,notes:[
    ["Order","In gf the rule f acts first. Substitute a whole expression in brackets."],
    ["Compatibility","Every reached value of f must be allowed by g. Check holes and endpoint inclusion."],
    ["Restriction","If inclusion fails, state the failure before explicitly restricting the first domain."],
    ["Range","Pass the entire intermediate interval through the second rule. Check its turning points."],
    ["Simplification","Cancelling an expression cannot make a previously undefined input valid."]
  ]
});
