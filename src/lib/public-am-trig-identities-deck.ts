import {additionalLessons} from "./public-additional-lessons";
import type {AmTrigIdentitiesModel} from "./public-am-trig-identities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTrigIdentitiesModel>();
const sum="amSquareBalance",div="amDivideSquares",reduce="amTrigReduction",level="amSquareIntersections",factor="amZeroFactor";
const start=(...v:number[])=>[...v,0];

section("Recover a missing square",undefined,8,[1,3,5],
  "A unit circle point has coordinates ~(\\cos A,\\sin A)~. Pythagoras gives ~\\sin^2 A+\\cos^2 A=1~ for every real A. A squared value is non-negative. To recover the ratio itself, choose a sign using the quadrant.",
  ["Two possible horizontal coordinates","Suppose ~\\sin A=5/13~. Then ~\\cos^2 A=1-25/169=144/169~. Both ~12/13~ and ~-12/13~ are possible. If A is obtuse, the point lies on the left, so ~\\cos A=-12/13~."]);
ask("Use the unit radius","At ~A=150^\\circ~ the sine is ~1/2~. Find ~\\cos^2 A~ exactly.",sum,start(150),"3/4",
  "Square the given value before subtracting it from one.","The vertical coordinate contributes ~\\sin^2 A=(1/2)^2=1/4~.",
  "The horizontal contribution is ~\\cos^2 A=1-1/4=3/4~.");
ask("The sign of a square root","Which value is ~\\cos A~ if ~\\cos^2 A=1/2~ and A lies in quadrant III?",sum,start(225),"~-\\sqrt2/2~",
  "Which side of the vertical axis contains quadrant III?","The two square roots are ~\\pm1/\\sqrt2~. The horizontal coordinate is negative in quadrant III.",
  "Thus ~\\cos A=-1/\\sqrt2=-\\sqrt2/2~.",
  ["~1/2~","~-1/2~","~\\sqrt2/2~","~-\\sqrt2/2~"]);
ask("Which readings survive reflection?","Reflect the point at 35° in the x-axis. Which quantities are unchanged? Select every correct answer.",sum,start(35),"~\\cos A~|~\\sin^2 A~|~\\cos^2 A~",
  "Only the vertical coordinate changes sign.","Cosine stays the same and sine changes sign. The sine at 35° is non-zero.",
  "Both squares are unchanged because squaring removes the sign.",
  ["~\\sin A~","~\\cos A~","~\\sin^2 A~","~\\cos^2 A~"]);
ask("Find both squares","Given ~B=60^\\circ~ and ~\\sin^2 B=3/4~, find ~\\cos^2 B~ and then ~\\cos^2 B-\\sin^2 B~.",sum,start(60),["1/4","-1/2"],
  "The sum of the two squares is 1. Check the order of subtraction.","The missing square is ~1-3/4=1/4~.",
  "Subtracting gives ~1/4-3/4=-1/2~.","ordered");
ask("Below the horizontal","A terminal point is in quadrant IV with ~\\cos A=8/17~. Find ~\\sin A~.",div,start(3,0,1),"-15/17",
  "Use the triangle for magnitudes and the quadrant for the sign.","Calculate ~\\sin^2 A=1-64/289=225/289~. Hence ~|\\sin A|=15/17~.",
  "The y-coordinate is negative in quadrant IV. Therefore ~\\sin A=-15/17~.");

section("Choose a safe divisor",undefined,11,[6,7,9,11],
  "Divide the unit-circle identity by ~\\cos^2 A~ to get ~1+\\tan^2 A=\\sec^2 A~ where cosine is non-zero. Dividing by ~\\sin^2 A~ gives ~1+\\cot^2 A=\\operatorname{cosec}^2 A~ where sine is non-zero.",
  ["From the same triangle","Take horizontal and vertical lengths 5 and 12, with hypotenuse 13. Dividing ~25+144=169~ by 25 gives ~1+144/25=169/25~. Dividing by 144 gives ~25/144+1=169/144~. The choice of divisor selects the pair of functions."]);
ask("Compare secant and tangent","If ~\\tan A=4/3~, find ~\\sec^2 A~.",div,start(1,0,0),"25/9",
  "Add 1 to the square of tangent.","Here ~\\tan^2 A=16/9~.",
  "Use ~\\sec^2 A=1+16/9=25/9~. No choice of sign is needed for a square.");
ask("A negative secant","For ~90^\\circ<B<180^\\circ~, ~\\tan B=-5/12~. Find ~\\sec B~.",div,start(2,1,0),"-13/12",
  "Compute the square first. The diagram shows positive side lengths only.","We have ~\\sec^2 B=1+25/144=169/144~.",
  "Cosine is negative in this quadrant, so its reciprocal is ~-13/12~.");
ask("Interchange the legs","A right triangle has horizontal length 15 and vertical length 8. For the angle at the horizontal base, find cotangent and then the square of cosecant.",div,start(3,1,1),["15/8","289/64"],
  "Cotangent is adjacent divided by opposite.","The cotangent is ~15/8~. Its square is ~225/64~.",
  "Adding 1 gives ~\\operatorname{cosec}^2 A=289/64~.","ordered");
ask("At the top of the circle","At 90°, which identities have all terms defined? Select every valid identity.",div,start(5,1,0),"~\\sin^2 A+\\cos^2 A=1~|~1+\\cot^2 A=\\operatorname{cosec}^2 A~",
  "Check which of sine and cosine is zero at this point.","Here sine is 1 and cosine is 0. The unit-circle sum still holds. Division by sine squared is allowed, giving ~1+0^2=1^2~.",
  "Tangent and secant would require division by zero.",
  ["~\\sin^2 A+\\cos^2 A=1~","~1+\\tan^2 A=\\sec^2 A~","~1+\\cot^2 A=\\operatorname{cosec}^2 A~"]);
ask("Restore a negative cosecant","An angle in quadrant III has ~\\cot A=7/24~. Find its cosecant.",div,start(4,0,1),"-25/24",
  "A positive cotangent does not fix the sign of sine.","Calculate ~\\operatorname{cosec}^2 A=1+49/576=625/576~.",
  "Sine is negative in quadrant III. Its reciprocal is therefore ~-25/24~.");
ask("A proposed measurement","Which reading cannot occur for a real angle where the indicated function is defined?",div,start(5,0,0),"~\\sec^2 A=9/16~",
  "Both reciprocal squares are one plus a non-negative square.","The identity ~\\sec^2 A=1+\\tan^2 A~ requires ~\\sec^2 A\\ge1~.",
  "The value ~9/16~ is too small. The remaining readings can occur at 0°, 90° and 45° respectively.",
  ["~\\tan^2 A=0~","~\\sec^2 A=9/16~","~\\operatorname{cosec}^2 A=1~","~\\cot^2 A=1~"]);

section("Keep one ratio",undefined,10,[12,13,16],
  "Choose the ratio that is easiest to keep. Isolate the other square using one identity. Substitute with brackets and collect the coefficient and constant. Keep the restrictions from the original expression.",
  ["Collect cosine terms","Write ~4\\sin^2 A-\\cos^2 A~ using only cosine. Substitute ~\\sin^2 A=1-\\cos^2 A~. The result is ~4(1-\\cos^2 A)-\\cos^2 A=4-5\\cos^2 A~."]);
ask("One sine term","Write ~3\\sin^2 A+2\\cos^2 A~ as ~p\\sin^2 A+q~. Enter p and q.",reduce,start(0,3,2,0),[1,2],
  "Replace cosine squared because the target keeps sine.","Substitution gives ~3\\sin^2 A+2(1-\\sin^2 A)~.",
  "Collect to obtain ~\\sin^2 A+2~. The coefficient is 1 and the constant is 2.","ordered");
ask("A minus sign outside","Write ~5\\sec^2 A-2\\tan^2 A~ as ~p\\tan^2 A+q~ for angles with non-zero cosine. Give p and q.",reduce,start(1,5,-2,1),[3,5],
  "Express secant squared as one plus tangent squared.","We obtain ~5(1+\\tan^2 A)-2\\tan^2 A~.",
  "This simplifies to ~3\\tan^2 A+5~.","ordered");
ask("Keep cosecant","Write ~2\\operatorname{cosec}^2 A+3\\cot^2 A~ using only cosecant, where sine is non-zero. Give the coefficient of cosecant squared and the constant.",reduce,start(2,2,3,0),[5,-3],
  "Move the 1 to the other side of the cosecant identity.","Replace ~\\cot^2 A~ by ~\\operatorname{cosec}^2 A-1~.",
  "The result is ~5\\operatorname{cosec}^2 A-3~. The constant is negative.","ordered");
ask("A constant with a restriction","Choose the complete simplification of ~2\\sec^2 A-2\\tan^2 A~.",reduce,start(1,2,-2,1),"2 whenever cosine is non-zero.",
  "Remember the original denominators after collecting terms.","Factor to obtain ~2(\\sec^2 A-\\tan^2 A)=2~ where both terms exist.",
  "At a zero of cosine the original expression has no value. Keep that exclusion.",
  ["2 at every real angle.","2 whenever cosine is non-zero.","0 whenever cosine is non-zero.","2 whenever sine is non-zero."]);
ask("Choose a useful numerator","Where ~\\sin A\\ne0~, express ~\\dfrac{2\\sin^2 A+\\cos^2 A-1}{\\sin A}~ as one ratio.",reduce,start(0,2,1,0),"~\\sin A~",
  "Use the unit-circle identity before cancelling.","Combine one sine square with the cosine square to make 1. After subtracting 1 the fraction becomes ~\\sin^2 A/\\sin A~.",
  "The denominator is non-zero, so the result is ~\\sin A~ on the stated domain.",
  ["~\\sin A~","~\\cos A~","~\\tan A~","~\\operatorname{cosec} A~"]);

section("Meet a horizontal line",undefined,12,[17,18,19,21],
  "First rewrite an equation using one squared ratio. Compare that curve with the required horizontal line. A positive square can come from either sign. Check every solution against the interval and the original equation.",
  ["An equation on half a turn","Solve ~1-\\sin^2 x=1/4~ for ~0\\le x\\le\\pi~. This is ~\\cos^2 x=1/4~, so ~\\cos x=\\pm1/2~. The graph meets the level twice, at ~\\pi/3~ and ~2\\pi/3~."]);
ask("Two positive sines","For ~0^\\circ\\le x\\le180^\\circ~, solve ~1-\\cos^2 x=1/4~. Enter both x-values in increasing order, in degrees.",level,start(0,1,1,0),[30,150],
  "Sine is non-negative over this half-turn.","The equation reduces to ~\\sin^2 x=1/4~. Both square roots must be considered, but only ~1/2~ is possible here.",
  "Sine is ~1/2~ at 30° and 150°. The endpoints have sine zero.","ordered");
ask("Four meetings","For ~0^\\circ\\le x\\le360^\\circ~, solve ~2\\sin^2 x=1~. Give all solutions in increasing order in degrees.",level,start(0,3,2,0),[45,135,225,315],
  "The square is positive in every quadrant away from the horizontal axis.","The equation gives ~\\sin x=\\pm\\sqrt2/2~. The reference angle is 45°.",
  "The positive sine gives 45° and 135°. The negative sine gives 225° and 315°.","ordered");
ask("Report three significant figures","Solve ~25\\cos^2 x=16~ for ~0\\le x\\le\\pi~. Enter both solutions in radians to three significant figures, smaller first.",level,start(1,4,1,1),["0.644","2.50"],
  "Set the calculator to radians. Use an unrounded reference angle.","We need ~\\cos x=\\pm4/5~. The first angle is ~\\alpha=\\cos^{-1}(4/5)\\approx0.643501~.",
  "The second is ~\\pi-\\alpha\\approx2.498092~. To three significant figures write 0.644 and 2.50.","precision");
ask("One contact in the middle","How many solutions does ~1-\\sin^2 x=0~ have on ~0\\le x\\le\\pi~? Give the count and the coefficient k of the first solution ~x=k\\pi~.",level,start(1,0,1,1),[1,"1/2"],
  "The two signs of the square root of zero give the same number.","We need ~\\cos^2 x=0~, so ~\\cos x=0~.",
  "The only solution is ~\\pi/2~. The graph touches the axis once, so the count is 1 and k is ~1/2~.","ordered");
ask("Keep cosine squared","On ~0^\\circ\\le x\\le180^\\circ~, solve ~3\\sin^2 x+\\cos^2 x=3/2~. Enter the solutions in increasing order, in degrees.",level,start(1,5,1,0),[30,150],
  "Collect the cosine terms, then take both signs.","Substitution gives ~3(1-\\cos^2 x)+\\cos^2 x=3/2~. Hence ~\\cos^2 x=3/4~.",
  "Cosine can be ~\\sqrt3/2~ or ~-\\sqrt3/2~. The two angles are 30° and 150°.","ordered");

section("Keep the zero factor",undefined,12,[22,23,25,27],
  "If a ratio occurs in every term, bring all terms to one side and factor. A product can vanish through either factor. Dividing by the ratio at the start could erase every solution where it is zero.",
  ["Compare the intersections","Solve ~2\\cos^2 x=\\cos x~ on ~0^\\circ\\le x<360^\\circ~. Factor as ~\\cos x(2\\cos x-1)=0~. The first factor gives 90° and 270°. The second gives 60° and 300°. There are four intersections."]);
ask("Which solutions disappear?","A learner divides ~2\\sin^2 x=\\sin x~ by ~\\sin x~ for ~0^\\circ\\le x<360^\\circ~. Enter the lost angles in degrees in increasing order.",factor,start(0,1,0,0,0),[0,180],
  "Check the case where the proposed divisor is zero.","At 0° and 180° both sides are zero. Both are valid solutions, and 360° is outside the interval.",
  "The divided equation would require ~2\\sin x=1~, missing 0° and 180°.","ordered");
ask("Find the complete list","Solve ~2\\sin^2 x=-\\sin x~ on ~0^\\circ\\le x<360^\\circ~. Enter every angle in degrees in increasing order.",factor,start(0,-1,0,0,0),[0,180,210,330],
  "Collect on the left and take out a factor of sine.","The product is ~\\sin x(2\\sin x+1)=0~. The zero factor gives 0° and 180°.",
  "The other factor gives sine ~-1/2~, hence 210° and 330°. All four angles are permitted.","ordered");
ask("A repeated candidate","Solve ~2\\cos^2 x=0~ for ~0\\le x\\le2\\pi~. Give the two x-values as coefficients of ~\\pi~, in increasing order.",factor,start(1,0,1,0,1),["1/2","3/2"],
  "A repeated algebraic root need not give a repeated angle.","The equation requires ~\\cos x=0~. This single cosine value occurs twice over the interval.",
  "The angles are ~\\pi/2~ and ~3\\pi/2~. Each is counted once.","ordered");
ask("Start from two different ratios","Solve ~2-2\\sin^2 x=-\\cos x~ for ~0^\\circ\\le x<360^\\circ~. Give all angles in degrees in increasing order.",factor,start(1,-1,0,0,0),[90,120,240,270],
  "The right side suggests keeping cosine.","The left side becomes ~2\\cos^2 x~. Factor to obtain ~\\cos x(2\\cos x+1)=0~.",
  "Cosine zero gives 90° and 270°. Cosine ~-1/2~ gives 120° and 240°. Put the four answers in order.","ordered");
ask("Include the final point","How many solutions are there to ~2\\sin^2 x=2\\sin x~ on ~0^\\circ\\le x\\le360^\\circ~?",factor,start(0,2,1,0,0),4,
  "The right endpoint is included this time.","Factor as ~2\\sin x(\\sin x-1)=0~. Sine vanishes at 0°, 180° and 360°.",
  "Sine also equals 1 at 90°. There are four distinct x-values.");
ask("A solution at a trough","For ~0\\le x<2\\pi~, solve ~2\\cos^2 x=-2\\cos x~. Give the coefficients of ~\\pi~ in the solutions, in increasing order.",factor,start(1,-2,0,0,1),["1/2",1,"3/2"],
  "The two possible cosine values are at the midline and the lowest point.","The product ~2\\cos x(\\cos x+1)~ must be zero. Cosine vanishes at ~\\pi/2~ and ~3\\pi/2~.",
  "The value −1 occurs once, at ~\\pi~. Insert this angle between the other two.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose an identity, keep the original restrictions and check the full list of angles. Use a graph to look for missing intersections.",
  ["Check an expression on its domain","For non-zero sine, ~3\\operatorname{cosec}^2 x-2\\cot^2 x=3+\\cot^2 x~. At ~x=\\pi/2~ both sides are 3. At zero the original expression has no value."]);
ask("Exit · recover a sign","Given ~\\tan A=15/8~ and ~180^\\circ<A<270^\\circ~, find ~\\sec A~.",div,start(3,0,0),"-17/8",
  "Find the square and then inspect the sign of cosine.","The identity gives ~\\sec^2 A=1+225/64=289/64~.",
  "Cosine is negative in quadrant III, so the secant is ~-17/8~.");
ask("Exit · change the retained ratio","Write ~4\\cot^2 A-\\operatorname{cosec}^2 A~ as ~p\\operatorname{cosec}^2 A+q~ where ~\\sin A\\ne0~. Give p and q.",reduce,start(2,-1,4,0),[3,-4],
  "Replace cotangent squared with cosecant squared minus 1.","Substitute to obtain ~4(\\operatorname{cosec}^2 A-1)-\\operatorname{cosec}^2 A~.",
  "This is ~3\\operatorname{cosec}^2 A-4~, giving 3 and −4.","ordered");
ask("Exit · identity then factors","Solve ~2(1-\\cos^2 x)=\\sin x~ on ~0^\\circ\\le x\\le360^\\circ~. Enter all solutions in degrees in increasing order.",factor,start(0,1,1,0,0),[0,30,150,180,360],
  "Keep sine throughout. Test the ends separately.","Rewrite and factor to get ~\\sin x(2\\sin x-1)=0~. The sine is zero at 0°, 180° and 360°.",
  "The sine is ~1/2~ at 30° and 150°. Combine both lists, keeping the two distinct endpoints.","ordered");

export const amTrigIdentitiesDeck=assemble(additionalLessons[66],groups,cards,{model:sum,seed:start(35)},{
  hook:"Two points on the unit circle have the same vertical coordinate. Can squaring their coordinates tell you which one is on the left?",
  objective:"Apply the three Pythagorean identities to exact values, simplification and equations without losing valid angles.",
  success:"I can justify a sign, state when division is allowed, choose a ratio to keep and check all the intersections.",
  codes:"0606 · 10.4 · Using trigonometric identities",
  homework:"Find the cosecant if cotangent is −12/5 in quadrant IV. Reduce ~4\\sec^2 A-5\\tan^2 A~ to a constant and one tangent term, with its restriction. Solve ~2-2\\sin^2 x=\\cos x~ on ~0\\le x\\le2\\pi~.",
  examples,notes:[
    ["Unit circle","For every real angle, ~\\sin^2 A+\\cos^2 A=1~."],
    ["Cosine divisor","Where ~\\cos A\\ne0~, ~1+\\tan^2 A=\\sec^2 A~."],
    ["Sine divisor","Where ~\\sin A\\ne0~, ~1+\\cot^2 A=\\operatorname{cosec}^2 A~."],
    ["Signs","A positive square gives two candidates. Check the quadrant."],
    ["Zero factor","Factor first. Keep every permitted angle from both factors."]
  ]
});
