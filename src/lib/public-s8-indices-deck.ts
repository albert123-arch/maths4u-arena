import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-integer-calculations",families="lower-0862-s8-factors-multiples";

section("The step before one",reader,7,[1,2,4,6],"Trace a table in both directions and explain why a non-zero base to power zero has value one.",
  ["Walk backwards","The powers of six run ~6^3=216~, ~6^2=36~, ~6^1=6~. Each step divides by six. The next value is ~6^0=6\\div6=1~. This argument uses a non-zero base."]);
ask("Fill a gap","From ~4^3=64~, work backwards. Give ~4^2~, ~4^1~ and ~4^0~ in order.","s8PowerSteps",[4,0,0],[16,4,1],
  "Divide by four each time.","The next two lower powers are 16 and 4.","The last division gives one.","ordered");
ask("Why one?","Which calculation explains the step from ~9^1~ to ~9^0~?","s8PowerSteps",[9,0,0],"Divide nine by nine",
  "One step backwards reverses multiplication by nine.","The starting value is nine.","Dividing nine by nine gives one. Subtracting nine would destroy the multiplication pattern.",["Subtract nine from nine","Divide nine by nine","Multiply nine by zero"]);
ask("Keep one base","Give ~7^0~ and ~7^2~ in order.","s8PowerSteps",[7,0,0],[1,49],
  "Start at index one.","Divide seven by seven to get one.","Multiply seven by seven to reach 49.","ordered");
ask("A sign outside","Calculate ~(-8)^0~ and ~-8^0~ in order.","s8PowerSteps",[8,0,0],[1,-1],
  "Look carefully at the brackets.","The first base is non-zero and raised to zero, so the first answer is one.","The second expression is the negative of ~8^0~, which gives −1.","ordered");
ask("Spot the constant row","Give the values of ~1^5~ and ~1^0~.","s8PowerSteps",[1,0,0],[1,1],
  "What happens when a value is multiplied by one?","Five copies of one give one.","Every backwards step divides by one, keeping the result at one.","ordered");
ask("Index or value?","The value of ~3^k~ is 243. Give ~k~, then the value at the next index.","s8PowerSteps",[3,5,0],[5,729],
  "Count from index zero with value one.","The values are 1, 3, 9, 27, 81 and 243. Five steps reach 243.","A sixth multiplication gives 729.","ordered");

section("Join two products",reader,9,[7,10,12,14,17,22],"Keep the base when it is shared. Count all its copies to find the new index.",
  ["Product law","Expanding ~5^3\\times5^2~ gives three fives followed by two more. There are five copies altogether, so the answer is ~5^5~. In general ~a^m\\times a^n=a^{m+n}~ for the positive bases used here."]);
const joins=[[2,4,2],[3,2,3],[5,1,3],[7,0,2],[4,3,1]];
for(const [a,m,n] of joins){
  ask("Expand "+a+" to indices "+m+" and "+n,"Write ~"+a+"^"+m+"\\times"+a+"^"+n+"~ as a single power of "+a+". Give the new index and the numerical value.",
    "s8Copies",[a,m,n,0,0],[m+n,a**(m+n)],"Count factors in both rows. Index zero contributes no copies.",
    "There are ~"+m+"+"+n+"="+(m+n)+"~ copies altogether.","The product is ~"+a+"^"+(m+n)+"="+a**(m+n)+"~.","ordered");
}
ask("An incorrect rule","Which expression equals ~3^4\\times3^3~?","s8Copies",[3,4,3,0,0],"3⁷",
  "Only one kind of factor appears.","Four copies and three more make seven.","The base stays three. Adding the two indices gives seven.",["9⁷","3⁷","3¹²"]);
ask("Find the missing index","Find ~k~ when ~6^k\\times6^2=6^5~.","s8Copies",[6,1,2,0,0],3,
  "How many extra sixes are needed?","The index equation is ~k+2=5~.","Three more copies are needed.");
ask("Can the rule be used?","Why cannot ~2^3\\times5^2~ be simplified to ~2^5~ by adding indices?","s8Copies",[2,3,2,0,0],"The two bases are different",
  "Compare the actual factors with the five twos in the model.","This product contains three twos and two fives.","The product rule for adding indices requires a single shared base.",["Both indices are positive","The two bases are different","The index three is odd"]);
const missing=[[2,5,8],[3,1,5],[4,3,6],[5,4,4],[8,2,5],[9,0,3],[6,2,6],[7,1,4]];
for(const [a,given,total] of missing){
  const k=total-given;
  ask("Complete a product of "+a+"s","Given ~"+a+"^"+given+"\\times"+a+"^k="+a+"^"+total+"~, give the missing index ~k~ and the value of the missing power.",
    "s8Copies",[a,given,1,0,0],[k,a**k],"Start from the total count and remove the known copies.",
    "The index is ~"+total+"-"+given+"="+k+"~.","The missing factor is ~"+a+"^"+k+"="+a**k+"~.","ordered");
}

section("Test a conjecture",reader,9,[23,26,29,32,36],"Compare powers with different bases. Use a counterexample to show why swapping the base and index can change the value.",
  ["Check the order","~2^5=32~ but ~5^2=25~. Here the smaller base wins. Compare ~2^3~ with ~3^2~ before deciding whether that always happens."]);
ask("Neighbours in the table","Give ~2^5~ and ~3^4~ in order.","s8PowerSteps",[3,4,0],[32,81],
  "The smaller index belongs to the larger base.","Five twos give 32.","Four threes give 81. Here a smaller index gives a larger result.","ordered");
ask("Does a larger base win?","Evaluate ~5^2~ and ~4^3~.","s8Swap",[5,2,0],[25,64],
  "Use the swap tool to read the first power. Change the inputs to test the second.","Two fives give 25.","Three fours give 64. This time the larger base gives the smaller value.","ordered");
ask("Add or multiply","Calculate ~2^3+2^2~ and ~2^3\\times2^2~ in order.","s8Copies",[2,3,2,0,0],[12,32],
  "The product rule does not apply to a sum.","The values are eight and four, with sum 12.","The product joins five factors of two, giving 32.","ordered");
ask("Repeat a power","Give the index when ~3^2\\times3^2~ is written as a power of three. Then give the sum ~3^2+3^2~.","s8Copies",[3,2,2,0,0],[4,18],
  "Read the operation signs.","The product has four threes.","The sum is nine plus nine, which equals 18.","ordered");
ask("Change both groups","Start from ~2^2\\times2^4~. Increase the first index by one and decrease the second by one. Give the original and new product values.","s8Copies",[2,2,4,0,0],[64,64],
  "Count the total number of twos.","There are six copies before the change.","There are still six after the change, so both values are 64.","ordered");
ask("Use a common base","Rewrite ~8\\times2^4~ as a power of two. Give its index and value.","s8Copies",[2,3,4,0,0],[7,128],
  "Write eight as a product of twos.","Eight contributes three copies. Four more make seven.","Two to power seven is 128.","ordered");
ask("Find a tie","Calculate ~2^4~ and ~4^2~. Give both values even if they are equal.","s8Swap",[2,4,0],[16,16],
  "Expand each product separately.","Four twos make 16.","Two fours also make 16. Different bases can give equal values.","ordered");
const swaps=[[2,3],[3,4],[4,5],[3,6],[2,7],[5,3],[6,2]];
for(const [a,b] of swaps){
  ask("Swap "+a+" and "+b,"Compare the pair ~"+a+"^"+b+"~ and ~"+b+"^"+a+"~ by giving their numerical values in that order.",
    "s8Swap",[a,b,0],[a**b,b**a],"Use the index to count equal factors each time.",
    "Multiplying "+b+" copies of "+a+" gives "+a**b+".","Multiplying "+a+" copies of "+b+" gives "+b**a+". The "+(a**b>b**a?"first":"second")+" power is larger.","ordered");
}

section("Cancel copies",reader,9,[37,41,45,46,48,51],"Cancel one matching factor at a time and use subtraction to count how many are left.",
  ["Division law","For ~7^5\\div7^2~, two of the five sevens cancel, leaving ~7^3~. For non-zero ~a~ and whole indices ~m\\geq n~, ~a^m\\div a^n=a^{m-n}~. Equal indices give a quotient of one."]);
const divisions=[[2,6,2],[3,5,2],[4,6,5],[5,4,1],[6,3,3],[7,5,3],[8,2,0],[9,4,3],[10,6,2]];
for(const [a,m,n] of divisions){
  ask("Cancel in base "+a,"For ~"+a+"^"+m+"\\div "+a+"^"+n+"~, give the index of the simplified power of "+a+" and the value of the quotient.",
    "s8Copies",[a,m,n,1,0],[m-n,a**(m-n)],"Remove one matching copy from the top and bottom for each copy below.",
    "The remaining index is ~"+m+"-"+n+"="+(m-n)+"~.",
    m===n?"The equal non-zero powers divide to give one.":"The quotient is ~"+a+"^"+(m-n)+"="+a**(m-n)+"~.","ordered");
}
ask("Always check the base","Which step in an argument for ~a^0=1~ needs ~a\\ne0~?","s8Copies",[4,3,3,1,0],"Dividing a power by itself",
  "Could the proposed divisor be zero?","When the base is non-zero, a positive power divided by itself is one.","A zero divisor would make this step invalid.",["Writing the base twice","Dividing a power by itself","Counting the copies"]);
const reverse=[[2,6,3],[3,5,1],[4,4,0],[5,5,3],[7,3,1]];
for(const [a,m,r] of reverse){
  ask("Recover the divisor for base "+a,"Solve ~"+a+"^"+m+"\\div "+a+"^k="+a+"^"+r+"~. Give ~k~ and then the numerical value of the divisor.",
    "s8Copies",[a,m,1,1,0],[m-r,a**(m-r)],"The number of factors removed is the missing index.",
    "Since ~"+m+"-k="+r+"~, the index removed is "+(m-r)+".",
    "The divisor is ~"+a+"^"+(m-r)+"="+a**(m-r)+"~. Multiply the divisor by the stated quotient to check.","ordered");
}

section("Repeat a whole group",reader,10,[52,54,56,60,64,67,69],"Distinguish multiplying two powers from raising a power to another power.",
  ["Groups of copies","~(3^2)^4~ means four groups of two threes. There are eight threes, so ~(3^2)^4=3^8~. In contrast, ~3^2\\times3^4~ joins two groups and gives ~3^6~."]);
ask("Four groups","When ~(2^3)^4~ is written as a power of two, what is its index?","s8Copies",[2,3,4,2,0],12,
  "Count how many copies occur in each group.","There are four groups of three twos.","The total count is ~4\\times3=12~.");
ask("A hidden outer index","Find ~k~ in ~(5^3)^k=5^{15}~.","s8Copies",[5,3,2,2,0],5,
  "Each group contains three copies.","The number of groups satisfies ~3k=15~.","Divide by three to obtain five.");
ask("Beware a close answer","A student writes ~(3^2)^3=3^5~. What is the correct index on the right?","s8Copies",[3,2,3,2,0],6,
  "Count groups before deciding whether to add.","The outer three repeats the entire inner power three times.","Two copies in each of three groups give six copies.");
const contrasts=[[2,2,3],[3,1,5],[4,2,2],[5,4,2],[6,3,3],[7,5,1],[8,0,4],[9,3,0],[10,6,2]];
for(const [a,m,n] of contrasts){
  ask("Join or repeat in base "+a,"Give the final indices on base "+a+" for ~"+a+"^"+m+"\\times"+a+"^"+n+"~ and ~("+a+"^"+m+")^"+n+"~, in order.",
    "s8Copies",[a,m,n,0,0],[m+n,m*n],"Use Multiply to join and Repeat for the power of a power.",
    "Joining gives ~"+m+"+"+n+"="+(m+n)+"~ copies.",
    "Repeating gives ~"+m+"\\times"+n+"="+m*n+"~ copies."+(m*n===0?" The second expression equals one.":""),"ordered");
}
ask("Both laws at once","Simplify ~(2^3)^2\\div2^4~. Give the final index on two, then the value.","s8Copies",[2,3,2,2,0],[2,4],
  "Finish the repeated group first.","The outer power makes six copies and four cancel.","The remaining two copies give ~2^2=4~.","ordered");
ask("Join and then cancel","Write ~5^2\\times5^4\\div5^3~ as a single power of five. Give the index and value.","s8Copies",[5,6,3,1,0],[3,125],
  "Find the total copies before dividing.","Two plus four gives six and subtracting three leaves three.","Five cubed equals 125.","ordered");
ask("A bracket around a quotient","For ~(3^5\\div3^3)^2~, give the index of three inside the bracket after simplification and then the final index.","s8Copies",[3,5,3,1,0],[2,4],
  "Divide inside the bracket.","Removing three copies from five leaves two.","Repeating two copies twice gives four.","ordered");
ask("A power in the denominator","Calculate ~4^6\\div(4^2)^2~. Give the remaining index and the value.","s8Copies",[4,6,4,1,0],[2,16],
  "How many factors does the denominator contain?","The divisor has four copies of four.","Two copies remain. Their product is 16.","ordered");
ask("A matching pair","Find ~k~ and the common value in ~2^k\\times2^2=(2^3)^2~.","s8Copies",[2,3,2,2,0],[4,64],
  "Find the index on the right.","Three times two is six, so ~k+2=6~.","The missing index is four. Both expressions equal 64.","ordered");
ask("The whole bracket","Which statement explains why ~(a^m)^n=a^{mn}~ for positive whole numbers?","s8Copies",[3,2,4,2,0],"There are n groups of m equal factors",
  "Expand the outer power without expanding the inner one.","The outer exponent gives the number of identical brackets.","Each bracket contains m copies of a. Counting all n groups gives mn.",["There are n groups of m equal factors","The base must be added to itself","The indices always add"]);

section("Prime powers",families,6,[70,72,73],"Use a prime decomposition before applying the index laws.",
  ["Square a composite base","Since ~18=2\\times3^2~, its square is ~2^2\\times3^4~. Squaring a product doubles the count of every prime factor."]);
const primesInPower=[[12,2,2,1],[18,3,1,2],[24,2,3,1],[36,3,2,2]];
for(const [a,n,m,r] of primesInPower){
  ask("Count primes in a power of "+a,"For ~"+a+"^"+n+"~, give the exponents of two and three in its prime factorisation.",
    "tree",[a,a===18?3:a===36?6:4,1],[m*n,r*n],"Find the prime leaves of the base first.",
    "One copy of "+a+" contains "+m+" factor"+(m===1?"":"s")+" of two and "+r+" factor"+(r===1?"":"s")+" of three.",
    "There are "+n+" identical copies. The resulting prime product is ~2^"+m*n+"\\times3^"+r*n+"~.","ordered");
}

section("Explain a shortcut",reader,5,[74,76,77],"Rewrite different bases before combining powers. Verify an answer with a second method.",
  ["Powers of two in disguise","~8^2\\div4=2^6\\div2^2=2^4=16~. Check by calculating ~64\\div4~ directly."]);
ask("Two names for a base","Express ~4^3\\times2^2~ as a power of two. Give the index and the value.","s8Copies",[2,6,2,0,0],[8,256],
  "Write each four as two twos.","Three fours provide six twos, plus two more.","Eight factors of two give 256.","ordered");
ask("Two nines","For ~9^2\\div3^3~, give the remaining index of three and the numerical value.","s8Copies",[3,4,3,1,0],[1,3],
  "Rewrite nine as a square.","Two nines give four threes, so three cancel.","One copy of three remains. Its index is one and its value is three.","ordered");
ask("A missing equal power","Solve ~8^2=4^k~. Give the common index when both are written as powers of two, then ~k~.","s8Copies",[2,3,2,2,0],[6,3],
  "Both bases can be built from twos.","The first power is ~2^6~ and the second is ~2^{2k}~.","The common index is six, giving ~k=3~.","ordered");
ask("A power with no copies left","Evaluate ~25^2\\div5^4~. Give the remaining index of five and the value.","s8Copies",[5,4,4,1,0],[0,1],
  "Each 25 has two fives.","The quotient has equal numbers of fives above and below, so its index is zero.","A non-zero power divided by itself equals one.","ordered");

section("Exit · choose the law",reader,5,[78,79,80],"Identify the operation, then justify your exponent.");
ask("Exit · division","Find ~k~ if ~7^6\\div7^k=7^2~.","s8Copies",[7,6,1,1,0],4,
  "Count the copies removed.","The difference ~6-k~ must equal two.","Four copies are removed, so the index is four.");
ask("Exit · product or repeat","Give the indices on base four for ~4^2\\times4^5~ and ~(4^2)^5~.","s8Copies",[4,2,5,2,0],[7,10],
  "Compare two groups with five groups.","The product has ~2+5=7~ copies.","The repeated power has ~2\\times5=10~ copies.","ordered");
ask("Exit · check the value","Evaluate ~6^0+2^4\\div2^2~.","s8PowerSteps",[6,0,0],5,
  "Start with the powers and the division.","Six to power zero is one. The quotient is ~2^2=4~.","The sum is five.");

export const indexPatternsDeck=assemble(lowerLessons[91],groups,cards,{model:"s8Swap",seed:[3,4,0]},{
  hook:"Does swapping a base and its index always change the answer? Look for a tie and an example where the smaller base wins.",
  objective:"Use zero and positive indices, combine or cancel matching factors and justify the difference between a product and a power of a power.",
  success:"I can use a counterexample, explain index zero and count factors before applying an index law.",
  codes:"8Ni.05 · 8Ni.03 · TWM.02 · TWM.03 · TWM.04",
  homework:"Compare swapped powers for three different pairs of positive integers. Include a tie. Use a diagram of equal factors to explain one multiplication rule and one division rule to a partner.",
  examples,notes:[
    ["Zero index","For a non-zero base, ~a^0=1~ because equal non-zero powers divide to give one."],
    ["Multiplication","For the same base, join the factors. Add the indices."],
    ["Division","For a common non-zero base, cancel corresponding factors. Subtract the divisor index from the dividend index."],
    ["Repeat a power","The outer exponent counts groups. Multiply the two indices."],
    ["Different bases","Rewrite as powers of a common base where possible. Check the operation before choosing a rule."]
  ]
});
