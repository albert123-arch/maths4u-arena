import {additionalLessons} from "./public-additional-lessons";
import type {AmInverseGraphsModel} from "./public-am-inverse-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInverseGraphsModel>();
const point="amMirrorPair",segment="amMirrorSegment",arc="amMirrorArc",wave="amMirrorWave",line="amFixedLine";
const grid=(x:number,y:number)=>[x,y,40,0];
const start=(...v:number[])=>[...v,1,0];

section("Reflect a single point",undefined,9,[1,3,5],
  "If a one-one function sends a to b, then its inverse sends b back to a. Every point ~(a,b)~ becomes ~(b,a)~. Draw both axes with equal units and use the diagonal ~y=x~ as the mirror line.",
  ["Check the midpoint","The point ~(-5,3)~ reflects to ~(3,-5)~. Their midpoint is ~(-1,-1)~, on the diagonal. The joining segment has gradient −1 and crosses the diagonal at right angles."]);
ask("Place the reflected point","A one-one function has ~f(3)=-2~. Give the coordinates, x then y, of the corresponding point on the inverse graph.",point,grid(3,-2),[-2,3],
  "Which coordinate must become the new input?","The output −2 becomes the input of the inverse. Its output must be 3.",
  "The point is ~(-2,3)~. Place your prediction on the grid before checking.","ordered");
ask("Read in the other direction","The inverse graph contains ~(-4,1)~. Find ~f(1)~.",point,grid(1,-4),-4,
  "Reflect the given point back.","Swap the coordinates to obtain ~(1,-4)~ on the original.",
  "The original output at 1 is −4.");
ask("Find the midpoint on the mirror","The point ~(-3,2)~ is joined to its reflection in ~y=x~. Give the common value of the two coordinates of the midpoint.",point,grid(-3,2),"-1/2",
  "Average the two x-coordinates.","The image is ~(2,-3)~. The midpoint has first coordinate ~(-3+2)/2~.",
  "The second is the same. Both equal ~-1/2~.");
ask("An intercept changes axes","If the original graph contains ~(0,-3)~, where is the corresponding point on the inverse?",point,grid(0,-3),"~(-3,0)~",
  "The original y-coordinate becomes the new x-coordinate.","The inverse maps −3 to 0.",
  "The y-intercept of the original has become an x-intercept at ~(-3,0)~.",
  ["~(0,3)~","~(3,0)~","~(-3,0)~"]);
ask("Points that do not move","Select every point that stays in place when reflected in ~y=x~.",point,grid(-2,-2),"~(-2,-2)~|~(0,0)~|~(3,3)~",
  "A swap must leave the two coordinates unchanged.","The coordinates must be equal. Negative, zero and positive values can all work.",
  "Only ~(-2,-2)~, ~(0,0)~ and ~(3,3)~ lie on the mirror line.",
  ["~(-2,-2)~","~(-2,2)~","~(0,0)~","~(3,3)~"]);

section("Rebuild a straight segment",undefined,11,[6,7,9,10],
  "Reflect the endpoints and one intermediate point, then join the new points. An open endpoint remains open. A line with non-zero gradient m has inverse gradient ~1/m~ because horizontal and vertical changes exchange roles.",
  ["A falling segment","A segment runs from ~(-3,5)~ included to ~(1,-3)~ excluded. The inverse runs from ~(5,-3)~ included to ~(-3,1)~ excluded. Its domain is ~-3<x\\leq5~. The original gradient −2 becomes ~-1/2~."]);
ask("A new gradient","A segment joins ~(-2,-3)~ and ~(2,5)~. Find the gradient of its inverse segment.",segment,start(0,0,2),"1/2",
  "Reflect both endpoints before calculating the gradient.","The new endpoints are ~(-3,-2)~ and ~(5,2)~.",
  "The gradient is ~[2-(-2)]/[5-(-3)]=4/8=1/2~.");
ask("Return the open endpoint","The original segment goes from ~(-3,4)~ excluded to ~(1,0)~ included. Give the inverse domain.",segment,start(1,1,0),"~[0,4)~",
  "The largest original height was not reached.","The inverse has endpoints ~(4,-3)~ open and ~(0,1)~ closed.",
  "Its input 0 is allowed and 4 is excluded, giving ~[0,4)~.",
  ["~(0,4]~","~[0,4)~","~(-3,1]~"]);
ask("A third point confirms the sketch","A straight segment joins ~(-4,-1)~ and ~(4,3)~. Find the two coordinates of its reflected midpoint, x first.",segment,start(2,0,2),[1,0],
  "Find the midpoint first, then reflect it.","The original midpoint has coordinates ~((-4+4)/2,(-1+3)/2)=(0,1)~.",
  "Its image is ~(1,0)~. It lies halfway along the reflected segment.","ordered");
ask("Read the reflected intercept","A function has rule ~f(x)=1+2x~ for ~-2\\leq x\\leq2~. Find the y-intercept of its inverse.",segment,start(0,0,1.5),"-1/2",
  "Find the x-intercept of the original.","Solve ~1+2x=0~. The input ~-1/2~ is permitted.",
  "The point ~(-1/2,0)~ reflects to ~(0,-1/2)~. The required intercept is −1/2.");
ask("Choose the correct reflected line","The endpoints of a closed segment are ~(-2,3)~ and ~(2,-5)~. Which equation describes its inverse for ~-5\\leq x\\leq3~?",segment,start(3,0,3),"~y=-(x+1)/2~",
  "The reflected points must be ~(3,-2)~ and ~(-5,2)~.","The reflected gradient is ~(-2-2)/(3+5)=-1/2~.",
  "Using ~(3,-2)~ gives intercept −1/2. Hence ~y=-(x+1)/2~.",
  ["~y=-2x-1~","~y=(1-x)/2~","~y=-(x+1)/2~"]);

section("Use three landmarks on a curved branch",undefined,12,[11,12,14,16],
  "Mark the turning point, another endpoint and a point between them. Exchange their coordinates. A restricted quadratic reflects to part of a square-root graph. Its shape must fit all three points.",
  ["A reflected maximum","For ~y=4-(x-2)^2~ on ~2\\leq x\\leq4~, mark ~(2,4)~, ~(3,3)~ and ~(4,0)~. Reflect to ~(4,2)~, ~(3,3)~ and ~(0,4)~. Join them with a decreasing curve on ~[0,4]~."]);
ask("Reflect the vertex","Sketch ~y=(x-1)^2-1~ on ~[1,3]~. Give the image of its vertex, x first.",arc,start(1,-1,0,0,0),[-1,1],
  "A vertex is a point, so the same coordinate swap applies.","The square is zero at 1 and the height there is −1.",
  "The vertex ~(1,-1)~ becomes the endpoint ~(-1,1)~.","ordered");
ask("Choose an intermediate point","For ~f(x)=(x+1)^2+1~ on ~[-3,-1]~, which point is on the inverse graph?",arc,start(-1,1,1,0,2),"~(2,-2)~",
  "Use −2 as the original input.","Since ~f(-2)=2~, the graph contains ~(-2,2)~.",
  "Its image is ~(2,-2)~. The inverse must return a number between −3 and −1.",
  ["~(2,-2)~","~(-2,2)~","~(2,0)~"]);
ask("Read a decreasing arc","Let ~f(x)=1-x^2~ for ~0\\leq x\\leq2~. Enter the smallest and largest inputs of the reflected graph.",arc,start(0,1,0,1,4),[-3,1],
  "Order the heights before you write the new interval.","The original falls from 1 at zero to −3 at 2.",
  "The inverse domain is ~[-3,1]~.","ordered");
ask("The other branch","The original arc is ~y=x^2~ for ~-2\\leq x\\leq0~. Which equation describes the reflection for ~0\\leq x\\leq4~?",arc,start(0,0,1,0,2),"~y=-\\sqrt{x}~",
  "Every reflected height must be a legal original input.","Swapping gives ~x=y^2~. The new y must belong to ~[-2,0]~.",
  "Choose ~y=-\\sqrt{x}~. It contains ~(4,-2)~ and ~(0,0)~.",
  ["~y=\\sqrt{x}~","~y=-\\sqrt{x}~","~y=-x^2~"]);
ask("A point common to both","For ~f(x)=x^2~ on ~[0,2]~, give all inputs where the graph and its inverse cross or meet.",arc,start(0,0,0,0,2),[0,1],
  "The increasing functions are mirror images. A common point must be on the diagonal.","An increasing rule cannot send one number up to a larger one and then back down. Thus solve ~x^2=x~.",
  "The equation ~x(x-1)=0~ gives 0 and 1. Both are on the chosen branch.");
ask("Use a fractional coordinate","For ~y=(x-1)^2~ on ~[1,3]~, reflect the point with original input ~3/2~. Enter x then y.",arc,start(1,0,0,0,1),["1/4","3/2"],
  "Square the difference from 1.","The height is ~(3/2-1)^2=1/4~.",
  "After reflection the point is ~(1/4,3/2)~.","ordered");

section("Reflect a restricted wave",undefined,11,[17,18,20,22],
  "Use radians on the angle axis. Restrict sine or cosine to one increasing or decreasing interval. Exchange each angle and its height. Read the range of the inverse from the original angle interval.",
  ["A descending cosine","On ~[0,\\pi]~, cosine goes from 1 through 0 to −1. Reflect the three key points to ~(1,0)~, ~(0,\\pi/2)~ and ~(-1,\\pi)~. The inverse is decreasing and accepts inputs from −1 to 1."]);
ask("Read back an angle","Sine is restricted to ~[-\\pi/2,\\pi/2]~. The original point is ~(\\pi/6,1/2)~. Which point belongs to the inverse?",wave,start(0,4),"~(1/2,\\pi/6)~",
  "The new output is an angle in radians.","The equation ~\\sin(\\pi/6)=1/2~ gives one legal input for this output.",
  "On the inverse, input ~1/2~ returns ~\\pi/6~. The point is ~(1/2,\\pi/6)~.",
  ["~(\\pi/6,1/2)~","~(1/2,\\pi/6)~","~(-1/2,\\pi/6)~"]);
ask("Different half-turn, different return","Sine is now restricted to ~[\\pi/2,3\\pi/2]~. Which output does its inverse give at input ~1/2~?",wave,start(2,2),"~5\\pi/6~",
  "Choose the angle on the falling part of the sine graph.","The two angles in a full turn with sine one half are ~\\pi/6~ and ~5\\pi/6~.",
  "Only ~5\\pi/6~ is in this interval. The inverse graph contains ~(1/2,5\\pi/6)~.",
  ["~\\pi/6~","~7\\pi/6~","~5\\pi/6~"]);
ask("Reflect a zero of cosine","Cosine has domain ~[-\\pi,0]~. What is the y-intercept of the reflected graph?",wave,start(3,3),"~-\\pi/2~",
  "Which angle in this interval has cosine zero?","The original graph passes through ~(-\\pi/2,0)~.",
  "Reflection gives ~(0,-\\pi/2)~. The negative angle is required by the domain.",
  ["~-\\pi/2~","~\\pi/2~","~0~"]);
ask("Read the horizontal extent","For cosine restricted to ~[0,\\pi]~, enter the leftmost then rightmost x-coordinate of the inverse graph.",wave,start(1,6),[-1,1],
  "The old outputs supply the new inputs.","The values of cosine fall from 1 to −1 across the chosen interval.",
  "The reflection extends horizontally from −1 to 1, including both endpoints.","ordered");
ask("Choose two true descriptions","For sine on ~[-\\pi/2,\\pi/2]~, select all true statements about the inverse graph.",wave,start(0,3),"It is increasing.|It contains the origin.",
  "Trace the restricted curve from left to right and exchange the coordinates.","The original is increasing through the origin. Both features survive reflection.",
  "The inverse has domain ~[-1,1]~. It cannot accept 2 or return π.",
  ["It is increasing.","It accepts 2.","It contains the origin.","It returns π at input 0."]);
ask("A negative input for the inverse","Cosine is restricted to ~[0,\\pi]~. Choose the point on the inverse with x-coordinate ~-1/2~.",wave,start(1,4),"~(-1/2,2\\pi/3)~",
  "The original angle is in the second quadrant.","On this half-turn, ~\\cos(2\\pi/3)=-1/2~.",
  "Exchanging coordinates gives ~(-1/2,2\\pi/3)~.",
  ["~(-1/2,\\pi/3)~","~(-1/2,2\\pi/3)~","~(-1/2,4\\pi/3)~"]);

section("Distinguish fixed points from shared points",undefined,10,[23,25,27],
  "A fixed point satisfies ~f(x)=x~. It lies on the mirror line and belongs to both graphs. Some decreasing functions are their own inverses, so they can also share points away from the mirror line.",
  ["One fixed point, a whole shared graph","For ~f(x)=6-x~, applying f twice gives x. Its inverse is the same line. The point ~(1,5)~ is on both graphs but reflects to ~(5,1)~. Only ~(3,3)~ remains in place."]);
ask("Where the line meets its inverse","Find the input of the fixed point of ~f(x)=2x-2~.",line,start(0,-2,2),2,
  "A fixed point has equal coordinates.","Solve ~2x-2=x~ to get ~x=2~.",
  "The point ~(2,2)~ lies on both lines and on the mirror.");
ask("A fractional fixed point","For ~f(x)=1-2x~, find the exact solution of ~f(x)=x~.",line,start(1,1,0),"1/3",
  "Move the variable terms to one side.","We have ~1-2x=x~, so ~3x=1~.",
  "The point ~(1/3,1/3)~ is unchanged by the reflection.");
ask("A translation with no meeting","How many points do ~y=x+2~ and its inverse graph have in common?",line,start(2,2,0),0,
  "Reflect the line or solve for its inverse.","The inverse is ~y=x-2~. Both lines have gradient 1.",
  "The intercepts differ by 4. The lines are parallel and distinct, so there are no common points.");
ask("A whole mirror line","If ~f(x)=x~ for every real x, which statement describes the reflection?",line,start(2,0,1),"Every point stays fixed.",
  "Swap the coordinates of a general point.","The points all have the form ~(t,t)~.",
  "Swapping the two entries makes no change. The graph and its inverse both lie along the mirror.",
  ["Only the origin stays fixed.","Every point stays fixed.","The reflection is a line of gradient −1."]);
ask("A shared point away from the mirror","For ~f(x)=2-x~, select every true statement.",line,start(3,2,0),"Its inverse is the same line.|The point ~(0,2)~ belongs to both graphs.|Only ~(1,1)~ is fixed.",
  "Compare applying the function twice with applying it once.","The expression ~2-(2-x)~ simplifies to x, so both graphs are the same line.",
  "Reflection moves ~(0,2)~ to ~(2,0)~. The equation ~2-x=x~ gives the unique fixed point ~(1,1)~.",
  ["Its inverse is the same line.","The point ~(0,2)~ belongs to both graphs.","Every point of the line is fixed.","Only ~(1,1)~ is fixed."]);

section("Exit check",undefined,7,[28,29,30],
  "Reflect a labelled point, preserve an excluded endpoint and check a fixed point algebraically.",
  ["Check the axes first","A graph with x-intercept 7 passes through ~(7,0)~. The reflected graph passes through ~(0,7)~. Its y-intercept is 7."]);
ask("Exit · reflect a curved endpoint","For ~f(x)=1-(x+1)^2~ on ~[-1,1]~, give the reflected point corresponding to original input 1, x then y.",arc,start(-1,1,0,1,4),[-3,1],
  "Evaluate before swapping.","At 1 the output is ~1-2^2=-3~.",
  "The point ~(1,-3)~ becomes ~(-3,1)~.","ordered");
ask("Exit · read the included end","A segment starts at ~(-4,-1)~ included and ends at ~(4,3)~ excluded. Choose its inverse domain.",segment,start(2,2,4),"~[-1,3)~",
  "Follow the original heights, including their endpoint conditions.","The original heights increase from −1 up to 3. The upper endpoint is missing.",
  "They become the inverse inputs ~-1\\leq x<3~.",
  ["~[-4,4)~","~(-1,3]~","~[-1,3)~"]);
ask("Exit · one fixed input","For ~f(x)=-2x-2~, give the exact x-coordinate of the point on the mirror line.",line,start(1,-2,-1),"-2/3",
  "Equate the expression for y to x.","The equation ~-2x-2=x~ gives ~3x=-2~.",
  "The input is ~-2/3~. Substitution gives the same output.");

export const amInverseGraphsDeck=assemble(additionalLessons[79],groups,cards,{model:point,seed:grid(-3,1)},{
  hook:"If you fold a graph along the diagonal, which points move to new positions and which points stay exactly where they were?",
  objective:"Sketch a function and its inverse using reflection in the line y = x, with correct scales and domain restrictions.",
  success:"I can reflect key points, preserve endpoint conditions and explain the difference between a fixed point and a point shared by two graphs.",
  codes:"0606 · 1.8 · Inverse graphs and fixed points",
  homework:"Reflect the segment from ~(-3,-4)~ open to ~(2,6)~ closed and give the new domain. Reflect ~y=(x-3)^2~ for ~3\\leq x\\leq5~. Find the fixed point of ~f(x)=4-x~ and one shared point that moves under reflection.",
  examples,notes:[
    ["Pair","The original input and output exchange roles."],
    ["Scale","Use the same unit on both axes for a true diagonal reflection."],
    ["Endpoint","An excluded point stays excluded."],
    ["Waves","Restrict a full wave to a one-one interval before reversing it."],
    ["Fixed point","Solve ~f(x)=x~ to find points that do not move."]
  ]
});
