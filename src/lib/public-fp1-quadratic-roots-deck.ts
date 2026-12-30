import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsQuadraticModel} from "./public-fp1-quadratic-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsQuadraticModel>();
const a="fp1RootFactors",b="fp1RootSigns",c="fp1RootSeparation",d="fp1RootRatio",e="fp1RootConjugate";
const start=(...v:number[])=>[...v,0];

section("Connect the factors to the coefficients",undefined,10,[1,2,4],
  "Let ~\\alpha~ and ~\\beta~ denote the two roots of ~ax^2+bx+c=0~, with ~a\\ne0~. Repeated roots are counted twice. Expanding ~a(x-\\alpha)(x-\\beta)~ gives ~ax^2-a(\\alpha+\\beta)x+a\\alpha\\beta~. Comparing coefficients gives the sum ~S=\\alpha+\\beta=-b/a~ and the product ~P=\\alpha\\beta=c/a~.",
  ["Why the linear coefficient changes sign","With roots ~-2~ and 3, the factors are ~x+2~ and ~x-3~. Their product is ~x^2-x-6~. Doubling the whole equation gives ~2x^2-2x-12=0~. Both equations have ~S=1~ and ~P=-6~. Only the ratios of the coefficients matter for these two quantities."]);
ask("Read two roots","For ~(x+2)(x-3)=0~, give the roots in increasing order.",
  a,start(3,0),[-2,3],"Make one factor zero at a time.",
  "The first factor vanishes at ~x=-2~.",
  "The second vanishes at ~x=3~, giving the ordered pair ~-2,3~.","ordered");
ask("Connect sum and product","The roots are ~-2~ and 4. Give their sum and then their product.",
  a,start(4,0),[2,-8],"Add before multiplying.",
  "The sum is ~-2+4=2~.",
  "The product is ~(-2)(4)=-8~.","ordered");
ask("Recover the linear coefficient","A quadratic with leading coefficient one has roots ~-2~ and 5. What is the coefficient of x?",
  a,start(5,0),-3,"Use the coefficient in the expanded product.",
  "The root sum is ~-2+5=3~.",
  "The linear coefficient is the negative of this sum, giving ~-3~.");
ask("Scale the equation","A quadratic has roots ~-2~ and 3 and leading coefficient two. Write it as ~2x^2+bx+c=0~. Give b and c in order.",
  a,start(3,1),[-2,-12],"Start with twice the product of the two factors.",
  "The product before scaling is ~x^2-x-6~.",
  "Multiplication by two gives ~2x^2-2x-12~, so ~b=-2,c=-12~.","ordered");
ask("Count a repeated root","If ~(x+2)^2=0~, find the sum of the roots with multiplicity.",
  a,start(-2,0),-4,"Count both linear factors.",
  "The two roots are both ~-2~.",
  "Their sum is ~-2-2=-4~.");

section("Divide by the leading coefficient",undefined,10,[6,7,9,10],
  "In a quadratic with leading coefficient other than one, divide both coefficient comparisons by a. In particular a negative product for a real quadratic implies two real roots of opposite signs. The discriminant ~D=b^2-4ac~ is then positive because ~ac<0~.",
  ["Use the ratios without solving","For ~2x^2+5x-3=0~, the root sum is ~-5/2~ and the product is ~-3/2~. As a check, the polynomial factors as ~(2x-1)(x+3)~. Its roots ~1/2~ and ~-3~ give those same two ratios. Changing only the sign of b reverses the sum and keeps the product fixed."]);
ask("Read a fractional sum","Without solving ~2x^2+5x-3=0~, find the sum of its roots.",
  b,start(5,0),"-5/2","Identify the signs of a and b.",
  "Here ~a=2~ and ~b=5~.",
  "Use ~-b/a=-5/2~.");
ask("Read a fractional product","Find the product of the roots of ~2x^2-4x-3=0~.",
  b,start(4,1),"-3/2","The linear coefficient is not needed.",
  "The constant is ~-3~ and the leading coefficient is two.",
  "Their ratio gives ~c/a=-3/2~.");
ask("Change one sign","The roots of ~2x^2+6x-3=0~ have sum ~-3~. Find the sum after replacing the linear coefficient by ~-6~.",
  b,start(6,0),3,"Use the new value of b.",
  "The new sum is ~-(-6)/2~.",
  "This gives positive three.");
ask("Infer the signs","For real b, which statement holds for the two roots of ~2x^2+bx-3=0~?",
  b,start(0,0),"The roots are real and have opposite signs","Check the discriminant and product.",
  "The discriminant is ~b^2+24>0~, so both roots are real and distinct.",
  "The product ~-3/2~ is negative, forcing opposite signs.",["Both roots are positive","Both roots are negative","One root is zero","The roots are real and have opposite signs"]);
ask("Work with a negative leading coefficient","The equation ~-4x^2+7x+6=0~ has roots ~\\alpha,\\beta~. Find ~\\alpha+\\beta~.",
  b,start(7,1),"7/4","Keep the signs of both coefficients.",
  "The root sum is ~-7/(-4)~.",
  "The negatives cancel, giving ~7/4~.");

section("Rebuild a quadratic from its roots",undefined,11,[11,12,14,15],
  "A monic polynomial has leading coefficient one. A monic quadratic with root sum S and product P is ~x^2-Sx+P~. For two real roots with midpoint m and half gap h, write them as ~m-h~ and ~m+h~. Then ~S=2m~ and ~P=m^2-h^2~.",
  ["Use a known separation","Suppose the sum of two real roots is six and they are four units apart, meaning ~\\lvert\\alpha-\\beta\\rvert=4~. The midpoint is three and the half gap is two. The roots are one and five. The product is five, giving ~x^2-6x+5=0~. Substitution of either root gives zero."]);
ask("Find the midpoint","The sum of two real roots is six. What is their midpoint?",
  c,start(2,0),3,"Average the two roots.",
  "The midpoint is half the sum.",
  "It is ~6/2=3~.");
ask("Recover a pair from the gap","Two real roots have sum six and are six units apart. Give the roots in increasing order.",
  c,start(3,0),[0,6],"Calculate the midpoint and the half gap.",
  "The midpoint is three and the half gap is three.",
  "The roots are ~3-3=0~ and ~3+3=6~.","ordered");
ask("Find a constant from the gap","The roots of ~x^2-6x+c=0~ are eight units apart. Determine c.",
  c,start(4,0),-7,"The roots lie four units either side of their midpoint.",
  "The midpoint is three. The product is ~3^2-4^2=-7~.",
  "The polynomial is monic, so c equals that product.");
ask("Construct a symmetric pair","The roots of a monic quadratic are equally spaced about zero and are four units apart. Give the linear coefficient and then the constant.",
  c,start(2,1),[0,-4],"Find both roots from the half gap.",
  "The roots are ~-2~ and 2. Their sum is zero and their product is ~-4~.",
  "The equation is ~x^2-4=0~, so the requested coefficients are zero and negative four.","ordered");
ask("Clear the denominators","A quadratic has root sum ~5/3~ and product ~-2/3~. Write it as ~3x^2+bx+c=0~. Find b and c in order.",
  c,start(1,0),[-5,-2],"Begin with the monic equation.",
  "The equation is ~x^2-(5/3)x-2/3=0~.",
  "Multiply throughout by three to get ~3x^2-5x-2=0~.","ordered");

section("Use a relationship between roots",undefined,10,[16,17,19],
  "If one root is a multiple of the other, write the pair as t and ~kt~. Then ~S=(1+k)t~ and ~P=kt^2~. Use a known sum to find t or a known product to find possible values of t. Check every sign allowed by the question.",
  ["Two positive roots in ratio one to two","Suppose ~x^2-12x+c=0~ has positive roots t and ~2t~. The sum is twelve, so ~3t=12~ and ~t=4~. Their product gives ~c=2(4^2)=32~. The factors ~x-4~ and ~x-8~ confirm the relation and the given linear coefficient."]);
ask("Use a two-to-one relationship","Two positive roots are t and ~2t~ and their sum is twelve. Find t.",
  d,start(4,0),4,"Express the sum using only t.",
  "The equation is ~t+2t=12~.",
  "Division by three gives ~t=4~.");
ask("Change the ratio","The positive roots of ~x^2-12x+c=0~ are in ratio one to three. Find c.",
  d,start(3,1),27,"Let the smaller root be t.",
  "The sum gives ~4t=12~, hence the roots are three and nine.",
  "Their product is 27, equal to c.");
ask("Find the missing linear coefficient","A monic quadratic has positive roots t and ~2t~ with product 50. Find the coefficient of x.",
  d,start(5,0),-15,"Use the product to find the smaller root.",
  "We obtain ~2t^2=50~, so positivity gives ~t=5~.",
  "The roots sum to 15, hence the linear coefficient is ~-15~.");
ask("Keep both signs","For real roots t and ~3t~ with product 12, give the two possible values of their sum in increasing order.",
  d,start(2,1),[-8,8],"No positivity assumption is given.",
  "The equation ~3t^2=12~ gives ~t=-2~ or ~t=2~.",
  "The sum is ~4t~, giving ~-8~ or 8.","ordered");
ask("Determine a leading coefficient","An equation ~ax^2-18x+36=0~ has positive roots t and ~2t~. Find a.",
  d,start(6,0),2,"Determine the ratio of the product to the sum.",
  "From the coefficients ~P/S=36/18=2~. From the roots ~P/S=2t/3~, so ~t=3~.",
  "The sum is nine and ~18/a=9~, giving ~a=2~.");

section("Check real, repeated and non-real roots",undefined,12,[21,22,24,26],
  "The root identities hold for complex roots too. Write ~i^2=-1~. For a real quadratic, non-real roots form a conjugate pair ~m-hi,m+hi~ with real ~h\\ne0~. The sum is ~2m~ and the product is ~m^2+h^2~. A negative discriminant indicates no real roots.",
  ["Two pairs with the same sum","The real pair ~2-3,2+3~ has sum four and product ~4-9=-5~. The pair ~2-3i,2+3i~ also has sum four, but its product is ~4-9i^2=13~. The second pair therefore gives ~x^2-4x+13=0~. Its discriminant ~16-52=-36~ confirms the roots are non-real."]);
ask("Compare real displacements","The roots are ~2-2~ and ~2+2~. Find their product.",
  e,start(2,0),0,"Use a difference of squares.",
  "The product is ~2^2-2^2~.",
  "It is zero, so one root is zero.");
ask("Use imaginary displacements","Find the product of ~2-2i~ and ~2+2i~, where ~i^2=-1~.",
  e,start(2,1),8,"Use the same difference of squares with the imaginary unit.",
  "The product equals ~4-4i^2~.",
  "Since ~i^2=-1~, this is ~4+4=8~.");
ask("Construct a real quadratic","A monic quadratic with real coefficients has a root ~2+3i~. Give the linear coefficient and then the constant.",
  e,start(3,1),[-4,13],"Find the conjugate root.",
  "The other root is ~2-3i~, so the sum is four and the product is ~4+9=13~.",
  "The equation is ~x^2-4x+13=0~.","ordered");
ask("Find the discriminant","The quadratic has roots ~2\\pm4i~ and leading coefficient one. Find the discriminant.",
  e,start(4,1),-64,"Build the monic equation first.",
  "The sum is four and the product is ~4+16=20~. Thus ~b=-4~ and ~c=20~.",
  "The discriminant is ~16-4(20)=-64~.");
ask("Collapse the gap","For which value of c does ~x^2-4x+c=0~ have a repeated root?",
  e,start(0,0),4,"The repeated root is half the sum.",
  "Both roots must equal two.",
  "Their product is four, so ~c=4~.");
ask("Recover an imaginary component","The roots of ~x^2-4x+29=0~ are ~2\\pm hi~ with ~h>0~. Determine h.",
  e,start(5,1),5,"Use the product of the conjugates.",
  "The equation ~4+h^2=29~ gives ~h^2=25~.",
  "The positive value is five.");
ask("Avoid an invalid conclusion","A real monic quadratic has root sum four and root product five. Which description is correct?",
  e,start(1,1),"A non-real conjugate pair","A positive product alone does not imply real roots.",
  "The equation is ~x^2-4x+5=0~ and its discriminant is ~16-20=-4~.",
  "Its roots are ~2+i~ and ~2-i~, a non-real conjugate pair.",["Two positive real roots","A non-real conjugate pair","Two equal real roots","Two negative real roots"]);

section("Verify both coefficient comparisons",undefined,7,[28,29,30],
  "A proposed pair must satisfy both sum and product. When a parameter is present, use one relation to determine it and the other as an independent check. If an equation is multiplied by a constant, the entire equation must be scaled.",
  ["Determine a constant from one root","Suppose ~3x^2-11x+c=0~ has one root three. The sum is ~11/3~, so the other root is ~11/3-3=2/3~. Their product is two, giving ~c/3=2~ and ~c=6~. Substitution checks ~3(9)-11(3)+6=0~."]);
ask("Exit · find a second root","One root of ~3x^2-11x+6=0~ is three. Find the other root as a fraction.",
  b,start(3,1),"2/3","Use the sum or the product.",
  "The product is ~6/3=2~.",
  "Divide by the known root three to get ~2/3~.");
ask("Exit · restore a leading coefficient","Two roots have sum six and product five. Find b and c in ~4x^2+bx+c=0~, in that order.",
  c,start(2,0),[-24,20],"Build the monic quadratic first.",
  "The monic equation is ~x^2-6x+5=0~.",
  "Multiplying by four gives ~4x^2-24x+20=0~.","ordered");
ask("Exit · use a relationship","Two positive roots have sum sixteen and one is three times the other. Find their product.",
  d,start(3,1),48,"Write the roots as t and ~3t~.",
  "The sum gives ~4t=16~, so the roots are four and twelve.",
  "Their product is 48.");

export const fp1RootsQuadraticDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsQuadratic")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can two quadratics have different coefficients but exactly the same pair of roots?",
  objective:"Use the coefficients of a quadratic to recover the sum and product of its roots, rebuild an equation and determine an unknown parameter.",
  success:"I can check signs and scale factors and use both root relations even when individual roots are unknown.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Quadratic equations",
  homework:"A quadratic ~2x^2-bx+c=0~ has real roots five units apart with midpoint three halves. Determine both roots and use them to find b and c. Check the discriminant and explain how it records the given gap.",
  examples,notes:[
    ["Factors","A root at a gives a factor of x minus a."],
    ["Sum","Divide the negative linear coefficient by the leading coefficient."],
    ["Product","Divide the constant by the leading coefficient."],
    ["Reconstruction","Use the root sum and product in a monic equation before rescaling."],
    ["Checks","Count multiplicity and keep every sign allowed by the conditions."]
  ]
});
