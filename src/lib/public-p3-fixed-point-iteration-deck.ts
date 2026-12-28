import {advancedLessons} from "./public-advanced-lessons";
import type {P3FixedPointModel} from "./public-p3-fixed-point-iteration-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3FixedPointModel>();
const line="p3FeedbackLine",square="p3PositiveBranch",cube="p3RearrangeCube",log="p3LogUpdate",frac="p3RationalUpdate";
const start=(...v:number[])=>[...v,0];

section("Follow the subscript",undefined,9,[1,3,5],
  "An iteration uses an output as the next input. Start at ~x_0~ and apply ~x_{n+1}=g(x_n)~. One application gives ~x_1=g(x_0)~ and a second gives ~x_2=g(x_1)~. The index counts completed updates when the starting index is zero. A fixed point satisfies ~g(\\alpha)=\\alpha~.",
  ["Use an exact fraction","Start with ~x_0=2~ and use ~x_{n+1}=\\tfrac14(x_n+9)~. Then ~x_1=\\tfrac{11}{4}~ and ~x_2=\\tfrac14(\\tfrac{11}{4}+9)=\\tfrac{47}{16}~. A fixed point would satisfy ~4\\alpha=\\alpha+9~, giving 3."]);
ask("Start the sequence","For ~x_0=1~ and ~x_{n+1}=\\tfrac{x_n+6}{3}~, give ~x_1~ as an exact value.",
  line,start(0,0,0),"7/3","Add 6 to the starting value before dividing.",
  "The first input is 1. The numerator is ~1+6=7~.",
  "Divide the whole numerator by 3 to obtain ~x_1=\\tfrac73~.");
ask("Return the output","Use ~x_1=\\tfrac73~ in ~x_{n+1}=\\tfrac{x_n+6}{3}~. Find ~x_2~ exactly.",
  line,start(1,0,0),"25/9","Put the previous fraction over the same denominator as 6.",
  "The numerator for the second update is ~\\tfrac73+6=\\tfrac{25}{3}~.",
  "Dividing by 3 gives ~x_2=\\tfrac{25}{9}~.");
ask("A different start","For ~x_0=4~ and ~x_{n+1}=\\tfrac{x_n+6}{3}~, give ~x_1~ then ~x_2~ exactly.",
  line,start(1,1,0),["10/3","28/9"],"Use the new starting value only in the first update.",
  "The first result is ~x_1=\\tfrac{4+6}{3}=\\tfrac{10}{3}~.",
  "Substitute it to get ~x_2=\\tfrac13(\\tfrac{10}{3}+6)=\\tfrac{28}{9}~.","ordered");
ask("An index other than zero","The initial value is labelled ~u_1~. Apply the update six times. What is the index of the resulting term?",
  line,start(6,0,0),7,"Each application raises the index by one.",
  "The first update gives ~u_2~. Two updates give ~u_3~.",
  "Six updates take the index from 1 to ~1+6=7~.");
ask("Distance from the target","For ~x_{n+1}=\\tfrac{x_n+6}{3}~, find k in ~x_{n+1}-3=k(x_n-3)~.",
  line,start(3,1,0),"1/3","Write the subtraction using denominator 3.",
  "We have ~x_{n+1}-3=\\tfrac{x_n+6-9}{3}~.",
  "This is ~\\tfrac13(x_n-3)~. Each step reduces the distance to 3 by the factor ~\\tfrac13~.");

section("Recover the intended branch",undefined,11,[6,7,9,10],
  "To recover the equation, put the same value on both sides of the update and undo each operation. A square root has a non-negative output. Its input must make the expression under the root non-negative. Keep both restrictions in view when checking proposed fixed points.",
  ["Filter after squaring","For ~g(x)=\\sqrt{x+2}~, the update is defined for ~x\\ge-2~. A fixed point must also be non-negative. Squaring gives ~x^2-x-2=0~, or ~(x-2)(x+1)=0~. Only 2 satisfies the unsquared equation."]);
ask("First pair of square roots","Start at ~x_0=4~ and use ~x_{n+1}=\\sqrt{x_n+5}~. Give ~x_1~ followed by the exact value of ~x_2^2~.",
  square,start(1,1,0),[3,8],"The second answer is the square of the second term.",
  "First ~x_1=\\sqrt{4+5}=3~.",
  "Then ~x_2=\\sqrt{3+5}=\\sqrt8~, so ~x_2^2=8~.","ordered");
ask("Recover a quadratic","For ~x_{n+1}=\\sqrt{x_n+5}~, a fixed point satisfies ~x^2+Ax+B=0~. Find A then B.",
  square,start(2,0,0),[-1,-5],"Set input equal to output and square both sides.",
  "At a fixed point ~x=\\sqrt{x+5}~, so ~x^2=x+5~ and ~x\\ge0~.",
  "Bring the terms to the left to get ~x^2-x-5=0~, hence ~A=-1,B=-5~.","ordered");
ask("Two different lower bounds","For ~g(x)=\\sqrt{x+5}~, give the smallest allowed input and then the smallest possible output.",
  square,start(0,0,0),[-5,0],"Consider the radicand and the square-root symbol separately.",
  "The radicand requires ~x+5\\ge0~, or ~x\\ge-5~.",
  "A square root is non-negative, and ~g(-5)=0~. The two lower bounds are ~-5~ and 0.","ordered");
ask("Use the stored value","Starting from 1, apply ~g(x)=\\sqrt{x+5}~ twice. Give the second output to five decimal places.",
  square,start(2,0,0),"2.72938","Keep the first output as an exact square root.",
  "The first output is ~\\sqrt6~. Feed it back to get ~\\sqrt{5+\\sqrt6}~.",
  "This is approximately ~2.7293753393~, giving ~2.72938~ to five places.","precision");
ask("Check a fixed point","Use ~x_{n+1}=\\sqrt{x_n+5}~ from ~x_0=1~ to estimate its fixed point to three decimal places.",
  square,start(7,0,0),"2.791","Iterate until the displayed values settle, then test the original quadratic.",
  "For example, ~x_6\\approx2.791224~ and ~x_7\\approx2.791276~. The proposed value is 2.791.",
  "For ~f(x)=x^2-x-5~, the values at 2.7905 and 2.7915 are ~-0.00360975~ and ~0.00097225~. The positive root is unique and rounds to ~2.791~.","precision");

section("Rearrange a cubic",undefined,11,[11,12,14,15],
  "If ~x^3+x=c~, write ~x^3=c-x~, take a real cube root and use ~x_{n+1}=\\sqrt[3]{c-x_n}~. Cubing reverses this step for all real inputs. An equivalent fixed-point equation identifies possible limits. The behaviour of a sequence still depends on the update.",
  ["Recover a coefficient","Suppose ~x_{n+1}=\\sqrt[3]{9-2x_n}~. At a fixed point ~x^3=9-2x~, giving ~x^3+2x-9=0~. Substitution back into the real cube root introduces no extra sign restriction."]);
ask("Find the constant","To solve ~x^3+x-7=0~ using ~x_{n+1}=\\sqrt[3]{A-x_n}~, find A.",
  cube,start(0,0,0),7,"Leave the cube alone on the left.",
  "The original equation gives ~x^3=7-x~.",
  "Taking the real cube root gives ~x=\\sqrt[3]{7-x}~, so ~A=7~.");
ask("Substitute twice","For ~x_0=1~ and ~x_{n+1}=\\sqrt[3]{7-x_n}~, find ~x_2~ to five decimal places.",
  cube,start(2,0,0),"1.73057","Avoid feeding a rounded first approximation into the second step.",
  "The first output is ~\\sqrt[3]6~. Thus ~x_2=\\sqrt[3]{7-\\sqrt[3]6}~.",
  "The value begins ~1.7305747706\\ldots~, so the five-place result is ~1.73057~.","precision");
ask("A negative radicand","For ~x_{n+1}=\\sqrt[3]{7-x_n}~ and ~x_0=15~, find ~x_1~ exactly.",
  cube,start(1,1,0),-2,"Use a real cube root.",
  "Inside the cube root, ~7-15=-8~.",
  "Since ~(-2)^3=-8~, the first output is ~-2~.");
ask("Two rearrangements","Which two update rules have the fixed-point equation ~x^3+x=7~ over the reals?",
  cube,start(3,1,0),"Cube root of (7 − x)|7 − x³","Set each proposed output equal to x and simplify.",
  "For ~x=\\sqrt[3]{7-x}~, cubing gives ~x^3+x=7~. The rule ~x=7-x^3~ rearranges directly to the same equation.",
  "Using ~7+x~ inside the cube root would give ~x^3-x=7~. The two correct rules may still generate very different sequences.",["Cube root of (7 − x)","7 − x³","Cube root of (7 + x)"]);
ask("Verify the cubic estimate","Use ~x_{n+1}=\\sqrt[3]{7-x_n}~ from 1 to estimate the root of ~x^3+x-7=0~ to four decimal places.",
  cube,start(6,0,0),"1.7392","Compare the fifth and sixth outputs, then verify the last digit.",
  "The sequence gives ~x_5\\approx1.739215~ and ~x_6\\approx1.739203~.",
  "The cubic at 1.73915 and 1.73925 is approximately ~-0.000543~ and ~0.000465~. It increases throughout, so the unique root rounds to ~1.7392~.","precision");

section("Keep the full calculator value",undefined,10,[16,18,20],
  "For an update containing a logarithm, check that its argument is positive at every step. The natural logarithm and exponential undo each other. Use the stored answer for the next calculation. A table may display fewer digits than the calculator uses.",
  ["Undo the natural logarithm","For ~x=\\ln(2x+5)~, the argument requires ~x>-\\tfrac52~. Exponentiating gives ~e^x=2x+5~. Every solution of this equation has a positive right side, so taking logarithms recovers the original rule."]);
ask("Find the excluded boundary","For ~x_{n+1}=\\ln(x_n+3)~, the input restriction is ~x_n>a~. Find a.",
  log,start(0,0,0),-3,"The argument must be strictly positive.",
  "We require ~x_n+3>0~.",
  "Subtract 3 to obtain ~x_n>-3~. Equality is excluded.");
ask("Restore an exponential","At a fixed point of ~g(x)=\\ln(x+3)~, write ~e^x-x=A~. Find A.",
  log,start(2,0,0),3,"Exponentiate the full equation.",
  "From ~x=\\ln(x+3)~, applying the exponential gives ~e^x=x+3~.",
  "Move x to the left to get ~e^x-x=3~.");
ask("Use nested logarithms","Start with ~x_0=1~ and iterate ~x_{n+1}=\\ln(x_n+3)~. Give ~x_2~ to four decimal places.",
  log,start(2,0,0),"1.4785","The second logarithm acts on 3 plus the whole first logarithm.",
  "The first output is ~\\ln4~. The second is ~\\ln(3+\\ln4)~.",
  "Using the stored value gives approximately ~1.4784847615~, which rounds to ~1.4785~.","precision");
ask("Watch a rounded loop","For ~x_{n+1}=\\ln(x_n+3)~ from 1, deliberately round each output to two decimal places before reusing it. Give the fourth output with both decimal places.",
  log,start(4,0,1),"1.50","Use 1.39 as the next input after the first step.",
  "Rounding every step gives ~x_1=1.39~, ~x_2=1.48~ and ~x_3=1.50~.",
  "Now ~\\ln(4.50)\\approx1.504077~ rounds back to ~1.50~. This is a consequence of the rounding rule.","precision");
ask("Correct the rounded loop","Use full precision for ~x_{n+1}=\\ln(x_n+3)~ from 1. Find the positive solution of ~e^x=x+3~ to two decimal places.",
  log,start(9,0,0),"1.51","Check the signs at 1.505 and 1.515, even if early rounded feedback got stuck.",
  "Full feedback gives ~x_8\\approx1.505238~ and ~x_9\\approx1.505241~. For ~f(x)=e^x-x-3~, the residuals at the two boundaries are about ~-0.000846~ and ~0.034421~.",
  "For ~x>0~, ~f'(x)=e^x-1>0~. The positive root is unique and rounds to ~1.51~.","precision");

section("Keep the denominator intact",undefined,12,[21,23,25,27],
  "For a rational update, record where the denominator is zero. At a fixed point multiply through by the full denominator. Test candidate roots in the original rule. During iteration, brackets around a denominator prevent an accidental change of equation.",
  ["Two candidates","For ~x=\\tfrac6{x+1}~, require ~x\\ne-1~. Multiplication gives ~x^2+x-6=0~, hence ~(x-2)(x+3)=0~. Both 2 and ~-3~ satisfy the original equation. A particular sequence need not approach both."]);
ask("Avoid a division by zero","Which input is excluded from ~g(x)=\\tfrac5{x+4}~?",
  frac,start(1,1,0),-4,"Test the denominator, independently of the numerator.",
  "Set ~x+4=0~ to find the forbidden input.",
  "The value ~-4~ makes the denominator zero, so it cannot be used.");
ask("A fixed start","Let ~x_0=1~ and ~x_{n+1}=\\tfrac5{x_n+4}~. Find ~x_{12}~.",
  frac,start(4,0,0),1,"Calculate the first output and compare it with the input.",
  "The first update gives ~\\tfrac5{1+4}=1~.",
  "Every update repeats this calculation. All terms, including ~x_{12}~, equal 1.");
ask("Exact feedback","Starting from 4, apply ~g(x)=\\tfrac5{x+4}~ twice. Enter the first and second outputs exactly, in order.",
  frac,start(1,1,0),["5/8","40/37"],"Keep the fraction inside the denominator.",
  "The first output is ~\\tfrac58~. The next denominator is ~\\tfrac58+4=\\tfrac{37}{8}~.",
  "The second output is ~5\\div\\tfrac{37}{8}=\\tfrac{40}{37}~.","ordered");
ask("Recover both fixed points","Find both real fixed points of ~g(x)=\\tfrac5{x+4}~. Enter the smaller first.",
  frac,start(3,1,0),[-5,1],"Clear the denominator with its restriction in place.",
  "For ~x\\ne-4~, ~x=\\tfrac5{x+4}~ gives ~x^2+4x-5=0~.",
  "The factors are ~(x+5)(x-1)~. Both ~-5~ and 1 are allowed.","ordered");
ask("Which limit is possible?","For ~x_{n+1}=\\tfrac5{x_n+4}~ from 4, assume the sequence converges. Which fixed point can be its limit?",
  frac,start(7,1,0),1,"Consider the sign of every term generated from a positive start.",
  "A positive input produces a positive output. The limit cannot be negative.",
  "The fixed-point equation gives ~-5~ or 1. Only 1 can be the limit of this sequence.");
ask("Diagnose the brackets","From ~x_0=4~, a student enters ~5\\div x_0+4~ instead of ~5\\div(x_0+4)~. Give the incorrect output minus the correct output.",
  frac,start(0,1,0),"37/8","Work out each expression in the correct order of operations.",
  "The unbracketed entry gives ~\\tfrac54+4=\\tfrac{21}{4}~. The intended entry gives ~\\tfrac58~.",
  "The difference is ~\\tfrac{42}{8}-\\tfrac58=\\tfrac{37}{8}~.");
ask("Choose an equivalent rule","For the equation ~x^2+3x=8~, a proposed update is ~x_{n+1}=\\tfrac{A}{x_n+B}~. Give A then B so that clearing the denominator reproduces the equation.",
  frac,start(5,1,0),[8,3],"Compare the coefficient of x and the constant on the right.",
  "The fixed-point equation gives ~x(x+B)=A~ for ~x\\ne-B~.",
  "Comparison gives ~A=8,B=3~. The excluded input ~-3~ does not solve the original equation.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Identify the starting index and record the update with complete brackets. Keep the full value between steps. Use the fixed-point equation and its restrictions to check what the sequence could approach.",
  ["A quick reverse check","If ~g(x)=\\tfrac{2x+5}{4}~, a fixed point satisfies ~4x=2x+5~, hence ~x=\\tfrac52~. Substitution gives ~\\tfrac{5+5}{4}=\\tfrac52~ as required."]);
ask("Exit · second iterate","Given ~x_0=2~ and ~x_{n+1}=\\tfrac{2x_n+3}{5}~, find ~x_2~ exactly.",
  line,start(2,0,0),"29/25","Apply the complete rule twice.",
  "The first output is ~\\tfrac{2(2)+3}{5}=\\tfrac75~.",
  "The next is ~\\tfrac15(2\\times\\tfrac75+3)=\\tfrac{29}{25}~.");
ask("Exit · an extra solution","Find the only fixed point of ~g(x)=\\sqrt{2x+3}~.",
  square,start(3,1,0),3,"Keep the sign restriction when solving the quadratic.",
  "Squaring gives ~x^2-2x-3=(x-3)(x+1)=0~.",
  "The square root cannot equal ~-1~. Substitution confirms ~g(3)=3~.");
ask("Exit · reverse the cube root","For ~x_{n+1}=\\sqrt[3]{11-4x_n}~, write the fixed-point equation as ~x^3+Ax+B=0~. Give A then B.",
  cube,start(5,1,0),[4,-11],"Cube both sides when the input and output agree.",
  "At a fixed point ~x^3=11-4x~.",
  "Moving all terms to the left gives ~x^3+4x-11=0~, hence ~A=4,B=-11~.","ordered");

export const p3FixedPointDeck=assemble(advancedLessons.find(l=>l.id==="p3FixedPoint")!,groups,cards,{model:log,seed:start(4,0,1)},{
  hook:"A calculator keeps giving 1.50. Turn off rounding between steps and move the index forward. Does the same two-place answer survive?",
  objective:"Connect an iterative formula to its equation, calculate successive terms and justify the precision of the reported root.",
  success:"I can distinguish an input from its index, reject invalid fixed points and explain why early rounding can change an answer.",
  codes:"9709 P3 · 3.6 Numerical solution of equations · Fixed-point iteration",
  homework:"From ~x_0=2~ use ~x_{n+1}=\\tfrac7{x_n+2}~ to find two exact outputs. Find the fixed point of ~g(x)=\\sqrt{3x+4}~. Use ~x_{n+1}=\\sqrt[3]{9-x_n}~ from 2 to estimate the real root of ~x^3+x=9~ to three decimal places and verify both boundary signs.",
  examples,notes:[
    ["Index","The next subscript is one greater than the current one."],
    ["Fixed point","Set input equal to output before reversing the rearrangement."],
    ["Domain","Keep square-root, logarithm and denominator restrictions."],
    ["Feedback","Reuse the full calculator value between steps."],
    ["Accuracy","Test the original equation at the rounding boundaries."]
  ]
});
