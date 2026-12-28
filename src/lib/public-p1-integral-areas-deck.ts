import {advancedLessons} from "./public-advanced-lessons";
import type {P1IntegralAreasModel} from "./public-p1-integral-areas-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1IntegralAreasModel>();
const strip="p1StripBracket",axis="p1AxisPieces",between="p1BoundedSlice",swap="p1SwapOrder",side="p1HorizontalArea";
const start=(...v:number[])=>[...v,0];


section("Trap an area with strips",undefined,9,[1,2,4],
  "On a nonnegative curve, approximate area by the sum of rectangle areas. Equal strips have width ~\\Delta x=(b-a)/n~. The smallest and largest heights on each strip give lower and upper bounds. For a continuous curve these sums approach the definite integral as the strips get narrower.",
  ["A line above the axis","For ~y=x+2~ from 0 to 2, use two strips of width 1. The lower heights 2 and 3 give area 5. The upper heights 3 and 4 give 7. The exact area ~[x^2/2+2x]_0^2=6~ lies between them."]);
ask("Two strips on a parabola","For ~y=x^2~ on ~0\\le x\\le2~, use two equal strips. Give the lower sum and then the upper sum.",
  strip,start(2,1,0),[1,5],"The function increases on this interval. Use the two left endpoints for the lower estimate.",
  "The width is 1. At the three boundaries the heights are 0, 1 and 4.",
  "The lower sum is ~1(0+1)=1~ and the upper sum is ~1(1+4)=5~.","ordered");
ask("Halve the strip width","Use four equal strips for ~y=x^2~ from 0 to 2. Give the lower sum followed by the gap between the upper and lower sums.",
  strip,start(4,1,0),["7/4",2],"Each width is one half. The two sums share all the interior heights.",
  "The lower sum is ~\\tfrac12(0+1/4+1+9/4)=7/4~.",
  "In the difference, all interior heights cancel. The gap is ~\\tfrac12(4-0)=2~.","ordered");
ask("Sample the middle","Find the midpoint estimate for the area under ~y=1+x~ from 0 to 3 using three equal strips.",
  strip,start(3,2,2),"15/2","Use the middle of each unit interval.",
  "The sample inputs are 0.5, 1.5 and 2.5. Their heights are 1.5, 2.5 and 3.5.",
  "The sum of the rectangle areas is ~1(1.5+2.5+3.5)=7.5=15/2~.");
ask("Handle a decreasing curve","For ~y=4-x^2~ from 0 to 2, use two equal strips. Select every correct statement.",
  strip,start(2,3,1),"Right endpoints give the lower sum.|The upper sum is 7.|The exact area is ~16/3~.",
  "List the three endpoint heights in order.",
  "The heights decrease from 4 to 3 to 0. Left endpoints give upper sum 7 and right endpoints give lower sum 3.",
  "The integral is ~[4x-x^3/3]_0^2=16/3~, between 3 and 7.",
  ["Right endpoints give the lower sum.","The upper sum is 7.","The exact area is ~16/3~.","The lower sum is 4."]);
ask("Measure an overestimate","Use four upper rectangles on ~y=x^3~ from 0 to 2. How much larger than the exact integral is their total area?",
  strip,start(4,4,1),"9/4","The upper heights are at the right endpoints. Subtract the exact area.",
  "The upper sum is ~\\tfrac12(1/8+1+27/8+8)=25/4~.",
  "The integral is ~[x^4/4]_0^2=4~. The excess is ~25/4-4=9/4~.");

section("Separate signed change from area",undefined,11,[6,7,9],
  "For increasing bounds, a region below the horizontal axis contributes negatively to the integral. Geometric area counts its size positively. Solve ~f(x)=0~ inside the interval, test signs on the resulting pieces and add the magnitudes of the separate integrals.",
  ["One crossing","For ~y=x-2~ from 0 to 6, two triangles have areas ~2(2)/2=2~ below and ~4(4)/2=8~ above the axis. The integral is ~-2+8=6~ and the geometric area is ~2+8=10~."]);
ask("A line cuts the axis","For ~y=x-1~ on ~0\\le x\\le4~, give the signed integral and total geometric area, in that order.",
  axis,start(12,1,0),[4,5],"Split at the intercept 1.",
  "The two triangles have areas ~1/2~ below the axis and ~9/2~ above.",
  "The integral is ~-1/2+9/2=4~ and the total area is ~1/2+9/2=5~.","ordered");
ask("Two crossings in a symmetric interval","Find the total area between ~y=x^2-4~ and the x-axis from ~x=-3~ to ~x=3~.",
  axis,start(12,2,1),"46/3","Use symmetry, then split the positive half of the interval at 2.",
  "On the interval from 0 to 2, the area is ~[4x-x^3/3]_0^2=16/3~. From 2 to 3 it is ~[x^3/3-4x]_2^3=7/3~.",
  "Double the sum to cover both halves. The result is ~2(16/3+7/3)=46/3~ square units.");
ask("Entirely below the axis","The region between ~y=-1-x^2~ and the horizontal axis lies between ~x=0~ and ~x=2~. Give its area.",
  axis,start(12,6,0),"14/3","Take upper boundary minus lower boundary.",
  "The upper boundary is 0 and the lower boundary is ~-1-x^2~, giving height ~1+x^2~.",
  "The area is ~[x+x^3/3]_0^2=2+8/3=14/3~.");
ask("A zero integral can hide area","For ~f(x)=x^3-x~ on ~[-2,2]~, select every true statement.",
  axis,start(12,4,0),"The signed integral is zero.|The total area is 5.|The sign changes at three interior inputs.",
  "Factor the cubic and use symmetry. Work out the areas from 0 to 1 and from 1 to 2.",
  "The factors ~x(x-1)(x+1)~ change sign at ~-1,0,1~. The function is odd, so its integral over this interval is zero.",
  "Using ~F=x^4/4-x^2/2~, the positive half has areas ~1/4~ and ~9/4~. Doubling gives ~2(10/4)=5~.",
  ["The signed integral is zero.","The total area is 5.","The sign changes at three interior inputs.","The absolute value of the integral equals the area."]);
ask("Touch without crossing","Find the area between ~y=(x-1)^2~ and the horizontal axis for ~0\\le x\\le3~.",
  axis,start(12,5,1),3,"Does this curve change sign at 1?",
  "A square is nonnegative. The graph touches the axis at 1 and the same height expression works on both sides.",
  "The area is ~[(x-1)^3/3]_0^3=8/3-(-1/3)=3~.");

section("Use the gap between the boundaries",undefined,11,[11,12,14,15],
  "When two graphs enclose a region, first solve for their intersections. Pick a test input between consecutive intersection values to find the upper graph. A vertical strip has height upper minus lower even if both graphs are below the axis.",
  ["Line against curve","For ~y=3x~ and ~y=x^2~, solve ~x(3-x)=0~ to find 0 and 3. At 1 the line is higher. Integrate their difference to get ~[3x^2/2-x^3/3]_0^3=9/2~."]);
ask("A chord across a parabola","The curves ~y=4x-x^2~ and ~y=x~ enclose a region. Give the two intersection inputs in increasing order and then the area.",
  between,start(6,1,0),[0,3,"9/2"],"Subtract to find the height and its zeros.",
  "The difference is ~3x-x^2=x(3-x)~, positive between the intersections 0 and 3.",
  "The area is ~[3x^2/2-x^3/3]_0^3=27/2-9=9/2~.","ordered");
ask("Include the negative intersection","Find the area enclosed by ~y=x+2~ and ~y=x^2~.",
  between,start(4,2,0),"9/2","Solve the intersection equation before choosing limits.",
  "From ~x^2-x-2=(x-2)(x+1)=0~, the inputs are ~-1~ and 2. At zero the line is higher.",
  "The integral of ~x+2-x^2~ is ~[x^2/2+2x-x^3/3]_{-1}^2=10/3-(-7/6)=9/2~.");
ask("Two parabolic boundaries","Find the area enclosed by ~y=8-x^2~ and ~y=x^2~.",
  between,start(6,3,0),"64/3","The curves meet at equal distances on either side of the vertical axis.",
  "From ~8-x^2=x^2~ the limits are ~-2~ and 2. The upper boundary at zero is ~8-x^2~.",
  "By symmetry the area is ~2[8x-2x^3/3]_0^2=2(16-16/3)=64/3~.");
ask("Translate the whole region","The bounded region between ~y=x^2~ and ~y=4~ moves down 3 units. What happens to the intersection inputs, the height of each vertical strip and the area?",
  between,start(8,4,-3),"All three remain unchanged.","Subtract the two new boundary equations.",
  "The boundaries become ~y=x^2-3~ and ~y=1~. Their difference is ~1-(x^2-3)=4-x^2~.",
  "Its zeros are still ~-2~ and 2. The same height on the same interval gives the same area.",
  ["Only the area changes.","The inputs move down by 3.","All three remain unchanged.","Each height decreases by 3."]);
ask("A partial area","For the enclosed region between ~y=2x~ and ~y=x^2~, find the part of its area to the left of ~x=1~.",
  between,start(6,6,0),"2/3","Identify the left intersection and stop at the given line.",
  "The original limits are 0 and 2. On the requested interval from 0 to 1 the line is higher.",
  "The partial area is ~[x^2-x^3/3]_0^1=1-1/3=2/3~.");

section("Split the region when the order changes",undefined,11,[16,17,19,20],
  "A single subtraction may reverse sign. Solve for every crossing inside the stated bounds. Each time the order swaps, reverse the subtraction or take the magnitude of that piece's integral. Touching without crossing does not require a change of order.",
  ["Three intersections","The difference of ~y=x^3~ and ~y=9x~ is ~x(x-3)(x+3)~. From 0 to 3 the line is higher. The area of this lobe is ~[9x^2/2-x^4/4]_0^3=81/4~. By symmetry the other lobe has the same area. Together they give ~81/2~."]);
ask("Two lobes","The curves ~y=x^3~ and ~y=4x~ enclose two regions. Give the sum of their areas.",
  swap,start(3,1,0),8,"Solve for all intersections and compare the two sides of zero.",
  "The equation ~x(x-2)(x+2)=0~ gives ~-2,0,2~. For ~0<x<2~ the line is above the cubic.",
  "The right area is ~[2x^2-x^4/4]_0^2=4~. Symmetry gives a total of 8.");
ask("Use the outside pieces too","Find the area between ~y=x^2~ and ~y=x+2~ from ~x=-2~ to ~x=3~, including the portions outside their intersections.",
  swap,start(6,2,1),"49/6","Use the two crossings to make three intervals. The outside gaps are equal by symmetry about the middle of the interval.",
  "The difference ~x^2-x-2~ has roots ~-1,2~ and primitive ~F=x^3/3-x^2/2-2x~. At ~-2,-1,2,3~ its primitive has values ~-2/3,7/6,-10/3,-3/2~.",
  "The signed contributions are ~11/6,-9/2,11/6~. Their magnitudes add to ~11/6+9/2+11/6=49/6~.");
ask("Check the order on four intervals","For ~y=x^3~ and ~y=x~ on ~[-2,2]~, select all the open intervals where the cubic is above the line.",
  swap,start(5,3,0),"~(-1,0)~|~(1,2)~","Test the sign of ~x(x-1)(x+1)~.",
  "The intersections are at ~-1,0,1~. Each factor is simple, so the order changes at all three.",
  "The cubic is below at ~-3/2~. The successive signs of the difference are negative, positive, negative, positive.",
  ["~(-2,-1)~","~(-1,0)~","~(0,1)~","~(1,2)~"]);
ask("Compare a difference with area","For ~g(x)=2x-x^2~ on ~[-1,3]~, give the integral of g and then the total area between ~y=2x~ and ~y=x^2~ on the same interval.",
  swap,start(6,4,1),["-4/3",4],"The difference of the functions is g. It changes sign at 0 and 2.",
  "The primitive ~x^2-x^3/3~ gives successive contributions ~-4/3,4/3,-4/3~ on the three intervals.",
  "Their signed sum is ~-4/3~. Their magnitudes add to 4.","ordered");
ask("An intersection without a swap","For ~y=x^2-2x+1~ and ~y=0~ on ~[-1,3]~, find the total area.",
  swap,start(6,5,1),"16/3","Find the multiplicity of the intersection.",
  "The difference ~(x-1)^2~ is nonnegative on both sides of its double root.",
  "Use ~[(x-1)^3/3]_{-1}^3=8/3-(-8/3)=16/3~.");

section("Measure horizontal strips and unknown limits",undefined,13,[21,22,24,27],
  "When x is given in terms of y, a horizontal strip has width right minus left. Integrate that width with respect to y using y bounds. If a boundary is unknown, express the area in terms of that boundary. Retain only answers that describe the intended region.",
  ["A sideways parabola","Between ~x=y^2~ and ~x=9~ for ~0\\le y\\le3~, the right edge is at 9. The width is ~9-y^2~. The area is ~[9y-y^3/3]_0^3=27-9=18~."]);
ask("Read the right edge","The graphs ~x=2y~ and ~x=y^2~ enclose a region. Give the horizontal width at ~y=1~ and then the whole area.",
  side,start(6,1,1),[1,"4/3"],"Use y for both the bounds and the width formula.",
  "The curves meet at ~y=0,2~. On this interval the line is to the right. Its gap from the parabola is ~2y-y^2~, equal to 1 at ~y=1~.",
  "The area is ~[y^2-y^3/3]_0^2=4/3~.","ordered");
ask("A vertical boundary","The region between ~x=y^2~ and ~x=4~ is restricted to ~0\\le y\\le2~. Find its area.",
  side,start(12,2,0),"16/3","Subtract the left x-coordinate from the right one.",
  "For each allowed y, the interval runs from ~y^2~ to 4. Its width is ~4-y^2~.",
  "The integral is ~[4y-y^3/3]_0^2=8-8/3=16/3~.");
ask("Choose the correct integral","Which integral gives the full enclosed area between ~x=3y~ and ~x=y^2~?",
  side,start(6,3,1),"~\\int_0^3(3y-y^2)\\,dy~","Find both y-coordinates of intersection and compare x-coordinates at 1.",
  "Solving ~y^2=3y~ gives 0 and 3. At 1 the line has x-coordinate 3 while the parabola has x-coordinate 1.",
  "The width is ~3y-y^2~ and the variable of integration is y.",
  ["~\\int_0^3(y^2-3y)\\,dy~","~\\int_0^3(3y-y^2)\\,dy~","~\\int_0^9(3y-y^2)\\,dy~","~\\int_0^3(3y+y^2)\\,dy~"]);
ask("Find the top boundary","A region lies between the y-axis and ~x=y^2~, above ~y=0~ and below ~y=h~ with ~h>0~. Its area is ~8/3~. Find h.",
  side,start(8,5,0),2,"Express the area in terms of h before solving.",
  "The right edge is ~y^2~ and the left edge is zero. The area is ~[y^3/3]_0^h=h^3/3~.",
  "Set ~h^3/3=8/3~. The positive solution is ~h=2~.");
ask("Look below the horizontal axis","Find the full area between ~x=y+2~ and ~x=y^2~.",
  side,start(12,4,1),"9/2","Use all y values between the two intersections.",
  "The equation ~y^2-y-2=0~ gives ~-1~ and 2. The line is to the right between them.",
  "Integrate ~y+2-y^2~ to obtain ~[y^2/2+2y-y^3/3]_{-1}^2=9/2~.");
ask("Choose the admissible root","Between the y-axis and ~x=2y~, the region from ~y=0~ up to ~y=h~ has area 9. The top is above the origin. Which value is admissible?",
  side,start(9,6,1),3,"Only the line and the axis are used here. The lower boundary is fixed at zero.",
  "The width is ~2y~ on this interval. Its integral from 0 to h is ~h^2~.",
  "The equation ~h^2=9~ has roots ~-3~ and 3. The top must have positive height, so ~h=3~.");
ask("Cut at a chosen level","The region between ~x=y^2~ and ~x=4~ runs from ~y=0~ to ~y=2~. A horizontal cut at ~y=1~ divides it. Give the area below the cut and the area above it, in that order.",
  side,start(6,2,1),["11/3","5/3"],"Evaluate one primitive at three y values.",
  "The primitive of ~4-y^2~ is ~4y-y^3/3~. Its values at 0, 1 and 2 are ~0,11/3,16/3~.",
  "The lower area is ~11/3~. The upper area is ~16/3-11/3=5/3~.","ordered");

section("Exit check",undefined,5,[28,29,30],
  "Choose a strip direction, solve for all boundaries, check the ordering on each interval and give the positive total in square units.",
  ["A region left of the y-axis and below the x-axis","For ~-2\\le x\\le0~ the line ~y=-1~ lies above ~y=-1-x^2~. The height is ~-1-(-1-x^2)=x^2~. The area is ~[x^3/3]_{-2}^0=8/3~."]);
ask("From signed result to area","For ~y=x^2-4~ on ~[-2,2]~, give the integral and the area between the curve and the horizontal axis, in that order.",
  axis,start(12,7,1),["-32/3","32/3"],"The whole interval lies between the zeros.",
  "The function is nonpositive. Its integral is ~[x^3/3-4x]_{-2}^2=-32/3~.",
  "The region lies below the axis, so its area is ~32/3~.","ordered");
ask("One of the lobes","Find the area between ~y=4x~ and ~y=x^3~ to the left of the origin, bounded by their two nonpositive intersections.",
  swap,start(6,6,1),4,"Test which graph is higher at ~x=-1~.",
  "The limits are ~-2~ and 0. The cubic is higher since ~-1>-4~ at the test input.",
  "The area is ~[x^4/4-2x^2]_{-2}^0=0-(4-8)=4~.");
ask("A horizontal slice through a band","Between ~x=y^2~ and ~x=3y~, take only the part with ~1\\le y\\le2~. Find its area.",
  side,start(12,7,1),"13/6","Check which boundary is farther right and keep only the requested band.",
  "The width is ~3y-y^2~ because ~y(3-y)>0~ on this interval.",
  "The area is ~[3y^2/2-y^3/3]_1^2=10/3-7/6=13/6~.");

export const p1IntegralAreasDeck=assemble(advancedLessons.find(l=>l.id==="p1IntegralAreas")!,groups,cards,{model:strip,seed:start(3,1,0)},{
  hook:"A shaded region covers several square units but the integral is zero. How can both readings be right?",
  objective:"Find geometric areas from vertical or horizontal slices, splitting regions at sign and order changes.",
  success:"I can explain what cancels in a signed integral, choose the correct limits and justify every positive area.",
  codes:"9709 P1 · 1.8 Integration · Signed integrals and geometric areas",
  homework:"Find the integral and area for ~y=x-3~ from 0 to 5. Find the area enclosed by ~y=5x-x^2~ and ~y=x~. Find the positive height h if the area between ~x=3y~ and the y-axis for ~0\\le y\\le h~ is 24.",
  examples,notes:[
    ["Strips","Bound area with the smallest and largest height on each strip."],
    ["Signed integral","Below the x-axis the signed contribution is negative for increasing bounds."],
    ["Intersections","Solve for all crossings and check whether the order changes."],
    ["Vertical slices","Integrate upper minus lower with respect to x."],
    ["Horizontal slices","Integrate right minus left with respect to y. Use y bounds."]
  ]
});
