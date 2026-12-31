import {advancedLessons} from "./public-advanced-lessons";
import type {FP2DeMoivreModel} from "./public-fp2-de-moivres-theorem-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2DeMoivreModel>();
const a="fp2DeMoivreArgument",b="fp2DeMoivreProduct",c="fp2DeMoivreStep",d="fp2DeMoivreRadius",e="fp2DeMoivreCycle";
const start=(...v:number[])=>[...v,0];

section("Locate the complex number",undefined,10,[1,2,4],
  "A nonzero complex number ~z=x+iy~ has modulus ~r=\\sqrt{x^2+y^2}~ and argument ~\\theta~ measured anticlockwise from the positive real axis. Write ~z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}~. Use radians and choose the principal argument in ~(-\\pi,\\pi]~. Adding ~2\\pi~ leaves the point unchanged. Zero has no argument.",
  ["Choose the correct quadrant","For ~z=-\\sqrt3+i~, the radius is 2. The reference angle is ~\\pi/6~. The real part is negative and the imaginary part positive, so ~z=2e^{5\\pi i/6}~. The conjugate has argument ~-5\\pi/6~. Try reflecting points in the model."]);
ask("Read a quadrant","Write ~z=-3+3i~ as ~re^{i\\theta}~ with principal argument. If ~r=A\\sqrt2~ and ~\\theta=B\\pi~, enter A and B.",
  a,start(3,0),[3,"3/4"],"Equal component magnitudes give a reference angle of ~\\pi/4~.",
  "The modulus is ~\\sqrt{9+9}=3\\sqrt2~.",
  "The point lies in quadrant two. Its argument is ~\\pi-\\pi/4=3\\pi/4~.","ordered");
ask("Settle the boundary","For ~z=-7~, give its principal argument as a multiple of ~\\pi~. Enter just the multiplier.",
  a,start(-4,0),1,"Which endpoint belongs to ~(-\\pi,\\pi]~?",
  "The negative real axis can be reached by either half-turn.",
  "The convention includes ~\\pi~ and excludes ~-\\pi~, giving multiplier 1.");
ask("Remove extra turns","Write the principal argument of ~4e^{17\\pi i/6}~ as a multiple of ~\\pi~.",
  a,start(1,0),"5/6","Subtract a complete turn.",
  "Reduce ~17\\pi/6~ by ~12\\pi/6~.",
  "The result ~5\\pi/6~ belongs to the principal interval.");
ask("Reflect a point","The complex number ~z=2e^{-3\\pi i/4}~ is conjugated. Enter the modulus and principal argument divided by ~\\pi~ of ~\\overline z~.",
  a,start(-3,1),[2,"3/4"],"Reflect in the real axis.",
  "Reflection preserves distance to the origin, so the modulus remains 2.",
  "The sign of the angle reverses to give ~3\\pi/4~.","ordered");
ask("Recover coordinates","Write ~6e^{-i\\pi/3}=A+B\\sqrt3\\,i~. Enter A and B.",
  a,start(2,1),[3,-3],"The angle lies below the real axis.",
  "The real component is ~6\\cos(-\\pi/3)=3~.",
  "The imaginary component is ~6\\sin(-\\pi/3)=-3\\sqrt3~, giving ~B=-3~.","ordered");

section("Explain multiplication and division",undefined,10,[6,7,9,10],
  "For ~z=re^{i\\alpha}~ and ~w=se^{i\\beta}~ with positive moduli, multiplication scales by s and turns through ~\\beta~. Expand the two trigonometric factors. The real coefficient is ~\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta~ and the imaginary one is ~\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta~. These are cosine and sine of the sum. Division undoes the turn and the scaling.",
  ["Two images of one point","Take ~z=2e^{i\\pi/6}~ and ~w=\\frac32e^{i\\pi/3}~. Then ~zw=3e^{i\\pi/2}=3i~, whereas ~z/w=\\frac43 e^{-i\\pi/6}~. Choose angle index one and switch operations to check each radius and direction."]);
ask("Multiply two rotations","For ~z=4e^{i\\pi/3}~ and ~w=3e^{i\\pi/6}~, give the real and imaginary components of ~zw~.",
  b,start(1,0),[0,12],"Combine the angles before finding coordinates.",
  "The modulus is ~4(3)=12~. The angle is ~\\pi/3+\\pi/6=\\pi/2~.",
  "Thus ~zw=12i~, with components 0 and 12.","ordered");
ask("Return to the principal interval","Two nonzero numbers have principal arguments ~5\\pi/6~ and ~3\\pi/4~. What is the principal argument of their product divided by ~\\pi~?",
  b,start(-2,0),"-5/12","Reduce the sum of the arguments.",
  "Their sum is ~19\\pi/12~, which exceeds ~\\pi~.",
  "Subtract ~24\\pi/12~ to obtain ~-5\\pi/12~.");
ask("Divide in the plane","Given ~z=9e^{-2\\pi i/3}~ and ~w=3e^{i\\pi/2}~, enter the modulus and principal argument divided by ~\\pi~ of ~z/w~.",
  b,start(2,1),[3,"5/6"],"Division subtracts the angle of the denominator.",
  "The modulus is 3 and one argument is ~-2\\pi/3-\\pi/2=-7\\pi/6~.",
  "Adding ~2\\pi~ brings the angle to ~5\\pi/6~.","ordered");
ask("Find the multiplier","Multiplication by w takes ~2i~ to ~-8~. Enter the real and imaginary components of w.",
  b,start(4,0),[0,4],"Determine the scale factor and how far to turn.",
  "The modulus is multiplied by 4 and the angle changes from ~\\pi/2~ to ~\\pi~.",
  "Therefore ~w=4e^{i\\pi/2}=4i~. Check ~2i(4i)=-8~.","ordered");
ask("Select an inverse action","Multiplication by ~w=2e^{-i\\pi/5}~ is followed by a second multiplication that restores every point. Which multiplier does this?",
  b,start(-3,1),"~\\tfrac12e^{i\\pi/5}~","Undo both the dilation and the rotation.",
  "A factor of two is undone by one half. A turn of ~-\\pi/5~ is undone by ~\\pi/5~.",
  "The combined multiplier is ~\\frac12e^{i\\pi/5}=1/w~.",["~2e^{i\\pi/5}~","~\\tfrac12e^{-i\\pi/5}~","~\\tfrac12e^{i\\pi/5}~"]);

section("Prove the theorem",undefined,11,[11,12,14,15],
  "For positive integers n, de Moivre's theorem states ~(\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta)~. To prove this by induction, establish the first case, assume the identity for one positive integer k and deduce the next case using the angle addition formulae.",
  ["A proof for every real angle","Put ~u=\\cos\\theta+i\\sin\\theta~. The identity holds at ~n=1~. Suppose ~u^k=\\cos(k\\theta)+i\\sin(k\\theta)~. Multiply by u. The real part is ~\\cos(k\\theta)\\cos\\theta-\\sin(k\\theta)\\sin\\theta=\\cos((k+1)\\theta)~. The imaginary part is ~\\sin(k\\theta)\\cos\\theta+\\cos(k\\theta)\\sin\\theta=\\sin((k+1)\\theta)~. This proves the step and hence the result for all positive integers. For ~z=ru~, also include ~r^n~."]);
ask("Name the assumption","In a proof by induction for ~u=\\cos\\theta+i\\sin\\theta~, what is assumed at the start of the induction step?",
  c,start(2,0),"The identity holds at a fixed positive integer k","The conclusion for the next exponent must still be proved.",
  "First verify the case ~n=1~ directly. In the step take ~u^k=\\cos(k\\theta)+i\\sin(k\\theta)~ for a fixed positive k.",
  "The task is then to deduce the statement at ~k+1~ from that assumption.",["The identity holds at every positive integer","The identity holds at a fixed positive integer k","Only the identity at zero"]);
ask("Track the minus sign","When multiplying ~(\\cos(k\\theta)+i\\sin(k\\theta))(\\cos\\theta+i\\sin\\theta)~, which term reduces the real part by a product of sines?",
  c,start(3,0),"~-\\sin(k\\theta)\\sin\\theta~","Multiply the imaginary terms first.",
  "Their product contains ~i^2=-1~.",
  "The contribution is ~-\\sin(k\\theta)\\sin\\theta~, exactly the second term in the cosine addition formula.",["~-\\sin(k\\theta)\\sin\\theta~","~+\\sin(k\\theta)\\sin\\theta~","~-\\cos(k\\theta)\\cos\\theta~"]);
ask("Interpret the induction step","Suppose ~u=e^{i\\pi/4}~ and ~u^4=-1~. Give the principal argument of ~u^5~ divided by ~\\pi~.",
  c,start(4,1),"-3/4","Add one further turn of ~\\pi/4~.",
  "Multiplying ~u^4~ by u adds ~\\pi/4~ to ~\\pi~.",
  "The angle ~5\\pi/4~ is equivalent to ~-3\\pi/4~.");
ask("Include the modulus","For ~z=2e^{i\\pi/6}~, give the real and imaginary components of ~z^6~.",
  c,start(5,0),[-64,0],"Raise the modulus to the power and multiply the angle by it.",
  "The new modulus is ~2^6=64~. The new angle is ~6\\pi/6=\\pi~.",
  "The point is ~-64~ on the real axis.","ordered");
ask("Check a proof by examples","A calculation verifies the theorem for exponents 1 to 100 and a single angle. Which argument completes a proof for all real angles and positive integers?",
  c,start(6,1),"Verify the base and general induction step for arbitrary angles","Distinguish a pattern from an implication.",
  "Finite checks leave other exponents and angles untested.",
  "Establish the base for an arbitrary angle and derive ~k+1~ from k using identities valid for all real angles.",["Plot another hundred powers","Verify the base and general induction step for arbitrary angles","Check one more angle"]);

section("Extend to negative integers",undefined,10,[16,17,19],
  "For any nonzero z, ~z^0=1~. If ~m>0~ is an integer, ~z^{-m}=1/z^m~. Division gives the reciprocal modulus and reverses the angle. Hence for ~z=re^{i\\theta}~ with ~r>0~, ~z^n=r^ne^{in\\theta}~ holds for every integer n. Only on the unit circle does the reciprocal equal the conjugate.",
  ["Walk backwards","Let ~z=\\frac32e^{i\\pi/3}~. Then ~z^{-2}=\\frac49e^{-2\\pi i/3}=-2/9-(2\\sqrt3/9)i~. The product with ~z^2~ has modulus one and argument zero. In the model compare the two powers, then set the starting modulus to one."]);
ask("Take a reciprocal","Given ~z=5e^{2\\pi i/3}~, enter the modulus of ~1/z~ and its principal argument divided by ~\\pi~.",
  d,start(-2,0),["1/5","-2/3"],"The product with z must be one.",
  "The modulus must be ~1/5~ to cancel 5.",
  "The angle is ~-2\\pi/3~ because it must cancel the original angle.","ordered");
ask("Compute a negative cube","Find the real and imaginary components of ~(2e^{i\\pi/6})^{-3}~.",
  d,start(-3,0),[0,"-1/8"],"Evaluate the angle and modulus separately.",
  "The modulus is ~2^{-3}=1/8~ and the angle is ~-\\pi/2~.",
  "This gives ~-i/8~, with zero real part.","ordered");
ask("Address the excluded point","Which expression has no value under the integer power rule?",
  d,start(0,0),"~0^{-2}~","A negative exponent requires division.",
  "A nonzero number raised to the zeroth power gives one. The reciprocal of a nonzero square also exists.",
  "For ~0^{-2}~ the calculation would require division by zero.",["~(-i)^0~","~(1+i)^{-2}~","~0^{-2}~"]);
ask("Check by repeated squaring","Give the real and imaginary components of ~(1+i)^{-4}~.",
  d,start(-4,0),["-1/4",0],"First square ~1+i~ and use this to check the angle.",
  "Its modulus is ~\\sqrt2~ and its argument is ~\\pi/4~. Power ~-4~ yields modulus ~1/4~ and angle ~-\\pi~.",
  "Hence the result is ~-1/4~. Indeed, ~(1+i)^2=2i~ and its square is ~-4~.","ordered");
ask("Compare two operations","For ~z\\ne0~, determine the positive modulus r for which ~1/z=\\overline z~.",
  d,start(-1,1),1,"Multiply the proposed equality by z.",
  "The equation becomes ~1=z\\overline z=r^2~.",
  "Since r is positive, ~r=1~. At that radius both operations reverse the angle.");

section("Simplify before taking powers",undefined,12,[21,22,24,26],
  "For quotients, first check for a common modulus and subtract the arguments. For points on the unit circle a finite cycle occurs when an integer multiple of the angle is a whole turn. Reduce large exponents using a verified period.",
  ["A quotient with a short cycle","Take ~w=(1+i)/(1-i)~. Both numbers have modulus ~\\sqrt2~ and their arguments differ by ~\\pi/2~, so ~w=i~. As ~w^4=1~, ~w^{203}=w^3=-i~. For the inverse quotient the same four points are visited in reverse order."]);
ask("Shorten a long calculation","Find the real and imaginary components of ~((1+i)/(1-i))^{58}~.",
  e,start(3,0),[-1,0],"Simplify the quotient before raising it to a power.",
  "The quotient is i, for example by multiplying top and bottom by ~1+i~.",
  "Since ~58=4(14)+2~, the power is ~i^2=-1~.","ordered");
ask("Invert the quotient","Find the real and imaginary components of ~((1-i)/(1+i))^{101}~.",
  e,start(5,1),[0,-1],"Use the order of the numerator and denominator to decide the direction.",
  "This quotient equals ~-i~. Its fourth power is one.",
  "As ~101=4(25)+1~, the answer is ~-i~.","ordered");
ask("Find the first return","For ~u=e^{5\\pi i/6}~, find the smallest positive integer n giving ~u^n=1~.",
  e,start(6,0),12,"The angle must be an integer multiple of ~2\\pi~.",
  "We need ~5n\\pi/6=2k\\pi~, so ~5n=12k~.",
  "Since 5 and 12 share no factor above one, the least positive n is 12.");
ask("Reach the negative axis","Given ~w=e^{3\\pi i/5}~, find the smallest positive integer n for which ~w^n=-1~.",
  e,start(8,0),5,"A negative real point of modulus one has angle an odd multiple of ~\\pi~.",
  "The number ~3n/5~ must be an odd integer. Hence n is a multiple of 5.",
  "At ~n=5~ the angle is ~3\\pi~, so this is the first solution.");
ask("Use a negative index in a cycle","For ~u=e^{i\\pi/3}~, write ~u^{-17}=A+B\\sqrt3\\,i~. Enter A and B.",
  e,start(11,1),["1/2","1/2"],"Add complete cycles of six to the exponent.",
  "Since ~u^6=1~ and ~-17+18=1~, the power equals u.",
  "The coordinates are ~1/2~ and ~\\sqrt3/2~, giving ~A=B=1/2~.","ordered");
ask("Test whether a cycle exists","Which fact rules out a positive integer n satisfying ~z^n=1~ for ~z=2e^{i\\pi/2}~?",
  e,start(4,1),"The modulus grows as two to the power n","A return to one requires two conditions.",
  "After four multiplications the angle is a whole turn. However the modulus is then 16.",
  "For every positive n, ~2^n>1~. The angle can repeat without the point returning to one.",["The modulus grows as two to the power n","The angle never completes a turn","The real part stays zero"]);
ask("Combine two powers","For ~z=2e^{i\\pi/3}~ and ~w=4e^{-i\\pi/6}~, give the modulus and principal argument divided by ~\\pi~ of ~z^3/w^2~.",
  e,start(7,0),["1/2","-2/3"],"Subtract the angle of the entire denominator.",
  "The radius is ~2^3/4^2=1/2~. An argument is ~3(\\pi/3)-2(-\\pi/6)=4\\pi/3~.",
  "Subtract ~2\\pi~ to obtain the principal angle ~-2\\pi/3~.","ordered");

section("Check signs and size",undefined,7,[28,29,30],
  "Decide whether rectangular or polar form makes the first step shorter. Keep the modulus separate from the angle. Reduce only by whole turns and check the final modulus against the original expression. For a negative power, multiply back by its positive counterpart.",
  ["A mixed calculation","Let ~z=\\sqrt3-i=2e^{-i\\pi/6}~. Then ~z^{-3}=\\frac18e^{i\\pi/2}=i/8~. Cubing the original number gives ~-8i~, whose product with ~i/8~ is exactly one. This check catches a sign error as well as a missing scale factor."]);
ask("Exit · From rectangular form","Find the real and imaginary components of ~(-1+i\\sqrt3)^6~.",
  c,start(4,0),[64,0],"The base lies in the second quadrant.",
  "Its modulus is 2 and its argument is ~2\\pi/3~.",
  "The sixth power is ~64e^{4\\pi i}=64~.","ordered");
ask("Exit · Divide before raising","Find the real and imaginary components of ~((1+i)/(1-i))^{-7}~.",
  d,start(-3,1),[0,1],"Check the exponent by adding a multiple of the period.",
  "The base is i and ~i^4=1~.",
  "Since ~-7+8=1~, the result is i.","ordered");
ask("Exit · A rotating dilation","A transformation multiplies each point by ~2e^{i\\pi/4}~. Starting at ~-i~, give the real and imaginary components after six applications.",
  b,start(3,0),[-64,0],"Include the initial angle as well as the six turns.",
  "The modulus is ~2^6=64~ and the angle is ~-\\pi/2+6\\pi/4=\\pi~.",
  "The final point is ~64(\\cos\\pi+i\\sin\\pi)=-64~.","ordered");

export const fp2DeMoivreDeck=assemble(advancedLessons.find(l=>l.id==="fp2DeMoivre")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"When a complex number turns through a complete circle, must it return to its starting point?",
  objective:"Explain the geometry of multiplication and division and prove and apply de Moivre's theorem for integer powers.",
  success:"I can justify the induction step, handle a reciprocal and check the final modulus and principal argument.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"Prove the integer power formula for a negative exponent using reciprocals. Evaluate ~(1-\\sqrt3 i)^5~ exactly. Find the first positive exponent taking ~e^{7\\pi i/9}~ to one.",
  examples,notes:[
    ["Argument","Choose the principal angle in ~(-\\pi,\\pi]~."],
    ["Product","Multiply moduli and add arguments."],
    ["Quotient","Divide moduli and subtract arguments when the denominator is nonzero."],
    ["Power","~z^n=r^n(\\cos n\\theta+i\\sin n\\theta)~ for nonzero z and integer n."],
    ["Proof","Use the addition formulae for the induction step and reciprocals for negative powers."]
  ]
});
