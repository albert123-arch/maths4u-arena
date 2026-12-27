import {additionalLessons} from "./public-additional-lessons";
import type {AmAxisAreasModel} from "./public-am-axis-areas-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmAxisAreasModel>();
const roots="amAxisRoots",side="amAxisOneSide",cross="amAxisCrossing",totals="amAxisTotals",wave="amAxisWave";
const start=(...v:number[])=>[...v,0];

section("Locate the contact points",undefined,9,[1,2,3],
  "Draw the curve and mark the vertical boundaries. Solve ~f(x)=0~ and retain only roots inside the window or at its ends. Test the sign between consecutive roots. A crossing changes the sign. At a touch, the curve meets the axis but stays on the same side. To find the area, separate the regions at interior sign changes.",
  ["Which roots need a split?","For ~y=(x+1)^2(x-2)~ from −2 to 3, the zeros are −1 and 2. The square cannot change sign, so the curve touches at −1. The factor ~x-2~ changes sign at 2. Use one integral up to 2 and another from 2 onwards."]);
ask("Find two internal crossings","On ~0\\le x\\le4~, the curve is ~y=(x-1)(x-3)~. Give the two x-values where its sign changes, in increasing order.",roots,start(2,1,0),[1,3],
  "Set each factor equal to zero and test a point in each interval.","The factors vanish at 1 and 3. At 0 the product is positive, at 2 it is negative and at 4 it is positive.",
  "Both zeros are crossings. Split at 1 and 3 to keep each integral on one side of the axis.","ordered");
ask("Explain a contact without a crossing","For ~y=(x+1)^2~ on ~[-3,1]~, which statement explains how to find the area?",roots,start(4,2,0),"Use the integral directly because the curve is non-negative.",
  "Test the function at −2 and 0.","The only zero is −1. The square is positive on either side and equals zero at the contact.",
  "The integral across the full interval already gives the area. Splitting at −1 is optional.",
  ["Reverse the sign of the integral after −1.","Use the integral directly because the curve is non-negative.","The area is zero because the curve touches the axis."]);
ask("Distinguish two kinds of zero","Consider ~y=x(x-2)^2~ on ~[-1,3]~. Select every true statement.",roots,start(6,3,0),"The curve crosses at x = 0.|The curve touches at x = 2.",
  "The square factor has the same sign on either side of its zero.","At 0 the factor x changes sign and the square is positive. At 2 the square vanishes, but x stays positive nearby.",
  "The only sign reversal is at 0. The contact at 2 needs no reversal of the integral.",
  ["The curve crosses at x = 0.","The curve touches at x = 2.","There are two sign changes inside the interval."]);
ask("Separate endpoints from internal roots","The curve ~y=x^3-4x~ is drawn from −2 to 2. Give the number of zeros including both ends, then the number of internal sign changes.",roots,start(4,4,0),[3,1],
  "Factor out x and use a difference of squares.","The product ~x(x-2)(x+2)~ is zero at −2, 0 and 2. Two of these are the boundaries.",
  "At −1 the value is 3 and at 1 it is −3. There is just one internal sign change, at zero.","ordered");
ask("Find a fractional dividing point","For ~y=(2x-1)(x-2)~ on ~0\\le x\\le2~, which value of x divides the window into positive and negative parts?",roots,start(2,5,0),"1/2",
  "Check whether either root is already a boundary.","The two zeros are ~1/2~ and 2. Only the first lies strictly inside the interval.",
  "The product changes from positive to negative at ~x=1/2~. No part of this window is to the right of 2.");

section("Measure a region on one side",undefined,10,[6,7,9],
  "For increasing limits a and b, the integral ~I=\\int_a^b f(x)\\,\\mathrm dx~ is signed. If the curve stays above or on the axis, its area is I. If it stays below or on the axis, its area is ~-I~. Give area in square units. The model can reflect a negative region without changing its size.",
  ["An arch below the axis","For ~y=x^2-9~ on ~[-3,3]~, the curve is below the axis between its zeros. The integral is ~[x^3/3-9x]_{-3}^3=-18-18=-36~. The area is 36 square units."]);
ask("Measure a raised parabola","Find the area in square units between ~y=x^2+2~, the x-axis and the lines ~x=0~ and ~x=3~.",side,start(8,1,0),15,
  "The curve lies at least two units above the axis.","Integrate to obtain ~[x^3/3+2x]_0^3~.",
  "At 3 the value is ~9+6=15~ and at zero it is 0. The area is 15 square units.");
ask("Report the integral and the area","For ~y=x^2-4~ between its two zeros, give the signed integral from left to right and then the geometric area.",side,start(8,2,0),["-32/3","32/3"],
  "Find the roots and check the sign at zero.","The roots are −2 and 2. The curve is negative inside. The integral is ~[x^3/3-4x]_{-2}^{2}=-16/3-16/3=-32/3~.",
  "Reflecting the region makes its height positive. The geometric area is ~32/3~ square units.","ordered");
ask("Account for a touch below the axis","Find the area bounded by ~y=-(x-1)^2~, the x-axis and the lines ~x=-1~ and ~x=3~.",side,start(8,3,0),"16/3",
  "The graph touches the axis at 1 and stays below it elsewhere.","The vertical height is ~(x-1)^2~. Its integral is ~[(x-1)^3/3]_{-1}^3~.",
  "The endpoint values are ~8/3~ and ~-8/3~. The area is ~16/3~ square units.");
ask("Let the zeros set the boundaries","Find the finite area enclosed by the curve ~y=x(4-x)~ and the x-axis.",side,start(8,4,0),"32/3",
  "Both factors are positive between the roots.","The roots are 0 and 4. Integrate ~4x-x^2~ to get ~[2x^2-x^3/3]_0^4~.",
  "The result is ~32-64/3=32/3~ square units. No sign reversal is needed.");
ask("Check an answer with a trapezium","For ~y=2x-8~ from 1 to 3, which pair gives the signed integral first and the geometric area second?",side,start(8,5,0),"−8 and 8",
  "The two vertical distances to the x-axis are 6 and 2.","The line is below the axis. The trapezium has width 2 and area ~\\tfrac12(6+2)\\times2=8~.",
  "The signed integral ~[x^2-8x]_1^3=-15-(-7)=-8~ confirms the size and the sign.",
  ["8 and 8","−8 and 8","−8 and −8"]);

section("Split at a sign reversal",undefined,12,[11,12,13,14],
  "Suppose the curve changes side at c. Calculate the integrals over ~[a,c]~ and ~[c,b]~ separately. Add their magnitudes for the area. Taking the magnitude of the total first allows cancellation to hide part of the area. Slide the boundary through the crossing and watch when the two results begin to differ.",
  ["Two unequal triangles","The line ~y=x-1~ on ~[0,4]~ crosses at 1. The lower triangle has area ~1/2~ and the upper one ~9/2~. The signed integral is ~-1/2+9/2=4~, while the area is ~1/2+9/2=5~."]);
ask("Compare two totals for a line","For ~y=2x-2~ on ~[0,3]~, give the signed integral and then the total geometric area.",cross,start(8,1,0),[3,5],
  "Split at the zero of the line.","The line crosses at 1. From 0 to 1 the integral of ~2x-2~ is ~[x^2-2x]_0^1=-1~. From 1 to 3 it is ~3-(-1)=4~.",
  "The signed total is ~-1+4=3~. The geometric area is ~1+4=5~ square units.","ordered");
ask("Keep the lower triangle positive in the area","For ~y=3-x~ from 1 to 6, give the area above the axis followed by the area below the axis. Both entries should be positive.",cross,start(8,2,0),[2,"9/2"],
  "Find the crossing before choosing triangle bases.","The line meets the axis at 3. The left triangle has base 2 and height 2, giving area 2.",
  "The right triangle has base 3 and height 3. Its area is ~9/2~, even though its signed contribution is ~-9/2~.","ordered");
ask("Handle a quadratic crossing","For ~y=x^2-1~ between 0 and 2, find the signed integral and then the geometric area.",cross,start(8,3,0),["2/3",2],
  "Of the roots −1 and 1, only 1 lies in the window.","Use ~F(x)=x^3/3-x~. The heights at 0, 1 and 2 are ~0,-2/3,2/3~. The two changes are ~-2/3~ and ~4/3~.",
  "The signed sum is ~2/3~. The two magnitudes add to 2 square units.","ordered");
ask("Find an area hidden by cancellation","The integral of ~x^2-2x~ from 0 to 3 is zero. Find the total area between the curve and the axis over this interval.",cross,start(8,4,0),"8/3",
  "The second zero is inside the interval.","The roots are 0 and 2. With ~F(x)=x^3/3-x^2~, the three heights are ~F(0)=0~, ~F(2)=-4/3~ and ~F(3)=0~.",
  "The two regions each have area ~4/3~. Their total area is ~8/3~ square units.");
ask("Check a flat crossing","For ~y=(x-1)^3~ on ~[0,3]~, select every true statement.",cross,start(8,5,0),"The sign changes at 1.|The total area is ~17/4~.",
  "A horizontal tangent at a zero does not decide whether the curve crosses.","The cube is negative before 1 and positive after 1. A primitive is ~(x-1)^4/4~, whose values at 0, 1 and 3 are ~1/4,0,4~.",
  "The signed contributions are ~-1/4~ and 4. The integral is ~15/4~ and the geometric area is ~17/4~.",
  ["The sign changes at 1.","The curve stays above the axis.","The total area is ~17/4~.","The signed integral is ~17/4~."]);

section("Watch the accumulated totals",undefined,12,[16,17,18,20],
  "Let P be the area above the axis and N the positive size of the region below it. The signed integral is ~I=P-N~ and the total area is ~A=P+N~. The solid running total records area and cannot decrease as the right boundary moves right. The dashed total records the integral and falls where the curve is negative.",
  ["Recover two unknown areas","Suppose the geometric area is 14 and the integral is −4. Solve ~P+N=14~ and ~P-N=-4~. Adding gives ~2P=10~, so ~P=5~ and ~N=9~. The lower region is larger."]);
ask("Use two equal lobes","For ~y=x^3-x~ from −1 to 1, give the area on ~[-1,0]~ and then the total area on ~[-1,1]~.",totals,start(8,1,0),["1/4","1/2"],
  "The function is positive at ~-1/2~ and is odd.","Use ~F(x)=x^4/4-x^2/2~. At −1 this is ~-1/4~ and at zero it is 0. The left area is ~1/4~.",
  "The right region has the same size below the axis by symmetry. The total area is ~1/2~ square unit.","ordered");
ask("Combine three regions","For ~y=x^2-4~ on ~[-3,3]~, give the sum of the two outer areas, followed by the total geometric area.",totals,start(8,2,0),["14/3","46/3"],
  "Use symmetry and the roots −2 and 2.","With ~F(x)=x^3/3-4x~, the right outer area is ~F(3)-F(2)=-3+16/3=7/3~. Doubling gives ~14/3~.",
  "The central region is below the axis and has area ~32/3~. Add the positive sizes to get ~46/3~ square units.","ordered");
ask("Measure the middle and the whole","For ~y=x^2-4x+3~ from 0 to 4, give the area below the axis and then the total area.",totals,start(8,3,0),["4/3",4],
  "Factor the quadratic and use both roots.","The crossings are 1 and 3. A primitive is ~x^3/3-2x^2+3x~. At 0, 1, 3 and 4 its values are ~0,4/3,0,4/3~.",
  "The middle change is ~-4/3~, so its area is ~4/3~. The three magnitudes add to 4 square units.","ordered");
ask("Decide where to reverse the sign","The curve ~y=x^3-3x^2~ is drawn on ~[-1,4]~. Give the only internal sign-changing root and then the total area.",totals,start(8,4,0),[3,"59/4"],
  "Use the repeated factor in ~x^2(x-3)~.","The sign stays negative through the touch at 0 and changes at 3. The primitive ~x^4/4-x^3~ has values ~5/4,-27/4,0~ at −1, 3 and 4.",
  "The first change is −8 and the second is ~27/4~. Hence the area is ~8+27/4=59/4~ square units.","ordered");
ask("Recover the separate sizes","For ~y=2x~ over ~[-3,2]~, the total area is 13 and the signed integral is −5. Give the area above and then the positive size below the axis.",totals,start(8,5,0),[4,9],
  "Use the sum and difference of the two positive sizes.","Add ~P+N=13~ and ~P-N=-5~. This gives ~2P=8~, so ~P=4~.",
  "Subtract to obtain ~N=13-4=9~. The triangle bases 2 and 3 confirm the results.","ordered");
ask("Read the gap between the running totals","The line ~y=x-2~ is drawn from 0 to 6. Give the difference A minus I at the final boundary and the positive size of the region below the axis, in that order.",totals,start(8,6,0),[4,2],
  "Find the lower triangle. Use ~A-I=2N~.","The region below the axis has base 2 and height 2, so ~N=2~. The upper triangle has area 8.",
  "Thus ~A=10~ and ~I=6~. The gap is 4, twice the lower area.","ordered");

section("Measure a wave in radians",undefined,11,[22,23,24,27],
  "Solve for the zeros of the complete angle within the given interval. Sketch the sign of each lobe before substituting. For ~a\\ne0~, integrate ~\\sin(ax)~ as ~-\\cos(ax)/a~ and ~\\cos(ax)~ as ~\\sin(ax)/a~. A faster wave can make a lobe narrower without changing its height.",
  ["A shorter positive lobe","For ~y=3\\sin(2x)~ on ~[0,\\pi/2]~, the angle runs from 0 to ~\\pi~. The wave is above the axis. The area is ~[-\\tfrac32\\cos(2x)]_0^{\\pi/2}=3~ square units."]);
ask("Measure one complete sine cycle","For ~y=\\sin x~ from 0 to ~2\\pi~, give the signed integral and then the total area.",wave,start(8,1,0),[0,4],
  "The internal zero is at ~\\pi~.","Using ~-\\cos x~ gives ~1-(-1)=2~ over the first half. The second half gives ~-1-1=-2~.",
  "The signed sum is 0, while the two equal area magnitudes give 4 square units.","ordered");
ask("Split a cosine at its zero","Find the area between ~y=2\\cos x~ and the x-axis from 0 to ~\\pi~.",wave,start(8,2,0),4,
  "The cosine changes sign halfway through this interval.","Using ~2\\sin x~ as a primitive, the values at ~0,\\pi/2,\\pi~ are 0, 2 and 0.",
  "The two changes are 2 and −2. The geometric area is ~2+2=4~ square units.");
ask("Check the inner rate","For ~y=\\sin(2x)~ on ~[0,\\pi]~, the sign changes at ~x=r\\pi~ inside the interval. Give r then the total area.",wave,start(8,3,0),["1/2",2],
  "The angle completes a full cycle as x goes from 0 to ~\\pi~.","The internal crossing solves ~2x=\\pi~, so ~r=1/2~. Use the primitive ~-\\cos(2x)/2~.",
  "Its three heights are ~-1/2,1/2,-1/2~. The two regions each have area 1, giving a total of 2.","ordered");
ask("Reflect a negative quarter wave","For ~y=-3\\sin x~ on ~[0,\\pi/2]~, give the signed integral and then the geometric area.",wave,start(8,4,0),[-3,3],
  "Sine is non-negative throughout this interval.","The primitive is ~3\\cos x~. The integral is ~3\\cos(\\pi/2)-3\\cos0=-3~.",
  "The curve lies below the axis except at the starting point. Its area is 3 square units.","ordered");
ask("Locate a shifted window","Consider ~y=\\cos x~ from ~-\\pi/2~ to ~3\\pi/2~. Select all true statements.",wave,start(8,5,0),"The internal crossing is at ~\\pi/2~.|The total area is 4.",
  "The endpoints are both zeros of cosine.","The internal crossing is ~\\pi/2~. A primitive is sine, with values −1, 1 and −1 at the three contact points.",
  "The changes are 2 and −2, so the signed integral is 0 and the geometric area is 4.",
  ["The internal crossing is at ~\\pi/2~.","The signed integral is 4.","The total area is 4."]);
ask("Measure two unequal pieces of a cosine","For ~y=4\\cos(2x)~ from 0 to ~3\\pi/4~, give the area above and the positive size below the axis, in order.",wave,start(8,6,0),[2,4],
  "Solve ~2x=\\pi/2~ for the first zero.","Use ~2\\sin(2x)~. At ~0,\\pi/4,3\\pi/4~ the primitive gives 0, 2 and −2.",
  "The upper area is 2. The second change is ~-2-2=-4~, giving lower area 4 square units.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "List the boundaries and roots in order. Check the sign in each piece, calculate the signed integral and use the positive magnitude of every region for area.",
  ["Check a subtraction","If two consecutive changes are −7 and 4, then ~I=-3~ and ~A=11~. The negative area magnitude is 7, which agrees with ~(A-I)/2=7~."]);
ask("Choose only the necessary split","For ~y=(x+2)^2(x-1)~ from −2.5 to 1.5, give the x-coordinate of the touch and then the internal crossing.",roots,start(7,6,0),[-2,1],
  "A repeated factor can vanish without changing the sign.","The square gives a touch at −2. On both sides nearby the factor ~x-1~ is negative.",
  "The simple factor changes sign at 1. That is where the integral needs a sign reversal for area.","ordered");
ask("Finish a descending arch","For ~y=4-x^2~ on ~[0,3]~, give the signed integral and then the total area.",cross,start(8,6,0),[3,"23/3"],
  "Split the calculation at x = 2.","The primitive ~4x-x^3/3~ gives ~0,16/3,3~ at 0, 2 and 3. The changes are ~16/3~ and ~-7/3~.",
  "The signed integral is 3 and the magnitudes give ~23/3~ square units.","ordered");
ask("Add a final three regions","Find the area between ~y=x^2-1~ and the x-axis on ~[-2,3]~.",totals,start(8,7,0),"28/3",
  "The two crossings are −1 and 1.","Use ~F(x)=x^3/3-x~. At −2, −1, 1 and 3 the values are ~-2/3,2/3,-2/3,6~.",
  "The three changes are ~4/3,-4/3,20/3~. Adding the magnitudes gives ~28/3~ square units.");

export const amAxisAreasDeck=assemble(additionalLessons[112],groups,cards,{model:cross,seed:start(8,1,0)},{
  hook:"A shaded region has a signed integral of zero. How much material would it take to cover the whole region?",
  objective:"Find the area between a curve and the x-axis by checking signs, splitting at crossings and adding positive magnitudes.",
  success:"I can distinguish a touch from a crossing, explain cancellation and compare exact areas with the signed integral.",
  codes:"0606 · 14.13 · Area between a curve and the axis",
  homework:"Find the area enclosed by ~y=9-x^2~ and the axis. Compare the signed integral and total area for ~y=3x-3~ from 0 to 4. Give the separate areas below and above the axis for ~y=2\\sin(3x)~ on ~[0,2\\pi/3]~.",
  examples,notes:[
    ["Boundaries","List the roots in the given interval and mark its endpoints."],
    ["Sign","Check a point in each open piece. A touch can leave the sign unchanged."],
    ["Magnitude","An integral below the axis contributes its positive magnitude to area."],
    ["Totals","The difference between the area and signed integral equals twice the lower area."],
    ["Units","Use square units for geometric area and radians for angles."]
  ]
});
