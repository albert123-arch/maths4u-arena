import {additionalLessons} from "./public-additional-lessons";
import type {AmRemaindersModel} from "./public-am-remainders-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRemaindersModel>();
const identity="amRemainderIdentity",value="amRemainderValue",fraction="amRemainderFraction",target="amRemainderTarget",pair="amRemainderPair";
const plot=(...v:number[])=>[...v,0];

section("Make the product disappear",undefined,9,[1,2,4],
  "When a polynomial P is divided by ~mx+n~ with ~m\\ne0~, the remainder has degree less than one or is zero. Write it as a constant R. The identity ~P(x)=(mx+n)Q(x)+R~ holds at every x. Choose ~r=-n/m~. The entire product becomes zero, so ~P(r)=R~. This is the remainder theorem. Change the quotient in the model and watch what stays fixed.",
  ["A height you can predict","For ~P(x)=(x+4)(x^2-3x+1)+9~, division by ~x+4~ leaves 9. At ~x=-4~ the quotient is 29, yet ~P(-4)=0(29)+9=9~. Replacing 9 by 0 makes ~x+4~ a factor. The factor theorem is the zero-remainder case."]);
ask("Find the fixed point","For ~P(x)=(x-3)(x^2-2x+4)-7~, give the zero of the divisor ~x-3~ and the remainder on division by that divisor, in order.",identity,plot(1,-2,4,3,-7,1),[3,-7],
  "Which input makes the whole product zero?","Set ~x-3=0~ to get ~x=3~. At that point the quotient is ~9-6+4=7~.",
  "Thus ~P(3)=0(7)-7=-7~. The point on the curve is ~(3,-7)~.","ordered");
ask("Replace the quotient","A polynomial is written as ~P(x)=(x+2)(2x^2+x-5)+6~. Replace the quadratic by any other polynomial, leaving the rest unchanged. What is the new remainder on division by ~x+2~?",identity,plot(2,1,-5,-2,6,0),6,
  "Name the new quotient Q and evaluate at the zero of the divisor.","The new expression is ~(x+2)Q(x)+6~. Its value at ~-2~ is ~0Q(-2)+6~.",
  "The product vanishes for every polynomial Q. The remainder stays at 6.");
ask("Change the divisor instead","Let ~P(x)=(x-1)(x^2+3x-2)+4~. Find the remainder on division by ~x+2~. Use the trial input in the model.",identity,plot(1,3,-2,1,4,-2),16,
  "The visible constant 4 is the remainder for a different divisor.","The divisor ~x+2~ vanishes at ~-2~. Then ~P(-2)=(-3)(4-6-2)+4~.",
  "The product contributes 12, so ~P(-2)=16~. The displayed 4 alone would answer the question for ~x-1~.");
ask("Shift to exact division","For ~P(x)=(x+3)(2x^2-3x+1)-5~, find the constant c such that ~P(x)+c~ is divisible by ~x+3~.",identity,plot(2,-3,1,-3,-5,2),5,
  "Move the curve vertically until its height at the divisor root is zero.","At ~x=-3~ the product is zero, so ~P(-3)=-5~.",
  "Exact division requires ~-5+c=0~. The necessary shift is ~c=5~.");
ask("Read a zero remainder","For ~P(x)=(x-1)(x^2-2x+1)~, which statement follows from the remainder theorem for division by ~x-1~?",identity,plot(1,-2,1,1,0,0),"The remainder is 0",
  "A quotient can be non-zero as a polynomial even when its value at one input is zero.","Substituting 1 gives ~P(1)=0(1-2+1)=0~. This value is the remainder.",
  "The quotient is ~x^2-2x+1~. It vanishes at 1 but it is not the zero polynomial.",
  ["The remainder is 1","The quotient is the zero polynomial","The remainder is 0","The remainder is ~x-1~"]);

section("Use a signed input",undefined,9,[6,7,9],
  "For division by ~x-r~, read the height of the graph of P at r. Keep the sign of that height. A negative constant is a valid polynomial remainder. Write brackets around a negative input before taking powers. Compare the two heights at opposite inputs in the model.",
  ["Opposite brackets","Take ~P(x)=x^3-4x^2+2x+9~. For ~x+2~, calculate ~P(-2)=-8-16-4+9=-19~. For ~x-2~, calculate ~P(2)=8-16+4+9=5~. The even power makes the same contribution in both tests."]);
ask("Read the height at two","Find the remainder when ~x^3-2x^2+3x-4~ is divided by ~x-2~.",value,plot(1,-2,3,-4,2),2,
  "Substitute 2 and check which terms cancel.","At 2 the first two terms give ~8-2(4)=0~.",
  "The remaining terms give ~3(2)-4=2~. This height is the remainder.");
ask("Handle a plus sign","Find the remainder when ~2x^3+3x^2-x+5~ is divided by ~x+2~.",value,plot(2,3,-1,5,-2),3,
  "The input is negative. Pay special attention to the linear term.","Set ~x=-2~. Then ~P(-2)=2(-8)+3(4)-(-2)+5~.",
  "Adding ~-16+12+2+5~ gives the remainder 3.");
ask("Compare the two heights","For ~P(x)=x^3-6x+1~, give the remainders for ~x+3~ and ~x-3~ in that order.",value,plot(1,0,-6,1,-3),[-8,10],
  "Keep the constant fixed and reverse the signs of the other two contributions.","The first input is ~-3~, giving ~P(-3)=-27+18+1=-8~.",
  "The second input is 3, giving ~P(3)=27-18+1=10~. Their sum is twice the constant term.","ordered");
ask("Divide by x","Find the signed remainder when ~3x^3+x^2-4x-12~ is divided by x.",value,plot(3,1,-4,-12,0),-12,
  "Write the divisor as ~x-0~.","The test input is 0. All terms containing x vanish, giving ~P(0)=-12~.",
  "Indeed ~P(x)=x(3x^2+x-4)-12~. The remainder is ~-12~.");
ask("Decide what zero proves","For ~P(x)=x^3-3x^2-4x+12~, which conclusion is justified by the remainder on division by ~x-2~?",value,plot(1,-3,-4,12,2),"~x-2~ is a factor",
  "Calculate the remainder before drawing a conclusion.","Here ~P(2)=8-12-8+12=0~. A zero remainder means exact division.",
  "Hence ~x-2~ is a factor. This test alone gives no information about how many times the factor occurs.",
  ["~x-2~ is a factor","The remainder is 12","2 is the only root","~P(x)~ is constant"]);

section("Keep the fractional remainder exact",undefined,11,[11,12,13,15],
  "For ~mx+n~, solve ~mx+n=0~ before evaluating P. You may multiply every term of a cubic at ~-n/m~ by ~m^3~ to work with integers. This gives ~m^3R~. Divide by the same number to recover R. A constant multiple of the divisor has the same zero, so its remainder stays the same.",
  ["Undo a scale factor","Divide ~P(x)=4x^3-2x^2+5x-1~ by ~2x-3~. The input is ~3/2~. Multiply all terms by 8, giving ~8P(3/2)=108-36+60-8=124~. The remainder is ~124/8=31/2~. As a check, direct substitution gives ~27/2-9/2+15/2-1=31/2~."]);
ask("Use a half","Find the exact remainder when ~4x^3+2x^2-3x+6~ is divided by ~2x-1~.",fraction,plot(4,2,-3,6,2,-1),"11/2",
  "The divisor is zero at one half. Evaluate each power separately.","The first two terms at ~1/2~ give ~4/8+2/4=1~.",
  "Add the remaining terms to obtain ~1-3/2+6=11/2~.");
ask("Use a negative half","What is the remainder on dividing ~2x^3-3x^2+x-4~ by ~2x+1~?",fraction,plot(2,-3,1,-4,2,1),"-11/2",
  "Every term contributes a negative value at the test input.","Use ~x=-1/2~. Then ~P(-1/2)=-1/4-3/4-1/2-4~.",
  "The first two terms total ~-1~. The remainder is ~-1-1/2-4=-11/2~.");
ask("Repair a scaled answer","Dividing ~P(x)=3x^3-x^2+2x+1~ by ~3x-2~, a student reports 75 after clearing denominators. What is the actual remainder?",fraction,plot(3,-1,2,1,3,-2),"25/9",
  "Decide whether 75 represents R or a multiple of R.","At ~x=2/3~, multiplying each term by 27 gives ~27P(2/3)=24-12+36+27=75~.",
  "Undo the multiplication. The remainder is ~75/27=25/9~.");
ask("Scale the divisor","For ~P(x)=9x^3+3x^2-x-2~, give the remainders on division by ~3x+1~ and ~6x+2~ in order.",fraction,plot(9,3,-1,-2,3,1),["-5/3","-5/3"],
  "Solve each linear equation. Does the input change?","Both divisors vanish at ~-1/3~. The first two terms of P give ~-1/3+1/3=0~.",
  "That leaves ~1/3-2=-5/3~ for each divisor. Doubling the divisor halves the quotient and preserves the remainder.","ordered");
ask("Test a proposed factor","Find the remainder on division of ~2x^3+x^2-8x-4~ by ~2x+1~. Use it to decide whether the division is exact.",fraction,plot(2,1,-8,-4,2,1),0,
  "Pair the first two contributions and then the last two.","At ~-1/2~ the value is ~-1/4+1/4+4-4=0~.",
  "The remainder is zero. The exact factorisation ~P(x)=(2x+1)(x^2-4)~ confirms the test.");

section("Work back from a remainder",undefined,11,[16,17,19,21],
  "A specified remainder gives the equation ~P(r)=R~. Keep k as a symbol when you substitute for x. In the model the horizontal axis now represents k. The sloping line shows the value of P at the test input, and the dashed line shows the required remainder. What happens when the first line is horizontal too?",
  ["A non-zero target","Suppose ~P(x)=2x^3+kx^2-x+6~ leaves 4 on division by ~x+2~. Then ~P(-2)=-16+4k+2+6=4~. Solve ~4k-8=4~ to obtain ~k=3~. Check ~-16+12+2+6=4~. Setting the height to zero instead would have given a different coefficient."]);
ask("Choose a constant term","The polynomial ~x^3-2x^2+5x+k~ leaves remainder 7 when divided by ~x-2~. Find k.",target,plot(1,-2,5,0,1,-2,7,0),-3,
  "Calculate the contribution of the three known terms at 2.","Substitution gives ~8-8+10+k=7~, so ~10+k=7~.",
  "Subtract 10 to get ~k=-3~. Check ~8-8+10-3=7~.");
ask("Meet a negative target","Division of ~x^3+2x^2+kx+4~ by ~x+3~ leaves ~-2~. Find k.",target,plot(1,2,4,1,1,3,-2,0),-1,
  "The test input and the remainder have different roles. Put ~-3~ into P.","We need ~-27+18-3k+4=-2~. Combining terms gives ~-5-3k=-2~.",
  "Thus ~-3k=3~ and ~k=-1~. Substitution gives ~-5+3=-2~.");
ask("Recover a square coefficient","When ~2x^3+kx^2-3x+1~ is divided by ~x-2~, the remainder is 3. Find k.",target,plot(2,-3,1,2,1,-2,3,0),-2,
  "At 2 the unknown term contributes four times its coefficient.","We have ~16+4k-6+1=3~, so ~4k+11=3~.",
  "This yields ~4k=-8~ and ~k=-2~. Check ~16-8-6+1=3~.");
ask("Scale both sides","The remainder on dividing ~4x^3-x^2+kx+2~ by ~2x+1~ is 5. Find the exact value of k.",target,plot(4,-1,2,1,2,1,5,0),"-15/2",
  "Use ~-1/2~ and multiply both sides of the equation by 8.","The equation is ~-1/2-1/4-k/2+2=5~. Multiplying by 8 gives ~10-4k=40~.",
  "Hence ~k=-30/4=-15/2~. The original value is ~5/4+15/4=5~.");
ask("When the test loses k","Division of ~x^3+kx^2+2x-4~ by x leaves ~-4~. What can be deduced about k?",target,plot(1,2,-4,2,1,0,-4,0),"Every real k works",
  "Evaluate at zero before trying to isolate k.","At ~x=0~ the term ~kx^2~ is zero for every k. The equation becomes ~-4=-4~.",
  "Every real k works. A different target, such as zero, would make this condition impossible.",
  ["Only ~k=0~ works","Only ~k=-4~ works","Every real k works","No real k works"]);
ask("Carry a coefficient to a new test","For ~P(x)=x^3-2x^2+kx+3~, division by ~x-1~ leaves 5. Give k and the remainder on division by ~x+2~, in order.",target,plot(1,-2,3,1,1,-1,5,0),[3,-19],
  "First recover k. Use the completed polynomial at a different input.","The condition ~P(1)=5~ gives ~1-2+k+3=5~, so ~k=3~.",
  "Now ~P(-2)=-8-8-6+3=-19~. Changing the divisor changes the input, while k stays fixed.","ordered");

section("Combine two readings",undefined,13,[22,23,24,27],
  "For ~P(x)=ax^3+bx^2+px+q~ with known a and b, subtract the known terms from each remainder. The adjusted readings lie on ~y=px+q~. At two distinct inputs you can subtract the equations to find p, then substitute to find q. For a new remainder, add the known terms back to the line height.",
  ["Rebuild a cubic","For ~P(x)=x^3+x^2+px+q~, suppose ~P(1)=9~ and ~P(-2)=-3~. Subtracting the known parts 2 and ~-4~ leaves ~p+q=7~ and ~-2p+q=1~. Subtract to get ~3p=6~. Then ~p=2~ and ~q=5~. At 2 the line has height 9, so the new remainder is ~8+4+9=21~."]);
ask("Use opposite inputs","For ~P(x)=x^3+px+q~, division by ~x-1~ leaves 6 and division by ~x+1~ leaves 2. Find p and q in order.",pair,plot(1,0,1,6,-1,2,2),[1,4],
  "After removing the cubic terms, adding the equations eliminates p.","From ~1+p+q=6~ and ~-1-p+q=2~ we obtain ~p+q=5~ and ~-p+q=3~.",
  "Adding gives ~2q=8~, so ~q=4~. Then ~p=5-4=1~. Check ~1+1+4=6~ and ~-1-1+4=2~.","ordered");
ask("Start at zero","For ~P(x)=x^3-2x^2+px+q~, division by x leaves 4 and division by ~x-2~ leaves ~-2~. Give p and q in order.",pair,plot(1,-2,0,4,2,-2,-1),[-3,4],
  "One reading supplies the constant directly.","Since ~P(0)=4~, we have ~q=4~. At 2 the known high powers cancel, leaving ~2p+4=-2~.",
  "Thus ~p=-3~ and ~q=4~. The second reading checks as ~8-8-6+4=-2~.","ordered");
ask("Predict a third remainder","Division of ~2x^3+x^2+px+q~ by ~x+2~ leaves ~-1~ and by ~x-1~ leaves 8. Find the remainder on division by ~x-3~.",pair,plot(2,1,-2,-1,1,8,3),64,
  "Remove the values of ~2x^3+x^2~ at both inputs. Restore its value at 3 at the end.","At ~-2~ and 1 the known terms give ~-12~ and 3. Hence ~-2p+q=11~ and ~p+q=5~. Subtracting gives ~3p=-6~, so ~p=-2~ and ~q=7~.",
  "At 3 the line gives ~-6+7=1~. Restoring the known terms gives ~54+9+1=64~.");
ask("Mix a factor and a remainder","For ~P(x)=x^3+px+q~, one factor is ~x+1~ and division by ~x-2~ leaves 12. Give p and q in order.",pair,plot(1,0,-1,0,2,12,3),[1,2],
  "A factor supplies a remainder of zero.","We need ~P(-1)=0~ and ~P(2)=12~. These give ~-p+q=1~ and ~2p+q=4~.",
  "Subtracting gives ~3p=3~, so ~p=1~ and ~q=2~. Check ~-1-1+2=0~ and ~8+2+2=12~.","ordered");
ask("Spot incompatible data","For ~P(x)=x^3+3x^2+px+q~, one report gives remainder 2 for ~x-1~ and another gives ~-3~ for ~2x-2~. How many pairs of coefficients fit both reports?",pair,plot(1,3,1,2,1,-3,2),"No pairs",
  "Compare the zeros of the two divisors.","Both divisors vanish at 1. The readings would require ~P(1)=2~ and ~P(1)=-3~ simultaneously.",
  "Equivalently, ~p+q=-2~ and ~p+q=-7~ conflict. No pair can satisfy both.",
  ["Exactly one pair","No pairs","Exactly two pairs","Infinitely many pairs"]);
ask("Equal readings at different inputs","Division of ~P(x)=x^3-x^2+px+q~ by either ~x+2~ or ~x-2~ leaves 6. What remainder does division by x leave?",pair,plot(1,-1,-2,6,2,6,0),10,
  "The two remainders agree, but the known cubic terms have opposite signs.","At ~-2~ the equation is ~-2p+q=18~. At 2 it is ~2p+q=2~. Adding gives ~2q=20~.",
  "Therefore ~q=10~ and ~p=-4~. The remainder on division by x is ~P(0)=10~.");

section("Exit check",undefined,7,[28,29,30],
  "Choose your own method before opening a model. Record the zero of each divisor, the required value of P and an exact check. Use the graph to explain the difference between an input and a remainder.",
  ["Check someone else's conclusion","For ~P(x)=x^3-2x^2+5~, a student uses ~P(2)=5~ to claim that division by ~x+2~ leaves 5. The calculation is correct for ~x-2~. The requested remainder is ~P(-2)=-8-8+5=-11~."]);
ask("Exit · a signed fraction","Find the exact remainder on dividing ~3x^3-2x^2+4~ by ~3x+2~.",fraction,plot(3,-2,0,4,3,2),"20/9",
  "Cube the signed input and square it separately.","The zero of the divisor is ~-2/3~. Substitution gives ~3(-8/27)-2(4/9)+4~.",
  "The remainder is ~-8/9-8/9+36/9=20/9~.");
ask("Exit · fit the target","Division of ~2x^3+x^2+kx-3~ by ~2x-3~ leaves 12. Find k.",target,plot(2,1,-3,1,2,-3,12,0),4,
  "Use the zero of the divisor, then simplify the known terms first.","At ~3/2~ the equation is ~27/4+9/4+3k/2-3=12~. Thus ~6+3k/2=12~.",
  "This gives ~k=4~. Check ~9+6-3=12~.");
ask("Exit · restore the known terms","For ~P(x)=x^3+x^2+px+q~, the remainders for ~x+1~ and ~x-2~ are 7 and 10 respectively. Find the remainder for ~x-3~.",pair,plot(1,1,-1,7,2,10,3),31,
  "Use the two given readings to recover p and q before evaluating at 3.","At ~-1~ the known terms cancel, so ~-p+q=7~. At 2 they total 12, so ~2p+q=-2~. Subtracting gives ~3p=-9~, hence ~p=-3~ and ~q=4~.",
  "Checking gives ~3+4=7~ and ~12-6+4=10~. The final remainder is ~P(3)=27+9-9+4=31~.");

export const amRemaindersDeck=assemble(additionalLessons[28],groups,cards,{model:identity,seed:plot(1,-3,1,-4,9,1)},{
  hook:"Can you predict the remainder of a division without finding a single term of the quotient?",
  objective:"Justify the remainder theorem, evaluate signed and fractional remainders and use them to recover unknown coefficients.",
  success:"I can explain why one input removes the quotient, solve two remainder conditions and verify a new prediction.",
  codes:"0606 · 3.1 · The remainder theorem",
  homework:"For ~P(x)=2x^3-3x^2+px+q~, division by ~x+1~ leaves 1 and division by ~x-2~ leaves 7. Find p and q. Check both readings and predict the remainder for ~2x-1~. Explain whether replacing that divisor by ~4x-2~ changes the remainder.",
  examples,notes:[
    ["Identity","For a linear divisor, ~P(x)=(mx+n)Q(x)+R~ where R is constant."],
    ["Input","With ~m\\ne0~, substitution of ~r=-n/m~ gives ~P(r)=R~."],
    ["Factor","The divisor is a factor exactly when ~R=0~."],
    ["Scale","If you calculate ~m^3P(r)~ for a cubic, divide by ~m^3~ to recover R."],
    ["Two readings","Remove the known terms, solve for the two coefficients and restore the known terms for each check."]
  ]
});
