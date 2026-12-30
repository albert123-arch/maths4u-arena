import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalQuadraticModel} from "./public-fp1-curves-quadratic-denominators-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalQuadraticModel>();
const a="fp1RatPoleCount",b="fp1RatMiddle",c="fp1RatOrder",d="fp1RatSmooth",e="fp1RatLevel";
const start=(...v:number[])=>[...v,0];

section("Predict the number of breaks",undefined,10,[1,2,4],
  "For ~f(x)=P(x)/Q(x)~ with ~Q(x)=ax^2+bx+c~, calculate ~\\Delta=b^2-4ac~. A positive value gives two distinct real zeros of Q. Zero gives a repeated real zero, and a negative value gives none. Check all common factors before converting those zeros into vertical asymptotes.",
  ["Change just the constant","Consider ~f(x)=3/(x^2+k)~. For ~k=-1~ the denominator vanishes at ~\\pm1~, giving two poles and three branches. At ~k=0~ the factor x occurs twice. Both sides approach positive infinity at zero. For ~k=1~ every input is allowed, and the maximum is three at zero because ~x^2+1\\ge1~."]);
ask("Count poles and branches","For ~f(x)=3/(x^2-1)~, give the number of vertical asymptotes and the number of continuous branches in order.",
  a,start(-1,0),[2,3],"Factor the denominator.",
  "The inputs ~-1~ and one give simple poles because the numerator is non-zero.",
  "They split the real line into three intervals, giving counts two and three.","ordered");
ask("Identify a repeated pole","For ~g(x)=3/x^2~, how many distinct real inputs give a vertical asymptote?",
  a,start(0,0),1,"Count locations rather than copies.",
  "The denominator vanishes twice at zero.",
  "This gives one vertical line, ~x=0~.");
ask("Use the discriminant","Find the discriminant of the denominator of ~f(x)=5/(2x^2-4x+7)~.",
  a,start(2,0),-40,"Use the original quadratic coefficients.",
  "The calculation is ~(-4)^2-4(2)(7)~.",
  "This gives ~16-56=-40~, so no real input is excluded.");
ask("Find a parameter boundary","For ~f(x)=-3/(x^2-6x+k)~, find k such that there is exactly one vertical asymptote.",
  a,start(-2,1),9,"The numerator never cancels a factor.",
  "The quadratic must have a repeated zero, so ~36-4k=0~.",
  "Hence ~k=9~ and the pole is at three.");
ask("Find a bound without differentiating","For ~f(x)=-3/(x^2+3)~, find the minimum possible value.",
  a,start(3,1),-1,"The denominator is positive and smallest at zero.",
  "Increasing the denominator moves the negative quotient towards zero.",
  "At zero the value is ~-3/3=-1~, the minimum.");

section("Trace three separate branches",undefined,10,[6,7,9,10],
  "With two simple poles, test the sign on each of the three intervals. Use the quotient rule ~f'=(P'Q-PQ')/Q^2~ to establish direction. A positive square denominator leaves the sign of the derivative to its numerator at every permitted input.",
  ["Compare a turn with a crossing","For ~f(x)=4/(x^2-4)~, the middle branch lies below the axis and tends to negative infinity at both ends. The derivative ~-8x/(x^2-4)^2~ changes from positive to negative at zero, giving a maximum at ~(0,-1)~. For ~g(x)=4x/(x^2-4)~, the derivative is ~-4(x^2+4)/(x^2-4)^2<0~. Each branch decreases and the middle one crosses the origin."]);
ask("Find the middle height","For ~y=4/(x^2-4)~, give the y-coordinate where the middle branch meets the vertical axis.",
  b,start(4,0),-1,"Set the input to zero.",
  "The denominator is ~-4~ at zero.",
  "The height is ~4/(-4)=-1~.");
ask("Locate both poles","For ~f(x)=2/(x^2-4)~, give the two vertical asymptote inputs in increasing order.",
  b,start(2,0),[-2,2],"Factor into two linear factors.",
  "The denominator is ~(x-2)(x+2)~.",
  "Neither factor cancels, so the inputs are negative two and two.","ordered");
ask("Measure the slope at the origin","Find the gradient of ~y=4x/(x^2-4)~ at zero.",
  b,start(4,1),-1,"The numerator itself vanishes at zero.",
  "The quotient rule gives ~[4(x^2-4)-8x^2]/(x^2-4)^2~.",
  "At zero this is ~-16/16=-1~.");
ask("Choose the correct direction","How does ~y=3x/(x^2-4)~ behave on each of its three domain intervals?",
  b,start(3,1),"It decreases on every interval","Find the sign of the full numerator after differentiation.",
  "The derivative is ~-3(x^2+4)/(x^2-4)^2~.",
  "The numerator is strictly negative and the denominator is positive throughout the domain.",["It increases on every interval","Only the central branch increases","It decreases on every interval","Both outer branches increase"]);
ask("Test the inner side of a pole","For ~y=6/(x^2-4)~, what is the limit as x tends to two through smaller values?",
  b,start(6,0),"Negative infinity","Inspect both factors just below two.",
  "The factor ~x+2~ is positive and ~x-2~ is negative and close to zero.",
  "The denominator tends to zero from below, so the positive numerator gives a limit of ~-\\infty~.",["Negative infinity","Positive infinity","Zero","Six"]);

section("Inspect repeated factors before sketching",undefined,11,[11,12,14,15],
  "A squared denominator factor stays positive on both sides of its zero. If the numerator is continuous and non-zero there, the two infinite limits have the same sign. Cancelling one shared factor can change the order of the pole and therefore the directions of the branches.",
  ["Three outcomes at one input","At ~x=2~, the function ~2/(x-2)^2~ tends to positive infinity from both sides. The rule ~2(x-2)/(x-2)^2~ reduces to ~2/(x-2)~ away from two, giving negative infinity on the left and positive infinity on the right. With numerator ~(x-2)^2~, cancellation leaves the constant one with a hole at ~(2,1)~."]);
ask("Compare two equal distances","For ~f(x)=2/(x-2)^2~, give ~f(1.5)~ and ~f(2.5)~ in order.",
  c,start(2,0),[8,8],"Square each signed displacement.",
  "Both denominators equal ~1/4~.",
  "The heights are both ~2/(1/4)=8~.","ordered");
ask("Cancel one common factor","For ~f(x)=2(x+1)/(x+1)^2~, find ~f(-1.5)~.",
  c,start(-1,1),-4,"Before substituting, state the excluded input.",
  "Away from negative one the function is ~2/(x+1)~.",
  "At ~-1.5~ the divisor is ~-0.5~, giving ~-4~.");
ask("Differentiate a double pole","For ~y=2/(x-3)^2~, find the gradient at four.",
  c,start(3,0),-4,"Write the reciprocal square as a negative power.",
  "The derivative is ~-4/(x-3)^3~.",
  "At four the denominator equals one, so the gradient is ~-4~.");
ask("Check the numerator sign at a pole","For ~y=(x-4)/(x-1)^2~, how many of the two one-sided limits at one equal negative infinity?",
  c,start(1,0),2,"Evaluate the numerator close to one.",
  "The numerator tends to negative three and the denominator tends to zero through positive values.",
  "Both limits are negative infinity.");
ask("Separate a hole from a pole","Which graph corresponds to ~y=x^2/x^2~?",
  c,start(0,1),"The line of height one with the origin input excluded","Check how many powers cancel.",
  "Both denominator factors cancel for non-zero inputs.",
  "The original domain still excludes zero. The missing point is ~(0,1)~.",["Two branches approaching positive infinity","The entire line of height one","The horizontal axis with a hole","The line of height one with the origin input excluded"]);

section("Sketch a curve with no real pole",undefined,10,[16,17,19],
  "A quadratic denominator with no real zero gives a continuous real graph. Its horizontal asymptote still matters. Locate its turns by differentiating, then check intercepts and symmetry. A change of sign in the derivative tells you which side of a turning point is increasing.",
  ["Derive two extrema","For ~f(x)=4x/(x^2+4)~, differentiation gives ~f'(x)=4(4-x^2)/(x^2+4)^2~. The derivative is negative outside ~[-2,2]~ and positive inside. The local minimum is ~(-2,-1)~ and the local maximum is ~(2,1)~. The graph passes through the origin and approaches ~y=0~ at both ends."]);
ask("Find the critical inputs","For ~f(x)=4x/(x^2+4)~, find both stationary inputs in increasing order.",
  d,start(2,0),[-2,2],"Check the numerator of the derivative.",
  "After simplifying it is ~4(4-x^2)~.",
  "The equation ~x^2=4~ gives both inputs. Neither is excluded.","ordered");
ask("Find the positive maximum","For ~y=6x/(x^2+9)~, give the coordinates of the maximum.",
  d,start(3,0),[3,1],"The derivative numerator is ~6(9-x^2)~.",
  "At three the derivative changes from positive to negative.",
  "The height is ~18/(9+9)=1~, giving ~(3,1)~.","ordered");
ask("Reflect the extrema","Where does ~y=-2x/(x^2+1)~ attain its maximum? Enter the input.",
  d,start(1,1),-1,"Negating a function exchanges maxima and minima.",
  "The derivative is ~2(x^2-1)/(x^2+1)^2~.",
  "At ~-1~ it changes from positive to negative, giving the maximum.");
ask("Use the quotient rule at zero","For ~y=8x/(x^2+16)~, find the slope at the origin.",
  d,start(4,0),"1/2","The original numerator is zero there.",
  "The quotient rule at zero gives ~8(16)/16^2~.",
  "This simplifies to ~8/16=1/2~.");
ask("Identify symmetry","What symmetry does the graph of ~f(x)=4x/(x^2+4)~ have?",
  d,start(2,0),"Half-turn about the origin","Replace x by negative x.",
  "The denominator is unchanged and the numerator changes sign.",
  "Since ~f(-x)=-f(x)~, the graph has rotational symmetry through 180 degrees about the origin.",["Reflection in the vertical axis","Half-turn about the origin","Reflection in the horizontal axis","Translation by four units"]);

section("Check crossings and cancellations together",undefined,12,[21,22,24,26],
  "For a ratio of equal degrees, divide first. Then solve for a zero of the remainder. A permitted simple zero of the remainder gives a crossing of the horizontal asymptote. A shared zero must be removed from the domain. Keep it visible on the sketch as a hole if the limit is finite.",
  ["Change the numerator by one","Compare ~f(x)=2+(x-1)/(x^2-4)~ and ~g(x)=2+(x-2)/(x^2-4)~. Both tend to two at the ends. The first crosses the line at ~(1,2)~. For the second, cancellation leaves ~2+1/(x+2)~ for ~x\\ne\\pm2~. The pole at negative two remains, while the point ~(2,9/4)~ is missing. No allowed input gives height two."]);
ask("Find the crossing","For ~f(x)=2+(x-1)/(x^2-4)~, give the point of intersection with the horizontal asymptote.",
  e,start(1,0),[1,2],"Set the proper fraction equal to zero.",
  "Its numerator vanishes at one and the denominator equals negative three there.",
  "The intersection is ~(1,2)~. The fraction changes sign at that input.","ordered");
ask("Calculate the missing height","Find the limiting value of ~2+(x-2)/(x^2-4)~ as x approaches two.",
  e,start(2,0),"9/4","Cancel the factor that vanishes.",
  "For nearby allowed inputs we have ~2+1/(x+2)~.",
  "The limiting value is ~2+1/4=9/4~.");
ask("Choose the surviving pole","For ~y=2+(x+2)/(x^2-4)~, give the input of the remaining vertical asymptote.",
  e,start(-2,0),2,"Factor the denominator before simplifying.",
  "The factor ~x+2~ cancels for permitted inputs, leaving ~2+1/(x-2)~.",
  "There is a pole at two and a hole at negative two.");
ask("Test the sign of the correction","For ~f(x)=2-x/(x^2-4)~, find ~f(1)-2~.",
  e,start(0,1),"1/3","Check the outer minus sign.",
  "The denominator at one is negative three.",
  "Thus ~f(1)-2=-1/(-3)=1/3~.");
ask("Determine the horizontal level","Find the limiting height of ~(2x^2+x-11)/(x^2-4)~ as x tends to positive infinity.",
  e,start(3,0),2,"Compare the leading terms.",
  "Division gives ~2+(x-3)/(x^2-4)~.",
  "The correction tends to zero, so the limit is two.");
ask("Find a parameter from a point","For ~f(x)=2-(x-k)/(x^2-4)~, the curve passes through ~(-1,2)~. Find k.",
  e,start(-1,1),-1,"The denominator at negative one is non-zero.",
  "The correction must vanish, so ~-1-k=0~.",
  "Hence ~k=-1~ and the crossing is permitted.");
ask("Keep the exclusion after cancelling","For ~f(x)=2-(x+2)/(x^2-4)~, find the missing height at negative two.",
  e,start(-2,1),"9/4","Use ~2-1/(x-2)~ near the missing input.",
  "The remaining divisor tends to negative four.",
  "The limit is ~2-1/(-4)=9/4~.");

section("Verify every branch",undefined,7,[28,29,30],
  "Check the denominator zeros and their multiplicities before using limits. Mark the genuine intercepts. Add the horizontal asymptote and the stationary points, then use the derivative signs to join the features within each interval.",
  ["A complete even sketch","For ~f(x)=(x^2+3)/(x^2-1)=1+4/(x^2-1)~, the poles are at ~\\pm1~ and the end asymptote is ~y=1~. There is no real zero. The derivative ~-8x/(x^2-1)^2~ gives a maximum at ~(0,-3)~. The middle branch falls without bound at both of its ends. The outer branches approach positive infinity near the poles and approach one from above at the far ends."]);
ask("Exit · find a central maximum","Find the y-coordinate of the stationary point of ~f(x)=(x^2+3)/(x^2-1)~.",
  b,start(4,0),-3,"Differentiate ~1+4/(x^2-1)~.",
  "The derivative is ~-8x/(x^2-1)^2~, which vanishes at zero.",
  "The sign changes from positive to negative there. The height is ~3/(-1)=-3~.");
ask("Exit · count the poles","For ~y=(x-2)/(x^2-4x+4)~, how many distinct poles remain after simplification?",
  c,start(2,0),1,"Inspect both copies of the denominator factor.",
  "One factor ~x-2~ remains below after cancellation.",
  "There is exactly one pole, at two.");
ask("Exit · classify a smooth turn","For ~f(x)=2x/(x^2+1)~, give the coordinates of its minimum.",
  d,start(1,0),[-1,-1],"Differentiate to get ~2(1-x^2)/(x^2+1)^2~.",
  "At negative one the derivative changes from negative to positive.",
  "The height there is ~-2/2=-1~, giving ~(-1,-1)~.","ordered");

export const fp1RationalQuadraticDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalQuadratic")!,groups,cards,{model:a,seed:start(-1,0)},{
  hook:"What can change in a sketch when two distinct denominator zeros move together and then disappear?",
  objective:"Use roots, limits and the quotient rule to sketch rational curves with two, one or no vertical asymptotes.",
  success:"I can justify the direction of every branch and test each proposed crossing against the original domain.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Quadratic denominators",
  homework:"For ~f(x)=(2x^2+1)/(x^2-4)~, find the domain, intercepts and asymptotes. Use the derivative and one-sided limits to sketch all three branches. Find the intersection points with ~y=3~ exactly and check which branches contain them.",
  examples,notes:[
    ["Quadratic","The discriminant predicts how many denominator zeros need investigation."],
    ["Multiplicity","Check the power that survives cancellation."],
    ["Pole","Compare signs immediately on each side."],
    ["Stationary point","Test the sign of the quotient-rule numerator."],
    ["Crossing","A remainder zero must belong to the domain."]
  ]
});
