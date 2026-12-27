import {advancedLessons} from "./public-advanced-lessons";
import type {P1MirrorsModel} from "./public-p1-mirrors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1MirrorsModel>();
const pair="p1SwapPair",line="p1MirrorLine",root="p1MirrorRoot",ends="p1MirrorEnds",poles="p1MirrorPoles";
const start=(...v:number[])=>[...v,0];


section("Reflect an ordered pair",undefined,9,[1,3,5],
  "If ~f(a)=b~ and f has an inverse, then ~f^{-1}(b)=a~. Each point ~(a,b)~ on the original graph has a partner ~(b,a)~. Use equal scales, mark the mirror line ~y=x~ and join corresponding points. The mirror bisects each non-zero join at right angles.",
  ["A point and its partner","Suppose ~f(-4)=2~. Plot ~(-4,2)~ and ~(2,-4)~ for the two graphs. The midpoint is ~(-1,-1)~ on ~y=x~. The joining segment has gradient ~(-4-2)/(2+4)=-1~, perpendicular to the mirror."]);
ask("Locate the reflected point","The graph of a one-one function passes through ~(-3,5)~. Give the coordinates of the corresponding point on its inverse.",
  pair,start(-3,5,0),[5,-3],"Use the output of f as the new input.",
  "Here ~f(-3)=5~. Reversing the mapping gives ~f^{-1}(5)=-3~.",
  "The inverse therefore contains ~(5,-3)~. The original signs move with their coordinates.","ordered");
ask("Read the mapping backwards","The inverse graph passes through ~(4,-2)~. What is ~f(-2)~?",
  pair,start(-2,4,1),4,"Translate the given point into inverse notation.",
  "The point means ~f^{-1}(4)=-2~.",
  "Apply f to this equality. The result is ~f(-2)=4~.");
ask("Check a mirror construction","A student joins ~(1,-5)~ to its reflection in ~y=x~. Enter the midpoint coordinates.",
  pair,start(1,-5,2),[-2,-2],"Reflect first, then average corresponding coordinates.",
  "The reflected point is ~(-5,1)~. Each coordinate sum is ~1-5=-4~.",
  "Divide by two to get ~(-2,-2)~. Equal coordinates confirm that the midpoint lies on the mirror.","ordered");
ask("Distance across the mirror","Let P be ~(-2,3)~ and Q its reflection in ~y=x~. Find ~PQ^2~.",
  pair,start(-2,3,2),50,"Compare horizontal and vertical changes.",
  "The reflected point is ~(3,-2)~. From P to Q the changes are 5 and −5.",
  "By Pythagoras, ~PQ^2=5^2+(-5)^2=50~. The question asks for the square, so stop here.");
ask("Choose a reliable sketch","Which instructions always work for sketching the graph of the inverse of a one-one function? Select all that apply.",
  pair,start(3,3,1),"Use equal axis scales and label y = x|Keep points on y = x fixed|Swap the coordinates of every point","Test a point on the mirror and a point away from it.",
  "The transformation ~(a,b)\\mapsto(b,a)~ leaves ~(a,a)~ fixed. Equal unit lengths make the mirror construction accurate.",
  "Reflection changes the order of coordinates. Negating both would instead give a half-turn about the origin.",
  ["Use equal axis scales and label y = x","Negate both coordinates","Keep points on y = x fixed","Swap the coordinates of every point"]);

section("Build an inverse line",undefined,11,[6,7,9,11],
  "Two reflected points determine the inverse of a non-horizontal straight line. The x- and y-intercepts exchange places. The rise and run exchange roles, so the inverse gradient is the reciprocal of the original gradient. Check the result by swapping x and y in the equation.",
  ["From two intercepts","On ~y=3x-6~ the intercepts are ~(2,0)~ and ~(0,-6)~. The reflected line passes through ~(0,2)~ and ~(-6,0)~. Its gradient is ~2/6=1/3~ and the equation is ~y=x/3+2~. Rearranging ~x=3y-6~ confirms it."]);
ask("An intercept from a reflection","For ~f(x)=2x+1~ on the real line, find the y-intercept of the inverse graph. Give its y-coordinate.",
  line,start(0,1,1),-0.5,"Start at the x-intercept of the original line.",
  "Solve ~2x+1=0~ to obtain the original intercept ~(-1/2,0)~.",
  "Swapping coordinates gives ~(0,-1/2)~. The y-intercept is ~-1/2~.");
ask("Exchange rise and run","For ~f(x)=x/2-2~, find the gradient and y-intercept of the inverse line, in that order.",
  line,start(2,3,1),[2,4],"Make y the subject after interchanging the variables.",
  "Write ~x=y/2-2~. Adding 2 then doubling gives ~y=2x+4~.",
  "The inverse gradient is 2 and its y-intercept is 4. The original x-intercept at 4 confirms this.","ordered");
ask("Keep a negative gradient","The original graph is ~y=-2x-1~. Which equation describes its reflection in ~y=x~?",
  line,start(1,4,1),"~y=-(x+1)/2~","The reflected line must still decrease.",
  "Exchange the coordinates to obtain ~x=-2y-1~. This gives ~-2y=x+1~.",
  "The result is ~y=-(x+1)/2~. In particular, the point ~(0,-1)~ is sent to ~(-1,0)~.",
  ["~y=2x+1~","~y=(x-1)/2~","~y=-(x+1)/2~","~y=-2x+1~"]);
ask("An intersection with the mirror","For ~f(x)=2x+1~, find the x-coordinate of the point fixed by reflection in ~y=x~.",
  line,start(-1,1,2),-1,"A fixed point has two equal coordinates.",
  "Set ~2x+1=x~ and subtract x. This yields ~x+1=0~.",
  "Hence ~x=-1~ and the point is ~(-1,-1)~. Both graphs pass through it.");
ask("Parallel partners","How many common points do the graphs of ~f(x)=x+2~ and its inverse have on the real plane?",
  line,start(1,5,1),0,"Find the reflected equation and compare the two gradients.",
  "The inverse rule is ~f^{-1}(x)=x-2~. Both lines have gradient 1.",
  "Their intercepts are 2 and −2, so they are distinct parallel lines and have zero common points.");
ask("Common or fixed?","For ~f(x)=4-x~ on the reals, select every true statement.",
  line,start(1,2,2),"The two graphs coincide|The point (1, 3) lies on both graphs|Only (2, 2) is fixed by reflection","Compare the equation of the inverse with the original. A point on both graphs need not be fixed.",
  "Solving ~x=4-y~ gives ~y=4-x~ again. All its points, including ~(1,3)~, lie on both graphs.",
  "A fixed point must also satisfy ~4-x=x~, giving only ~(2,2)~. The point ~(1,3)~ moves to ~(3,1)~.",
  ["The two graphs coincide","Every point of f lies on y = x","The point (1, 3) lies on both graphs","Only (2, 2) is fixed by reflection"]);

section("Reflect a branch of a curve",undefined,12,[12,13,15,17],
  "Test the original curve with horizontal lines. If a height occurs twice, the reflected relation will fail the vertical line test. Restrict to a one-one branch, reflect its endpoint, then reflect more points to show which way the new graph goes.",
  ["An upward branch","Take ~y=(x-2)^2+1~ for ~x\\ge2~. Its endpoint ~(2,1)~ and points ~(3,2)~, ~(4,5)~ become ~(1,2)~, ~(2,3)~, ~(5,4)~. The reflected curve rises to the right from ~(1,2)~. Its equation is ~y=2+\\sqrt{x-1}~ for ~x\\ge1~."]);
ask("A sideways relation","Reflect the complete graph ~y=x^2~ in ~y=x~. How many points of the reflected relation have first coordinate 4?",
  root,start(4,5,1),2,"Look at height 4 on the original graph.",
  "The original points are ~(-2,4)~ and ~(2,4)~.",
  "After reflection they become ~(4,-2)~ and ~(4,2)~. There are two points on one vertical line, so the relation is not a function.");
ask("Restore one branch","Restrict ~y=x^2~ to ~x\\ge0~. Which reflected points remain? Select all that apply.",
  root,start(4,1,1),"(0, 0)|(1, 1)|(4, 2)","Check that every reflected point satisfies the non-negative square root rule.",
  "The restricted graph reflects to ~y=\\sqrt{x}~ for ~x\\ge0~.",
  "The three pairs with non-negative y and ~y^2=x~ are ~(0,0)~, ~(1,1)~ and ~(4,2)~.",
  ["(0, 0)","(1, 1)","(4, −2)","(4, 2)","(2, 4)"]);
ask("Plot the new endpoint","For ~f(x)=(x-1)^2-1~ on ~x\\ge1~, give the endpoint of the inverse graph.",
  root,start(-4,2,1),[-1,1],"Identify the start of the permitted branch.",
  "At the original endpoint ~x=1~, the output is −1. This gives ~(1,-1)~.",
  "Reflect this point to ~(-1,1)~. The inverse starts there and extends to the right.","ordered");
ask("Which way does it bend?","For ~f(x)=(x+1)^2-2~ with ~x\\le-1~, choose the equation of the inverse curve.",
  root,start(4,3,1),"~y=-1-\\sqrt{x+2},\\ x\\ge-2~","Check which side of −1 the reflected y-values must occupy.",
  "The original endpoint ~(-1,-2)~ becomes ~(-2,-1)~. The inverse domain is ~x\\ge-2~ and its range is ~y\\le-1~.",
  "Rearrange ~x=(y+1)^2-2~ using ~y+1\\le0~. This gives ~y=-1-\\sqrt{x+2}~.",
  ["~y=-1+\\sqrt{x+2},\\ x\\ge-2~","~y=-2-\\sqrt{x+1},\\ x\\ge-1~","~y=-1-\\sqrt{x+2},\\ x\\ge-2~","~y=1-\\sqrt{x-2},\\ x\\ge2~"]);
ask("Two points on a reflected arc","Let ~f(x)=4-x^2~ for ~x\\ge0~. Give the y-values on its inverse graph at x equal to 0 and 3, in that order.",
  root,start(4,4,2),[2,1],"Find the non-negative inputs that give the two requested heights.",
  "At height 0, ~4-x^2=0~ gives the allowed point ~(2,0)~. At height 3 the point is ~(1,3)~.",
  "The reflected points are ~(0,2)~ and ~(3,1)~. Their y-values are 2 and 1.","ordered");
ask("Find the limit on x","For the same rule ~f(x)=4-x^2~ on ~x\\ge0~, give the largest x-coordinate on the inverse graph.",
  root,start(-4,4,1),4,"Look for the highest output before reflecting.",
  "The original maximum is 4 at ~x=0~. All other outputs are below it.",
  "The reflected endpoint is ~(4,0)~ and all other reflected points lie to its left. Thus the largest x-coordinate is 4.");

section("Preserve open endpoints",undefined,11,[18,19,21,22],
  "An open circle records a point that is excluded. It stays open when reflected. A filled circle stays filled. Compare the heights of the original ends to decide which reflected end is on the left, especially for a decreasing curve.",
  ["A decreasing segment","For ~f(x)=3-2x~ on ~-1<x\\le2~, mark the open end ~(-1,5)~ and the included end ~(2,-1)~. After reflection the open end is ~(5,-1)~ and the included end is ~(-1,2)~. The inverse domain is ~-1\\le x<5~."]);
ask("Place the open circle","For ~f(x)=2x+1~ on ~-2<x\\le2~, where does the open endpoint go on reflection? Give its coordinates.",
  ends,start(0,1,1),[-3,-2],"Evaluate the boundary formula even though the endpoint is excluded.",
  "The lower boundary would give ~2(-2)+1=-3~. Mark ~(-2,-3)~ with an open circle.",
  "Reflect it to ~(-3,-2)~ and keep the circle open.","ordered");
ask("An endpoint changes sides","For ~f(x)=2-x~ on ~-2\\le x<2~, choose the correct inverse domain.",
  ends,start(4,2,2),"~0<x\\le4~","The smaller original input gives the larger height.",
  "The point ~(-2,4)~ belongs to the original graph, while ~(2,0)~ is an excluded endpoint.",
  "The reflected segment runs from an open circle at ~(0,2)~ to a filled circle at ~(4,-2)~. Its domain is ~0<x\\le4~.",
  ["~{-2}\\le x<2~","~0\\le x<4~","~0<x\\le4~","~0\\le x\\le4~"]);
ask("Trace the inside of a curve","The function ~f(x)=(x+1)^2-2~ has domain ~-1<x<1~. Find the y-coordinate of the inverse when ~x=-1~.",
  ends,start(2,3,2),0,"An interior output must come from a permitted input.",
  "Solve ~(u+1)^2-2=-1~. The two candidates for u are 0 and −2.",
  "Only 0 satisfies ~-1<u<1~. The original point ~(0,-1)~ becomes ~(-1,0)~.");
ask("Keep both exclusions","For ~f(x)=(x+1)^2-2~ with ~-1<x<1~, select all points that belong to the inverse graph.",
  ends,start(3,3,1),"(−1, 0)|(0.25, 0.5)","Swap each pair back. Check both the original rule and the strict interval.",
  "The ends at ~(-1,-2)~ and ~(1,2)~ are both open. Their reflected boundary points must be excluded.",
  "We have ~f(0)=-1~ and ~f(0.5)=0.25~ with both inputs allowed, giving the two stated points after reflection.",
  ["(−2, −1)","(−1, 0)","(0.25, 0.5)","(2, 1)"]);
ask("Recover a domain and range together","For ~f(x)=(x-1)^2-1~ with ~-1\\le x<1~, select all true statements about the inverse.",
  ends,start(0,4,1),"Its domain is ~{-1}<x\\le3~|Its range is ~{-1}\\le y<1~|It contains (3, −1)","Track the filled point at the higher end of a decreasing curve.",
  "The included endpoint ~(-1,3)~ becomes ~(3,-1)~. The excluded point ~(1,-1)~ becomes an open circle at ~(-1,1)~.",
  "This gives inverse domain ~-1<x\\le3~ and range ~-1\\le y<1~. The lower x-bound is not included.",
  ["Its domain is ~{-1}<x\\le3~","Its range is ~{-1}\\le y<1~","It contains (−1, 1)","It contains (3, −1)"]);

section("Exchange the asymptotes",undefined,10,[23,25,27],
  "For ~y=k+c/(x-h)~ with ~c\\ne0~, the vertical asymptote is ~x=h~ and the horizontal asymptote is ~y=k~. Reflecting swaps them to ~y=h~ and ~x=k~. Reflect a point from each branch to locate the curves. The crossing of the asymptotes is off the graph.",
  ["A new centre","For ~f(x)=2+4/(x+1)~ the original asymptotes cross at ~(-1,2)~. The inverse has centre ~(2,-1)~ and equation ~y=-1+4/(x-2)~. The original point ~(1,4)~ becomes ~(4,1)~, which fits the inverse rule."]);
ask("Label both dashed lines","Let ~f(x)=-2+3/(x-1)~ on its largest real domain. Enter the constants a and b for the inverse asymptotes ~x=a~ and ~y=b~.",
  poles,start(0,1,1),[-2,1],"First find the original missing input and output.",
  "The original graph has ~x=1~ as a vertical asymptote and ~y=-2~ as a horizontal asymptote.",
  "Under reflection these give ~y=1~ and ~x=-2~. In the requested order the constants are −2 and 1.","ordered");
ask("Locate a branch using one point","For ~f(x)=-2+3/(x-1)~, the original graph contains a point with x-coordinate 2. Give its reflected coordinates.",
  poles,start(1,1,2),[1,2],"Evaluate the original rule before swapping.",
  "We have ~f(2)=-2+3/(2-1)=1~, so the original point is ~(2,1)~.",
  "Its inverse partner is ~(1,2)~. It lies to the right of ~x=-2~ and above ~y=1~.","ordered");
ask("Which quadrant about the new centre?","For ~f(x)=1-2/(x+2)~, choose the position of the inverse branch for ~x>1~.",
  poles,start(-1,2,1),"Below y = −2","Express the inverse as a vertical shift plus a fraction.",
  "Swap the variables in ~y=1-2/(x+2)~ and rearrange to find ~y=-2-2/(x-1)~.",
  "For ~x>1~ the term ~-2/(x-1)~ is negative. This entire branch lies below ~y=-2~.",
  ["Above y = −2","Below y = −2","On y = −2","It crosses y = −2"]);
ask("A coincident pair of curves","Take ~f(x)=1+2/(x-1)~ for ~x\\ne1~. Which statements are true?",
  poles,start(1,3,2),"The graph is its own reflection|The inverse excludes x = 1","Compare the two equations after swapping x and y.",
  "Rewriting gives ~(x-1)(y-1)=2~, unchanged by exchange of x and y. The reflected curve coincides with the original.",
  "Neither variable can equal 1. Points can still move, for example ~(2,3)~ moves to ~(3,2)~.",
  ["The graph is its own reflection","Every point lies on y = x","The inverse excludes x = 1","Its centre lies on the curve"]);
ask("Reflection without a fixed point","How many fixed points does the graph of ~f(x)=-4/x~ for ~x\\ne0~ have under reflection in ~y=x~?",
  poles,start(2,4,2),0,"A fixed point needs equal real coordinates.",
  "Set ~x=-4/x~ and multiply by non-zero x. This gives ~x^2=-4~.",
  "There are no real solutions and therefore zero fixed points. The graph still maps onto itself because ~xy=-4~ is symmetric.");

section("Exit check · reconstruct a sketch",undefined,7,[28,29,30],
  "Sketch on equal axes with a labelled line ~y=x~. Reflect useful points and boundary markers first. Check the new domain and range before joining points, and use the correct side of every asymptote.",
  ["A quick consistency check","If ~f(0)=-3~ then the inverse must cross the x-axis at ~(-3,0)~. A sketch showing ~(3,0)~ has changed a sign. Reflection in ~y=x~ exchanges coordinates without changing either value."]);
ask("Exit · infer the intercept","The original line is ~y=-2x-1~. Give the x-intercept of its inverse as a single number.",
  line,start(0,4,1),-1,"Use the point where the original line crosses the vertical axis.",
  "At ~x=0~ the original line has ~y=-1~.",
  "Thus ~(0,-1)~ reflects to ~(-1,0)~. The required x-intercept is −1.");
ask("Exit · find the included end","For ~f(x)=2-x~ on ~-2\\le x<2~, give the coordinates of the filled endpoint of the inverse segment.",
  ends,start(0,2,1),[4,-2],"Only one original endpoint is included.",
  "The included end has x-coordinate −2, so its y-coordinate is ~2-(-2)=4~.",
  "The point ~(-2,4)~ becomes ~(4,-2)~ and stays included.","ordered");
ask("Exit · place the new centre","For ~f(x)=1-2/(x+2)~ on its largest domain, give the point where the asymptotes of the inverse meet.",
  poles,start(0,2,1),[1,-2],"The reflected centre uses the same swap as a point on the curve.",
  "The original asymptotes are ~x=-2~ and ~y=1~. Their crossing is ~(-2,1)~.",
  "After reflection the new crossing is ~(1,-2)~. This is a guide to the sketch and is not on the curve.","ordered");

export const p1MirrorsDeck=assemble(advancedLessons.find(l=>l.id==="p1Mirrors")!,groups,cards,{model:pair,seed:start(-4,2,2)},{
  hook:"Two graphs can have every point in common and yet no point stays in place when reflected. How can this happen?",
  objective:"Sketch a one-one function and its inverse on equal axes with the mirror line clearly labelled.",
  success:"I can reflect coordinates, endpoints and asymptotes, explain the effect of a domain restriction and distinguish a fixed point from a shared point.",
  codes:"9709 P1 · 1.2 Functions · Inverse graphs",
  homework:"Sketch three functions with their inverses and label ~y=x~ on each pair of equal axes. Use ~y=5-3x~ on the reals, ~y=(x+2)^2-3~ on ~-2\\le x<1~, and ~y=2-3/(x-1)~ for ~x\\ne1~. Mark both boundary points or asymptotes where appropriate.",
  examples,notes:[
    ["Mirror","Label y = x and draw one unit the same length in both directions."],
    ["Points","Swap the two coordinates, keeping their signs and inclusion marks."],
    ["Branches","A repeated original height gives two reflected heights at one input."],
    ["Guides","Reflect intercepts, endpoints and asymptotes before drawing the curves."],
    ["Fixed points","Points on the mirror are fixed. Other shared points can occur in swapped pairs."]
  ]
});
