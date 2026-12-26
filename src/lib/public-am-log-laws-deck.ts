import {additionalLessons} from "./public-additional-lessons";
import type {AmLogLawModel} from "./public-am-log-laws-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLogLawModel>();
const walk="amIndexWalk",test="amLogCases",collect="amCollectLogs",solve="amCheckLogs";
const product=0,quotient=1,power=2;
const pair=(base:number,u:number,v:number,sub=0)=>[base||10,Number(!base),u,v,sub];
const terms=(base:number,c:number,p:number,q:number)=>[base||10,Number(!base),c,p,q];
const equation=(b:number,s:number,t:number,sub:number,n:number,x:number)=>[b,s,t,sub,n,x];

section("Why a product becomes a sum",undefined,9,[1,2,4],
  "A logarithm is an exponent. Use a common base b, positive and different from 1, and positive arguments throughout. Start with a familiar exponent rule and read it backwards.",
  ["Build the product law","Write ~u=b^p~ and ~v=b^q~. Then ~uv=b^p b^q=b^{p+q}~, so ~\\log_b(uv)=p+q=\\log_b u+\\log_b v~. For example, ~\\log_2 4+\\log_2 8=\\log_2 32=5~."]);
ask("Trace two exponent steps","If ~5^2\\times5^3=5^n~, find ~n~.",walk,[5,2,3,product],5,
  "Count all the factors of 5 in both groups.","There are two factors in the first group and three in the second.",
  "Multiplication gives five factors of 5, so ~n=2+3=5~.");
ask("Create a convenient power","Evaluate ~\\log_3 9+\\log_3 3~.",test,pair(3,9,3),3,
  "The bases match. Multiply the two arguments.","The expression becomes ~\\log_3(9\\times3)=\\log_3 27~.",
  "Since ~3^3=27~, the answer is 3. Separate evaluation gives ~2+1~, which agrees.");
ask("Natural logarithms count too","Which single logarithm equals ~\\ln 6+\\ln 5~?",test,pair(0,6,5),"~\\ln 30~",
  "Both logarithms have base e.","The product law gives ~\\ln 6+\\ln 5=\\ln(6\\times5)~.",
  "Thus the single logarithm is ~\\ln 30~. Adding the arguments would give a different result.",
  ["~\\ln 11~","~\\ln 30~","~\\ln(6/5)~","~2\\ln 11~"]);
ask("One example can mislead","A claim says ~\\log_2 u+\\log_2 v=\\log_2(u+v)~ for all positive inputs. Select every pair ~(u,v)~ that disproves it.",test,pair(2,2,2),"~(1,3)~|~(2,4)~|~(3,3)~",
  "Compare the product with the sum. Start at (2, 2) and change one input.","At ~(2,2)~ both the sum and product are 4, so this one pair hides the error. At ~(1,3)~ the product is 3 and the sum is 4.",
  "At ~(2,4)~ the results are 8 and 6. At ~(3,3)~ they are 9 and 6. All three mismatches are counterexamples.",
  ["~(2,2)~","~(1,3)~","~(2,4)~","~(3,3)~"]);
ask("Make a hundred","Without a calculator, find ~\\lg 4+\\lg 25~. Here ~\\lg~ is the common logarithm.",test,pair(10,4,25),2,
  "Look for a power of 10 after multiplying.","The result is ~\\lg(4\\times25)=\\lg 100~.",
  "The answer is 2 because ~10^2=100~.");

section("Keep division in order",undefined,9,[6,7,9],
  "Subtracting logarithms of the same base gives the logarithm of a quotient. The first argument goes in the numerator. Changing the order changes the sign of the result.",
  ["Build the quotient law","With ~u=b^p~ and ~v=b^q~, division gives ~u/v=b^{p-q}~. Thus ~\\log_b(u/v)=\\log_b u-\\log_b v~. For example, ~\\log_2 40-\\log_2 5=\\log_2 8=3~."]);
ask("A negative starting exponent","Write ~3^{-1}/3^2=3^n~. Find ~n~.",walk,[3,-1,2,quotient],-3,
  "Start at −1 on the exponent line and subtract 2.","The quotient rule for powers gives ~n=-1-2=-3~.",
  "Check directly. Dividing one third by 9 gives ~1/27=3^{-3}~.");
ask("Cancel a common factor","Find ~\\log_5 75-\\log_5 3~ exactly.",test,pair(5,75,3,1),2,
  "You can divide the arguments before evaluating either logarithm.","Combine the logs to get ~\\log_5(75/3)=\\log_5 25~.",
  "The result is 2 because ~5^2=25~.");
ask("A quotient below one","Evaluate ~\\lg 2-\\lg 20~.",test,pair(10,2,20,1),-1,
  "Keep 2 in the numerator. Expect a negative answer.","The quotient is ~2/20=1/10~.",
  "We get ~\\lg(1/10)=-1~ since ~10^{-1}=1/10~.");
ask("Repair the shortcut","A student replaces ~\\ln 12-\\ln 3~ by ~\\ln 9~. Which expression is correct?",test,pair(0,12,3,1),"~\\ln 4~",
  "Subtraction outside the logarithm corresponds to division inside.","The original expression is ~\\ln(12/3)~.",
  "This simplifies to ~\\ln 4~. In the experiment compare it with the shortcut using ~12-3~.",
  ["~\\ln 9~","~\\ln(1/4)~","~\\ln 4~","~\\ln 36~"]);
ask("Equal arguments","Calculate ~\\log_7(1/2)-\\log_7(1/2)~.",test,pair(7,0.5,0.5,1),0,
  "The quotient of two identical positive numbers is 1.","Combining gives ~\\log_7((1/2)/(1/2))=\\log_7 1~.",
  "The answer is 0. Subtracting the arguments instead would produce the undefined expression ~\\log_7 0~.");

section("Move a coefficient into a power",undefined,10,[11,12,14,15],
  "Multiplication by a coefficient outside the logarithm raises its argument to a power. Preserve the original domain, especially for even powers.",
  ["Build the power law","Take ~u=b^p>0~. For a real number ~r~, ~u^r=(b^p)^r=b^{pr}~. Reading off the exponent gives ~\\log_b(u^r)=pr=r\\log_b u~. For example, ~3\\log_2 4=\\log_2(4^3)=6~."]);
ask("Raise a power to a power","If ~(2^3)^{-2}=2^n~, find ~n~.",walk,[2,3,-2,power],-6,
  "Use the product of the two exponents.","The exponent is ~3\\times(-2)=-6~.",
  "Indeed ~8^{-2}=1/64=2^{-6}~.");
ask("A half outside","Evaluate ~\\tfrac12\\log_5 25~ by moving the coefficient inside.",walk,[5,2,0.5,power],1,
  "A power of one half gives a square root.","The expression equals ~\\log_5(25^{1/2})=\\log_5 5~.",
  "The result is 1. Halving the argument would give ~25/2~, which is different from its square root.");
ask("A reciprocal inside","Evaluate ~\\log_2\\big((1/8)^2\\big)~.",walk,[2,-3,2,power],-6,
  "Write one eighth as a negative power of 2.","We have ~1/8=2^{-3}~, so its square is ~2^{-6}~.",
  "The logarithm is −6. Equivalently, take ~2\\log_2(1/8)=2(-3)~.");
ask("Expand a root and a square","For ~x,y>0~, expand ~\\log_3(\\sqrt{x}/y^2)~.",collect,terms(3,0,0.5,-2),"~\\tfrac12\\log_3 x-2\\log_3 y~",
  "The denominator gives a subtraction. The square root gives an exponent of one half.","The quotient law gives ~\\log_3(x^{1/2})-\\log_3(y^2)~.",
  "Apply the power law to both terms to get ~\\tfrac12\\log_3 x-2\\log_3 y~.",
  ["~2\\log_3 x-2\\log_3 y~","~\\tfrac12\\log_3 x+2\\log_3 y~","~\\tfrac12\\log_3 x-2\\log_3 y~","~\\tfrac12\\log_3 x-\\log_3 y~"]);
ask("A lost restriction","At ~x=-3~, compare ~\\log_3(x^2)~ with ~2\\log_3 x~. Which statement is true?",solve,equation(3,0,0,0,2,-3),"Only the first is defined.",
  "Test the arguments before applying a law. The model writes twice the log as two identical logs.","The first expression gives ~\\log_3 9=2~. In the second, ~\\log_3(-3)~ has no real value.",
  "Only the first is defined. The equality ~\\log_3(x^2)=2\\log_3 x~ needs ~x>0~.",
  ["Both equal 2.","Both equal −2.","Only the first is defined.","Neither is defined."]);
section("Expand and collect",undefined,12,[16,18,19,21],
  "Assume x and y are positive. Express a constant as the logarithm of a power of the chosen base. Read positive powers in the numerator and negative powers in the denominator.",
  ["Give the constant a base","To combine ~1+\\log_2 x-2\\log_2 y~, use ~1=\\log_2 2~. The positive terms give ~\\log_2(2x)~. The subtracted term is ~\\log_2(y^2)~, so the single logarithm is ~\\log_2(2x/y^2)~."]);
ask("Read the powers","Expand ~\\lg(100x^3/y^2)~ for ~x,y>0~ as ~a+b\\lg x+c\\lg y~. Enter ~a,b,c~ in order.",collect,terms(10,2,3,-2),[2,3,-2],
  "Evaluate the common logarithm of 100. Keep the sign attached to the denominator term.","Separate the product and quotient to get ~\\lg 100+\\lg(x^3)-\\lg(y^2)~.",
  "This gives ~2+3\\lg x-2\\lg y~. The coefficients in order are 2, 3 and −2.","ordered");
ask("Condense a difference","Write ~2\\ln x-\\tfrac12\\ln y~ as a single logarithm for ~x,y>0~.",collect,terms(0,0,2,-0.5),"~\\ln(x^2/\\sqrt y)~",
  "Move both coefficients to exponents first.","The expression becomes ~\\ln(x^2)-\\ln(y^{1/2})~.",
  "The quotient law gives ~\\ln(x^2/\\sqrt y)~.",
  ["~\\ln(2x/\\sqrt y)~","~\\ln(x^2/\\sqrt y)~","~\\ln(x^2\\sqrt y)~","~\\ln(x^2/y^2)~"]);
ask("A constant and two letters","For ~x,y>0~, write ~3+2\\lg x-\\lg y~ as a single common logarithm.",collect,terms(10,3,2,-1),"~\\lg(1000x^2/y)~",
  "What power of 10 has common logarithm 3?","Use ~3=\\lg 1000~ and ~2\\lg x=\\lg(x^2)~.",
  "Multiply the numerator factors and divide by y to get ~\\lg(1000x^2/y)~.",
  ["~\\lg(3x^2/y)~","~\\lg(1000x^2y)~","~\\lg(1000x^2/y)~","~\\lg(1000x/y^2)~"]);
ask("Collect like terms first","For ~x,y>0~, simplify ~\\log_4 x+2\\log_4 y-\\tfrac32\\log_4 x~ to one logarithm.",collect,terms(4,0,-0.5,2),"~\\log_4(y^2/\\sqrt x)~",
  "Find the net coefficient of the logarithm of x before combining.","The coefficient is ~1-3/2=-1/2~, leaving ~2\\log_4 y-\\tfrac12\\log_4 x~.",
  "The positive term gives ~y^2~ in the numerator, and the negative term gives ~\\sqrt x~ in the denominator.",
  ["~\\log_4(y^2\\sqrt x)~","~\\log_4(\\sqrt x/y^2)~","~\\log_4(y^2/x)~","~\\log_4(y^2/\\sqrt x)~"]);
ask("A check by substitution","Evaluate ~-2+\\lg x+2\\lg y~ at ~x=4~, ~y=5~ without rounding any logarithms.",collect,terms(10,-2,1,2),0,
  "Write −2 as the logarithm of one hundredth.","Use ~-2=-\\lg 100~. The combined expression is ~\\lg(xy^2/100)~.",
  "Substituting gives ~\\lg(4\\times25/100)=\\lg 1=0~.");
ask("Keep track of each base","A student claims ~\\log_4 4-\\log_2 8=\\log_2(4/8)~. The model shows the proposed shortcut. Find the value of the original difference.",walk,[2,2,3,quotient],-2,
  "Check the base of each logarithm before applying a law.","Since ~4^1=4~ and ~2^3=8~, the original logarithms are 1 and 3. Their difference is ~1-3=-2~.",
  "The model gives ~\\log_2(4/8)=-1~. This shortcut changes the first base, so it gives the wrong value.");
ask("Two roads to a single log","Select every expression equal to ~2\\ln x+\\ln y~ for all ~x,y>0~.",collect,terms(0,0,2,1),"~\\ln(x^2y)~|~\\ln x+\\ln(xy)~",
  "Try expanding each proposed expression with the product law.","Move the coefficient to a power to get ~\\ln(x^2y)~. Alternatively, split ~2\\ln x~ into two terms.",
  "Combining one of them with ~\\ln y~ gives ~\\ln x+\\ln(xy)~. Both forms work.",
  ["~\\ln(x^2y)~","~\\ln(2xy)~","~\\ln x+\\ln(xy)~","~\\ln(x^2+y)~"]);

section("Solve and check the domain",undefined,12,[23,24,26,27],
  "List the restrictions on every original argument. Combine the logs, convert to powers and test any candidate in the original domain. A positive product can come from two negative numbers.",
  ["Keep the two conditions","For ~\\log_2(x+1)+\\log_2(x-2)=2~, require ~x>2~. Combining gives ~(x+1)(x-2)=4~, so ~x^2-x-6=0~. The roots are 3 and −2. Only 3 works, giving ~\\log_2 4+\\log_2 1=2~."]);
ask("One root survives","Solve ~\\log_2 x+\\log_2(x+2)=3~ over the real numbers.",solve,equation(2,0,2,0,3,0),2,
  "Both arguments must be positive. After combining, compare the product with 8.","Require ~x>0~. The equation gives ~x(x+2)=8~, so ~(x+4)(x-2)=0~.",
  "Reject −4 because both arguments would be negative. The valid root is 2. Indeed ~\\log_2 2+\\log_2 4=1+2=3~.");
ask("Solve a difference","Solve ~\\log_3(x+6)-\\log_3 x=1~.",solve,equation(3,6,0,1,1,1),3,
  "Write a quotient in the original order. The argument x must be positive.","With ~x>0~, combine and convert to obtain ~(x+6)/x=3~. Hence ~x+6=3x~.",
  "The solution is ~x=3~. The original arguments are 9 and 3, whose quotient is 3.");
ask("A repeated logarithm","Solve ~2\\lg(x-2)=2~. The experiment shows the left side as two identical terms.",solve,equation(10,-2,-2,0,2,2),12,
  "Divide the whole equation by 2 before converting to a power.","The domain is ~x>2~. Dividing gives ~\\lg(x-2)=1~, so ~x-2=10~.",
  "Thus ~x=12~. Squaring the argument first can also give −8 as a candidate, but that input is excluded.");
ask("Spot a false solution","For ~\\log_2(x-1)+\\log_2(x-3)=3~, the combined equation has roots −1 and 5. Select every valid solution of the original equation.",solve,equation(2,-1,-3,0,3,-1),"~5~",
  "Try −1 in the two arguments separately. What happens even though their product is 8?","The original domain is ~x>3~. At −1 the arguments are −2 and −4, so both logarithms are undefined.",
  "At 5 the arguments are 4 and 2. Their logarithms add to 3, so 5 is the only solution.",
  ["~-1~","~5~","Neither candidate"]);
ask("A quotient that cannot work","How many real solutions satisfy ~\\log_2(x+4)-\\log_2(x+2)=-1~?",solve,equation(2,4,2,1,-1,-6),0,
  "Within the allowed domain, is the numerator of the quotient larger or smaller than the denominator?","Both arguments must be positive, requiring ~x>-2~. But ~(x+4)/(x+2)=1/2~ gives ~2x+8=x+2~, hence ~x=-6~.",
  "This input fails both restrictions. The quotient is greater than 1 everywhere in the domain, so there are no real solutions.");

section("Exit check",undefined,8,[28,29,30],
  "Give a reason for each law you use. Check the base, the sign of every coefficient and the domain of any equation. Test the result without rounding too early.",
  ["Before you combine","For ~\\log_2 8+\\log_3 9~, the two bases differ. Evaluate each term directly. The result is ~3+2=5~. The product law requires the same base for both logarithms."]);
ask("Exit · a negative value","Find ~\\log_4 6-\\log_4 24~ exactly.",test,pair(4,6,24,1),-1,
  "Simplify the quotient before evaluating the logarithm.","We obtain ~\\log_4(6/24)=\\log_4(1/4)~.",
  "Since ~4^{-1}=1/4~, the value is −1.");
ask("Exit · the natural base","For ~x,y>0~, write ~2+\\ln x-3\\ln y~ as one natural logarithm.",collect,terms(0,2,1,-3),"~\\ln(e^2x/y^3)~",
  "The constant must be expressed using base e.","Write ~2=\\ln(e^2)~ and ~3\\ln y=\\ln(y^3)~.",
  "The result is ~\\ln(e^2x/y^3)~.",
  ["~\\ln(2x/y^3)~","~\\ln(e^2x/y^3)~","~\\ln(e^2xy^3)~","~\\ln(100x/y^3)~"]);
ask("Exit · keep the original inputs","Solve ~\\log_3(x+5)-\\log_3(x-3)=1~.",solve,equation(3,5,-3,1,1,3),7,
  "The second argument requires x to exceed 3.","The quotient equation is ~(x+5)/(x-3)=3~. This gives ~x+5=3x-9~, so ~2x=14~.",
  "The solution 7 is allowed. The arguments are 12 and 4 and their quotient is 3.");

export const amLogLawsDeck=assemble(additionalLessons[9],groups,cards,{model:walk,seed:[2,2,3,product]},{
  hook:"Can two logarithms add to a whole number even when neither term is an integer?",
  objective:"Derive the product, quotient and power laws from exponents, rewrite logarithmic expressions and check solutions against the original domain.",
  success:"I can explain the common-base condition, test an incorrect shortcut and reject a candidate that makes any argument an invalid input.",
  codes:"0606 · 6.2 · Laws of logarithms",
  homework:"Find two different pairs of positive numbers whose common logarithms add to 3. Then design a logarithmic equation with two algebraic roots but exactly one valid input. Explain the rejection.",
  examples,notes:[
    ["Conditions","Use the same base ~b>0~, ~b\\ne1~, and positive arguments ~u,v~. The symbol ~\\lg~ uses base 10 and ~\\ln~ uses base e."],
    ["Product","~\\log_b u+\\log_b v=\\log_b(uv)~ because multiplying powers of the same base adds their exponents."],
    ["Quotient","~\\log_b u-\\log_b v=\\log_b(u/v)~. Keep the order of the original terms."],
    ["Power","~r\\log_b u=\\log_b(u^r)~. A negative coefficient gives a reciprocal and a half gives a square root."],
    ["Solve","Record the original domain before combining. Rewrite ~\\log_b U=n~ as ~U=b^n~. Check each candidate in the original equation."]
  ]
});
