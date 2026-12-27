import {advancedLessons} from "./public-advanced-lessons";
import type {P1BinomialProductsModel} from "./public-p1-binomial-products-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1BinomialProductsModel>();
const near="p1AdjacentTerms",grid="p1ProductDiagonal",gaps="p1StridePairs",mirror="p1EvenOddSum",cut="p1ExpansionDepth";
const start=(...v:number[])=>[...v,0];


section("Start with a linear multiplier",undefined,9,[1,2,4],
  "Suppose the coefficient of ~x^j~ in ~P(x)~ is ~c_j~. Set ~c_j=0~ for missing powers. To form ~x^k~ in ~(a+bx)P(x)~, pair a with ~c_kx^k~ and ~bx~ with ~c_{k-1}x^{k-1}~. Add the signed contributions ~ac_k+bc_{k-1}~. This also works at the two ends of a finite expansion.",
  ["Two ways to make a square","In ~(3-2x)(1+3x)^4~, the inner expansion starts ~1+12x+54x^2~. The products ~3(54x^2)~ and ~(-2x)(12x)~ both have power two. Together they give ~(162-24)x^2=138x^2~. Higher powers cannot contribute."]);
ask("Plan the two products","Which two exponents from ~(1+x)^5~ are needed to form ~x^3~ in ~(2-3x)(1+x)^5~? Give both exponents.",
  near,start(3,1,0),[2,3],"Subtract each exponent in the first bracket from the target.",
  "The constant 2 needs power ~3-0=3~. The term ~-3x~ needs power ~3-1=2~.",
  "Thus the needed exponents are 2 and 3. Both occur in the fifth power.");
ask("Let the negative product count","Find the coefficient of ~x^3~ in ~(2-3x)(1+x)^5~.",
  near,start(3,1,0),-10,"The two needed inner coefficients happen to be equal. Their outside multipliers differ.",
  "The coefficients of ~x^3~ and ~x^2~ are ~\\binom53=10~ and ~\\binom52=10~.",
  "The total is ~2(10)-3(10)=20-30=-10~. Keeping the first product alone would give the wrong sign.");
ask("A non-unit constant","Give the constant term and then the coefficient of x in ~(2+x)(3-x)^3~.",
  near,start(1,4,0),[54,-27],"The cube starts with 27. Work out the term obtained by selecting one copy of the negative entry.",
  "The start is ~27-27x~, since ~\\binom31 3^2(-x)=-27x~. The product has constant ~2(27)=54~.",
  "The linear contributions are ~2(-27)~ and ~1(27)~. They sum to ~-27~, giving ~54,-27~.","ordered");
ask("A missing linear term","Find the coefficient of x in ~(1-2x)(2+x)^4~. Explain why the linear term disappears.",
  near,start(1,2,0),0,"The outside x can multiply the entire constant term of the fourth power.",
  "The inner constant is ~2^4=16~ and the linear coefficient is ~4(2^3)=32~.",
  "The two contributions are ~1(32)=32~ and ~-2(16)=-32~. They cancel exactly, so the coefficient is zero.");
ask("One power above the binomial","Find the coefficient of ~x^5~ in ~(3+x)(1-2x)^4~.",
  near,start(5,3,0),16,"The fourth power ends at degree four. Which outside term can raise it?",
  "There is no inner fifth power. The only possible pair is x with ~(-2x)^4=16x^4~.",
  "The product is ~16x^5~. The outside 3 has no contribution, leaving coefficient 16.");

section("Collect a complete diagonal",undefined,11,[6,8,9,10],
  "For a product ~P(x)Q(x)~, list pairs of exponents ~i+j=k~. Each matching pair supplies the product of its two coefficients. When both expansions start at zero and go up in ones, these products form a diagonal in the multiplication table. Include both ends whenever the corresponding powers exist.",
  ["Multiply along one diagonal","For ~(1-x)^2(2+x)^3~, the left row is ~1,-2,1~ and the right row is ~8,12,6,1~. For power two the pairs are ~(0,2),(1,1),(2,0)~. They give ~1(6)-2(12)+1(8)=-10~."]);
ask("Count the matches","How many pairs of terms contribute before collecting ~x^3~ in ~(1+x)^3(1-2x)^4~?",
  grid,start(3,1,3),4,"Try every exponent from the left factor and calculate the missing exponent.",
  "The left powers are 0 through 3. The right powers are 0 through 4.",
  "All four pairs ~(0,3),(1,2),(2,1),(3,0)~ are possible. Each gives one product before collecting.");
ask("Four signed parts","Calculate the coefficient of ~x^3~ in ~(1+x)^3(1-2x)^4~.",
  grid,start(3,1,3),17,"Pair the left coefficients in ascending order with the right ones in descending order from degree three.",
  "The left row is ~1,3,3,1~. Through degree three the right coefficients are ~1,-8,24,-32~.",
  "Combine the four products to get ~-32+3(24)+3(-8)+1=17~.");
ask("Recover an omitted pair","For ~(2+x)^2(1+x)^5~, someone kept only the constant and linear terms of the left factor. Give their coefficient of ~x^2~ followed by the correct coefficient.",
  grid,start(2,2,1),[60,61],"Raise the left limit by one. The previously omitted square multiplies the right constant.",
  "The left factor is ~4+4x+x^2~. The right one starts ~1+5x+10x^2~. With the cut the result is ~4(10)+4(5)=60~.",
  "There is one more product ~x^2(1)~. It adds 1, giving the full coefficient 61.","ordered");
ask("A diagonal near the edge","Find the coefficient of ~x^4~ in ~(2-x)^3(1-x)^2~.",
  grid,start(4,5,3),8,"The right factor ends at degree two and the left one at degree three.",
  "Only ~(2,2)~ and ~(3,1)~ fit. The first factor ends ~6x^2-x^3~ and the second is ~1-2x+x^2~.",
  "The required sum is ~6(1)+(-1)(-2)=8~. No constant can meet a fourth power here.");
ask("Check by regrouping","Find the coefficient of ~x^4~ in ~(1-x)^4(1+x)^4~. Use the shorter equivalent expansion to check the diagonal.",
  grid,start(4,3,4),6,"The factors have the same outer power, so combine their bases.",
  "The product equals ~((1-x)(1+x))^4=(1-x^2)^4~. Two copies of ~-x^2~ give ~\\binom42=6~.",
  "The five original contributions add to ~1-16+36-16+1=6~. Both methods give the same coefficient.");

section("Read the exponents on both axes",undefined,10,[11,13,15],
  "If a bracket contains ~x^2~ or ~x^3~, a move to the next term can jump over powers. Read the actual exponents on the axes. A target can be absent because no pair reaches it or because the matching products add to zero. Test these two explanations separately.",
  ["A gap and a cancellation","For ~(1-3x^2)(1+x^2)^3~, odd powers have no contributing pairs. For ~x^2~ there are two pairs. The constant multiplies ~3x^2~ and ~-3x^2~ multiplies 1. The coefficient is ~3-3=0~ for a different reason."]);
ask("Jump two columns","Find the coefficient of ~x^4~ in ~(1-2x^2)(1+x)^5~.",
  gaps,start(4,1,0),-15,"The second left term increases the exponent by two in one step.",
  "The matching pairs are ~(0,4)~ and ~(2,2)~. The right coefficients are ~\\binom54=5~ and ~\\binom52=10~.",
  "The sum is ~1(5)-2(10)=-15~. A pair using power three on the right would require an absent x on the left.");
ask("Identify two kinds of zero","For ~(1-2x^2)(1+x)^5~, select all correct claims about powers 3 and 8.",
  gaps,start(3,1,0),"Power 3 has two cancelling products.|Power 8 has no matching pair.","Compare the two targets in the grid. The degree of the whole product is seven.",
  "Power 3 gets ~\\binom53-2\\binom51=10-10=0~. Both products exist.",
  "The greatest possible power is ~2+5=7~, so power 8 has no matching pair.",
  ["Power 3 has no matching pair.","Power 3 has two cancelling products.","Power 8 has no matching pair.","Power 8 has two cancelling products."]);
ask("A square step against a single step","What is the coefficient of ~x^4~ in ~(1+x^2)^3(1-2x)^3~?",
  gaps,start(4,2,0),39,"The right factor cannot provide a fourth power. Try left powers 2 and 4 instead.",
  "The left row begins ~1+3x^2+3x^4~. The right row begins ~1-6x+12x^2~ and stops at the cube.",
  "Pairs ~(2,2)~ and ~(4,0)~ contribute ~3(12)+3(1)=39~. There are no odd left powers.");
ask("Opposite step sizes","Give every ordered pair of powers that makes ~x^6~ in ~(1+x^2)^3(1-x^3)^2~. Take the first exponent from the left.",
  gaps,start(6,4,0),"~(0,6)~|~(6,0)~","List the right powers first. Check each complementary power on the left.",
  "The right powers are 0, 3 and 6. They require left powers 6, 3 and 0.",
  "The left powers are 0, 2, 4 and 6. Thus the pairs are ~(0,6)~ and ~(6,0)~ only. Both contribute 1.",
  ["~(0,6)~","~(2,4)~","~(3,3)~","~(4,2)~","~(6,0)~"]);
ask("A solitary route to an odd power","Find the coefficient of ~x^7~ in ~(2+x^3)(1-2x^2)^3~.",
  gaps,start(7,5,0),12,"The right expansion has only even powers.",
  "Only the left cube can produce an odd total. It needs ~x^4~ from the right, so choose ~-2x^2~ twice.",
  "The product has coefficient ~1\\binom32(-2)^2=12~. The constant 2 has no partner.");

section("Use opposite signs to separate powers",undefined,11,[16,18,19,20],
  "Replacing x by ~-x~ preserves each even power and reverses each odd power. In ~P(x)+P(-x)~ the even coefficients double and odd ones cancel. In ~P(x)-P(-x)~ the odd coefficients double and even ones cancel. These operations combine like powers directly. For a product, use pairs of powers instead.",
  ["Separate the odd terms","For ~P(x)=(2+x)^3=8+12x+6x^2+x^3~, the difference ~P(x)-P(-x)~ is ~24x+2x^3~. Dividing by 2 recovers the odd part ~12x+x^3~ of the original expansion."]);
ask("Keep only even powers","Which listed exponents have non-zero coefficients in ~(1+x)^6+(1-x)^6~?",
  mirror,start(2,1,0),"~0~|~2~|~4~|~6~","The constant has exponent zero, which is even.",
  "The coefficient of ~x^r~ is ~\\binom6r(1+(-1)^r)~ for ~0\\le r\\le6~.",
  "It is twice the binomial coefficient for even r and zero for odd r. The surviving powers are 0, 2, 4 and 6.",
  ["~0~","~1~","~2~","~4~","~5~","~6~"]);
ask("An odd power in a difference","Find the coefficient of ~x^3~ in ~(1+2x)^5-(1-2x)^5~.",
  mirror,start(3,2,1),160,"For an odd exponent the right coefficient is already negative before subtraction.",
  "The cubic coefficients in the two expansions are ~\\binom53 2^3=80~ and ~\\binom53(-2)^3=-80~.",
  "Subtract the second from the first. The answer is ~80-(-80)=160~.");
ask("Keep the outside half","Give the constant and quadratic coefficients, in that order, of ~\\tfrac12((2+x)^4+(2-x)^4)~.",
  mirror,start(2,3,0),[16,24],"The sum doubles each even coefficient. Apply the outside half to the whole sum.",
  "The two constants are both ~2^4=16~. Each quadratic coefficient is ~\\binom42 2^2=24~.",
  "The sum starts ~32+48x^2~. Halving it gives ~16+24x^2~, so the entries are 16 and 24.","ordered");
ask("Reverse the subtraction","Find the coefficient of x in ~(3-x)^5-(3+x)^5~.",
  mirror,start(1,4,1),-810,"The lab shows the positive-entry bracket first. Reverse the sign of that difference for this question.",
  "The first linear coefficient in the question is ~5(3^4)(-1)=-405~. The second is ~5(3^4)=405~.",
  "Taking the difference in the stated order gives ~-405-405=-810~.");
ask("Highest survivor","What are the degree and leading coefficient of ~(1+x)^7+(1-x)^7~, in that order?",
  mirror,start(7,5,0),[6,14],"Test the greatest power first. If it cancels, move one place down.",
  "The seventh powers cancel. The next power is six, with coefficient ~\\binom76=7~ from each bracket.",
  "The leading term is ~14x^6~, giving degree 6 and leading coefficient 14.","ordered");

section("Plan how far to expand",undefined,13,[21,24,26,27],
  "If one multiplier is ~x^{-m}~, the power needed on its right for target k is ~k+m~. A cut at degree k can remove a needed contribution. For every left exponent i, check whether ~k-i~ exists on the right. The greatest required right power tells you where to stop. Keep ~x\\ne0~ for all reciprocals.",
  ["A cut that changes the answer","For ~x\\ne0~, consider ~(x^{-1}-2)(1+2x)^4~. To make ~x^2~ you need the right cube and square. Their coefficients are 32 and 24. Stopping at the square gives ~-48~. Including the cube gives ~32-48=-16~."]);
ask("Predict the cut first","For ~x\\ne0~, what is the highest power needed from ~(1+x)^6~ to find the coefficient of ~x^3~ in ~(1/x+2)(1+x)^6~?",
  cut,start(3,1,3),4,"Subtract the left exponent, including its sign, from three.",
  "The reciprocal needs ~3-(-1)=4~ and the constant needs ~3-0=3~. Both occur in the sixth power.",
  "The larger required exponent is 4. Stopping after the cube leaves out one contribution.");
ask("Measure the cost of stopping early","For ~x\\ne0~, give the coefficient of ~x^3~ in ~(1/x+2)(1+x)^6~ using the right expansion only through degree three, then give the exact coefficient.",
  cut,start(3,1,3),[40,55],"Compare the total before and after admitting the fourth power.",
  "With the cut, only ~2\\binom63=40~ remains. Multiplication by the reciprocal needs the next power.",
  "The fourth power adds ~\\binom64=15~. The exact coefficient is ~40+15=55~.","ordered");
ask("Two places ahead","Find the coefficient of ~x^2~ in ~(2/x^2-x)(1-2x)^5~ for ~x\\ne0~.",
  cut,start(2,2,4),170,"The needed right powers are four and one. The negative outside term multiplies a negative coefficient.",
  "The fourth coefficient is ~\\binom54(-2)^4=80~. The linear coefficient is ~5(-2)=-10~.",
  "The total is ~2(80)-(-10)=170~. A cut after the quadratic term would have kept just 10.");
ask("Recover a constant from a shifted row","Find the constant term in ~(3/x+x^2)(2+x)^4~ for ~x\\ne0~.",
  cut,start(0,3,1),96,"A constant can be made by multiplying a reciprocal by a linear term.",
  "The powers required on the right are 1 and ~-2~. Only 1 is present. Its coefficient is ~4(2^3)=32~.",
  "The reciprocal supplies the factor 3. Thus the constant is ~3(32)=96~.");
ask("A negative target","Give the coefficient of ~x^{-1}~ in ~(1/x^2-1/x)(1+x)^5~ for ~x\\ne0~.",
  cut,start(-1,4,1),4,"The target itself can be negative. Which exponents add to minus one?",
  "The pairs are ~(-2,1)~ and ~(-1,0)~. The right row begins ~1+5x~.",
  "The contributions give ~1(5)-1(1)=4~, so the term is ~4/x~.");
ask("A cancellation beyond the cut","For ~x\\ne0~, find the least right expansion degree that includes every contribution to x in ~(1/x^2-1/x)(1+x)^5~. Then give the exact coefficient of x.",
  cut,start(1,4,2),[3,0],"Check whether a zero coefficient can still require two non-zero products.",
  "The first reciprocal needs ~x^3~ and the second needs ~x^2~. To include both, keep through degree three.",
  "The coefficient is ~\\binom53-\\binom52=10-10=0~. The two required answers are 3 and 0.","ordered");
ask("A missing partner after a shift","Find the coefficient of ~x^3~ in ~(1/x+1)(1-x^2)^3~ for ~x\\ne0~.",
  cut,start(3,5,4),3,"The unshifted bracket has even powers only. Try shifting a fourth power.",
  "The constant has no partner at degree three. For the reciprocal, the required degree is four.",
  "Taking two copies of ~-x^2~ produces ~\\binom32(-x^2)^2=3x^4~. Division by x gives ~3x^3~, with coefficient 3.");

section("Exit check",undefined,6,[28,29,30],
  "Choose the operation first. In a sum or difference, align like powers. In a product, match pairs of powers. Before truncating, check all shifts and confirm that the powers you need actually exist.",
  ["Compare two operations","Let ~A=(1+x)^2~ and ~B=(1-x)^2~. In ~A+B~ the quadratic coefficient is ~1+1=2~. In ~AB~ it is ~1-4+1=-2~. Regrouping ~AB=(1-x^2)^2~ verifies the sign."]);
ask("Two products at degree three","Find the coefficient of ~x^3~ in ~(2+3x)(2-x)^5~.",
  near,start(3,6,0),160,"Use the cubic and quadratic terms of the right factor with their signs.",
  "The cubic coefficient is ~\\binom53 2^2(-1)^3=-40~. The quadratic coefficient is ~\\binom52 2^3=80~.",
  "Add the products to get ~2(-40)+3(80)=160~.");
ask("When squares meet cubes","Find the coefficient of ~x^5~ in ~(1+x^2)^3(1-x^3)^2~.",
  gaps,start(5,4,0),-6,"The available right powers are 0, 3 and 6.",
  "The only match is left power 2 with right power 3. The left coefficient is ~\\binom31=3~.",
  "The right coefficient is ~\\binom21(-1)=-2~. The product gives ~3(-2)=-6~.");
ask("Divide a difference by twice x","For ~x\\ne0~, find the coefficient of ~x^2~ in ~\\dfrac{(1+x)^7-(1-x)^7}{2x}~.",
  mirror,start(3,5,1),35,"First identify the power needed in the numerator. Then include the factor of one half.",
  "Division by x lowers the exponent by one. The numerator needs power three, with coefficient ~\\binom73-(-\\binom73)=70~.",
  "Dividing by ~2x~ turns ~70x^3~ into ~35x^2~. The requested coefficient is 35.");

export const p1BinomialProductsDeck=assemble(advancedLessons.find(l=>l.id==="p1BinomialProducts")!,groups,cards,{model:near,seed:start(3,1,0)},{
  hook:"Can a product have a missing cubic term when both factors supply non-zero contributions? Move the target and test a cancellation.",
  objective:"Find coefficients in finite products, sums and differences, including gaps, cancellations and shifts by reciprocals.",
  success:"I can list every matching pair of exponents and explain exactly how far an expansion needs to go.",
  codes:"9709 P1 · 1.6 Series · Coefficients in products and parity",
  homework:"Find the coefficient of ~x^3~ in ~(2-x)^2(1+2x)^4~. Find the leading term of ~(2+x)^6-(2-x)^6~. For ~x\\ne0~, plan the least expansion depth and find the coefficient of x in ~(1/x^2+3)(1-x)^6~.",
  examples,notes:[
    ["Pair","A left power i needs a right power ~k-i~ to make power k."],
    ["Multiply","Multiply matching coefficients first, then add all the products."],
    ["Zero","Check for missing powers and also for cancellation between non-zero contributions."],
    ["Parity","~P(x)+P(-x)~ keeps even powers and ~P(x)-P(-x)~ keeps odd powers. The surviving coefficients double."],
    ["Depth","For a multiplier ~x^{-m}~, look for the right power ~k+m~. Keep the original restriction ~x\\ne0~."]
  ]
});
