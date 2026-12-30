import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalGraphSolvingModel} from "./public-fp1-rational-graph-solving-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalGraphSolvingModel>();
const a="fp1RatLineMeet",b="fp1RatAbove",c="fp1RatThreeBranches",d="fp1RatIsolated",e="fp1RatPuncture";
const start=(...v:number[])=>[...v,0];

section("Match graphs to an equation",undefined,10,[1,2,4],
  "The real solutions of ~f(x)=g(x)~ are the horizontal coordinates of the intersection points. Solve algebraically for exact values, reject excluded inputs, then use either original expression to obtain the heights. A repeated solution at a tangency gives one point.",
  ["Intersect a line and a reciprocal","Let ~f(x)=2/(x-1)~ and ~g(x)=x~. The input one is forbidden. Multiplication gives ~x^2-x-2=0~, hence ~(x-2)(x+1)=0~. Both candidates are allowed. The points are ~(-1,-1)~ and ~(2,2)~. Their locations on opposite branches agree with the sketch."]);
ask("Read the solution inputs","Solve ~2/(x-1)=x~. Give the two inputs in increasing order.",
  a,start(0,0),[-1,2],"Keep one out of the domain.",
  "We get ~2=x(x-1)~ and hence ~(x+1)(x-2)=0~.",
  "The permitted inputs are negative one and two.","ordered");
ask("Find an exact positive coordinate","The graphs ~y=2/(x-1)~ and ~y=x+1~ meet at a positive input p. Find ~p^2~.",
  a,start(1,0),3,"Multiply by ~x-1~ while excluding one.",
  "The equation becomes ~2=x^2-1~.",
  "The positive solution is ~p=\\sqrt3~, giving ~p^2=3~.");
ask("Reject an apparent crossing","How many points do ~y=2/(x-1)~ and ~y=-x~ have in common?",
  a,start(0,1),0,"Clear the denominator and check the discriminant.",
  "The equation becomes ~x^2-x+2=0~.",
  "Its discriminant is ~1-8=-7~, so there are no real points.");
ask("Check both candidates","The line ~y=x-2~ meets ~y=2/(x-1)~ at two points. Find the coordinates of the point with larger input.",
  a,start(-2,0),[3,1],"The domain restriction is ~x\\ne1~.",
  "The equation is ~2=(x-2)(x-1)~, giving ~x(x-3)=0~.",
  "The larger input is three. Its height is ~3-2=1~.","ordered");
ask("Set up the intersection count","The graphs are ~y=2/(x-1)~ and ~y=2-x~. Find the discriminant of the resulting monic quadratic.",
  a,start(2,1),-7,"Use ~2=(2-x)(x-1)~.",
  "Expansion and rearrangement give ~x^2-3x+4=0~.",
  "The discriminant is ~9-16=-7~.");

section("Project the selected branch onto the axis",undefined,10,[6,7,9,10],
  "For ~f(x)>k~, select the pieces above ~y=k~. For ~f(x)<k~, select those below. Critical inputs come from equality and the original exclusions. A non-strict sign includes an allowed equality point. An excluded input never belongs to the solution.",
  ["Compare with height two","Solve ~(x+1)/(x-2)>2~. The difference is ~(5-x)/(x-2)~. On ~x<2~ the denominator is negative and the numerator positive. On ~2<x<5~ both are positive. Above five the numerator is negative. The answer is ~2<x<5~. Replacing the sign by ~\\ge~ would include five only."]);
ask("Identify the two boundaries","For ~(x+1)/(x-2)>2~, give the lower and upper boundary inputs of the solution interval.",
  b,start(2,0),[2,5],"Find the pole and the crossing.",
  "The pole is two. Equality gives ~x+1=2x-4~, so ~x=5~.",
  "Testing three gives a height of four. The interval between the boundaries is selected.","ordered");
ask("Choose the permitted endpoint","Which is the solution of ~(x+1)/(x-2)\\ge2~?",
  b,start(2,1),"~2<x\\le5~","Only one boundary is an actual point.",
  "Subtracting two gives ~(5-x)/(x-2)~. Its sign is positive only between two and five.",
  "Five gives equality. The denominator excludes two, so ~2<x\\le5~.",["~2<x\\le5~","~2\\le x<5~","~2<x<5~","~x\\le2~"]);
ask("Use the asymptote level","Find the boundary a if the solution of ~(x+1)/(x-2)>1~ is ~x>a~.",
  b,start(1,0),2,"Subtract the horizontal asymptote height.",
  "The difference is ~3/(x-2)~.",
  "The numerator is positive, so the condition is ~x>2~.");
ask("Count integer inputs","How many integers satisfy ~(x+1)/(x-2)>3~?",
  b,start(3,0),1,"Find the correct side of both boundaries.",
  "The difference is ~(7-2x)/(x-2)~, positive only for ~2<x<7/2~.",
  "The only integer in this interval is three.");
ask("Choose both outside intervals","Which is the solution of ~(x+1)/(x-2)\\ge0~?",
  b,start(0,1),"~x\\le-1\\text{ or }x>2~","The sign changes at a zero and a pole.",
  "Both factors have equal signs on the two outer intervals.",
  "The zero at negative one is included and the pole at two is excluded.",["~-1\\le x<2~","~x>2~","~x<-1\\text{ or }x\\ge2~","~x\\le-1\\text{ or }x>2~"]);

section("Test each interval between poles",undefined,11,[11,12,14,15],
  "For two vertical asymptotes there are three branches to check. Do not multiply an inequality by a denominator until its sign is known. An alternative is to move everything to one side and multiply by the square of the denominator, which is positive on the domain.",
  ["Select three pieces","Solve ~4/(x^2-1)<1~. Equality occurs at ~x=\\pm\\sqrt5~. Between the poles the curve is negative, hence below one. Outside the poles the denominator is positive and the inequality reduces to ~x^2>5~. Therefore ~x<-\\sqrt5~, ~-1<x<1~ or ~x>\\sqrt5~."]);
ask("Split at a contact","How many separate open intervals solve ~4/(x^2-1)<-4~?",
  c,start(-4,0),2,"Inspect the central branch at zero.",
  "Inside ~(-1,1)~ the function is at most negative four, attaining that height only at zero. Outside, it is positive.",
  "Strictness removes zero. The intervals are ~(-1,0)~ and ~(0,1)~.");
ask("Include a tangent point","Which interval solves ~4/(x^2-1)\\le-4~?",
  c,start(-4,1),"~(-1,1)~","The contact at zero is now allowed.",
  "Within the poles the negative denominator reverses the sign after multiplication, giving ~4\\ge4-4x^2~.",
  "All central inputs work including zero. Neither pole is included, and the outside values are positive.",["~[-1,1]~","~(-1,1)~","~(-1,0)~","~(0,1)~"]);
ask("Count finite boundaries","How many distinct finite boundaries occur in the solution of ~4/(x^2-1)<1~?",
  c,start(1,0),4,"Include poles as well as crossing values.",
  "The crossing inputs are ~\\pm\\sqrt5~ and the poles are ~\\pm1~.",
  "The two outer tails and the middle interval have four distinct finite endpoints.");
ask("Find an exact crossing measure","The line ~y=2~ meets ~y=4/(x^2-1)~ at ~x=\\pm a~ for ~a>0~. Find ~a^2~.",
  c,start(2,0),3,"Solve the equality only at allowed inputs.",
  "We have ~2(x^2-1)=4~.",
  "This gives ~x^2=3~, so ~a^2=3~.");
ask("Use the sign alone","For which values of x is ~4/(x^2-1)~ negative?",
  c,start(0,0),"~-1<x<1~","The numerator is positive.",
  "The denominator is negative exactly when ~x^2<1~.",
  "This gives the open interval from negative one to one.",["~x<-1~","~x>1~","~-1<x<1~","~-1\\le x\\le1~"]);

section("Inspect a tangent level",undefined,10,[16,17,19],
  "At a tangent contact the curve may stay on the same side of the line both before and after the point. Check the strict inequality first. Allowing equality can add an isolated point, join two intervals or just close an endpoint.",
  ["One point instead of an interval","Solve ~2x/(x^2+1)\\ge1~. The denominator is positive. Rearranging gives ~2x\\ge x^2+1~, or ~(x-1)^2\\le0~. Only ~x=1~ works. For the strict sign there would be no solutions because the graph never rises above its maximum height one."]);
ask("Test a strict maximum","How many real solutions are there to ~2x/(x^2+1)>1~?",
  d,start(2,0),0,"Bring all terms to one side.",
  "The condition becomes ~(x-1)^2<0~.",
  "A real square cannot be negative, so there are no solutions.");
ask("Find the isolated solution","Solve ~2x/(x^2+1)\\ge1~. Enter the only permitted input.",
  d,start(2,1),1,"Allow equality at the turn.",
  "After clearing the positive denominator the condition is ~(x-1)^2\\le0~.",
  "The square must be zero, giving one.");
ask("Find the missing input","The inequality ~2x/(x^2+1)>-1~ holds for every real input except one. Give the excluded solution boundary.",
  d,start(-2,0),-1,"The denominator is always positive.",
  "Rearranging gives ~(x+1)^2>0~.",
  "This is true except when ~x=-1~. That input belongs to the domain but gives equality.");
ask("Count integers between exact roots","How many integers satisfy ~2x/(x^2+1)\\ge1/2~?",
  d,start(1,1),3,"Solve the quadratic inequality before counting.",
  "It becomes ~x^2-4x+1\\le0~, with endpoints ~2-\\sqrt3~ and ~2+\\sqrt3~.",
  "Since ~1<\\sqrt3<2~, the interval contains one, two and three only.");
ask("Use a positive denominator","Which solution set is correct for ~2x/(x^2+1)>0~?",
  d,start(0,0),"~x>0~","Inspect the numerator.",
  "The denominator is positive everywhere, so the sign is that of ~2x~.",
  "The value zero is excluded by strictness. All positive inputs work.",["~x\\ge0~","~x>0~","~x<0~","All real inputs"]);

section("Keep the original exclusion inside a solution",undefined,12,[21,22,24,26],
  "When a factor cancels, solve using the reduced rule on its original domain. If a hole lies inside a selected interval, split the interval there. If the line passes through the open circle, the missing point cannot become an equality solution.",
  ["Split the answer at the hole","Solve ~(x^2-4)/(x-2)\\ge1~. The function is ~x+2~ away from two. Thus ~x\\ge-1~ and ~x\\ne2~. Write the two pieces as ~-1\\le x<2~ or ~x>2~. The equality at negative one is allowed. At height four the line would pass through the open circle."]);
ask("Count the pieces","How many intervals are needed for ~(x^2-4)/(x-2)>1~ when the answer is written without a separate exclusion?",
  e,start(1,0),2,"Simplify on the original domain.",
  "We need ~x>-1~ but two is missing.",
  "The result consists of ~(-1,2)~ and ~(2,\\infty)~.");
ask("Choose the exact solution","Which set solves ~(x^2-4)/(x-2)\\ge1~?",
  e,start(1,1),"~-1\\le x<2\\text{ or }x>2~","An open circle stays absent.",
  "The reduced line requires ~x\\ge-1~.",
  "Removing two leaves the two intervals with negative one included.",["~x\\ge-1~","~x>2~","~-1\\le x<2\\text{ or }x>2~","~-1<x\\le2~"]);
ask("Remove equality at a hole","How many real inputs solve ~(x^2-4)/(x-2)=4~?",
  e,start(4,1),0,"Check the only candidate from the reduced line.",
  "Solving ~x+2=4~ gives two.",
  "The original denominator excludes this candidate. There is no solution.");
ask("Move the line above the hole","Find a if the solution of ~(x^2-4)/(x-2)>5~ is ~x>a~.",
  e,start(5,0),3,"Compare the new boundary with the hole.",
  "The line gives ~x+2>5~, hence ~x>3~.",
  "The excluded input two already lies outside the selected interval, so ~a=3~.");
ask("Count allowed integers on a restricted domain","For integers ~-3\\le x\\le4~, how many satisfy ~(x^2-4)/(x-2)\\ge0~?",
  e,start(0,1),6,"Use both restrictions.",
  "The line condition gives ~x\\ge-2~. There are seven integers from negative two to four.",
  "Remove the forbidden input two to leave six.");
ask("Test a negative boundary","Find the lower boundary of the solution to ~(x^2-4)/(x-2)>-1~.",
  e,start(-1,0),-3,"The line applies away from two.",
  "Solving ~x+2>-1~ gives ~x>-3~.",
  "Removing two does not change the lower boundary, negative three.");
ask("Find a valid endpoint","Find the smallest real solution of ~(x^2-4)/(x-2)\\ge3~.",
  e,start(3,1),1,"First solve the reduced inequality.",
  "It gives ~x\\ge1~ subject to ~x\\ne2~.",
  "The input one is allowed and yields equality, so it is the least solution.");

section("Report an exact solution set",undefined,7,[28,29,30],
  "Mark crossings, tangencies and exclusions separately. Use the graph to select intervals, then verify them algebraically or by a test input. Write exact endpoints and check every equality point in the original equation.",
  ["Check the order of three boundary inputs","Solve ~2/(x-1)\\le x~. The difference is ~-(x-2)(x+1)/(x-1)~. The possible boundaries in order are negative one, one and two. At ~x=-2,0,3/2,3~ the signs are respectively positive, negative, positive and negative. Include the equality points, exclude the pole, and obtain ~-1\\le x<1~ or ~x\\ge2~."]);
ask("Exit · identify the forbidden boundary","For ~2/(x-1)\\le x~, which boundary input is a pole?",
  a,start(0,0),1,"Look at the original denominator.",
  "The divisor is zero at one.",
  "This input cannot appear in the solution even though equality is allowed.");
ask("Exit · retain the crossing","How many integers satisfy ~(x+1)/(x-2)\\ge2~?",
  b,start(2,1),3,"Use the sign of ~(5-x)/(x-2)~.",
  "The solution is ~2<x\\le5~.",
  "The integers are three, four and five.");
ask("Exit · include a minimum","Which set solves ~2x/(x^2+1)\\ge-1~?",
  d,start(-2,1),"All real inputs","Multiply by the positive denominator.",
  "The condition reduces to ~(x+1)^2\\ge0~.",
  "Every real x works, including negative one.",["All real inputs","Only negative one","All positive inputs","All real inputs except negative one"]);

export const fp1RationalGraphSolvingDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalGraphSolving")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"What is the difference between a pole, a crossing and a point where a line only touches the curve?",
  objective:"Use exact intersections and graph shapes to solve equations and inequalities with rational functions.",
  success:"I can identify critical inputs, select intervals and explain every included or excluded boundary.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Solving graphically",
  homework:"Sketch ~y=3/(x-2)~ and ~y=x~ together. Find the exact intersection points. Use the sketch to solve ~3/(x-2)>x~, then state what changes when equality is allowed.",
  examples,notes:[
    ["Equality","Solve algebraically for the exact intersection inputs."],
    ["Pole","Include it in the boundary list but leave it out of the solution."],
    ["Sign","A denominator of unknown sign needs separate intervals."],
    ["Tangency","Equality can add a single point."],
    ["Hole","Restore the original domain after simplifying."]
  ]
});
