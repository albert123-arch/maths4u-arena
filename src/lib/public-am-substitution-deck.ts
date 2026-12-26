import {additionalLessons} from "./public-additional-lessons";
import type {AmSubstitutionModel} from "./public-am-substitution-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSubstitutionModel>();
const pattern="amPatternMap",power="amPowerMap",fraction="amFractionMap",log="amLogMap",inverse="amReciprocalMap";
const plot=(a:number,b:number,c:number,key:number)=>[a,b,c,key,0];
const logs=(a:number,b:number,c:number,base:number,m:number)=>[a,b,c,base,m,0];

section("Recognise a hidden quadratic",undefined,9,[1,2,3,5],
  "Look for one expression and its square. Call the expression u and record its possible values. Rearrange to ~au^2+bu+c=0~. The graph of this quadratic has u on the horizontal axis. Each intercept gives a candidate u. The final task is to recover every possible x.",
  ["Same quadratic, different inputs","Consider ~u^2-u-6=0~. Factoring gives ~(u-3)(u+2)=0~, so ~u=3~ or ~u=-2~. If ~u=x^2~, only 3 works, giving ~x=\\pm\\sqrt3~. If ~u=\\sqrt{x}~, again only 3 works, but now ~x=9~. The substitution determines how to return to x."]);
ask("Read the pair of powers","Which substitution changes ~x^6-7x^3+10=0~ directly into ~u^2-7u+10=0~?",pattern,plot(1,-7,10,1),"~u=x^3~",
  "The larger exponent is twice the smaller one.","The middle term has the power ~x^3~ and its square is ~(x^3)^2=x^6~.",
  "Set ~u=x^3~. The equation becomes ~u^2-7u+10=0~. A real cube can have either sign.",["~u=x^2~","~u=x^3~","~u=x^6~","~u=3x~"]);
ask("Keep the root restriction","For ~x-7\\sqrt{x}+12=0~, let ~u=\\sqrt{x}~. Which equation and restriction are correct?",pattern,plot(1,-7,12,2),"~u^2-7u+12=0,\\quad u\\ge0~",
  "Squaring the principal square root recovers x. Zero is allowed.","We have ~x=u^2~ and ~\\sqrt{x}=u~, so the transformed equation is ~u^2-7u+12=0~.",
  "The principal square root cannot be negative. Its range includes zero, so the restriction is ~u\\ge0~.",
  ["~u^2-7u+12=0,\\quad u\\ge0~","~u^2-7u+12=0,\\quad u>0~","~u-7u^2+12=0,\\quad u\\ge0~","~u^2+7u+12=0,\\quad u\\ge0~"]);
ask("Collect terms before solving","Write ~3(\\ln x)^2+5=14\\ln x~ in the form ~au^2+bu+c=0~ with ~u=\\ln x~. Give a, b and c in order, keeping ~a=3~.",pattern,plot(3,-14,5,3),[3,-14,5],
  "Move the right side to the left and keep the sign of each coefficient.","Subtract ~14\\ln x~ to get ~3(\\ln x)^2-14\\ln x+5=0~.",
  "The quadratic is ~3u^2-14u+5=0~, so the three coefficients are 3, −14 and 5. Here ~x>0~ and u can have either sign.","ordered");
ask("Read the intercepts correctly","Use ~u=e^x~ in ~e^{2x}=5e^x-4~. Give the two u-values where the new quadratic meets its horizontal axis.",pattern,plot(1,-5,4,4),[1,4],
  "Use ~e^{2x}=(e^x)^2~ and move all terms to the left.","The equation becomes ~u^2-5u+4=0~, so ~(u-1)(u-4)=0~.",
  "The intercepts give ~u=1~ and ~u=4~. Both are positive. The corresponding x-values would be 0 and ~\\ln4~.");
ask("Compare two substitutions","The equation ~u^2-5u+4=0~ is used twice. How many distinct real x-values result first from ~u=x^2~, then from ~u=\\sqrt{x}~?",pattern,plot(1,-5,4,0),[4,2],
  "Find both u-values before deciding how many inputs produce each one.","The roots are 1 and 4. For ~x^2=1~ or ~x^2=4~, the four inputs are ~-2,-1,1,2~.",
  "For ~\\sqrt{x}=1~ or ~\\sqrt{x}=4~, the only inputs are 1 and 16. The counts are therefore 4 and 2.","ordered");

section("Recover a square about a centre",undefined,10,[6,7,8,9],
  "For ~u=(x-p)^2~, require ~u\\ge0~. A positive candidate gives the two values ~x=p\\pm\\sqrt{u}~. A zero candidate gives only ~x=p~. A negative candidate gives no real input. Avoid dividing through by a power that could be zero.",
  ["A shifted fourth power","Solve ~(x-1)^4-8(x-1)^2-9=0~. With ~u=(x-1)^2~, factor ~u^2-8u-9=(u-9)(u+1)~. Reject ~u=-1~. Then ~x-1=\\pm3~, giving ~x=-2,4~. Each produces the value ~81-72-9=0~."]);
ask("Two roots give four","Solve ~x^4-10x^2+9=0~ over the reals.",power,plot(1,-10,9,0),[-3,-1,1,3],
  "Start with ~u=x^2~. Each positive u-value needs two square roots.","Factor ~u^2-10u+9=0~ as ~(u-1)(u-9)=0~. This gives ~u=1~ or 9.",
  "Solving ~x^2=1~ and ~x^2=9~ gives ~x=\\pm1,\\pm3~. Both signs of each input give the same original even powers.");
ask("Discard the negative square","Select all real solutions of ~2x^4+x^2=6~.",power,plot(2,1,-6,0),"~-\\sqrt6/2~|~\\sqrt6/2~",
  "Factorise a quadratic with leading coefficient 2.","With ~u=x^2~, we get ~2u^2+u-6=(2u-3)(u+2)=0~. The candidates are ~3/2~ and ~-2~.",
  "A square cannot be ~-2~. Hence ~x=\\pm\\sqrt{3/2}=\\pm\\sqrt6/2~. The original left side is ~2(9/4)+3/2=6~.",
  ["~-\\sqrt6/2~","~\\sqrt6/2~","~3/2~","~-2~"]);
ask("Save the zero solution","Find all distinct real solutions of ~x^4=4x^2~.",power,plot(1,-4,0,0),[-2,0,2],
  "Bring the terms together. Dividing by ~x^2~ immediately could lose an input.","Let ~u=x^2~. Then ~u(u-4)=0~, so ~u=0~ or 4.",
  "The first gives ~x=0~ once. The second gives ~x=\\pm2~. All three work, including zero.");
ask("Move the centre","Solve ~(x-2)^4-5(x-2)^2+4=0~. Check the symmetry of the solutions.",power,plot(1,-5,4,2),[0,1,3,4],
  "Use the whole square ~u=(x-2)^2~.","Factoring gives ~(u-1)(u-4)=0~. Thus the distances from 2 are 1 and 2.",
  "We have ~x=2\\pm1~ or ~x=2\\pm2~. The four solutions are 0, 1, 3 and 4. Each pair has midpoint 2.");
ask("A repeated root in the wrong range","How many real solutions does ~(x+3)^4+6(x+3)^2+9=0~ have?",power,plot(1,6,9,-3),0,
  "A repeated u-root may be outside the range of a square.","Set ~u=(x+3)^2~. The equation is ~(u+3)^2=0~, giving the repeated root ~u=-3~.",
  "Since ~u\\ge0~, no real x can produce that value. The solution count is zero.");

section("Handle fractional powers",undefined,11,[11,12,13,14],
  "Use real cube roots. Write ~x^{1/3}=\\sqrt[3]{x}~ and ~x^{2/3}=(\\sqrt[3]{x})^2~. A cube root can be negative. Its square is non-negative. If ~u=x^{2/3}>0~, both signs of the cube root are possible. A principal square root is always non-negative.",
  ["Reverse the steps in order","Solve ~x^{4/3}-9x^{2/3}+8=0~. With ~u=x^{2/3}~, we get ~(u-1)(u-8)=0~. For ~u=1~, the cube root of x is ~\\pm1~, giving ~x=\\pm1~. For ~u=8~, cube ~\\pm\\sqrt8~ to obtain ~x=\\pm16\\sqrt2~. All four are real."]);
ask("Square the accepted candidates","Solve ~x-7\\sqrt{x}+10=0~.",fraction,plot(1,-7,10,0),[4,25],
  "Let ~u=\\sqrt{x}~. Remember that x is the square of u.","We have ~u^2-7u+10=(u-2)(u-5)=0~. Both candidates are non-negative.",
  "Square each value to get ~x=4,25~. The original left sides are ~4-14+10=0~ and ~25-35+10=0~.");
ask("Audit a claimed solution","A student claims that 9 and 16 both solve ~x+\\sqrt{x}=12~. Enter the value that actually works.",fraction,plot(1,1,-12,0),9,
  "The sign of the square root matters before you square a candidate.","For ~u=\\sqrt{x}~, the equation is ~(u+4)(u-3)=0~. Reject ~u=-4~ since a principal square root is non-negative.",
  "The valid value ~u=3~ gives ~x=9~ and ~9+3=12~. The other claim fails because ~16+4=20~.");
ask("Allow a negative cube root","Solve ~x^{2/3}+x^{1/3}-6=0~ using real cube roots.",fraction,plot(1,1,-6,1),[-27,8],
  "Let ~u=\\sqrt[3]{x}~. Which signs are possible?","The transformed equation is ~u^2+u-6=(u+3)(u-2)=0~. Both ~-3~ and 2 can be cube roots.",
  "Cube each to recover ~x=-27~ and ~x=8~. For the negative input, ~9-3-6=0~ confirms the sign.");
ask("One more square inside the power","Find every real solution of ~x^{4/3}-5x^{2/3}+4=0~. Interpret the powers using the real cube root.",fraction,plot(1,-5,4,2),[-8,-1,1,8],
  "The repeated expression is the square of the real cube root.","Take ~u=x^{2/3}~ to get ~(u-1)(u-4)=0~. Thus the square of the cube root is 1 or 4.",
  "The cube root is ~\\pm1~ or ~\\pm2~. Cubing gives ~x=\\pm1,\\pm8~. In particular, ~x=-8~ gives ~16-20+4=0~.");
ask("Filter before taking both signs","Solve ~2x^{4/3}+x^{2/3}-3=0~ over the reals.",fraction,plot(2,1,-3,2),[-1,1],
  "Keep the restriction ~u=x^{2/3}\\ge0~.","We obtain ~2u^2+u-3=(2u+3)(u-1)=0~. The value ~-3/2~ is impossible for u.",
  "The surviving value ~u=1~ gives ~\\sqrt[3]{x}=\\pm1~. Cubing gives ~x=-1~ or 1.");
ask("A common factor can vanish","Solve ~x^{2/3}=5x^{1/3}~.",fraction,plot(1,-5,0,1),[0,125],
  "Do not divide away the cube root.","Write ~u=\\sqrt[3]{x}~. Then ~u(u-5)=0~, so ~u=0~ or 5.",
  "Cubing gives ~x=0~ or 125. These give ~0=0~ and ~25=25~ in the original equation.");

section("Return from a logarithm",undefined,11,[17,18,20],
  "For ~u=\\log_b(mx)~ with ~m>0~, ~b>0~ and ~b\\ne1~, the argument requires ~x>0~. The value of u may be any real number. Undo the logarithm first to get ~mx=b^u~, then divide by m. A negative logarithm gives a positive argument.",
  ["Restore the whole argument","Solve ~(\\ln(2x))^2+\\ln(2x)-6=0~. Write ~u=\\ln(2x)~. The factors ~(u+3)(u-2)~ give ~u=-3,2~. Hence ~2x=e^{-3}~ or ~2x=e^2~, so ~x=e^{-3}/2~ or ~x=e^2/2~. Both inputs make ~2x~ positive."]);
ask("A negative logarithm is possible","Find both solutions of ~(\\log_2 x)^2+\\log_2 x-6=0~.",log,logs(1,1,-6,1,1),["1/8",4],
  "Put ~u=\\log_2 x~ and retain each real u-value.","The equation factors as ~(u+3)(u-2)=0~, so ~u=-3~ or 2.",
  "Exponentiating with base 2 gives ~x=2^{-3}=1/8~ or ~x=2^2=4~. Both inputs are positive.");
ask("Read the brackets in the logarithm","Select both exact solutions of ~(\\ln(3x))^2-\\ln(3x)-2=0~.",log,logs(1,-1,-2,0,3),"~1/(3e)~|~e^2/3~",
  "The argument of the logarithm is the entire product ~3x~.","Use ~u=\\ln(3x)~ to get ~(u-2)(u+1)=0~. Hence ~3x=e^2~ or ~3x=e^{-1}~.",
  "Divide by 3. The two positive solutions are ~e^2/3~ and ~1/(3e)~. Their original logarithms are 2 and ~-1~.",
  ["~1/(3e)~","~3/e~","~e^2/3~","~e^{2/3}~"]);
ask("Rearrange before substitution","Solve ~2(\\log_3(2x))^2=2\\log_3(2x)+4~.",log,logs(2,-2,-4,2,2),["1/6","9/2"],
  "Move all terms to the left, then divide the equation by 2.","For ~u=\\log_3(2x)~, we have ~u^2-u-2=0~. Thus ~u=-1~ or 2.",
  "From ~2x=3^{-1}~ or ~2x=3^2~, obtain ~x=1/6~ or ~x=9/2~. Both satisfy the domain condition.");
ask("One base-ten answer","Solve ~(\\lg(5x))^2=4\\lg(5x)-4~, where ~\\lg~ denotes a logarithm to base 10.",log,logs(1,-4,4,3,5),20,
  "Look for a perfect square after collecting the terms.","With ~u=\\lg(5x)~, the equation becomes ~u^2-4u+4=0~, so ~u=2~ is repeated.",
  "Now ~5x=10^2=100~, so ~x=20~. Substitution gives ~2^2=4(2)-4~. Count this input once.");
ask("Product of the original inputs","Two positive numbers solve ~(\\ln(4x))^2+3\\ln(4x)-4=0~. What is their product?",log,logs(1,3,-4,0,4),"~e^{-3}/16~",
  "Add the exponents when multiplying powers with base e. Include both factors of 4.","Set ~u=\\ln(4x)~. The roots of ~(u+4)(u-1)=0~ are ~-4~ and 1. Hence the inputs are ~e^{-4}/4~ and ~e/4~.",
  "Their product is ~e^{-4+1}/(4\\times4)=e^{-3}/16~.",
  ["~-4~","~e^{-3}/4~","~e^{-3}/16~","~e^{-4}/16~"]);

section("Clear a reciprocal exponential",undefined,12,[22,23,25],
  "Recognise ~b^{-x}=1/b^x~ for a positive base different from 1. Set ~u=b^x>0~. Multiply the whole equation by u to clear the denominator. After solving the quadratic, keep only strictly positive u-values. Undo the power with a logarithm or a known exponent and verify in the original equation.",
  ["A reciprocal becomes a constant","Solve ~e^x+10e^{-x}=7~. With ~u=e^x~, write ~u+10/u=7~. Multiplying by u gives ~u^2-7u+10=(u-2)(u-5)=0~. The solutions are ~x=\\ln2~ and ~x=\\ln5~. The original left side becomes ~2+5~ or ~5+2~."]);
ask("A reciprocal power of two","Solve ~2^x+8(2^{-x})=6~.",inverse,plot(1,-6,8,1),[1,2],
  "Treat ~2^{-x}~ as the reciprocal of u.","For ~u=2^x~, multiply ~u+8/u=6~ by u. Then ~(u-2)(u-4)=0~.",
  "Both candidates are positive. From ~2^x=2~ or 4 we get ~x=1~ or 2. The original sums are ~2+4~ and ~4+2~.");
ask("Two candidates but one logarithm","Solve ~e^x-6e^{-x}=1~.",inverse,plot(1,-1,-6,0),"~x=\\ln3~",
  "A positive exponential cannot equal a negative quadratic root.","Set ~u=e^x~. Then ~u-6/u=1~, so ~u^2-u-6=(u-3)(u+2)=0~. Reject ~u=-2~.",
  "Only ~u=3~ remains. Therefore ~x=\\ln3~. The check is ~3-6/3=1~.",
  ["~x=3~","~x=\\ln3~","~x=\\ln2~","~x=-\\ln2~"]);
ask("Preserve the leading multiplier","Solve ~2(3^x)=8-6(3^{-x})~.",inverse,plot(2,-8,6,2),[0,1],
  "Multiply every term by ~3^x~, including the constant 8.","Let ~u=3^x~. Then ~2u^2=8u-6~ and ~2(u-1)(u-3)=0~.",
  "Thus ~3^x=1~ or 3, giving ~x=0~ or 1. The original equation gives ~2=8-6~ and ~6=8-2~.");
ask("A negative exponent survives","Select every real solution of ~3e^x+2e^{-x}=5~.",inverse,plot(3,-5,2,0),"~0~|~\\ln(2/3)~",
  "A positive exponential can be less than 1. Its exponent will then be negative.","Write ~u=e^x~. The quadratic is ~3u^2-5u+2=(3u-2)(u-1)=0~. Both ~2/3~ and 1 are positive.",
  "The solutions are ~x=\\ln(2/3)~ and ~x=0~. They give the sums ~2+3~ and ~3+2~ respectively.",
  ["~0~","~\\ln(2/3)~","~\\ln(3/2)~","~2/3~"]);
ask("A repeated exponential value","How many distinct real solutions does ~e^x+9e^{-x}=6~ have?",inverse,plot(1,-6,9,0),1,
  "Check the discriminant and then check the sign of the candidate.","With ~u=e^x>0~, we obtain ~u^2-6u+9=(u-3)^2=0~.",
  "The repeated root 3 is allowed. It gives exactly one input, ~x=\\ln3~, since the exponential is strictly increasing.");
ask("No possible intercept","How many real solutions does ~2^x+2^{-x}=1~ have?",inverse,plot(1,-1,1,1),0,
  "After clearing the reciprocal, check whether real u-values exist.","Take ~u=2^x~. Then ~u^2-u+1=0~, with discriminant ~1-4=-3~.",
  "No real value of u solves the quadratic. Hence there are no real x-values to recover.");

section("Exit check",undefined,7,[28,29,30],
  "Name the repeated expression without a prompt. Record the domain, solve the quadratic and use the correct inverse operation. Check each final input in the original equation.",
  ["Decide which variable has a restriction","For ~x+2\\sqrt{x}=8~, use ~u=\\sqrt{x}\\ge0~. From ~(u+4)(u-2)=0~ keep 2 only. Hence ~x=4~. Direct substitution gives ~4+2\\sqrt4=8~. Squaring the rejected ~-4~ would incorrectly add 16."]);
ask("Exit · a pair of cubes","Find all real solutions of ~x^6+7x^3=8~.",pattern,plot(1,7,-8,1),[-2,1],
  "Look for a power and its square. A cube can be negative.","Set ~u=x^3~. Then ~u^2+7u-8=(u+8)(u-1)=0~, giving ~u=-8,1~.",
  "Taking real cube roots gives ~x=-2~ and ~x=1~. The original left sides are ~64-56=8~ and ~1+7=8~.");
ask("Exit · recover the product","Solve ~(\\log_2(4x))^2=\\log_2(4x)+6~.",log,logs(1,-1,-6,1,4),["1/16",2],
  "After finding the logarithm, recover the product ~4x~ before dividing.","Set ~u=\\log_2(4x)~. Factoring ~u^2-u-6=(u-3)(u+2)~ gives ~u=3~ or ~-2~.",
  "Thus ~4x=8~ or ~4x=1/4~. The solutions are ~x=2~ and ~x=1/16~. Both logarithms are defined.");
ask("Exit · two inverse powers","Solve ~2(2^x)+4(2^{-x})=9~.",inverse,plot(2,-9,4,1),[-1,2],
  "Multiply through by the positive quantity ~2^x~.","Write ~u=2^x~. We obtain ~2u^2-9u+4=(2u-1)(u-4)=0~. Both candidates are positive.",
  "From ~2^x=1/2~ or 4 we get ~x=-1~ or 2. The checks are ~1+8=9~ and ~8+1=9~.");

export const amSubstitutionDeck=assemble(additionalLessons[23],groups,cards,{model:pattern,seed:plot(1,-1,-6,0)},{
  hook:"The same quadratic has roots 3 and −2. Why could it give two real answers in one equation and just one in another?",
  objective:"Choose a substitution that forms a quadratic, solve it and reverse the substitution without losing valid inputs or keeping impossible candidates.",
  success:"I can distinguish candidate u-values from solutions for x, justify each rejection and check every remaining input in the original equation.",
  codes:"0606 · 4.3 · Substitution into a quadratic",
  homework:"Use the quadratic ~u^2-3u-4=0~ in four different equations by replacing u with ~x^2~, ~\\sqrt{x}~, ~\\ln(2x)~ and ~e^x~. Solve each equation. Explain why the negative root is useful in just one of the four cases.",
  examples,notes:[
    ["Recognise","Find a repeated expression and its square. Move all terms to one side or clear a reciprocal first."],
    ["Square","If ~u=(x-p)^2~, keep ~u\\ge0~. Use ~x=p\\pm\\sqrt{u}~ and count zero distance once."],
    ["Fractional powers","A real cube root can take either sign. For ~u=x^{2/3}~, solve ~(\\sqrt[3]{x})^2=u~ before cubing."],
    ["Logarithm","For ~u=\\log_b(mx)~ with ~m>0~, undo the log using ~x=b^u/m~. Every real u is possible."],
    ["Exponential","For ~u=b^x~, require ~u>0~. Replace ~b^{-x}~ by ~1/u~ and recover ~x=\\log_b u~. Check the original equation."]
  ]
});
