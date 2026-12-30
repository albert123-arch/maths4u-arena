import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsPowersModel} from "./public-fp1-squares-cubes-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsPowersModel>();
const a="fp1RootsMerged",b="fp1RootsEvenOdd",c="fp1RootsKeepCopies",d="fp1RootsCubicEliminate",e="fp1RootsHighOrder";
const start=(...v:number[])=>[...v,0];

section("Count images with multiplicity",undefined,10,[1,2,4],
  "If the old roots are ~r_1,\\ldots,r_n~, the monic equation for their squares is formed from all n factors ~y-r_i^2~. Keep a factor for every occurrence. For cubes use ~y-r_i^3~. Two different roots may have the same image, so a list of distinct outputs alone is insufficient.",
  ["Follow an opposite pair","The roots ~-3,1,3~ have squares ~9,1,9~. The required equation is ~(y-9)^2(y-1)=0~, or ~y^3-19y^2+99y-81=0~. Cubing gives ~-27,1,27~ instead, so the cubic is ~(y^2-729)(y-1)=0~. Both equations have degree three."]);
ask("Record all three images","The old roots, in order, are ~-3,1,3~. List the three squared roots in the same order.",
  a,start(3,0),[9,1,9],"Square the whole negative number.",
  "The first two images are ~(-3)^2=9~ and ~1^2=1~.",
  "The third is ~3^2=9~, which must appear again.","ordered");
ask("Find a repeated factor","The roots of ~(x+2)(x-1)(x-2)=0~ are squared. Give the repeated value and its multiplicity, in order.",
  a,start(2,0),[4,2],"Look for the two roots with the same magnitude.",
  "The pair ~-2,2~ maps to four. The root one maps to one.",
  "There are two occurrences of four, so the repeated factor is ~(y-4)^2~.","ordered");
ask("Compare the odd power","The roots ~-4,1,4~ are cubed. Find the new sum and product in order.",
  a,start(4,1),[1,-4096],"Opposite real roots remain opposite under cubing.",
  "The new roots ~-64,1,64~ sum to one.",
  "The product is ~(-64)(1)(64)=-4096~.","ordered");
ask("Construct a coefficient from mapped roots","The old roots are ~-3,1,3~. Find the linear coefficient of the monic cubic for their squares.",
  a,start(3,0),99,"Use the pair products of the three new positions.",
  "They are ~9(1),9(9),1(9)~.",
  "Adding them gives ~9+81+9=99~.");
ask("Avoid losing a branch","Why can simply substituting the positive square root of y into the old equation miss a contribution from a real root?",
  a,start(5,0),"A negative old root may have the same square as a positive one","Compare the two roots of ~x^2-25=0~.",
  "Both five and negative five give 25.",
  "The positive branch alone does not track both positions, so the required repeated factor may be lost.",["A square is always negative","Every old root is positive","A negative old root may have the same square as a positive one","All squares have multiplicity one"]);

section("Separate the even and odd powers",undefined,10,[6,7,9,10],
  "Write ~P(x)=E(x^2)+xO(x^2)~ by grouping even powers and factoring x out of the odd terms. Set ~y=x^2~. At each old root, ~E(y)=-xO(y)~, so ~E(y)^2=yO(y)^2~. The difference is ~P(x)P(-x)~. Each old factor and its reflected partner contribute a multiple of ~y-r_i^2~.",
  ["Square the roots of a cubic","For ~x^3-2x^2-3x+4=0~, take ~E(y)=4-2y~ and ~O(y)=y-3~. Equating squares gives ~(4-2y)^2=y(y-3)^2~. Move the left side to the right to get ~y^3-10y^2+25y-16=0~. The old root one gives a quick check at ~y=1~."]);
ask("Identify the two pieces","Write ~x^3-2x^2-3x+4=E(y)+xO(y)~, where ~y=x^2~. Find ~E(1)~ and ~O(1)~ in order.",
  b,start(1,0),[2,-2],"Take x out of the terms of odd degree.",
  "The even part gives ~E(1)=4-2=2~.",
  "The remaining factor in the odd part gives ~O(1)=1-3=-2~.","ordered");
ask("Reject a proposed square","For ~E(y)=4-2y~ and ~O(y)=y-3~, find ~E(2)^2-2O(2)^2~.",
  b,start(2,0),-2,"A zero difference is required for a squared root.",
  "At two the values are zero and negative one.",
  "The difference is ~0-2(-1)^2=-2~, so two is rejected.");
ask("Change just the constant","For ~x^3-2x^2-3x+2=0~, the squared-root equation is ~y(y-3)^2-(2-2y)^2=0~. Give the linear coefficient and constant.",
  b,start(1,1),[17,-4],"The sign before the second square changes both contributions.",
  "The first part is ~y^3-6y^2+9y~. Subtract ~4-8y+4y^2~.",
  "The linear coefficient is ~9+8=17~ and the constant is ~-4~.","ordered");
ask("Work with a non-monic equation","The roots of ~2x^2-3x+4=0~ are squared. Use ~(2y+4)^2=9y~. Give all three coefficients with positive leading coefficient four.",
  b,start(3,0),[4,7,16],"Move the linear term to the left.",
  "Expand to ~4y^2+16y+16-9y=0~.",
  "The resulting polynomial is ~4y^2+7y+16~.","ordered");
ask("Justify the sign choice","For a monic cubic ~P(x)~, what multiplier on ~P(x)P(-x)~ produces a monic equation in ~y=x^2~?",
  b,start(4,0),-1,"Use the leading terms only.",
  "The product begins with ~x^3(-x)^3=-x^6=-y^3~.",
  "Multiplication by negative one makes the coefficient of ~y^3~ equal to one.");

section("Retain degree four",undefined,11,[11,12,14,15],
  "For a quartic, the expression ~P(x)P(-x)~ has degree eight in x and degree four in ~y=x^2~. If all old powers are even, the odd part is zero. The squared equation must still retain both copies contributed by each opposite pair.",
  ["A quartic with no odd terms","The equation ~x^4-5x^2+4=0~ has roots ~\\pm1,\\pm2~. Substituting ~y=x^2~ gives the two possible values one and four. To count all four positions use ~(y^2-5y+4)^2=0~. Expansion gives ~y^4-10y^3+33y^2-40y+16=0~. Each repeated root is a contact with the horizontal axis."]);
ask("Predict the two contacts","Square all roots of ~(x^2-1)(x^2-4)=0~. Which two distinct values are double roots, in increasing order?",
  c,start(2,0),[1,4],"Each pair of opposite roots has the same square.",
  "The roots ~\\pm1~ both give one.",
  "The roots ~\\pm2~ both give four.","ordered");
ask("Measure the effect of discarding copies","A student replaces the squared images of ~-3,-1,1,3~ by the simple roots one and nine. Find the correct sum minus the sum in the trial.",
  c,start(3,1),10,"Compute with four positions before comparing.",
  "The correct sum is ~1+1+9+9=20~.",
  "The trial sum is ten, so the difference is ten.");
ask("Get the quartic constant","For ~(x^2-1)(x^2-16)=0~, calculate the constant term of the monic quartic whose roots are the old squares.",
  c,start(4,0),256,"The constant in a monic quartic equals its product of roots.",
  "The images are ~1,1,16,16~.",
  "Their product is ~16^2=256~.");
ask("Include an odd term in a quartic","Take ~x^4-3x^2+2x+1=0~. The squared equation is ~(y^2-3y+1)^2-4y=0~. Find its linear coefficient.",
  c,start(2,0),-10,"Isolate just the contributions of degree one.",
  "Inside the square, the cross term between ~-3y~ and one gives ~-6y~.",
  "Subtracting ~4y~ gives the required coefficient ~-10~.");
ask("Use the degree as a check","For ~P(x)=(x^2-25)^2~, all four old positions are squared. What is the multiplicity of 25 in the transformed monic equation?",
  c,start(5,0),4,"Count both signs and both copies.",
  "There are two copies each of five and negative five.",
  "Every one becomes 25, so the equation is ~(y-25)^4=0~.");

section("Cube by eliminating the original root",undefined,10,[16,17,19],
  "Suppose the old equation gives ~x^3=mx+c~ with ~m\\ne0~. Put ~y=x^3~. Then ~y-c=mx~. Cubing both sides eliminates x because ~x^3=y~. The equation becomes ~(y-c)^3=m^3y~. The identity ~x=(y-c)/m~ provides a reverse check.",
  ["Transform a cubic without radicals","For ~x^3-2x-2=0~, set ~y=x^3~. We have ~y-2=2x~ and hence ~(y-2)^3=8y~. Expanding gives ~y^3-6y^2+4y-8=0~. The new sum is six. This also follows by summing ~x^3=2x+2~ over three roots with sum zero."]);
ask("Isolate the original variable","For ~x^3=2x+2~ and ~y=x^3~, write ~x=(y-a)/b~. Give a and b.",
  d,start(2,0),[2,2],"Rearrange the linear relation in x.",
  "We have ~y-2=2x~.",
  "Division by two gives ~x=(y-2)/2~.","ordered");
ask("Reverse the multiplier","For ~x^3=-2x+2~, find the linear coefficient of the monic cubic for ~y=x^3~.",
  d,start(2,1),20,"The cube of the multiplier is negative.",
  "We obtain ~(y-2)^3=-8y~.",
  "The linear term on the left is ~12y~ before moving the right side. It becomes ~20y~.");
ask("Construct a cubed-root equation","For ~x^3=2x+3~, use ~y=x^3~. Give the square, linear and constant coefficients of the new monic cubic.",
  d,start(3,0),[-9,19,-27],"Cube ~y-3=2x~.",
  "Expansion gives ~y^3-9y^2+27y-27=8y~.",
  "Moving the right side left gives the three coefficients ~-9,19,-27~.","ordered");
ask("Find the sum without expanding","The roots of ~x^3-5x-1=0~ are cubed. Find their new sum.",
  d,start(1,0),3,"Add the identities satisfied by the old roots.",
  "The old sum is zero and each cube equals five times the root plus one.",
  "The new sum is ~5(0)+3=3~.");
ask("Handle a vanishing multiplier","For ~x^3=4~, find the monic equation for the three cubed images. Which form keeps all positions?",
  d,start(4,0),"~(y-4)^3=0~","There is no division by a multiplier in this case.",
  "All three complex root positions satisfy ~x^3=4~.",
  "Every cubed value is four, so use three copies of the factor ~y-4~.",["~y-4=0~","~(y-4)^3=0~","~y^3-4=0~","~y^3+4=0~"]);

section("Use an equation to reach a higher power",undefined,12,[21,22,24,26],
  "If transformed roots are ~y_i=r_i^d~, their kth power sum equals the old power sum of order ~dk~. For a monic cubic ~y^3-Ay^2+By-C=0~, the sum of squares is ~A^2-2B~ and the sum of cubes is ~A^3-3AB+3C~. These identities avoid solving for any old roots.",
  ["Find a sixth power in two ways","For roots ~-2,1,2~, the squares are ~4,1,4~ and the cubes are ~-8,1,8~. Using squares gives ~4^3+1+4^3=129~. The cubed-root equation is ~y^3-y^2-64y+64=0~. It gives the same result from ~1^2-2(-64)=129~."]);
ask("Select the required exponent","If ~y_i=r_i^2~, which positive integer k gives ~\\sum y_i^k=\\sum r_i^{10}~ by matching exponents?",
  e,start(2,0),5,"Combine the powers first.",
  "The new power gives ~r_i^{2k}~.",
  "Thus ~2k=10~, so ~k=5~.");
ask("Use opposite cubes","The roots ~-2,1,2~ are cubed and then each image is raised to the third power. Find the sum.",
  e,start(3,1),1,"The combined exponent is odd.",
  "The final powers are the ninth powers of the original roots.",
  "The opposite pair cancels, leaving one.");
ask("Apply the square-sum identity","The cubes of three original roots are the three roots of ~y^3-6y^2+4y-8=0~. Find the sum of sixth powers of the original roots.",
  e,start(2,1),28,"Square the new roots and add.",
  "The new sum is six and the pair sum is four.",
  "Therefore ~6^2-2(4)=28~.");
ask("Use the squared equation instead","The squares of three original roots are the three roots of ~y^3-10y^2+25y-16=0~. Calculate the sum of sixth powers of the original roots.",
  e,start(3,0),298,"This is the sum of cubes of the new roots.",
  "The sum, pair sum and product are ~10,25,16~.",
  "Hence ~10^3-3(10)(25)+3(16)=298~.");
ask("Read the old exponent","For ~y=x^3~, raising each new root to the fourth power corresponds to what exponent on each old root?",
  e,start(4,1),12,"Use the power of a power rule.",
  "We have ~(x^3)^4=x^{3\\cdot4}~.",
  "The combined exponent is twelve.");
ask("Find an eighth power sum","The squared roots of a quadratic have sum seven and product four. Find the sum of eighth powers of the original roots.",
  e,start(4,0),1649,"Use the square-sum identity twice.",
  "The sum of fourth powers is ~7^2-2(4)=41~ and the product of fourth powers is ~4^2=16~.",
  "The next square sum is ~41^2-2(16)=1649~.");
ask("Check the total from the old roots","For roots ~-2,1,2~, find the sum of the fifth powers of their cubes.",
  e,start(5,1),1,"Consider the parity of fifteen.",
  "The new sum is ~(-2)^{15}+1+2^{15}~.",
  "The two terms of equal magnitude have opposite signs, leaving one.");

section("Verify a transformed equation",undefined,7,[28,29,30],
  "Count the root positions and check the degree. Compare the constant with the predicted product, remembering the sign for odd degrees. Check a high power using a second method when the old equation gives a short recurrence.",
  ["Square and cube a quadratic pair","The roots of ~x^2-3x+1=0~ have sum three and product one. Their squares have sum seven and product one, giving ~y^2-7y+1=0~. Their cubes have sum ~3^3-3(1)(3)=18~ and product one, giving ~y^2-18y+1=0~. Thus the sixth power sum is ~18^2-2=322~."]);
ask("Exit · include repeated squares","Square the roots of ~x^2-4=0~. Give the linear coefficient and constant of the new monic quadratic.",
  a,start(2,0),[-8,16],"Both old roots have magnitude two.",
  "The images are four and four.",
  "Expanding ~(y-4)^2~ gives ~y^2-8y+16~.","ordered");
ask("Exit · watch the sign","For ~x^3=-2x+1~, put ~y=x^3~. Find the linear coefficient in the monic cubed-root equation.",
  d,start(1,1),11,"Start with ~y-1=-2x~.",
  "Cubing gives ~(y-1)^3=-8y~.",
  "The coefficient becomes ~3+8=11~.");
ask("Exit · deduce a sixth power sum","For the roots of ~x^2-3x+1=0~, their cubes satisfy ~y^2-18y+1=0~. Find the sixth power sum.",
  e,start(2,1),322,"Square the sum of cubes and correct for their product.",
  "The required sum is ~18^2-2(1)~.",
  "This equals ~324-2=322~.");

export const fp1RootsPowersDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsPowers")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can two different roots become a repeated root without changing the degree of the equation?",
  objective:"Derive equations for squares and cubes, preserve repeated positions and use transformed coefficients to find higher power sums.",
  success:"I can eliminate x without choosing a square-root branch and verify a high power sum by a second route.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Powers of roots",
  homework:"For ~x^3-3x-1=0~, form the monic equation for the squared roots. Derive the equation for the cubed roots separately. Find the sixth power sum using both equations and explain why the two results agree.",
  examples,notes:[
    ["Multiplicity","Give every root position its own factor."],
    ["Squares","Separate the even powers and the odd powers before eliminating x."],
    ["Cubes","Isolate a multiple of x and cube the resulting identity."],
    ["Power sums","Multiply the old transformation exponent by the new power."],
    ["Check","The product of mapped roots must have the expected sign in the constant."]
  ]
});
