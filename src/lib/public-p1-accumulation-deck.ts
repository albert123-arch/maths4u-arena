import {advancedLessons} from "./public-advanced-lessons";
import type {P1AccumulationModel} from "./public-p1-accumulation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1AccumulationModel>();
const initial="p1TwoConstants",turn="p1FixedTurn",pair="p1TwoLevels",parameter="p1IntegralParameter",rate="p1RateBalance";
const start=(...v:number[])=>[...v,0];


section("Keep a new constant at each step",undefined,9,[1,2,4],
  "Integrate a second derivative once to find the gradient and again to find the function. Keep the first arbitrary constant A when integrating a second time. It contributes ~Ax~. Introduce a separate constant B for the height. Differentiate twice to check the result.",
  ["Use two initial readings","If ~f''(x)=12x~, ~f'(0)=-2~ and ~f(0)=5~, first get ~f'(x)=6x^2+A~. The slope fixes ~A=-2~. Integrate again to get ~f(x)=2x^3-2x+B~. The starting height gives ~B=5~."]);
ask("Identify the two constants","A function satisfies ~f''(x)=6x~, ~f'(0)=2~ and ~f(0)=-3~. Give A and then B in ~f(x)=x^3+Ax+B~.",
  initial,start(0,7,-3),[2,-3],"Substitute zero into the gradient and the function separately.",
  "From ~f'(x)=3x^2+A~ we get ~A=f'(0)=2~.",
  "At zero the height is ~B=f(0)=-3~. Differentiating twice gives ~6x~ as required.","ordered");
ask("Read the slope and height at 2","Given ~y''=6x~, ~y'(0)=-1~ and ~y(0)=4~, find ~y'(2)~ and then ~y(2)~.",
  initial,start(4,4,4),[11,10],"Use one initial condition after each integration.",
  "The derivative is ~3x^2-1~, so ~y'(2)=12-1=11~.",
  "Integrating again gives ~y=x^3-x+4~. The height at 2 is ~8-2+4=10~.","ordered");
ask("Repair a missing term","A learner integrates ~f''(x)=6x~ to get ~f'(x)=3x^2+A~ and then writes ~f(x)=x^3+B~. Which term is missing from the general result?",
  initial,start(2,8,1),"~Ax~","Differentiate the final expression to see which part of the gradient disappears.",
  "The integral of the constant A with respect to x is ~Ax~ plus a constant.",
  "Thus ~f(x)=x^3+Ax+B~. Without ~Ax~ the derivative can only have ~A=0~.",
  ["~A~","~Ax~","~Ax^2~","~A/x~"]);
ask("Separate effects of the constants","For ~f(x)=x^3+Ax+B~, A increases by 2 and B stays fixed. Give the changes in ~f'(3)~ and ~f(3)~, in that order.",
  initial,start(6,5,2),[2,6],"Subtract the old function and its derivative from the new ones.",
  "The gradient ~3x^2+A~ increases by 2 at every input.",
  "The change in height is ~2x~, so at 3 the height increases by 6.","ordered");
ask("Start away from zero","For ~f''(x)=6x~, the conditions are ~f'(1)=0~ and ~f(0)=2~. Give ~f(-2)~.",
  initial,start(-4,2,2),0,"The gradient condition is at 1 while the height condition is at zero.",
  "From ~3(1)^2+A=0~, get ~A=-3~. Thus ~f=x^3-3x+B~ and ~B=2~.",
  "At ~-2~, the height is ~-8+6+2=0~.");

section("Translate a stationary point into two conditions",undefined,10,[6,7,9],
  "A stationary point ~(h,k)~ gives ~f'(h)=0~ and ~f(h)=k~. Use the first equation after one integration, then use the second after integrating again. If the second derivative is zero at the point, use the signs of the first derivative to decide whether the curve turns.",
  ["A stationary maximum","Suppose ~f''(x)=-4~ and the curve is stationary at ~(3,7)~. From ~f'(x)=-4x+A~, the zero gradient fixes ~A=12~. Then ~f=-2x^2+12x+B~. Substitution gives ~7=18+B~, so ~B=-11~. The negative second derivative confirms a maximum."]);
ask("Use a stationary minimum","If ~f''(x)=6x~ and ~(1,4)~ is a stationary point, give A and then B in ~f(x)=x^3+Ax+B~.",
  turn,start(2,1,4),[-3,6],"The gradient at 1 is zero while the height is 4.",
  "First ~f'=3x^2+A~, so ~3+A=0~ fixes ~A=-3~.",
  "The equation ~1-3+B=4~ gives ~B=6~. Since ~f''(1)=6>0~, this is a local minimum.","ordered");
ask("Stationary at a negative input","A curve has constant second derivative 4 and a stationary point at ~(-1,3)~. Find the coefficient of x and then the constant term in its quadratic equation.",
  turn,start(-2,2,3),[4,5],"Retain the sign of the stationary input.",
  "From ~f'=4x+A~ we get ~-4+A=0~, so ~A=4~.",
  "The curve is ~2x^2+4x+B~. At ~-1~, ~2-4+B=3~ gives ~B=5~.","ordered");
ask("Classify a fitted curve","Given ~f''=-2~ with a stationary point at ~(2,5)~, select every correct statement.",
  turn,start(4,3,5),"~f'(x)=4-2x~|~f(0)=1~|The stationary point is a maximum.",
  "Find the gradient and the full function. Check the sign of the given second derivative.",
  "From ~f'(2)=0~ obtain ~f'=4-2x~. Hence ~f=4x-x^2+B~ and ~5=8-4+B~ gives ~B=1~.",
  "The curve opens downwards because ~f''=-2<0~. The point is a maximum.",
  ["~f'(x)=4-2x~","~f(0)=1~","The stationary point is a maximum.","The height at zero is 5."]);
ask("When the second derivative vanishes","Suppose ~f''(x)=12x^2~ and the curve is stationary at ~(0,-2)~. What happens there?",
  turn,start(0,4,-2),"The first derivative changes from negative to positive.","Find the sign of the first derivative on each side of zero.",
  "The gradient is ~4x^3+A~ and ~A=0~. A second integration gives ~f=x^4-2~.",
  "Although ~f''(0)=0~, the gradient is negative to the left and positive to the right. The point is a minimum.",
  ["The first derivative is positive on both sides.","The first derivative changes from negative to positive.","The point is a maximum.","The graph is a straight line."]);
ask("Locate a second stationary point","A curve with ~f''=6x-6~ is stationary at ~(2,1)~. Find the other stationary point, giving the input first.",
  turn,start(0,5,1),[0,5],"Use the first stationary condition to find the gradient on the entire curve.",
  "From ~f'=3x^2-6x+A~ and ~f'(2)=0~, get ~A=0~. The roots of ~3x(x-2)=0~ are 0 and 2.",
  "Now ~f=x^3-3x^2+B~. From ~1=8-12+B~ we get ~B=5~. The other point is ~(0,5)~.","ordered");

section("Use two heights instead of a slope",undefined,11,[11,12,14,15],
  "Sometimes neither condition specifies a gradient. Integrate twice to obtain ~f(x)=F(x)+Ax+B~ with a known F. Substitute the two points to form simultaneous equations. Subtraction removes B. Distinct inputs let you solve for A.",
  ["Two heights determine the line term","For ~f''=2~ we have ~f=x^2+Ax+B~. Through ~(1,5)~ and ~(3,15)~, the equations are ~A+B=4~ and ~3A+B=6~. Subtraction gives ~2A=2~. Hence ~A=1~ and ~B=3~. Both points satisfy ~x^2+x+3~."]);
ask("Use both point equations","The second derivative is ~6x~. The curve passes through ~(-1,2)~ and ~(2,5)~. Give A and B in ~f(x)=x^3+Ax+B~, in that order.",
  pair,start(4,1,5),[-2,1],"Subtract the cubic part at each input.",
  "The two equations are ~-A+B=3~ and ~2A+B=-3~.",
  "Subtracting gives ~3A=-6~, so ~A=-2~ and ~B=1~.","ordered");
ask("Recover a missing slope","A function satisfies ~f''=4~, ~f(0)=1~ and ~f(2)=5~. Find ~f'(1)~.",
  pair,start(2,2,5),2,"Use the heights to determine the linear part before differentiating.",
  "The function is ~2x^2+Ax+B~. The first point gives ~B=1~ and the second gives ~8+2A+1=5~, so ~A=-2~.",
  "The derivative is ~4x-2~, giving ~f'(1)=2~.");
ask("Opposite inputs","The curve with ~f''=-2~ contains ~(-1,0)~ and ~(1,4)~. Find the coordinates of its maximum, x first.",
  pair,start(2,3,4),[1,4],"The square term is the same at both specified inputs.",
  "In ~f=-x^2+Ax+B~, substitution gives ~-A+B=1~ and ~A+B=5~. Thus ~A=2~, ~B=3~.",
  "The derivative ~-2x+2~ vanishes at 1. The second derivative is negative, so ~(1,4)~ is the maximum.","ordered");
ask("An even power with unequal heights","Given ~f''=12x^2~, ~f(-1)=1~ and ~f(1)=7~, give the slope ~f'(1)~ and height ~f(0)~ in that order.",
  pair,start(2,4,7),[7,3],"Use the two heights to find the linear term and constant independently.",
  "Write ~f=x^4+Ax+B~. From ~-A+B=0~ and ~A+B=6~ we obtain ~A=B=3~.",
  "The derivative is ~4x^3+3~, giving 7 at 1. The height at zero is ~B=3~.","ordered");
ask("Two points and a new height","A curve satisfies ~f''=6x-6~, ~f(1)=0~ and ~f(3)=6~. Find ~f(2)~.",
  pair,start(4,5,6),0,"Use the cubic and quadratic terms before solving for A and B.",
  "From ~f=x^3-3x^2+Ax+B~ obtain ~A+B=2~ and ~3A+B=6~. Thus ~A=2~ and ~B=0~.",
  "Substitution gives ~f(2)=8-12+4=0~.");

section("Find a parameter from an integral",undefined,11,[16,17,19,20],
  "Treat a parameter as a constant while integrating with respect to x. Evaluate at both bounds, then solve the resulting equation. If the coefficient of the parameter cancels, the condition can be true for every value or impossible for every value.",
  ["Fix an integral total","Suppose ~\\int_0^2(kx+5)\\,dx=16~. The integral is ~[kx^2/2+5x]_0^2=2k+10~. Thus ~2k=6~ and ~k=3~. Substitution gives ~6+10=16~."]);
ask("A parameter in the gradient term","Find k if ~\\int_0^2(kx+2)\\,dx=10~.",
  parameter,start(0,1,10),3,"Separate the part containing k from the fixed part.",
  "The integral equals ~[kx^2/2+2x]_0^2=2k+4~.",
  "Set ~2k+4=10~. Hence ~2k=6~ and ~k=3~.");
ask("Keep the lower limit","Find k if ~\\int_1^3(3x^2+k)\\,dx=20~.",
  parameter,start(0,2,20),-3,"The constant contributes k times the length of the interval.",
  "The endpoint difference is ~(27+3k)-(1+k)=26+2k~.",
  "Solve ~26+2k=20~ to get ~k=-3~. The fixed part alone exceeds the target.");
ask("Recover the full multiplier","Suppose ~\\int_0^1 k(2x+1)^2\\,dx=13~. Find k.",
  parameter,start(1,3,13),3,"The inside slope must appear in the denominator.",
  "Integrating gives ~[k(2x+1)^3/6]_0^1=k(27-1)/6=13k/3~.",
  "The target equation ~13k/3=13~ gives ~k=3~.");
ask("A target that leaves k free","How many real values of k satisfy ~\\int_{-2}^2(kx+3)\\,dx=12~?",
  parameter,start(2,4,12),"Every real value of k.","The term containing x is odd. Check it at both limits.",
  "The primitive ~kx^2/2~ has equal values at the two bounds, so that term contributes zero.",
  "The remaining integral of 3 is ~3(4)=12~. The equation holds for every real k.",
  ["No values.","Only zero.","Only 3.","Every real value of k."]);
ask("Test an incompatible condition","Which conclusion follows from ~\\int_{-2}^2(kx+3)\\,dx=13~?",
  parameter,start(-1,4,13),"No real k works.","Simplify the equation fully before attempting division.",
  "The integral is ~[kx^2/2+3x]_{-2}^2=(2k+6)-(2k-6)=12~.",
  "The equation reduces to ~12=13~, so no value of k works.",
  ["No real k works.","Every real k works.","Only k = 1 works.","Only k = 13 works."]);

section("Accumulate gains and losses",undefined,13,[21,22,24,27],
  "If ~R(t)~ is the signed rate of change of an amount Q, then ~Q(t)=Q(0)+\\int_0^t R(u)\\,du~. A negative rate reduces the amount. For separate totals, split at sign changes and express each loss as a positive magnitude. For a greatest or least amount, check the endpoints as well as interior zeros of the rate.",
  ["A simple balance","A store starts with 12 litres. Its rate in litres per minute is ~4-2t~ for four minutes. By minute 2 it has gained ~[4t-t^2]_0^2=4~ litres. Over the next two minutes it loses 4 litres. The final amount is 12 litres, while the sum of gains and losses is 8 litres."]);
ask("Add the start to the change","A store starts with 10 litres and has net rate ~6-2t~ litres per minute. For the first four minutes give the net change and then the amount at the end, both in litres.",
  rate,start(8,1,10),[8,18],"The integral measures change. Add the initial 10 only after evaluating it.",
  "The net change is ~[6t-t^2]_0^4=24-16=8~ litres.",
  "The final amount is ~10+8=18~ litres.","ordered");
ask("An interior maximum","A store begins with 8 litres and has net rate ~6-2t~ litres per minute for six minutes. Give the time of maximum amount in minutes and the maximum amount in litres, in that order.",
  rate,start(6,1,8),[3,17],"A change from positive to negative rate produces a maximum.",
  "The rate vanishes at 3. It is positive before 3 and negative after, so the maximum occurs at 3 minutes.",
  "The amount is ~8+6(3)-3^2=17~ litres. Both endpoints have 8 litres.","ordered");
ask("A negative start to the rate","A tank holds 12 litres at time zero and has net rate ~2t-4~ litres per minute. Find the minimum amount during the first five minutes.",
  rate,start(4,2,12),8,"Locate the change from loss to gain.",
  "The rate changes from negative to positive at 2 minutes. The minimum occurs there.",
  "The amount at 2 is ~12+[t^2-4t]_0^2=12+4-8=8~ litres.");
ask("Count gains and losses separately","For the rate ~6-2t~ units per hour from 0 to 5 hours, find the total gain while the rate is positive and then the magnitude of the loss while it is negative.",
  rate,start(10,1,10),[9,4],"Split at the zero of the rate. Report both sizes as positive numbers.",
  "The rate changes sign at 3. The gain is ~[6t-t^2]_0^3=9~ units.",
  "The change from 3 to 5 is ~[6t-t^2]_3^5=5-9=-4~, so the loss has magnitude 4 units.","ordered");
ask("Two changes of direction","An amount starts at 6 and changes at rate ~t^2-6t+8~ units per hour. Which open intervals in the first six hours have a positive rate throughout? Select all that apply.",
  rate,start(12,3,6),"~0<t<2~|~4<t<6~","Factor the rate and test the sign on each side of its roots.",
  "The rate is ~(t-2)(t-4)~. The roots are 2 and 4.",
  "Both factors are negative before 2 and both are positive after 4. Their signs differ between the roots.",
  ["~0<t<2~","~2<t<4~","~4<t<6~","~1<t<5~"]);
ask("A return to the same amount","The initial amount is 9 units and the rate is ~3-t~ units per second for ~0\\le t\\le6~. At what positive time, in seconds, is the amount back to 9?",
  rate,start(12,4,9),6,"Set the net change to zero. Zero rate describes a different event.",
  "The net change is ~3t-t^2/2~. Set ~t(3-t/2)=0~.",
  "The initial time is 0. The positive solution is 6 seconds.");
ask("A global check over six hours","An amount begins at 6 units. Its rate is ~t^2-6t+8~ units per hour. Give the greatest amount during the first six hours and the time in hours at which it occurs, in that order.",
  rate,start(12,3,6),[18,6],"Check the two endpoints and both zeros of the rate.",
  "The amount is ~6+t^3/3-3t^2+8t~. Candidates are ~t=0,2,4,6~ since the rate factors as ~(t-2)(t-4)~.",
  "The amounts are ~6,38/3,34/3,18~ respectively. The largest is 18 at 6 hours.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Check how many conditions you have, which quantity each one describes and whether the final answer represents a change or a value.",
  ["Different conditions at different inputs","For ~y''=8~, ~y'(1)=3~ and ~y(0)=2~, the first integral is ~y'=8x+A~. Hence ~3=8+A~ and ~A=-5~. The second integral is ~y=4x^2-5x+B~. At zero ~B=2~, giving ~y(2)=8~."]);
ask("Match a root integral","Find k if ~\\int_1^4 k/\\sqrt x\\,dx=9~.",
  parameter,start(4,5,9),"9/2","A square root in the denominator gives exponent minus one half.",
  "The integral is ~[2k\\sqrt x]_1^4=4k-2k=2k~.",
  "Solve ~2k=9~ to get ~k=9/2~.");
ask("Get the initial data from a stationary point","A curve has ~f''=6x~ and is stationary at ~(1,-2)~. Find its slope at zero and then its height at zero.",
  turn,start(0,1,-2),[-3,0],"The stationary point tells you the slope and value at 1.",
  "The derivative is ~3x^2+A~, giving ~A=-3~. Hence ~f=x^3-3x+B~.",
  "At 1, ~-2=1-3+B~ so ~B=0~. At zero the slope is ~-3~ and the height is 0.","ordered");
ask("Finish with a balance","A reservoir starts with 15 litres and has signed net rate ~2t-4~ litres per minute. Give the net change and the final amount after three minutes, in litres, in that order.",
  rate,start(6,2,15),[-3,12],"The rate has become positive by the end. Count the earlier negative contribution too.",
  "The net change is ~[t^2-4t]_0^3=9-12=-3~ litres.",
  "The final amount is ~15-3=12~ litres.","ordered");

export const p1AccumulationDeck=assemble(advancedLessons.find(l=>l.id==="p1Accumulation")!,groups,cards,{model:initial,seed:start(2,6,2)},{
  hook:"Two curves have the same second derivative at every input. Which measurements would distinguish them?",
  objective:"Use independent conditions after two integrations, solve for a parameter under an integral and interpret accumulated change.",
  success:"I can check the original derivative and both data values, detect a parameter that cancels and distinguish a final amount from its change.",
  codes:"9709 P1 · 1.8 Integration · Constants and accumulation",
  homework:"Find f when ~f''=6x~, ~f'(2)=1~ and ~f(1)=4~. Find k if ~\\int_0^3(kx+1)\\,dx=12~. Starting at 7 litres, a rate of ~8-2t~ litres per minute acts for six minutes. Find the maximum and final amounts.",
  examples,notes:[
    ["First integral","After integrating the second derivative, use a slope condition if available."],
    ["Second integral","The first constant contributes ~Ax~. Include another constant B."],
    ["Two heights","Subtract the equations to remove B."],
    ["Parameter","Evaluate the integral before solving. Check whether the parameter cancels."],
    ["Amount","Add the signed integral of the rate to the initial value. Compare all candidates for an extreme."]
  ]
});
