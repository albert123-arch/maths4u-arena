import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicGraphsModel} from "./public-fp2-hyperbolic-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicGraphsModel>();
const a="fp2Symmetry",b="fp2Bounded",c="fp2MovingPole",d="fp2FoldSinh",e="fp2GraphMeet";
const start=(...v:number[])=>[...v,0];

section("Start with the two basic shapes",undefined,10,[1,2,4],
  "Sketch from the definitions. Swapping x for ~-x~ interchanges the two exponentials. Use the resulting symmetry, axis intercepts and end behaviour together.",
  ["A reliable sketch of cosh","For ~z=e^x>0~, ~\\cosh x-1=(z-1)^2/(2z)\\ge0~. Equality occurs only at ~x=0~. The graph is even, falls to ~(0,1)~ then rises without bound. It never meets the x-axis."]);
ask("Complete a symmetric pair","The point ~(u,9/7)~ lies on ~y=\\sinh x~. What is the ordinate at ~x=-u~?",
  a,start(2,0),"-9/7","Interchange the exponentials in the half difference.",
  "We get ~\\sinh(-u)=(e^{-u}-e^u)/2=-\\sinh u~.",
  "The opposite point has height ~-9/7~.");
ask("Mirror the half sum","Given ~\\cosh a=17/8~, find ~\\cosh(-a)~.",
  a,start(-2,1),"17/8","Addition is unchanged when the terms exchange places.",
  "By the definition ~\\cosh(-a)=(e^{-a}+e^a)/2=\\cosh a~.",
  "The height stays ~17/8~, illustrating symmetry about the y-axis.");
ask("Locate a crossing","Find the x-intercept of the graph ~y=\\sinh x~.",
  a,start(0,0),0,"Equal exponentials have equal exponents.",
  "A zero requires ~e^x=e^{-x}~, so ~x=-x~.",
  "This gives ~x=0~, the only crossing.");
ask("Read a range","Which is the complete range of ~y=3-2\\cosh x~?",
  a,start(3,1),"~y\\le1~","Apply the negative multiplier to the minimum.",
  "Since ~\\cosh x\\ge1~, we have ~3-2\\cosh x\\le1~ with equality at zero.",
  "Cosh grows without bound, so all values up to and including 1 occur.",["~y\\le1~","~y<1~","~y\\ge1~","All real y"]);
ask("Separate the left tails","As x tends to negative infinity, which statement holds?",
  a,start(-4,0),"Sinh tends to negative infinity and cosh to positive infinity","Compare the sizes of ~e^x~ and ~e^{-x}~.",
  "The dominant term is ~e^{-x}~, which grows without bound.",
  "This term has a negative sign in sinh and a positive sign in cosh.",["Both sinh and cosh tend to zero","Both grow without bound in the positive direction","Sinh tends to negative infinity and cosh to positive infinity","Both approach finite non-zero values"]);

section("Distinguish a limit from a maximum",undefined,10,[6,7,9,10],
  "Tanh is odd, increasing and bounded strictly between ~-1~ and 1. Sech is even and positive, with maximum 1. Mark limiting levels separately from attained heights.",
  ["Are the endpoints included?","Write ~\\tanh x=1-2/(e^{2x}+1)~. The correction is strictly positive and tends to zero as x grows. The upper limit 1 is excluded. By symmetry the lower limit ~-1~ is excluded too. In contrast ~\\operatorname{sech}0=1~."]);
ask("Read a horizontal limit","Find the limiting height of ~y=2+5\\tanh x~ as x tends to positive infinity.",
  b,start(6,0),7,"Use the right-hand limit of tanh.",
  "As ~e^{2x}~ grows, ~\\tanh x~ tends to 1.",
  "The limiting height is ~2+5=7~.");
ask("A negative vertical multiplier","Give the lower and upper horizontal asymptote heights of ~y=4-3\\tanh x~ in increasing order.",
  b,start(-5,0),[1,7],"Evaluate at both limiting values, then sort.",
  "At the left we approach ~4-3(-1)=7~.",
  "At the right we approach ~4-3=1~. In order these are 1 and 7.","ordered");
ask("A peak at the centre","Give the coordinates of the highest point on ~y=\\operatorname{sech}x~.",
  b,start(0,1),[0,1],"The denominator needs to be as small as possible.",
  "Cosh has minimum 1 at zero, and is always positive.",
  "The reciprocal therefore has its maximum at ~(0,1)~.","ordered");
ask("Can a tail meet its asymptote?","How many real solutions are there to ~\\operatorname{sech}x=0~?",
  b,start(4,1),0,"Keep the numerator of the reciprocal in view.",
  "At every finite input ~1/\\cosh x~ is strictly positive.",
  "The graph tends to the x-axis in both directions but never reaches it, giving zero solutions.");
ask("Count two different contacts","In total, how many points do the graphs of ~y=\\tanh x~ and ~y=\\operatorname{sech}x~ contribute on the line ~y=1~?",
  b,start(2,0),1,"Check attainment for each graph independently.",
  "Tanh never takes the value 1. Sech equals 1 only at zero.",
  "The only intersection is ~(0,1)~.");

section("Split the reciprocal branches",undefined,11,[11,12,14,15],
  "Cosech and coth are odd. Each has domain ~x\\ne0~ and a vertical asymptote at zero. Use the denominator and the limiting signs to draw their branches.",
  ["A translated coth","For ~y=\\coth(x-3)+2~, the input vanishes at ~x=3~. The left tail tends to ~-1+2=1~ and the right tail to ~1+2=3~. The two branches lie below 1 and above 3, giving no points in the closed gap."]);
ask("Move the missing input","For ~y=\\operatorname{cosech}(x-2)~, which x-coordinate must be excluded?",
  c,start(2,0),2,"Find the zero of the denominator sinh.",
  "We require ~x-2\\ne0~.",
  "The excluded value is 2, which locates the vertical asymptote.");
ask("Read a shifted pole","Find the x-coordinate of the vertical asymptote of ~y=\\coth(3x+6)~.",
  c,start(-1,1),-2,"Make the entire argument zero.",
  "The denominator is ~\\sinh(3x+6)~.",
  "It vanishes at ~3x+6=0~, giving ~x=-2~.");
ask("A gap in the range","Which is the full range of ~y=\\coth x~?",
  c,start(0,1),"~y<-1~ or ~y>1~","Invert the two non-zero parts of the tanh range.",
  "For positive x we have ~0<\\tanh x<1~, so its reciprocal takes all values above 1.",
  "Odd symmetry supplies all values below ~-1~. Neither endpoint is reached.",["~-1<y<1~","~y<-1~ or ~y>1~","~y\\le-1~ or ~y\\ge1~","All non-zero y"]);
ask("Approach the pole from below","For ~y=\\operatorname{cosech}(x-1)~, what happens as x increases towards 1 from the left?",
  c,start(1,0),"~y\\to-\\infty~","Determine the sign of the small denominator.",
  "The quantity ~x-1~ approaches zero through negative values and so does its sinh.",
  "The reciprocal is negative and unbounded, tending to negative infinity.",["~y\\to-\\infty~","~y\\to0~","~y\\to1~","~y\\to+\\infty~"]);
ask("A reflected reciprocal","What is the horizontal asymptote height of ~y=6-4\\operatorname{cosech}(x+2)~ on both tails?",
  c,start(-2,0),6,"The reciprocal of a large magnitude approaches zero.",
  "On each tail ~\\lvert\\sinh(x+2)\\rvert~ grows without bound.",
  "The reciprocal term tends to zero, leaving height 6.");

section("Transform a graph in stages",undefined,10,[16,17,19],
  "Locate a basic feature first and follow its coordinates through horizontal changes, absolute values, vertical scalings and translations.",
  ["Build a folded curve","Starting from ~y=\\sinh x~, replace x by ~x-3~, then take the absolute value of the output and subtract 2. The negative part reflects in the x-axis before the downward shift. The new minimum of ~y=\\lvert\\sinh(x-3)\\rvert-2~ is ~(3,-2)~."]);
ask("Follow the fold","Find the coordinates of the minimum of ~y=\\lvert\\sinh(x-2)\\rvert-1~.",
  d,start(2,0),[2,-1],"The absolute value has minimum zero.",
  "It vanishes exactly when ~x-2=0~.",
  "Subtracting 1 places the minimum at ~(2,-1)~.","ordered");
ask("Reflect the minimum","Find the coordinates of the highest point of ~y=2-\\cosh(x+2)~.",
  d,start(-2,1),[-2,1],"Locate the minimum of the subtracted quantity.",
  "Cosh reaches its least value of 1 when ~x+2=0~.",
  "The reflected and shifted point is ~(-2,2-1)=(-2,1)~.","ordered");
ask("Change the horizontal scale","Find the axis of symmetry ~x=h~ of ~y=\\lvert\\sinh(2x-3)\\rvert+4~. Give h.",
  d,start(1,0),"3/2","An absolute value of an odd function is even about its central input.",
  "The central input satisfies ~2x-3=0~.",
  "Thus ~h=3/2~. The vertical shift does not move this axis.");
ask("Reflect and stretch","Find the largest value of ~5-3\\cosh(2x+1)~.",
  d,start(0,1),2,"Use the minimum possible cosh value.",
  "The inner expression can equal zero at ~x=-1/2~, where cosh equals 1.",
  "Since cosh is at least 1, the greatest output is ~5-3=2~.");
ask("Two modulus positions","Which statement holds for every real x?",
  d,start(-1,0),"~\\sinh(\\lvert x\\rvert)=\\lvert\\sinh x\\rvert~","Compare both signs of x using odd symmetry.",
  "For ~x\\ge0~, both ~\\sinh(\\lvert x\\rvert)~ and ~\\lvert\\sinh x\\rvert~ equal ~\\sinh x~.",
  "For ~x<0~, both equal ~-\\sinh x~ because sinh is negative there.",["~\\sinh(\\lvert x\\rvert)=-\\lvert\\sinh x\\rvert~","~\\sinh(\\lvert x\\rvert)=\\sinh x~","~\\sinh(\\lvert x\\rvert)=\\lvert\\sinh x\\rvert~","~\\lvert\\sinh x\\rvert=\\cosh x~"]);

section("Count genuine solutions",undefined,12,[21,22,24,26],
  "Compare the level with the full range, then count branches. A touch at a maximum or minimum gives one solution. A limiting level might give none.",
  ["A complete count","Consider ~2\\operatorname{sech}x-1=k~. The range is ~-1<y\\le1~. There are two solutions for ~-1<k<1~, one for ~k=1~ and none otherwise. The lower boundary is approached on both tails and never attained."]);
ask("The excluded level","How many real solutions does ~2\\operatorname{sech}x-1=-1~ have?",
  e,start(-1,0),0,"Simplify before counting branches.",
  "Adding 1 gives ~2\\operatorname{sech}x=0~.",
  "Sech is strictly positive, so there are no real solutions.");
ask("The attained level","How many real solutions does ~\\cosh x-2=-1~ have?",
  e,start(-1,1),1,"Find where cosh is equal to 1.",
  "We require ~\\cosh x=1~, the minimum value.",
  "Only ~x=0~ gives this height. Count it once.");
ask("A level inside the range","How many distinct real solutions does ~2\\operatorname{sech}x-1=0~ have?",
  e,start(0,0),2,"Turn the equation into a cosh level.",
  "The equation is equivalent to ~\\cosh x=2~.",
  "This lies above the minimum. Each side of the even graph supplies one solution.");
ask("Restrict the domain","How many solutions of ~\\cosh x-2=3~ satisfy ~x\\ge0~?",
  e,start(3,1),1,"Count only the allowed branch.",
  "The level is ~\\cosh x=5~.",
  "On the non-negative half-line cosh increases from 1 without bound, giving one solution.");
ask("A level above a peak","How many real roots does ~3\\operatorname{sech}(x-2)-4=0~ have?",
  e,start(2,0),0,"Check the largest possible left side.",
  "Sech has maximum 1, so the left side is at most ~3-4=-1~.",
  "It cannot equal zero. The horizontal translation does not affect this conclusion.");
ask("A threshold with one root","Find k if ~4\\cosh(x+1)-7=k~ has exactly one real root.",
  e,start(1,1),-3,"One contact requires the minimum height.",
  "At ~x=-1~ the cosh term is 1.",
  "The minimum is ~4-7=-3~. Higher levels intersect twice and lower levels never intersect.");
ask("Count after a fold","How many distinct real solutions does ~\\lvert\\cosh x-2\\rvert=1/2~ have?",
  e,start(0,1),4,"Separate the two possible signed levels.",
  "We get ~\\cosh x=3/2~ or ~\\cosh x=5/2~.",
  "Both levels exceed 1 and each contributes two distinct points, giving four.");

section("Exit check",undefined,7,[28,29,30],
  "State missing inputs and limiting values precisely. Use symmetry only after checking how the graph was transformed.",
  ["Shift both asymptotes","For ~y=5+\\operatorname{cosech}(2x-8)~, the vertical asymptote comes from ~2x-8=0~ and is ~x=4~. The two tails approach ~y=5~. Neither coordinate condition gives an actual point on the graph."]);
ask("Exit · a scaled pole","Where does ~y=2\\coth(4x-1)-3~ have a vertical asymptote? Give its x-coordinate.",
  c,start(0,1),"1/4","Only the inner argument affects the excluded input.",
  "Set ~4x-1=0~.",
  "The vertical asymptote is ~x=1/4~.");
ask("Exit · a strict upper bound","Find the least upper bound of ~y=-2+6\\tanh x~.",
  b,start(-4,0),4,"An upper bound need not be attained.",
  "Since ~\\tanh x<1~, we have ~y<4~.",
  "Values approach 4 as x grows, so no smaller number is an upper bound.");
ask("Exit · a single contact","Find the unique solution of ~5\\operatorname{sech}(x+3)=5~.",
  e,start(1,0),-3,"Find where the reciprocal is one.",
  "The equation requires ~\\cosh(x+3)=1~.",
  "Thus ~x+3=0~ and the only root is ~x=-3~.");

export const fp2HyperbolicGraphsDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicGraphs")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"When does a horizontal line touch a curve once, and when can it get arbitrarily close without ever meeting it?",
  objective:"Sketch all six hyperbolic functions, track transformations and use precise ranges to count roots.",
  success:"I can mark symmetry, asymptotes and included endpoints before counting intersections.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Graphs and transformations",
  homework:"Sketch ~y=3-2\\tanh(x-1)~ and give its range. Locate the asymptotes and range of ~y=\\coth(2x+1)+4~. Classify the number of real roots of ~\\lvert\\cosh x-3\\rvert=k~ for every real k.",
  examples,notes:[
    ["Parity","Cosh and sech are even. The other four functions are odd on their domains."],
    ["Basic shapes","Sinh increases through O. Cosh has its minimum at ~(0,1)~."],
    ["Bounded graphs","Tanh misses both limiting heights. Sech reaches 1 but stays above zero."],
    ["Reciprocals","Cosech and coth have a pole at zero. Coth omits the full interval ~[-1,1]~."],
    ["Intersections","Check each branch, all domain restrictions and whether boundary values occur."]
  ]
});
