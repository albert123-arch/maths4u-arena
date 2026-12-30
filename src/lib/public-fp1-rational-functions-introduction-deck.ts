import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalIntroductionModel} from "./public-fp1-rational-functions-introduction-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalIntroductionModel>();
const a="fp1RatDomain",b="fp1RatIntercepts",c="fp1RatCancellation",d="fp1RatSides",e="fp1RatMultiplicity";
const start=(...v:number[])=>[...v,0];

section("Start with the original denominator",undefined,10,[1,2,4],
  "A rational function is a quotient ~f(x)=P(x)/Q(x)~ of polynomials, where Q is not the zero polynomial. For the real domain, exclude every real solution of ~Q(x)=0~. Keep the original restrictions throughout. We use numerators and denominators of degree at most two.",
  ["Read the denominator before simplifying","Let ~f(x)=(x+3)/(x^2-x-6)~. Factor the denominator as ~(x-3)(x+2)~. Thus ~x\\ne3~ and ~x\\ne-2~. The value ~x=-3~ is allowed because its denominator is six. It makes the numerator zero, so ~f(-3)=0~."]);
ask("Name an excluded input","For ~f(x)=1/(x-2)~, which real input is excluded?",
  a,start(2,0),2,"Ask when the divisor vanishes.",
  "The condition is ~x-2=0~.",
  "This gives ~x=2~, which must be left out of the domain.");
ask("Solve both denominator factors","Find the two excluded inputs of ~g(x)=(x-4)/(x^2-2x-3)~. Give them in increasing order.",
  a,start(-1,0),[-1,3],"Factor the quadratic denominator.",
  "It is ~(x+1)(x-3)~.",
  "Its zeros are negative one and three. Neither belongs to the domain.","ordered");
ask("Retain the restriction","Which statement describes ~g(x)=(x-1)/(x-1)~ on its real domain?",
  a,start(1,1),"It is one for every real x except one","Look at the original expression first.",
  "The denominator vanishes at one. Everywhere else the common factor cancels.",
  "The graph is the line ~y=1~ with the point ~(1,1)~ removed.",["It is one for every real x","It is one for every real x except one","It has a zero at one","It has a vertical asymptote at one"]);
ask("Check for real restrictions","How many real inputs are excluded from ~h(x)=(2x-5)/(x^2+4)~?",
  a,start(0,0),0,"Find the smallest possible value of the denominator.",
  "For real x, ~x^2\\ge0~.",
  "Thus ~x^2+4\\ge4~ and the denominator has no real zero.");
ask("Recognise a repeated zero","The denominator of a rational function is ~x^2+4x+4~. Give the excluded input and its multiplicity in that denominator.",
  a,start(-2,0),[-2,2],"Write the denominator as a square.",
  "The expression is ~(x+2)^2~.",
  "There is one excluded input ~-2~. The factor occurs twice.","ordered");

section("Find intercepts that belong to the graph",undefined,10,[6,7,9,10],
  "For an x-intercept solve ~P(x)=0~ and reject any candidate outside the original domain. For a y-intercept first check ~Q(0)\\ne0~, then evaluate ~P(0)/Q(0)~. Give coordinates when asked for points. One point at the origin can be on both axes.",
  ["Test a point on each axis","For ~f(x)=(2x+6)/(x-2)~, the zero of the numerator is ~-3~. Its denominator is ~-5~, so ~(-3,0)~ is on the graph. At zero we have ~6/(-2)=-3~, giving ~(0,-3)~. The excluded input two is neither an intercept nor a graph point."]);
ask("Read two intercepts","For ~f(x)=(x+1)/(x-2)~, give the x-coordinate of the x-intercept and the y-coordinate of the y-intercept, in order.",
  b,start(-1,0),[-1,-0.5],"Solve for a zero and then evaluate at zero.",
  "The numerator vanishes at ~-1~, where the denominator is ~-3~.",
  "The value at zero is ~1/(-2)=-0.5~.","ordered");
ask("Reject a false intercept","How many x-intercepts does ~f(x)=(x-2)/(x-2)~ have?",
  b,start(2,0),0,"Test the candidate in both parts of the quotient.",
  "The only numerator zero is two. It is excluded by the denominator.",
  "Every allowed input gives one, so the graph never meets the horizontal axis.");
ask("Count points on the axes","How many distinct points of ~y=x/(x+2)~ lie on at least one coordinate axis?",
  b,start(0,1),1,"Check whether the two intercepts coincide.",
  "The numerator vanishes only at zero and the denominator there is two.",
  "The point ~(0,0)~ is on both axes. Count it once.");
ask("Use two numerator factors","For ~y=(x^2-4x-5)/(x-5)~, find the x-coordinate of the only x-intercept.",
  b,start(3,0),-1,"Factor before evaluating.",
  "The numerator is ~(x-5)(x+1)~. Five is excluded.",
  "At negative one the denominator is non-zero, so ~x=-1~ gives the intercept.");
ask("Recover a constant","A curve ~y=(3x+k)/(x+2)~ meets the vertical axis at ~y=-4~. Find k.",
  b,start(-2,1),-8,"Set x equal to zero.",
  "The condition is ~k/2=-4~.",
  "Multiplication by two gives ~k=-8~.");

section("Distinguish a hole from a pole",undefined,11,[11,12,14,15],
  "A hole is a missing point where the function has a finite limiting value. A vertical asymptote ~x=a~ occurs when the function grows without bound in magnitude on at least one side of a. Cancel common factors for nearby values and inspect what remains.",
  ["Mark a missing point accurately","For ~f(x)=(x^2-9)/(x-3)~, the original restriction is ~x\\ne3~. Factoring gives ~f(x)=x+3~ for allowed x. As x tends to three the line tends to six, so draw an open circle at ~(3,6)~. If the numerator becomes ~x^2-8~, the remaining term ~1/(x-3)~ instead produces a vertical asymptote."]);
ask("Locate a hole","For ~f(x)=(x^2-4)/(x-2)~, give the coordinates of the missing point in x, y order.",
  c,start(2,0),[2,4],"Factor a difference of squares.",
  "Away from two the expression reduces to ~x+2~.",
  "The missing input two would give height four on the line. The hole is ~(2,4)~.","ordered");
ask("Check a negative input","For ~f(x)=(x^2-4)/(x+2)~, find the limiting value as x approaches negative two.",
  c,start(-2,0),-4,"Retain the factor that does not cancel.",
  "Away from ~-2~ the function equals ~x-2~.",
  "It approaches ~-2-2=-4~ even though the original value at ~-2~ does not exist.");
ask("Spot a non-zero remainder","For ~f(x)=x^2/(x-1)~, division gives ~f(x)=x+1+R/(x-1)~. Find R.",
  c,start(1,1),1,"Use ~x^2=(x-1)(x+1)+R~.",
  "The product is ~x^2-1~.",
  "Therefore ~R=1~. It leaves a pole at one.");
ask("Choose a parameter for a hole","Find k if ~f(x)=(x^2+k)/(x-3)~ has a removable hole at three.",
  c,start(3,0),-9,"The numerator must share the denominator factor.",
  "Set ~3^2+k=0~.",
  "Thus ~k=-9~. The remaining expression ~x+3~ is finite at three.");
ask("Distinguish a limit from a value","Which describes ~f(x)=x^2/x~ at zero?",
  c,start(0,0),"The limit is zero but the point is missing","Use the original denominator to test the input.",
  "Zero is excluded. For non-zero x the value is x.",
  "The values approach zero, so the graph has a hole at the origin.",["It is defined and equals zero","The graph crosses the axis at zero","The vertical axis is an asymptote","The limit is zero but the point is missing"]);

section("Predict behaviour on each side",undefined,10,[16,17,19],
  "The notation ~x\\to a^-~ means x approaches a through smaller values. For ~x\\to a^+~ the inputs are larger. First determine the signs of the factors near a. Then decide whether the magnitude increases without bound. Numerical trials illustrate a sign argument.",
  ["Use a positive distance d","For ~f(x)=-3/(x-1)~ let ~d>0~. The left input ~1-d~ gives ~3/d~, while the right input ~1+d~ gives ~-3/d~. As d decreases to zero, the left value tends to ~+\\infty~ and the right to ~-\\infty~. At ~d=1/4~ the two values are 12 and negative twelve."]);
ask("Probe both branches","For ~f(x)=1/(x-1)~, give ~f(0.75)~ and ~f(1.25)~ in order.",
  d,start(2,0),[-4,4],"The two distances from one are equal.",
  "The denominators are ~-1/4~ and ~1/4~.",
  "Taking the reciprocals gives ~-4~ and four.","ordered");
ask("Reverse the sign","For ~f(x)=-1/(x-1)~, find ~f(1-1/8)~.",
  d,start(3,1),8,"The input is on the left.",
  "The denominator is ~-1/8~.",
  "A negative number divided by a negative number gives ~(-1)/(-1/8)=8~.");
ask("Determine a one-sided limit","For ~f(x)=(x+3)/(x-1)~, what happens as x tends to one from below?",
  d,start(4,0),"The value tends to negative infinity","Check the signs close to one.",
  "The numerator tends to four. The denominator tends to zero through negative values.",
  "The quotient is negative with unbounded magnitude, so it tends to ~-\\infty~.",["The value tends to negative infinity","The value tends to positive infinity","The value tends to four","The value tends to zero"]);
ask("Compare two distances","For ~f(x)=5/(x-2)~, the input moves from ~2.5~ to ~2.125~. By what factor does the magnitude of the value increase?",
  d,start(1,0),4,"Compare the distances from the pole.",
  "The distances change from ~1/2~ to ~1/8~.",
  "Their ratio is four. The reciprocal magnitude therefore increases by a factor of four.");
ask("Use a squared denominator","For ~f(x)=-2/(x+1)^2~, how many of the two one-sided limits at ~x=-1~ are negative infinity?",
  d,start(3,1),2,"The square has the same sign on each side.",
  "The denominator approaches zero through positive values on both sides.",
  "The numerator is negative, so both limits are ~-\\infty~.");

section("Keep track of repeated factors",undefined,12,[21,22,24,26],
  "Record every original exclusion. Cancel the smallest shared power of each factor. If a factor remains in the denominator, test for an asymptote at that input. If it has disappeared and the simplified expression is finite, evaluate the limiting height and draw an open circle.",
  ["Two breaks, two different outcomes","Let ~f(x)=(x-2)/[(x-2)(x+1)]~. The original domain excludes two and negative one. After cancelling, ~f(x)=1/(x+1)~ at permitted inputs. Hence ~x=-1~ is a vertical asymptote and ~(2,1/3)~ is a hole. There are no zeros. The y-intercept is ~(0,1)~."]);
ask("Classify two inputs","For ~f(x)=(x-2)/[(x-2)(x+1)]~, give the location of the vertical asymptote and the x-coordinate of the hole, in that order.",
  e,start(2,0),[-1,2],"Use the remaining denominator to identify the pole.",
  "The simplified rule is ~1/(x+1)~ on the original domain.",
  "The pole is at negative one. Two is excluded but the new rule is finite there.","ordered");
ask("Cancel just one copy","For ~g(x)=(x-2)/(x-2)^2~, give the x-coordinate of the vertical asymptote.",
  e,start(1,1),2,"There are two denominator factors and one numerator factor.",
  "One copy cancels, leaving ~1/(x-2)~.",
  "The remaining denominator vanishes at two while the numerator stays one.");
ask("Evaluate an allowed input","Find the height of the y-intercept of ~y=(x-2)/[(x-2)(x+1)]~.",
  e,start(0,0),1,"First make sure zero is allowed.",
  "The denominator at zero is ~(-2)(1)=-2~.",
  "The numerator is ~-2~, so the height is one.");
ask("Locate the missing height","For ~f(x)=(x+1)/[(x+1)(x-2)]~, find the limiting height at the missing input ~-1~.",
  e,start(-1,0),"-1/3","Cancel the common factor while keeping both exclusions.",
  "The simplified expression is ~1/(x-2)~.",
  "At negative one its limiting value is ~1/(-1-2)=-1/3~.");
ask("Compare opposite multiplicities","For ~f(x)=(x-2)^2/(x-2)~, how many x-intercepts are on the actual graph?",
  e,start(2,1),0,"After cancellation test the only candidate.",
  "The line ~y=x-2~ would meet the axis at two.",
  "The original rule excludes two, so the intercept is missing.");
ask("Design two different breaks","A function ~f(x)=(x-k)/[(x+1)(x-3)]~ must have a hole at three and a pole at negative one. Find k.",
  e,start(3,0),3,"Decide which denominator factor must cancel.",
  "The factor ~x-3~ must occur in the numerator.",
  "Taking ~k=3~ leaves ~1/(x+1)~, which still has the required pole.");
ask("Count holes in a constant graph","For ~f(x)=(x^2-4)/(x^2-4)~, how many points are missing from the line ~y=1~?",
  e,start(2,0),2,"Factor the original denominator.",
  "It vanishes at ~-2~ and two.",
  "Everywhere else the value is one. Exactly two points are missing.");

section("Assemble a reliable sketch",undefined,7,[28,29,30],
  "List the original exclusions, classify each break, then mark genuine intercepts. Use the signs near vertical asymptotes to place the branches and show any finite missing values with open circles. Choose an ordinary input on each interval to check the sketch.",
  ["Reconcile the sketch with the formula","For ~f(x)=(x^2-1)/(x^2+x-2)~, factor and reduce to ~(x+1)/(x+2)~ with ~x\\ne1,-2~. There is a hole at ~(1,2/3)~ and a pole at ~x=-2~. Near negative two the numerator is negative, so the left branch rises and the right falls without bound. The intercepts are ~(-1,0)~ and ~(0,1/2)~."]);
ask("Exit · find the excluded inputs","For ~f(x)=(x^2-1)/(x^2+x-2)~, give the excluded inputs in increasing order.",
  a,start(-2,0),[-2,1],"Factor the original denominator.",
  "It is ~(x+2)(x-1)~.",
  "The original domain excludes ~-2~ and one, even after cancellation.","ordered");
ask("Exit · find the hole height","For ~f(x)=(x^2-1)/(x^2+x-2)~, find the limiting height as x approaches one.",
  c,start(1,0),"2/3","Cancel the shared linear factor.",
  "Near one the expression reduces to ~(x+1)/(x+2)~.",
  "Substitution in the simplified expression gives ~2/3~.");
ask("Exit · identify a genuine zero","For ~f(x)=(x^2-1)/(x^2+x-2)~, find the only allowed x-intercept coordinate.",
  b,start(-1,1),-1,"Check the two numerator zeros separately.",
  "One is excluded. At negative one the denominator is ~1-1-2=-2~.",
  "Therefore negative one is the only allowed zero.");

export const fp1RationalIntroductionDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalIntroduction")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Two graphs have a missing input. Why does one need an open circle while the other needs a vertical asymptote?",
  objective:"Find the real domain and intercepts of a rational function, distinguish holes from poles and justify one-sided behaviour.",
  success:"I can start from the original denominator and explain every break and filled intercept on a sketch.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Domain and intercepts",
  homework:"For ~f(x)=(x^2-4)/(x^2-x-2)~, list the exclusions and classify both breaks. Find the intercepts and the missing height. Sketch both branches and justify their directions close to the pole.",
  examples,notes:[
    ["Domain","Keep the restrictions of the original quotient."],
    ["Intercepts","A numerator zero counts only at an allowed input."],
    ["Hole","Use the finite limiting value for the open circle."],
    ["Pole","Look for a denominator factor that survives cancellation."],
    ["Side check","Inspect signs to the left and right separately."]
  ]
});
