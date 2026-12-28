import {advancedLessons} from "./public-advanced-lessons";
import type {P3CobwebsModel} from "./public-p3-iteration-diagrams-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3CobwebsModel>();
const stair="p3RisingSteps",web="p3InwardWeb",grow="p3GrowingGap",loop="p3ReturnPair",mean="p3MeanStep";
const start=(...v:number[])=>[...v,0];

section("Build the staircase",undefined,10,[1,3,5],
  "Draw ~y=g(x)~ and ~y=x~ using the same scale on both axes. Begin at ~x_0~ on the horizontal axis. Go vertically to the curve to read ~x_1=g(x_0)~. Move horizontally to the diagonal to put that value on the input axis. Repeat the two moves. A fixed point lies at an intersection of the graphs.",
  ["Read the two moves","Take ~g(x)=\\tfrac12(x+6)~ and ~x_0=2~. The first vertical reaches ~(2,4)~. The horizontal reaches ~(4,4)~. The next vertical reaches ~(4,5)~, so ~x_2=5~."]);
ask("End of the vertical","Take ~g(x)=\\tfrac12(x+4)~ and ~x_0=1~. Give the coordinates at the top of the first vertical move, x-coordinate first.",
  stair,start(1,0,0),[1,"5/2"],"The vertical move keeps the original horizontal coordinate.",
  "At 1 the curve has height ~g(1)=\\tfrac12(1+4)=2.5~.",
  "The input is still 1, so the point is ~(1,2.5)~.","ordered");
ask("Slide across","The vertical move ends at ~(1,2.5)~. What is the x-coordinate after moving horizontally to ~y=x~?",
  stair,start(1,0,0),"5/2","A horizontal move keeps the height.",
  "The height stays at 2.5. On the diagonal the two coordinates must agree.",
  "The new point is ~(2.5,2.5)~, ready for input 2.5.");
ask("Read the second and third updates","From ~x_0=1~, apply ~x_{n+1}=\\tfrac12(x_n+4)~. Give ~x_2~ then ~x_3~.",
  stair,start(3,0,0),["13/4","29/8"],"The first pair of moves gives 2.5.",
  "The second update gives ~\\tfrac12(2.5+4)=3.25~.",
  "The next update gives ~\\tfrac12(3.25+4)=3.625~. These are the second and third inputs after the start.","ordered");
ask("Intersection of the two graphs","Where does ~y=\\tfrac{x+8}3~ meet ~y=x~? Enter the x-coordinate.",
  stair,start(3,1,0),4,"Set the two heights equal at the intersection.",
  "From ~x=\\tfrac{x+8}3~, multiply by 3 to get ~3x=x+8~.",
  "Hence ~2x=8~. The intersection has x-coordinate 4.");
ask("Start above the target","For ~x_{n+1}=\\tfrac12(x_n+4)~ with ~x_0=7~, find the signed gap ~x_3-4~.",
  stair,start(3,0,1),"3/8","Subtract the fixed point from both sides of the update.",
  "We have ~x_{n+1}-4=\\tfrac12(x_n-4)~. The starting gap is 3.",
  "After three steps the gap is ~3(\\tfrac12)^3=\\tfrac38~. The path approaches from above.");

section("Follow alternating terms",undefined,10,[6,7,9,10],
  "An alternating approach moves from one side of a fixed point to the other while the distance shrinks. In a cobweb diagram, compare the size of successive turns. For these linear rules, subtract the fixed value to see the exact effect on the signed gap.",
  ["An inward turn","Use ~x_{n+1}=9-\\tfrac12x_n~. The fixed point is 6, so ~x_{n+1}-6=-\\tfrac12(x_n-6)~. From ~x_0=4~ the gaps are ~-2,1,-0.5,0.25,\\ldots~. Their magnitudes halve."]);
ask("Across the diagonal","For ~x_0=1~ and ~x_{n+1}=6-\\tfrac12x_n~, give ~x_1~ then ~x_2~.",
  web,start(2,0,0),["11/2","13/4"],"The multiplier applies only to the current input.",
  "The first update gives ~6-0.5=5.5~.",
  "The next gives ~6-2.75=3.25~. The two terms lie on opposite sides of 4.","ordered");
ask("A signed multiplier","For ~x_{n+1}=6-\\tfrac12x_n~, write ~x_{n+1}-4=k(x_n-4)~. Find k.",
  web,start(3,0,0),"-1/2","Keep the negative sign when factoring the difference.",
  "Subtracting 4 gives ~2-\\tfrac12x_n~.",
  "This equals ~-\\tfrac12(x_n-4)~. The negative factor causes the change of side.");
ask("A faster approach","With ~x_{n+1}=5-\\tfrac14x_n~ and ~x_0=7~, calculate ~x_2-4~.",
  web,start(2,1,1),"3/16","The fixed point is still 4.",
  "The signed gap is multiplied by ~-\\tfrac14~ each step. Initially it is 3.",
  "After two steps the gap is ~3(-\\tfrac14)^2=\\tfrac3{16}~.");
ask("How many updates?","For ~x_0=1~ and ~x_{n+1}=6-\\tfrac12x_n~, find the first index n with ~|x_n-4|<0.1~.",
  web,start(4,0,0),5,"Compare consecutive distances, without regard to their signs.",
  "The distance starts at 3 and halves at every update. After four steps it is ~\\tfrac3{16}=0.1875~.",
  "After five steps it is ~\\tfrac3{32}=0.09375~. All earlier distances are larger, so the first index is 5.");
ask("Explain the inward path","Which evidence establishes that ~x_{n+1}=6-\\tfrac12x_n~ approaches 4 from any real start?",
  web,start(5,0,1),"The distance halves at every update","A change of side alone is compatible with a repeating pair.",
  "Subtracting 4 and taking magnitudes gives ~|x_{n+1}-4|=\\tfrac12|x_n-4|~.",
  "Repeated halving takes every finite starting distance towards zero. The terms therefore approach 4.",["The graphs meet at 4","The first move is vertical","The distance halves at every update"]);

section("Recognise a growing path",undefined,9,[11,12,14,15],
  "Solving ~x=g(x)~ gives candidates for a limit. It does not guarantee that a particular iteration reaches one. Track the distance from the intersection. If the rule repeatedly multiplies a non-zero gap by a number of magnitude greater than one, the path moves away.",
  ["A fixed point that repels","For ~x_{n+1}=2x_n-5~, the fixed point is 5. The new gap is ~2(x_n-5)~. Starting at 5.1 gives ~5.2,5.4,5.8,\\ldots~. Starting exactly at 5 instead keeps every term equal to 5."]);
ask("Find the intersection first","Find the fixed point of ~g(x)=\\tfrac32x-2~.",
  grow,start(0,0,0),4,"Equate the input and output.",
  "Solve ~x=\\tfrac32x-2~. Subtract x to obtain ~\\tfrac12x=2~.",
  "The intersection occurs at ~x=4~.");
ask("Watch the error grow","For ~x_0=3.75~ and ~x_{n+1}=\\tfrac32x_n-2~, give the first then second output.",
  grow,start(2,0,0),["29/8","55/16"],"The start is one quarter below 4.",
  "First ~x_1=1.5(3.75)-2=3.625~.",
  "Then ~x_2=1.5(3.625)-2=3.4375~. Both terms move further below 4.","ordered");
ask("Measure the third gap","With ~x_0=4.25~ and ~x_{n+1}=\\tfrac32x_n-2~, find the absolute distance from 4 after three updates.",
  grow,start(3,0,1),"27/32","The initial distance is a quarter and the growth factor is 1.5.",
  "Subtracting 4 gives ~x_{n+1}-4=\\tfrac32(x_n-4)~.",
  "The new distance is ~\\tfrac14(\\tfrac32)^3=\\tfrac{27}{32}~.");
ask("Outward and alternating","For ~x_{n+1}=10-\\tfrac32x_n~, find k such that ~x_{n+1}-4=k(x_n-4)~.",
  grow,start(4,1,0),"-3/2","Factor the constant term and the coefficient of the input together.",
  "Subtracting 4 gives ~6-\\tfrac32x_n=-\\tfrac32(x_n-4)~.",
  "The multiplier is ~-\\tfrac32~. The side alternates and the distance grows for any non-zero starting gap.");
ask("One exceptional input","For ~x_{n+1}=10-\\tfrac32x_n~, which starting value keeps every term equal to the fixed point?",
  grow,start(5,1,1),4,"The only gap that stays zero after multiplication already equals zero.",
  "Solve ~x=10-\\tfrac32x~ to obtain ~\\tfrac52x=10~.",
  "Only ~x_0=4~ is unchanged. Every other starting gap grows in magnitude.");

section("Recognise an exact cycle",undefined,10,[16,18,20],
  "If a deterministic update sends a to b and b back to a, with ~a\\ne b~, it produces a two-value cycle from either start. An exact return is different from two displayed values that only look equal after rounding. Use the formula to check the return.",
  ["A repeating pair","Take ~g(x)=10-x~. From 3 the sequence goes to 7 and then to 3. Since ~g(g(x))=10-(10-x)=x~, the pair repeats. The fixed point 5 is never reached from 3."]);
ask("Follow a closed path","For ~x_0=2~ with ~x_{n+1}=8-x_n~, give ~x_1~ then ~x_2~.",
  loop,start(2,0,0),[6,2],"Trace two pairs of vertical and horizontal moves.",
  "The first update is ~8-2=6~.",
  "The second is ~8-6=2~. The path returns to the initial value.","ordered");
ask("Read a distant term","With ~x_0=3~ and ~x_{n+1}=8-x_n~, find ~x_{101}~.",
  loop,start(3,0,1),5,"Identify values at even and odd indices separately.",
  "We get ~x_1=5~ and ~x_2=3~. These two values repeat.",
  "The index 101 is odd, so its value is 5.");
ask("A reciprocal loop","For ~x_0=3~ and ~x_{n+1}=\\tfrac{16}{x_n}~, calculate ~x_1~ then ~x_2~ exactly.",
  loop,start(2,1,1),["16/3",3],"Divide by the exact fraction in the second step.",
  "The first result is ~\\tfrac{16}{3}~.",
  "Dividing 16 by ~\\tfrac{16}{3}~ gives 3. The exact return proves repetition.","ordered");
ask("A stationary positive start","For ~x_{n+1}=\\tfrac{16}{x_n}~, which positive starting value avoids an alternating pair by staying constant?",
  loop,start(4,1,0),4,"Set two consecutive values equal.",
  "The equation ~x=\\tfrac{16}x~ gives ~x^2=16~.",
  "Only the positive candidate 4 is allowed by the question. It maps directly to 4.");
ask("Detect a rounded display","Two successive terms are displayed as 2.50 and 2.50 to two places. What follows from this alone?",
  loop,start(5,0,1),"The exact values could differ","Consider two distinct values in a single rounding interval.",
  "Both 2.499 and 2.501 display as 2.50 to two places.",
  "The display alone cannot establish an exact fixed point or a return. Keep the stored values and check the rule.",["The sequence has stopped changing","The exact values could differ","The root is exactly 2.50"]);

section("Choose between two updates",undefined,14,[21,23,25,27],
  "Different rearrangements of an equation can generate very different paths. For the positive solution of ~x^2=2~, compare ~g(x)=\\tfrac2x~ with ~h(x)=\\tfrac12(x+\\tfrac2x)~. Try the same initial value in each. Check the final digits in the original equation using the rounding boundaries.",
  ["Averaging two estimates","For ~x^2=5~ with a positive start 2, the reciprocal rule gives 2.5 then 2 again. Averaging the input and its reciprocal estimate gives ~\\tfrac12(2+2.5)=2.25~ and then ~\\tfrac12(\\tfrac94+\\tfrac{20}9)=\\tfrac{161}{72}~. This puts the value close to ~\\sqrt5~."]);
ask("Test the reciprocal first","Start at 4 and use ~g(x)=\\tfrac2x~. Give the first and second outputs in order.",
  mean,start(2,1,1),["1/2",4],"Divide 2 by the whole result of the first step.",
  "The first output is ~\\tfrac24=\\tfrac12~.",
  "The next output is ~2\\div\\tfrac12=4~. This pair repeats indefinitely.","ordered");
ask("Identify the equation","At a positive fixed point of ~h(x)=\\tfrac12(x+\\tfrac2x)~, find ~x^2~.",
  mean,start(2,0,0),2,"Multiply the fixed-point equation by twice the input.",
  "From ~2x=x+\\tfrac2x~, subtract x to obtain ~x=\\tfrac2x~.",
  "Multiplication by the non-zero input gives ~x^2=2~.");
ask("Use the average","Start at ~x_0=1~ and take ~x_{n+1}=\\tfrac12(x_n+\\tfrac2{x_n})~. Find ~x_1~ then ~x_2~ as exact values.",
  mean,start(2,0,0),["3/2","17/12"],"Use the exact reciprocal of the first fraction.",
  "First ~x_1=\\tfrac12(1+2)=\\tfrac32~.",
  "Then ~x_2=\\tfrac12(\\tfrac32+\\tfrac43)=\\tfrac{17}{12}~.","ordered");
ask("Measure the residual","After two averaging steps the value is ~\\tfrac{17}{12}~. Find the exact residual ~x_2^2-2~.",
  mean,start(2,0,0),"1/144","Use a common denominator of 144.",
  "Squaring gives ~\\tfrac{289}{144}~.",
  "Subtract ~\\tfrac{288}{144}~ to obtain ~\\tfrac1{144}~. The estimate is still above the root.");
ask("A third update","Use ~h(x)=\\tfrac12(x+\\tfrac2x)~ at ~x=\\tfrac{17}{12}~. Give the output to six decimal places.",
  mean,start(3,0,0),"1.414216","Retain all digits until the final display.",
  "The exact value is ~\\tfrac12(\\tfrac{17}{12}+\\tfrac{24}{17})=\\tfrac{577}{408}~.",
  "The decimal begins ~1.414215686\\ldots~, giving ~1.414216~ to six places.","precision");
ask("Side of the fixed point","For ~x>0~ and ~h(x)=\\tfrac12(x+\\tfrac2x)~, write ~h(x)-\\sqrt2=\\tfrac{(x-\\sqrt2)^2}{kx}~. Find k.",
  mean,start(1,0,1),2,"Put all terms over a common denominator.",
  "Writing the difference over ~2x~ gives the numerator ~x^2+2-2x\\sqrt2~.",
  "This equals ~(x-\\sqrt2)^2~, so ~k=2~. The difference is non-negative for positive inputs.");
ask("Certify the last digit","Use the averaged sequence from 1 to estimate the positive solution of ~x^2=2~ to four decimal places.",
  mean,start(4,0,0),"1.4142","Check the endpoints 1.41415 and 1.41425.",
  "The fourth estimate is about 1.414214. The two boundary squares are ~1.9998202225~ and ~2.0001030625~.",
  "The square increases continuously on this positive interval. The root lies strictly between the boundaries and rounds to ~1.4142~.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Follow a vertical move with a horizontal move. Track the signs and sizes of the gaps to describe the path. Distinguish an exact cycle from a shrinking path, and test the final accuracy independently.",
  ["Read a table of gaps","The signed gaps ~0.8,-0.4,0.2,-0.1~ suggest an inward cobweb. If the update is ~x_{n+1}=12-\\tfrac12x_n~, subtracting the fixed point 8 proves the multiplier is ~-\\tfrac12~ at every step."]);
ask("Exit · diagonal coordinates","From ~x_0=5~, use ~x_{n+1}=\\tfrac13(x_n+4)~. Give the x-coordinates reached on the diagonal after one then two steps.",
  stair,start(2,1,1),[3,"7/3"],"Each horizontal move places the most recent output on the diagonal.",
  "The first move to the diagonal gives ~x_1=\\tfrac{5+4}3=3~.",
  "The second gives ~x_2=\\tfrac{3+4}3=\\tfrac73~.","ordered");
ask("Exit · a growing path","For ~x_{n+1}=15-2x_n~ from ~x_0=5.1~, find ~x_3-5~.",
  grow,start(3,1,1),"-4/5","Use the signed multiplier three times.",
  "The gap obeys ~x_{n+1}-5=-2(x_n-5)~. The starting gap is 0.1.",
  "After three steps it is ~(-2)^3(0.1)=-0.8~. Its magnitude has grown.");
ask("Exit · a repeating pair","Use ~x_{n+1}=\\tfrac9{x_n}~ from ~x_0=2~. Find ~x_{31}~.",
  loop,start(3,1,0),"9/2","Find the period first, using exact values.",
  "The first output is ~\\tfrac92~ and the second is ~9\\div\\tfrac92=2~.",
  "The same two values repeat. The odd index 31 gives ~\\tfrac92~.");

export const p3CobwebsDeck=assemble(advancedLessons.find(l=>l.id==="p3Cobwebs")!,groups,cards,{model:mean,seed:start(2,1,0)},{
  hook:"One rule returns to the start. The other closes in on a square root. Switch the rule and trace how averaging changes the path while the positive fixed point stays the same.",
  objective:"Read staircase and cobweb diagrams, recognise failure to converge and verify a numerical solution independently.",
  success:"I can trace an update, explain a shrinking or growing gap, prove a two-value cycle and check the stated accuracy.",
  codes:"9709 P3 · 3.6 Numerical solution of equations · Iteration diagrams and convergence",
  homework:"Sketch four steps of ~g(x)=\\tfrac12(x+10)~ from 4. Prove that ~g(x)=12-x~ cycles from 5. Starting at 2, use ~g(x)=\\tfrac12(x+\\tfrac3x)~ to find the positive root of ~x^2=3~ to three decimal places and check both rounding boundaries.",
  examples,notes:[
    ["Vertical","Read the new height on the curve."],
    ["Horizontal","Transfer the height to the next input on the diagonal."],
    ["Distance","Check whether successive gaps shrink or grow."],
    ["Cycle","Verify an exact return using the update rule."],
    ["Accuracy","Test the proposed digits in the original equation."]
  ]
});
