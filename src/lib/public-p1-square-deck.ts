import {advancedLessons} from "./public-advanced-lessons";
import type {P1SquareModel} from "./public-p1-square-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1SquareModel>();
const mirror="p1Mirror",repair="p1Repair",trace="p1Trace",cut="p1Cut",range="p1Window";
const start=(...v:number[])=>[...v,0];

section("Find a hidden mirror line",undefined,9,[1,3,4],
  "First predict, then drag the trial centre. When the chord is horizontal, its midpoint lies on the axis of symmetry. Write ~f(x)=a(x-h)^2+k~. Expanding gives the middle coefficient ~-2ah=b~, so ~h=-b/(2a)~. Use ~a\\ne0~ throughout. The vertex is ~(h,k)~.",
  ["A pair of equal readings","For ~f(x)=2x^2+4x-1~, both ~f(-3)~ and ~f(1)~ are 5. Their inputs have midpoint ~-1~. Check ~-4/(2\\times2)=-1~. Substituting gives ~f(-1)=-3~, so the vertex is ~(-1,-3)~."]);
ask("A horizontal chord","For ~f(x)=x^2-6x+4~, the chord from ~x=2~ to ~x=4~ is horizontal. Enter its height, then the x-coordinate of the vertex.",
  mirror,start(2,1),[-4,3],"Find the height at either end. Average the inputs, not the outputs.",
  "Substitute to get ~f(2)=4-12+4=-4~ and ~f(4)=16-24+4=-4~.",
  "Reflection swaps the endpoints, so the mirror line is ~x=(2+4)/2=3~. The vertex lies on it.","ordered");
ask("Half of an odd coefficient","Write ~x^2+5x-2~ as ~(x-h)^2+k~. Enter h, then k.",
  mirror,start(-2,2),[-2.5,-8.25],"The coefficient of x in the square is −2h.",
  "Set ~-2h=5~, giving ~h=-5/2~. The square contributes ~25/4~ to the constant.",
  "Hence ~k=-2-25/4=-33/4~. The result is ~(x+5/2)^2-33/4~.","ordered");
ask("Scale before halving","For ~y=3x^2-9x+10~, find the axis ~x=h~ and the y-coordinate k of the vertex. Enter h, then k.",
  mirror,start(-3,3),[1.5,3.25],"Take 3 outside the first two terms before completing the square.",
  "Write ~3(x^2-3x)+10~. The expression in brackets equals ~(x-3/2)^2-9/4~.",
  "This gives ~3(x-3/2)^2+13/4~. The minimum occurs at ~x=3/2~.","ordered");
ask("Read the sign inside","Which statements describe ~y=-2x^2-12x+5~? Choose all that apply.",
  mirror,start(4,4),"The axis is x = −3.|The graph has a maximum.","The outer factor controls the direction of opening.",
  "Compare the linear terms. Here ~-2ah=4h=-12~, so ~h=-3~.",
  "The equation is ~y=-2(x+3)^2+23~. The square is non-negative, so 23 is a maximum.",
  ["The axis is x = 3.","The axis is x = −3.","The graph has a minimum.","The graph has a maximum."]);
ask("Recover a missing coefficient","Two distinct points with inputs −3 and 1 on ~y=4x^2+bx+9~ have the same height. Find b and the minimum height, in that order.",
  mirror,start(0,5),[8,5],"Use the midpoint of the chord to find h before finding b.",
  "The axis is ~x=(-3+1)/2=-1~. Since ~-b/8=-1~, the missing coefficient is 8.",
  "Now ~4x^2+8x+9=4(x+1)^2+5~. The least possible height is 5.","ordered");

section("Balance the constant",undefined,13,[6,7,8,9],
  "Divide the first two terms by the leading coefficient inside a bracket. Add and subtract the square of half the new linear coefficient inside that bracket. Multiply the correction by a when taking it back outside. Match the dashed trial curve to the original and check the y-intercept.",
  ["Why the correction carries a factor","For ~5x^2-4x+2~, form ~5(x-2/5)^2~. Its constant is ~5(2/5)^2=4/5~, so add ~2-4/5=6/5~. Expanding ~5(x-2/5)^2+6/5~ restores all three coefficients."]);
ask("Repair a vertical shift","Find p and q in the identity ~3x^2+12x+5=3(x+p)^2+q~. Give p first.",
  repair,start(8,1),[2,-7],"Compare the coefficient of x, then put x equal to zero.",
  "Expansion gives ~6p=12~, so ~p=2~. The squared term contributes ~3\\times4=12~ to the constant.",
  "Set ~12+q=5~, giving ~q=-7~. A check at ~x=-2~ gives −7 on each side.","ordered");
ask("Subtracting a negative","Complete ~-4x^2+12x+8=-4(x-h)^2+k~. Give h, then k.",
  repair,start(6,2),[1.5,17],"Subtract the contribution of the entire squared term from 8.",
  "Factor to get ~-4(x^2-3x)+8~. Inside, write ~(x-3/2)^2-9/4~.",
  "The correction is ~(-4)(-9/4)=9~, so ~-4(x-3/2)^2+17~ is the required form.","ordered");
ask("Diagnose a near miss","A student replaces ~2x^2-10x+9~ by ~2(x-5/2)^2+11/4~. What signed constant must be added to the student's entire expression?",
  repair,start(2,3),-6.25,"The middle coefficient is correct. Compare values at x = 0.",
  "At zero the replacement has value ~2(25/4)+11/4=61/4~. The original value is ~9=36/4~.",
  "Add ~36/4-61/4=-25/4~. The corrected form is ~2(x-5/2)^2-7/2~.");
ask("A fractional leading coefficient","Give the coordinates of the vertex of ~y=\\tfrac12 x^2+3x+2~ in x, y order.",
  repair,start(0,4),[-3,-2.5],"Taking out a half doubles the coefficient inside.",
  "Write ~y=\\tfrac12(x^2+6x)+2~ and replace the bracket by ~(x+3)^2-9~.",
  "Then ~y=\\tfrac12(x+3)^2-5/2~. Its vertex is ~(-3,-5/2)~.","ordered");
ask("Two equal descriptions","Select every expression identical to ~-3x^2-6x+4~ for all x.",
  repair,start(3,5),"~7-3(x+1)^2~|~-3[(x+1)^2-1]+4~","Test the constant and then the middle term.",
  "In ~-3(x^2+2x)+4~ the bracket equals ~(x+1)^2-1~. This proves the bracketed description.",
  "Multiplying out the correction gives ~7-3(x+1)^2~. Using ~x-1~ reverses the middle sign, and an outer constant of 1 gives the wrong intercept.",
  ["~7-3(x+1)^2~","~7-3(x-1)^2~","~-3[(x+1)^2-1]+4~","~1-3(x+1)^2~"]);
ask("Complete a square twice","Find the vertex of ~y=2(2x-1)^2+3(2x-1)+7~. Enter x, then y.",
  repair,start(5,6),[.125,5.875],"Complete a square in u = 2x − 1 first. Convert back to x.",
  "With ~u=2x-1~, write ~2u^2+3u+7=2(u+3/4)^2+47/8~.",
  "At the minimum ~2x-1=-3/4~, so ~x=1/8~ and ~y=47/8~. Equivalently ~y=8(x-1/8)^2+47/8~.","ordered");

section("Sketch and match representations",undefined,11,[12,13,14,16],
  "Place the vertex and draw a faint vertical axis through it. A horizontal step d either way changes the height by ~ad^2~. Use the y-intercept and any real zeros to set the scale. Match the expanded, factored and completed forms by identifying what each one reveals.",
  ["A graph from two factors","For ~y=(x+2)(x-6)~, mark the zeros −2 and 6. Their midpoint is 2, with height −16. Thus ~y=(x-2)^2-16~. Plot ~(0,-12)~ and its partner ~(4,-12)~. Join with a smooth upward curve."]);
ask("Mark the intercept","Sketch ~y=2(x+2)^2-3~ on paper. Enter the y-intercept height and then the x-coordinate of the other point at that height.",
  trace,start(2,1),[5,-4],"Reflect the point on the y-axis in the line x = −2.",
  "The vertex is ~(-2,-3)~. At ~x=0~ the height is ~2(2)^2-3=5~.",
  "Zero lies two units right of the axis, so the reflected point is two units left, at ~(-4,5)~.","ordered");
ask("A change of scale","The curve ~y=-3(x-1)^2+5~ is traced from its vertex. What are the heights one unit and two units to the right, respectively?",
  trace,start(0,2),[2,-7],"Doubling horizontal distance quadruples the fall.",
  "Starting from height 5, the first fall is ~3\\times1^2=3~, so ~y=2~ at ~x=2~.",
  "At ~x=3~ the fall is ~3\\times2^2=12~, giving ~y=-7~. Reflect both points for the other arm.","ordered");
ask("Match a factored card","Which completed form matches the sketch of ~y=-2(x+1)(x-5)~?",
  trace,start(6,3),"~-2(x-2)^2+18~","Use the average of the zeros and then find its height.",
  "The zeros are −1 and 5, so the axis lies at ~x=2~. Substituting gives ~y=-2(3)(-3)=18~.",
  "Keep the same leading coefficient. The only match is ~-2(x-2)^2+18~.",
  ["~-2(x+2)^2+18~","~2(x-2)^2-18~","~-2(x-2)^2+18~","~-2(x-2)^2+10~"]);
ask("Identify both crossings","Sketch ~y=(x-3/2)^2-25/4~. Give both x-intercepts as x-values.",
  trace,start(3,4),[-1,4],"The intercepts lie the same distance either side of 3/2.",
  "Set ~y=0~. Then ~(x-3/2)^2=25/4~, so ~x-3/2=\\pm5/2~.",
  "The zeros are ~x=-1~ and ~x=4~. Their midpoint is ~3/2~, as required.");
ask("Rebuild from a plotted point","A parabola has vertex ~(-1,7)~ and passes through ~(1,-5)~. Find its leading coefficient, then its y-intercept height.",
  trace,start(1,5),[-3,4],"Put the point into y = a(x + 1)² + 7.",
  "At ~x=1~ the distance from the axis is 2. Hence ~4a+7=-5~, giving ~a=-3~.",
  "At ~x=0~ the completed form gives ~-3(1)^2+7=4~. Draw the reflected point at ~(-2,4)~.","ordered");

section("Cut the graph at a chosen height",undefined,10,[17,19,20],
  "To solve ~f(x)=L~, imagine moving a horizontal ruler to height L. Isolate ~(x-h)^2=(L-k)/a~. A positive right-hand side gives two crossings, zero gives a single contact and a negative number gives none. Use exact square roots before estimating a position on the sketch.",
  ["An exact distance from the centre","Where does ~y=2(x+1)^2-7~ reach 3? Set ~2(x+1)^2=10~, giving ~x=-1\\pm\\sqrt5~. The two points are ~2\\sqrt5~ units apart."]);
ask("A cut below zero","Find both real solutions of ~2x^2-8x+5=-1~ by completing the square.",
  cut,start(3,1),[1,3],"The vertex lies below the chosen height.",
  "Rearrange as ~2(x-2)^2-3=-1~, so ~(x-2)^2=1~.",
  "Take both signs. From ~x-2=\\pm1~ the two solutions are 1 and 3.");
ask("A downward curve","The graph ~y=-2(x+1)^2+8~ meets the x-axis twice. How far apart are those points?",
  cut,start(8,2),4,"Use the horizontal level zero. Division by a negative number is needed.",
  "At a zero, ~-2(x+1)^2=-8~, so ~x+1=\\pm2~.",
  "The zeros are −3 and 1. Their distance is ~1-(-3)=4~.");
ask("Keep an exact pair","Select the complete solution of ~3x^2-6x-2=0~.",
  cut,start(-4,3),"~x=1\\pm\\sqrt{5/3}~","Get the square on its own before taking either root.",
  "Write ~3(x-1)^2-5=0~. This gives ~(x-1)^2=5/3~.",
  "Both signs are necessary, so ~x=1\\pm\\sqrt{5/3}~. The graph crosses either side of 1.",
  ["~x=-1\\pm\\sqrt{5/3}~","~x=1\\pm\\sqrt{5/3}~","~x=1\\pm\\sqrt5/3~","~x=1+\\sqrt{5/3}~"]);
ask("A beam across an arch","An arch is modelled by ~y=-x^2+6x+7~ with distances in metres. A horizontal beam spans the arch at height 7 m. Give the beam length and then the vertical distance from the beam to the top, in metres.",
  cut,start(13,4),[6,9],"Complete the square. The beam extends on both sides of the axis.",
  "The equation is ~y=16-(x-3)^2~. At height 7, ~(x-3)^2=9~, so the ends have ~x=0,6~.",
  "The beam is ~6-0=6~ m long. The vertex is at height 16 m, which is ~16-7=9~ m above it.","ordered");
ask("First contact","The graph of ~y=4x^2+12x+13~ slides vertically down. By how many units must it move to first meet the x-axis? At what x-value? Give the distance first.",
  cut,start(0,5),[4,-1.5],"The first contact occurs at the lowest point.",
  "Complete the square as ~4(x+3/2)^2+4~. Its minimum value is 4.",
  "Translate down by 4 units. The remaining square is zero only when ~x=-3/2~.","ordered");

section("Check the allowed inputs",undefined,10,[22,23,24,27],
  "Cover the rest of the graph and slide a three-unit window. For a closed interval, compare the values at both ends and at the vertex if it belongs to the interval. The full parabola may have a turning point that the model cannot reach.",
  ["A vertex just outside","For ~f(x)=(x+3)^2-5~ on ~-2\\le x\\le1~, the vertex at ~x=-3~ is excluded. The distance to the axis increases from 1 to 4. The range is ~-4\\le f(x)\\le11~."]);
ask("One extreme in the middle","Find the least and greatest values, in that order, of ~2(x-3)^2+1~ on ~1\\le x\\le4~.",
  range,start(1,1),[1,9],"The two endpoints are different distances from the axis.",
  "The interval includes ~x=3~, where the minimum is 1. The endpoint heights are ~2(1-3)^2+1=9~ and ~2(4-3)^2+1=3~.",
  "The left endpoint lies farther from the axis, so the maximum is 9. The range is ~1\\le y\\le9~.","ordered");
ask("The vertex leaves the window","Find the minimum and maximum of ~-x^2-4x+5~ on ~0\\le x\\le3~. Give the minimum first.",
  range,start(0,2),[-16,5],"Check whether the axis lies between 0 and 3.",
  "Write ~9-(x+2)^2~. The vertex is at ~x=-2~, outside the interval. As x increases here the square gets larger.",
  "At ~x=3~ the minimum is ~9-25=-16~. At ~x=0~ the maximum is ~9-4=5~.","ordered");
ask("Tied endpoints","On ~1\\le x\\le4~, which statements hold for ~f(x)=x^2-5x+1~? Choose all that apply.",
  range,start(1,3),"Both endpoints give the maximum.|The minimum is −21/4.","The midpoint of this interval happens to be the axis.",
  "Write ~f(x)=(x-5/2)^2-21/4~. At ~x=5/2~ the minimum is ~-21/4~.",
  "Both endpoints are ~3/2~ from the axis. Their common value ~9/4-21/4=-3~ is the maximum.",
  ["Both endpoints give the maximum.","The minimum is −3.","The minimum is −21/4.","The graph reaches zero."]);
ask("A height limit","For ~y=18-2(x-1)^2~ on ~-1\\le x\\le2~, give the range as its lower and upper bounds.",
  range,start(-1,4),[10,18],"Check the highest point, then the endpoint farther from it.",
  "The vertex ~(1,18)~ is included and the curve opens down. At the ends the heights are ~18-8=10~ and ~18-2=16~.",
  "The continuous curve reaches all heights from 10 to 18, including both bounds.","ordered");
ask("All windows that retain the vertex","The interval ~t\\le x\\le t+3~ slides along ~y=x^2-2x+4~. Give the smallest and largest real values of t for which the minimum height in the interval is 3.",
  range,start(2,5),[-2,1],"The required height occurs at only one input.",
  "Completing the square gives ~(x-1)^2+3~. The window must contain ~x=1~, so ~t\\le1\\le t+3~.",
  "Combining ~t\\le1~ with ~t\\ge-2~ gives ~-2\\le t\\le1~. Both limiting windows include the vertex.","ordered");
ask("A rectangular plot","A rectangle has perimeter 16 m. One side x can vary from 2 m to 5 m inclusive. Find the largest area in square metres and then the side length x that achieves it.",
  range,start(2,6),[16,4],"Express the other side as 8 − x.",
  "The area is ~x(8-x)=16-(x-4)^2~. Its vertex gives the largest area if ~x=4~ is allowed.",
  "Since ~2\\le4\\le5~, the maximum is 16 square metres for a square of side 4 m. The endpoint areas are only 12 and 15.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Make the first sketch without opening the result. Label the vertex, the axis, the y-intercept and any x-intercepts. Check your sketch by expanding and by reflecting one point, then test the given restriction.",
  ["A quick consistency test","For ~y=3(x-1)^2-12~, the vertex is ~(1,-12)~. The intercept ~y=-9~ at zero is repeated at ~x=2~. The zeros are −1 and 3, also symmetric about 1."]);
ask("A negative leading coefficient","Find the coordinates of the highest point of ~y=-2x^2-6x+7~ in x, y order.",
  repair,start(6,7),[-1.5,11.5],"A negative factor reverses the effect of the correction.",
  "Write ~-2[(x+3/2)^2-9/4]+7=-2(x+3/2)^2+23/2~.",
  "The squared term has coefficient −2, so the maximum occurs at ~x=-3/2~ and has height ~23/2~.","ordered");
ask("Three landmarks, one curve","A quadratic has zeros −2 and 4 and y-intercept −16. Give its leading coefficient followed by the minimum height.",
  trace,start(4,6),[2,-18],"Write y as a multiple of the two factors.",
  "Use ~y=a(x+2)(x-4)~. At zero, ~-8a=-16~, so ~a=2~.",
  "The midpoint of the zeros is 1. There ~y=2(3)(-3)=-18~. Equivalently ~y=2(x-1)^2-18~.","ordered");
ask("A cropped arch","Only ~0\\le x\\le3~ is drawn for ~y=-2x^2+8x+4~. Enter the maximum height, the minimum height and the number of visible points at height 4, in that order.",
  range,start(0,7),[12,4,1],"Complete the square, test both ends and reject crossings outside the window.",
  "Write ~y=12-2(x-2)^2~. The vertex gives 12, while the endpoints give 4 and 10. Thus the minimum is 4.",
  "Setting ~y=4~ gives ~(x-2)^2=4~, so ~x=0~ or ~4~. The window keeps only the point ~(0,4)~.","ordered");

export const p1SquareDeck=assemble(advancedLessons.find(l=>l.id==="p1Square")!,groups,cards,{model:mirror,seed:start(0,3)},{
  hook:"Two points have the same height, but the turning point is missing. How much of a parabola can you reconstruct from one horizontal chord?",
  objective:"Complete a square for any non-zero leading coefficient and use it to draw and interpret a quadratic graph.",
  success:"I can explain the correction term, sketch from the vertex, solve at a chosen level and check the range on a restricted interval.",
  codes:"9709 P1 · 1.1 Quadratics · Completing the square",
  homework:"Sketch ~3x^2+9x-2~ and ~6-2(x-3)^2~. Label the vertices and intercepts. Then find the range of ~x^2+4x-1~ on ~-1\\le x\\le2~ and justify which points set the bounds.",
  examples,notes:[
    ["Axis","For ~ax^2+bx+c~ with ~a\\ne0~, the axis is ~x=-b/(2a)~."],
    ["Vertex","In ~a(x-h)^2+k~ the vertex is ~(h,k)~. Substitute ~x=h~ to find k."],
    ["Direction","A positive a gives a minimum. A negative a gives a maximum."],
    ["Levels","Compare the sign of ~(L-k)/a~ with zero before taking square roots."],
    ["Range","Use the allowed inputs. The vertex must lie inside the domain to count."]
  ]
});
