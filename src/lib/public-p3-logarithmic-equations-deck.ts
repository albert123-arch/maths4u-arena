import {advancedLessons} from "./public-advanced-lessons";
import type {P3LogarithmicEquationsModel} from "./public-p3-logarithmic-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3LogarithmicEquationsModel>();
const single="p3IsolateLog",same="p3EquateLogs",product="p3ProductRoots",ratio="p3QuotientRoots",variable="p3LogVariable";
const start=(...v:number[])=>[...v,0];


section("Undo one logarithm",undefined,9,[1,2,4],
  "Write the positive-argument restriction first. Isolate the logarithm, then use ~\\log_b f(x)=p~ exactly when ~f(x)=b^p~. Check the solution in the original equation. A negative logarithm gives a positive argument.",
  ["An outside coefficient","Solve ~2\\log_3(x+4)-1=3~. Require ~x>-4~. Add 1 and divide by 2 to get ~\\log_3(x+4)=2~. Thus ~x+4=9~, giving ~x=5~. Check ~2\\log_3 9-1=3~."]);
ask("Add back the shift","Solve ~\\log_2(x-2)=1~.",
  single,start(3,0,0),4,"Which positive argument has logarithm 1 in base 2?",
  "The restriction is ~x>2~. The index equation is ~x-2=2^1=2~.",
  "Thus ~x=4~. Its argument is 2, as required.");
ask("Isolate before raising the base","Solve ~3\\log_3(2x+1)+2=5~.",
  single,start(0,1,0),1,"Subtract 2 and divide by 3 before exponentiating.",
  "Require ~x>-1/2~. Rearranging gives ~\\log_3(2x+1)=1~, so ~2x+1=3~.",
  "The solution is ~x=1~. The original expression gives ~3(1)+2=5~.");
ask("A decreasing argument","Solve ~\\log_2(4-x)=2~.",
  single,start(2,2,0),0,"The input x may be zero if the argument is positive.",
  "Require ~4-x>0~, so ~x<4~. Raise 2 to the power 2 to get ~4-x=4~.",
  "This gives ~x=0~. The argument is 4 and its logarithm is 2.");
ask("A reciprocal base","Solve ~\\log_{1/2}(x+1)=-1~.",
  single,start(0,3,0),1,"A negative power takes a reciprocal.",
  "Require ~x>-1~. Then ~x+1=(1/2)^{-1}=2~.",
  "Thus ~x=1~ and the original argument is positive.");
ask("Zero on the right","Solve ~\\log_5(x+3)=0~.",
  single,start(-3,4,0),-2,"The argument cannot be zero.",
  "The domain is ~x>-3~. Set ~x+3=5^0=1~.",
  "This gives ~x=-2~. Check ~\\log_5 1=0~.");

section("Compare two logarithms in one base",undefined,9,[6,7,8],
  "For the same valid base, equal logarithms have equal arguments. Both arguments must be positive. If the new equation is an identity, keep the common domain. If the new equation is inconsistent, there is no solution.",
  ["Check both signs","Solve ~\\log_4(5-x)=\\log_4(x-1)~. Both arguments are positive for ~1<x<5~. Equate them to get ~5-x=x-1~, so ~x=3~. The arguments both equal 2."]);
ask("One valid crossing","Solve ~\\log_2(2x-1)=\\log_2(x+2)~.",
  same,start(0,0,0),3,"Check both arguments after equating them.",
  "Require ~x>1/2~ and ~x>-2~, hence ~x>1/2~. Solve ~2x-1=x+2~.",
  "This gives ~x=3~. Both arguments equal 5.");
ask("An invalid crossing","How many real solutions satisfy ~\\log_3(x-4)=\\log_3(2x-3)~?",
  same,start(-1,1,0),0,"Equality of the two linear expressions is only a first test.",
  "Require ~x>4~ and ~x>3/2~, so ~x>4~. Equating the two arguments gives ~x=-1~.",
  "Both arguments there are ~-5~. Neither logarithm exists over the reals, so the solution count is zero.");
ask("A restricted identity","Solve ~\\log_2(x-1)=\\log_2(x-1)~ over the reals.",
  same,start(1,3,0),"x > 1","Identical expressions must still exist.",
  "The equation is true wherever the arguments are positive.",
  "Both conditions reduce to ~x-1>0~. Thus every ~x>1~ works, while 1 is excluded.",
  ["All real x","x ≥ 1","x > 1","No real x"]);
ask("Parallel arguments","How many real solutions satisfy ~\\log_3(2x+1)=\\log_3(2x-2)~?",
  same,start(2,4,0),0,"Compare the difference of the two arguments.",
  "Both logarithms exist for ~x>1~. Equating the arguments requires ~2x+1=2x-2~.",
  "This reduces to ~1=-2~, which is impossible. There are no solutions.");
ask("A decreasing base","Solve ~\\log_{1/3}(4-x)=\\log_{1/3}(x+2)~.",
  same,start(0,5,0),1,"A decreasing logarithm is still one-to-one.",
  "Require ~-2<x<4~. The equal logarithms imply ~4-x=x+2~.",
  "Thus ~x=1~, which makes both arguments 3. The two logarithms both equal ~-1~.");

section("Turn a sum into a product",undefined,12,[11,12,13,14],
  "With both arguments positive, ~\\log_b U+\\log_b V=d~ gives ~UV=b^d~. Factor the resulting polynomial. Test each candidate separately. A positive product alone also allows two negative factors.",
  ["Keep a single root","Solve ~\\log_2 x+\\log_2(x+2)=3~. Require ~x>0~. Then ~x(x+2)=8~, so ~(x+4)(x-2)=0~. Reject ~-4~. At 2 the original sum is ~1+2=3~."]);
ask("Reject a second algebraic root","Solve ~\\log_2(x-1)+\\log_2(x+2)=2~.",
  product,start(-3,0,0),2,"The first argument alone forces x above 1.",
  "With ~x>1~, solve ~(x-1)(x+2)=4~. This gives ~x^2+x-6=(x+3)(x-2)=0~.",
  "Reject ~-3~ because both arguments are negative. At ~x=2~ the arguments are 1 and 4, giving the required sum 2.");
ask("Keep two distinct roots","Solve ~\\log_3(4-x)+\\log_3 x=1~.",
  product,start(1,1,0),[1,3],"Both roots may lie in the domain.",
  "Require ~0<x<4~. The equation ~x(4-x)=3~ becomes ~x^2-4x+3=0~.",
  "Factor as ~(x-1)(x-3)=0~. Both 1 and 3 are allowed, and their arguments are 1 and 3 in opposite orders.");
ask("A difference of squares","Solve ~\\log_5(x-2)+\\log_5(x+2)=1~.",
  product,start(0,2,0),3,"Find the allowed side of 2 before extracting a square root.",
  "The domain is ~x>2~. The product equation is ~x^2-4=5~, so ~x=\\pm3~.",
  "Only ~x=3~ gives positive arguments. They are 1 and 5, whose logarithms sum to 1.");
ask("A repeated root","Find the distinct real solution of ~\\log_2(4-x)+\\log_2 x=2~.",
  product,start(0,3,0),2,"Compare the required product with the maximum of a quadratic.",
  "On ~0<x<4~ solve ~x(4-x)=4~. Rearranging gives ~(x-2)^2=0~.",
  "The only distinct solution is 2. The original sum is ~1+1=2~.");
ask("An unreachable product","How many real solutions satisfy ~\\log_2 x+\\log_2(2-x)=1~?",
  product,start(1,4,0),0,"Complete the square in the product.",
  "Require ~0<x<2~. The required product is ~x(2-x)=2~.",
  "But ~x(2-x)=1-(x-1)^2\\le1~. The target is impossible, so there are no solutions.");

section("Turn a difference into a quotient",undefined,11,[16,17,18,19],
  "For positive U and V the equation ~\\log_b U-\\log_b V=d~ becomes ~U/V=b^d~. Multiply by V only after imposing positivity. If the two sides of the resulting equation coincide, use the original restrictions to describe the solution set.",
  ["A negative logarithm","Solve ~\\log_2(x-1)-\\log_2(x+2)=-1~. Require ~x>1~ and write ~(x-1)/(x+2)=1/2~. Then ~2x-2=x+2~, giving ~x=4~. The original quotient is ~3/6=1/2~."]);
ask("Clear the denominator","Solve ~\\log_2(x+3)-\\log_2(x-1)=1~.",
  ratio,start(1,0,0),5,"The denominator argument must be strictly positive.",
  "Require ~x>1~. Then ~(x+3)/(x-1)=2~, so ~x+3=2x-2~.",
  "This gives ~x=5~. The two positive arguments have ratio ~8/4=2~.");
ask("A coefficient on x","Solve ~\\log_3(2x+1)-\\log_3(x-1)=1~.",
  ratio,start(0,1,0),4,"Multiply the entire second argument by 3.",
  "Both arguments are positive for ~x>1~. Clear the quotient to get ~2x+1=3(x-1)~.",
  "Thus ~2x+1=3x-3~ and ~x=4~. Check ~9/3=3~.");
ask("A positive but inadmissible quotient","How many solutions satisfy ~\\log_2(x-1)-\\log_2(x+1)=1~?",
  ratio,start(-3,2,0),0,"Two negatives can give a positive quotient.",
  "The domain is ~x>1~. The equation ~x-1=2(x+1)~ gives ~x=-3~.",
  "The arguments would be ~-4~ and ~-2~. Their ratio is 2, but neither logarithm is real. The solution count is zero.");
ask("A constant ratio","Solve ~\\log_2(2x-2)-\\log_2(x-1)=1~.",
  ratio,start(2,3,0),"x > 1","Inspect the factor common to both arguments.",
  "Both arguments are positive exactly for ~x>1~. On this interval the quotient is ~2(x-1)/(x-1)=2~.",
  "The logarithm of the quotient is always 1. Every ~x>1~ satisfies the equation.",
  ["x = 1 only","x > 1","x ≠ 1","No real x"]);
ask("An inconsistent ratio","How many real solutions satisfy ~\\log_2(2x+1)-\\log_2(x-1)=1~?",
  ratio,start(2,4,0),0,"Cancel equal linear terms only after clearing.",
  "The domain is ~x>1~. The quotient law gives ~2x+1=2(x-1)~.",
  "Subtracting ~2x~ leaves ~1=-2~, so no input can work.");

section("Solve a polynomial in the logarithm",undefined,12,[21,22,24,26],
  "Set ~t=\\log_b x~ when the logarithm itself appears squared. Solve the polynomial in t. Every real t gives a positive ~x=b^t~. If the argument is more complicated, solve for that argument before returning to x. Distinguish ~(\\log_b x)^2~ from ~\\log_b(x^2)~.",
  ["Two signs for the logarithm","Solve ~(\\log_3 x)^2=4~. For ~x>0~ set ~t=\\log_3 x~. Then ~t=2~ or ~t=-2~. Returning to the input gives ~x=9~ or ~x=1/9~. Both have squared logarithm 4."]);
ask("Two positive indices","Solve ~(\\log_2 x)^2-4\\log_2 x+3=0~.",
  variable,start(0,0,2),[2,8],"Factor a quadratic in a new variable.",
  "Set ~t=\\log_2 x~, so ~x>0~. Factor ~t^2-4t+3=(t-1)(t-3)~.",
  "Thus ~t=1,3~. Return to ~x=2^t~ to obtain 2 and 8. Both are positive.");
ask("Do not discard a negative index","Solve ~(\\log_3 x)^2+\\log_3 x-2=0~.",
  variable,start(-2,1,3),["1/9",3],"A negative logarithm can have a valid positive argument.",
  "For ~x>0~ set ~t=\\log_3 x~. Then ~(t+2)(t-1)=0~, so ~t=-2~ or ~t=1~.",
  "Both give valid inputs, namely ~3^{-2}=1/9~ and ~3^1=3~.");
ask("Retain the zero index","Solve ~(\\log_4 x)^2=2\\log_4 x~.",
  variable,start(0,2,4),[1,16],"Dividing by the logarithm could lose an answer.",
  "For ~x>0~, put ~t=\\log_4 x~. The equation ~t(t-2)=0~ gives ~t=0~ or ~t=2~.",
  "The original inputs are ~4^0=1~ and ~4^2=16~.");
ask("A repeated index","Solve ~(\\log_2 x)^2+2\\log_2 x+1=0~.",
  variable,start(-1,3,2),"1/2","Recognise a perfect square.",
  "For ~x>0~ the substitution ~t=\\log_2 x~ gives ~(t+1)^2=0~.",
  "There is one distinct index ~t=-1~, hence one solution ~x=2^{-1}=1/2~.");
ask("Undo a shift after substitution","Solve ~(\\log_2(x+1))^2-4\\log_2(x+1)+3=0~.",
  variable,start(3,6,2),[1,7],"The output of exponentiation is the argument x + 1.",
  "Require ~x>-1~. Set ~t=\\log_2(x+1)~ and solve ~(t-1)(t-3)=0~.",
  "Now ~x+1=2~ or ~x+1=8~. Hence ~x=1~ or ~x=7~. Both are in the domain.");
ask("Compare two different squares","Select all solutions of ~\\log_2(x^2)=4~.",
  single,start(1,5,0),"−4|4","Here the argument is squared before taking the logarithm.",
  "Require ~x^2>0~, so ~x\\ne0~. Converting gives ~x^2=2^4=16~.",
  "Both ~-4~ and 4 have square 16. Replacing the left side by ~2\\log_2 x~ would incorrectly discard the negative solution.",
  ["−4","1/4","4","16"]);
ask("A root on each side of one","Solve ~(\\log_2 x)^2+\\log_2 x-6=0~.",
  variable,start(-3,4,2),["1/8",4],"Look for two numbers with product −6 and sum 1.",
  "With ~x>0~ put ~t=\\log_2 x~. Then ~(t+3)(t-2)=0~, giving ~t=-3~ or ~t=2~.",
  "Thus ~x=2^{-3}=1/8~ or ~x=2^2=4~. One lies below 1 and the other above it.");

section("Check every original argument",undefined,7,[28,29,30],
  "Choose a method by locating the logarithms. Isolate a single term, combine suitable terms in one base or substitute for the repeated logarithm. Check every resulting input and give the complete real solution set.",
  ["A candidate at the boundary","For ~\\log_2(2x-4)=\\log_2(x-2)~, the domain is ~x>2~. Equating the arguments gives ~2x-4=x-2~, so ~x=2~. Both arguments vanish there. The equation has no real solutions."]);
ask("Exit · product roots","Solve ~\\log_2 x+\\log_2(x-2)=3~.",
  product,start(0,5,0),4,"The product is 8 and the domain is above 2.",
  "Solve ~x(x-2)=8~ on ~x>2~. Factoring gives ~(x-4)(x+2)=0~.",
  "Reject ~-2~. At ~x=4~ the logarithms are 2 and 1, which sum to 3.");
ask("Exit · a quotient","Solve ~\\log_3(x+5)-\\log_3(x-1)=1~.",
  ratio,start(2,5,0),4,"Require the denominator argument to be positive before multiplying through.",
  "The common domain is ~x>1~. Write ~x+5=3(x-1)~.",
  "Thus ~2x=8~ and ~x=4~. The positive arguments are 9 and 3, so the difference is 1.");
ask("Exit · back to the input","Solve ~(\\log_5 x)^2-\\log_5 x-2=0~.",
  variable,start(1,5,5),["1/5",25],"Solve for the logarithm, then raise 5 to each index.",
  "For ~x>0~ put ~t=\\log_5 x~. Factoring gives ~(t-2)(t+1)=0~.",
  "Thus ~t=2~ or ~-1~, giving ~x=25~ or ~x=1/5~. Both arguments are positive.");

export const p3LogarithmicEquationsDeck=assemble(advancedLessons.find(l=>l.id==="p3LogarithmicEquations")!,groups,cards,{model:product,seed:start(-3,0,0)},{
  hook:"A polynomial gives two roots, but one makes both logarithms impossible. How can we tell which to keep?",
  objective:"Solve equations by rewriting as indices, combining logarithms or substituting a logarithm as the variable.",
  success:"I can state a domain, choose a method and check every candidate in the original equation.",
  codes:"9709 P3 · 3.2 Logarithmic and exponential functions · Logarithmic equations",
  homework:"Solve ~\\log_3(7-x)=2~. Solve ~\\log_3(x+2)+\\log_3(x-6)=2~ and explain the rejected value. Solve ~(\\log_4 x)^2+\\log_4 x-2=0~ and compare the two positive inputs.",
  examples,notes:[
    ["Restrictions","A positive argument is essential even when both sides look identical."],
    ["One term","Isolate the logarithm before raising its base to a power."],
    ["Product","Test each root of the resulting quadratic."],
    ["Quotient","Check numerator and denominator arguments before cancellation."],
    ["Substitution","A negative logarithm is allowed. Convert every real index back to an input."]
  ]
});
