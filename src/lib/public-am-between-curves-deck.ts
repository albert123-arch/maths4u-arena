import {additionalLessons} from "./public-additional-lessons";
import type {AmBetweenCurvesModel} from "./public-am-between-curves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmBetweenCurvesModel>();
const strip="amCurveContact",line="amLineRegion",pair="amDoubleCurve",switches="amSwitchOrder",both="amJoinedRegions";
const start=(...v:number[])=>[...v,0];

const span=(i:number)=>start(12,i,0,0);

section("Find the height of a strip",undefined,9,[1,2,4],
  "Imagine colouring the space between two graphs with thin vertical strokes. At x the stroke reaches from the lower y-value to the higher one. Its length is the higher value minus the lower value, even when both are negative. Solve ~f(x)=g(x)~ to locate contacts. Test the order on either side before deciding whether to change the subtraction.",
  ["A vertical stroke below the axis","At ~x=1~ the graphs ~y=x-5~ and ~y=x^2-8~ give −4 and −7. The higher value is −4. The stroke has length ~-4-(-7)=3~. Moving both graphs up by 8 gives the same length, ~4-1=3~."]);
ask("Locate the two meetings","The graphs ~y=x^2+1~ and ~y=2x+4~ meet twice. Give the two x-coordinates from left to right.",strip,start(6,1,0,0),[-1,3],
  "A meeting means equal y-values at the same x.","Rearrange ~x^2+1=2x+4~ to get ~x^2-2x-3=0~. Factor as ~(x-3)(x+1)=0~.",
  "The solutions are −1 and 3. The corresponding y-values are 2 and 10. These are the ends of the enclosed region.","ordered");
ask("Read the top and the length","For ~f(x)=5-x^2~ and ~g(x)=x+3~, give the higher y-value at ~x=0~ followed by the length of the strip there.",strip,start(6,2,0,0),[5,2],
  "Substitute zero in each function before subtracting.","At zero, f gives 5 and g gives 3. The parabola is higher.",
  "The strip starts at 3 and ends at 5. Its length is ~5-3=2~.","ordered");
ask("Measure a strip below zero","At ~x=1/2~, find the vertical distance between ~y=x-6~ and ~y=x^2-7~.",strip,start(6,3,0,0),"5/4",
  "Write both y-values in quarters.","The line gives ~-11/2=-22/4~ and the curve gives ~1/4-7=-27/4~.",
  "The line is higher. The vertical length is ~-22/4-(-27/4)=5/4~.");
ask("Investigate a single meeting","On ~0\\le x\\le4~, compare ~f(x)=x^2-4x+7~ with ~g(x)=3~. Select every true statement.",strip,start(6,4,0,0),"The graphs touch at x = 2.|The rule f is never lower than g.",
  "Complete the square in the difference.","The difference ~f(x)-g(x)=(x-2)^2~ is zero at 2 and positive on both sides.",
  "The graphs touch and keep the same order. One integral of the difference works across the whole interval.",
  ["The graphs touch at x = 2.","The higher graph changes at x = 2.","The rule f is never lower than g."]);
ask("Find a narrow interval","The line ~y=3x-1~ lies above ~y=2x^2~ between two meetings. Give the left and right limits in order.",strip,start(5,5,0,0),["1/2",1],
  "Factor the equation after moving both terms of the line to the left.","Solve ~2x^2-3x+1=(2x-1)(x-1)=0~. The roots are ~1/2~ and 1.",
  "Between the roots the factors have opposite signs. Hence the parabola is lower and the line is higher.","ordered");

section("Enclose a region with a line",undefined,10,[6,8,9],
  "If a line and a curve enclose a region, their meetings give the limits. If vertical boundaries are supplied, use those limits and check for meetings inside them. Where f is higher, a thin strip has approximate area ~[f(x)-g(x)]\\,\\Delta x~. Summing thinner strips leads to ~A=\\int_a^b[f(x)-g(x)]\\,\\mathrm dx~.",
  ["A sloping roof","The roof ~y=2x+3~ and the floor ~y=x^2+3~ meet at 0 and 2. At 1 they give 5 and 4. The area is ~\\int_0^2(2x-x^2)\\,\\mathrm dx=[x^2-x^3/3]_0^2=4/3~ square units."]);
ask("Measure a sloping cap","Find the area enclosed by the line ~y=3x+2~ and the curve ~y=x^2+2~.",line,span(1),"9/2",
  "Both rules have the same constant term.","The difference ~3x-x^2=x(3-x)~ is positive between the meetings at 0 and 3.",
  "Integrate the height to get ~[3x^2/2-x^3/3]_0^3=27/2-9=9/2~ square units.");
ask("Use the symmetry of a level cut","The horizontal line ~y=3~ cuts ~y=7-x^2~. Give the positive intersection x-coordinate and then the enclosed area.",line,span(2),[2,"32/3"],
  "The two halves mirror each other about the y-axis.","Solve ~7-x^2=3~ to get ~x=\\pm2~. The parabola lies above the line between them.",
  "Double the right half to obtain ~2[4x-x^3/3]_0^2=2(8-8/3)=32/3~ square units.","ordered");
ask("Diagnose a negative result","Let ~f(x)=x^2-x-4~ and ~g(x)=4x-4~. Between their intersections, give the integral of ~f-g~ from left to right and then the area.",line,span(3),["-125/6","125/6"],
  "Test which graph lies higher at 1.","The difference is ~x(x-5)~, negative between 0 and 5. Its integral is ~[x^3/3-5x^2/2]_0^5=125/3-125/2=-125/6~.",
  "The line lies above the curve. Interchanging the two rules gives the positive area ~125/6~.","ordered");
ask("Keep the given boundaries","Find the area between ~y=2x+5~ and ~y=x^2-3x+1~ from ~x=1~ to ~x=3~.",line,span(4),"58/3",
  "Simplify the height and check its sign throughout the window.","The line minus the curve is ~4+x(5-x)~, positive from 1 to 3. The given boundaries determine the limits.",
  "Use ~[4x+5x^2/2-x^3/3]_1^3~. The three changes give ~8+20-26/3=58/3~ square units.");
ask("Choose the integral before calculating","Which integral gives the positive area enclosed by ~y=x^2+2x-2~ and ~y=2x-1~?",line,span(5),"~\\int_{-1}^1(1-x^2)\\,\\mathrm dx~",
  "Look for the common linear term.","The line minus the curve is ~1-x^2~, positive from −1 to 1. At both limits the graphs meet.",
  "Use the line as the upper rule. The selected integral gives ~[x-x^3/3]_{-1}^1=4/3~.",
  ["~\\int_{-1}^1(x^2-1)\\,\\mathrm dx~","~\\int_{-1}^1(1-x^2)\\,\\mathrm dx~","~\\int_0^1(1-x^2)\\,\\mathrm dx~"]);

section("Straighten a curved boundary",undefined,11,[11,12,14,15],
  "The same strip method works between two curves. Subtract the lower rule from both graphs at each x. One boundary becomes zero and the other becomes the height. Each strip keeps its length, so the area stays the same. Try Show gap, then Swap rules and explain which quantities change.",
  ["A gap with no quadratic term","On ~0\\le x\\le3~, subtract ~x^2+x~ from ~x^2+4x~. The height reduces to ~3x~. The gap graph is a triangle of base 3 and height 9. Its area ~27/2~ agrees with ~[3x^2/2]_0^3~."]);
ask("Compare two facing parabolas","The curves ~y=6-x^2~ and ~y=x^2-2~ enclose a lens. Give its vertical height at zero followed by its area.",pair,span(1),[8,"64/3"],
  "The two squared terms reinforce each other when you subtract.","The height is ~8-2x^2~ between its zeros −2 and 2. At zero the height is 8.",
  "Use symmetry to get ~2[8x-2x^3/3]_0^2=2(16-16/3)=64/3~ square units.","ordered");
ask("Select the upper parabola","Find the area enclosed by ~f(x)=2x^2+x~ and ~g(x)=x^2+3x+3~.",pair,span(2),"32/3",
  "After finding the limits, test the order at zero.","The difference ~f-g=(x+1)(x-3)~ is negative between −1 and 3. The height is ~g-f=3+2x-x^2~.",
  "The primitive ~3x+x^2-x^3/3~ gives 9 at 3 and ~-5/3~ at −1. The area is ~9+5/3=32/3~.");
ask("Work to the left of the origin","Find the enclosed area between ~y=5x-x^2+1~ and ~y=1+3x-2x^2~.",pair,span(3),"4/3",
  "The intersection equation has zero constant term.","First minus second simplifies to ~x^2+2x=x(x+2)~. This is negative on ~-2<x<0~.",
  "Use the second curve above the first. The area is ~[-x^3/3-x^2]_{-2}^0=0-(8/3-4)=4/3~.");
ask("Recognise a triangular gap","On ~0\\le x\\le2~ the boundaries are ~y=-6-x^2~ and ~y=2x-x^2-10~. Which statement explains why the area is 4?",pair,span(4),"The height decreases linearly from 4 to 0.",
  "Subtract the second y-value from the first.","The difference is ~-6-x^2-(2x-x^2-10)=4-2x~. It is non-negative throughout the interval.",
  "The gap graph forms a triangle of base 2 and height 4, so ~A=\\tfrac12\\times2\\times4=4~.",
  ["Each curve encloses area 2 with the axis.","The height is constantly 2.","The height decreases linearly from 4 to 0."]);
ask("Resolve a narrow curved region","Calculate the area enclosed by ~y=x^3+2x~ and ~y=x^2+2x~ between consecutive meetings.",pair,span(5),"1/12",
  "Cancel the common term and factor out the square.","The difference ~x^2(x-1)~ vanishes at 0 and 1. Between them the quadratic is higher.",
  "Integrate the height ~x^2-x^3~ to obtain ~[x^3/3-x^4/4]_0^1=1/12~ square unit.");

section("Change the order only where needed",undefined,12,[16,17,18,20],
  "If the graphs exchange places inside the window, split at that meeting. Either write upper minus lower separately on each side or calculate signed contributions using a fixed order and add their magnitudes. At a touch the order may stay the same. Watch the colour of the strip on both sides before deciding.",
  ["A split with unequal pieces","For ~f(x)=x^2~ and ~g(x)=x~ on ~[0,2]~, the difference ~x(x-1)~ changes sign at 1. A primitive ~x^3/3-x^2/2~ has values ~0,-1/6,2/3~ at 0, 1 and 2. The two areas are ~1/6~ and ~5/6~, so the total is 1."]);
ask("Count the area on each side","For ~f(x)=x^2+2x~ and ~g(x)=3x+2~ from 0 to 3, give the signed integral of ~f-g~ and then the area.",switches,span(1),["-3/2","31/6"],
  "Only one of the two intersections lies inside this window.","The difference is ~(x+1)(x-2)~. At 0, 2 and 3 its primitive ~x^3/3-x^2/2-2x~ gives ~0,-10/3,-3/2~.",
  "The signed changes are ~-10/3~ and ~11/6~. Their sum is ~-3/2~, and their magnitudes total ~31/6~.","ordered");
ask("Find the extra piece beyond a crossing","From ~x=1~ to ~x=4~, the line ~y=2x-1~ and curve ~y=x^2-4~ exchange order. Give the area with the line higher, then the area with the curve higher.",switches,span(2),["16/3","7/3"],
  "Factor the line minus the curve.","The difference is ~(3-x)(x+1)~. The line is higher from 1 to 3. The primitive ~3x+x^2-x^3/3~ gives ~11/3,9,20/3~ at 1, 3 and 4.",
  "The first area is ~9-11/3=16/3~. Reverse the subtraction for the second area, ~9-20/3=7/3~.","ordered");
ask("Choose the number of reversals","The graphs ~y=x^2-2x+3~ and ~y=2~ meet on ~[-1,3]~. Give the number of times they exchange order, then the total area.",switches,span(3),[0,"16/3"],
  "The height is a perfect square.","The difference ~(x-1)^2~ vanishes at 1 and stays non-negative. The order never reverses.",
  "The area is ~[(x-1)^3/3]_{-1}^3=8/3-(-8/3)=16/3~.","ordered");
ask("Measure the cancellation","For ~f(x)=2x^2-2x+1~ and ~g(x)=x^2+1~ over ~[1,4]~, by how much does the area exceed the signed integral of ~f-g~?",switches,span(4),"4/3",
  "Replacing a negative contribution by its magnitude changes the total by twice that magnitude.","Here ~f-g=x(x-2)~ is negative from 1 to 2 and positive from 2 to 4. The negative part is ~[x^3/3-x^2]_1^2=-2/3~.",
  "Changing ~-2/3~ to ~2/3~ increases the total by ~4/3~. The area is ~22/3~ and the integral is 6.");
ask("Tell a crossing from a touch","For ~f(x)=2x^3-x^2+1~ and ~g(x)=x^3+1~ over ~[-1,2]~, give the x-coordinate where the order changes and then the total area.",switches,span(5),[1,"25/12"],
  "Find the repeated factor of the difference.","The difference is ~x^2(x-1)~. There is a touch at zero and a crossing at 1. The primitive ~x^4/4-x^3/3~ gives ~7/12,-1/12,4/3~ at −1, 1 and 2.",
  "The two changes are ~-2/3~ and ~17/12~. Their magnitudes give ~8/12+17/12=25/12~.","ordered");
ask("Join three strips of shading","Find the area between ~y=2x^2~ and ~y=6x-4~ inside the window ~0\\le x\\le4~.",switches,span(6),"34/3",
  "Both crossings lie inside the given window.","The difference ~2(x-1)(x-2)~ changes sign at 1 and 2. The primitive ~2x^3/3-3x^2+4x~ gives ~0,5/3,4/3,32/3~ at 0, 1, 2 and 4.",
  "The signed pieces are ~5/3,-1/3,28/3~. Add the three magnitudes to get ~34/3~ square units.");

section("Add two enclosed regions",undefined,12,[22,23,25,27],
  "Three consecutive crossings can enclose two regions. Mark the three x-values in order. Stop the shading at the middle meeting, record the first area, then continue to the last meeting. Check for symmetry before doubling. Equal widths alone do not guarantee equal areas.",
  ["Check both lobes","For ~y=x^3+x~ and ~y=2x~, the difference ~x^3-x~ has zeros −1, 0 and 1. It is positive on the left and negative on the right. The left area is ~[x^4/4-x^2/2]_{-1}^0=1/4~. The difference is odd, so the total area is ~1/2~."]);
ask("Use the symmetry of the difference","A line ~y=4x+1~ and a curve ~y=x^3+1~ enclose two regions. Give the area of the left region and then the total.",both,span(1),[4,8],
  "Inspect the difference after the constants cancel.","The curve minus the line is ~x(x-2)(x+2)~, positive on ~(-2,0)~. The left area is ~[x^4/4-2x^2]_{-2}^0=4~.",
  "The difference is odd. The right region has the same area, so the total is 8 square units.","ordered");
ask("Keep unequal regions separate","The graphs ~y=x^3-4x^2+5x~ and ~y=2x~ enclose two pieces. Give their individual areas from left to right.",both,span(2),["5/12","8/3"],
  "Factor the cubic difference before substituting.","The difference ~x(x-1)(x-3)~ is positive first and then negative. Its primitive ~x^4/4-4x^3/3+3x^2/2~ gives ~0,5/12,-9/4~ at 0, 1 and 3.",
  "The first area is ~5/12~. The second is ~5/12-(-9/4)=8/3~. The longer region is also taller here.","ordered");
ask("Calculate the share on the left","The curves ~y=2x^3-5x~ and ~y=2x^2-x~ enclose two regions. What fraction of their combined area lies to the left of the y-axis?",both,span(3),"5/37",
  "Divide the left area by the sum of both positive areas.","The difference is ~2x(x+1)(x-2)~. Use ~F(x)=x^4/2-2x^3/3-2x^2~. At −1, 0 and 2 the values are ~-5/6,0,-16/3~.",
  "The areas are ~5/6~ and ~16/3~. Divide ~5/6~ by ~37/6~ to obtain ~5/37~.");
ask("Critique an integral of zero","For ~f(x)=x^3-x^2~ and ~g(x)=2x^2-2x~, a student integrates ~f-g~ from 0 to 2 and reports zero area. Select all true statements.",both,span(4),"The graphs exchange order at 1.|The two areas add to ~1/2~.",
  "Factor the difference and check the two intervals.","The difference ~x(x-1)(x-2)~ has primitive ~x^4/4-x^3+x^2~. At 0, 1 and 2 this gives ~0,1/4,0~.",
  "The signed changes cancel, but the two regions have positive area ~1/4~ each. The total is ~1/2~.",
  ["The graphs exchange order at 1.","The graphs coincide throughout the interval.","The two areas add to ~1/2~.","The two areas each equal 1."]);
ask("Build a two-region expression","Take ~f(x)=x^3-3x^2-8x+1~ and ~g(x)=x^2-3x+1~. Write ~h=f-g~. Which expression finds the sum of the enclosed areas?",both,span(5),"~\\int_{-1}^0 h\\,\\mathrm dx-\\int_0^5 h\\,\\mathrm dx~",
  "Determine the sign of each factor in the two open intervals.","Factor ~h=x^3-4x^2-5x=x(x+1)(x-5)~. It is positive on ~(-1,0)~ and negative on ~(0,5)~.",
  "Keep the first integral and subtract the second. The primitive ~x^4/4-4x^3/3-5x^2/2~ gives changes ~11/12~ and ~-875/12~, so the area is ~443/6~.",
  ["~\\int_{-1}^5 h\\,\\mathrm dx~","~\\int_0^5 h\\,\\mathrm dx-\\int_{-1}^0 h\\,\\mathrm dx~","~\\int_{-1}^0 h\\,\\mathrm dx-\\int_0^5 h\\,\\mathrm dx~"]);
ask("Recover a missing area","For ~f(x)=x^3-2x^2-5x~ and ~g(x)=3x~, the integral of ~f-g~ from −2 to 4 is −36. The left region has area ~20/3~. Give the right area and then the total.",both,span(6),["128/3","148/3"],
  "Use the sign of the difference on each side of zero.","Since ~f-g=x(x+2)(x-4)~, the positive piece is on the left. If the right area is R, then ~20/3-R=-36~.",
  "Hence ~R=20/3+36=128/3~. Adding the two positive areas gives ~148/3~ square units.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Sketch the boundaries, choose the limits and test the order. Keep exact values as you add the pieces. For a physical region, use the units of both axes and check what the final quantity measures.",
  ["From area to mass","A thin sheet has two neighbouring regions with signed contributions ~-7/3~ and ~5/3~ in square centimetres. Its area is ~7/3+5/3=4~ square centimetres. At 2 grams per square centimetre its mass is 8 grams."]);
ask("Complete a line and curve problem","Find the area enclosed by ~y=x^2+3x+2~ and ~y=4x+4~.",line,span(6),"9/2",
  "Solve the intersection equation and check the order at zero.","The curve minus the line is ~(x+1)(x-2)~. The line is higher between −1 and 2.",
  "Use ~[2x+x^2/2-x^3/3]_{-1}^2=10/3-(-7/6)=9/2~ square units.");
ask("Weigh a curved panel","A panel lies between ~y=3x^2-13~ and ~y=x^2-5~ from −1 to 1. Both axes are in centimetres. At 3 grams per square centimetre, what is its mass in grams?",pair,span(6),44,
  "Both graphs are below zero. Check the difference before integrating.","The second curve is higher. The height is ~8-2x^2~. Symmetry gives area ~2[8x-2x^3/3]_0^1=44/3~ square centimetres.",
  "Multiply by the mass per unit area to get ~3\\times44/3=44~ grams.");
ask("Combine a cubic and a parabola","Between ~y=x^3-4x+1~ and ~y=x^2-3~, give the middle meeting x-coordinate and then the sum of the two enclosed areas.",both,span(7),[1,"71/6"],
  "Group the first two and the last two terms in the cubic difference.","The difference ~x^3-x^2-4x+4=(x-1)(x-2)(x+2)~ gives meetings at −2, 1 and 2. The primitive ~x^4/4-x^3/3-2x^2+4x~ gives ~-28/3,23/12,4/3~ there.",
  "The changes are ~45/4~ and ~-7/12~. The middle meeting is at 1, and the area is ~45/4+7/12=71/6~.","ordered");

export const amBetweenCurvesDeck=assemble(additionalLessons[113],groups,cards,{model:both,seed:start(6,1,0,0)},{
  hook:"Two panels meet at a point. A single integral gives zero. Would you need any paint to cover them?",
  objective:"Find intersections, choose the higher graph on each interval and calculate exact areas bounded by lines and curves.",
  success:"I can use a vertical strip to justify a subtraction and add areas when the graphs exchange order.",
  codes:"0606 · 14.13 · Area between curves",
  homework:"Find the area enclosed by ~y=5x+1~ and ~y=x^2+x+1~. Measure the region between ~y=4-x^2~ and ~y=x^2~ on ~[-1,1]~. Find both enclosed areas for ~y=x^3+2~ and ~y=9x+2~.",
  examples,notes:[
    ["Height","Subtract the lower y-value from the higher one at the same x."],
    ["Limits","Distinguish vertical boundaries from intersections."],
    ["Order","Test a point in each open interval between meetings."],
    ["Split","Reverse the subtraction when the two graphs exchange places."],
    ["Check","Interchanging f and g reverses the signed integral and preserves the area."]
  ]
});
