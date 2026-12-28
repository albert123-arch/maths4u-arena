import {advancedLessons} from "./public-advanced-lessons";
import type {P3ExponentialEquationsModel} from "./public-p3-exponential-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ExponentialEquationsModel>();
const common="p3SameBase",logs="p3TakeLogs",both="p3TwoPowers",grow="p3GrowthThreshold",decay="p3DecayThreshold";
const start=(...v:number[])=>[...v,0];


section("Look for a common base first",undefined,9,[1,2,4],
  "If both positive expressions can be written as powers of the same valid base, equality means their exponents are equal. Multiply each complete exponent when raising a power to another power. In this lesson log denotes the base 10 logarithm.",
  ["A common base of 3","Solve ~27^{x-1}=9^{x+1}~. Rewrite as ~3^{3(x-1)}=3^{2(x+1)}~. Thus ~3x-3=2x+2~, giving ~x=5~. Both original sides equal ~3^{12}~."]);
ask("Match two powers of 2","Solve ~4^{x+1}=8^x~.",
  common,start(0,0,0),2,"Express 4 and 8 using the base 2.",
  "Write ~2^{2(x+1)}=2^{3x}~. The indices give ~2x+2=3x~.",
  "Hence ~x=2~. Check ~4^3=8^2=64~.");
ask("A half-integer solution","Solve ~9^{x-1}=27~.",
  common,start(2,1,0),"5/2","Use the base 3 and keep the brackets.",
  "The exponents satisfy ~2(x-1)=3~.",
  "This gives ~2x=5~, so ~x=5/2~. Check ~9^{3/2}=27~.");
ask("A single index","Find x if ~2^{2x-1}=8~.",
  common,start(1,2,0),2,"Write 8 as the third power of 2.",
  "Equal bases require ~2x-1=3~.",
  "Hence ~2x=4~ and ~x=2~. The exponent is then 3.");
ask("Scale the whole index","Solve ~5^x=25^{x-2}~.",
  common,start(3,3,0),4,"The exponent on 25 has two terms.",
  "Use ~25=5^2~. Equating powers of 5 gives ~x=2(x-2)=2x-4~.",
  "Thus ~x=4~. Both sides equal 625.");
ask("A reciprocal power","Solve ~(1/2)^{x-2}=4~.",
  common,start(-1,5,0),0,"A reciprocal base reverses the sign of the whole exponent.",
  "Rewrite the left side as ~2^{-(x-2)}~. Then ~2-x=2~.",
  "This gives ~x=0~. Substitution yields ~(1/2)^{-2}=4~.");

section("Take the same logarithm on both sides",undefined,10,[6,7,8,9],
  "For a positive target c, ~a^{f(x)}=c~ gives ~f(x)\\log a=\\log c~. Isolate the whole index first. Keep logarithms unrounded throughout the calculation. Round only the requested final value.",
  ["A target between two powers","Solve ~3^{x+1}=20~. Take logs to obtain ~(x+1)\\log 3=\\log 20~. Hence ~x=\\frac{\\log 20}{\\log 3}-1\\approx1.727~. This is between 1 and 2, consistent with ~9<20<27~."]);
ask("Between two integers","Solve ~2^x=7~. Give x to 3 decimal places.",
  logs,start(2,0,0),"2.807","Which two consecutive powers of 2 enclose 7?",
  "Since ~2^2<7<2^3~, expect ~2<x<3~. Taking logs gives ~x\\log 2=\\log 7~.",
  "Hence ~x=\\frac{\\log 7}{\\log 2}\\approx2.807~ to 3 decimal places.","precision");
ask("An affine index","Solve ~3^{2x-1}=11~. Give x to 3 decimal places.",
  logs,start(1,1,0),"1.591","Divide by the logarithm of 3, add 1 and halve.",
  "Taking logs gives ~(2x-1)\\log 3=\\log 11~. Thus ~2x-1=\\frac{\\log 11}{\\log 3}~.",
  "It follows that ~x=\\frac12(1+\\frac{\\log 11}{\\log 3})\\approx1.591~.","precision");
ask("A negative solution","Solve ~5^{x+2}=17~. Give x to 3 decimal places.",
  logs,start(0,2,0),"-0.240","The required exponent lies between 1 and 2.",
  "Use ~(x+2)\\log 5=\\log 17~. Rearranging gives ~x=\\frac{\\log 17}{\\log 5}-2~.",
  "This is approximately ~-0.239626~, which rounds to ~-0.240~ at 3 decimal places.","precision");
ask("A decreasing exponent","Solve ~4^{2-x}=7~. Give x to 3 decimal places.",
  logs,start(1,3,0),"0.596","The unknown appears with a negative coefficient.",
  "Taking logarithms gives ~2-x=\\frac{\\log 7}{\\log 4}~.",
  "Thus ~x=2-\\frac{\\log 7}{\\log 4}\\approx0.596~. This lies between 0 and 1, as ~4<7<16~.","precision");
ask("Use base 10 directly","Solve ~10^{2x}=3~. Give x to 3 decimal places.",
  logs,start(0,4,0),"0.239","Use the value of the base 10 logarithm of 10.",
  "Taking logs gives ~2x\\log 10=\\log 3~. Since ~\\log 10=1~, this is ~2x=\\log 3~.",
  "Therefore ~x=\\frac12\\log 3\\approx0.239~.","precision");

section("Collect indices on both sides",undefined,12,[11,12,14,15],
  "When the bases differ, take logarithms of both positive sides. Expand the brackets, collect all x terms on one side and constants on the other, then factor out x. If its coefficient vanishes, check whether the resulting statement is true or false.",
  ["Collect a sum of logarithms","Solve ~2^x=3^{2-x}~. Then ~x\\log 2=(2-x)\\log 3~ gives ~x(\\log 2+\\log 3)=2\\log 3~. Hence ~x=2\\log 3/\\log 6\\approx1.226~."]);
ask("Two moving exponents","Solve ~3^{x+1}=2^{x+2}~. Give x to 3 decimal places.",
  both,start(1,0,0),"0.710","Collect the two terms containing x before simplifying constants.",
  "Taking logs yields ~(x+1)\\log 3=(x+2)\\log 2~. Thus ~x(\\log 3-\\log 2)=2\\log 2-\\log 3~.",
  "So ~x=\\frac{\\log(4/3)}{\\log(3/2)}\\approx0.709511~, giving ~0.710~ to 3 decimal places.","precision");
ask("Factor out the unknown","Solve ~2^{2x-1}=3^x~. Give x to 3 decimal places.",
  both,start(2,1,0),"2.409","Track the constant term produced by the negative one.",
  "Taking logs gives ~2x\\log 2-\\log 2=x\\log 3~.",
  "Hence ~x\\log(4/3)=\\log 2~, so ~x=\\frac{\\log 2}{\\log(4/3)}\\approx2.409~.","precision");
ask("One extra factor","Solve ~5^x=2^{x+1}~. Give x to 3 decimal places.",
  both,start(1,2,0),"0.756","The right side is twice a power of 2.",
  "Taking logs gives ~x\\log 5=x\\log 2+\\log 2~.",
  "Thus ~x(\\log 5-\\log 2)=\\log 2~, and ~x=\\frac{\\log 2}{\\log(5/2)}\\approx0.756~.","precision");
ask("Constants on opposite sides","Solve ~3^{2x+1}=5^{x-1}~. Give x to 3 decimal places.",
  both,start(-4,3,0),"-4.607","The two constant log terms combine with the same negative sign.",
  "Write ~(2x+1)\\log 3=(x-1)\\log 5~. Collect to obtain ~x(2\\log 3-\\log 5)=-\\log 5-\\log 3~.",
  "Therefore ~x=-\\frac{\\log 15}{\\log(9/5)}\\approx-4.607~.","precision");
ask("The same coefficient on each side","How many real solutions satisfy ~4^{x+1}=2^{2x-1}~?",
  common,start(0,0,0),0,"Try a common base before dividing by any coefficient.",
  "Writing both powers in base 2 gives ~2x+2=2x-1~.",
  "The x terms cancel, leaving the false statement ~2=-1~. There are no real solutions.");

section("Read which side of the boundary works",undefined,10,[16,17,18],
  "Taking base 10 logarithms preserves a strict or non-strict inequality between positive quantities. When collecting terms, check the sign of the coefficient of x before dividing. A negative coefficient reverses the comparison. For integer questions, test the neighbouring integers in the original inequality.",
  ["An exact boundary","Solve ~2^{x+1}\\le16~. Since the base 2 is greater than one, ~x+1\\le4~, so ~x\\le3~. The greatest integer is 3. With a strict inequality it would be 2."]);
ask("Cross a target","Find the least integer n such that ~2^n>13~.",
  grow,start(3,0,3),4,"Use the two powers surrounding 13.",
  "Taking logs gives ~n>\\log 13/\\log 2\\approx3.7004~.",
  "Check ~2^3=8~ and ~2^4=16~. The least qualifying integer is 4.");
ask("Strict or inclusive","Find the least integer n for ~3^{n-1}>9~ and then for ~3^{n-1}\\ge9~.",
  grow,start(3,1,3),[4,3],"Equality at an integer boundary changes the answer.",
  "Compare with ~3^2~. The strict case requires ~n-1>2~, hence ~n>3~.",
  "The first integer is 4. Allowing equality gives ~n\\ge3~, so the second answer is 3.","ordered");
ask("A non-integer upper limit","Find the greatest integer n with ~5^{2n-1}<8~.",
  grow,start(1,2,1),1,"The increasing base preserves the direction.",
  "Taking logs gives ~n<\\frac12(1+\\frac{\\log 8}{\\log 5})\\approx1.1460~.",
  "At ~n=1~ the power is 5. At ~n=2~ it is 125. The greatest integer that works is 1.");
ask("An increasing base with a decreasing index","Solve ~2^{3-x}\\ge4~.",
  grow,start(1,3,4),"x ≤ 1","Compare indices first, then divide by the coefficient of x.",
  "The base is increasing, so ~3-x\\ge2~. Subtract 3 to get ~-x\\ge-1~.",
  "Multiplication by ~-1~ reverses the direction. Thus ~x\\le1~, including the point of equality.",
  ["x ≥ 1","x < 1","x ≤ 1","x > 1"]);
ask("A growth model","An index starts at 20 and multiplies by 1.4 after each complete period. After how many periods does it first exceed 100?",
  grow,start(4,4,3),5,"Divide both sides by the starting value.",
  "Solve ~20(1.4)^n>100~, so ~n>\\log 5/\\log(1.4)\\approx4.7833~.",
  "After 4 periods the index is 76.832 and after 5 it is 107.5648. The first crossing occurs after 5 periods.");

section("Handle a base below one",undefined,12,[21,22,23,25],
  "For ~0<a<1~, the function ~a^x~ decreases and ~\\log a<0~. Dividing by this logarithm reverses the inequality. If another negative factor multiplies x, check the full coefficient. Verify the direction using an easy test input.",
  ["A decay boundary","Solve ~0.5^x\\le0.2~. We have ~x\\log(0.5)\\le\\log(0.2)~. Divide by a negative number to get ~x\\ge\\log(0.2)/\\log(0.5)\\approx2.322~. The first integer solution is 3, since ~0.25>0.2~ and ~0.125<0.2~."]);
ask("A strict decay condition","Solve ~0.5^x<0.125~.",
  decay,start(3,0,1),"x > 3","Write the target as a power of one half.",
  "Since ~0.125=0.5^3~ and the base is below one, the smaller height corresponds to the larger exponent.",
  "Hence ~x>3~. At ~x=3~ equality holds, so the endpoint is excluded.",
  ["x < 3","x ≥ 3","x > 3","x ≤ 3"]);
ask("Decay after complete periods","A quantity retains 80% after each period. Find the least whole number of periods after which it is below 40% of its original size.",
  decay,start(4,1,1),5,"Compare the retained fraction with 0.4.",
  "We need ~0.8^n<0.4~. Dividing by ~\\log(0.8)<0~ gives ~n>\\log(0.4)/\\log(0.8)\\approx4.1063~.",
  "After 4 periods the fraction is 0.4096 and after 5 it is 0.32768. Thus 5 periods are needed.");
ask("Compare decreasing powers","Solve ~0.5^{2x-1}\\ge0.5^3~.",
  decay,start(2,2,4),"x ≤ 2","A greater height requires a smaller or equal exponent.",
  "Because the common base is decreasing, ~2x-1\\le3~.",
  "Thus ~2x\\le4~ and ~x\\le2~. Equality at 2 is allowed.",
  ["x ≥ 2","x ≤ 2","x < 2","x > 2"]);
ask("Two changes of direction","Solve ~0.25^{3-x}<0.5~.",
  decay,start(2,3,1),"x < 5/2","Write both sides as powers of one half.",
  "We obtain ~0.5^{6-2x}<0.5^1~, so ~6-2x>1~ since the base is decreasing.",
  "Now ~-2x>-5~. Division by ~-2~ reverses the order again, giving ~x<5/2~.",
  ["x > 5/2","x ≤ 5/2","x ≥ 5/2","x < 5/2"]);
ask("Last value still above a limit","Find the greatest non-negative integer n such that ~0.7^n\\ge0.2~.",
  decay,start(5,4,4),4,"Expect an upper limit on the number of periods.",
  "Divide by the negative logarithm to obtain ~n\\le\\log(0.2)/\\log(0.7)\\approx4.5123~.",
  "Check ~0.7^4=0.2401~ and ~0.7^5=0.16807~. The greatest allowed integer is 4.");
ask("A shifted time index","Find the least integer n such that ~0.75^{n+1}<0.3~.",
  decay,start(3,5,1),4,"Undo the shift after dividing by a negative logarithm.",
  "Taking logs gives ~n+1>\\log(0.3)/\\log(0.75)~, so ~n>3.1850\\ldots~.",
  "At ~n=3~, ~0.75^4\\approx0.3164~. At ~n=4~, ~0.75^5\\approx0.2373~. The least integer is 4.");
ask("Two growing sides","Find the least integer n for which ~3^{n+1}>2^{n+2}~.",
  grow,start(0,5,3),1,"Divide by the positive quantity two to the power n.",
  "The inequality becomes ~(3/2)^n>4/3~. The base is greater than one, so ~n>\\log(4/3)/\\log(3/2)\\approx0.7095~.",
  "At zero we have ~3<4~. At 1 we have ~9>8~. The least integer is 1.");

section("Verify before rounding",undefined,7,[28,29,30],
  "Use the original equation to check your estimate. A comparison with a rounded value can change the answer near a boundary. For an integer result check both the proposed input and its nearest competitor.",
  ["A final inequality","For ~2^{x+1}<3^x~, divide by ~2^x~ to obtain ~2<(3/2)^x~. Thus ~x>\\log 2/\\log(3/2)\\approx1.7095~. The least integer is 2. At 1 the inequality fails, while at 2 it reads ~8<9~."]);
ask("Exit · collect both indices","Solve ~4^x=7^{x-1}~. Give x to 3 decimal places.",
  both,start(4,5,0),"3.477","Collect the x terms on the same side before dividing.",
  "Taking logs gives ~x\\log 4=(x-1)\\log 7~, so ~x(\\log 7-\\log 4)=\\log 7~.",
  "Thus ~x=\\frac{\\log 7}{\\log(7/4)}\\approx3.477~.","precision");
ask("Exit · first greater value","Find the least integer n with ~1.5^n>9~.",
  logs,start(5,5,3),6,"Compare powers on both sides of the computed boundary.",
  "Since ~\\log(1.5)>0~, the inequality gives ~n>\\log 9/\\log(1.5)\\approx5.4190~.",
  "The fifth power is 7.59375 and the sixth is 11.390625. The least qualifying integer is 6.");
ask("Exit · include the boundary","Find the greatest integer n such that ~0.5^{2n-1}\\ge0.125~.",
  decay,start(2,2,4),2,"Express 0.125 as a power of one half.",
  "We have ~0.125=0.5^3~. Since the base is decreasing, ~2n-1\\le3~, giving ~n\\le2~.",
  "Equality occurs at 2 and the next integer gives ~0.5^5<0.125~. The greatest integer is 2.");

export const p3ExponentialEquationsDeck=assemble(advancedLessons.find(l=>l.id==="p3ExponentialEquations")!,groups,cards,{model:decay,seed:start(4,1,1)},{
  hook:"Two quantities fall below the same threshold. Why can rounding a time to the nearest integer give the wrong first period?",
  objective:"Solve equations with unknown indices and inequalities with increasing or decreasing exponential functions.",
  success:"I can collect complete indices, justify a change of inequality direction and check an integer boundary.",
  codes:"9709 P3 · 3.2 Logarithmic and exponential functions · Exponential equations and inequalities",
  homework:"Solve ~8^{x-1}=4^{x+2}~ exactly. Solve ~5^{2x}=3^{x+1}~ to 3 decimal places. A model retains 85% per day. Determine the first complete day below half of the initial amount and check the previous day.",
  examples,notes:[
    ["Common base","Convert both sides before matching the complete exponents."],
    ["Taking logs","For two positive sides take the same increasing logarithm."],
    ["Collecting","Factor out x and inspect the full coefficient before dividing."],
    ["Decay","A base between zero and one has a negative logarithm."],
    ["Threshold","Keep full precision and test neighbouring integers."]
  ]
});
