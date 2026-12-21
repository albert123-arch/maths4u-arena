import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {powerText,primeList} from "./public-prime-tools";
import type {IndicesModel} from "./public-indices-tools";

const {groups,cards,examples,section,ask}=lessonCards<IndicesModel|"ladder"|"powers">();
const laws="indices-integer-laws",zero="indices-zero-negative",mixed="indices-mixed-integer",roots="indices-fractional-extended";
const algebra="indices-ii-products-quotients",negative="indices-ii-zero-negative-powers",direct="indices-ii-direct-index-equations";
const fractional="indices-ii-algebraic-fractional",common="indices-ii-common-base-equations";
const power=(a:string|number,n:string|number)=>a+"^{"+n+"}";
const product=(a:string|number,n:number)=>Array(n).fill(a).join("\\times ");
const sign=(k:number)=>k<0?String(k):"+"+k;
const signed=(k:number)=>k<0?"("+k+")":String(k);
const quotient=(a:string|number,b:string|number)=>"\\frac{"+a+"}{"+b+"}";
const count=(n:number)=>n===1?"one factor":n+" factors";
const reciprocal=(a:number,n:number)=>"1/"+a**n;

// 1–13. Start with base three to separate the two operations.
section("Power or multiple?",laws,4,[1,9],"Read the base and index and distinguish a product from a sum.",
  ["Build a power","In ~3^4~ the base is 3. The index 4 tells you to multiply four copies of 3, giving 81. Adding four copies gives only 12."]);
ask("Three branches at each fork","A path forks into three at each of three successive stages. Starting from one path, how many paths are there after stage three?","powerOrTimes",[3,3],27,
  "At each fork every existing path gives three new paths.","The counts after each stage are 3, 9 and 27.","The third count is ~3^3=3\\times3\\times3=27~.");
ask("Read a power","In ~7^5~, give the base first and then the number of copies of that base in the product.","powerOrTimes",[7,5],[7,5],
  "Read the large number first.","The factor being repeated is 7.","The small raised 5 specifies five copies.","ordered");
ask("Four identical factors","Select all ways to write ~6\\times6\\times6\\times6~.","powerOrTimes",[6,4],"6⁴|36²|1296",
  "Try grouping the factors in pairs.","Four copies of 6 give ~6^4~. Two pairs give ~36^2~.","Both have value 1296. A multiple of 6 by 4 gives only 24.",["6⁴","6 × 4","36²","1296"]);
for(const [title,a,n] of [
  ["A square array",9,2],["Three layers of factors",5,3],["A base of four",4,4],["One copy",11,1],["A longer chain",3,6]
] as const){
  ask(title,"Calculate the product represented by ~"+power(a,n)+"~.","powerOrTimes",[a,n],a**n,
    "Read the index as the number of factors.",
    "There "+(n===1?"is ":"are ")+count(n)+" of "+a+": ~"+product(a,n)+"~.",
    "The value is ~"+a**n+"~.");
}
ask("Accidental agreement","For which base b in the list does ~b^2=2b~? Select every match.","powerOrTimes",[2,2],"2",
  "Compare squaring with doubling.","For bases 1, 2, 3 and 4 the squares are 1, 4, 9 and 16.","The doubles are 2, 4, 6 and 8. The only match is at b = 2.",["1","2","3","4"]);
ask("Swap the base and index","Find the greater value of ~4^3~ and ~3^4~.","powerOrTimes",[4,3],81,
  "Swapping the base and the index can change the value.","The two powers are ~4^3=64~ and ~3^4=81~.","The greater value is 81.");
ask("Repeated choices","A lock has five positions. Each can display one of four shapes. Repetition is allowed. How many displays are possible?","powerOrTimes",[4,5],1024,
  "Each added position multiplies the count by 4.","With five independent choices, use ~4^5~.","The total is ~4\\times4\\times4\\times4\\times4=1024~.");
ask("Reverse the notation","A product of identical factors of 5 is 625. How many factors were used?","powerOrTimes",[5,2],4,
  "Divide by 5 repeatedly until reaching 1.","The quotients are 125, 25, 5 and 1.","Four divisions undo four factors, so ~625=5^4~.");
ask("Power minus multiple","Calculate ~6^3-6\\times3~.","powerOrTimes",[6,3],198,
  "Calculate the two products separately.","The power gives 216. The multiple gives 18.","Their difference is ~216-18=198~.");

// 14–26
section("Where is the minus?",laws,3,[14,23],"Identify the entire base before deciding the sign.",
  ["Scope of a square","~(-7)^2=49~ includes both negative signs in the multiplication. In ~-7^2=-(7^2)=-49~, the outside minus is applied last."]);
for(const [title,b,n,inside] of [
  ["Square a negative",6,2,1],["Negate a square",6,2,0],["An odd count",4,3,1],["Outside a cube",4,3,0],
  ["Four negative factors",3,4,1],["A minus left outside",3,4,0],["A fifth power",2,5,1],["A sixth power",2,6,1],
  ["One negative factor",9,1,1]
] as const){
  const base=inside?"(-"+b+")":String(b),answer=inside?(-b)**n:-(b**n);
  ask(title,"Evaluate ~"+(inside?"":"-")+power(base,n)+"~. Include the sign.","minusScope",[b,n,inside],answer,
    "Is the minus part of every factor or applied to the whole power?",
    inside?"The base is ~"+base+"~. Write ~"+product(base,n)+"~.":"Calculate ~"+power(b,n)+"="+b**n+"~ first.",
    (inside?n%2?"One minus remains unpaired.":"All the minus signs pair up.":"Negate the result.")+" The value is "+answer+".");
}
ask("When does moving the minus matter?","Select the positive indices n for which ~(-5)^n~ and ~-5^n~ have different values.","minusScope",[5,2,1],"2|4|6",
  "An outside minus makes the second expression negative.","An even number of negative factors makes the first expression positive.","The values differ for the even indices 2, 4 and 6.",["1","2","3","4","6"]);
ask("Compare two signs","Calculate ~(-8)^2-(-8^2)~.","minusScope",[8,2,1],128,
  "In the second pair of brackets the minus is outside the power.","The first square gives 64. The second bracket gives −64.","Subtracting −64 gives ~64+64=128~.");
ask("Sign without arithmetic","A product contains 101 copies of −3. Select its sign.","minusScope",[3,5,1],"Negative",
  "Pair the negative factors.","There are 50 complete pairs and one factor left.","Each pair is positive. The extra factor makes the product negative.",["Positive","Negative","Zero"]);
ask("A common base","Evaluate ~(-3)^3+3^3~.","minusScope",[3,3,1],0,
  "The indices are odd.","The two powers are −27 and 27.","Their sum is zero.");

// 27–41
section("Group prime copies",laws,4,[27],"Break a number into primes and record how often each prime occurs.",
  ["Record the repeated factors","Divide 132 by 2 twice, then by 3. The remaining prime is 11, so ~132=2^2\\times3\\times11~. Check the product by rebuilding 132."]);
for(const [title,n] of [
  ["Three equal packets",54],["A pair of squares",196],["Two sorts of pair",225],["A long chain of twos",224],
  ["Find the last prime",286],["Three different primes",198],["A cube times a square",675],["Repeated sevens",343],
  ["A larger odd number",585],["A cube and a pair",392],["Test the final factor",748],["Four different primes",462]
] as const){
  const list=primeList(n);
  ask(title,"Express "+n+" as a product of primes. Group repeated factors using indices in your working.","ladder",[n,0],n,
    "Use a prime repeatedly while it still divides the current number.",
    "Divide by "+list[0]+" to get "+n/list[0]+". Continue until the factors are ~"+list.join("\\times ")+"~.",
    "Counting each prime gives ~"+n+"="+powerText(list)+"~. Multiply back to check.","product");
}
ask("The exponent of three","In the prime product for 486, what is the index on 3?","ladder",[486,1],5,
  "First remove one factor of 2.","The remaining number is ~243=3^5~.","Thus ~486=2\\times3^5~. The index is 5.");
ask("One composite base","A pupil writes ~360=6^2\\times10~. How many prime factors does 360 have when repeats are counted?","ladder",[360,0],6,
  "Split both 6 and 10.","Use ~6=2\\times3~ twice and ~10=2\\times5~ once.","This gives ~2^3\\times3^2\\times5~ with ~3+2+1=6~ copies.");
ask("Find the finished forms","Which expressions are prime factorisations of 252?","ladder",[252,0],"2² × 3² × 7|7 × 3 × 3 × 2 × 2",
  "Check both the product and whether each base is prime.","We have ~252=4\\times63=2^2\\times3^2\\times7~.","The same primes can be listed individually in any order. A base of 9 or 4 is composite.",["2² × 3² × 7","4 × 9 × 7","7 × 3 × 3 × 2 × 2","2 × 3² × 7"]);

// 42–51
section("Rebuild from indices",mixed,3,[50],"Interpret a prime product and complete missing groups.",
  ["Make a square","In ~2^4\\times3^3~ the twos already pair up. One extra factor of 3 gives ~2^4\\times3^4~, the square of ~2^2\\times3^2~."]);
for(const [title,a,b,c] of [
  ["Open two boxes",3,2,0],["Mix three bases",2,1,2],["A fourth power",4,3,1],["No factor of two",0,2,3],
  ["Powers of two and five",6,0,2]
] as const){
  const parts=[2,3,5].flatMap((p,i)=>[a,b,c][i]?[p**[a,b,c][i]]:[]),n=2**a*3**b*5**c;
  ask(title,"Which whole number has prime product ~"+powerText(primeList(n))+"~?","powers",[a,b,c,2],n,
    "Evaluate each power before multiplying.",
    "The factors grouped by base give ~"+parts.join("\\times ")+"~.","Multiplying gives "+n+".");
}
ask("Find the absent exponent","If ~2^a\\times3^2\\times5=720~, find a.","powers",[1,2,1,2],4,
  "Remove the known prime powers.","Divide by ~9\\times5=45~ to obtain ~2^a=16~.","Four factors of 2 give 16, so ~a=4~.");
ask("Which product is a square?","Choose every perfect square.","powers",[4,2,0,2],"2⁴ × 3²|3² × 5⁴",
  "Every prime must occur an even number of times.","The first and third products have even indices throughout.","The second has three copies of 2 and the fourth has one copy of 5.",["2⁴ × 3²","2³ × 5²","3² × 5⁴","2⁴ × 5"]);
ask("Make every group a triple","Find the smallest positive integer that multiplies ~2^2\\times3^4~ to make a perfect cube.","powers",[2,4,0,3],18,
  "Complete the next multiple of three for each exponent.","One more 2 and two more 3s raise the exponents to 3 and 6.","The multiplier is ~2\\times3^2=18~.");
ask("The smallest square multiplier","Find the least positive integer k for which ~2^5\\times3\\times5^2\\times k~ is a square.","powers",[5,1,2,2],6,
  "Only prime factors with odd indices need a partner.","The indices of 2 and 3 are odd. The index of 5 is already even.","Use one more of each missing prime, so ~k=2\\times3=6~.");
ask("A square root from groups","Find the positive square root of ~2^6\\times3^4\\times5^2~.","powers",[6,4,2,2],360,
  "Pair the factors of each prime.","Take one from each pair to get ~2^3\\times3^2\\times5~.","The result is ~8\\times9\\times5=360~.");

// 52–68
section("Multiply powers",algebra,4,[52,63],"Count factors of the same base and multiply coefficients separately.",
  ["One long chain","The product ~x^4x^3~ contains four x factors followed by three more. It is ~x^7~. The index counts copies, so add 4 and 3."]);
for(const [title,base,a,b] of [
  ["Join two chains","x",2,5],["A repeated cube","a",3,3],["The first index is one","p",1,7],
  ["A factor on the right","t",6,1],["Leave the base alone","5",4,5],["A long power of ten","10",6,7],
  ["The same bracket twice","(x+3)",2,4],["A negative base in brackets","(-2)",3,6]
] as const){
  const code=(n:number)=>n===1?base:power(base,n);
  ask(title,"When ~"+code(a)+"\\times "+code(b)+"~ is written as ~"+power(base,"n")+"~, what index n is obtained by counting factors?","joinPowers",[a,b],a+b,
    "Check that the entire base matches. Count one copy for an unwritten index.",
    "There are two groups, with "+count(a)+" and "+count(b)+" of the same base.",
    "The total is ~"+a+"+"+b+"="+(a+b)+"~, giving ~"+power(base,a+b)+"~.");
}
ask("Five joined factors","Simplify ~3x^2\\times4x^3~.","joinPowers",[2,3],"12x^5",
  "Multiply the numerical factors separately.","The coefficient is ~3\\times4=12~ and the index is ~2+3=5~.","The product is ~12x^5~.","collected");
ask("A negative coefficient","Write ~(-2a^4)(5a)~ as a single term.","joinPowers",[4,1],"-10a^5",
  "The second a represents one factor.","The coefficients give −10. There are ~4+1=5~ copies of a.","The term is ~-10a^5~.","collected");
ask("Three groups","Write ~y^4\\times y^3\\times y^5~ as ~y^n~. Find n.","joinPowers",[7,5],12,
  "Combine the first pair, then add the last count.","Four factors and three more make ~y^7~.","The final index is ~7+5=12~.");
ask("Reject a false law","Which expressions simplify to ~x^6~ for every real x?","joinPowers",[2,4],"x² × x⁴|x × x⁵",
  "Decide whether each operation joins chains or adds terms.","The products with index sums ~2+4~ and ~1+5~ both give ~x^6~.","The sum ~x^3+x^3~ is ~2x^3~. Multiplying ~x^2~ and ~x^3~ gives ~x^5~.",["x² × x⁴","x³ + x³","x² × x³","x × x⁵"]);
ask("Do the bases match?","Select every expression that is identical to ~2^4\\times3^4~.","joinPowers",[4,4],"6⁴|16 × 81",
  "An equal index lets you pair one 2 with one 3 each time.","Four pairs give ~6^4~. The original two powers also give ~16\\times81~.","Adding the bases or the exponents alone does not produce that value.",["5⁸","6⁴","6⁸","16 × 81"]);
ask("Reverse a multiplication","If ~7^3\\times7^k=7^{11}~, what is k?","joinPowers",[3,2],8,
  "Compare how many factors are already present.","We need ~3+k=11~.","Subtract 3 to find ~k=8~.");
ask("Two signs, one coefficient","Express ~(-3x^5)(-2x^4)~ as ~ax^n~. Give a and n in that order.","joinPowers",[5,4],[6,9],
  "The first entry is a product and the second a sum.","Multiplying two negative numbers gives ~a=6~.","The index is ~n=5+4=9~.","ordered");
ask("A missing power of ten","What power index n makes ~10^n\\times1000=10^8~?","joinPowers",[1,3],5,
  "Express 1000 in base 10.","Since ~1000=10^3~, the indices give ~n+3=8~.","Hence ~n=5~.");
ask("A shared base hides inside","Calculate ~2^3\\times4^2~ by first rewriting 4 as a power of 2.","joinPowers",[3,4],128,
  "Replace each 4 by two factors of 2.","We have ~4^2=2^4~, so the product is ~2^7~.","Seven factors of 2 give 128.");

// 69–85
section("Divide powers",algebra,4,[79],"Cancel equal non-zero factors and retain the original restriction.",
  ["Read the fraction bar","For ~x\\ne0~, dividing ~x^8~ by ~x^3~ removes three pairs. Five x factors remain above the bar, giving ~x^5~."]);
for(const [title,base,a,b] of [
  ["Remove two factors","x",7,2],["Keep one copy","m",6,5],["Cancel a cube","p",9,3],
  ["Numerical base","3",8,6],["Remove one copy","11",5,1],["Leave three above","y",8,5],
  ["A whole bracket as base","(t+2)",6,2]
] as const){
  const condition=base==="(t+2)"?" for ~t\\ne-2~":/[a-z]/.test(base)?" for ~"+base+"\\ne0~":"";
  ask(title,"Simplify ~"+quotient(power(base,a),b===1?base:power(base,b))+"~"+condition+". Give the remaining index on ~"+base+"~.","cancelPowers",[a,b],a-b,
    "Match one factor below with one above.",
    "There are "+a+" copies above and "+b+" below. Each matched pair has quotient 1.",
    "Subtract the indices to get ~"+a+"-"+b+"="+(a-b)+"~.");
}
ask("Include the number ratio","For ~a\\ne0~, simplify ~\\frac{18a^7}{6a^3}~.","cancelPowers",[7,3],"3a^4",
  "Read the division as one fraction.","Divide the coefficients to get 3. Subtract the indices to get 4.","The result is ~3a^4~ for ~a\\ne0~.","collected");
ask("Signs in a quotient","For ~x\\ne0~, simplify ~\\frac{-24x^8}{-4x^5}~.","cancelPowers",[8,5],"6x^3",
  "A negative divided by a negative is positive.","The coefficient is 6. Cancelling five pairs leaves three x factors.","The result is ~6x^3~.","collected");
ask("Rebuild the dividend","For ~k\\ne0~, ~k^n\\div k^4=k^3~ for all allowed k. Find n.","cancelPowers",[5,4],7,
  "Multiply the quotient by the divisor.","The dividend must be ~k^3\\times k^4~.","The total index is 7.");
ask("Account for the missing factor","A pupil claims ~x^6\\div x^2=x^3~ because ~6\\div2=3~. Evaluate the original quotient for x = 2.","cancelPowers",[6,2],16,
  "Remove two copies of x, then substitute.","The quotient is ~x^{6-2}=x^4~ for ~x\\ne0~.","At 2 the value is ~2^4=16~, while the claim predicts 8.");
ask("Find the divisor","For all positive x, ~x^9\\div x^b=x^2~. What is b?","cancelPowers",[9,1],7,
  "The divisor removes b factors.","We need ~9-b=2~.","Hence ~b=7~.");
ask("Reconstruct a quotient","Divide ~14x^8~ by ~7x^6~ with ~x\\ne0~. Write the resulting coefficient and index, in that order.","cancelPowers",[8,6],[2,2],
  "Use a quotient for the numbers and a difference for the indices.","The numerical quotient is 2.","The index is ~8-6=2~, giving ~2x^2~.","ordered");
ask("Division versus subtraction","When ~x=3~, find ~x^4-x^2~. The operation is subtraction.","cancelPowers",[4,2],72,
  "Evaluate the individual terms.","The values are 81 and 9.","The difference is 72. The index subtraction rule applies to a quotient.");
ask("A base greater than ten","Find ~12^7\\div12^5~ without evaluating either full power.","cancelPowers",[7,5],144,
  "Cancel the five common factors first.","The remaining power is ~12^2~.","Its value is 144.");
ask("State the condition","Which value must be excluded from the original fraction ~\\frac{y^8}{y^6}~ even though it simplifies to ~y^2~?","cancelPowers",[8,6],0,
  "Find when the original denominator vanishes.","At zero the denominator ~y^6~ is zero.","The simplification is valid only for ~y\\ne0~.");
ask("An equal pair","For ~b\\ne0~, what number is ~b^6\\div b^6~?","cancelPowers",[6,6],1,
  "Both entries are the same non-zero number.","Cancel all six pairs.","A non-zero number divided by itself gives 1.");

// 86–95
section("The zero index",zero,3,[86,92],"Explain the value of a non-zero base raised to zero by following a quotient.",
  ["Why one?","For ~a\\ne0~, ~a^4/a^4~ is 1. Subtracting the indices gives ~a^0~, so the rule requires ~a^0=1~. The argument requires a non-zero denominator."]);
ask("A step below one","The powers of 6 give 36 at index 2 and 6 at index 1. What value follows at index 0?","reciprocalRamp",[6,1],1,
  "Keep the same division step.","Divide 36 by 6 to obtain 6, then divide 6 by 6.","The next value is 1.");
ask("A negative base to zero","Calculate ~(-9)^0~.","minusScope",[9,0,1],1,
  "Check the complete base.","The base −9 is non-zero.","Its zeroth power is 1.");
ask("Only the number is powered","Evaluate ~-9^0~.","minusScope",[9,0,0],-1,
  "Apply the exponent before the leading minus.","The base of the power is 9.","Thus ~-9^0=-(9^0)=-1~.");
ask("A coefficient survives","For ~t\\ne0~, evaluate ~12t^0~.","cancelPowers",[3,3],12,
  "Which part carries the index?","Only t is raised to zero, giving 1.","The coefficient remains, so ~12t^0=12~.");
ask("A whole product to zero","For ~t\\ne0~, evaluate ~(12t)^0~.","cancelPowers",[2,2],1,
  "This time the base includes 12.","The base ~12t~ is non-zero.","The entire product raised to zero is 1.");
ask("Find the exceptional input","Which x must be excluded before you use ~(x+8)^0=1~?","minusScope",[0,0,1],-8,
  "Make the base equal to zero.","Solve ~x+8=0~.","Exclude ~x=-8~. The zero-index rule here assumes a non-zero base.");
ask("Inspect the condition","Which expressions have value 1 for all real x?","reciprocalRamp",[4,0],"4⁰|(x² + 1)⁰",
  "Test whether each base can become zero.","Both 4 and ~x^2+1~ are always positive.","The base x can be zero and the leading minus on ~-4^0~ gives −1.",["4⁰","x⁰","(x² + 1)⁰","−4⁰"]);
ask("The missing step","For non-zero y, find ~8y^3\\div(2y^3)~.","cancelPowers",[3,3],4,
  "The letter parts cancel exactly.","The index difference is zero, giving a factor of 1.","Divide 8 by 2 to obtain 4.");
ask("Compare zero and one","Give the values of ~0^5~ and ~5^0~, in order.","minusScope",[0,5,1],[0,1],
  "First look for a zero base, then for a zero exponent.","Five factors of zero give zero.","The non-zero base 5 raised to zero gives 1.","ordered");
ask("Explain the restriction","Why cannot ~0^4/0^4~ be used to deduce a value for ~0^0~ in these rules?","minusScope",[0,0,1],"The divisor is zero",
  "Check the numerical denominator.","The proposed calculation divides 0 by 0.","Division by zero has no value. The quotient argument cannot be used.",["The divisor is zero","The power is even","The numerator is positive"]);

// 96–109
section("Raise a power",algebra,4,[104],"Count equal groups of factors and raise any bracketed coefficient.",
  ["Three complete groups","~(2a^4)^3~ gives three copies of ~2a^4~. The coefficient is ~2^3=8~. The index is ~4+4+4=12~, giving ~8a^{12}~."]);
for(const [title,a,b] of [
  ["Two rows of three",3,2],["Three rows of two",2,3],["Repeat five factors",5,3],["Four groups",4,4],
  ["Six at a time",6,2],["One full group",5,1]
] as const){
  ask(title,"Write ~"+power("("+power("x",a)+")",b)+"~ as ~x^n~ by counting factors. Find n.","nestedPower",[1,a,b],a*b,
    "Each row contains the same number of x factors.",
    "There "+(b===1?"is one row":"are "+b+" rows")+" with "+a+" factors in each.",
    "Multiply the counts to get ~n="+a+"\\times"+b+"="+a*b+"~.");
}
for(const [title,k,a,n] of [
  ["Raise the coefficient too",3,2,2],["A negative group squared",-4,3,2],["Odd outer index",-2,3,3],["Four copies of minus one",-1,5,4],["Repeat the entire term",5,2,3]
] as const){
  ask(title,"Expand ~"+power("("+k+power("x",a)+")",n)+"~ into ~ax^m~. Give a and m in order.","nestedPower",[k,a,n],[k**n,a*n],
    "Raise the number to the outer power. Count the variable factors separately.",
    "The number becomes ~"+power(signed(k),n)+"="+k**n+"~.",
    "The index is ~"+a+"\\times"+n+"="+a*n+"~, giving the pair ~("+k**n+","+a*n+")~.","ordered");
}
ask("Where do the brackets end?","At x = 2, give the values of ~3(x^2)^2~ and ~(3x^2)^2~ in that order.","nestedPower",[3,2,2],[48,144],
  "Only the second square includes the coefficient.",
  "Since ~x^2=4~, the first expression gives ~3\\times16=48~.","The second is ~12^2=144~.","ordered");
ask("Compare two rules","Which expressions are identical to ~x^{12}~?","nestedPower",[1,4,3],"x⁷ × x⁵|(x⁴)³|(x³)⁴",
  "Products add indices of the same base. An outer power multiplies them.",
  "The first three indices are ~7+5~, ~4\\times3~ and ~3\\times4~.","All are 12. The product ~x^3x^4~ gives index 7.",["x⁷ × x⁵","(x⁴)³","(x³)⁴","x³ × x⁴"]);
ask("Missing outer index","For every positive t, ~(t^5)^n=t^{20}~. Find n.","nestedPower",[1,5,2],4,
  "Use five copies in each group.","There are ~5n~ factors of t in the product.","From ~5n=20~ we obtain ~n=4~.");

// 110–125
section("Match each base",algebra,5,[117,124],"Track x and y independently and check when a quotient is valid.",
  ["Separate columns","For non-zero x and y, ~\\frac{8x^5y^6}{2x^3y}=4x^2y^5~. Divide 8 by 2, then subtract the two indices in each letter column."]);
const pair=(m:number,n:number)=>(m===1?"x":power("x",m))+(n===1?"y":power("y",n));
for(const [title,a,b,c,d,divide] of [
  ["Two positive powers",2,3,4,5,0],["A single x factor",1,4,6,2,0],["Same index in both columns",3,5,4,2,0],
  ["Large combined counts",8,7,4,9,0],["Only one y in each",2,1,5,1,0],["Different counts",3,2,1,5,0],
  ["Reduce both columns",8,6,2,5,1],["All the x factors cancel",5,7,5,2,1],["All the y factors cancel",9,3,4,3,1],
  ["Two single factors remain",6,4,5,3,1]
] as const){
  const first=pair(a,b),second=pair(c,d),expr=divide?quotient(first,second):first+"\\times "+second;
  const dx=divide?-c:c,dy=divide?-d:d;
  ask(title,"For non-zero x and y, simplify ~"+expr+"~ as ~x^m y^n~. Give m and n in order.","twinIndices",[a,b,c,d,divide],[a+dx,b+dy],
    (divide?"Subtract":"Add")+" only the indices belonging to the same letter.",
    "The x column gives ~m="+a+sign(dx)+"="+(a+dx)+"~.",
    "The y column gives ~n="+b+sign(dy)+"="+(b+dy)+"~. An index of zero contributes a factor of 1.","ordered");
}
ask("A coefficient and two indices","Express ~(-3x^4y^2)(5xy^3)~ as ~ax^m y^n~. Give a, m and n in order.","twinIndices",[4,2,1,3,0],[-15,5,5],
  "Multiply the numbers, then use a column for each letter.","The coefficient is ~-3\\times5=-15~.","The indices are ~4+1=5~ and ~2+3=5~.","ordered");
ask("A shorter result","For non-zero x and y, simplify ~\\frac{20x^7y^3}{5x^5y^2}~.","twinIndices",[7,3,5,2,1],"4x^2y",
  "Divide the coefficients and cancel matching factors.","The number ratio is 4. There are two x factors left and one y.","The result is ~4x^2y~.","collected");
ask("Find the two missing indices","Suppose ~x^a y^b\\times x^2 y^5=x^8 y^9~ for all positive x and y. Give a and b in order.","twinIndices",[1,1,2,5,0],[6,4],
  "Form a separate equation for each index.","For x, ~a+2=8~ gives 6.","For y, ~b+5=9~ gives 4.","ordered");
ask("Which inputs are forbidden?","In ~\\frac{x^4y^3}{x^2y}~, which inputs are forbidden? Select all that apply.","twinIndices",[4,3,2,1,1],"x = 0|y = 0",
  "Test the original denominator.","The denominator ~x^2y~ vanishes if either factor is zero.","Both zero inputs are forbidden. The value 1 is allowed for either letter when the other is non-zero.",["x = 0","y = 0","x = 1","y = 1"]);
ask("Power followed by division","Simplify ~\\frac{(2x^3)^2}{4x^2}~ for ~x\\ne0~.","nestedPower",[2,3,2],"x^4",
  "Expand the top before subtracting any indices.","The numerator becomes ~4x^6~.","Divide by ~4x^2~ to leave ~x^4~.","collected");
ask("Recover the number","For ~x=2~ and ~y=3~, evaluate ~\\frac{x^5y^4}{x^3y^2}~ after cancelling.","twinIndices",[5,4,3,2,1],36,
  "Cancel three x pairs and two y pairs.","The quotient is ~x^2y^2~.","Its value is ~4\\times9=36~.");

// 126–141
section("Below zero",zero,4,[126,137],"Move left by dividing by the base and express the result as a reciprocal.",
  ["The next two steps","Starting from ~7^0=1~, dividing by 7 gives ~7^{-1}=1/7~. Divide once more for ~7^{-2}=1/49~. The minus in the exponent means take the reciprocal."]);
for(const [title,b,n] of [
  ["One step back",4,1],["Two divisions",3,2],["Unit fraction in base five",5,3],["A power of ten",10,4],
  ["Six backward steps",2,6],["A square in the denominator",9,2],["Four factors below the bar",3,4],["The reciprocal of eight",8,1]
] as const){
  ask(title,"Write ~"+power(b,-n)+"~ as an exact fraction in lowest terms.","reciprocalRamp",[b,-n],reciprocal(b,n),
    "Move the power into the denominator and reverse the sign of the index.",
    "The positive power is ~"+power(b,n)+"="+b**n+"~.",
    "Its reciprocal is ~"+quotient(1,b**n)+"~.","simplest");
}
ask("Read a decimal","Write ~10^{-3}~ as a number.","reciprocalRamp",[10,-3],0.001,
  "Start at 1 and divide by 10 three times.","The fraction is ~1/1000~.","This is 0.001.");
ask("Which is larger below zero?","Select the larger of ~3^{-2}~ and ~3^{-3}~.","reciprocalRamp",[3,-2],"~3^{-2}~",
  "Compare their positive denominators.","The values are ~1/9~ and ~1/27~.","One ninth is larger than one twenty-seventh.",["~3^{-2}~","~3^{-3}~","They are equal"]);
ask("Do negatives mean negative?", "Which numbers are negative?","reciprocalRamp",[2,-3],"~(-2)^{-3}~|~-2^{-2}~",
  "Check the position of the minus sign and the parity of each power.",
  "The four values in order are ~1/8~, ~-1/8~, ~1/4~ and ~-1/4~.",
  "Only the second and fourth values are negative.",["~2^{-3}~","~(-2)^{-3}~","~(-2)^{-2}~","~-2^{-2}~"]);
ask("Reverse the fraction","Find the value of ~\\left(\\frac{2}{5}\\right)^{-2}~ as a fraction in lowest terms.","reciprocalRamp",[5,-2],"25/4",
  "Invert the entire base before squaring.","Use ~\\left(\\frac52\\right)^2~.","Squaring the numerator and denominator gives ~25/4~.","simplest");
ask("A negative reciprocal","Give ~(-3)^{-3}~ as a fraction in lowest terms.","reciprocalRamp",[3,-3],"-1/27",
  "First cube the negative base.","The cube of −3 is −27.","The reciprocal is ~-1/27~.","simplest");
ask("A factor stays outside","Evaluate ~12\\times2^{-3}~.","reciprocalRamp",[2,-3],"3/2",
  "Only 2 has a negative index.","Multiplying by ~1/8~ gives ~12/8~.","Divide by 4 to obtain ~3/2~.");
ask("Which base fails?","For which base b is ~b^{-4}~ undefined?","reciprocalRamp",[4,-4],0,
  "Write the reciprocal before testing the base.","The expression is ~1/b^4~.","When ~b=0~ the denominator is zero. This input is forbidden.");
ask("Solve for the index","Find n when ~6^n=1/216~.","reciprocalRamp",[6,-1],-3,
  "Which power of 6 is in the denominator?","Since ~216=6^3~, the reciprocal is ~6^{-3}~.","So ~n=-3~.");

// 142–160
section("Signed index laws",negative,4,[149,158],"Combine signed indices and show the result using positive powers.",
  ["Subtract a negative","For ~x\\ne0~, ~x^{-2}\\div x^{-5}=x^{-2-(-5)}=x^3~. Dividing by a reciprocal is multiplication by the positive power."]);
for(const [title,a,b,divide] of [
  ["Move left three",7,-3,0],["Start below zero",-4,6,0],["Two backwards moves",-3,-5,0],["Return to index zero",4,-4,0],
  ["Subtract a positive",-2,5,1],["Divide by a reciprocal",3,-4,1],["Stay below zero",-8,-3,1],["Cross zero to the right",-2,-7,1],
  ["Equal negative indices",-6,-6,1],["Move just one step",-1,-1,0]
] as const){
  const result=divide?a-b:a+b;
  ask(title,"For ~x\\ne0~, write ~"+power("x",a)+(divide?"\\div ":"\\times ")+power("x",b)+"~ as ~x^k~. Find k.","indexMove",[a,b,divide],result,
    divide?"Subtract the entire second index, including its sign.":"Add the two signed indices.",
    "The index calculation is ~"+a+(divide?"-":"+")+signed(b)+"="+result+"~.",
    result<0?"With a positive power the expression is ~"+quotient(1,power("x",-result))+"~. The requested index is "+result+".":result===0?"Index 0 gives value 1. The requested index is 0.":"The result is ~"+power("x",result)+"~, so k is "+result+".");
}
ask("A positive-power form","For non-zero x, select every expression equal to ~x^2\\div x^6~.","cancelPowers",[2,6],"~x^{-4}~|~1/x^4~",
  "Four factors remain below the fraction bar.","Subtracting indices gives ~2-6=-4~.","The quotient is ~x^{-4}=1/x^4~.",["~x^{-4}~","~x^4~","~1/x^4~","~-x^4~"]);
ask("Where is the coefficient?","For ~x\\ne0~, which expression uses only positive indices and equals ~3x^{-2}~?","indexMove",[-2,0,0],"~3/x^2~",
  "The negative index applies only to x.","Keep the factor 3 above the fraction bar.","The result is ~3/x^2~.",["~3/x^2~","~1/(3x^2)~","~1/(9x^2)~","~-3x^2~"]);
ask("Raise a reciprocal product","For non-zero x, evaluate ~(2x)^{-2}~ at x = 3. Give a fraction in lowest terms.","reciprocalRamp",[6,-2],"1/36",
  "Work out the full base first.","The base is ~2\\times3=6~.","Its reciprocal square is ~1/36~.","simplest");
ask("Numerical quotient","Calculate ~4^{-3}\\div4^{-5}~.","indexMove",[-3,-5,1],16,
  "Subtract the second negative index.","The resulting index is ~-3-(-5)=2~.","Hence ~4^2=16~.");
ask("A ratio with a negative power","For non-zero x, simplify ~\\frac{15x^2}{3x^{-3}}~.","indexMove",[2,-3,1],"5x^5",
  "Divide the coefficients and subtract the signed indices.","The coefficient is 5 and the index is ~2-(-3)=5~.","This gives ~5x^5~.","collected");
ask("Two letters in a quotient","For non-zero x and y, write ~\\frac{x^3 y^2}{x^5y^6}~ as ~1/(x^a y^b)~. Give a and b in order.","twinIndices",[3,2,5,6,1],[2,4],
  "Read the excess number of factors below the bar.","The net indices are −2 and −4.","Write ~1/(x^2y^4)~, giving 2 and 4.","ordered");
ask("A mix of positive and negative indices","For non-zero x and y, simplify ~4x^6y^{-2}\\times 3x^{-4}y^5~.","indexMove",[6,-4,0],"12x^2y^3",
  "Keep the two index calculations independent.","The coefficient is 12. For x use ~6-4=2~ and for y use ~-2+5=3~.","The product is ~12x^2y^3~.","collected");
ask("Keep both restrictions","For non-zero a and b, which expression equals ~\\frac{a^{-2}b^5}{a^3b^{-1}}~?","indexMove",[-2,3,1],"~b^6/a^5~",
  "Track one variable at a time.","For a subtract ~-2-3=-5~. For b subtract ~5-(-1)=6~.","Place the five a factors below the bar, giving ~b^6/a^5~.",["~a^5/b^6~","~b^4/a^5~","~b^6/a^5~","~a b^6~"]);
ask("A hidden restriction survives","A learner simplifies ~z^{-3}\\times z^5~ to ~z^2~. Which value of z still has to be excluded?","indexMove",[-3,5,0],0,
  "Read the original negative exponent.","The factor ~z^{-3}=1/z^3~ requires a non-zero denominator.","So zero remains excluded even though ~z^2~ alone is defined at zero.");

// 161–175
section("Rational powers · Extended",roots,5,[166,174],"Use the denominator for the root order, the numerator for the power and the sign for a reciprocal.",
  ["Root before power","To find ~64^{2/3}~, take the cube root of 64 to get 4, then square it to get 16. For ~64^{-2/3}~ take the reciprocal, giving ~1/16~."]);
for(const [title,r,q,p] of [
  ["One square root",7,2,1],["The cube root route",5,3,1],["A fourth root",4,4,1],["Take the fifth root",3,5,1],
  ["Root then cube",6,2,3],["Square a cube root",6,3,2],["Cube a fourth root",3,4,3],["Raise the result to four",2,3,4],
  ["More than one whole",5,2,5],["A fifth and a square",2,5,2]
] as const){
  const base=r**q,root=q===2?"\\sqrt{"+base+"}":"\\sqrt["+q+"]{"+base+"}";
  ask(title,"Use a root to calculate ~"+power(base,p+"/"+q)+"~.","fractionRoute",[r,q,p],r**p,
    "Read the denominator first. Find the positive number whose power gives the base.",
    "The denominator is "+q+", so use ~"+root+"="+r+"~.",
    "Apply the numerator to obtain ~"+power(r,p)+"="+r**p+"~.");
}
for(const [title,r,q,p] of [
  ["Reverse a square root",8,2,1],["A reciprocal cube root",3,3,1],["Invert the square",5,3,2],
  ["A reciprocal fourth-root calculation",2,4,3],["A negative three halves",4,2,3]
] as const){
  const base=r**q;
  ask(title,"Give ~"+power(base,"-"+p+"/"+q)+"~ as an exact fraction in lowest terms.","fractionRoute",[r,q,-p],reciprocal(r,p),
    "Evaluate the positive rational power before taking the reciprocal.",
    "The positive root of order "+q+" is "+r+". Raise it to power "+p+" to get "+r**p+".",
    "The negative index changes this to ~"+quotient(1,r**p)+"~.","simplest");
}

// 176–184
section("Real roots and variables · Extended",fractional,3,[182],"Respect the domain of a real root and the effect of an even power.",
  ["Check the domain","The real cube root of −64 is −4. A real square root of −64 does not exist. For a real number x, ~\\sqrt{x^2}=|x|~ because the square root symbol gives a non-negative value."]);
ask("A real cube root","What real number cubed produces −125?","rootDomain",[-125,3,-3],-5,
  "Try a negative number with magnitude 5.","An odd power preserves the negative sign.","Since ~(-5)^3=-125~, the number is −5.");
ask("Which roots are real?","Select every expression that has a real value.","rootDomain",[-16,4,-2],"~\\sqrt[3]{-27}~|~\\sqrt{0}~|~\\sqrt[5]{-32}~",
  "An even power of a real number cannot be negative.","The cube root of −27 is −3, the square root of zero is zero and the fifth root of −32 is −2.",
  "A fourth power cannot produce −16.",["~\\sqrt[3]{-27}~","~\\sqrt[4]{-16}~","~\\sqrt{0}~","~\\sqrt[5]{-32}~"]);
ask("A square loses a sign","At ~x=-6~, calculate ~\\sqrt{x^2}~.","rootDomain",[36,2,-6],6,
  "Evaluate the square then take the non-negative root.","Squaring −6 gives 36.","The principal square root is 6. Both signs square to 36, but the root symbol chooses 6.");
ask("A negative half index","For which real x is ~x^{-1/2}~ defined?","rootDomain",[0,2,0],"x > 0",
  "Check the square root and then the denominator.","We need ~\\sqrt{x}~ to be real. It must also be non-zero.","Together these restrictions give ~x>0~.",["All real x","x ≥ 0","x > 0","x ≠ 0"]);
ask("Solve after taking a square root","The non-negative real number x satisfies ~x^{1/2}=9~. Find x.","fractionRoute",[9,2,1],81,
  "Undo a square root by squaring.","Both sides are non-negative, so square to obtain ~x=9^2~.","Check ~\\sqrt{81}=9~.");
ask("Raise the entire power","For ~x>0~, write ~(x^6)^{1/3}~ as ~x^k~. Find k.","fractionRoute",[4,3,1],2,
  "Apply the power-of-a-power rule.","Multiply the indices ~6\\times(1/3)=2~.","The result is ~x^2~ and k is 2.");
ask("Extract a cube root","For ~x>0~, simplify ~(27x^6)^{1/3}~.","fractionRoute",[3,3,1],"3x^2",
  "Find a number and a power of x that each cube to the required factor.",
  "The cube root of 27 is 3. The cube root of ~x^6~ is ~x^2~.","The answer is ~3x^2~. Cubing the whole term restores the input.","collected");
ask("A fractional sum","For ~x>0~, simplify ~x^{5/3}\\times x^{1/3}~.","fractionRoute",[2,3,1],"x^2",
  "The base is the same, so add the two indices.","The sum is ~5/3+1/3=2~.","This gives ~x^2~.","collected");
ask("Undo a fractional power","A positive number x satisfies ~x^{3/2}=27~. Find x.","fractionRoute",[3,2,3],9,
  "Let the square root of x be the unknown first.","Its cube is 27, so ~\\sqrt{x}=3~.","Squaring gives ~x=9~. Check by cubing its square root.");

// 185–195
section("Find an unknown index",direct,3,[192],"Rewrite each side as a power of a common base.",
  ["Match a known power","If ~3^x=81~, write ~81=3^4~. Positive powers of base 3 increase as the exponent increases. The only matching exponent is 4."]);
for(const [title,b,n] of [
  ["Recognise a cube",4,3],["A fifth power equation",3,5],["Recognise a square",8,2],
  ["A unit target",7,0],["Six copies in a row",2,6],["Work backwards from ten",10,5],
  ["A reciprocal target",5,-2],["One side is a fraction",2,-5]
] as const){
  const target=n<0?quotient(1,b**(-n)):String(b**n);
  ask(title,"Solve ~"+power(b,"x")+"="+target+"~ for x.","sameBase",[b,1,0,0,n,1],n,
    "Write the target using base "+b+(n<0?". The target is a reciprocal.":"."),
    "The right side is ~"+target+"="+power(b,n)+"~.",
    "The equal bases are greater than 1, so the exponents agree and ~x="+n+"~.");
}
ask("Divide before matching","Find x if ~3\\times2^x=96~.","sameBase",[2,1,0,0,5,2],5,
  "Remove the multiplier first.","Division by 3 gives ~2^x=32~.","Since ~32=2^5~, we get ~x=5~.");
ask("A missing exponent in a quotient","Find x if ~5^x\\div5^2=125~.","sameBase",[5,1,-2,0,3,0],5,
  "Write each side as a power of 5.","Use ~5^{x-2}=5^3~.","Match ~x-2=3~ to get ~x=5~.");
ask("Which power is missing?","Solve ~7^x\\times7^4=49~.","sameBase",[7,1,4,0,2,0],-2,
  "The right side is smaller than the known factor.","The equation becomes ~7^{x+4}=7^2~.","From ~x+4=2~ we obtain ~x=-2~.");

// 196–205
section("Match two expressions · Extended",common,4,[196,201],"Transform the bases and solve the resulting linear equation in the index.",
  ["Turn nine into three","For ~9^x=3^{x+4}~, use ~9=3^2~. Now ~3^{2x}=3^{x+4}~, so ~2x=x+4~. At ~x=4~ both exponents are 8."]);
for(const [title,equation,b,a,k,c,h,answer] of [
  ["Twice the unknown","3^{2x}=27",3,2,0,0,3,"3/2"],
  ["Shifted against a square","2^{x+5}=4^x",2,1,5,2,0,5],
  ["A cube against a square","8^x=4^{x+2}",2,3,0,2,4,4],
  ["A reciprocal on the right","5^{2x-1}=1/125",5,2,-1,0,-3,-1],
  ["A power of sixteen","16^x=2^{x+6}",2,4,0,1,6,2],
  ["Subtract before doubling","9^{x-1}=3^{x+2}",3,2,-2,1,2,4],
  ["A negative solution","4^{x+3}=2^{x+1}",2,2,6,1,1,-5],
  ["A half-step solution","2^{3x+1}=2^{x+6}",2,3,1,1,6,"5/2"]
] as const){
  const side=(m:number,n:number)=>(m===0?String(n):(m===1?"":m===-1?"-":String(m))+"x"+(n?sign(n):""));
  ask(title,"Find the real solution of ~"+equation+"~.","sameBase",[b,a,k,c,h,0],answer,
    "Express both sides as powers of "+b+". Multiply every part of an exponent when changing base.",
    "In base "+b+" we have ~"+power(b,side(a,k))+"="+power(b,side(c,h))+"~.",
    "Equate indices. Rearranging gives ~"+side(a-c,0)+"="+(h-k)+"~, hence ~x="+answer+"~. Substitution gives index "+(a*(h-k)/(a-c)+k)+" on both sides.");
}
ask("Parallel index expressions","How many real solutions has ~3^{x+2}=3^{x-1}~?","sameBase",[3,1,2,1,-1,0],0,
  "Match the exponents and subtract x from both sides.","The equation requires ~x+2=x-1~.","This would give ~2=-1~, so there are no real solutions.");
ask("An identity in disguise","For which real x does ~4^{x+1}=2^{2x+2}~ hold?","sameBase",[2,2,2,2,2,-1],"All real x",
  "Write 4 as a square of 2.","The left side is ~2^{2(x+1)}=2^{2x+2}~.","The exponents agree for every real x.",["x = 0 only","x = 1 only","All real x","No real x"]);

// 206–208
section("Exit check",mixed,3,[206,207,208],"Check a prime product, simplify a signed quotient and solve an index equation.");
ask("Exit · Prime bases","Write 588 as a product of its prime factors. Use index notation to group repeated primes.","ladder",[588,0],588,
  "Remove the factors of 2 and then look for a small odd divisor.","Two divisions by 2 give 147. Divide by 3 to leave 49.","Since ~49=7^2~, the product is ~2^2\\times3\\times7^2~.","product");
ask("Exit · Signed divisor","For non-zero x, simplify ~\\frac{18x^3}{6x^{-2}}~.","indexMove",[3,-2,1],"3x^5",
  "Subtract the whole index below the bar.","The coefficient is ~18/6=3~. The index is ~3-(-2)=5~.","The result is ~3x^5~ for ~x\\ne0~.","collected");
ask("Exit · Match the bases","What is x if ~2^{x+2}=128~?","sameBase",[2,1,2,0,7,1],5,
  "Write 128 as a power of 2.","The equation becomes ~2^{x+2}=2^7~.","Matching exponents gives ~x+2=7~, so ~x=5~.");

export const indicesDeck=assemble(course[12],groups,cards,{model:"powerOrTimes",seed:[3,4]},{
  hook:"A student sees that two squared equals two times two. Would that shortcut still work with three squared?",
  objective:"Write prime products, use the laws of indices and solve equations with equal bases. In the Extended sections, connect rational powers to real roots.",
  success:"I can explain the rule I chose, keep the original restrictions and verify a solution by substitution.",
  codes:"C1.1 / E1.1 · C1.7 / E1.7 · C2.4 / E2.4",
  homework:"Starting at index 3, build a table of powers of 4 down to index −3. Explain each move. Use the table to solve ~4^x=1/16~. Extended challenge: solve ~8^x=4^{x+1}~.",
  examples,
  notes:[
    ["Count factors","The index records the number of equal factors for a positive integer power. For prime products every base must itself be prime."],
    ["Multiply or divide","For the same non-zero base, ~a^m a^n=a^{m+n}~ and ~a^m/a^n=a^{m-n}~. Treat different bases separately."],
    ["Power of a power","For positive integer powers, ~(ax^m)^n=a^nx^{mn}~. Every bracketed factor is raised to n."],
    ["Zero and negatives","For a non-zero base, ~a^0=1~ and ~a^{-n}=1/a^n~. Keep any restriction from the original expression."],
    ["Extended · rational powers","For positive a and positive integer n, ~a^{m/n}=(\\sqrt[n]{a})^m~. An even root of a real number requires a non-negative input."],
    ["Equations","Use a common positive base other than 1. Equate the exponents and check the solution in the original equation."]
  ]
});
