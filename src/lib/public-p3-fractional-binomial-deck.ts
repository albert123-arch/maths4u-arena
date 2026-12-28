import {advancedLessons} from "./public-advanced-lessons";
import type {P3FractionalBinomialModel} from "./public-p3-fractional-binomial-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3FractionalBinomialModel>();
const terms="p3EarlyTerms",inner="p3InnerPower",outside="p3OutsideScale",band="p3StrictInterval",approx="p3SeriesAccuracy";
const start=(...v:number[])=>[...v,0];


section("From finite powers to an infinite series",undefined,10,[1,2,3,5],
  "Start with ~1+nu+\\frac{n(n-1)}{2}u^2~. The next term is ~\\frac{n(n-1)(n-2)}{6}u^3~. For a positive integer the expansion terminates. For negative or non-integer rational powers use the infinite expansion under the strict condition ~|u|<1~.",
  ["Change just the exponent","For ~n=3~ the expansion is exactly ~1+3u+3u^2+u^3~. With ~n=-1~, the coefficients begin ~1,-1,1,-1~. The series continues. Multiplying ~1-u+u^2-u^3~ by ~1+u~ gives ~1-u^4~, showing where the first discrepancy occurs."]);
ask("Recall a finite expansion","For ~(1+x)^3~, give the coefficients of x, ~x^2~ and ~x^3~ in order.",
  terms,start(6,2),[3,3,1],"Multiply the square by one further factor.",
  "The square is ~1+2x+x^2~. Multiply by ~1+x~ and collect equal powers.",
  "The result is ~1+3x+3x^2+x^3~. The coefficients are 3, 3 and 1.","ordered");
ask("A square root","Find the first two non-constant coefficients in ~\\sqrt{1+x}~, in ascending powers of x.",
  terms,start(0,2),["1/2","-1/8"],"The exponent is one half. Include the division by 2 for the second coefficient.",
  "The linear coefficient is ~n=1/2~.",
  "The square coefficient is ~(1/2)(-1/2)/2=-1/8~. The expansion starts ~1+x/2-x^2/8~ for ~|x|<1~.","ordered");
ask("Reciprocal square root","Give the coefficients of ~x^2~ and ~x^3~ in ~(1+x)^{-1/2}~.",
  terms,start(2,3),["3/8","-5/16"],"Write the three successive factors starting with a negative half.",
  "The square coefficient is ~(-1/2)(-3/2)/2=3/8~.",
  "The cubic coefficient is ~(-1/2)(-3/2)(-5/2)/6=-5/16~. All three factors are negative.","ordered");
ask("Positive power, negative cubic","Find the coefficient of ~x^3~ in ~(1+x)^{3/2}~.",
  terms,start(1,3),"-1/16","Only the third factor is negative.",
  "The factors before dividing by 6 are ~3/2,1/2,-1/2~.",
  "Their product is ~-3/8~, so the coefficient is ~-3/48=-1/16~.");
ask("One third","For ~(1+x)^{1/3}~, find the coefficients of ~x^2~ and ~x^3~ in order.",
  terms,start(4,2),["-1/9","5/81"],"Subtract whole units from the exponent, keeping thirds.",
  "For the square term, ~(1/3)(-2/3)/2=-1/9~.",
  "For the cubic term, ~(1/3)(-2/3)(-5/3)/6=10/162=5/81~.","ordered");

section("Raise the entire substitution",undefined,10,[6,7,8],
  "After expanding in u, replace every u by the full inner expression. When ~u=kx~, the linear, square and cubic coefficients are multiplied by ~k,k^2,k^3~. Keep the sign of k in odd powers.",
  ["A negative inner term","For ~(1-2x)^{-1/2}~ use ~u=-2x~. Substitute into ~1-u/2+3u^2/8-5u^3/16~. The first four terms are ~1+x+3x^2/2+5x^3/2~. The strict condition is ~|x|<1/2~."]);
ask("A signed multiplier","In ~\\sqrt{1-3x}~, give the coefficients of x and ~x^2~ in order.",
  inner,start(-3,0,2),["-3/2","-9/8"],"The square of the signed multiplier is 9.",
  "Use ~u=-3x~ in ~1+u/2-u^2/8~. The first change is ~-3x/2~.",
  "The square term is ~-(-3x)^2/8=-9x^2/8~. The standard interval is ~|x|<1/3~.","ordered");
ask("All three signs","Find the coefficients of x, ~x^2~ and ~x^3~ in ~(1-2x)^{3/2}~.",
  inner,start(-2,1,3),[-3,"3/2","1/2"],"The sign of the standard cubic coefficient changes on substitution.",
  "Use ~u=-2x~ with coefficients ~3/2,3/8,-1/16~. The linear term becomes ~-3x~.",
  "The next coefficients are ~4(3/8)=3/2~ and ~(-8)(-1/16)=1/2~.","ordered");
ask("Reciprocal of a square","Find the coefficient of ~x^3~ in ~1/(1+2x)^2~.",
  inner,start(2,5,3),-32,"The outside exponent is −2.",
  "For ~n=-2~, the coefficient of ~u^3~ is ~(-2)(-3)(-4)/6=-4~.",
  "Substitute ~u=2x~. The coefficient of ~x^3~ is ~-4(2^3)=-32~.");
ask("A cube root with scale","Give the coefficient of ~x^2~ in ~(1+3x)^{1/3}~.",
  inner,start(3,4,2),-1,"Use the square coefficient for an exponent of one third.",
  "The coefficient of ~u^2~ is ~(1/3)(-2/3)/2=-1/9~.",
  "Since ~u^2=9x^2~, the coefficient is ~(-1/9)(9)=-1~.");
ask("Recover the hidden multiplier","The coefficient of x in ~(1+kx)^{-1/2}~ is ~3/2~. Give k and the coefficient of ~x^2~.",
  inner,start(-1,2,1),[-3,"27/8"],"Use the first coefficient to determine k before squaring it.",
  "The linear coefficient is ~-k/2=3/2~, so ~k=-3~.",
  "The square coefficient is ~3k^2/8=27/8~. The sign of k disappears in this term.","ordered");

section("Normalise the constant term",undefined,11,[11,12,13,15],
  "For ~a>0~, write ~(a+bx)^n=a^n(1+(b/a)x)^n~. Apply the exponent to the outside factor. Apply each power to the new inner multiplier. Finally scale every term by the outside factor.",
  ["A square root with constant 9","Write ~\\sqrt{9+6x}=3(1+2x/3)^{1/2}~. The first three terms inside are ~1+x/3-x^2/18~. Multiply by 3 to obtain ~3+x-x^2/6~. Require ~|2x/3|<1~, that is ~|x|<3/2~."]);
ask("Scale every term","Find the constant, linear and square coefficients of ~\\sqrt{4+8x}~ in order.",
  outside,start(2,0),[2,2,-1],"Extract the square root of 4.",
  "Rewrite as ~2(1+2x)^{1/2}~. Inside, the first terms are ~1+x-4x^2/8~.",
  "After multiplication by 2 these become ~2+2x-x^2~.","ordered");
ask("An outside reciprocal","Find the constant, linear and square coefficients of ~(9-3x)^{-1/2}~.",
  outside,start(2,1),["1/3","1/18","1/72"],"The outside factor is one third and the inner term is negative.",
  "Write ~\\frac13(1-x/3)^{-1/2}~. Inside, the first three terms are ~1+x/6+3x^2/72~.",
  "Multiply by ~1/3~. The coefficients are ~1/3,1/18,1/72~.","ordered");
ask("A constant cube","For ~(8+12x)^{1/3}~, give the coefficients of ~x^2~ and ~x^3~.",
  outside,start(3,2),["-1/2","5/12"],"Use the cube root of 8 and set the inner term to three halves of x.",
  "The expression is ~2(1+3x/2)^{1/3}~. The square coefficient is ~2(-1/9)(3/2)^2=-1/2~.",
  "The cubic coefficient is ~2(5/81)(3/2)^3=5/12~.","ordered");
ask("A power greater than one","Give the constant, linear and square coefficients in ~(4-2x)^{3/2}~.",
  outside,start(0,3),[8,-6,"3/4"],"Compute the constant to the power three halves.",
  "The outside factor is ~4^{3/2}=8~. The remaining expression is ~(1-x/2)^{3/2}~.",
  "Multiply ~1-3x/4+3x^2/32~ by 8 to obtain ~8-6x+3x^2/4~.","ordered");
ask("A negative integer index","Find the coefficient of ~x^3~ in ~(3-6x)^{-2}~.",
  outside,start(3,5),"32/9","A negative integer can also give an infinite series.",
  "Extract ~3^{-2}=1/9~ and substitute ~u=-2x~ into ~(1+u)^{-2}~.",
  "The coefficient of ~u^3~ is ~-4~. Thus the final coefficient is ~(-4)(-2)^3/9=32/9~.");

section("State the strict interval",undefined,10,[16,17,19,20],
  "For the standard infinite expansion require ~|u|<1~. Solve this using the full substitution. This gives a strict interval. It does not decide separately what may happen at either endpoint. With ~u=kx^2~, the powers begin with ~1,x^2,x^4~.",
  ["A quadratic substitution","For ~(1-9x^2)^{-1/2}~, the first three terms are ~1+9x^2/2+243x^4/8~. The condition ~|-9x^2|<1~ gives ~9x^2<1~, so ~-1/3<x<1/3~. The next possible power is ~x^6~."]);
ask("Open endpoints","Give the lower and upper limits of the standard strict interval for the expansion of ~(1+2x)^{1/2}~.",
  band,start(4,0,0),["-1/2","1/2"],"Measure the absolute size of twice x.",
  "Use ~|2x|<1~. Dividing by 2 gives ~|x|<1/2~.",
  "Thus ~-1/2<x<1/2~. At either limit the strict test fails.","ordered");
ask("Test specific inputs","Select all inputs inside the strict interval for ~(1-3x)^{-1}~.",
  band,start(-4,1,3),"−1/4|0|1/5","Apply the absolute value before comparing.",
  "The condition is ~|-3x|<1~, giving ~-1/3<x<1/3~.",
  "The values ~-1/4,0,1/5~ lie inside. The endpoint ~1/3~ is excluded.",
  ["−1/4","0","1/5","1/3"]);
ask("Check the normalised expression","Find the positive radius r of the standard interval ~|x|<r~ for ~(4-2x)^{3/2}~.",
  band,start(3,2,1),2,"Divide the linear term by the constant before testing.",
  "Since ~(4-2x)^{3/2}=8(1-x/2)^{3/2}~, use ~|-x/2|<1~.",
  "This gives ~|x|<2~. The outside factor 8 does not affect the radius.");
ask("Even powers alone","For ~\\sqrt{1+4x^2}~, find the coefficient of ~x^4~ and then the positive radius of the standard interval.",
  band,start(2,3,0),[-2,"1/2"],"The square of the substitution gives the fourth power.",
  "Use ~u=4x^2~. The term ~-u^2/8~ becomes ~-16x^4/8=-2x^4~.",
  "Require ~4x^2<1~, so ~|x|<1/2~. The two entries are ~-2~ and ~1/2~.","ordered");
ask("A squared inner variable","For ~(1-x^2/4)^{-1/2}~, give the coefficient of ~x^2~ followed by the two strict interval limits in increasing order.",
  band,start(4,4,2),["1/8",-2,2],"Here the first non-constant term already has degree two.",
  "Use ~u=-x^2/4~. The linear term in u is ~-u/2=x^2/8~.",
  "The test ~x^2/4<1~ gives ~-2<x<2~. The endpoints are excluded.","ordered");

section("Approximate and combine expansions",undefined,12,[21,22,25],
  "Use small inner values for approximation. Report how many powers were kept. A truncated expansion gives an approximation, even inside the strict interval. When multiplying by a polynomial, collect every contribution to the requested power.",
  ["Estimate a reciprocal","To estimate ~1/1.1~ use ~u=0.1~ and the terms ~1-u+u^2-u^3~. This gives ~0.909~. The exact value is ~10/11~. The absolute error is ~1/11000~. The next omitted term has size ~0.0001~."]);
ask("A quadratic estimate","Use terms through ~x^2~ in ~\\sqrt{1+x}~ to estimate ~\\sqrt{1.2}~. Enter the value of this partial sum.",
  approx,start(2,0,2),"1.095","Choose the input that makes the base 1.2.",
  "For ~x=0.2~, use ~1+x/2-x^2/8~.",
  "This gives ~1+0.1-0.005=1.095~. The input satisfies ~|x|<1~.");
ask("Add one more term","What value does the cubic approximation to ~\\sqrt{1.2}~ give when expanding ~\\sqrt{1+x}~ at zero?",
  approx,start(2,0,3),"1.0955","The cubic correction is positive.",
  "At ~x=0.2~ the quadratic approximation is ~1+0.1-0.005=1.095~.",
  "The cubic term contributes ~0.2^3/16=0.0005~. The new sum is ~1.0955~.");
ask("Measure the error","The quadratic approximation to ~1/(1+x)~ at ~x=1/2~ is ~1-x+x^2~. Find its exact absolute error.",
  approx,start(5,3,2),"1/12","Compare with the original fraction.",
  "The approximation is ~1-1/2+1/4=3/4~. The exact value is ~1/(3/2)=2/3~.",
  "The absolute difference is ~|3/4-2/3|=1/12~.");
ask("Check both endpoints","Which statement follows from the standard condition for ~(1-x)^{1/2}~?",
  band,start(4,5,0),"Use −1 < x < 1","The strict test makes no decision about convergence at equality.",
  "Put ~u=-x~ and impose ~|-x|<1~. This gives ~-1<x<1~.",
  "Neither endpoint is included by this test. The test alone does not prove divergence there.",
  ["Use x < 1 only","Include both endpoints","Use −1 < x < 1","Use x > 1"]);
ask("Multiply by a linear factor","Find the coefficient of ~x^2~ in ~(1+3x)(1+x)^{-1/2}~.",
  approx,start(1,2,2),"-9/8","Two products contribute to the square term.",
  "The relevant terms of the second factor are ~1-x/2+3x^2/8~.",
  "The square coefficient is ~3/8+3(-1/2)=3/8-12/8=-9/8~.");
ask("Cancel the linear term","Choose a so the coefficient of x in ~(1+ax)\\sqrt{1+x}~ is zero. Then give the coefficient of ~x^2~.",
  approx,start(-2,0,2),["-1/2","-3/8"],"Set the sum of the two linear contributions to zero.",
  "Using ~1+x/2-x^2/8~, the linear coefficient is ~a+1/2~. Hence ~a=-1/2~.",
  "The square coefficient is ~-1/8+a/2=-1/8-1/4=-3/8~.","ordered");
ask("Two different radii","Give the two limits in increasing order for the common strict interval when expanding ~\\sqrt{1+2x}~ and ~1/(1-3x)~ together.",
  band,start(3,1,3),["-1/3","1/3"],"Use the intersection of the two intervals.",
  "The first expansion requires ~|x|<1/2~. The second requires ~|x|<1/3~.",
  "Both hold when ~-1/3<x<1/3~. The narrower interval determines both limits.","ordered");

section("Check scaling, signs and validity",undefined,7,[28,29,30],
  "Check the constant by putting x equal to zero. Check the sign of each multiplier and the power it belongs to. State the strict interval in the original variable. Distinguish the exact coefficient from a numerical estimate.",
  ["A final consistency check","For ~1/(2+3x)~ extract ~1/2~. The first terms are ~1/2-3x/4+9x^2/8~. Multiplying by ~2+3x~ gives 1 with zero coefficients of x and ~x^2~. The strict condition is ~|x|<2/3~."]);
ask("Exit · a negative half","Find the coefficients of x and ~x^2~ in ~(1-2x)^{-1/2}~.",
  inner,start(-2,2,2),[1,"3/2"],"Use the signed substitution in both terms.",
  "Substitute ~u=-2x~ into ~1-u/2+3u^2/8~.",
  "The result starts ~1+x+3x^2/2~, so the coefficients are 1 and ~3/2~.","ordered");
ask("Exit · an outside factor","For ~\\sqrt{16-8x}~, give the coefficients of x and ~x^2~ followed by the positive radius of the standard interval.",
  outside,start(2,6),[-1,"-1/8",2],"Take out 4 and substitute a negative half of x.",
  "Write ~4(1-x/2)^{1/2}~. Multiplying ~1-x/4-x^2/32~ by 4 gives ~4-x-x^2/8~.",
  "The condition ~|-x/2|<1~ gives ~|x|<2~. The radius is 2.","ordered");
ask("Exit · a reciprocal with a square","In ~1/(1-4x^2)~, find the coefficient of ~x^4~ and the positive radius of the standard interval.",
  band,start(-3,6,3),[16,"1/2"],"Set the inner term to the whole negative square expression.",
  "Use ~1-u+u^2~ with ~u=-4x^2~. The first terms are ~1+4x^2+16x^4~.",
  "The strict test ~4x^2<1~ gives ~|x|<1/2~. The coefficient is 16 and the radius is ~1/2~.","ordered");

export const p3FractionalBinomialDeck=assemble(advancedLessons.find(l=>l.id==="p3FractionalBinomial")!,groups,cards,{model:approx,seed:start(-5,2,2)},{
  hook:"Why can three terms estimate a root well near zero and give a much poorer estimate near the limit of the interval?",
  objective:"Calculate the early coefficients of a binomial expansion with a rational exponent and determine its strict validity interval.",
  success:"I can normalise a base, track signed powers, find a strict interval and check the accuracy of a partial sum.",
  codes:"9709 P3 · 3.1 Algebra · Fractional binomial expansion",
  homework:"Expand ~(1-3x)^{1/3}~ through the cubic term. Expand ~(4+x)^{-1/2}~ through the square term. Give the standard interval for each. Estimate ~\\sqrt{1.04}~ with the quadratic partial sum and compare with the cubic estimate.",
  examples,notes:[
    ["Starting point","Write down the first terms before substituting."],
    ["Inner multiplier","Square or cube the entire multiplier, including its sign."],
    ["Outside factor","Raise the positive constant to the exponent and scale every term."],
    ["Strict interval","Require the absolute value of the whole inner term to be below one."],
    ["Accuracy","Compare the partial sum with the function value before judging numerical accuracy."]
  ]
});
