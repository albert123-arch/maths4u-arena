import {additionalLessons} from "./public-additional-lessons";
import type {AmKnownFactorsModel} from "./public-am-known-factors-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmKnownFactorsModel>();
const input="amFactorInput",shift="amFactorShift",slope="amFactorSlope",fraction="amFactorFraction",pair="amPairKnown";
const bracket=(a:number,b:number,c:number,d:number,m:number,n:number)=>[a,b,c,d,m,n,0];
const constant=(a:number,b:number,c:number,r:number,k=0)=>[a,b,c,r,k,0];
const missing=(a:number,b:number,c:number,power:number,r:number,k=0)=>[a,b,c,power,r,k,0];
const nonMonic=(a:number,b:number,c:number,power:number,m:number,n:number)=>[a,b,c,power,m,n,0,0];
const two=(a:number,b:number,r:number,s:number)=>[a,b,r,s,0,0];

section("Turn a bracket into an input",undefined,8,[1,3,4],
  "The factor theorem says that ~x-r~ divides a polynomial P exactly if and only if ~P(r)=0~. For ~mx+n~ with ~m\\ne0~, find ~r=-n/m~ first. The graph of the linear bracket shows which input to test. Only substitution into P tells you whether the proposed bracket is a factor.",
  ["Two separate zeros","Test ~2x-3~ in ~P(x)=2x^3-3x^2-8x+12~. The bracket vanishes at ~x=3/2~. Substitution gives ~P(3/2)=27/4-27/4-12+12=0~. Hence ~2x-3~ is a factor. Grouping confirms ~P(x)=(2x-3)(x^2-4)~."]);
ask("Name the test input","To test whether ~x+3~ is a factor of ~P(x)=x^3+4x^2-2x-15~, give the test input followed by the value of P there.",input,bracket(1,4,-2,-15,1,3),[-3,0],
  "Set the bracket equal to zero before substituting.","The equation ~x+3=0~ gives ~x=-3~. Now ~P(-3)=-27+36+6-15~.",
  "The total is zero. The input is ~-3~ and the output is 0, so ~x+3~ divides P exactly.","ordered");
ask("Reject an incorrect bracket","A proposed factor of ~P(x)=x^3-3x^2-4~ is ~x-2~. What value does P take at the zero of this bracket?",input,bracket(1,-3,0,-4,1,-2),-8,
  "The bracket supplies the input, even when the factor claim is false.","The zero of ~x-2~ is 2. Substitute to get ~P(2)=8-3(4)-4~.",
  "The result is ~-8~. A non-zero value rules out ~x-2~ as a factor.");
ask("Keep the denominator","For ~P(x)=2x^3-5x^2-4x+3~, test ~2x+1~. Enter the input and the exact value of P in that order.",input,bracket(2,-5,-4,3,2,1),["-1/2","7/2"],
  "Solve ~2x=-1~. Square and cube the entire signed fraction.","At ~x=-1/2~ the value is ~2(-1/8)-5(1/4)-4(-1/2)+3~.",
  "Adding ~-1/4-5/4+2+3~ gives ~7/2~. Hence the input is ~-1/2~ and ~2x+1~ fails the test.","ordered");
ask("Choose a valid proof","Which calculation proves that ~3x+2~ divides ~P(x)=3x^3+2x^2-3x-2~?",input,bracket(3,2,-3,-2,3,2),"~P(-2/3)=0~",
  "Several statements can be true. Choose the one about the required root of P.","Solving ~3x+2=0~ gives ~x=-2/3~. At that input ~P(-2/3)=-8/9+8/9+2-2=0~.",
  "That zero of P proves divisibility. The tests at 1 and ~-1~ concern other factors. Solving the linear bracket alone does not test P.",
  ["~P(1)=0~","~P(-2/3)=0~","~3(-2/3)+2=0~","~P(-1)=0~"]);
ask("Different divisors need different inputs","For ~P(x)=x^3-2x^2-5x+6~, you know ~P(1)=0~. Which listed bracket can you certify using this fact alone?",input,bracket(1,-2,-5,6,1,-1),"~x-1~",
  "Choose the bracket that vanishes at the stated input.","A zero at 1 gives the linear factor ~x-1~ directly.",
  "The other brackets would require tests at ~-1~, 2 or ~-3~. The given calculation tests none of these.",
  ["~x+1~","~x-2~","~x-1~","~x+3~"]);

section("Find an unknown constant",undefined,9,[6,7,9],
  "Write ~P(x)=B(x)+k~, where every coefficient in B is known. If ~x-r~ is a factor, then ~B(r)+k=0~. In the model, r stays fixed while k varies. The horizontal axis represents k and the vertical height is ~H=P(r)~. The intercept at ~H=0~ gives the required constant.",
  ["Read the intercept","Suppose ~x+1~ divides ~P(x)=x^3-2x^2+4x+k~. We need ~P(-1)=-1-2-4+k=0~, so ~k=7~. In the model ~H=k-7~ crosses the horizontal axis at 7. Check the original value ~-1-2-4+7=0~."]);
ask("Cancel the known height","Given that ~x-2~ is a factor of ~x^3+x^2-4x+k~, find k.",shift,constant(1,1,-4,2),-4,
  "At ~x=2~ calculate the sum of the three known terms first.","The condition is ~8+4-8+k=0~, or ~4+k=0~.",
  "Hence ~k=-4~. The completed polynomial gives ~8+4-8-4=0~ at 2.");
ask("Handle an odd power at a negative root","Find k if ~2x^3+x^2-3x+k~ is divisible by ~x+2~.",shift,constant(2,1,-3,-2),6,
  "The cube of ~-2~ is negative and its square is positive.","Use ~P(-2)=0~. This gives ~-16+4+6+k=0~, hence ~-6+k=0~.",
  "The missing constant is 6. Substitution gives ~-16+4+6+6=0~.");
ask("Complete a quadratic, then divide","The quadratic ~3x^2+2x+k~ has factor ~x+1~. Find k and then the other root. Enter them in order.",shift,constant(0,3,2,-1),[-1,"1/3"],
  "Use the known root first, then factor the completed quadratic.","At ~-1~ we get ~3-2+k=0~, so ~k=-1~.",
  "The completed expression is ~3x^2+2x-1=(x+1)(3x-1)~. The other root is ~1/3~.","ordered");
ask("Restore the polynomial before a second test","Given that ~x-3~ divides ~P(x)=x^3-4x^2+x+k~, find k and then ~P(-1)~. Give the answers in order.",shift,constant(1,-4,1,3),[6,0],
  "Use 3 to fix k. Use that same constant when testing the new input.","The first condition is ~27-36+3+k=0~, so ~k=6~.",
  "Now ~P(-1)=-1-4-1+6=0~. Both ~x-3~ and ~x+1~ divide the completed polynomial.","ordered");
ask("A factor through the origin","The graph of ~y=x^3+2x^2-8x+k~ must include the origin. Find k.",shift,constant(1,2,-8,0,4),0,
  "A point at the origin corresponds to the factor x.","At ~x=0~ all positive powers vanish, leaving the constant k. The required height is zero.",
  "Set ~k=0~. The polynomial becomes ~x(x^2+2x-8)~, displaying the factor x.");

section("Follow the coefficient of k",undefined,11,[11,12,14,15],
  "In a term ~kx^j~, the number multiplying k after substitution is ~r^j~. Separate that term from the known part. Solve the resulting linear equation only after checking whether the multiplier is zero. A horizontal line at height zero allows every k. A horizontal line away from zero rules out every k.",
  ["Compare two powers","At ~r=-2~, a term ~kx~ contributes ~-2k~ and a term ~kx^2~ contributes ~4k~. For ~P(x)=x^3+kx^2+x-2~ with factor ~x+2~, use ~-8+4k-2-2=0~. Hence ~4k=12~ and ~k=3~. Check ~P(-2)=-8+12-2-2=0~."]);
ask("Find the linear coefficient","The polynomial ~x^3-3x^2+kx+10~ has factor ~x-2~. Find k.",slope,missing(1,-3,10,1,2),-3,
  "At ~x=2~ the term ~kx~ contributes ~2k~.","The factor condition gives ~8-12+2k+10=0~, so ~2k+6=0~.",
  "It follows that ~k=-3~. With this coefficient ~P(2)=8-12-6+10=0~.");
ask("A square with a negative input","Suppose ~x+2~ divides ~2x^3+kx^2-3x-10~. Find k.",slope,missing(2,-3,-10,2,-2),5,
  "At ~x=-2~ the square multiplies k by 4.","Set ~-16+4k+6-10=0~. This reduces to ~4k-20=0~.",
  "Divide by 4 to get ~k=5~. The completed test gives ~-16+20+6-10=0~.");
ask("The leading coefficient","Find k so that ~kx^3-2x^2+3x-4~ has factor ~x-2~. Give the exact value.",slope,missing(-2,3,-4,3,2),"3/4",
  "Compute the multiplier of k using the cube of the required root.","At 2 the zero condition is ~8k-8+6-4=0~, so ~8k=6~.",
  "Hence ~k=6/8=3/4~. Substitution checks as ~6-8+6-4=0~.");
ask("A negative fractional coefficient","If ~x-2~ divides ~P(x)=x^3+x^2+kx-9~, what is k?",slope,missing(1,1,-9,1,2),"-3/2",
  "Leave the result as a fraction if the division is not exact in integers.","Evaluate ~P(2)=8+4+2k-9=3+2k~. The required height is zero.",
  "Solve ~2k=-3~ to get ~k=-3/2~. The term ~kx~ then contributes ~-3~ at 2.");
ask("When the test loses k","Which values of k make x a factor of ~P(x)=x^3-4x^2+kx~?",slope,missing(1,-4,0,1,0,2),"Every real k",
  "Look at what happens to ~kx~ at the origin.","At ~x=0~, ~P(0)=0+0+k(0)=0~ for every k. The resulting equation is ~0=0~.",
  "Indeed ~P(x)=x(x^2-4x+k)~. The factor x imposes no restriction on k.",["Only 0","Only 4","Every real k","No real k"]);
ask("An impossible demand","For which k does x divide ~x^3+kx^2+2x-3~?",slope,missing(1,2,-3,2,0,3),"No real k",
  "Substitute the zero of x and check which term survives.","At 0 the expression always equals ~-3~. The condition would be ~-3=0~.",
  "No real k works. Changing the coefficient of the square cannot move the y-intercept.",["Every real k","No real k","Only 3","Only −3"]);

section("Clear a fractional input",undefined,12,[17,18,19,21],
  "A linear factor is called monic when its leading coefficient is 1. For a non-monic factor ~mx+n~ use ~r=-n/m~. Substitute the fraction into every term, then multiply the whole equation by a common denominator. For a cubic, ~m^3~ always clears these fractions. A smaller common denominator may work.",
  ["Clear all four terms","If ~2x+1~ divides ~4x^3-2x^2+kx+3~, put ~x=-1/2~. The equation is ~-1/2-1/2-k/2+3=0~. Multiply by 2 to get ~-1-1-k+6=0~, so ~k=4~. Check ~-1/2-1/2-2+3=0~."]);
ask("The half in the linear term","The factor ~2x-1~ divides ~2x^3+3x^2+kx+4~. Find k.",fraction,nonMonic(2,3,4,1,2,-1),-10,
  "Use ~x=1/2~. Remember to multiply k by that input.","The test gives ~1/4+3/4+k/2+4=0~. Multiplying through by 8 gives ~2+6+4k+32=0~.",
  "Thus ~4k=-40~ and ~k=-10~. At ~1/2~ the value checks as ~1-5+4=0~.");
ask("Square the entire fraction","If ~2x+1~ divides ~4x^3+kx^2-x+2~, find k.",fraction,nonMonic(4,-1,2,2,2,1),-8,
  "The square of ~-1/2~ is ~1/4~.","Put ~x=-1/2~. This gives ~-1/2+k/4+1/2+2=0~. The two halves cancel.",
  "Multiply by 4 to get ~k+8=0~, so ~k=-8~. Its contribution ~-8/4=-2~ cancels the constant.");
ask("A constant at two thirds","For ~P(x)=3x^3+x^2-4x+k~, the bracket ~3x-2~ is a factor. Find k exactly.",fraction,nonMonic(3,1,-4,0,3,-2),"4/3",
  "Set ~x=2/3~. Collect the numerical terms before solving.","The equation is ~8/9+4/9-8/3+k=0~. Multiplying through by 9 gives ~8+4-24+9k=0~.",
  "Hence ~9k=12~ and ~k=4/3~. The known terms total ~-4/3~, confirming the cancellation.");
ask("A negative third cubed","Find k when ~3x+1~ is a factor of ~kx^3+x^2+2x+1~.",fraction,nonMonic(1,2,1,3,3,1),12,
  "Use ~(-1/3)^3=-1/27~ and clear every term by 27.","Multiplying ~-k/27+1/9-2/3+1=0~ by 27 gives ~-k+3-18+27=0~.",
  "Thus ~-k+12=0~ and ~k=12~. The four numerators sum to ~-12+3-18+27=0~.");
ask("Check the scale of the bracket","Suppose ~2x-3~ divides ~4x^3-5x^2+kx+3~. Explain whether using ~4x-6~ changes the required k. Enter the value of k.",fraction,nonMonic(4,-5,3,1,2,-3),"-7/2",
  "Compare the zeros of the two linear brackets. Enter the value of k.","Both brackets vanish at ~x=3/2~. The same condition ~27/2-45/4+3k/2+3=0~ applies to both.",
  "Multiply by 4 to get ~54-45+6k+12=0~. Thus ~k=-21/6=-7/2~. Doubling a bracket leaves its zero unchanged.");

section("Use two independent factor conditions",undefined,13,[22,23,26,27],
  "For ~P(x)=ax^3+bx^2+px+q~, each known root r gives a linear equation in the missing coefficients p and q. Write it as ~q=-rp-ar^3-br^2~. A second distinct root gives a line with a different gradient. Their intersection is the pair that makes both tests zero. Check both conditions in the completed polynomial.",
  ["Read the intersection","Suppose ~P(x)=x^3+px+q~ has factors ~x+2~ and ~x-1~. The two tests give ~-2p+q=8~ and ~p+q=-1~. Subtract to get ~3p=-9~, so ~p=-3~ and ~q=2~. The lines meet at ~(-3,2)~. The two checks are ~-8+6+2=0~ and ~1-3+2=0~."]);
ask("Subtract two conditions","For ~P(x)=x^3-2x^2+px+q~, both ~x-1~ and ~x-3~ are factors. Give p and q in order.",pair,two(1,-2,1,3),[-5,6],
  "Use 1 and 3 as inputs. Subtract the two equations to remove q.","From ~P(1)=0~ get ~p+q=1~. From ~P(3)=0~ get ~3p+q=-9~. Subtract to get ~2p=-10~.",
  "Hence ~p=-5~ and ~q=6~. The checks give ~1-2-5+6=0~ and ~27-18-15+6=0~.","ordered");
ask("One positive and one negative input","The polynomial ~x^3+3x^2+px+q~ is divisible by ~x+1~ and ~x-2~. Give p and q in order.",pair,two(1,3,-1,2),[-6,-8],
  "At ~x=-1~, the linear term is ~-p~.","The equations are ~-p+q=-2~ and ~2p+q=-20~. Taking the second minus the first gives ~3p=-18~.",
  "Then ~p=-6~ and ~q=-8~. Check the two heights as ~-1+3+6-8=0~ and ~8+12-12-8=0~.","ordered");
ask("Use the origin first","Both x and ~x+2~ divide ~2x^3-x^2+px+q~. Find p and q, in order.",pair,two(2,-1,-2,0),[-10,0],
  "One condition fixes the constant immediately.","The root 0 gives ~q=0~. Substituting ~-2~ then gives ~-16-4-2p=0~.",
  "Therefore ~p=-10~ and ~q=0~. At ~-2~ the terms sum to ~-16-4+20=0~.","ordered");
ask("Opposite roots simplify the equations","Both 3 and ~-3~ are roots of ~x^3+x^2+px+q=0~. What is ~p+q~?",pair,two(1,1,-3,3),-18,
  "Add the two equations to cancel the linear terms.","At ~-3~ obtain ~-3p+q=18~. At 3 obtain ~3p+q=-36~. Addition gives ~2q=-18~, hence ~q=-9~.",
  "Now ~3p=-27~, so ~p=-9~ and ~p+q=-18~. Indeed ~x^3+x^2-9x-9=(x+1)(x-3)(x+3)~.");
ask("Can a repeated test fix two coefficients?","For ~P(x)=x^3-3x^2+px+q~, someone checks ~P(2)=0~ twice. Which conclusion is justified by those checks alone?",pair,two(1,-3,2,2),"Any pair with ~q=4-2p~ works",
  "Repeating a calculation gives the same equation a second time.","Both checks give ~8-12+2p+q=0~, hence ~q=4-2p~. The graph shows two coincident lines.",
  "For example, ~(0,4)~ and ~(1,2)~ both work. The test alone does not ensure that ~(x-2)^2~ is a factor. For ~p=1~ and ~q=2~, ~P(x)=(x-2)(x^2-x-1)~. The second bracket equals 1 at 2, so the root occurs only once.",
  ["Only ~p=0, q=4~ works","Any pair with ~q=4-2p~ works","The root 2 must occur twice","No pair works"]);
ask("Recover the last factor","For ~P(x)=2x^3-3x^2+px+q~, both ~x+1~ and ~x-2~ are factors. Determine p and q, then enter the remaining root.",pair,two(2,-3,-1,2),"1/2",
  "Find both missing coefficients before comparing with the product of the known factors.","Using ~-1~ and 2 gives ~-p+q=5~ and ~2p+q=-4~. Thus ~3p=-9~, so ~p=-3~ and ~q=2~.",
  "The known product is ~x^2-x-2~. Matching leading and constant terms gives the remaining factor ~2x-1~. Expansion confirms ~P(x)=(x+1)(x-2)(2x-1)~. The last root is ~1/2~.");

section("Exit check",undefined,7,[28,29,30],
  "Solve each task before revealing the equation in the model. Write the input, form the zero condition and verify the completed polynomial at every required root.",
  ["Return to the original test","If ~x-3~ divides ~x^3+kx^2-2x-3~, then ~27+9k-6-3=0~. Hence ~9k=-18~ and ~k=-2~. Substitution gives ~27-18-6-3=0~, confirming the required factor."]);
ask("Exit · a negative linear contribution","Find k if ~x+2~ divides ~x^3-2x^2+kx+8~.",slope,missing(1,-2,8,1,-2),-4,
  "The zero of the bracket is ~-2~.","Substitute to get ~-8-8-2k+8=0~, so ~-2k-8=0~.",
  "Dividing ~-2k=8~ by ~-2~ gives ~k=-4~. Check ~-8-8+8+8=0~.");
ask("Exit · clear the quarters","Given that ~2x-1~ divides ~2x^3+kx^2-4x+1~, find k.",fraction,nonMonic(2,-4,1,2,2,-1),3,
  "At ~x=1/2~ the square contributes ~k/4~.","The condition is ~1/4+k/4-2+1=0~. Multiply by 4 to obtain ~1+k-8+4=0~.",
  "This gives ~k=3~. The completed value is ~1/4+3/4-2+1=0~.");
ask("Exit · satisfy both brackets","Both ~x+2~ and ~x-3~ divide ~x^3-4x^2+px+q~. Give p and q in order.",pair,two(1,-4,-2,3),[-3,18],
  "The two equations have the same coefficient of q.","At ~-2~ we get ~-2p+q=24~. At 3 we get ~3p+q=9~. Subtract the first from the second to get ~5p=-15~.",
  "Thus ~p=-3~ and ~q=18~. Check ~-8-16+6+18=0~ and ~27-36-9+18=0~.","ordered");

export const amKnownFactorsDeck=assemble(additionalLessons[27],groups,cards,{model:shift,seed:constant(1,-2,4,-1)},{
  hook:"A factor can determine a missing coefficient. Can it also leave every possible value open, or make the problem impossible?",
  objective:"Translate a factor into an exact substitution equation, solve for missing coefficients and verify each required factor.",
  success:"I can choose the input for a non-monic bracket, handle a coefficient that disappears and distinguish two independent tests from one repeated test.",
  codes:"0606 · 3.1 · The factor theorem and unknown coefficients",
  homework:"Let ~P(x)=x^3+2x^2+px+q~ have factors ~x+3~ and ~x-2~. Find p and q, verify both factors, then recover the third root. Separately find k so that ~3x+1~ divides ~9x^3+kx^2-2x-1~. Check the completed polynomial at the correct fraction.",
  examples,notes:[
    ["Input","Solve ~mx+n=0~. Substitute ~r=-n/m~ into P."],
    ["Constant","For ~P(x)=B(x)+k~, the condition gives ~k=-B(r)~."],
    ["Multiplier","At r the term ~kx^j~ contributes ~kr^j~. If the multiplier vanishes, check what remains."],
    ["Fractions","Clear every term by the same non-zero denominator. Check the original value exactly."],
    ["Two factors","Use a separate equation for each distinct root. Check both tests again after solving."]
  ]
});
