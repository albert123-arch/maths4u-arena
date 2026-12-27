import {advancedLessons} from "./public-advanced-lessons";
import type {P1BinomialModel} from "./public-p1-binomial-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1BinomialModel>();
const ways="p1ChoiceRow",sign="p1SignedBinomial",degree="p1DegreeSteps",sub="p1CompoundExpansion",audit="p1ValueAudit";
const start=(...v:number[])=>[...v,0];


section("Build the row from bracket choices",undefined,9,[1,2,4],
  "For a positive integer n, write ~(a+b)^n~ as n identical brackets. Choosing b from r brackets leaves ~n-r~ choices of a. The number of ways to choose those positions is ~\\binom nr=\\dfrac{n!}{r!(n-r)!}~, also written ~{}^nC_r~. Here ~n!=n(n-1)\\cdots1~ and ~0!=1~. Read Pascal’s triangle from row zero.",
  ["Where the three comes from","For ~(a+b)^3~ the products with exactly one b are ~baa,aba,aab~. Each becomes ~a^2b~. The row ~1,3,3,1~ gives ~a^3+3a^2b+3ab^2+b^3~. The powers in each term add to three."]);
ask("Choose two of six brackets","How many products contributing to ~a^4b^2~ appear before like terms are collected in ~(a+b)^6~?",
  ways,start(2,6,0),15,"Choose the two positions supplying b. Swapping these two positions within the chosen set creates no new product.",
  "The number of choices is ~\\binom62=6!/(2!4!)~.",
  "Cancelling ~4!~ leaves ~6(5)/(2\\cdot1)=15~. Each choice contributes the same monomial.");
ask("Count with factorials","Evaluate ~\\dfrac{7!}{3!4!}~ and identify the number of ways to select three b entries from seven brackets. Enter the common value.",
  ways,start(3,7,0),35,"Cancel the factor common to numerator and denominator before multiplying.",
  "The quotient is ~\\binom73~. Cancelling ~4!~ gives ~7\\cdot6\\cdot5/(3\\cdot2\\cdot1)~.",
  "The value is ~210/6=35~. The other four brackets all supply a.");
ask("A boundary choice","In ~(a+b)^5~, what is the coefficient of ~a^5~?",
  ways,start(0,5,0),1,"Exactly how many brackets supply b in this term?",
  "Every bracket must supply a. There is just one way to make this selection.",
  "The formula gives ~\\binom50=5!/(0!5!)=1~ since ~0!=1~.");
ask("Count the correct letter","Find the coefficient of ~p^3q^5~ in ~(p+q)^8~.",
  ways,start(5,8,0),56,"The row number is the total number of brackets. The column counts choices of q.",
  "The term needs five choices of q and three choices of p. It has coefficient ~\\binom85=8!/(5!3!)~.",
  "Cancel ~5!~ and compute ~8\\cdot7\\cdot6/(3\\cdot2\\cdot1)=56~.");
ask("Read the complete fourth power","Which expression equals ~(p+q)^4~?",
  ways,start(2,4,0),"~p^4+4p^3q+6p^2q^2+4pq^3+q^4~","Move across row four. Pair each count with falling powers of p and rising powers of q.",
  "Choosing q from zero through four brackets gives counts 1, 4, 6, 4 and 1. Each monomial has total degree four.",
  "The expansion is ~p^4+4p^3q+6p^2q^2+4pq^3+q^4~. Both end terms occur once.",
  ["~p^4+q^4~","~p^4+4p^3q+6p^2q^2+4pq^3+q^4~","~p^4+4p^3q+4p^2q^2+4pq^3+q^4~","~p^4+3p^3q+3pq^3+q^4~"]);

section("Raise both complete entries to their powers",undefined,10,[6,7,9,10],
  "For ~0\\le r\\le n~, the term made by choosing the second entry B exactly r times in ~(A+B)^n~ is ~\\binom nr A^{n-r}B^r~. Start with ~r=0~ and read across. Keep negative numbers and numerical factors inside their powers. An odd power of a negative number stays negative.",
  ["A negative second entry","In ~(2-3x)^3~ take ~A=2~ and ~B=-3x~. The products are ~8~, ~3(2^2)(-3x)~, ~3(2)(-3x)^2~ and ~(-3x)^3~. Collecting gives ~8-36x+54x^2-27x^3~."]);
ask("Start with the constant term","Give the coefficients of ~1,x,x^2~ in ~(2-x)^4~, in that order.",
  sign,start(1,1,0),[16,-32,24],"Begin with four copies of 2. Replace one copy at a time by the whole entry ~-x~.",
  "The constant term is ~2^4=16~. Choosing one ~-x~ contributes ~4(2^3)(-x)=-32x~.",
  "Choosing two gives ~6(2^2)(-x)^2=24x^2~. The first three coefficients are 16, −32 and 24.","ordered");
ask("Expand every term of a cube","Expand ~(3+2x)^3~. Enter all four coefficients in ascending powers of x, starting with the constant.",
  sign,start(2,2,0),[27,54,36,8],"Use the counts 1, 3, 3, 1 and include the powers of 2 in the second entry.",
  "The first two terms are ~3^3=27~ and ~3(3^2)(2x)=54x~.",
  "The remaining terms are ~3(3)(2x)^2=36x^2~ and ~(2x)^3=8x^3~. The complete expansion is ~27+54x+36x^2+8x^3~.","ordered");
ask("A negative cubic contribution","Find the coefficient of ~x^3~ in ~(1-2x)^5~.",
  sign,start(3,3,0),-80,"The power three applies to the sign, the 2 and the variable.",
  "Three choices of ~-2x~ give ~\\binom53(1)^2(-2x)^3~.",
  "The count is 10 and ~(-2)^3=-8~. Hence the term is ~-80x^3~ and its coefficient is ~-80~.");
ask("The first entry carries the minus sign","In ~(-2+x)^3~, find the constant term and then the coefficient of ~x^2~.",
  sign,start(2,4,0),[-8,-6],"Count the remaining negative first entries for each term.",
  "The constant uses three copies of ~-2~, so its value is ~(-2)^3=-8~.",
  "The quadratic term uses one negative first entry. It is ~\\binom32(-2)x^2=-6x^2~. Enter −8, −6.","ordered");
ask("Neighbouring terms with opposite signs","Find the coefficients of ~x^2~ and ~x^3~ respectively in ~(2-3x)^4~.",
  sign,start(2,5,0),[216,-216],"Take the two powers separately and compare the two sign patterns.",
  "For the quadratic term the coefficient is ~\\binom42 2^2(-3)^2=6(4)(9)=216~.",
  "For the cubic term it is ~\\binom43 2(-3)^3=4(2)(-27)=-216~. The ordered pair is 216, −216.","ordered");

section("Distinguish term position and degree",undefined,10,[11,13,15],
  "The index r counts how often the second entry is chosen. For ~B=bx^m~, the factor ~B^r~ contributes ~b^r x^{mr}~. If the first entry also contains a variable, track its power as well. In particular, the first three non-zero terms need not stop at degree two.",
  ["Follow the inside power","For ~(2+x^3)^3~, expansion gives ~8+12x^3+6x^6+x^9~. The second term has degree three and the third term has degree six. No term has degree two."]);
ask("A jump of two degrees","Write the third non-zero term of ~(1+2x^2)^4~ in ascending powers as ~cx^m~. Enter c and then m.",
  degree,start(2,1,1),[24,4],"The third term uses two choices of the second entry.",
  "Set ~r=2~. The contribution is ~\\binom42(1)^2(2x^2)^2=6(4x^4)~.",
  "It is ~24x^4~, so ~c=24~ and ~m=4~. The powers begin 0, 2, 4.","ordered");
ask("Which degrees occur?","Select all powers of x that appear with non-zero coefficients in ~(3-x^3)^3~.",
  degree,start(1,2,1),"~x^0~|~x^3~|~x^6~|~x^9~","The exponent is three times the number of choices of the second entry.",
  "For ~r=0,1,2,3~, the degrees are 0, 3, 6 and 9.",
  "Expanding gives ~27-27x^3+9x^6-x^9~. All four are present and the coefficient of ~x^2~ is zero.",
  ["~x^0~","~x^2~","~x^3~","~x^6~","~x^9~"]);
ask("Two different letters","Find the coefficient of ~xy^3~ in ~(2x-3y)^4~.",
  degree,start(3,3,0),-216,"Keep one choice of the first entry and three of the second.",
  "The required product is ~\\binom43(2x)(-3y)^3~. Its powers are exactly x and ~y^3~.",
  "The numerical factor is ~4(2)(-27)=-216~.");
ask("Powers on both entries","In ~(x^2+2y^3)^3~, write the term containing ~y^6~ as ~cx^m y^6~. Find c and then m.",
  degree,start(2,4,1),[12,2],"The exponent of y determines the number of second entries.",
  "Two copies of ~2y^3~ contribute ~4y^6~. The other bracket contributes ~x^2~.",
  "There are ~\\binom32=3~ choices. The term is ~12x^2y^6~, so the pair is 12, 2.","ordered");
ask("A fractional entry","Find the exact coefficient of ~x^3~ in ~(1-x/2)^5~.",
  degree,start(3,5,0),"-5/4","The denominator is cubed together with the numerator.",
  "Using three copies of ~-x/2~ gives ~\\binom53(-x/2)^3=10(-x^3/8)~.",
  "The coefficient is ~-10/8=-5/4~. The negative sign remains because the power is odd.");

section("Substitute and collect every contribution",undefined,12,[16,18,19,20],
  "When a whole polynomial replaces a letter, expand in that letter first. For ~u=x+cx^2~, the lowest power in ~u^r=x^r(1+cx)^r~ is r. To find the coefficient of ~x^m~, inspect all contributions with ~r\\le m~. The terms of one degree can come from several different powers of u.",
  ["Two routes to the same power","For ~(1+x+2x^2)^3~, let ~u=x+2x^2~. In ~1+3u+3u^2+u^3~, the term ~3u~ contributes ~6x^2~ and ~3u^2~ contributes ~3x^2~. Higher powers start at degree three. The coefficient of ~x^2~ is 9."]);
ask("Collect a linear and a squared contribution","Find the coefficient of ~x^2~ in ~(1+x+x^2)^4~.",
  sub,start(2,1,0),10,"Use ~u=x+x^2~. Follow the linear and quadratic powers of u separately.",
  "The relevant part of ~(1+u)^4~ is ~1+4u+6u^2~. The term ~4u~ contributes ~4x^2~ and ~6u^2~ contributes ~6x^2~.",
  "The remaining powers start at degree three or above. The required coefficient is ~4+6=10~.");
ask("Collect with a negative inner term","Find the coefficient of ~x^2~ in ~(1+2x-2x^2)^3~.",
  sub,start(2,2,0),6,"Use ~u=x-x^2~ and keep the factor of 2 outside u.",
  "In ~(1+2u)^3=1+6u+12u^2+8u^3~, the term ~6u~ contributes ~-6x^2~.",
  "The term ~12u^2~ contributes ~12x^2~. The cubic begins at degree three, so the answer is ~-6+12=6~.");
ask("A hidden cubic from a square","Find the coefficient of ~x^3~ in ~(2-x-x^2)^3~.",
  sub,start(3,3,1),11,"Use ~u=x+x^2~. Cutting after the square misses one cubic contribution.",
  "The outer expansion is ~8-12u+6u^2-u^3~. Since ~u^2=x^2+2x^3+x^4~, its contribution at degree three is ~6(2)=12~.",
  "The term ~-u^3~ contributes ~-1~ at degree three. Combining gives ~12-1=11~. The linear term has degree at most two.");
ask("When the inner signs oppose","Find the coefficient of ~x^3~ in ~(1+x-x^2)^5~.",
  sub,start(3,4,0),-10,"Use ~u=x-x^2~. Identify the sign of the cross term in its square.",
  "The relevant contributions are ~10u^2~ and ~10u^3~. The first gives ~10(-2x^3)=-20x^3~ because ~u^2=x^2-2x^3+x^4~.",
  "The lowest term of ~10u^3~ is ~10x^3~. The combined coefficient is ~-20+10=-10~.");
ask("Three routes to degree four","Calculate the coefficient of ~x^4~ in ~(2+x+x^2)^4~.",
  sub,start(4,5,1),49,"First expand in ~u=x+x^2~. Inspect the square, cube and fourth power.",
  "The outer row gives ~16+32u+24u^2+8u^3+u^4~. The coefficients of ~x^4~ in ~u^2,u^3,u^4~ are respectively 1, 3 and 1.",
  "Thus the contributions are 24, ~8(3)=24~ and 1. The total is ~24+24+1=49~.");

section("Check the expansion by substitution",undefined,13,[21,24,26,27],
  "Compare the original bracket with its proposed expansion at simple inputs. At ~x=0~ only the constant survives. At ~x=1~ every power has value one. At ~x=-1~ the odd powers change sign. A mismatch proves an error. Agreement at just one point does not establish a polynomial identity.",
  ["One successful check can conceal an error","A proposed expansion for ~(1+x)^3~ is ~1+2x+4x^2+x^3~. At 1 it gives 8, the correct value. At −1 it gives 2 instead of 0. The true expansion is ~1+3x+3x^2+x^3~."]);
ask("A sign slip survives the zero test","A proposed expansion of ~(2-x)^4~ is ~16+32x+24x^2-8x^3+x^4~. At ~x=1~, find the proposed value minus the actual value.",
  audit,start(0,1,1),64,"Check which sign differs. A test at zero cannot detect that change.",
  "At 1 the proposed value is ~16+32+24-8+1=65~. Direct substitution gives ~(2-1)^4=1~.",
  "The difference is ~65-1=64~. Replacing ~+32x~ by ~-32x~ removes exactly 64 at this input.");
ask("Repair a missing factor","A row for ~(1+2x)^4~ reads ~1,8,12,32,16~ in ascending powers of x. Only the coefficient of ~x^2~ is wrong. What should replace 12?",
  audit,start(2,2,1),24,"Test the expression at 1 and subtract the four known coefficients.",
  "The whole bracket at 1 gives ~3^4=81~. The known coefficients add to ~1+8+32+16=57~.",
  "The missing coefficient is ~81-57=24~. Direct expansion agrees with ~\\binom42 2^2=24~.");
ask("Use zero to recover the first entry","A proposed row for ~(3-x)^3~ starts ~3,-27,9,-1~. By how much must the first number increase?",
  audit,start(0,3,1),24,"At zero, every term containing x vanishes.",
  "Setting ~x=0~ gives ~3^3=27~. The row currently gives 3.",
  "The required increase is ~27-3=24~. The other terms cannot affect this check.");
ask("A final term has disappeared","A student expands ~(1-x)^5~ correctly through degree four and omits the degree-five term. At ~x=-1~, give the incomplete value and then the exact value.",
  audit,start(-2,4,1),[31,32],"The missing term is ~-x^5~. Evaluate its sign at the test input.",
  "The exact value is ~(1-(-1))^5=2^5=32~. The omitted term equals ~-(-1)^5=1~.",
  "Removing that contribution leaves ~32-1=31~. The values in order are 31, 32.","ordered");
ask("Choose a useful diagnostic input","The proposed row for ~(2+x)^3~ is ~8,12,12,1~ in ascending powers. Which of the inputs below reveal an error? Select every one.",
  audit,start(0,5,1),"~-1~|~1~|~2~","Subtract the correct expansion from the proposed one.",
  "The correct row is ~8,12,6,1~. The discrepancy is ~6x^2~.",
  "This vanishes only at zero. At ~-1,1,2~ it equals 6, 6 and 24 respectively. All three reveal the error.",["~-1~","~0~","~1~","~2~"]);
ask("Keep track of the omitted power","For ~(1-2x^2)^3~, keep only terms of degree at most four. At ~x=1/2~, find the truncated value minus the exact value.",
  audit,start(1,6,1),"1/8","Write the exact final term. Subtracting the full polynomial reverses the sign of the missing term.",
  "The full expansion is ~1-6x^2+12x^4-8x^6~. Truncating after degree four removes ~-8x^6~.",
  "The truncated value exceeds the exact value by ~8(1/2)^6=8/64=1/8~. Direct evaluation gives ~1/4-1/8=1/8~.");
ask("Move the origin","Expand ~(1+x)^3~ in powers of ~u=x-1~. Give the constant and linear coefficients in u, in that order.",
  audit,start(0,5,0),[8,12],"Express x in terms of u before expanding. Use the model variable for the new input.",
  "Since ~x=1+u~, the bracket is ~2+u~. Its cube is ~8+12u+6u^2+u^3~.",
  "The constant is 8 and the coefficient of u is 12. Setting ~u=0~ corresponds to ~x=1~, where the original expression equals 8.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Count bracket choices, raise complete entries to the indicated powers and collect all sources of the target degree. Use a numerical input to check the result.",
  ["A compact check","The row for ~(1-3x)^2~ is ~1,-6,9~. At ~x=-1~ the expanded value is ~1+6+9=16~, equal to ~(1+3)^2~."]);
ask("One complete power","Find the coefficient of ~x^2~ in ~(2+x)^5~.",
  sign,start(2,6,0),80,"Count the two x entries and the remaining three copies of 2.",
  "The index is 2, giving ~\\binom52 2^3x^2~.",
  "There are 10 choices and the numerical factor is 8. The coefficient is ~10(8)=80~.");
ask("A fraction at the front","Give the constant and linear coefficients of ~(1/2+3x)^4~, in that order.",
  degree,start(1,6,0),["1/16","3/2"],"Count how many factors of one half are left in each term.",
  "The constant is ~(1/2)^4=1/16~. The linear term is ~4(1/2)^3(3x)~.",
  "Its coefficient is ~12/8=3/2~. The pair is ~1/16,3/2~.","ordered");
ask("Collect the cubic after substitution","Find the coefficient of ~x^3~ in ~(1+x+x^2)^4~.",
  sub,start(3,1,0),16,"Let ~u=x+x^2~. The required contributions come from the square and cube of u.",
  "The outer terms ~6u^2~ and ~4u^3~ give ~6(2)=12~ and ~4(1)=4~ at degree three.",
  "The linear term stops at degree two and ~u^4~ starts at degree four. Thus the coefficient is ~12+4=16~.");

export const p1BinomialDeck=assemble(advancedLessons.find(l=>l.id==="p1Binomial")!,groups,cards,{model:ways,seed:start(2,5,0)},{
  hook:"You can choose b from two of five brackets in several ways. Why do the different selections produce the same monomial?",
  objective:"Expand positive integer binomial powers and collect like terms after replacing a variable with a polynomial.",
  success:"I can account for both signs, both powers and every contribution to a chosen coefficient.",
  codes:"9709 P1 · 1.6 Series · Finite binomial expansions",
  homework:"Expand ~(3-2x)^4~ in ascending powers of x. Find the coefficient of ~x^6~ in ~(2+x^3)^5~. Find the coefficient of ~x^3~ in ~(1+2x+x^2)^3~ in two different ways.",
  examples,notes:[
    ["Count","~\\binom nr=n!/[r!(n-r)!]~ counts the choices of r positions among n. Use ~0!=1~."],
    ["Expand","The contribution is ~\\binom nr A^{n-r}B^r~ for each integer r from 0 to n."],
    ["Sign","Raise the entire entry, including its numerical factor and sign."],
    ["Collect","A substitution can give the same power from several different outer terms."],
    ["Check","A single mismatch disproves an identity. Agreement at one input can be accidental."]
  ]
});
