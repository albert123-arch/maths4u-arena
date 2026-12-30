import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsFractionalModel} from "./public-fp1-reciprocal-fractional-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsFractionalModel>();
const a="fp1RootsReverse",b="fp1RootsReciprocalShift",c="fp1RootsFractionMap",d="fp1RootsDegreeLoss",e="fp1RootsExcluded";
const start=(...v:number[])=>[...v,0];

section("Reverse the complete coefficient list",undefined,10,[1,2,4],
  "For a polynomial ~P(x)~ of degree n, first check ~P(0)\\ne0~. To replace each root by its reciprocal set ~y=1/x~. Then ~x=1/y~ and the new equation is ~y^nP(1/y)=0~. Recording a zero for each absent power keeps every coefficient in its correct place.",
  ["Keep the missing square term","For ~3x^3-7x+5=0~, no root is zero. Substitution gives ~3/y^3-7/y+5=0~. Multiplying by ~y^3~ gives ~5y^3-7y^2+3=0~. The list ~3,0,-7,5~ has reversed to ~5,-7,0,3~. The new constant three rules out an extra root at zero."]);
ask("Reverse with a gap","For ~P(x)=2x^3-x^2+5~, give the four coefficients of ~y^3P(1/y)~ in descending order.",
  a,start(5,0),[5,0,-1,2],"Include the coefficient of x even though x is absent.",
  "The complete old list is ~2,-1,0,5~.",
  "Expansion gives ~5y^3-y+2~, with list ~5,0,-1,2~.","ordered");
ask("Check the new product","A quartic ~2x^4-x^2+3=0~ has four roots counted with multiplicity. Find the product of their reciprocals.",
  a,start(3,1),"2/3","Use the ratio of the constant to the leading coefficient for an even degree.",
  "The product of the original roots is ~3/2~.",
  "The product of their reciprocals is ~2/3~.");
ask("Recover an old coefficient","For ~P(x)=4x^3+ax^2-3x+2~, the coefficient of y in ~y^3P(1/y)~ is 11. Find a.",
  a,start(4,0),11,"Trace the term containing a through the substitution.",
  "It becomes ~y^3(a/y^2)=ay~.",
  "Thus ~a=11~.");
ask("Count the remaining positions","A student reverses the coefficients of ~2x^4-x^2=0~. How many root positions have finite reciprocal images?",
  a,start(0,1),2,"Factor out the highest possible power of x.",
  "The factorisation is ~x^2(2x^2-1)=0~. Two positions are zero.",
  "The two non-zero roots have reciprocals. The reversed equation is ~-y^2+2=0~.");
ask("Verify the root sum","For the roots of ~2x^3+4x^2-5x+2=0~, find the sum of their reciprocals.",
  a,start(2,0),"5/2","Read the first two coefficients after reversal.",
  "The reversed polynomial is ~2y^3-5y^2+4y+2~.",
  "Its root sum is ~-(-5)/2=5/2~.");

section("Shift before taking the reciprocal",undefined,10,[6,7,9,10],
  "The rule ~y=1/(x-h)~ excludes the old input h. Test ~P(h)~ first. To recover x, use ~x=h+1/y~ and multiply the substituted equation by ~y^n~. The leading entry after clearing is ~P(h)~.",
  ["Check the shift before expanding","Take ~P(x)=x^2-5x+2~ and ~y=1/(x-1)~. Since ~P(1)=-2~, every root has a finite image. Put ~x=1+1/y~. Then ~P(x)=-2-3/y+1/y^2~. Clearing gives ~-2y^2-3y+1=0~. Multiplication by negative one gives the equivalent equation ~2y^2+3y-1=0~."]);
ask("Track one negative denominator","Apply ~y=1/(x-2)~ to the old root ~x=-2~. Find y.",
  b,start(2,0),"-1/4","Subtract before dividing.",
  "The divisor is ~-2-2=-4~.",
  "The image is ~-1/4~.");
ask("Check repeated forbidden roots","A polynomial has roots ~-2,1,1,4~. Under ~y=1/(x-1)~, how many positions are undefined and how many have finite images? Give the counts in that order.",
  b,start(1,1),[2,2],"Test each copy of the repeated root.",
  "Both copies of one give zero denominators.",
  "The roots negative two and four are allowed. The counts are two and two.","ordered");
ask("Choose the inverse of a shifted reciprocal","If ~y=1/(x-3)~, which expression for x is valid for a non-zero y?",
  b,start(3,0),"~3+1/y~","First invert both sides.",
  "We get ~1/y=x-3~.",
  "Adding three gives ~x=3+1/y~.",["~1/(y-3)~","~1/y-3~","~3+1/y~","~y+1/3~"]);
ask("Construct the new equation","Let ~P(x)=x^2-x-4~. For ~y=1/(x-2)~, give the three coefficients of ~y^2P(2+1/y)~ in descending order.",
  b,start(2,0),[-2,3,1],"Keep the sign of the leading entry as obtained.",
  "The original test gives ~P(2)=-2~. Expansion gives ~P(2+1/y)=-2+3/y+1/y^2~.",
  "Multiplication by ~y^2~ gives the list ~-2,3,1~.","ordered");
ask("Find an excluded parameter","For ~P(x)=x^3-5x+k~, the rule ~y=1/(x-4)~ fails at one old root. Find k.",
  b,start(4,0),-44,"This happens if four is an old root.",
  "Set ~P(4)=64-20+k=0~.",
  "Thus ~k=-44~.");

section("Invert a fraction involving x twice",undefined,11,[11,12,14,15],
  "Write ~y=(ax+b)/(cx+d)~. Check that the old roots avoid the zero of ~cx+d~. Cross multiplication gives ~(cy-a)x=b-dy~. The inverse ~x=(b-dy)/(cy-a)~ needs ~cy-a\\ne0~. For a reversible rule we also require ~ad-bc\\ne0~.",
  ["Collect the old variable on one side","For ~y=(2x+1)/(x+1)~ and ~P(x)=x^2-3x+1~, the old input ~-1~ is safe to exclude since ~P(-1)=5~. Solving gives ~x=(1-y)/(y-2)~. Clear the square denominator to get ~(1-y)^2-3(1-y)(y-2)+(y-2)^2=0~. Hence ~5y^2-15y+11=0~. Substitution of two gives one, so the excluded output is absent."]);
ask("Recover a particular input","A root is sent to ~y=5/2~ by ~y=(2x+1)/(x+1)~. Find x.",
  c,start(1,0),-3,"Clear both denominators.",
  "We have ~5(x+1)=2(2x+1)~.",
  "Thus ~5x+5=4x+2~ and ~x=-3~.");
ask("Identify the excluded output","For ~y=(2x+1)/(x+2)~, which value of y would make the coefficient of x zero in the inverse calculation?",
  c,start(1,1),2,"Collect the terms in x first.",
  "We obtain ~(y-2)x=1-2y~.",
  "At ~y=2~ the left side is zero and the right side is ~-3~, so this output cannot occur.");
ask("Detect a constant rule","For what k does ~y=(2x+k)/(x+2)~ give the same output at every allowed input?",
  c,start(4,1),4,"The numerator must be proportional to the denominator.",
  "The leading terms force the factor to be two.",
  "Then ~2x+k=2(x+2)~ gives ~k=4~. The input ~-2~ remains excluded.");
ask("Find the correct signs","For ~y=(3x-4)/(2x+5)~, write the inverse as ~x=(ay+b)/(2y-3)~. Give a and b.",
  c,start(3,0),[-5,-4],"Keep the specified denominator.",
  "From ~2xy+5y=3x-4~ obtain ~(2y-3)x=-5y-4~.",
  "Division gives ~a=-5,b=-4~.","ordered");
ask("Explain failed inversion","Why does ~y=(2x+2)/(x+1)~ fail to identify a unique x when ~y=2~?",
  c,start(2,0),"Every allowed input has that output","Factor the numerator.",
  "It equals ~2(x+1)~. Division by ~x+1~ gives two wherever the rule is defined.",
  "Any input except ~-1~ is possible, so the inverse is not unique.",["Every allowed input has that output","Only the zero input is allowed","The denominator is always zero","The numerator never equals twice the denominator"]);

section("Explain a drop in degree",undefined,10,[16,17,19],
  "With ~y=(x+1)/(x-h)~ and ~h\\ne-1~, the inverse is ~x=(hy+1)/(y-1)~. For an old quadratic, clearing the denominator gives a square coefficient equal to ~P(h)~. If this vanishes, inspect the old roots before claiming two new ones.",
  ["One root has no image","Let ~P(x)=x^2-3x+2~ and ~y=(x+1)/(x-1)~. The old roots are one and two. The first is forbidden and the second maps to three. Substitution gives ~(y+1)^2-3(y+1)(y-1)+2(y-1)^2=0~. The square terms cancel, leaving ~-2y+6=0~. Only the finite image three remains."]);
ask("Evaluate the leading entry","For ~P(x)=x^2-2x+2~ and ~y=(x+1)/(x-1)~, find the coefficient of ~y^2~ in ~(y-1)^2P((y+1)/(y-1))~.",
  d,start(2,0),1,"Evaluate the old polynomial at the forbidden input.",
  "The leading entry is ~P(1)~.",
  "This is ~1-2+2=1~.");
ask("Find a degree loss","Let ~P(x)=x^2-sx+2~. For which s does ~y=(x+1)/(x-1)~ exclude an old root?",
  d,start(3,0),3,"The excluded input must be a root.",
  "Set ~P(1)=1-s+2=0~.",
  "The required parameter is ~s=3~.");
ask("Keep the surviving image","The roots are one and two. Replace each by ~(x+1)/(x-1)~ when defined. Give the only finite image.",
  d,start(3,0),3,"Check both denominators.",
  "At one the expression is undefined.",
  "The other root gives ~(2+1)/(2-1)=3~.");
ask("Change the denominator","Take ~P(x)=x^2-4x+2~. With ~y=(x+1)/(x+2)~, find the leading coefficient of ~(y-1)^2P((1-2y)/(y-1))~.",
  d,start(4,1),14,"The new forbidden input is negative two.",
  "The square coefficient is ~P(-2)~.",
  "We get ~4+8+2=14~.");
ask("Count a double loss","The equation is ~(x-1)^2(x+3)=0~. Under ~y=(x+1)/(x-1)~, what is the degree of the equation obtained by clearing the full cubic denominator?",
  d,start(5,0),1,"Two copies of the root one are forbidden.",
  "Since ~x-1=2/(y-1)~, its square contributes only a constant to the cleared numerator.",
  "The factor ~x+3~ contributes one linear factor. The degree is one.");

section("Check the inverse restriction directly",undefined,12,[21,22,24,26],
  "For ~y=3+k/(x-2)~, with k non-zero, check the excluded input two and the excluded output three separately. After substitution, evaluate the cleared polynomial at three using its expanded or factored polynomial form. The original fraction itself is undefined there.",
  ["A cubic with a forbidden output","Suppose ~x^3-1=0~ and ~y=3+2/(x-2)~. Here ~P(2)=7~. Use ~x=2+2/(y-3)~ to obtain ~Q(y)=[2(y-3)+2]^3-(y-3)^3~. The leading coefficient is seven. Substitution gives ~Q(3)=2^3=8~, so the forbidden output is absent."]);
ask("Identify the inverse denominator","For ~y=3+2/(x-2)~, find the value of y excluded by the inverse.",
  e,start(2,0),3,"First subtract three from the new value.",
  "The inverse is ~x=2+2/(y-3)~.",
  "It excludes ~y=3~.");
ask("Check a quartic output","Let ~Q(y)=[2(y-3)+2]^4-(y-3)^4~. Find ~Q(3)~.",
  e,start(2,1),16,"Evaluate the polynomial directly.",
  "Both occurrences of ~y-3~ become zero.",
  "The result is ~2^4-0^4=16~.");
ask("Separate the input test from the output test","For ~P(x)=x^3-1~ and ~Q(y)=[2(y-3)+3]^3-(y-3)^3~, give ~P(2)~ and ~Q(3)~ in order.",
  e,start(3,0),[7,27],"Use the correct variable in each polynomial.",
  "We get ~P(2)=8-1=7~.",
  "The second value is ~Q(3)=3^3-0=27~.","ordered");
ask("Read the leading term","For ~Q(y)=[2(y-3)+4]^4-(y-3)^4~, find the coefficient of ~y^4~.",
  e,start(4,1),15,"Consider only the leading terms in each bracket.",
  "The first fourth power gives ~2^4y^4~ and the second gives ~y^4~.",
  "Subtracting leaves coefficient 15.");
ask("Test a zero numerator","What goes wrong with the proposed inverse of ~y=3+k/(x-2)~ when ~k=0~?",
  e,start(5,0),"All permitted inputs give the excluded inverse value three","Evaluate the forward rule first.",
  "For every ~x\\ne2~, the rule reduces to ~y=3~.",
  "There is no way to divide by ~y-3~ to recover the old root.",["The old input two becomes allowed","All permitted inputs give the excluded inverse value three","There are no permitted inputs","The inverse still recovers a unique root"]);
ask("Find the image of a known root","For ~x^4-1=0~, take the root ~x=-1~ and use ~y=3+3/(x-2)~. Find the image.",
  e,start(3,1),2,"The input is allowed.",
  "We get ~3+3/(-3)~.",
  "The image is ~3-1=2~.");
ask("Use a transformed product","For ~x^3-1=0~, let ~y=3+1/(x-2)~. The cleared polynomial is ~(2y-5)^3-(y-3)^3~. Find the product of the three new roots.",
  e,start(1,0),14,"Read the constant and leading terms separately.",
  "The constant is ~-125+27=-98~ and the leading coefficient is ~8-1=7~.",
  "A cubic has product equal to the negative constant divided by its leading coefficient. This gives ~98/7=14~.");

section("Select an efficient check",undefined,7,[28,29,30],
  "Keep a list of the old forbidden input, the inverse restriction, the expected degree and a coefficient or known image that can be checked. An apparent degree loss deserves an explanation in terms of the original rule.",
  ["A different fractional map","Let ~P(x)=x^3-3x^2+4x-1~ and ~y=x/(x+1)~. We have ~P(-1)=-9~. The inverse gives ~x=y/(1-y)~. Multiply by ~(1-y)^3~ to get ~y^3-3y^2(1-y)+4y(1-y)^2-(1-y)^3=0~. This is ~9y^3-14y^2+7y-1=0~. Its value at the excluded output one is one."]);
ask("Exit · preserve a zero slot","Let ~P(x)=5x^4-3x+8~. Give the leading and constant coefficients of ~y^4P(1/y)~.",
  a,start(3,1),[8,5],"Interchange the ends of the list.",
  "The old constant becomes the new leading coefficient eight.",
  "The old leading coefficient becomes the new constant five.","ordered");
ask("Exit · use a shifted reciprocal","For ~P(x)=x^2-4x+1~, find the leading coefficient of ~y^2P(2+1/y)~.",
  b,start(2,0),-3,"Evaluate at the old excluded input.",
  "We have ~P(2)=4-8+1~.",
  "Thus the leading coefficient is ~-3~, so both images are finite.");
ask("Exit · check both exclusions","For ~y=(2x+3)/(x+1)~, give the excluded old input and then the excluded output.",
  c,start(3,0),[-1,2],"Check both denominator expressions.",
  "The forward denominator vanishes at ~x=-1~.",
  "Solving gives ~x=(3-y)/(y-2)~, which excludes ~y=2~.","ordered");

export const fp1RootsFractionalDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsFractional")!,groups,cards,{model:a,seed:start(5,0)},{
  hook:"If a cubic becomes a quadratic after you clear the denominators, where did the third root go?",
  objective:"Construct equations for reciprocal, shifted reciprocal and fractional linear images, explaining restrictions and changes in degree.",
  success:"I can test forbidden inputs, find an inverse, clear the denominator and check the result at an excluded output.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Fractional substitutions",
  homework:"For ~P(x)=x^3-2x^2-3x+5~, form the equation for reciprocal roots. Next transform the original roots using ~y=(x+2)/(x-1)~ and check both exclusions. Use the new coefficients to find the sum and product of the fractional images.",
  examples,notes:[
    ["Reversal","Include zeros for missing powers before reversing a list."],
    ["Old input","Test the original polynomial at each forbidden input."],
    ["Inverse","Collect every term containing the old variable on one side."],
    ["Degree","A forbidden root has no finite image."],
    ["New output","Substitute an excluded value into the cleared polynomial to check it."]
  ]
});
