import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {FactorisingModel} from "./public-factorising-tools";

const {groups,cards,examples,section,ask}=lessonCards<FactorisingModel>();
const common="manipulation-common-factors",groupsReader="manipulation-grouping-identities",advanced="manipulation-quadratic-cubic-factors";
function factor(title:string,source:string,model:FactorisingModel,seed:number[],answer:string,hint:string,first:string,last:string){
  ask(title,"Factorise fully ~"+source+"~.",model,seed,answer,hint,first,last,"factorised");
}

section("Start with the numbers",common,9,[1,3,5,7],"Identify the highest common factor and divide every term by it.",
  ["An equal number of packs","Six identical packs each contain ~3x+2~ counters. The total is ~18x+12~. Working backwards, the greatest common divisor of 18 and 12 is 6, so ~18x+12=6(3x+2)~."]);
ask("Find a common size","What is the highest positive integer that divides both coefficients in ~24x+36~?","facNumber",[24,36,0,8],12,
  "A trial divisor must leave two zero remainders.","The common positive divisors are 1, 2, 3, 4, 6 and 12.","The largest is 12, giving ~12(2x+3)~.");
factor("A complete first step","15x+35","facNumber",[15,35,0,3],"5(3x+7)",
  "Find the greatest common divisor of 15 and 35.","Divide both terms by 5. The quotients are 3x and 7.","Write ~5(3x+7)~. Multiplying by 5 restores both original terms.");
factor("Keep the subtraction","28x-42","facNumber",[28,42,1,7],"14(2x-3)",
  "The common factor must divide 28 and 42.","The largest common factor is 14. The second term is negative.","The answer is ~14(2x-3)~ because ~14(-3)=-42~.");
factor("Leave a one","32x-8","facNumber",[32,8,1,4],"8(4x-1)",
  "What is −8 divided by 8?","Find ~32x\\div8=4x~ and ~-8\\div8=-1~.","The answer is ~8(4x-1)~. The constant term must remain.");
ask("Equivalent or complete?","Which expressions are fully factorised forms of ~18x+30~?","facNumber",[18,30,0,3],"~6(3x+5)~|~6(5+3x)~",
  "Look for an integer still common inside a bracket.","Taking out only 3 leaves ~6x+10~, which has a factor of 2.","The HCF is 6. Either order of the terms inside the bracket gives the original.",["~3(6x+10)~","~6(3x+5)~","~6(3x+30)~","~6(5+3x)~"]);
ask("Complete a product","Find the missing integer ~k~ in ~45x-60=15(3x+k)~.","facNumber",[45,60,1,15],-4,
  "Compare the constants.","The required equation is ~15k=-60~.","Dividing by 15 gives ~k=-4~.");
factor("Reverse both signs","21x-49","facNumber",[21,49,1,7],"7(3x-7)",
  "If you choose a negative common factor, reverse both signs inside.","The HCF is 7. Dividing gives ~3x-7~.","The result is ~7(3x-7)~. An equivalent choice is ~-7(7-3x)~.");

section("Take out the shared power",common,10,[8,10,12,14],"Combine the greatest numerical factor with the lowest power present in every term.",
  ["Count the copies","For ~12x^3-8x^2~, the terms share 4 and two copies of x. Dividing by ~4x^2~ leaves ~3x-2~. Check by multiplying back."]);
factor("One shared letter","9x^2+6x","facPower",[9,6,0,1],"3x(3x+2)",
  "Take out both a number and a letter.","The numerical factor is 3. The smaller power is x.","Dividing by ~3x~ gives ~3x+2~, so the product is ~3x(3x+2)~.");
factor("A remaining constant","20x^2-5x","facPower",[20,5,1,1],"5x(4x-1)",
  "The last term consists of the common factor with a minus sign.","The common factor is ~5x~. The quotients are ~4x~ and −1.","Hence ~5x(4x-1)~. The second product is ~-5x~.");
ask("Choose the exponent","What is the highest power of x common to ~14x^4+21x^3~? Enter only the exponent.","facPower",[14,21,0,3],3,
  "Compare the number of copies of x.","The first term contains four copies and the second contains three.","Both have three copies, so the highest common power is ~x^3~.");
factor("Two shared copies","18x^3-24x^2","facPower",[18,24,1,2],"6x^2(3x-4)",
  "Combine the HCF of 18 and 24 with the lower exponent.","Both terms contain ~6x^2~. Dividing leaves ~3x~ and ~-4~.","The product is ~6x^2(3x-4)~.");
ask("Diagnose a partial answer","A learner writes ~30x^3+45x^2=15x(2x^2+3x)~. Which positive common factor remains inside the bracket?","facPower",[30,45,0,2],"~x~",
  "Read only the two terms inside.","The coefficients 2 and 3 are coprime. Both terms still contain x.","Remove one more x for ~15x^2(2x+3)~.",["~3~","~x~","~x^2~","~5x~"]);
factor("No shared integer above one","11x^3+14x^2","facPower",[11,14,0,2],"x^2(11x+14)",
  "Coprime numbers can still multiply terms with a common letter.","There are at least two copies of x in each term.","The result is ~x^2(11x+14)~.");
factor("One more power outside","27x^4-36x^3","facPower",[27,36,1,3],"9x^3(3x-4)",
  "Use the lower of the two exponents.","The numerical HCF is 9 and the shared power is ~x^3~.","The product ~9x^3(3x-4)~ expands to the original.");

section("Two letters",common,8,[15,17,20],"Choose the shared exponent of each letter independently.",
  ["Check by multiplying","For ~10x^2y-15xy^2~, the common factor is ~5xy~. It gives ~5xy(2x-3y)~. Multiplication by ~-3y~ restores the second y and the negative sign."]);
factor("One of each","8x^2y+12xy^2","facXY",[8,12,0,1,1],"4xy(2x+3y)",
  "Find the HCF of 8 and 12, then compare both letters.","Both terms contain ~4xy~. Dividing them gives ~2x~ and ~3y~.","The complete product is ~4xy(2x+3y)~.");
factor("More x than y","15x^3y-25x^2y^2","facXY",[15,25,1,2,1],"5x^2y(3x-5y)",
  "Compare x powers and y powers separately.","The largest common term is ~5x^2y~.","The two quotients are 3x and −5y. This gives ~5x^2y(3x-5y)~.");
ask("Which factor is largest?","Choose the highest common factor of ~18x^2y^3~ and ~30xy^4~.","facXY",[18,30,0,1,3],"~6xy^3~",
  "Take the smaller exponent for each letter.","The coefficient HCF is 6. The lower powers are x and ~y^3~.","The HCF is ~6xy^3~. A second copy of x would fail in the second term.",["~6x^2y^3~","~6xy^3~","~3xy~","~6xy^4~"]);
factor("Equal coefficients","14x^2y^3-14xy^4","facXY",[14,14,1,1,3],"14xy^3(x-y)",
  "The full numerical coefficient can come outside.","Both terms contain ~14xy^3~.","The bracket contains x and −y, giving ~14xy^3(x-y)~.");
ask("Recover a coefficient","Find ~k~ in ~24x^3y^2-36x^2y^3=12x^2y^2(2x+ky)~.","facXY",[24,36,1,2,2],-3,
  "Focus on the term containing the third power of y.","Multiplying by ky gives ~12kx^2y^3~.","Match ~12k=-36~ to get −3.");
factor("Both powers above one","35x^3y^2+21x^2y^3","facXY",[35,21,0,2,2],"7x^2y^2(5x+3y)",
  "Check all three parts of the common factor.","The shared term is ~7x^2y^2~. One x remains in the first term and one y in the second.","The answer is ~7x^2y^2(5x+3y)~.");

section("Take out a repeated bracket",groupsReader,9,[21,23,24,26],"Treat a bracket as one factor. Recheck the expression that remains.",
  ["Temporarily use a letter","Let ~B=x+4~. Then ~3xB+7B=B(3x+7)~. Replace B to obtain ~(x+4)(3x+7)~."]);
factor("A shared sum","2x(x+5)+3(x+5)","facBracket",[2,3,5,5,0],"(x+5)(2x+3)",
  "Imagine a single box in place of each copy of x+5.","The multipliers are 2x and 3.","Extract the bracket once to obtain ~(x+5)(2x+3)~.");
factor("A shared difference","5x(x-2)-7(x-2)","facBracket",[5,7,-2,-2,1],"(x-2)(5x-7)",
  "Keep the minus before 7 with its multiplier.","The shared bracket is ~x-2~. The signed multipliers add to ~5x-7~.","The result is ~(x-2)(5x-7)~.");
ask("Match the constants","Which value of ~k~ makes the displayed brackets in ~4x(x+3)-5(x+k)~ identical?","facBracket",[4,5,3,-3,1],3,
  "Compare the expressions in parentheses.","The linear terms already match.","The constants must agree as well, so ~k=3~. The product then becomes ~(x+3)(4x-5)~.");
factor("Extract a number as well","6x(x-4)+9(x-4)","facBracket",[6,9,-4,-4,0],"3(x-4)(2x+3)",
  "Check the remaining bracket for another common factor.","Extracting ~x-4~ leaves ~6x+9=3(2x+3)~.","The fully factorised expression is ~3(x-4)(2x+3)~.");
factor("A repeated factor","x(x-6)-6(x-6)","facBracket",[1,6,-6,-6,1],"(x-6)^2",
  "What remains when one copy of the bracket is removed?","The remaining terms give ~x-6~, identical to the bracket removed.","The product is ~(x-6)(x-6)=(x-6)^2~.");
factor("Opposite brackets","3x(x-5)+2(5-x)","facBracket",[3,2,-5,-5,1],"(x-5)(3x-2)",
  "Reverse the sign of one bracket to match the other.","Use ~5-x=-(x-5)~. The model now shows ~3x(x-5)-2(x-5)~.","Extract ~x-5~ to get ~(x-5)(3x-2)~.");

section("Extended · Group four terms",groupsReader,9,[27,29,31],"Find two groups that leave the same bracket. Explain the signs in the second pair.",
  ["Same product, two routes","For ~ax+ay+bx+by~, group by a and b to get ~a(x+y)+b(x+y)~. Group by x and y to get ~x(a+b)+y(a+b)~. Both give ~(a+b)(x+y)~."]);
factor("Pair by the first letter","ax+3ay+2bx+6by","facPairs",[3,2,0,0,0],"(a+2b)(x+3y)",
  "Remove a from the first pair and 2b from the second.","Both pairs leave ~x+3y~, giving ~a(x+3y)+2b(x+3y)~.","Extract this bracket to get ~(a+2b)(x+3y)~.");
factor("Subtract the second pair","ax+2ay-3bx-6by","facPairs",[2,3,0,1,0],"(a-3b)(x+2y)",
  "Take −3b out of both negative terms.","The two groups are ~a(x+2y)-3b(x+2y)~.","The final product is ~(a-3b)(x+2y)~.");
ask("Check the last sign","What signed coefficient of by completes ~ax-4ay-2bx+kby=(a-2b)(x-4y)~?","facPairs",[4,2,1,1,0],8,
  "Locate the two factors that create by.","The last product is ~(-2b)(-4y)~.","Both factors are negative. Their product is ~8by~, giving ~k=8~.");
factor("Regroup a scrambled sum","ax+5bx-2ay-10by","facPairs",[2,5,1,0,1],"(a+5b)(x-2y)",
  "Look for x in the first pair and −2y in the second.","Group to get ~x(a+5b)-2y(a+5b)~.","The product is ~(a+5b)(x-2y)~.");
ask("Two valid groupings","Which expressions equal ~ax-3ay+4bx-12by~ for every choice of the letters?","facPairs",[3,4,1,0,0],"~a(x-3y)+4b(x-3y)~|~x(a+4b)-3y(a+4b)~",
  "Try grouping first by a and b, then by x and y.","The common product is ~(a+4b)(x-3y)~.","Both correct groupings give a final term of ~-12by~ and preserve all other signs.",["~a(x-3y)+4b(x-3y)~","~x(a+4b)-3y(a+4b)~","~a(x-3y)+4b(x+3y)~","~x(a-4b)-3y(a+4b)~"]);

section("Extended · Check the bracket again",advanced,9,[32,34,36],"After taking out the common factor, check for a difference of two squares.",
  ["A second stage","Write ~3x^3-12x=3x(x^2-4)~. Then ~x^2-4=(x-2)(x+2)~. Check by expanding ~3x(x-2)(x+2)~."]);
factor("A cubic with two terms","x^3-25x","facSquares",[1,1,5],"x(x-5)(x+5)",
  "Both terms contain x.","Removing x leaves ~x^2-25~. The square root of 25 is 5.","Use opposite constants to get ~x(x-5)(x+5)~.");
factor("A numerical factor first","4x^3-36x","facSquares",[4,1,3],"4x(x-3)(x+3)",
  "Take out the highest common term.","Removing ~4x~ leaves ~x^2-9~.","The result is ~4x(x-3)(x+3)~. Check that the final term is ~-36x~.");
ask("Which answer is complete?","Choose the fully factorised form of ~2x^3-32x~.","facSquares",[2,1,4],"~2x(x-4)(x+4)~",
  "Look inside the bracket after taking out 2x.","The bracket is ~x^2-16~, which factors again.","The two inner factors are ~x-4~ and ~x+4~.",["~2x(x^2-16)~","~2x(x-4)^2~","~2x(x-4)(x+4)~","~2(x^3-16x)~"]);
factor("A larger square","5x^3-245x","facSquares",[5,1,7],"5x(x-7)(x+7)",
  "Divide 245 by 5 before choosing the square root.","The common factor is ~5x~. The bracket is ~x^2-49~.","The answer is ~5x(x-7)(x+7)~.");
ask("Reconstruct the missing number","In ~6x^3-kx=6x(x-8)(x+8)~, find ~k~.","facSquares",[6,1,8],384,
  "First multiply the brackets with opposite constants.","They give ~x^2-64~. Multiplying by 6x gives ~6x^3-384x~.","The coefficient is −384, so the positive number k is 384.");

section("Exit check",common,6,[37,38,39],"Identify a highest common term, extract a repeated bracket and justify the result.");
factor("Exit · Shared number and letter","42x^2-30x","facPower",[42,30,1,1],"6x(7x-5)",
  "Use the HCF of 42 and 30 with one x.","Divide both terms by ~6x~ to get ~7x~ and ~-5~.","The answer is ~6x(7x-5)~.");
factor("Exit · A common bracket","4x(x+7)-6(x+7)","facBracket",[4,6,7,7,1],"2(x+7)(2x-3)",
  "Look for the shared bracket, then a numerical factor.","Removing ~x+7~ leaves ~4x-6=2(2x-3)~.","The product is ~2(x+7)(2x-3)~.");
ask("Exit · Verify the factor","For ~16x^2y+24xy^2=8xy(2x+ky)~, what value must ~k~ have?","facXY",[16,24,0,1,1],3,
  "Expand the second product only.","Compare ~8kxy^2~ with ~24xy^2~.","The coefficient equation ~8k=24~ gives 3.");

export const factorisingDeck=assemble(course[34],groups,cards,{model:"facNumber",seed:[24,36,0,8]},{
  hook:"Two packs can hold 24x and 36 counters in equal groups. A learner takes out a factor of 6. Could a larger equal group work for every whole-number value of x?",
  objective:"Factorise fully using a shared integer, power, variable or bracket. Check each result by expansion.",
  success:"I can explain what divides every term, keep the signs inside a bracket and check for a further factor before expanding to verify my answer.",
  codes:"C2.2 / E2.2",
  homework:"Create a two-term expression with highest common factor ~6x^2y~. Write one correct but incomplete product and one complete product. Expand both, then explain why only one is fully factorised.",
  examples,
  notes:[
    ["Numbers","Use the highest common factor of the absolute coefficients. Divide every term by the chosen factor. Dividing a term by itself leaves 1."],
    ["Powers","Only letters present in every term can be shared. Use the smaller exponent for each letter independently."],
    ["Signs","Taking a negative factor outside reverses every sign inside. The expressions ~5-x~ and ~x-5~ are opposites."],
    ["Repeated brackets","Treat a repeated bracket as one quantity. For ~aB+bB~, remove B to get ~B(a+b)~. Check the remaining bracket for numerical factors."],
    ["Extended","Group terms to leave identical brackets. A difference of squares factors as ~u^2-v^2=(u-v)(u+v)~."],
    ["Verify","Multiply the factors to recover each original term and sign. An equivalent expansion alone does not demonstrate full factorisation."]
  ]
});
