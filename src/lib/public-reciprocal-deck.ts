import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const plot="graphs-functions-reciprocal-plots",sketch="sketch-reciprocals",journey="rates-speed-units";

section("Trace two separate branches",plot,9,[1,2,3,5],"Test a pair of opposite inputs. Leave a gap at zero and distinguish an excluded input from a zero output.",
  ["Sharing a constant product","For ~xy=12~, divide by x to get ~y=12/x~. The pairs (−3, −4) and (3, 4) both work. If x were zero the product would be zero whatever y was. No point lies on the vertical axis."]);
ask("Approach the gap","On ~y=6/x~, give the y-values at x = −0.5 and x = 0.5 in that order. Use the trace control to approach zero from each side.",
  "hyTrace",[6,-0.5,0,0],[-12,12],"Dividing by a half doubles the magnitude.",
  "6 ÷ (−0.5) = −12.","6 ÷ 0.5 = 12. The two outputs have opposite signs.","ordered");
ask("The missing column","Try zero in the model for ~y=6/x~. Which statements are true?",
  "hyTrace",[6,1,0,0],"There is no point at x = 0|The two branches must stay separate","Rewrite the rule as xy = 6.",
  "With x = 0, the product would be zero for every real y.","The rule excludes zero. Joining the two branches across x = 0 would create points that fail the rule.",
  ["The graph contains (0, 0)","There is no point at x = 0","The two branches must stay separate","The height at x = 0 is 6"]);
ask("Draw through known points","Make a table for ~y=8/x~ at x = −4, −2, −1, 1, 2, 4. Draw two smooth branches and give the heights at x = −4, −1, 2 in order.",
  "hyTable",[8,-4,0,0],[-2,-8,4],"Check that each coordinate pair has product 8.",
  "The complete row of heights is −2, −4, −8, 8, 4, 2.","The requested entries are −2, −8 and 4. Leave the two branches separate.","ordered");
ask("Extended · asymptotes","A graph has rule ~y=-5/x~. Give the constant in its vertical asymptote x = … and then in its horizontal asymptote y = …",
  "hyTrace",[-5,-1,0,0],[0,0],"Which input is excluded? What happens to the output far from the origin?",
  "As x approaches zero the magnitude of y grows without bound. The vertical asymptote is x = 0.","As the magnitude of x increases, y approaches 0. The horizontal asymptote is y = 0.","ordered");
ask("Extended · move the branches","For ~y=4/x+3~, give the horizontal asymptote’s y-value and then the height at x = 2.",
  "hyTrace",[4,2,3,0],[3,5],"Only the reciprocal part tends to zero far from the origin.",
  "Adding 3 shifts the horizontal asymptote from y = 0 to y = 3.","At x = 2 the height is 4 ÷ 2 + 3 = 5.","ordered");

section("Plot and read a reciprocal table",plot,8,[6,8,9],"Use the signs to choose the correct quadrants. Read the input from a known output as well as the output from an input.",
  ["A negative numerator","For ~y=-12/x~, the inputs −4 and 4 give 3 and −3. The left branch is above the horizontal axis. A horizontal line at y = 6 meets the graph at x = −2."]);
ask("Negative inputs","For ~y=15/x~, enter the heights at x = −6, −2 and −1 in order.",
  "hyTable",[15,-6,0,0],[-2.5,-7.5,-15],"All three heights must be negative.",
  "15 ÷ (−6) = −2.5 and 15 ÷ (−2) = −7.5.","At −1 the height is −15.","ordered");
ask("Read backwards","Find x on ~y=9/x~ when y = −1.5.",
  "hyTrace",[9,-3,0,0],-6,"Use the product of the coordinates.",
  "The product is 9, so −1.5x = 9.","x = −6. Check that 9 ÷ (−6) = −1.5.");
ask("Switch the sign","Plot ~y=-8/x~ at x = −4, −2, −1, 1, 2, 4. In which quadrants do its two branches lie? Select both.",
  "hyTable",[-8,2,0,0],"II|IV","Quadrant II is above the axis on the left. Quadrant IV is below it on the right.",
  "The six heights are 2, 4, 8, −8, −4, −2.","Negative x gives positive y in II. Positive x gives negative y in IV.",["I","II","III","IV"]);
ask("Find the missing numerator","The graph ~y=a/x~ passes through (−2.5, 4). Find a, then find y at x = 5.",
  "hyTrace",[-10,-2.5,0,0],[-10,-2],"Multiply the given coordinates to recover a.",
  "The constant is (−2.5) × 4 = −10.","At x = 5, the height is −10 ÷ 5 = −2.","ordered");

section("Extended · sketch using asymptotes",sketch,11,[10,12,14,15],"Draw the two guide lines first. Locate a point on each side, then mark any intercepts.",
  ["Shift and check","For ~y=6/x-2~, use the lines x = 0 and y = −2. Mark (−3, −4) on the left and (3, 0) on the right. The graph crosses the horizontal axis at 3 and never meets its own horizontal asymptote."]);
ask("The centre of a sketch","Give the coordinates where the two asymptotes of ~y=-6/x+4~ meet. Give x first.",
  "hyTrace",[-6,1,4,0],[0,4],"The vertical shift changes only the horizontal guide.",
  "Zero is still excluded, giving x = 0. The height approaches 4 as the magnitude of x increases.","The lines meet at (0, 4), which is not a point on the curve.","ordered");
ask("Shift down","Sketch ~y=10/x-5~. Where does the curve cross the x-axis? Enter x.",
  "hyTrace",[10,1,-5,0],2,"On the x-axis the total height is zero.",
  "Solve 10 ÷ x = 5.","x = 2. Mark (2, 0) on the right branch.");
ask("A left-hand crossing","Sketch ~y=6/x+2~. Give the x-intercept as an x-value and then the y-value of the horizontal asymptote.",
  "hyTrace",[6,-2,2,0],[-3,2],"Set the complete expression equal to zero for the intercept.",
  "6 ÷ x = −2 gives x = −3.","Far to the left or right the height approaches 2.","ordered");
ask("Recover the scale","The horizontal asymptote of ~y=a/x+b~ is y = −3. The graph passes through (2, 1). Find a then b.",
  "hyTrace",[8,2,-3,0],[8,-3],"The horizontal guide gives b directly.",
  "With b = −3, the point gives 1 = a/2 − 3.","Hence a/2 = 4 and a = 8. In the requested order the pair is 8, −3.","ordered");
ask("Check a sketch","A pupil sketches ~y=-4/x-1~. Which features must the drawing have? Select all that apply.",
  "hyTrace",[-4,2,-1,0],"A crossing at (−4, 0)|A horizontal asymptote at y = −1|A right branch below y = −1","For a positive input the reciprocal term is negative.",
  "Solving −4 ÷ x = 1 gives x = −4. The horizontal asymptote is y = −1.","For x positive the curve is below −1. A point on the y-axis would require x = 0.",
  ["A crossing at (−4, 0)","A point at (0, −1)","A horizontal asymptote at y = −1","A right branch below y = −1"]);
ask("Compare opposite heights","On ~y=12/x+1.5~, find the heights at −4 and 4, then their mean. Give the three results in order.",
  "hyTrace",[12,-4,1.5,0],[-1.5,4.5,1.5],"The reciprocal parts cancel when added.",
  "The two heights are −3 + 1.5 = −1.5 and 3 + 1.5 = 4.5.","Their mean is 3 ÷ 2 = 1.5, the height of the horizontal asymptote.","ordered");
ask("Check the product","For ~y=18/x~, the point (3, 6) moves along the curve until its x-coordinate doubles. Give its new y-coordinate, then the new product xy.",
  "hyTrace",[18,3,0,0],[3,18],"The product stays fixed.",
  "At x = 6 the height is 18 ÷ 6 = 3.","The product is still 6 × 3 = 18.","ordered");

const route="A delivery van travels 180 km at constant speed v km/h. The journey takes t hours. ";
section("Use the positive branch",journey,8,[17,18,19],"Keep the distance fixed and choose sensible values of speed and time.",
  ["A ferry trip","A ferry covers 90 km with no stops. At 30 km/h the time is 3 h. At 45 km/h the time is 2 h. Plot (30, 3) and (45, 2) with speed horizontally. The graph descends because the distance is fixed."]);
ask("Journey · build a table",route+"Find t when v is 30, 45 and 60, in this order.",
  "hyDrive",[180,30,60,0],[6,4,3],"Use distance divided by speed.",
  "The rule is t = 180 ÷ v. At 30 and 45 km/h the times are 6 and 4 hours.","At 60 km/h the time is 3 hours.","ordered");
ask("Journey · choose a graph",route+"Draw the graph for speeds from 20 to 100 km/h. Select all correct descriptions of this part of the graph.",
  "hyDrive",[180,20,100,0],"The graph decreases|It contains (90, 2)|The time at 100 km/h is 1.8 h","Check both ends and one speed in between.",
  "The time falls from 9 hours at 20 km/h to 1.8 hours at 100 km/h.","At 90 km/h the time is 2 hours. The graph lies entirely in the first quadrant.",
  ["The graph decreases","The graph crosses the time axis","It contains (90, 2)","The time at 100 km/h is 1.8 h"]);
ask("Journey · minutes saved",route+"Find the number of minutes saved by travelling at 80 km/h instead of 60 km/h.",
  "hyDrive",[180,60,80,0],45,"Find both times in hours before converting the difference.",
  "The two times are 3 h and 2.25 h.","The gap is 0.75 h, or 0.75 × 60 = 45 min.");

section("Extended · square the denominator",plot,8,[20,22,23],"When the whole denominator is squared, equal and opposite inputs give equal heights.",
  ["Two rules","At x = −2 the rule ~y=12/x~ gives −6 but ~y=12/x^2~ gives 3. For the second rule, the denominator is ~(-2)^2=4~. Both graphs still exclude zero."]);
ask("Compare at one input","For x = −3, give the values of ~18/x~ and ~18/x^2~ in that order.",
  "hyCompare",[18,-3,1,0],[-6,2],"Square the input only in the second expression.",
  "18 ÷ (−3) = −6.","18 ÷ (−3)² = 18 ÷ 9 = 2.","ordered");
ask("Complete the inverse-square table","For ~y=8/x^2~, calculate y at x = −4, −2 and −0.5 in order.",
  "hyCompare",[8,-2,0,1],[0.5,2,32],"Negative inputs give positive denominators.",
  "The first two heights are 8 ÷ 16 = 0.5 and 8 ÷ 4 = 2.","At −0.5 the denominator is 0.25, so y = 32.","ordered");
ask("Sketch the two sides","Draw ~y=8/x^2~ for positive and negative x. Select all properties of the complete graph.",
  "hyCompare",[8,2,0,0],"Both branches are above the x-axis|The y-axis is a line of symmetry|There is no point with x = 0","Compare the signs and test a pair of opposite inputs.",
  "The numerator and squared denominator are positive wherever the rule is defined.","Opposite inputs give equal heights. At x = 0 division is impossible.",
  ["Both branches are above the x-axis","The y-axis is a line of symmetry","The graph meets the origin","There is no point with x = 0"]);
ask("A level meets both branches","Find both x-values where ~y=12/x^2~ meets the horizontal line y = 3.",
  "hyCompare",[12,1,0,0],[-2,2],"Both signs of a non-zero square root are possible.",
  "12 ÷ x² = 3 gives x² = 4.","The intersections have inputs −2 and 2.");

section("Extended · compare changes of scale",plot,10,[24,26,27,28],"Test a doubling and a change of sign. Use an invariant to identify the model.",
  ["Scale by three","If x is multiplied by 3, the denominator of ~15/x~ triples and the output is divided by 3. The denominator of ~15/x^2~ grows by a factor of 9 and the output is divided by 9."]);
ask("Double the input","On ~y=16/x^2~, the input changes from 2 to 4. Give the starting and ending heights, in order.",
  "hyCompare",[16,2,0,0],[4,1],"Track how the denominator changes.",
  "The denominators are 4 and 16.","The output decreases from 16 ÷ 4 = 4 to 16 ÷ 16 = 1.","ordered");
ask("Reverse the sign of the numerator","For ~y=-18/x^2~, give the heights at x = −3 and x = 3 in order.",
  "hyCompare",[-18,-3,0,0],[-2,-2],"The minus sign belongs to the numerator.",
  "Each input gives a denominator of 9.","Both heights are −18 ÷ 9 = −2.","ordered");
ask("Read a constant from a point","The point (−2, 5) lies on ~y=a/x^2~. Find a and then the height at x = 4.",
  "hyCompare",[20,-2,0,0],[20,1.25],"Multiply y by the square of x.",
  "The constant is 5 × 4 = 20.","When x = 4 the height is 20 ÷ 16 = 1.25.","ordered");
ask("Identify the pattern","The points (1, 12), (2, 3) and (4, 0.75) follow one rule. Choose all true statements.",
  "hyCompare",[12,4,1,1],"The product x²y is constant|Doubling x quarters y","Calculate xy and x²y for every pair.",
  "The values of xy are 12, 6 and 3. The values of x²y are 12, 12 and 12.","This fits ~y=12/x^2~. Every doubling divides the output by four.",
  ["The product xy is constant","The product x²y is constant","Doubling x halves y","Doubling x quarters y"]);
ask("Where do they agree?","Find the x-coordinate and then the y-coordinate of the intersection of ~y=6/x~ and ~y=6/x^2~.",
  "hyCompare",[6,2,1,0],[1,6],"Since x is non-zero, multiply the equation by x².",
  "The equality becomes 6x = 6, so x = 1.","Both rules give y = 6 there. Zero cannot be a solution.","ordered");

section("Independent check",plot,6,[29,30,31],"Test a negative input, a journey time and a missing coordinate.");
ask("Exit · negative branch","For ~y=-15/x~, calculate y when x = −2.5.",
  "hyTrace",[-15,-2.5,0,0],6,"Divide two negative numbers.",
  "The quotient is positive.","15 ÷ 2.5 = 6.");
ask("Exit · time in minutes","A bus travels 105 km at 70 km/h with no stops. Find the time taken in minutes.",
  "hyDrive",[105,70,35,0],90,"First calculate hours.",
  "105 ÷ 70 = 1.5 h.","1.5 × 60 = 90 min.");
ask("Exit · work backwards","The curve ~y=a/x~ passes through (−4, −3). Find a, then the x-coordinate of the point with y = 8.",
  "hyTable",[12,-4,0,0],[12,1.5],"Use xy = a twice.",
  "The constant is (−4) × (−3) = 12.","At height 8 the input is 12 ÷ 8 = 1.5.","ordered");

export const reciprocalDeck=assemble(course[99],groups,cards,{model:"hyTrace",seed:[6,-1,0,0]},{
  hook:"If the graph has points on both sides of zero, why must the pencil leave the paper?",
  objective:"Draw and interpret reciprocal graphs, use a positive branch to model a journey and compare reciprocal and inverse-square rules.",
  success:"I can explain the excluded input, locate asymptotes and predict the effects of changing the sign or doubling the input.",
  codes:"C2.10 / E2.10 · E2.11 · C2.9 / E2.9",
  homework:"Plot y = 12/x at x = ±1, ±2, ±3 and ±6. Explain the gap and read x at y = −4. Extended — draw y = 12/x² on the same axes. Where do the graphs meet?",
  examples,notes:[
    ["Reciprocal","For ~y=a/x~ with a non-zero, check xy = a. If a is positive the branches lie in quadrants I and III. If a is negative they lie in II and IV. Leave x = 0 out."],
    ["Practical graph","For fixed positive distance, time = distance ÷ speed. Label axes carefully. Only positive speeds and times make sense."],
    ["Extended sketches","For ~y=a/x+b~ with a non-zero, the asymptotes are x = 0 and y = b. Mark them as guides and sketch two smooth branches."],
    ["Extended comparison","For ~y=a/x^2~ with a non-zero, opposite inputs give equal outputs. Doubling a non-zero input quarters the output. Q4–5, Q10–15 and Q20–28 develop Extended skills."]
  ]
});
