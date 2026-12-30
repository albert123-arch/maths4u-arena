import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalDivisionModel} from "./public-fp1-rational-division-asymptotes-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalDivisionModel>();
const a="fp1RatLeading",b="fp1RatDivide",c="fp1RatCrossing",d="fp1RatEndDistance",e="fp1RatRebuild";
const start=(...v:number[])=>[...v,0];

section("Separate a line from a small correction",undefined,10,[1,2,4],
  "Write ~P(x)=A(x)Q(x)+R(x)~ by polynomial division. If the remainder is non-zero it has lower degree than Q, so ~R(x)/Q(x)\\to0~ as ~x\\to\\pm\\infty~. The difference between the curve and the line ~y=A(x)~ tends to zero. A constant quotient gives a horizontal asymptote. A proper fraction has quotient zero.",
  ["Explain the ratio of leading coefficients","Divide ~6x-1~ by ~2x+3~. The first terms give three. Subtract ~3(2x+3)=6x+9~ to get a remainder of negative ten. Hence ~f(x)=3-10/(2x+3)~. The correction tends to zero at both ends, so ~y=3~ is the horizontal asymptote. The vertical asymptote is ~x=-3/2~."]);
ask("Recover the constant quotient","Write ~(2x+4)/(x-1)=A+B/(x-1)~. Find A and B in order.",
  a,start(2,0),[2,6],"Compare the coefficients after multiplying by the denominator.",
  "The x term gives ~A=2~.",
  "The constants give ~-2+B=4~, so ~B=6~.","ordered");
ask("Keep the sign of the leading term","For ~f(x)=(5-4x)/(2x+3)~, give the height of the horizontal asymptote.",
  a,start(-2,1),-2,"Write the numerator in descending powers.",
  "The ratio of leading coefficients is ~-4/2=-2~.",
  "Indeed ~f(x)=-2+11/(2x+3)~ and the fraction tends to zero.");
ask("Use a proper fraction","Find the limiting value of ~(3x+1)/(x^2+9)~ as x tends to negative infinity.",
  a,start(0,0),0,"Divide both parts by the highest power in the denominator.",
  "The quotient becomes ~(3/x+1/x^2)/(1+9/x^2)~.",
  "The numerator tends to zero and the denominator to one.");
ask("Distinguish two lines","For ~f(x)=(3x+4)/(x+1)~, give the vertical asymptote input and then the horizontal asymptote height.",
  a,start(3,1),[-1,3],"Check the original denominator and then divide.",
  "The denominator is zero at ~-1~ while the numerator is one there.",
  "Division gives ~3+1/(x+1)~, with limiting height three.","ordered");
ask("Find a missing coefficient","The curve ~y=(ax^2-5)/(4x^2+3)~ has horizontal asymptote ~y=-3/2~. Find a.",
  a,start(-1,0),-6,"Only the leading terms contribute to the limit.",
  "The quotient must satisfy ~a/4=-3/2~.",
  "Thus ~a=-6~. The remainder is a constant, so the limit is as required.");

section("Divide a quadratic by a linear expression",undefined,10,[6,7,9,10],
  "An oblique asymptote has equation ~y=mx+c~ with ~m\\ne0~. Divide the first leading term, multiply back and subtract. Repeat until the remainder is constant. The quotient supplies both the slope and the intercept. Check the numerator by multiplying back once more.",
  ["Carry out both subtraction steps","Divide ~2x^2+3x+5~ by ~x-1~. The first quotient term is ~2x~. Subtracting ~2x^2-2x~ leaves ~5x+5~. Next subtract ~5(x-1)=5x-5~, leaving ten. Thus ~f(x)=2x+5+10/(x-1)~. The correction tends to zero, giving the line ~y=2x+5~."]);
ask("Find an oblique asymptote","For ~f(x)=(x^2+x)/(x-1)~, write the oblique asymptote as ~y=mx+c~. Give m and c.",
  b,start(2,0),[1,2],"Divide x squared by x first.",
  "Subtract ~x(x-1)~ to leave ~2x~. Then subtract ~2(x-1)~ to leave two.",
  "Hence ~f(x)=x+2+2/(x-1)~ and the line is ~y=x+2~.","ordered");
ask("Divide with a negative leading term","Express ~(-x^2+3x-4)/(x-1)~ as ~mx+c+R/(x-1)~. Give m, c and R.",
  b,start(-2,1),[-1,2,-2],"Multiply back with the signs shown.",
  "The first subtraction leaves ~2x-4~. Subtract ~2(x-1)~ to get ~-2~.",
  "The quotient is ~-x+2~ and the remainder is ~-2~.","ordered");
ask("Use a divisor with leading coefficient two","For ~f(x)=(4x^2-7x+1)/(2x+1)~, find the vertical intercept of its sloping asymptote.",
  b,start(1,0),"-9/2","Subtract the first product ~2x(2x+1)~.",
  "This leaves ~-9x+1~.",
  "The next quotient term is ~-9/2~. The remainder is ~11/2~, so the line has intercept ~-9/2~.");
ask("Recover the constant remainder quickly","For ~P(x)=3x^2-5x+4~, what remainder is left after division by ~x-2~?",
  b,start(3,0),6,"In ~P(x)=(x-2)A(x)+R~, choose the input that removes the product.",
  "At two, ~R=P(2)~.",
  "This gives ~12-10+4=6~.");
ask("Interpret exact division","What graph is given by ~y=(x^2+x-2)/(x-1)~?",
  b,start(0,0),"A straight line missing the point (1, 3)","Check whether any remainder survives.",
  "The numerator is ~(x-1)(x+2)~.",
  "The quotient is ~x+2~ for ~x\\ne1~. The missing height is three.",["Two branches separated at one","A full straight line","A straight line missing the point (1, 3)","A line with a hole at height one"]);

section("Decide whether a horizontal line is crossed",undefined,11,[11,12,14,15],
  "An asymptote describes behaviour at an end of the graph. A finite intersection is possible. To find one, set ~R(x)=0~ and check ~Q(x)\\ne0~. Then use signs on both sides to decide whether the curve crosses the horizontal line.",
  ["Find a genuine crossing","For ~f(x)=(2x^2+3x-2)/(x^2+1)~, division gives ~2+(3x-4)/(x^2+1)~. The denominator is positive. The correction is zero at ~x=4/3~, negative on its left and positive on its right. Therefore the curve crosses its horizontal asymptote at ~(4/3,2)~."]);
ask("Find a crossing of the axis","For ~y=(2x-2)/(x^2+1)~, give the coordinates where the curve crosses its horizontal asymptote.",
  c,start(1,0),[1,0],"Find the quotient before setting the remainder to zero.",
  "The numerator degree is lower, so the line is ~y=0~.",
  "The numerator changes sign at one while the denominator is positive. The crossing is ~(1,0)~.","ordered");
ask("Separate the remainder","For ~f(x)=(2x^2+2x+6)/(x^2+1)~, find the x-coordinate where the curve meets its horizontal asymptote.",
  c,start(-2,1),-2,"Subtract twice the denominator from the numerator.",
  "The remainder is ~2x+4~.",
  "This vanishes at ~-2~, where the denominator is five.");
ask("Find a signed difference","Let ~f(x)=2+(2x-4)/(x^2+1)~. Calculate ~f(1)-2~.",
  c,start(2,1),-1,"Evaluate just the proper fraction.",
  "At one it is ~(-2)/2~.",
  "Thus the curve is one unit below its horizontal asymptote at this input.");
ask("Keep a forbidden input out","The expression ~1+(x-2)/(x^2-4)~ has horizontal asymptote ~y=1~. How many points on the curve lie on that line?",
  c,start(0,0),0,"Check any candidate before marking it.",
  "The numerator of the correction vanishes only at two.",
  "The denominator also vanishes there. The original expression excludes two, so there is no crossing.");
ask("Design a crossing","Find k if ~f(x)=(3x^2+kx-3)/(x^2+1)~ crosses its horizontal asymptote at three.",
  c,start(3,1),2,"The remainder after subtracting three denominators is ~kx-6~.",
  "At three we need ~3k-6=0~.",
  "This gives ~k=2~. The resulting linear remainder changes sign and the denominator stays positive.");

section("Measure the signed vertical gap",undefined,10,[16,17,19],
  "For ~f(x)=mx+c+R(x)/Q(x)~, the signed vertical gap is ~f(x)-(mx+c)~. Positive means the curve is above the line. A negative value means it is below. This is a difference of heights at the same horizontal coordinate. Its magnitude need not be a perpendicular distance.",
  ["Test both ends separately","Take ~f(x)=(x^2-x+2)/x~. Division gives ~f(x)=x-1+2/x~. At ~x=4~ the signed vertical gap is ~1/2~. At ~x=-4~ it is ~-1/2~. The gap approaches zero from above on the positive end and from below on the negative end, establishing ~y=x-1~ as the asymptote."]);
ask("Compare heights","For ~f(x)=x-1+2/x~, give the curve height and the line height at ~x=2~, in order.",
  d,start(2,0),[2,1],"Evaluate the line before applying the correction.",
  "At two the line gives ~2-1=1~.",
  "The correction is one, making the curve height two. In the requested order this is two and one.","ordered");
ask("Track the negative branch","Find the signed gap from ~f(x)=x-1+2/x~ to its sloping asymptote at ~x=-4~. Use curve height minus line height.",
  d,start(4,1),"-1/2","Only the proper fraction remains.",
  "The difference is ~2/(-4)~.",
  "This equals ~-1/2~, so the curve lies below the line.");
ask("Specify how close","What is the least positive integer x for which the vertical gap between ~x-1+2/x~ and ~x-1~ is strictly less than ~0.1~?",
  d,start(5,0),21,"Solve the inequality using the positive sign of x.",
  "We require ~2/x<1/10~, or ~x>20~.",
  "The smallest allowed integer is 21. At 20 the gap is exactly the boundary.");
ask("Choose a limit that proves the claim","Which limit proves ~y=2x+1~ is an asymptote to ~y=f(x)~ as ~x\\to+\\infty~?",
  d,start(3,1),"~f(x)-(2x+1)\\to0~","The intercept matters as well as the slope.",
  "The line and curve can both grow while their vertical difference shrinks.",
  "Subtract the entire proposed line and show that the difference tends to zero.",["~f(x)\\to+\\infty~","~f(x)-(2x+1)\\to0~","~f(x)/x\\to2~","~f(x)-2x\\to0~"]);
ask("Test a slope-only answer","For ~f(x)=2x+3+1/x~, find the limit of ~f(x)-2x~ as x tends to positive infinity.",
  d,start(6,0),3,"Subtract the proposed line exactly.",
  "The difference is ~3+1/x~.",
  "The limit is three. The correct line is therefore ~y=2x+3~.");

section("Rebuild a function from its features",undefined,12,[21,22,24,26],
  "A rational curve with a monic linear denominator, vertical asymptote ~x=h~ and sloping asymptote ~y=mx+c~ can be written ~f(x)=mx+c+R/(x-h)~ with a non-zero constant R. One further point fixes R. Multiply back to obtain the original quadratic numerator.",
  ["Two lines and a point","A curve has asymptotes ~x=1~ and ~y=x-2~ and passes through ~(2,2)~. At two the line height is zero and the divisor is one. Thus ~R=2~. The numerator is ~(x-2)(x-1)+2=x^2-3x+4~. Its value at one is two, so the pole survives."]);
ask("Use the point one unit away","A curve ~f(x)=x-2+R/(x-1)~ passes through ~(2,2)~. Find R.",
  e,start(1,0),2,"Substitute both coordinates.",
  "At two the linear part is zero and the divisor is one.",
  "Hence ~2=R~.");
ask("Find a negative remainder","Suppose ~f(x)=x-2+R/(x+1)~ passes through ~(0,-5)~. Find R.",
  e,start(-1,1),-3,"Use the y-intercept.",
  "We have ~-5=-2+R~.",
  "Adding two gives ~R=-3~.");
ask("Recover the numerator","For ~f(x)=x-2+2/(x-2)~, write the numerator over ~x-2~ as ~x^2+ax+b~. Give a and b.",
  e,start(2,0),[-4,6],"Use the original denominator for both terms.",
  "The numerator is ~(x-2)^2+2~.",
  "It expands to ~x^2-4x+6~.","ordered");
ask("Use a point on the other side","For ~f(x)=x-2+R/(x-3)~, the graph passes through ~(1,0)~. Find R.",
  e,start(3,1),-2,"The divisor is negative at the given point.",
  "Substitution gives ~0=-1+R/(-2)~.",
  "So ~R=-2~. At one the curve lies above its sloping line.");
ask("Use a vertical intercept to fix a curve","A function has form ~f(x)=2x+1+R/(x+3)~ and vertical intercept five. Find R.",
  e,start(0,0),12,"At the intercept the input is zero.",
  "Then ~5=1+R/3~.",
  "Therefore ~R=3(5-1)=12~.");
ask("Recover a missing coefficient","The graph of ~y=(x^2+ax+5)/(x+2)~ has oblique asymptote ~y=x-3~. Find a.",
  e,start(-2,1),-1,"The remainder can change only the constant.",
  "Multiplication gives ~(x-3)(x+2)=x^2-x-6~.",
  "Hence ~a=-1~. The remainder eleven is non-zero.");
ask("Identify impossible data","A curve has form ~f(x)=x-2+R/(x-2)~ and is required to have a pole at two. What value of R would the extra point ~(3,1)~ force, making the data impossible?",
  e,start(2,0),0,"Check whether the extra point lies on the line.",
  "At three the line already gives one, so ~1=1+R~.",
  "This forces zero. The resulting graph has no pole at two.");

section("Check the division and the geometry",undefined,7,[28,29,30],
  "Verify the division identity by multiplying back. Test each denominator zero in the numerator. Subtract the proposed asymptote, find the limiting gap at both ends, and check the sign at an ordinary input on each branch.",
  ["Read three features from one division","For ~f(x)=(x^2-4x+7)/(x-2)~, write ~f(x)=x-2+3/(x-2)~. There is a vertical asymptote at two. The line ~y=x-2~ is approached from below on the left and above on the right. At five the line height is three and the gap one, so the curve passes through ~(5,4)~."]);
ask("Exit · use leading terms","Find the height of the horizontal asymptote of ~y=(3-5x^2)/(2x^2+1)~.",
  a,start(2,1),"-5/2","Compare the coefficients of the highest powers.",
  "Divide both numerator and denominator by ~x^2~.",
  "The limiting ratio is ~-5/2~.");
ask("Exit · divide and check","For ~(x^2-4x+7)/(x-2)=mx+c+R/(x-2)~, give m, c and R.",
  b,start(3,0),[1,-2,3],"Start by multiplying ~x-2~ by itself.",
  "The product is ~x^2-4x+4~.",
  "The remainder is three, giving ~1,-2,3~ in the required order.","ordered");
ask("Exit · place a branch","For ~f(x)=x-2+3/(x-2)~, give the signed vertical gap from the line ~y=x-2~ at ~x=-4~.",
  d,start(5,0),"-1/2","Subtract the line from the curve.",
  "The remaining term is ~3/(-4-2)~.",
  "The gap is ~-1/2~, placing the curve below the line.");

export const fp1RationalDivisionDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalDivision")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can a graph cross a line that it approaches at both ends?",
  objective:"Use polynomial division to find and justify end asymptotes, measure signed gaps and reconstruct rational functions.",
  success:"I can multiply back to check a division and use the remainder to explain the position of each branch.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Division and asymptotes",
  homework:"For ~f(x)=(3x^2-5x-4)/(x-2)~, divide and verify the result. Identify both asymptotes and the side from which each end approaches the sloping line. Keep those lines and construct another curve of the same form through ~(3,14)~.",
  examples,notes:[
    ["Division","Multiply the quotient by the divisor and add the remainder."],
    ["Proper fraction","A numerator of lower degree gives limiting height zero."],
    ["Equal degree","Use the ratio of the leading coefficients."],
    ["Oblique line","Subtract the full linear quotient to test the limit."],
    ["Crossing","A zero of the remainder must also be in the original domain."]
  ]
});
