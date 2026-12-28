import {advancedLessons} from "./public-advanced-lessons";
import type {P3SignLimitsModel} from "./public-p3-sign-change-limits-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3SignLimitsModel>();
const touch="p3DoubleTouch",pole="p3SplitPole",count="p3CrossingCount",hole="p3MissingPoint",flat="p3FlatCross";
const start=(...v:number[])=>[...v,0];

section("Look for a touch",undefined,9,[1,3,5],
  "For a continuous function, opposite non-zero endpoint signs guarantee at least one interior root. The argument works in one direction. Equal signs can occur when a curve touches the axis at a turning point. Look for a square, a minimum or an exact factor before deciding that there is no root.",
  ["Same signs, different answers","On ~[1,3]~, the rule ~(x-2)^2~ gives 1 at both endpoints and 0 at the centre. Adding 1 makes the whole graph positive. Both tables show positive endpoints, yet only the first curve has a root."]);
ask("Reach the minimum","For ~f(x)=x^2~ on ~[-1,1]~, how many different zeros lie strictly between the endpoints?",
  touch,start(3,0,0),1,"Test the turning point as well as both ends.",
  "Both endpoint values are 1. The equation ~x^2=0~ gives ~x=0~.",
  "Zero is inside the interval. A repeated factor gives just one distinct root.");
ask("Lift the graph","For ~g(x)=x^2+1~, find the minimum value on ~[-2,2]~ and then the number of real roots.",
  touch,start(7,1,0),[1,0],"A square cannot be negative.",
  "At ~x=0~ the square takes its smallest value, so the minimum of g is 1.",
  "The graph stays above the axis. There are zero real roots.","ordered");
ask("Read a completed square","Find the root of ~x^2-6x+9=0~ although the values of the polynomial at 2 and 4 are both positive.",
  touch,start(4,0,0),3,"Complete the square to identify the vertex.",
  "Factor the polynomial as ~(x-3)^2~. It is 1 at both given inputs.",
  "The square vanishes exactly at ~x=3~. The graph touches the axis there.");
ask("A parameter at contact","The minimum of ~x^2+4x+c~ is zero. Find c.",
  touch,start(2,1,0),4,"Form a square with the first two terms.",
  "The expression equals ~(x+2)^2+c-4~. Its minimum occurs at ~x=-2~.",
  "Set ~c-4=0~. The required constant is 4.");
ask("Only two readings","A continuous function satisfies ~f(-1)=f(1)=2~. Select every rule that fits both readings.",
  touch,start(3,1,0),"2|2x²|3x² − 1","Consider a constant, a touching parabola and a parabola that dips below zero.",
  "The constant 2 has no root. The rule ~2x^2~ has just the root 0.",
  "The rule ~3x^2-1~ has the two roots ~\\pm\\tfrac1{\\sqrt3}~. The rule ~2x~ fails at ~-1~.",["2","2x²","2x","3x² − 1"]);

section("Check for breaks before signs",undefined,11,[6,7,9,10],
  "A sign argument requires continuity on the entire closed interval. A vertical asymptote can separate a negative branch from a positive one. Check the original denominator, logarithm arguments and square roots. If a point is excluded, search on a smaller interval entirely inside the domain.",
  ["A false bracket","For ~f(x)=\\tfrac2{x-1}~ the endpoint values at 0 and 2 are ~-2~ and 2. The denominator vanishes at 1. The graph has separate branches and the numerator never vanishes. There is no root."]);
ask("An apparent crossing","For ~f(x)=\\tfrac1x~, the values at ~-1~ and 1 have opposite signs. How many roots are in this interval?",
  pole,start(3,0,0),0,"For a fraction to equal zero its numerator must be zero.",
  "The numerator is always 1. At 0 the fraction is not defined.",
  "The graph has two branches with opposite signs. It has no roots.");
ask("Locate the break","For ~f(x)=\\tfrac{5}{3x-2}~, find the input in ~[0,1]~ that prevents use of the sign test.",
  pole,start(2,0,1),"2/3","Set the denominator equal to zero.",
  "Solve ~3x-2=0~ to obtain ~x=\\tfrac23~.",
  "This input lies inside the interval. The change in sign comes from the denominator.");
ask("A real zero and a pole","For ~g(x)=\\tfrac1x-1~, enter the excluded input then the root.",
  pole,start(7,1,0),[0,1],"Combine the terms into a single fraction.",
  "We have ~g(x)=\\tfrac{1-x}{x}~ for ~x\\ne0~. The denominator excludes 0.",
  "Setting the numerator to zero gives 1, where the denominator is non-zero.","ordered");
ask("Repair the interval","For ~g(x)=\\tfrac1x-1~, which interval gives a valid strict sign-change bracket?",
  pole,start(1,1,1),"0.5 to 1.5","Both ends must be in the domain, with no break between them.",
  "On ~[0.5,1.5]~, the endpoint values are 1 and ~-\\tfrac13~. The function is continuous throughout.",
  "The interval containing zero fails continuity. An interval beginning at 1 already has a zero endpoint.",["−1 to 0.5","0.5 to 1.5","1 to 2"]);
ask("Logarithm on two pieces","Can ~[-2,3]~ be used for a continuous sign test on ~f(x)=\\ln(x^2-1)-\\ln 5~? Choose the reason.",
  pole,start(7,0,0),"No, an entire interval is excluded","Find exactly where the logarithm has a positive argument.",
  "The domain needs ~x^2-1>0~, so ~x<-1~ or ~x>1~.",
  "Both endpoints are allowed, with opposite signs, but ~[-1,1]~ is missing. The test on the full interval is invalid.",["Yes, the endpoint signs differ","No, an entire interval is excluded","No, neither endpoint is allowed"]);

section("Separate several crossings",undefined,11,[11,12,14,15],
  "A graph can cross the axis twice and finish on the same side. A sign change across a wide interval can hide three or more crossings. Split the interval at useful intermediate inputs and count disjoint brackets. If you know the factors, check each candidate against the original interval.",
  ["Count two separated roots","For ~f(x)=x^2-4~ at ~-3,0,3~, the values are ~5,-4,5~. Continuity gives a root on each side of 0. Factorisation as ~(x-2)(x+2)~ confirms exactly two roots."]);
ask("A hidden pair","For ~f(x)=x^2-1~, enter the two different roots inside ~(-2,2)~ in increasing order.",
  count,start(7,0,0),[-1,1],"What can be concluded from the value at zero in addition to the endpoint readings?",
  "The values at ~-2,0,2~ are ~3,-1,3~. There is a sign change in each half.",
  "Factorisation gives ~(x-1)(x+1)=0~. The two roots are ~-1~ and 1.","ordered");
ask("Insert an extra factor","How many different roots of ~x(x^2-1)=0~ are strictly inside ~(-2,2)~?",
  count,start(7,1,0),3,"The endpoints now have opposite signs. Check all factors.",
  "The factors are ~x~, ~x-1~ and ~x+1~. They vanish at 0, 1 and ~-1~.",
  "All three are inside. Opposite endpoint signs alone would only establish at least one root.");
ask("Shrink around the middle","Find the only root of ~x(x^2-1)=0~ that lies strictly in ~(-0.75,0.75)~.",
  count,start(2,1,0),0,"Compare each candidate with the new limits.",
  "The roots are ~-1,0,1~ by factorisation.",
  "The new limits exclude both outer roots. Only 0 remains.");
ask("Use every sample","A continuous function at ~x=0,1,2,3,4~ takes values ~4,-1,-3,2,-2~ respectively. How many distinct roots are guaranteed at minimum by these samples?",
  count,start(8,1,0),3,"Count neighbour pairs with opposite signs. Each open interval is disjoint from the others.",
  "The changes occur on ~(0,1)~, ~(2,3)~ and ~(3,4)~. Each contains a root.",
  "Joining the sample points with straight segments gives exactly three roots. No larger count is guaranteed.");
ask("Distinguish touches from crossings","For ~p(x)=(x+2)^2(x-1)(x-3)~, enter the number of different real roots then the number of those roots at which the sign changes.",
  count,start(6,0,1),[3,2],"A squared factor keeps its sign on the two sides of its zero.",
  "The different roots are ~-2,1,3~. The factor at ~-2~ is squared and the others are non-zero there.",
  "The simple factors at 1 and 3 change sign. Thus there are three roots and two crossings.","ordered");

section("Keep a hole after cancelling",undefined,10,[16,18,20],
  "A common factor may cancel algebraically wherever it is non-zero. Write down all exclusions from the original denominator first. An open circle marks a point missing from the simplified graph. If a possible root lies at that point, reject it.",
  ["Which zero survives?","For ~\\tfrac{(x-2)(x+3)}{x-2}=0~, record ~x\\ne2~. The remaining equation ~x+3=0~ gives ~-3~, which is allowed. The simplified line has a hole at ~(2,5)~."]);
ask("A missing intercept","How many roots does ~\\tfrac{x^2}{x}=0~ have in ~[-1,1]~?",
  hole,start(3,0,0),0,"Take account of the domain before cancelling.",
  "For ~x\\ne0~, the left side is x. Its only possible zero would be 0.",
  "Zero is excluded. The two branches approach the origin, but the original graph has no root.");
ask("Move the intercept","Find the root of ~\\tfrac{x(x-1)}{x}=0~.",
  hole,start(7,1,0),1,"Which zero of the numerator also makes the denominator zero?",
  "The denominator excludes 0. Cancelling x elsewhere leaves ~x-1=0~.",
  "The solution 1 is allowed and gives a zero numerator.");
ask("Pin down the missing point","Give the x-coordinate then the y-coordinate of the hole in ~y=\\tfrac{(x+2)(x-5)}{x+2}~.",
  hole,start(4,1,0),[-2,-7],"Evaluate the simplified line at the excluded input to locate the open circle.",
  "The original denominator excludes ~x=-2~. The graph elsewhere follows ~y=x-5~.",
  "On the line the missing height is ~-2-5=-7~. The hole is at ~(-2,-7)~.","ordered");
ask("Cancel only once","For ~f(x)=\\tfrac{x-4}{(x-4)^2}~, what happens at ~x=4~?",
  pole,start(5,0,0),"A vertical asymptote remains","Count the denominator factors left after cancellation.",
  "For ~x\\ne4~, the simplified expression is ~\\tfrac1{x-4}~.",
  "The remaining denominator approaches zero while the numerator is 1. The values grow without bound in magnitude.",["The function equals zero","A finite hole remains","A vertical asymptote remains"]);
ask("Remove an invalid candidate","Find all real solutions of ~\\tfrac{(x-2)(x^2-9)}{x-2}=0~. Enter the smaller then the larger.",
  hole,start(6,1,1),[-3,3],"Keep the exclusion even though the common factor cancels.",
  "We require ~x\\ne2~. Away from 2 the equation reduces to ~x^2-9=0~.",
  "Both candidates ~-3~ and 3 are allowed. Substituting either into the original expression gives zero.","ordered");

section("Inspect a flat zero",undefined,12,[21,23,25,27],
  "A zero gradient at a root indicates a horizontal tangent. To distinguish crossing from touching, evaluate on both sides. In a factorisation ~f(x)=(x-a)^m g(x)~ with positive integer m and g continuous near a with ~g(a)\\ne0~, the remaining factor keeps its sign close to a. An odd power changes sign. An even power keeps it.",
  ["A stationary crossing","For ~f(x)=(x-1)^3~, the derivative ~3(x-1)^2~ is zero at 1. The function takes values ~-0.001~ and ~0.001~ at 0.9 and 1.1. The sign changes despite the horizontal tangent."]);
ask("A cubic near zero","For ~f(x)=x^3~, calculate ~f(-0.5)~ then ~f(0.5)~.",
  flat,start(1,0,0),["-1/8","1/8"],"An odd power preserves the sign of its base.",
  "Cube the magnitude to obtain ~0.5^3=0.125~.",
  "The values are ~-0.125~ then ~0.125~. The curve crosses at zero.","ordered");
ask("An even alternative","For ~f(x)=x^4~, find ~f(-0.5)+f(0.5)~.",
  flat,start(1,1,0),"1/8","Both values have the same sign.",
  "Each value equals ~\\left(\\tfrac12\\right)^4=\\tfrac1{16}~.",
  "The sum is ~\\tfrac2{16}=\\tfrac18~. The graph touches the axis at zero.");
ask("Same tangent, different signs","For ~f(x)=x^3~ and ~g(x)=x^4~, enter the common gradient at zero then the number of these two graphs that cross the axis there.",
  flat,start(4,0,0),[0,1],"Differentiate first. Then test a small negative input and a small positive input.",
  "The derivatives ~3x^2~ and ~4x^3~ are both zero at the origin.",
  "The cube changes sign and the fourth power does not. The common gradient is 0 and one graph crosses.","ordered");
ask("One factor controls the sign","For ~f(x)=(x-2)^3(x+1)^2~, enter the root where the graph crosses, then the root where it touches without crossing.",
  flat,start(5,1,1),[2,-1],"Check the exponent attached to each zero.",
  "At 2 the third power changes sign and the square is positive nearby.",
  "At ~-1~ the square reaches zero and keeps its sign. The crossing is at 2 and the touch is at ~-1~.","ordered");
ask("A mixed bracket","For ~f(x)=x^2(x-2)~, how many distinct roots are inside ~(-1,3)~, and how many would be found using only strict sign changes on small intervals around each root? Give the counts in order.",
  count,start(7,1,1),[2,1],"Compare each factor on opposite sides of its zero.",
  "There are two different zeros, 0 and 2. The square does not switch sign around zero.",
  "Only the simple factor at 2 changes sign. The counts are 2 and 1.","ordered");
ask("Separate a break and a touch","For ~f(x)=\\tfrac{(x-1)^2}{x+1}~, enter the excluded input followed by the root.",
  pole,start(6,1,0),[-1,1],"Test denominator and numerator separately.",
  "The denominator is zero at ~-1~. The numerator is zero at 1, where the denominator is 2.",
  "The break is at ~-1~. The graph touches the axis at 1 and has no sign change near this root.","ordered");
ask("Design a counterexample","Which rule is continuous on ~[-1,1]~, has a root at 0 and gives strictly negative values on both sides of 0?",
  flat,start(3,1,0),"−x⁴","Try a negative multiplier with an even power.",
  "The fourth power is positive away from zero. Negating it makes both sides negative and preserves the root.",
  "A negated cube still changes sign, and the reciprocal square is not defined at zero.",["−x³","−x⁴","−x⁻²"]);

section("Exit check",undefined,7,[28,29,30],
  "Inspect the original domain. Check both endpoint values. State only what continuity and the signs guarantee. When the signs alone leave the question open, use exact factors or additional samples to settle the count.",
  ["A misleading table","For ~\\tfrac{(x-2)^2}{x-2}~ at 1 and 3 the values are ~-1~ and 1. The only zero of the simplified line ~y=x-2~ is missing. The original function has no root."]);
ask("Exit · two kinds of zero","Count the distinct roots and then the sign-changing roots of ~p(x)=(x+3)^4(x-1)^3(x-2)~.",
  flat,start(6,1,0),[3,2],"Record each root once and inspect its power.",
  "The three distinct roots are ~-3,1,2~. The fourth power at ~-3~ gives a touch.",
  "The odd powers at 1 and 2 give two crossings. The counts are 3 and 2.","ordered");
ask("Exit · a cancelled square","Find the only real root of ~\\tfrac{(x+1)^2(x-4)}{x+1}=0~.",
  hole,start(7,1,1),4,"The simplified expression still contains a factor that vanishes at the excluded input.",
  "Cancel one factor of ~x+1~ for ~x\\ne-1~ to get ~(x+1)(x-4)=0~.",
  "Reject ~-1~ because of the original denominator. The allowed root is 4.");
ask("Exit · false evidence","For ~f(x)=\\tfrac{x^2+4}{x-3}~, find the number of roots in ~[2,4]~ even though the endpoint signs differ.",
  pole,start(3,0,0),0,"What happens at 3, and can the numerator vanish?",
  "The denominator is zero at 3. The function is discontinuous across this interval.",
  "Since ~x^2+4\\ge4~, the numerator is never zero. There are no roots.");

export const p3SignLimitsDeck=assemble(advancedLessons.find(l=>l.id==="p3SignLimits")!,groups,cards,{model:hole,seed:start(3,0,0)},{
  hook:"A graph has values −1 and 1 at the ends of an interval. Look at the open circle between them. What extra fact is needed before claiming a root?",
  objective:"Distinguish touches, crossings, holes and vertical asymptotes when interpreting a numerical sign table.",
  success:"I can explain why a sign test fails, locate excluded inputs and count the roots using additional evidence.",
  codes:"9709 P3 · 3.6 Numerical solution of equations · Limits of sign evidence",
  homework:"Classify the zeros of ~(x+2)^3(x-3)^2~. Locate the hole and any real roots of ~\\tfrac{x^2-16}{x-4}~. Explain why ~\\tfrac{1}{2x+3}~ changes sign on ~[-2,-1]~ without having a root.",
  examples,notes:[
    ["Continuity","Inspect the whole interval, including both endpoints."],
    ["Same signs","Look for a touch or a pair of crossings."],
    ["Opposite signs","A break in the graph invalidates the usual argument."],
    ["Cancellation","Preserve the exclusions of the original expression."],
    ["Flat roots","Check both sides of a horizontal tangent."]
  ]
});
