import {advancedLessons} from "./public-advanced-lessons";
import type {P3LogarithmLawsModel} from "./public-p3-logarithm-laws-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3LogarithmLawsModel>();
const index="p3IndexLog",fraction="p3FractionLog",pair="p3LogPair",power="p3LogPower",domain="p3LogDomain";
const start=(...v:number[])=>[...v,0];


section("Read the question as an index",undefined,9,[1,2,4],
  "The logarithm ~\\log_b y~ asks which exponent on b gives y. Thus ~\\log_b y=x~ is equivalent to ~b^x=y~. For real logarithms the base satisfies ~b>0~, ~b\\ne1~, and the argument satisfies ~y>0~. The logarithm itself can be negative, zero or positive.",
  ["A reciprocal power","Find ~\\log_5(1/125)~. Since ~5^3=125~, the reciprocal is ~5^{-3}~. The logarithm is ~-3~. Its argument is still positive."]);
ask("Read the exponent","Evaluate ~\\log_2 8~.",
  index,start(3,0),3,"What power of 2 produces 8?",
  "Write ~2^x=8~. Multiplying three factors of 2 gives ~2^3=8~.",
  "Thus the required exponent, and hence the logarithm, is 3.");
ask("A small argument","Evaluate ~\\log_3(1/27)~.",
  index,start(-3,1),-3,"Recognise the reciprocal of a power.",
  "We have ~27=3^3~, so ~1/27=3^{-3}~.",
  "Therefore ~\\log_3(1/27)=-3~.");
ask("The fixed output","Evaluate ~\\log_{10}1~.",
  index,start(0,3),0,"Which power of 10 gives 1?",
  "The equation ~10^x=1~ is satisfied by ~x=0~.",
  "All other real exponents give a different value. The logarithm is zero.");
ask("A base below one","Find the exponent ~\\log_{1/3}9~.",
  index,start(-2,5),-2,"A negative power of one third gives a positive power of 3.",
  "Rewrite the equation as ~(1/3)^x=3^2~, so ~3^{-x}=3^2~.",
  "The exponents agree. Hence ~-x=2~ and ~x=-2~.");
ask("Permitted bases","Select every allowed real base b for ~\\log_b 7~.",
  index,start(1,5),"1/3|5","The argument and base have different restrictions.",
  "The argument 7 is positive. The base must be positive and different from 1.",
  "The values ~1/3~ and 5 work. Zero and ~-2~ are unsuitable, and ~1^x~ never gives 7.",
  ["−2","0","1/3","1","5"]);

section("Use roots for fractional exponents",undefined,10,[6,7,8,10],
  "For positive b the exponent ~m/n~ means taking the positive nth root of b and then raising it to m. A negative numerator takes the reciprocal. A logarithm can be a fraction even when its argument is an integer.",
  ["A base and argument built from 3","Find ~\\log_{27}9~. The cube root of 27 is 3, and squaring 3 gives 9. Thus ~27^{2/3}=9~ and the required exponent is ~2/3~."]);
ask("Half a step","Evaluate ~\\log_4 2~.",
  fraction,start(1,2,2),"1/2","Use a square root of the base.",
  "The positive square root of 4 is 2.",
  "So ~4^{1/2}=2~ and the logarithm is ~1/2~.");
ask("Three root steps","Evaluate ~\\log_9 27~.",
  fraction,start(3,3,2),"3/2","Start with the positive square root of 9.",
  "Since ~9^{1/2}=3~, raising that value to 3 gives 27.",
  "Thus ~9^{3/2}=27~ and the logarithm is ~3/2~.");
ask("A reciprocal after a cube root","Evaluate ~\\log_8(1/4)~.",
  fraction,start(-2,2,3),"-2/3","First reach 2 from the base 8.",
  "Taking a cube root gives ~8^{1/3}=2~. To obtain ~1/4~ use the exponent ~-2~ on 2.",
  "Hence ~8^{-2/3}=1/4~. The answer is ~-2/3~.");
ask("Recover the argument","If ~\\log_{16} y=-3/2~, find y.",
  fraction,start(-3,4,2),"1/64","Convert to an exponential statement.",
  "We need ~y=16^{-3/2}~. A square root gives 4.",
  "Taking the power ~-3~ gives ~4^{-3}=1/64~.");
ask("Recover the base","For a valid base b, ~\\log_b 16=2/3~. Find b.",
  fraction,start(2,4,3),64,"What positive number has square 16?",
  "The equation is ~b^{2/3}=16~. Since b is positive, its cube root is positive and equals 4.",
  "Cube to get ~b=4^3=64~. This is an allowed base.");

section("Combine products and quotients",undefined,11,[11,12,13,15],
  "For positive M and N and one valid base b, ~\\log_b M+\\log_b N=\\log_b(MN)~ and ~\\log_b M-\\log_b N=\\log_b(M/N)~. Write ~M=b^p~ and ~N=b^q~ to see the index laws behind the rules. There is no corresponding rule for a sum inside a logarithm.",
  ["Neither logarithm is needed alone","Find ~\\log_2 5+\\log_2(8/5)~. Both arguments are positive and the bases agree. Their product is 8, so the sum is ~\\log_2 8=3~."]);
ask("A product of powers","Evaluate ~\\log_2 8+\\log_2(1/4)~.",
  pair,start(3,2,-2,0),1,"Add the signed exponents.",
  "Since ~8=2^3~ and ~1/4=2^{-2}~, the sum is ~3+(-2)~.",
  "This gives 1. Equivalently, the product of the arguments is ~8/4=2~.");
ask("Subtract a negative","Evaluate ~\\log_3 9-\\log_3(1/3)~.",
  pair,start(2,3,-1,1),3,"The quotient divides by a fraction.",
  "Combine to obtain ~\\log_3(9/(1/3))=\\log_3 27~.",
  "The answer is 3. Written as exponents the subtraction is ~2-(-1)=3~.");
ask("Cancel an awkward factor","Evaluate ~\\log_5 75-\\log_5 3~ exactly.",
  pair,start(3,2,1,1),2,"Divide the arguments before evaluating.",
  "The quotient law gives ~\\log_5(75/3)=\\log_5 25~.",
  "Since ~5^2=25~, the difference is 2.");
ask("A product below one","Evaluate ~\\log_4(2/5)+\\log_4(5/8)~.",
  pair,start(1,4,-2,0),-1,"Simplify the product first.",
  "Multiplying the arguments gives ~(2/5)(5/8)=1/4~.",
  "Therefore the sum is ~\\log_4(1/4)=-1~.");
ask("Check a false rule","A pupil replaces ~\\log_2(4+4)~ by ~\\log_2 4+\\log_2 4~. Find the pupil’s value minus the correct value.",
  pair,start(2,2,2,0),1,"Compare a sum of arguments with a product of arguments.",
  "The correct value is ~\\log_2 8=3~. The proposed value is ~2+2=4~.",
  "The excess is ~4-3=1~. The proposed expression evaluates the logarithm of 16.");

section("Turn a multiple into a power",undefined,10,[16,17,19],
  "For ~M>0~ and real k, ~\\log_b(M^k)=k\\log_b M~. Use this to move coefficients inside before combining terms. Conversely, expand a product or quotient by taking account of every sign and power.",
  ["Move both coefficients inside","Evaluate ~2\\log_3 6-\\log_3 4~. The first term is ~\\log_3 36~. Combine the two as ~\\log_3(36/4)=\\log_3 9=2~."]);
ask("Multiply the exponent","Evaluate ~\\log_2(8^2)~ using the power law.",
  power,start(3,2,2),6,"The logarithm of 8 in this base is 3.",
  "The power law gives ~2\\log_2 8~.",
  "Since ~8=2^3~, this is ~2(3)=6~.");
ask("Negative outside multiplier","Evaluate ~-3\\log_4(1/4)~.",
  power,start(-1,4,-3),3,"Separate the negative signs.",
  "The logarithm is ~-1~ because ~4^{-1}=1/4~.",
  "Multiplication gives ~(-3)(-1)=3~. The combined argument is ~(1/4)^{-3}=64~.");
ask("Expand a quotient","For positive x and y write ~\\log_3(x^2/y^3)~ as ~A\\log_3 x+B\\log_3 y~. Give A and B.",
  power,start(2,3,-3),[2,-3],"Apply the quotient rule before the power rule.",
  "Separate into ~\\log_3(x^2)-\\log_3(y^3)~.",
  "Bring the powers down to get ~2\\log_3 x-3\\log_3 y~. Hence ~A=2~ and ~B=-3~.","ordered");
ask("A square root in the denominator","For positive p and q with ~\\log_2 p=3~ and ~\\log_2 q=2~, find ~\\log_2(p/\\sqrt q)~.",
  power,start(2,2,1),2,"A square root contributes a factor of one half.",
  "Expand to ~\\log_2 p-\\frac12\\log_2 q~.",
  "Substitute the given values to obtain ~3-2/2=2~.");
ask("Compress three terms","Find M if ~\\log_3 M=2\\log_3 6+\\log_3 2-\\log_3 8~.",
  power,start(2,3,2),9,"The question asks for the argument, not the logarithm.",
  "First move the 2 inside, giving the argument ~6^2~. The complete expression is ~\\log_3(36\\cdot2/8)~.",
  "Thus ~\\log_3 M=\\log_3 9~. The equal logarithms have the same argument, so ~M=9~.");

section("Keep the original domain",undefined,13,[21,22,23,26],
  "Each original logarithm requires a strictly positive argument. Intersect those conditions before combining. A positive product or quotient can also arise from two negatives. Combining the terms never makes such inputs valid for the original expression.",
  ["A misleading extra interval","For ~\\log_2(x-2)+\\log_2(x+4)~ the original conditions are ~x>2~ and ~x>-4~. Keep ~x>2~. The product is also positive for ~x<-4~, but both original logarithms are then undefined."]);
ask("Intersect two conditions","Find the domain of ~\\log_2(x-1)+\\log_2(x+2)~.",
  domain,start(-3,0,0),"x > 1","Both arguments must be positive at the same input.",
  "Solve ~x-1>0~ and ~x+2>0~. These require ~x>1~ and ~x>-2~.",
  "Their intersection is ~x>1~. At ~x=-3~ the product is positive but neither argument is allowed.",
  ["x > −2","x ≥ 1","x > 1","x < −2 or x > 1"]);
ask("A bounded domain","For ~\\log_2(x+2)-\\log_2(3-x)~, enter the lower and upper limits of the open domain.",
  domain,start(0,1,1),[-2,3],"The second argument decreases as x increases.",
  "The first condition gives ~x>-2~. The second is ~3-x>0~, so ~x<3~.",
  "Thus ~-2<x<3~. Neither endpoint is included.","ordered");
ask("A quotient with two negatives","Select every listed input allowed in ~\\log_2(2x-2)-\\log_2(x-3)~.",
  domain,start(0,2,1),"4|5","Testing the quotient alone could accept two negative arguments.",
  "Require ~2x-2>0~ and ~x-3>0~. These reduce to ~x>1~ and ~x>3~.",
  "The domain is ~x>3~. Only 4 and 5 qualify. At zero both arguments are negative, and at 3 one is zero.",
  ["0","2","3","4","5"]);
ask("Two decreasing arguments","Find the domain of ~\\log_2(2-x)+\\log_2(-x-2)~.",
  domain,start(-3,3,0),"x < −2","Reversing the sign of x reverses the inequality.",
  "The two arguments are positive for ~x<2~ and ~x<-2~ respectively.",
  "The intersection is ~x<-2~. The input ~-2~ itself makes the second argument zero.",
  ["x > 2","x < −2","−2 < x < 2","x ≤ −2"]);
ask("Opposite arguments","How many real inputs allow both ~\\log_2(x-1)~ and ~\\log_2(1-x)~ to be evaluated?",
  domain,start(1,4,0),0,"Can the two opposite quantities both be positive?",
  "The first argument requires ~x>1~. The second requires ~x<1~.",
  "These conditions cannot hold together. At 1 both arguments vanish, so there are no real inputs.");
ask("Cancellation and domain","For which real x does ~\\log_2(x+1)-\\log_2(x+1)=0~ hold?",
  domain,start(-2,5,1),"x > −1","Even identical terms must be defined before subtraction.",
  "Both terms exist only if ~x+1>0~. On that domain they cancel exactly.",
  "Hence the equality holds for ~x>-1~. The simplified value zero does not extend the original domain.",
  ["All real x","x ≠ −1","x ≥ −1","x > −1"]);
ask("Square of a negative input","At ~x=-4~, evaluate ~\\log_2(x^2)~ and explain why ~2\\log_2 x~ cannot be used. Enter the value only.",
  power,start(2,2,2),4,"Square the input first.",
  "We have ~x^2=16~, so ~\\log_2(x^2)=4~.",
  "The argument of ~\\log_2 x~ would be negative. For non-zero real x the valid rewrite is ~2\\log_2|x|~.");

section("Check a result by reversing it",undefined,7,[28,29,30],
  "State the base and argument conditions. Combine terms in the same base and check the final value by raising that base to the exponent. Keep a restriction even if a factor cancels.",
  ["Reverse a combined logarithm","The value of ~\\log_2 12-\\log_2 3~ is ~\\log_2 4=2~. As a check, ~2^2=4=12/3~. Both original arguments are positive."]);
ask("Exit · a fractional index","Find ~\\log_{27}(1/9)~.",
  fraction,start(-2,3,3),"-2/3","Write 27 and the reciprocal using powers of 3.",
  "The positive cube root of 27 is 3. Raising 3 to ~-2~ gives ~1/9~.",
  "Therefore ~27^{-2/3}=1/9~ and the logarithm is ~-2/3~.");
ask("Exit · combine correctly","Evaluate ~2\\log_2 12-\\log_2 18~.",
  pair,start(2,2,-1,1),3,"Square 12 before using the quotient.",
  "The combined expression is ~\\log_2(144/18)=\\log_2 8~.",
  "Since ~2^3=8~, the value is 3.");
ask("Exit · a restricted product","For ~\\log_3(2x+6)+\\log_3(5-x)~, give the lower and upper limits of the open domain.",
  domain,start(2,1,0),[-3,5],"Impose positivity on both original linear expressions.",
  "From ~2x+6>0~ obtain ~x>-3~. From ~5-x>0~ obtain ~x<5~.",
  "Both hold exactly on ~-3<x<5~. At each end one logarithm has argument zero.","ordered");

export const p3LogarithmLawsDeck=assemble(advancedLessons.find(l=>l.id==="p3LogarithmLaws")!,groups,cards,{model:domain,seed:start(-4,0,0)},{
  hook:"Two negative arguments have a positive product. Why can their separate logarithms still have no real values?",
  objective:"Evaluate logarithms exactly, combine terms of one base and determine the full domain.",
  success:"I can translate logarithms into indices, justify the three laws and keep all original argument restrictions.",
  codes:"9709 P3 · 3.2 Logarithmic and exponential functions · Logarithm laws",
  homework:"Evaluate ~\\log_{125}(1/25)~. Find ~2\\log_5 15-\\log_5 9~. Combine ~\\log_2(x-4)-\\log_2(x+1)~ as a single logarithm, give its original domain and exhibit an input that would slip through a quotient-only test.",
  examples,notes:[
    ["Meaning","A logarithm gives the exponent needed to obtain a positive argument."],
    ["Base","A real base must be positive and different from one."],
    ["Product and quotient","Add or subtract logarithms only after checking their bases and arguments."],
    ["Power","For a positive argument the exponent can move outside as a multiplier."],
    ["Domain","Intersect the original conditions. A simplified expression may allow more inputs."]
  ]
});
