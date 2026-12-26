import {additionalLessons} from "./public-additional-lessons";
import type {AmExpEquationsModel} from "./public-am-exp-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmExpEquationsModel>();
const match="amExponentMatch",power="amIsolateExp",rates="amTwoRates",roots="amPositiveRoots";
const single=(i:number,t:number)=>[i,1,1,0,0,t];
const counts=["No real solution","One real solution","Two real solutions","Every real number"];

section("Match the bases first",undefined,9,[1,3,4],
  "A fixed positive base other than 1 gives different outputs for different exponents. Rewrite both sides in one base, keeping brackets round the entire exponent. The lines in the experiment show the exponents after rewriting.",
  ["Find the crossing","Solve ~3^{2x+1}=27^{x-1}~. Since ~27=3^3~, the right side is ~3^{3(x-1)}~. Match exponents to get ~2x+1=3x-3~, so ~x=4~. Check that each side is ~3^9~."]);
ask("Keep both terms inside the brackets","Which equation follows from ~2^{3x-1}=4^{x+2}~ after writing both sides as powers of 2?",match,[2,3,-1,2,2],"~3x-1=2(x+2)~",
  "Replace 4 by a square before using the power of a power rule.","The right side is ~(2^2)^{x+2}=2^{2(x+2)}~. The 2 multiplies both terms of the exponent.",
  "So ~3x-1=2(x+2)~. Solving gives ~x=5~, and both exponents are 14.",
  ["~3x-1=2x+2~","~3x-1=2(x+2)~","~3x-1=4(x+2)~","~3x-1=x+4~"]);
ask("A cube on the right","Solve ~3^{x+3}=27^{x-1}~.",match,[3,1,3,3,-1],3,
  "Replace 27 with a power of 3.","The right exponent in base 3 is ~3(x-1)~. Equating gives ~x+3=3x-3~.",
  "Hence ~2x=6~ and ~x=3~. The check is ~3^6=27^2~.");
ask("Use a reciprocal base","Solve ~5^{2x+1}=(1/5)^{x-2}~. Give the exact value of x.",match,[5,2,1,-1,-2],"1/3",
  "Write one fifth as a negative power of 5.","The right side is ~5^{-(x-2)}~. Thus ~2x+1=-x+2~.",
  "Collect terms to get ~3x=1~, giving ~x=1/3~. Each exponent in base 5 is ~5/3~.");
ask("A fixed gap","How many real solutions does ~4^{2x-3}=16^{x+1}~ have?",match,[4,2,-3,2,1],counts[0],
  "Compare the slopes of the two exponents in base 4.","We would need ~2x-3=2(x+1)~. Subtracting ~2x~ gives ~-3=2~.",
  "This is impossible. The exponent lines stay five units apart.",counts);
ask("Two descriptions of one power","Classify the solutions of ~2^{-2x+4}=(1/4)^{x-2}~.",match,[2,-2,4,-2,-2],counts[3],
  "The exponent of 2 in one quarter is −2.","On the right, ~-2(x-2)=-2x+4~. This is exactly the left exponent.",
  "The two sides agree for every real x. Substitution of just one value would not prove this.",counts);

section("Use logarithms to find a power",undefined,9,[6,7,8,10],
  "For a positive base a other than 1, the equation ~a^x=b~ has exactly one real solution if ~b>0~. Take the same logarithm on both sides and use the power law. Estimate the sign before calculating.",
  ["A target between powers","Solve ~3^x=15~. Since ~9<15<27~, expect ~2<x<3~. Taking natural logs gives ~x\\ln 3=\\ln 15~. Divide to find ~x=\\ln 15/\\ln 3\\approx2.465~ to three decimal places."]);
ask("Two routes to the same answer","Which two expressions give the solution of ~5^x=19~? Here ~\\lg~ denotes a logarithm to base 10.",power,single(3,19),"~\\ln 19/\\ln 5~|~\\lg 19/\\lg 5~",
  "Choose one logarithm key and use it on both sides.","Taking natural logs gives ~x\\ln 5=\\ln 19~. Taking common logs gives ~x\\lg 5=\\lg 19~.",
  "Each route puts the logarithm of 19 on top and the logarithm of 5 below.",
  ["~\\ln 19/\\ln 5~","~\\lg 5/\\lg 19~","~\\ln(19/5)~","~\\lg 19/\\lg 5~"]);
ask("Just short of the next integer","Solve ~2^x=29~ to three decimal places.",power,single(1,29),"4.858",
  "Check the answer against the fourth and fifth powers of 2.","From ~16<29<32~ we know ~4<x<5~. Take natural logs and divide by ~\\ln 2~.",
  "The value is ~x=\\ln 29/\\ln 2\\approx4.857981~, giving 4.858.","precision");
ask("A decreasing exponential","Solve ~(1/2)^x=6~ to three decimal places.",power,single(0,6),"-2.585",
  "A base between zero and one needs a negative exponent for an output above one.","The equation gives ~x\\ln(1/2)=\\ln 6~. The coefficient of x is negative.",
  "So ~x=\\ln 6/\\ln(1/2)\\approx-2.584963~, giving −2.585. The output lies between 4 and 8.","precision");
ask("A target below one","Find x when ~10^x=0.5~. Give four decimal places.",power,single(5,0.5),"-0.3010",
  "A power of ten between 0.1 and 1 has exponent between −1 and 0.","Take base 10 logarithms. This gives ~x=\\lg(0.5)\\approx-0.301029996~.",
  "To four decimal places the answer is −0.3010. Keep the final zero.","precision");
ask("Can the output reach zero?","How many real solutions does ~3^x=0~ have?",power,single(2,0),counts[0],
  "Think about large negative exponents. Is a reciprocal ever exactly zero?","Every real power of 3 is positive. For example, ~3^{-n}=1/3^n>0~ for positive n.",
  "The values can approach zero but never equal it. Taking a logarithm of zero is invalid.",counts);

section("Isolate the exponential term",undefined,12,[11,12,14,16],
  "Undo any outside addition and multiplication before taking logarithms. Check the sign of the isolated power. A logarithm recovers the entire exponent, so solve the remaining linear equation for the original variable.",
  ["Work from outside to inside","Solve ~2e^{3x+2}+1=9~. Subtract 1, then divide by 2 to obtain ~e^{3x+2}=4~. Take ln to get ~3x+2=\\ln 4~. Hence ~x=(\\ln 4-2)/3\\approx-0.205~ to three decimal places."]);
ask("Remove the outside shift","Solve ~4\\cdot3^x+5=41~ exactly.",power,[2,4,1,0,5,41],2,
  "Remove the 5 first. The exponent applies only to the 3.","Subtract 5 to get ~4\\cdot3^x=36~. Dividing by 4 leaves ~3^x=9~.",
  "Since ~9=3^2~, we have ~x=2~. Check that ~4\\cdot9+5=41~.");
ask("Recover the whole exponent","Solve ~3e^{2x-1}=18~. Give x to three decimal places.",power,[4,3,2,-1,0,18],"1.396",
  "Divide by 3 before using the natural logarithm.","We obtain ~e^{2x-1}=6~, hence ~2x-1=\\ln 6~.",
  "Add 1 and divide by 2. Thus ~x=(1+\\ln 6)/2\\approx1.395880~, which rounds to 1.396.","precision");
ask("Keep the negative multiplier","Solve ~5e^{-2x}+1=3~ to four decimal places.",power,[4,5,-2,0,1,3],"0.4581",
  "After isolating the power, decide whether its exponent is positive or negative.","Subtract 1 and divide by 5 to obtain ~e^{-2x}=2/5~. Then ~-2x=\\ln(2/5)~.",
  "Divide by −2 to get ~x=-\\ln(2/5)/2\\approx0.458145~. The required answer is 0.4581.","precision");
ask("Stop before taking logs","Classify the real solutions of ~4e^{3x}+6=5~.",power,[4,4,3,0,6,5],counts[0],
  "Compare the target with the outside shift.","Subtract 6 to get ~4e^{3x}=-1~, so ~e^{3x}=-1/4~.",
  "The exponential is always positive. No real x gives this target.",counts);
ask("A small difference","Solve ~2\\cdot5^{1-3x}=9~. Give x to four decimal places.",power,[3,2,-3,1,0,9],"0.0218",
  "Carry the full logarithm quotient until the end.","We have ~5^{1-3x}=4.5~. Taking logs gives ~1-3x=\\ln(4.5)/\\ln 5~.",
  "So ~x=(1-\\ln(4.5)/\\ln 5)/3\\approx0.02182139~, giving 0.0218.","precision");
ask("A fading signal","A sensor reads ~S=2+8e^{-t}~ after t seconds. When does the reading reach 3.5? Enter the time in seconds to three decimal places. The model uses x for time.",power,[4,8,-1,0,2,3.5],"1.674",
  "Remove the background reading of 2. Check your time is positive.","Set ~2+8e^{-t}=3.5~. This gives ~e^{-t}=1.5/8=3/16~.",
  "Hence ~t=-\\ln(3/16)=\\ln(16/3)\\approx1.673976~ seconds. The answer is 1.674.","precision");

section("Compare two rates",undefined,10,[17,19,21],
  "When both sides vary with x, divide by one exponential term, which is always positive. Combine the factors with the same exponent into one power. Check equal growth factors separately before dividing by a logarithm.",
  ["Measure the catch-up time","Solve ~2\\cdot6^x=10\\cdot3^x~. Divide both sides by ~2\\cdot3^x~ to obtain ~(6/3)^x=5~. Then ~x=\\ln 5/\\ln 2\\approx2.322~. The left side starts lower but grows faster."]);
ask("Divide out a growing factor","Find the value of x for which ~3\\cdot4^x=12\\cdot2^x~.",rates,[3,4,12,2,0],2,
  "Divide by the entire expression ~3\\cdot2^x~.","The equation becomes ~(4/2)^x=12/3~, which is ~2^x=4~.",
  "So ~x=2~. Both sides give 48. Try this value and look for equal shares.");
ask("A ratio that is not an integer","Solve ~2\\cdot5^x=15\\cdot3^x~ to three decimal places.",rates,[2,5,15,3,4],"3.944",
  "Keep the ratio of the bases as a fraction.","Division by ~2\\cdot3^x~ gives ~(5/3)^x=15/2~. Take natural logarithms.",
  "Now ~x=\\ln(15/2)/\\ln(5/3)\\approx3.944405~, giving 3.944.","precision");
ask("Meet before zero","Solve ~18\\cdot6^x=2\\cdot2^x~ exactly.",rates,[18,6,2,2,0],-2,
  "The left side starts higher and grows faster. Test a negative value of x.","Divide by ~18\\cdot2^x~ to get ~3^x=1/9~. The right side equals ~3^{-2}~.",
  "So ~x=-2~. Substitution gives ~18/36=2/4=1/2~.");
ask("Equal growth factors","How many real solutions does ~7\\cdot3^x=12\\cdot3^x~ have?",rates,[7,3,12,3,1],counts[0],
  "Divide by a positive common factor.","Since ~3^x>0~, dividing both sides by it is valid for all real x. This would require ~7=12~.",
  "There is no solution. Matching growth factors preserve the unequal ratio of the starting values.",counts);
ask("The first whole round","After n rounds, two point totals are ~A=3\\cdot5^n~ and ~B=17\\cdot3^n~. Find the first non-negative integer n for which A exceeds B. The model uses x for the round number.",rates,[3,5,17,3,3],4,
  "Locate equality first. Test the integers on either side of the crossing.","Equality occurs when ~(5/3)^n=17/3~, at ~n=\\ln(17/3)/\\ln(5/3)\\approx3.396~. The ratio A to B increases.",
  "At 3 the totals are 375 and 459. At 4 they are 1875 and 1377. The first round with A ahead is 4.");

section("Find the positive candidates",undefined,13,[22,23,24,26],
  "When one exponent is twice another, try a substitution such as ~t=2^x~. Then ~4^x=t^2~. Solve the quadratic in t, reject zero and negative roots, and recover x from each remaining value.",
  ["Two roots, one admissible value","Solve ~4^x-3\\cdot2^x-4=0~. Write ~t=2^x>0~. The equation becomes ~t^2-3t-4=(t-4)(t+1)=0~. Reject ~t=-1~. The positive value ~t=4~ gives ~2^x=4~, so ~x=2~. Check that ~16-12-4=0~."]);
ask("Keep two positive roots","Solve ~4^x-6\\cdot2^x+8=0~. Enter both real values of x.",roots,[1,-6,8],[1,2],
  "Use the substitution ~t=2^x~. Both roots of the quadratic can be used.","Then ~t^2-6t+8=(t-2)(t-4)=0~, so ~t=2~ or ~t=4~.",
  "Both are positive. From ~2^x=2~ or ~2^x=4~ we obtain ~x=1~ or ~x=2~.");
ask("Reject a negative candidate","Find the real solution of ~9^x-3^x-6=0~.",roots,[2,-1,-6],1,
  "Write ~9^x=(3^x)^2~. Which root of the new quadratic is impossible for a power?","Let ~t=3^x~. Then ~t^2-t-6=(t-3)(t+2)=0~, giving 3 and −2.",
  "Reject −2 since ~3^x>0~. The equation ~3^x=3~ gives ~x=1~, and ~9-3-6=0~.");
ask("Count a repeated root once","Which value solves ~e^{2x}-4e^x+4=0~?",roots,[4,-4,4],"~\\ln 2~",
  "Use ~t=e^x~ and complete the square.","We obtain ~t^2-4t+4=(t-2)^2=0~. The repeated root is ~t=2~.",
  "Solve ~e^x=2~ to obtain ~x=\\ln 2~. There is just one distinct solution.",
  ["~2~","~\\ln 2~","~-\\ln 2~","~\\ln 4~"]);
ask("Real roots in the wrong region","How many real solutions does ~4^x+5\\cdot2^x+6=0~ have?",roots,[1,5,6],counts[0],
  "Decide whether each intercept lies in the allowed half of the t-axis.","With ~t=2^x~, the equation is ~(t+2)(t+3)=0~. The candidate values are −2 and −3.",
  "Both are negative. Neither can equal ~2^x~, so the original equation has no real solution.",counts);
ask("A zero root is also excluded","Solve ~25^x-4\\cdot5^x=0~. Give x to four decimal places.",roots,[3,-4,0],"0.8614",
  "Factor out a power of 5 and check whether that factor can vanish.","With ~t=5^x~, we obtain ~t(t-4)=0~. Reject ~t=0~, leaving ~5^x=4~.",
  "This gives ~x=\\ln 4/\\ln 5\\approx0.8613531~, which rounds to 0.8614.","precision");
ask("Two exact logarithmic solutions","Select both real solutions of ~e^{2x}-5e^x+5=0~.",roots,[4,-5,5],"~\\ln((5-\\sqrt5)/2)~|~\\ln((5+\\sqrt5)/2)~",
  "Solve the quadratic in ~e^x~ first. Take a logarithm of each entire positive root.","With ~t=e^x~, the quadratic formula gives ~t=(5\\pm\\sqrt{25-20})/2=(5\\pm\\sqrt5)/2~.",
  "Both values are positive since ~5>\\sqrt5~. So ~x=\\ln((5-\\sqrt5)/2)~ or ~x=\\ln((5+\\sqrt5)/2)~.",
  ["~(5-\\sqrt5)/2~","~\\ln((5-\\sqrt5)/2)~","~\\ln((5+\\sqrt5)/2)~","~(5+\\sqrt5)/2~"]);

section("Exit check",undefined,7,[28,29,30],
  "Decide between a common base, an isolated power and a quadratic substitution. Check that you have reported x and that every proposed value works in the original equation.",
  ["Check the variable","If ~t=3^x~ and the only positive candidate is ~t=1~, the answer is ~x=0~. A zero value of x is allowed because ~3^0=1~. A zero value of t would be impossible."]);
ask("Exit · match powers","Find x if ~2^{4x-3}=8^{x+1}~.",match,[2,4,-3,3,1],6,
  "Convert 8 to a power of 2.","Match the exponents to obtain ~4x-3=3(x+1)=3x+3~.",
  "Subtract ~3x~ and add 3 to give ~x=6~. Both exponents are then 21.");
ask("Exit · undo the shift","Solve ~7e^{1-2x}-2=26~. Give x to three decimal places.",power,[4,7,-2,1,-2,26],"-0.193",
  "Add 2 and divide by 7 first.","The equation becomes ~e^{1-2x}=4~, hence ~1-2x=\\ln 4~.",
  "Rearrange to get ~x=(1-\\ln 4)/2\\approx-0.193147~, giving −0.193.","precision");
ask("Exit · return to x","Find both real solutions of ~9^x-10\\cdot3^x+9=0~.",roots,[2,-10,9],[0,2],
  "Store ~3^x~ as t. The number 1 is a valid power.","Then ~t^2-10t+9=(t-1)(t-9)=0~, giving two positive roots, 1 and 9.",
  "From ~3^x=1~ or ~3^x=9~ we obtain ~x=0~ or ~x=2~. The original checks are ~1-10+9=0~ and ~81-90+9=0~.");

export const amExpEquationsDeck=assemble(additionalLessons[11],groups,cards,{model:match,seed:[3,2,1,3,-1]},{
  hook:"Two totals multiply by different factors each round. Can the smaller total take the lead, and in which whole round?",
  objective:"Solve exponential equations using equal bases and logarithms, including equations that reduce to a quadratic in a positive power.",
  success:"I can choose a method, isolate a positive power, recover every valid x and check a solution in the original equation.",
  codes:"0606 · 6.3 · Exponential equations",
  homework:"Design two growing totals that are equal at round 3. Show which leads in round 4. Then write a quadratic in a power with one positive and one negative candidate and solve it.",
  examples,notes:[
    ["Shared base","For ~a>0~, ~a\\ne1~, the equation ~a^u=a^v~ is equivalent to ~u=v~. Multiply the entire exponent when changing a power of a power."],
    ["Isolate","For ~a>0~, ~a\\ne1~, ~a^x=b~ has the solution ~x=\\ln b/\\ln a~ if ~b>0~. For ~b\\le0~ there is no real solution."],
    ["Natural exponentials","For ~b>0~, ~e^{mx+c}=b~ gives ~mx+c=\\ln b~. Subtract c and divide by m if ~m\\ne0~."],
    ["Two rates","For positive quantities, ~Ar^x=Bs^x~ gives ~(r/s)^x=B/A~. If the factors r and s agree, compare A and B directly."],
    ["Substitution","For ~a>0~, ~a\\ne1~, set ~t=a^x~ and replace ~a^{2x}~ by ~t^2~. Retain only positive t, then find each x."]
  ]
});
