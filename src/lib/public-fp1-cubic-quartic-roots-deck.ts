import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsCubicQuarticModel} from "./public-fp1-cubic-quartic-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsCubicQuarticModel>();
const a="fp1RootCubic",b="fp1RootPairPositions",c="fp1RootTriplePositions",d="fp1RootEvenQuartic",e="fp1RootMultiply";
const start=(...v:number[])=>[...v,0];

section("Compare the coefficients of a cubic",undefined,10,[1,2,4],
  "For ~ax^3+bx^2+cx+d=0~ with ~a\\ne0~, let the roots be ~\\alpha,\\beta,\\gamma~. Expanding the three linear factors gives the sum ~S=\\alpha+\\beta+\\gamma=-b/a~, the pair sum ~P=\\alpha\\beta+\\alpha\\gamma+\\beta\\gamma=c/a~ and the product ~T=\\alpha\\beta\\gamma=-d/a~. Each selected root contributes a minus sign in the expansion.",
  ["Check the signs independently","The equation ~2x^3-6x^2-12x+16=0~ has ~S=3,P=-6,T=-8~. The factorisation ~2(x+2)(x-1)(x-4)~ checks this. The roots are ~-2,1,4~. The pairs give ~-2-8+4=-6~ and the product is ~-8~. The constant has the opposite sign to the product here."]);
ask("Add the roots","The roots are ~-2,1,4~. What is the coefficient of ~x^2~ in the monic cubic with these roots?",
  a,start(4,0),-3,"The leading coefficient of a monic polynomial is one.",
  "The sum is ~-2+1+4=3~.",
  "The coefficient of ~x^2~ is the negative of the sum, giving ~-3~.");
ask("Read a non-monic cubic","For ~2x^3-6x^2-12x+16=0~, give the sum of the roots and then the sum of their pair products.",
  a,start(4,1),[3,-6],"Use the coefficients after dividing by two.",
  "The negative of the normalised quadratic coefficient is ~-(-6)/2=3~.",
  "The normalised linear coefficient is ~-12/2=-6~.","ordered");
ask("Check the constant sign","Find the product of the roots of ~2x^3-8x^2-14x+20=0~.",
  a,start(5,1),-10,"The constant uses three minus signs in the factored form.",
  "For a cubic the full product is ~-d/a~.",
  "This gives ~-20/2=-10~.");
ask("Account for a missing power","The equation ~3x^3-7x+2=0~ has no quadratic term. Find the sum of its roots.",
  a,start(3,0),0,"Insert the missing coefficient before comparing.",
  "The coefficient of ~x^2~ is zero.",
  "The sum is ~-0/3=0~. This does not require any individual root to vanish.");
ask("Reconstruct a cubic","A monic cubic has root sum 1, pair sum ~-4~ and product ~-4~. Give the coefficients after the leading one in descending order.",
  a,start(2,0),[-1,-4,4],"Use alternating signs on the three given quantities.",
  "The monic polynomial is ~x^3-Sx^2+Px-T~.",
  "Substitution gives ~x^3-x^2-4x+4~, hence the coefficients are ~-1,-4,4~.","ordered");

section("Count the pairs in a quartic",undefined,10,[6,7,9,10],
  "For four roots labelled ~A,B,C,D~, let ~S_1~ be their sum. Write ~S_2~ for the sum of products of two different positions. The pairs are ~AB,AC,AD,BC,BD,CD~. Each pair occurs once, even when two positions carry equal values. In a monic quartic, ~S_2~ is the coefficient of ~x^2~.",
  ["List before adding","Take ~A=-2,B=1,C=3,D=4~. The pair products in the order above are ~-2,-6,-8,3,4,12~. They total three. Thus the squared term in the monic polynomial is ~3x^2~. Multiplying the equation by five changes this term to ~15x^2~ while leaving the pair sum equal to three."]);
ask("Count the connections","How many unordered products of two different root positions are used in the pair sum of a quartic?",
  b,start(1,0),6,"Choose the first position and then another.",
  "There are ~4(3)=12~ ordered choices.",
  "Each pair occurs in two orders, so the count is six.");
ask("Compute a selected product","For root positions ~A=-2,B=1,C=3,D=4~, find ~AD~.",
  b,start(3,0),-8,"Use exactly the indicated positions.",
  "The product is ~(-2)(4)~.",
  "Its value is ~-8~.");
ask("Add all six products","Find the pair sum for the four roots ~-2,1,3,4~.",
  b,start(6,0),3,"Group the products involving the negative root.",
  "The three negative products sum to ~-2-6-8=-16~.",
  "The remaining products sum to ~3+4+12=19~, so the total is three.");
ask("Count by position","The four root positions hold ~-2,1,3,1~. How many of the six pair products have value ~-2~?",
  b,start(5,1),2,"Keep the two copies of one separate.",
  "The root negative two pairs with either copy of one to give ~-2~.",
  "These are two different choices, so the value occurs twice.");
ask("Recalculate after a repeated root","For a monic quartic with roots ~-2,1,3,1~, find the coefficient of ~x^2~.",
  b,start(4,1),-3,"Include the product of the two copies of one.",
  "The six products are ~-2,-6,-2,3,1,3~.",
  "Their sum is ~-3~, which is the required coefficient.");

section("Count triples and build the quartic",undefined,11,[11,12,14,15],
  "Let ~S_3=ABC+ABD+ACD+BCD~ and ~S_4=ABCD~. With the earlier definitions of ~S_1~ and ~S_2~, the monic equation is ~x^4-S_1x^3+S_2x^2-S_3x+S_4=0~. For a non-monic equation, first divide every coefficient by the leading coefficient.",
  ["Complete the earlier equation","For ~A=-2,B=1,C=3,D=4~, the triples are ~-6,-8,-24,12~ and total ~-26~. The four-root product is ~-24~. Together with ~S_1=6~ and ~S_2=3~, these give ~x^4-6x^3+3x^2+26x-24=0~. The positive linear coefficient comes from the negative triple sum."]);
ask("Select the missing position","For ~A=-2,B=1,C=3,D=4~, find the triple product that omits C.",
  c,start(2,0),-8,"Use each of the remaining three positions once.",
  "The product is ~ABD=(-2)(1)(4)~.",
  "This gives ~-8~.");
ask("Sum the triples","The four triple products of a quartic are ~-6,-8,-24,12~. Find their sum.",
  c,start(3,0),-26,"Combine the negative terms first.",
  "Their sum is ~-38~.",
  "Adding 12 gives ~-26~.");
ask("Read a linear coefficient","For ~3x^4-18x^3+9x^2+78x-72=0~, find the sum of products of three distinct root positions.",
  c,start(4,0),-26,"A product of three roots enters with a negative sign.",
  "Divide the linear coefficient by the leading coefficient to get ~78/3=26~.",
  "Negate this to find the triple sum ~-26~.");
ask("Distinguish degrees three and four","Find the product of all four roots of ~3x^4-18x^3+9x^2+78x-72=0~.",
  c,start(1,0),-24,"Count the four negative signs from the linear factors.",
  "Their product is positive, so the full root product is the constant divided by the leading coefficient.",
  "The result is ~-72/3=-24~.");
ask("Rebuild the missing coefficients","A monic quartic has sum of roots 3, pair sum ~-3~, triple sum ~-11~ and product ~-6~. Give its linear coefficient and then its constant.",
  c,start(4,1),[11,-6],"The linear term corresponds to a triple product.",
  "The linear coefficient is ~-(-11)=11~.",
  "The constant equals the product ~-6~.","ordered");

section("Interpret a missing power",undefined,10,[16,17,19],
  "A zero coefficient means the corresponding sum of products is zero. For ~x^4+px^2+q~, the root sum and triple sum both vanish. The polynomial has the same value at x and at ~-x~, so any non-zero root comes with its negative.",
  ["Build two opposite pairs","With roots ~-3,-1,1,3~, the polynomial is ~(x^2-1)(x^2-9)=x^4-10x^2+9~. Thus the pair sum is ~-10~ and the product is nine. The odd powers disappear because each factor contains only even powers of x."]);
ask("Build opposite pairs","Write the monic polynomial with roots ~-3,-1,1,3~ as ~x^4+px^2+q~. Give p and q in order.",
  d,start(3,0),[-10,9],"Multiply the factors belonging to opposite roots first.",
  "The quadratic factors are ~x^2-9~ and ~x^2-1~.",
  "The product is ~x^4-10x^2+9~, giving ~p=-10,q=9~.","ordered");
ask("Change the outer distance","A monic quartic has roots ~-4,-1,1,4~. Find the sum of its pair products.",
  d,start(4,0),-17,"Use the squared term in the polynomial.",
  "The polynomial is ~(x^2-16)(x^2-1)~.",
  "The coefficient of ~x^2~ is ~-16-1=-17~, equal to the pair sum.");
ask("Handle a scaled even quartic","Find the product of the roots of ~3x^4-15x^2+12=0~.",
  d,start(2,1),4,"The leading coefficient is three.",
  "The product is the ratio of the constant to the leading coefficient.",
  "Thus ~12/3=4~.");
ask("Identify the zero sum","In ~2x^4+7x^3-8x^2+9=0~, which information follows from the absent linear term?",
  d,start(5,0),"The sum of triple products is zero","Match the power of x with the number of root factors chosen.",
  "The coefficient of x is the negative triple sum multiplied by two.",
  "It vanishes precisely when the triple sum is zero. The non-zero constant rules out a zero root.",["At least one root is zero","The sum of triple products is zero","The sum of roots is zero","The pair sum is zero"]);
ask("Collapse two pairs","For the monic polynomial ~(x^2-1)^2~, give the number of distinct roots and then the total number of root positions counting multiplicity.",
  d,start(1,0),[2,4],"Factor the two equal quadratic factors.",
  "The result is ~(x-1)^2(x+1)^2~.",
  "There are two distinct roots and four positions altogether.","ordered");

section("Use a repeated root twice",undefined,12,[21,22,24,26],
  "A cubic with roots ~t,t,u~ has sum ~2t+u~, pair sum ~t^2+2tu~ and product ~t^2u~. If the values happen to be equal, the three positions still make three pair products. A single point on a graph can therefore represent more than one root position.",
  ["Recover an unknown root","A monic cubic has double root two and sum of roots seven. The remaining root is ~7-2(2)=3~. The pair sum is ~2^2+2(2)(3)=16~ and the product is twelve. Hence the equation is ~x^3-7x^2+16x-12=0~, which factors as ~(x-2)^2(x-3)=0~."]);
ask("Recover the remaining root","For ~x^3-7x^2+16x-12=0~, two root positions are both two. Find the remaining root.",
  e,start(2,0),3,"Read the sum of the roots from the quadratic term.",
  "The sum is seven. The two known positions contribute four.",
  "The remaining root is ~7-4=3~.");
ask("Find the linear term","A monic cubic has roots 2, 2 and 3. What is its linear coefficient?",
  e,start(2,0),16,"Count all three pair products.",
  "They are ~2(2),2(3),2(3)~.",
  "Their sum is ~4+6+6=16~, giving the coefficient of x.");
ask("Use a negative double root","Find the constant of a monic cubic whose roots are ~-1,-1,3~.",
  e,start(-1,0),-3,"Find the product first.",
  "The three roots multiply to three.",
  "A monic cubic has constant equal to the negative product, giving ~-3~.");
ask("Recognise a triple root","Each root of a monic cubic has value three. Give the coefficient of ~x^2~ and then the coefficient of x.",
  e,start(3,0),[-9,27],"Use three positions and three pairs.",
  "The sum is nine, so the quadratic coefficient is ~-9~.",
  "Each pair gives nine and there are three pairs. The linear coefficient is 27.","ordered");
ask("Retain a zero root","A monic cubic has roots ~4,4,0~. Give the pair sum and then the full product.",
  e,start(4,1),[16,0],"Separate products containing zero.",
  "Only the pair of fours contributes to the pair sum, giving 16.",
  "The full product includes zero and is zero.","ordered");
ask("Test a possible double root","The roots of ~x^3-5x^2+7x-3=0~ are claimed to be ~1,1,3~. Which check establishes the entire claim?",
  e,start(1,0),"Expand the full product with the repeated factor and compare every coefficient","A single substitution does not establish multiplicity.",
  "Expanding ~(x-1)^2(x-3)~ gives ~x^3-5x^2+7x-3~.",
  "All coefficients agree, so the factorisation establishes both the values and the multiplicities.",["Only substitute one","Check only the sum","Expand the full product with the repeated factor and compare every coefficient","Check only the constant"]);
ask("Use two pieces of information","A monic cubic has a double root five and constant ~-75~. Find its quadratic coefficient.",
  e,start(5,0),-13,"Use the product to find the final root.",
  "The product is 75, so the last root is ~75/25=3~.",
  "The sum is ~5+5+3=13~, giving quadratic coefficient ~-13~.");

section("Check the coefficient order",undefined,7,[28,29,30],
  "Insert zeros for missing powers before reading any ratio. Count root positions when forming products. To verify a reconstruction, multiply the factors back or use every coefficient comparison in order from the leading term to the constant.",
  ["Work backwards from ratios","A quartic with leading coefficient two has root sum 2, pair sum ~-7~, triple sum ~-8~ and product 12. The monic polynomial is ~x^4-2x^3-7x^2+8x+12~. Multiplying by two gives ~2x^4-4x^3-14x^2+16x+24~. Dividing each coefficient by two and restoring the alternating signs recovers the four supplied quantities."]);
ask("Exit · check a missing coefficient","Find the pair sum and then the product of the roots of ~2x^3-5x^2+8=0~.",
  a,start(3,1),[0,-4],"Insert the missing linear coefficient.",
  "It is zero, so the pair sum is zero.",
  "The product is the negative constant divided by two, giving ~-4~.","ordered");
ask("Exit · reconstruct two signs","A quartic has leading coefficient two, root sum two and triple sum ~-8~. Give its cubic and linear coefficients in order.",
  c,start(3,0),[-4,16],"Both positions use a negative sign.",
  "The cubic coefficient is ~-2(2)=-4~.",
  "The linear coefficient is ~-2(-8)=16~.","ordered");
ask("Exit · keep multiplicity","A monic cubic has roots ~2,2,u~ and pair sum 16. Find u.",
  e,start(2,0),3,"Write the three pair products.",
  "Their sum is ~4+2u+2u=16~.",
  "Solving ~4u=12~ gives ~u=3~.");

export const fp1RootsCubicQuarticDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsCubicQuartic")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"How can a quartic with only two distinct zeros still have six pair products and four triple products?",
  objective:"Read and reconstruct cubic and quartic equations using sums of products, including missing powers and repeated roots.",
  success:"I can count each selection of root positions once and assign the correct signs and leading coefficient.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Cubic and quartic equations",
  homework:"A quartic has roots ~-2,1,1,4~. List the six pair products and four triple products. Reconstruct the equation with leading coefficient three. Check it by multiplying the four factors, keeping the repeated root twice.",
  examples,notes:[
    ["Signs","Each extra selected root introduces another negative sign in the expansion."],
    ["Scale","Divide every coefficient by the leading coefficient before reading the sums."],
    ["Missing power","Its coefficient is zero and must keep its place."],
    ["Quartic","Four positions give six pairs, four triples and one full product."],
    ["Multiplicity","Equal values in different positions must be counted separately."]
  ]
});
