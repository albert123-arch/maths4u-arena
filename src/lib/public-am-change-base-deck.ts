import {additionalLessons} from "./public-additional-lessons";
import type {AmChangeBaseModel} from "./public-am-change-base-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmChangeBaseModel>();
const ratio="amBaseRatio",powers="amBasePowers",chain="amLogChain",equation="amSharedEquation";
const calc=(a:number,x:number,key=0,places=2)=>[a,x,key,places];
const grid=(b:number,p:number,q:number)=>[b,p,q,0];
const link=(a:number,b:number,c:number,reverse=0)=>[a,b,c,reverse];
const mix=(b:number,p:number,sub:number,target:number,w=0)=>[b,p,sub,target,w];

section("Build the quotient",undefined,8,[1,3,4],
  "A logarithm asks for a power. Change the calculator base by taking the same logarithm on both sides of a power equation. The argument goes on top and the original base goes underneath.",
  ["Derive the formula","Let ~t=\\log_a x~, so ~a^t=x~. Taking logs to base c gives ~t\\log_c a=\\log_c x~ by the power law. Divide to get ~\\log_a x=\\frac{\\log_c x}{\\log_c a}~. Both bases must be positive and different from 1, and ~x>0~. For example, ~\\log_5 8=\\ln 8/\\ln 5~."]);
ask("Put the correct value on top","If ~3^t=14~, which calculation gives ~t~ using natural logarithms?",ratio,calc(3,14),"~\\ln 14/\\ln 3~",
  "Take ln on both sides, then use the power law.","The equation gives ~t\\ln 3=\\ln 14~. The coefficient of t is ~\\ln 3~.",
  "Divide by this coefficient to obtain ~t=\\ln 14/\\ln 3~.",
  ["~\\ln 3/\\ln 14~","~\\ln 14/\\ln 3~","~\\ln(14/3)~","~\\ln 14-\\ln 3~"]);
ask("Use one calculator base","Which two expressions equal ~\\log_7 3~? Here ~\\lg~ means base 10.",ratio,calc(7,3,1),"~\\lg 3/\\lg 7~|~\\ln 3/\\ln 7~",
  "The two logarithms in the quotient must use the same base.","Using base 10 gives ~\\lg 3/\\lg 7~. Using base e gives ~\\ln 3/\\ln 7~.",
  "The two quotients are equal. Mixing the keys breaks the common factor that cancels.",
  ["~\\lg 3/\\lg 7~","~\\ln 7/\\ln 3~","~\\ln 3/\\ln 7~","~\\ln 3/\\lg 7~"]);
ask("Why exclude one?","A student writes ~\\log_1 6=\\ln 6/\\ln 1~. What prevents this calculation?",ratio,calc(1,6),"The denominator is zero.",
  "Which power of e equals 1?","Since ~e^0=1~, we have ~\\ln 1=0~. The proposed quotient divides by zero.",
  "Base 1 is invalid. Every power of 1 is 1, so no real exponent could give 6.",
  ["The numerator is zero.","The denominator is zero.","The argument must be smaller than the base.","The quotient must be negative."]);
ask("Switch to a smaller base","To calculate ~\\log_2 9~, replace both natural logarithms by logarithms to base ~1/2~. What changes?",ratio,calc(2,9),"Both signs change and the ratio stays fixed.",
  "Switch between ln and Base ½ in the model. Compare the two bars separately.","Both 9 and 2 exceed 1. Their natural logarithms are positive. With base ~1/2~ each requires a negative power.",
  "Both values have been scaled by the same negative number. Their ratio stays fixed.",
  ["Only the numerator changes sign.","The quotient becomes negative.","Both signs change and the ratio stays fixed.","The two logarithms are unchanged."]);
ask("Zero in the right place","Find ~\\log_{0.25}1~ using a quotient of natural logarithms.",ratio,calc(0.25,1),0,
  "The argument is 1 and the base is a positive fraction.","The numerator is ~\\ln 1=0~ and the denominator is ~\\ln(0.25)<0~.",
  "The quotient is zero. This agrees with ~(0.25)^0=1~.");

section("Use a calculator with care",undefined,11,[6,7,9,11],
  "First estimate the size and sign of the exponent. Enter the entire quotient into the calculator. Keep full precision until you reach the final answer.",
  ["Read the size before the digits","For ~\\log_3 20~, use ~3^2=9~ and ~3^3=27~. The answer lies between 2 and 3. A single calculation gives ~\\ln 20/\\ln 3\\approx2.726833~. To three decimal places this is 2.727."]);
ask("Trap an exponent","Between which consecutive integers does ~\\log_3 70~ lie? Enter the smaller integer first.",ratio,calc(3,70),[3,4],
  "List successive powers of 3 until one lies above 70.","We have ~3^3=27~ and ~3^4=81~. Hence ~3^3<70<3^4~.",
  "The exponential is increasing, so ~3<\\log_3 70<4~.","ordered");
ask("Calculate in one line","Evaluate ~\\log_2 11~ to three decimal places using the full calculator values.",ratio,calc(2,11),"3.459",
  "Check that the answer lies between 3 and 4. Keep the denominator at full precision.","The quotient is ~\\ln 11/\\ln 2\\approx3.45943162~.",
  "The fourth decimal digit is 4. The required value is 3.459.","precision");
ask("Measure a rounding error","A student replaces ~\\ln 11~ and ~\\ln 2~ by 2.40 and 0.69 before dividing. How much larger is this approximation than ~\\log_2 11~? Give the difference to three decimal places.",ratio,calc(2,11),"0.019",
  "Subtract the full-precision quotient from the student's quotient.","The rounded inputs give ~2.40/0.69\\approx3.47826087~. The full quotient is approximately 3.45943162.",
  "The difference is approximately 0.01882925, which rounds to 0.019.","precision");
ask("A negative result","Evaluate ~\\log_{1/2}10~ to three decimal places.",ratio,calc(0.5,10,1),"-3.322",
  "A negative exponent is needed to make a number greater than 1 from one half.","Use ~\\lg 10/\\lg(0.5)=1/\\lg(0.5)\\approx-3.32192809~.",
  "The required answer is −3.322. The negative sign comes from the denominator.","precision");
ask("Keep the final zero","Evaluate ~\\log_5 14~ to three decimal places.",ratio,calc(5,14),"1.640",
  "Give all three digits after the decimal point, even if the last one is zero.","A single division gives ~\\ln 14/\\ln 5\\approx1.63973851~.",
  "Rounding carries across the 9, giving 1.640 to three decimal places.","precision");
ask("Two negative logarithms","Evaluate ~\\log_{1/4}(1/2)~ exactly.",ratio,calc(0.25,0.5,2),"1/2",
  "Change to base 2 so that both logarithms become integers.","The numerator is ~\\log_2(1/2)=-1~ and the denominator is ~\\log_2(1/4)=-2~.",
  "The ratio is ~(-1)/(-2)=1/2~. Check that the square root of one quarter is one half.");

section("Find a shared base",undefined,11,[12,13,15,16],
  "When the base and the argument are powers of one number, the logarithm is a ratio of exponents. In the grid, the horizontal coordinate is the base exponent and the vertical coordinate is the argument exponent.",
  ["Read the slope","For ~\\log_{25}125~, use ~25=5^2~ and ~125=5^3~. The required exponent t satisfies ~2t=3~, so ~t=3/2~. On the grid the point ~(2,3)~ gives a rise of 3 and a run of 2. In general ~\\log_{b^p}(b^q)=q/p~ when ~p\\ne0~ and b is an allowed base."]);
ask("Read a rise of three","Use a shared base of 2 to evaluate ~\\log_4 8~ exactly.",powers,grid(2,2,3),"3/2",
  "Put the exponent of 8 over the exponent of 4.","The base equals ~2^2~ and the argument equals ~2^3~. The exponent satisfies ~2t=3~.",
  "Therefore ~\\log_4 8=3/2~. The point on the grid is ~(2,3)~.");
ask("Interchange the roles","Evaluate ~\\log_{27}9~ exactly.",powers,grid(3,3,2),"2/3",
  "Both numbers are integer powers of 3.","Write the quotient as ~\\log_3 9/\\log_3 27=2/3~.",
  "Check that ~27^{2/3}=(\\sqrt[3]{27})^2=9~.");
ask("A negative run","Find ~\\log_{1/9}27~ exactly.",powers,grid(3,-2,3),"-3/2",
  "One ninth is a negative power of 3.","We have ~1/9=3^{-2}~ and ~27=3^3~. The exponent ratio is ~3/(-2)~.",
  "Thus the logarithm is ~-3/2~. Raising a base below 1 to a negative power gives an output above 1.");
ask("A negative rise","Find ~\\log_{16}(1/8)~ exactly.",powers,grid(2,4,-3),"-3/4",
  "Use powers of 2. Keep the argument exponent negative.","The coordinates of the grid point are ~(4,-3)~ since ~16=2^4~ and ~1/8=2^{-3}~.",
  "The rise divided by the run is ~-3/4~.");
ask("Compare two slopes","Which is larger, ~\\log_4 8~ or ~\\log_8 16~?",powers,grid(2,3,4),"~\\log_4 8~",
  "Use the grid points (2, 3) and (3, 4). A larger argument alone need not mean a larger logarithm.","With base 2, the two ratios are ~3/2~ and ~4/3~.",
  "Compare ~9/6~ and ~8/6~. The first logarithm is larger.",
  ["~\\log_4 8~","~\\log_8 16~","They are equal."]);
section("Connect successive bases",undefined,10,[17,19,20],
  "Write each factor as a quotient using one calculator base. Cancel only matching non-zero factors. Check the bases before using a reciprocal.",
  ["Why a chain works","Suppose ~a,b>0~ with neither equal to 1 and ~c>0~. Then ~\\log_a b\\times\\log_b c=\\frac{\\ln b}{\\ln a}\\times\\frac{\\ln c}{\\ln b}=\\log_a c~. Setting ~c=a~ gives the reciprocal identity ~\\log_a b\\times\\log_b a=1~."]);
ask("A return journey","If ~\\log_3 7=m~, which expression equals ~\\log_7 3~?",chain,link(3,7,3),"~1/m~",
  "Write both logarithms using ln. Look at the order of the numerator and denominator.","We have ~m=\\ln 7/\\ln 3~. Reversing the two numbers gives ~\\ln 3/\\ln 7~.",
  "This is ~1/m~. The product of the two logarithms equals 1.",
  ["~-m~","~1/m~","~m-1~","~1-m~"]);
ask("Skip the middle calculation","Evaluate ~\\log_2 5\\times\\log_5 16~ without using decimals.",chain,link(2,5,16),4,
  "The first argument is the second base.","Using natural logs, the matching factors ~\\ln 5~ cancel, leaving ~\\ln 16/\\ln 2~.",
  "This is ~\\log_2 16=4~.");
ask("Choose the chain","Which product is guaranteed to equal ~\\log_3 8~ by cancelling a matching numerator and denominator?",chain,link(3,5,8),"~\\log_3 5\\times\\log_5 8~",
  "Trace a route from 3 to 5, then from 5 to 8. Check which number is written as the base.","The two factors must place ~\\ln 5~ once above and once below a fraction bar.",
  "Use ~\\log_3 5\\times\\log_5 8~. Reversing the second factor puts ~\\ln 5~ on top twice.",
  ["~\\log_3 5\\times\\log_8 5~","~\\log_3 5\\times\\log_5 8~","~\\log_5 3\\times\\log_5 8~","~\\log_5 3\\times\\log_8 5~"]);
ask("A three-stage route","Find the exact value of ~\\log_2 3\\times\\log_3 5\\times\\log_5 8~. The model shows the resulting two stages after the first cancellation.",chain,link(2,5,8),3,
  "Simplify the first two factors before using the third.","The first two factors simplify to ~\\log_2 5~. Multiply by ~\\log_5 8~ to get ~\\log_2 8~.",
  "Since ~2^3=8~, the value is 3.");
ask("Combine with a product law","If ~m=\\log_2 3~, express ~\\log_6 3~ in terms of m.",ratio,calc(6,3,2),"~m/(1+m)~",
  "Change to base 2. Split the logarithm of 6 into two terms.","Write ~\\log_6 3=\\log_2 3/\\log_2 6~. The denominator is ~\\log_2 2+\\log_2 3=1+m~.",
  "The numerator is m, so the result is ~m/(1+m)~.",
  ["~m/2~","~1/(1+m)~","~m/(1+m)~","~(1+m)/m~"]);

section("Turn two bases into one variable",undefined,12,[22,23,25,27],
  "Use a shared base to make both logarithms multiples of the same unknown. The horizontal axis of the experiment represents the logarithm w. Convert back to the original input x at the end.",
  ["From the line back to x","Solve ~\\log_5 x+\\log_{25}x=3~ with ~x>0~. Let ~w=\\log_5 x~. Since ~\\log_5 25=2~, the second term is ~w/2~. Then ~w+w/2=3~, so ~w=2~. The required input is ~x=5^2=25~. Check that the two logarithms are 2 and 1."]);
ask("Recover the original input","Solve ~\\log_2 x+\\log_4 x=3~. Enter x.",equation,mix(2,2,0,3),4,
  "Let ~w=\\log_2 x~. The second term is half of w.","As ~4=2^2~, the equation becomes ~w+w/2=3~. Thus ~w=2~.",
  "Convert back to ~x=2^2=4~. Check that ~\\log_2 4+\\log_4 4=2+1=3~.");
ask("Subtract the second term","Solve ~\\log_3 x-\\log_9 x=1~ for ~x>0~.",equation,mix(3,2,1,1),9,
  "Use base 3 to express the second term.","With ~w=\\log_3 x~, the difference becomes ~w-w/2=1~. This gives ~w=2~.",
  "So ~x=3^2=9~. The two terms are 2 and 1, giving a difference of 1.");
ask("A cube as the second base","Find x if ~\\log_2 x+\\log_8 x=4~.",equation,mix(2,3,0,4),8,
  "The base 8 is the third power of 2.","Let ~w=\\log_2 x~. Then ~\\log_8 x=w/3~, so ~4w/3=4~ and ~w=3~.",
  "The input is ~x=2^3=8~. The logarithms add to ~3+1=4~.");
ask("Subtract a negative multiple","Solve ~\\log_2 x-\\log_{1/2}x=4~.",equation,mix(2,-1,1,4),4,
  "What is the value of ~\\log_2(1/2)~?","Let ~w=\\log_2 x~. The second term is ~w/(-1)=-w~. Hence ~w-(-w)=4~.",
  "It follows that ~w=2~, giving ~x=4~. The original difference is ~2-(-2)=4~.");
ask("When the two lines coincide","Which real inputs solve ~\\log_3 x+\\log_{1/3}x=0~?",equation,mix(3,-1,0,0,1),"All ~x>0~",
  "Try several values of w. Check the common domain even when cancellation removes the variable.","Let ~w=\\log_3 x~. Since ~\\log_{1/3}x=-w~, the sum is always zero wherever it is defined.",
  "The two logarithms both require ~x>0~. Every positive input works, including 1.",
  ["Only ~x=1~","All real numbers","All ~x>0~","No real inputs"]);
ask("A fractional exponent at the crossing","Solve ~\\log_4 x+\\log_{16}x=3/4~ exactly.",equation,mix(4,2,0,0.75),2,
  "Let ~w=\\log_4 x~ and keep the fractional target.","Since ~16=4^2~, we have ~w+w/2=3/4~. Multiply by 4 to obtain ~6w=3~, so ~w=1/2~.",
  "The input is ~x=4^{1/2}=2~. Its two logarithms are ~1/2~ and ~1/4~.");

section("Exit check",undefined,8,[28,29,30],
  "Choose a shared base, an exact power or a calculator quotient. Check the sign, then substitute the final result when you solve an equation.",
  ["A quick reversal check","For ~\\log_{1/3}81~, write the base as ~3^{-1}~ and the argument as ~3^4~. The ratio of exponents is ~4/(-1)=-4~. Indeed ~(1/3)^{-4}=81~."]);
ask("Exit · compare exponents","Find ~\\log_{1/4}16~ exactly.",powers,grid(2,-2,4),-2,
  "Both numbers can be written as powers of 2.","Since ~1/4=2^{-2}~ and ~16=2^4~, the quotient of exponents is ~4/(-2)~.",
  "Thus the logarithm is −2. Check that ~(1/4)^{-2}=16~.");
ask("Exit · a ratio of natural logs","Evaluate ~\\ln 20/\\ln 5~ to four decimal places.",ratio,calc(5,20),"1.8614",
  "This is a logarithm to base 5. Its value lies between 1 and 2.","Compute the full quotient to get approximately 1.861353116.",
  "The fifth decimal digit is 5, so the value to four decimal places is 1.8614.","precision");
ask("Exit · a positive fraction","Solve ~\\log_3 x+\\log_{27}x=-4~. Give x as an exact fraction.",equation,mix(3,3,0,-4),"1/27",
  "A negative logarithm is compatible with a positive input below 1.","With ~w=\\log_3 x~, we have ~w+w/3=-4~. Thus ~w=-3~.",
  "Convert back to ~x=3^{-3}=1/27~. The original terms are −3 and −1, which add to −4.");

export const amChangeBaseDeck=assemble(additionalLessons[10],groups,cards,{model:ratio,seed:calc(3,14)},{
  hook:"Two calculators use different logarithm keys. Can both give the same exponent when the required base is 3?",
  objective:"Derive and apply the change-of-base formula. Use a shared base to simplify expressions and solve equations involving logarithms.",
  success:"I can justify the order of a logarithm quotient, recognise reciprocal pairs and convert a logarithm back to its original input.",
  codes:"0606 · 6.2 · Change of base",
  homework:"Choose two different positive bases other than 1. Give a pair of reciprocal logarithms and verify their product. Then design an equation with two different bases whose solution is a positive fraction.",
  examples,notes:[
    ["Change of base","For ~x>0~ and valid bases a and c, ~\\log_a x=\\frac{\\log_c x}{\\log_c a}~. A base is positive and different from 1."],
    ["Exact powers","For a valid base b and ~p\\ne0~, ~\\log_{b^p}(b^q)=q/p~. The exponent in the denominator belongs to the original base."],
    ["Chains","For valid bases a and b and positive c, ~\\log_a b\\times\\log_b c=\\log_a c~. For ~c=a~ the product is 1."],
    ["Equations","Set ~w=\\log_b x~. Then ~\\log_{b^p} x=w/p~ for non-zero p. After solving for w, recover ~x=b^w~."],
    ["Calculator accuracy","Use one key for both logarithms. Keep full input values and round the final result only."]
  ]
});
