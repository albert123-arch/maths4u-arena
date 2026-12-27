import {advancedLessons} from "./public-advanced-lessons";
import type {P1BinomialApproximationsModel} from "./public-p1-binomial-approximations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1BinomialApproximationsModel>();
const input="p1SmallInput",cut="p1TruncateRow",tail="p1TailBound",round="p1RoundingTest",link="p1CoupledRange";
const start=(...v:number[])=>[...v,0];


section("Choose the increment",undefined,9,[1,2,4],
  "Match the base before using an expansion. To estimate ~u^n~ using ~(a+bx)^n~, solve ~a+bx=u~. Keeping terms through degree d gives a polynomial ~P_d(x)~. The complete expansion is exact for every real input when n is a positive integer. The accuracy of a shorter expansion depends on the omitted terms.",
  ["Keep the scale","To estimate ~2.02^3~, write ~2.02=2(1+0.01)~. Through the square, use ~2^3(1+3(0.01)+3(0.01)^2)=8.2424~. The missing cube contributes ~8(0.01)^3=0.000008~. The exact value is ~8.242408~."]);
ask("Match the base first","To use ~(1+2x)^5~ for ~1.06^5~, what value of x should you substitute?",
  input,start(1,1,2),0.03,"Match the quantity inside the fifth power to 1.06.",
  "Solving ~1+2x=1.06~ gives ~2x=0.06~.",
  "Thus ~x=0.03~. Substitution gives ~1+2(0.03)=1.06~ before taking any powers.");
ask("Keep the sign of the increment","Use ~(1-3x)^4~ to estimate ~0.94^4~. Give x and then the estimate through degree two in x.",
  input,start(2,2,2),[0.02,0.7816],"A positive x reduces this base. Keep the factor 3 when squaring.",
  "From ~1-3x=0.94~ obtain ~x=0.02~. The truncated expansion is ~1-12x+54x^2~.",
  "Substitute to get ~1-0.24+0.0216=0.7816~. The requested input is 0.02.","ordered");
ask("Work around two","Estimate ~1.96^4~ using the constant and linear terms of ~(2+x)^4~.",
  input,start(-4,3,1),14.72,"The increment from 2 is negative. The constant term is the fourth power of 2.",
  "Use ~x=1.96-2=-0.04~. The first two terms give ~2^4+4(2^3)x=16+32x~.",
  "The estimate is ~16-32(0.04)=14.72~. It omits the square and higher powers.");
ask("An outside scale of three","Estimate ~2.9^3~ using the first two terms of ~(3-2x)^3~.",
  input,start(5,4,1),24.3,"First solve for the small multiplier of the negative entry.",
  "The base equation ~3-2x=2.9~ gives ~x=0.05~. The first two terms are ~27-54x~.",
  "The estimate is ~27-54(0.05)=24.3~. Keeping the constant 27 accounts for the scale.");
ask("A base above one","Use ~(1-x)^6~ through degree two to estimate ~1.05^6~. Give the signed input x and the estimate, in that order.",
  input,start(-5,5,2),[-0.05,1.3375],"A minus sign in the bracket can turn a negative input into a positive increment.",
  "Solve ~1-x=1.05~ to get ~x=-0.05~. Through degree two the polynomial is ~1-6x+15x^2~.",
  "The estimate is ~1+0.3+15(0.0025)=1.3375~. The input is negative.","ordered");

section("Place the cut deliberately",undefined,10,[6,8,9,10],
  "Counting terms and specifying degree are different instructions. In an expansion with consecutive powers from zero, the first three terms end at degree two. A substitution or multiplier can change which terms matter. Write an equality for the retained polynomial and use ~\\approx~ for an estimate of the full value.",
  ["The third term is quadratic","For ~(1-2x)^5~, the first three terms give ~P_2=1-10x+40x^2~. At ~x=0.02~ this is ~1-0.2+0.016=0.816~. The next term is ~-80x^3~, which contributes ~-0.00064~."]);
ask("Three terms at one tenth","Use the first three terms in ascending powers of x in ~(1+x)^4~ to estimate ~1.1^4~.",
  cut,start(2,6,10),1.46,"The constant is the first term.",
  "The retained polynomial is ~P_2=1+4x+6x^2~. The input is ~x=0.1~.",
  "This gives ~1+0.4+0.06=1.46~. The remaining cube and fourth power have been omitted.");
ask("Move one term further","For ~(1+x)^4~ at ~x=-0.1~, calculate the change ~P_3-P_2~ when the cube is included.",
  cut,start(3,6,-10),-0.004,"Only the newly included term is needed.",
  "The coefficient of ~x^3~ is ~\\binom43=4~. Hence ~P_3-P_2=4x^3~.",
  "At the negative input this gives ~4(-0.1)^3=-0.004~. The estimate decreases.");
ask("Test the full row","At ~x=-0.1~, which of the listed cuts give the exact value of ~(1+x)^3~? A cut keeps all terms up to and including the stated degree.",
  cut,start(2,7,-10),"Degree 3|Degree 4","A finite cube has no terms above the third degree. Check the earlier cuts too.",
  "The complete row gives ~1-0.3+0.03-0.001=0.729~. The first three successive cuts give 1, 0.7 and 0.73.",
  "The degree-three cut includes the full row. A degree-four cut includes the same terms. Only these two listed cuts are exact.",
  ["Degree 0","Degree 1","Degree 2","Degree 3","Degree 4"]);
ask("An extra contribution from a multiplier","Estimate ~(1-2x)(1+x)^4~ at ~x=0.1~ by keeping terms through degree two in the full product.",
  cut,start(2,6,10),1.18,"The lab gives the inner row. The outside x raises its partner’s degree by one.",
  "Through degree two the product has constant 1, linear coefficient ~4-2=2~ and quadratic coefficient ~6-2(4)=-2~.",
  "Use ~1+2x-2x^2~ at ~x=0.1~ to get ~1+0.2-0.02=1.18~. Multiplying the entire retained inner row by the outside factor would keep an extra cubic.");
ask("Choose the shortest useful row","For ~1.1^5~, the exact value is 1.61051. Using ~(1+x)^5~ at ~x=0.1~, what is the least cut degree giving absolute error below 0.001?",
  cut,start(2,8,10),3,"All terms are positive, so the partial sums approach the exact value from below.",
  "Through degree two, ~1+0.5+0.1=1.6~. The error is 0.01051. Earlier cuts give even larger errors.",
  "Adding ~10(0.1)^3=0.01~ gives 1.61. The error is now ~0.00051<0.001~, so degree three is the first that works.");

section("Measure or bound the omitted part",undefined,10,[11,12,15],
  "Define the signed remainder ~R_d=\\text{exact value}-P_d~. A positive remainder means the estimate is low. The absolute error is ~|R_d|~. Adding the absolute values of the omitted terms gives an upper bound B, so ~|R_d|\\le B~. This follows by applying the triangle inequality to their sum.",
  ["Cancellation inside the tail","At ~x=-0.2~ in ~(1+x)^3~, the linear estimate is 0.4. The tail is ~3(0.04)-0.008=0.112~, so the exact value is 0.512. The bound is ~0.12+0.008=0.128~. Opposite signs make the error smaller than the bound."]);
ask("A signed remainder","For ~(1+x)^4~ at ~x=-0.1~, find the signed remainder after degree two. Use exact value minus estimate.",
  tail,start(-10,6,2),-0.0039,"Keep the signs of the omitted cube and fourth power.",
  "The omitted part is ~R_2=4x^3+x^4~. At this input the contributions are ~-0.004~ and 0.0001.",
  "Adding gives ~R_2=-0.0039~. The estimate 0.66 is above the exact value 0.6561.");
ask("Error and its bound","In ~(1+x)^3~ at ~x=-0.1~, drop terms after degree one. Give the absolute error and then the sum of the absolute values of the omitted terms.",
  tail,start(-10,7,1),[0.029,0.031],"Compare the absolute value of a sum with a sum of absolute values.",
  "The two omitted terms are ~3x^2=0.03~ and ~x^3=-0.001~. Their sum is 0.029.",
  "The absolute error is 0.029. The requested upper bound is ~0.03+0.001=0.031~.","ordered");
ask("When the bound is attained","Use ~(1+x)^5~ at ~x=0.1~ and keep through degree three. Find the exact absolute error.",
  tail,start(10,8,3),0.00051,"Both omitted terms have positive signs.",
  "The tail is ~5x^4+x^5~. At ~x=0.1~ these numbers are 0.0005 and 0.00001.",
  "They add to ~0.00051~. Since both are positive, the sum of their magnitudes gives the exact error.");
ask("A scaled tail","For ~(3-2x)^3~ at ~x=0.05~, give the signed remainder after degree one followed by the bound from the two omitted magnitudes.",
  tail,start(5,4,1),[0.089,0.091],"Calculate the square and cube of the full entry ~-2x~.",
  "The tail is ~36x^2-8x^3~. Its terms at this input are 0.09 and ~-0.001~.",
  "Their sum is 0.089 and the sum of their magnitudes is 0.091. The exact value is ~24.3+0.089=24.389~.","ordered");
ask("Guarantee a tolerance over an interval","For ~|x|\\le0.1~, what is the smallest uniform upper bound for the absolute error when ~(1+x)^4~ is cut after degree two?",
  tail,start(10,6,2),0.0041,"Bound both omitted powers, then find an allowed input at which the bound is attained.",
  "The error is ~|4x^3+x^4|\\le4|x|^3+|x|^4\\le0.004+0.0001=0.0041~.",
  "At ~x=0.1~ both terms are positive and their sum is 0.0041. Thus a smaller bound cannot work for the full interval.");

section("Decide whether rounding is justified",undefined,10,[16,17,19,20],
  "Compare the retained value and the complete finite expansion at the requested precision. For a guarantee based on an error bound, check that every possible exact value rounds to the same result. Near a rounding boundary even a small error can matter. Round once at the end. At a halfway point round away from zero.",
  ["A safe interval","An estimate of 2.343 with error at most 0.001 puts the exact value between 2.342 and 2.344. Every value there rounds to 2.34 at two decimal places. The upper boundary for 2.34 is 2.345."]);
ask("Test two decimal places","The quadratic estimate for ~0.95^4~ from ~(1+x)^4~ is 0.815. Give the rounded estimate and the rounded exact value, each to two decimal places.",
  round,start(-5,6,2),["0.82","0.81"],"The exact power lies just below the halfway value 0.815.",
  "At ~x=-0.05~, the tail is ~4(-0.05)^3+(-0.05)^4=-0.00049375~. The exact value is 0.81450625.",
  "The estimate 0.815 rounds up to 0.82, while 0.81450625 rounds to 0.81. The small error crosses a rounding boundary.","precision");
ask("Accuracy can change with precision","For ~1.1^5~, compare the cubic estimate 1.61 and the exact value 1.61051. At which listed precisions do they give the same rounded value?",
  round,start(10,8,2),"One decimal place|Two decimal places","Round the original numbers separately for each choice.",
  "To one decimal place both give 1.6. To two places both give 1.61.",
  "To three places they give 1.610 and 1.611. To four places they give 1.6100 and 1.6105. Only the first two precisions agree.",
  ["One decimal place","Two decimal places","Three decimal places","Four decimal places"]);
ask("Retain final zeros","Use ~1+4x+6x^2~ at ~x=-0.04~ to estimate ~0.96^4~. Give the estimate to three decimal places.",
  round,start(-4,6,3),"0.850","Round the retained polynomial itself. The question asks for its stated precision.",
  "Substitution gives ~1-0.16+0.0096=0.8496~.",
  "The fourth decimal digit is 6, so the estimate rounds to 0.850. The final zero records the third decimal place.","precision");
ask("Certify a rounded answer","For ~1.02^4~, a quadratic approximation is 1.0824 and the absolute error is at most 0.000033. Which value is guaranteed to three decimal places?",
  round,start(2,6,3),"1.082","Use the possible interval of exact values before rounding.",
  "The exact value is at least ~1.0824-0.000033=1.082367~ and at most ~1.082433~.",
  "The interval lies within ~[1.0815,1.0825)~. Every possible value rounds to 1.082.","precision");
ask("Distinguish exactness from accuracy","Select all true statements about finite binomial expansions with positive integer outer powers.",
  round,start(-3,1,2),"The full polynomial works for every real x.|The same rounded value can hide a non-zero error.","A complete finite expansion is a polynomial identity. A shorter row drops specific terms.",
  "Repeated multiplication gives the full identity for every real x. For instance, at ~x=2~ the linear cut for ~(1+x)^2~ is 5 but the exact value is 9.",
  "An estimate and exact value can still round alike. For example, 1.61 and 1.61051 agree to two decimal places. The sign of the omitted sum determines the direction of error.",
  ["The full polynomial works for every real x.","Every cut gives a lower estimate.","The same rounded value can hide a non-zero error.","The full formula requires ~|x|<1~."]);

section("Link the coefficients of two squares",undefined,15,[21,22,24,27],
  "Write ~A=(1+kx)^2~ and ~B=(1+bx)^2~. Both ~A+B~ and ~AB~ have linear coefficient ~2(k+b)~. The quadratic coefficient is ~k^2+b^2~ for the sum and ~k^2+4kb+b^2~ for the product. Use the linear condition to remove b. Complete the square in k, then check the vertex and endpoints against the original restrictions.",
  ["An included minimum inside an open interval","For ~A+B~ with ~k+b=0~ and ~-2<k\\le1~, substitute ~b=-k~. The quadratic coefficient is ~2k^2~. It reaches 0 at ~k=0~ and approaches 8 as k approaches ~-2~. The other value giving 8 would be 2, outside the interval. Its range is ~[0,8)~."]);
ask("Use the shared linear condition","Let ~A=(1+kx)^2~ and ~B=(1+bx)^2~. The linear coefficient of ~A+B~ is 4. If ~k=-0.5~, give b and then the quadratic coefficient of the sum.",
  link,start(-1,1,0),[2.5,6.5],"Use half the linear coefficient to find the sum of the two multipliers.",
  "Since ~2(k+b)=4~, we have ~b=2-k=2.5~.",
  "The quadratic coefficient is ~k^2+b^2=0.25+6.25=6.5~. The linear check is ~2(-0.5+2.5)=4~.","ordered");
ask("Find an attained minimum","Let ~A=(1+kx)^2~ and ~B=(1+bx)^2~ with ~k+b=2~ and ~-1<k<3~. Give the k and the minimum quadratic coefficient of ~A+B~, in that order.",
  link,start(2,1,0),[1,2],"Substitute for b first. Decide whether the vertex is allowed.",
  "The coefficient is ~k^2+(2-k)^2=2(k-1)^2+2~.",
  "It is least at ~k=1~, where ~b=1~ and the value is 2. Both open ends lie away from this point.","ordered");
ask("Test both endpoints","Find the range of the quadratic coefficient of ~(1+kx)^2+(1+bx)^2~ when ~k+b=2~ and ~-1<k<3~.",
  link,start(6,1,0),"~[2,10)~","Check which values of k would give the top of the range.",
  "The coefficient is ~2(k-1)^2+2~. In the given interval ~0\\le(k-1)^2<4~.",
  "The value 2 occurs at ~k=1~. The value 10 would need ~k=-1~ or 3, both excluded. The range is ~[2,10)~.",
  ["~(2,10)~","~[2,10]~","~[2,10)~","~(2,10]~"]);
ask("Change the operation","For ~k+b=2~ and ~-1<k<3~, find the range of the quadratic coefficient of ~(1+kx)^2(1+bx)^2~.",
  link,start(2,1,1),"~(-2,6]~","The product includes the two linear terms multiplied together.",
  "The coefficient is ~k^2+4kb+b^2=(k+b)^2+2kb~. Substitute ~b=2-k~ to get ~6-2(k-1)^2~.",
  "Since ~0\\le(k-1)^2<4~, the range is ~(-2,6]~. The maximum 6 occurs at ~k=b=1~.",
  ["~[-2,6]~","~(-2,6]~","~[-2,6)~","~[2,10)~"]);
ask("One closed end can be enough","The linear coefficient of ~(1+kx)^2+(1+bx)^2~ is 8 and ~0\\le k<3~. Give the least and greatest quadratic coefficients, in that order.",
  link,start(0,2,0),[8,16],"Compare the distances of both ends from the vertex.",
  "Now ~b=4-k~. The quadratic coefficient is ~k^2+(4-k)^2=2(k-2)^2+8~.",
  "The minimum 8 is reached at ~k=2~. The farthest allowed point is ~k=0~, giving 16. The excluded endpoint 3 does not control either extreme.","ordered");
ask("A turning point outside the domain","For ~k+b=3~ and ~2\\le k<4~, choose the range of the quadratic coefficient of ~(1+kx)^2+(1+bx)^2~.",
  link,start(4,4,0),"~[5,17)~","Determine where the vertex lies before substituting the endpoints.",
  "The coefficient is ~2(k-1.5)^2+4.5~. Since ~k\\ge2~, it increases throughout this interval.",
  "It equals 5 at 2 and approaches 17 as k approaches 4. The upper endpoint is excluded, giving ~[5,17)~.",
  ["~[4.5,17)~","~(5,17]~","~[5,17)~","~[5,17]~"]);
ask("An excluded vertex","For ~k+b=-2~ and ~-3<k<-1~, select all true claims about the quadratic coefficient of ~(1+kx)^2+(1+bx)^2~.",
  link,start(-2,5,0),"Every value is greater than 2.|The value 4 is attained.","The vertex may be at an endpoint that the conditions exclude.",
  "Substitute ~b=-2-k~. The coefficient is ~2(k+1)^2+2~. Since ~-2<k+1<0~, it lies strictly between 2 and 10.",
  "The value 2 would require the excluded point ~k=-1~. At ~k=-2~ and ~b=0~ the coefficient is 4. There is no attained maximum.",
  ["The minimum equals 2.","Every value is greater than 2.","The value 4 is attained.","The maximum equals 10."]);

section("Exit check",undefined,6,[28,29,30],
  "For a numerical estimate, show the chosen input, the last retained degree and the omitted part. For a range, state which endpoint values are actually achieved and give the parameters that achieve them.",
  ["One last sign check","The linear estimate of ~0.98^3~ is ~1-3(0.02)=0.94~. The signed remainder is ~3(0.02)^2-(0.02)^3=0.001192~. The exact value is 0.941192, so the estimate is low."]);
ask("An input and an estimate","Estimate ~1.08^5~ using ~(1+2x)^5~ through degree two. Give x followed by the estimate.",
  input,start(4,1,2),[0.04,1.464],"The multiplier is 2, so the input is half the increment above one.",
  "Solve ~1+2x=1.08~ to get ~x=0.04~. The retained polynomial is ~1+10x+40x^2~.",
  "This gives ~1+0.4+0.064=1.464~. The exact power includes three further terms.","ordered");
ask("A signed tail at a negative input","For ~(1+x)^5~ at ~x=-0.1~, find the signed remainder after degree three. Use exact value minus estimate.",
  tail,start(-10,8,3),0.00049,"Include the fourth and fifth powers with their own signs.",
  "The omitted part is ~5x^4+x^5~. Substitution gives ~5(0.0001)-0.00001~.",
  "The remainder is ~0.00049~. Adding it to 0.59 gives the exact value 0.59049.");
ask("A maximum with linked parameters","In ~(1+kx)^2(1+bx)^2~, the linear coefficient is 2 and ~-1\\le k\\le2~. Give the value of k at the maximum quadratic coefficient and then the maximum itself.",
  link,start(1,6,1),[0.5,1.5],"The linear condition determines b. Remember the product of the two linear terms.",
  "From ~2(k+b)=2~, get ~b=1-k~. The quadratic coefficient is ~1+2k(1-k)=1.5-2(k-0.5)^2~.",
  "It reaches 1.5 at ~k=0.5~, which is in the interval. Here ~b=0.5~ and the product is ~(1+0.5x)^4~, with quadratic coefficient ~6(0.5)^2=1.5~.","ordered");

export const p1BinomialApproximationsDeck=assemble(advancedLessons.find(l=>l.id==="p1BinomialApproximations")!,groups,cards,{model:input,seed:start(3,1,2)},{
  hook:"An estimate misses the exact value by less than 0.0005. Can its second decimal place still round differently?",
  objective:"Use finite binomial expansions to estimate, control a remainder and find attainable ranges under linked coefficient conditions.",
  success:"I can justify a cut and its precision, then explain which boundary values a coefficient can reach.",
  codes:"9709 P1 · 1.6 Series · Finite approximations and coupled models",
  homework:"Estimate ~1.03^4~ through the quadratic term and find the signed remainder. Bound the error of the linear cut of ~(1+x)^3~ for ~|x|\\le0.05~. For ~k+b=4~ and ~0\\le k<3~, find the range of the quadratic coefficient in ~(1+kx)^2(1+bx)^2~.",
  examples,notes:[
    ["Input","Solve ~a+bx=u~ before estimating ~u^n~."],
    ["Degree","A complete finite expansion is exact. Name the last retained degree in a cut."],
    ["Tail","~R_d~ is exact minus retained. Its magnitude is bounded by the sum of omitted magnitudes."],
    ["Precision","Use unrounded intermediate values. Check the rounding interval before claiming accuracy."],
    ["Range","Use a shared condition to eliminate one parameter. Test the vertex and each endpoint in the original domain."]
  ]
});
