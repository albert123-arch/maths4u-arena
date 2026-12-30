import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsSymmetricModel} from "./public-fp1-symmetric-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsSymmetricModel>();
const a="fp1RootsPermutation",b="fp1RootsSquareSum",c="fp1RootsCubeSum",d="fp1RootsInverseSum",e="fp1RootsOrderedRatio";
const start=(...v:number[])=>[...v,0];

section("Test symmetry before calculating",undefined,10,[1,2,4],
  "For three roots A, B and C, write ~s=A+B+C~, ~p=AB+AC+BC~ and ~t=ABC~. The monic polynomial is ~x^3-sx^2+px-t~. A symmetric expression has the same value after any rearrangement of the roots. Its value can often be found directly from the coefficients.",
  ["What can the coefficients tell us?","For ~x^3-2x^2-5x+6=0~, comparison gives ~s=2,p=-5,t=-6~. Its roots are ~-2,1,3~. Swapping the first two roots permutes the three pair products but leaves their sum at ~-5~. The difference ~A-B~ changes from ~-3~ to 3. The polynomial alone does not assign a first root."]);
ask("Read the symmetric data","For the cubic ~x^3-2x^2-5x+6=0~, give the sum of roots, pair sum and product in that order.",
  a,start(1,0),[2,-5,-6],"Compare with ~x^3-sx^2+px-t~.",
  "The negative quadratic coefficient gives ~s=2~ and the linear coefficient gives ~p=-5~.",
  "The constant is ~-t=6~, giving ~t=-6~.","ordered");
ask("Follow a swap","Let ~A=-2,B=1,C=3~. After swapping A and B, find ~AB+AC+BC~.",
  a,start(3,0),-5,"Keep every unordered pair.",
  "After the swap the products are ~-2,3,-6~.",
  "Their total is ~-5~, unchanged by the swap.");
ask("Find a counterexample","With ~A=-2~ and ~B=1~, find ~A-B~ before swapping A and B and then after swapping. Give both values in order.",
  a,start(3,1),[-3,3],"Subtraction depends on order.",
  "The original difference is ~-2-1=-3~.",
  "After swapping, it is ~1-(-2)=3~.","ordered");
ask("Choose an invariant","Which expression is symmetric in all three roots A, B and C?",
  a,start(5,0),"The sum of the squares of all three roots","Ask whether any position is treated differently.",
  "The sum ~A^2+B^2+C^2~ uses every root once in the same way.",
  "Swapping any two positions only reorders the same three terms.",["A minus B","The sum of the squares of all three roots","A times B alone","Twice A plus B plus C"]);
ask("Interpret a successful trial","An expression has equal values in two arrangements of one particular set of roots. What is still needed to prove symmetry for all triples?",
  a,start(6,1),"An argument that every permutation preserves the expression","A special set may conceal a difference.",
  "For example, ~A-B~ has the same value after swapping when ~A=B~.",
  "A proof must cover arbitrary roots and all permutations, for example by checking the swaps that generate them.",["One more numerical triple","The largest root only","A numerical approximation to all roots","An argument that every permutation preserves the expression"]);

section("Recover the sum of squares",undefined,10,[6,7,9,10],
  "Use ~s~ for the sum of all roots and ~p~ for the sum of products of pairs of different positions. Expanding ~s^2~ gives each square once and each pair product twice. Thus the sum of squares is ~s^2-2p~. This argument works for quadratics, cubics and quartics.",
  ["Separate the mixed terms","For ~x^3-2x^2-5x+6=0~, use ~s=2~ and ~p=-5~. The sum of squares is ~2^2-2(-5)=14~. The direct calculation ~(-2)^2+1^2+3^2=14~ confirms it. The square of the sum is only four because the mixed terms total negative ten."]);
ask("Calculate a square sum","Find the sum of squares of the roots of ~x^3-2x^2-5x+6=0~.",
  b,start(3,0),14,"Use the root sum two and pair sum negative five.",
  "The square of the sum is four.",
  "Subtract twice the pair sum to get ~4-2(-5)=14~.");
ask("Find the missing contribution","For roots ~-2,1,3~, find the square of their sum minus the sum of their squares.",
  b,start(3,1),-10,"This difference contains just the mixed terms.",
  "The pair sum is ~-2-6+3=-5~.",
  "Each pair occurs twice, so the difference is ~2(-5)=-10~.");
ask("Handle a non-monic polynomial","Find the sum of squares of the roots of ~2x^3-6x^2-12x+16=0~.",
  b,start(4,0),21,"Divide by the leading coefficient first.",
  "The sum is three and the pair sum is ~-6~.",
  "The square sum is ~3^2-2(-6)=21~.");
ask("Recover a pair sum","Four roots have sum five and their squares sum to 31. Find the sum of their six pair products.",
  b,start(2,0),-3,"Let p be the pair sum.",
  "The equation is ~31=5^2-2p~.",
  "We obtain ~-2p=6~, hence ~p=-3~.");
ask("Check a reality condition","A quadratic has root sum two and root product five. What is the sum of the squares of the two roots?",
  b,start(1,1),-6,"Use the identity even if the roots are non-real.",
  "The value is ~2^2-2(5)~.",
  "It equals ~-6~. A negative sum of squares rules out two real roots.");

section("Remove the mixed terms from a cube",undefined,11,[11,12,14,15],
  "Let s, p and t be the sums of products of one, two and three root positions respectively. In ~s^3~, a squared root times a different root occurs three times and each triple of different positions occurs six times. In ~sp~, these contributions occur once and three times respectively. Hence the sum of cubes is ~s^3-3sp+3t~.",
  ["Check the triple correction","For ~s=2,p=-5,t=-6~, the first two contributions give ~8-3(2)(-5)=38~. The correction ~3t=-18~ gives a cube sum of 20. For roots ~-2,1,3~, the direct sum is ~-8+1+27=20~. For a quadratic there is no triple and t is zero."]);
ask("Supply the final correction","The root product of a cubic is ~-6~. In the identity ~A^3+B^3+C^3=s^3-3sp+3t~, with ~t=ABC~, find the last contribution.",
  c,start(3,0),-18,"Use the signed product.",
  "The final contribution is three times ~-6~.",
  "It equals ~-18~.");
ask("Diagnose an omitted term","For a cubic with root sum two, pair sum ~-5~ and product ~-6~, a trial gives only ~s^3-3sp~. Find the trial value and the corrected cube sum in order.",
  c,start(3,1),[38,20],"Add three times the product to the trial.",
  "The trial is ~8-3(2)(-5)=38~.",
  "The correction is ~-18~, so the actual sum is 20.","ordered");
ask("Use the quadratic version","Find the sum of cubes of the roots of ~x^2-5x+4=0~.",
  c,start(2,0),65,"There is no product of three root positions.",
  "Use ~s=5~ and ~p=4~ in ~s^3-3sp~.",
  "The result is ~125-60=65~.");
ask("Use the quartic version","Find the sum of cubes of the roots of ~x^4-6x^3+3x^2+26x-24=0~.",
  c,start(4,0),84,"Read the sum, pair sum and triple sum with alternating signs.",
  "Here ~s=6,p=3,t=-26~.",
  "The result is ~216-3(6)(3)+3(-26)=216-54-78=84~.");
ask("Explain an accidental match","A cubic with one zero root gives the correct sum of cubes even when the ~3t~ correction is omitted. Why?",
  c,start(0,1),"The triple product is zero","The triple product uses every root position.",
  "If one root is zero then ~t=ABC=0~.",
  "The missing term vanishes in this special case. The full identity still needs the correction in general.",["The triple product is zero","The pair sum is always zero","All three roots must be zero","The sum of the roots must equal one"]);

section("Check every denominator",undefined,10,[16,17,19],
  "For three non-zero roots, ~1/A+1/B+1/C=(AB+AC+BC)/(ABC)=p/t~. For four non-zero roots, the numerator becomes the sum of all four triple products and the denominator is the product of all four roots. Check the constant term first to exclude a zero root.",
  ["Compare a cubic with a quartic","The cubic ~x^3-3x^2-6x+8=0~ has reciprocal sum ~(-6)/(-8)=3/4~. For ~x^4-6x^3+3x^2+26x-24=0~, the triple sum is ~-26~ and the full product is ~-24~. The reciprocal sum is ~13/12~. Using the pair sum in the quartic numerator would leave a missing factor."]);
ask("Use the cubic ratio","Calculate the sum of the reciprocals of the roots of ~x^3-3x^2-6x+8=0~.",
  d,start(4,0),"3/4","Check the non-zero constant before dividing.",
  "The pair sum is ~-6~ and the full product is ~-8~.",
  "Their ratio is ~6/8=3/4~.");
ask("Keep both signs","For ~2x^3-4x^2-10x+12=0~, find the sum of the reciprocals of its roots.",
  d,start(3,0),"5/6","Divide by the leading coefficient.",
  "The pair sum is ~-5~ and the product is ~-6~.",
  "The reciprocal sum is ~(-5)/(-6)=5/6~.");
ask("Change the degree","For ~x^4-6x^3+3x^2+26x-24=0~, find the sum of the reciprocals of its four roots.",
  d,start(4,1),"13/12","Omit one factor at a time from the full product.",
  "The numerator is the triple sum ~-26~ and the denominator is the product ~-24~.",
  "The ratio reduces to ~13/12~.");
ask("Find an invalid division","Why is the sum of the reciprocals of all roots of ~x^3+x^2-2x=0~ undefined?",
  d,start(0,0),"The polynomial has a zero root","Inspect the constant term.",
  "The equation factors as ~x(x^2+x-2)=0~.",
  "The root zero has no reciprocal, so the requested sum is undefined.",["There are three root positions","The quadratic coefficient is positive","The polynomial has a zero root","The leading coefficient is one"]);
ask("Find an unknown coefficient","The roots of ~x^3-4x^2+bx-12=0~ have reciprocal sum ~-1/2~. Find b.",
  d,start(5,0),-6,"The product is fixed by the constant.",
  "The root product is twelve and the pair sum is b.",
  "Therefore ~b/12=-1/2~, giving ~b=-6~.");

section("Count both orders in a ratio",undefined,12,[21,22,24,26],
  "For three non-zero roots A, B and C, multiplying ~A+B+C~ by ~1/A+1/B+1/C~ gives nine terms. The three diagonal ratios are one each. Removing them leaves the six ordered ratios with different numerator and denominator positions. Include both ~A/B~ and ~B/A~.",
  ["Remove the diagonal exactly once","For ~x^3-2x^2-5x+6=0~, the root sum is two and the reciprocal sum is ~5/6~. The full product is ~5/3~. Subtract three to get ~-4/3~ for the six ratios. This can be checked by adding the six off-diagonal entries in the model for roots ~-2,1,3~."]);
ask("Count ordered choices","For three non-zero root positions, how many ratios use different positions in the numerator and denominator if both orders count?",
  e,start(3,0),6,"Choose the numerator first.",
  "There are three choices for the numerator and two different positions left for the denominator.",
  "The count is ~3(2)=6~.");
ask("Find a full grid total","Three non-zero roots have sum two and reciprocal sum ~5/6~. Find the sum of all nine ordered ratios including the three diagonal terms.",
  e,start(3,1),"5/3","Use the product of the two sums.",
  "The full grid total is ~2(5/6)~.",
  "This reduces to ~5/3~.");
ask("Remove the diagonal","The nine ratios formed from three non-zero roots sum to ~5/3~. Find the sum over the six off-diagonal positions.",
  e,start(3,0),"-4/3","Each diagonal entry equals one.",
  "Subtract three copies of one.",
  "The result is ~5/3-3=-4/3~.");
ask("Keep equal values in different positions","For root positions with values ~-2,1,1~, how many of the six off-diagonal ordered ratios equal one?",
  e,start(1,0),2,"Do not combine the two positions with value one.",
  "Each of the two ones can be divided by the other one in a different order.",
  "Exactly two off-diagonal cells equal one.");
ask("Transfer the grid to four roots","Four non-zero roots have sum six and reciprocal sum ~13/12~. Find the sum of all ordered ratios of roots in different positions.",
  e,start(4,0),"5/2","A four by four grid contains four diagonal cells.",
  "The full sum is ~6(13/12)=13/2~.",
  "Subtract four, giving ~13/2-4=5/2~.");
ask("Use products of pairs","For three roots A, B and C with sum four and product ~-10~, find ~1/(AB)+1/(AC)+1/(BC)~.",
  e,start(5,0),"-2/5","The non-zero product permits a common denominator.",
  "Over the denominator ~ABC~, the numerator is ~C+B+A=4~.",
  "The sum is ~4/(-10)=-2/5~.");
ask("Reconstruct a new symmetric expression","Let ~A+B+C=5~, ~AB+AC+BC=4~ and ~ABC=-3~. Find ~A^2B^2+A^2C^2+B^2C^2~.",
  e,start(6,0),46,"Think of the three pair products as a new list.",
  "Squaring the pair sum gives the required sum plus ~2ABC(A+B+C)~.",
  "The answer is ~4^2-2(-3)(5)=46~.");

section("Choose the smallest useful identity",undefined,7,[28,29,30],
  "Read the degree, normalise the leading coefficient and name the symmetric quantities you need. Expand a small product to see which extra terms occur. For fractions, establish that the denominator is non-zero before dividing.",
  ["Three deductions from one cubic","For ~x^3+3x^2-4x-12=0~, use ~s=-3,p=-4,t=12~. The square sum is ~9+8=17~, the cube sum is ~-27-36+36=-27~ and the reciprocal sum is ~-4/12=-1/3~. The factorisation ~(x+3)(x-2)(x+2)~ verifies all three."]);
ask("Exit · use the pair sum","Find the sum of the squares of the roots of ~x^3+3x^2-4x-12=0~.",
  b,start(-3,0),17,"Identify the sum and pair sum.",
  "They are ~s=-3~ and ~p=-4~.",
  "Use ~s^2-2p=9+8=17~.");
ask("Exit · keep the triple product","For ~x^3+3x^2-4x-12=0~, find the sum of the cubes of the roots.",
  c,start(-3,0),-27,"The triple product is positive twelve.",
  "The first two contributions are ~(-3)^3-3(-3)(-4)=-63~.",
  "Add ~3(12)=36~ to obtain ~-27~.");
ask("Exit · check division","Find the sum of the reciprocals of the roots of ~x^3+3x^2-4x-12=0~.",
  d,start(-3,0),"-1/3","The constant is non-zero.",
  "The pair sum is ~-4~ and the product is 12.",
  "Dividing gives ~-4/12=-1/3~.");

export const fp1RootsSymmetricDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsSymmetric")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Which expressions can we determine from a polynomial without deciding which root to call the first one?",
  objective:"Use symmetric expressions and root coefficients to find powers, reciprocal sums and ordered ratios without solving for individual roots.",
  success:"I can explain why an expression survives a permutation, derive the correction terms and check that every denominator is valid.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Symmetric functions",
  homework:"For the roots of ~x^3-4x^2+x+6=0~, find the sum of squares and the sum of cubes. Find the reciprocal sum and hence the total of the six ordered ratios between different positions. Verify the results by factoring the polynomial.",
  examples,notes:[
    ["Symmetry","Rearranging the roots must preserve the expression."],
    ["Squares","Remove two copies of the pair sum from the square of the sum."],
    ["Cubes","Restore three copies of the triple sum after removing mixed terms."],
    ["Reciprocals","Check for a zero root before taking a common denominator."],
    ["Ratios","The full product of the sums includes one diagonal entry per position."]
  ]
});
