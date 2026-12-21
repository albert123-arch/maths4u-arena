import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {EquationsModel} from "./public-equations-tools";

const {groups,cards,examples,section,ask}=lessonCards<EquationsModel|"sameBase">();
const linear="equations-linear",model="equations-model",fractions="equations-fractional";
const direct="indices-ii-direct-index-equations",powers="indices-ii-common-base-equations";

// Part 1 · Reverse operations and balance the two sides
section("Reverse a number machine",linear,7,[1,3,6],"Undo the last operation first and check by running the input forwards.",
  ["Two operations","A number is multiplied by 6 and then increased by 5. The output is 47. Subtract 5 to recover 42, then divide by 6. The input 7 works because ~6(7)+5=47~."]);
ask("Work back from 43","A machine multiplies its input by 5 and then adds 8. The output is 43. What was the input?","lnMachine",[5,8,43,0],7,
  "Undo the addition first.","Before adding 8 the machine had ~43-8=35~.","Divide 35 by 5 to get 7.");
ask("A different order","A number is increased by 8 and the result is multiplied by 5 to give 45. Find the number.","lnMachine",[5,8,45,1],1,
  "What happened immediately before reaching 45?","Undo the multiplication to get ~45\\div5=9~.","Subtract 8 to get 1. Check that ~5(1+8)=45~.");
ask("Choose the return journey","A machine subtracts 6, then multiplies by 4. Which sequence recovers its input from any output?","lnMachine",[4,-6,36,1],"Divide by 4, then add 6",
  "Start at the output end.","Division by 4 undoes the final multiplication.","Adding 6 then restores the input.",["Add 6, then divide by 4","Divide by 4, then add 6","Subtract 6, then divide by 4","Multiply by 4, then add 6"]);
ask("Negative output","A machine multiplies a number by 3 and subtracts 11. It shows −26. Find the input.","lnMachine",[3,-11,-26,0],-5,
  "Undo subtracting 11 by adding 11.","This gives ~3x=-26+11=-15~.","Divide by 3 to obtain ~x=-5~.");
ask("An input between integers","A number is doubled and 7 is added. The result is 10. Give the exact input.","lnMachine",[2,7,10,0],"3/2",
  "Do not round the last division.","Subtracting 7 gives ~2x=3~.","Divide by 2 to get ~x=\\frac32~.");
ask("Two routes, one output","Machine A calculates ~4x+3~. Machine B calculates ~4(x+3)~. Both show 24. Enter the input for A, then the input for B.","lnMachine",[4,3,24,0],"21/4,3",
  "Switch the order in the model and undo each route.","For A, subtract 3 then divide by 4 to get ~21/4~.","For B, divide 24 by 4 first and then subtract 3 to get 3.","ordered");
ask("A zero at the end","The machine adds 7 before multiplying by 9. Which input gives zero?","lnMachine",[9,7,0,1],-7,
  "Only zero gives zero when multiplied by 9.","The intermediate value must be ~x+7=0~.","Subtract 7 to find ~x=-7~.");

section("Keep both sides equal",linear,7,[8,10,12,14],"Use the same operation on both sides. Substitute into the original equation.",
  ["A negative coefficient","Solve ~9-2x=17~. Subtract 9 from both sides to get ~-2x=8~. Divide both sides by −2 to obtain ~x=-4~. Checking gives ~9-2(-4)=17~."]);
ask("The same change","Which operation removes the constant from the left of ~5x-13=22~ in one step?","lnMove",[5,-13,0,22,1],"Add 13 to both sides",
  "What cancels −13?","Adding 13 on the left gives 5x.","Adding 13 on the right preserves equality and gives ~5x=35~.",["Subtract 13 from both sides","Add 13 on the left only","Add 13 to both sides","Divide both sides by 13"]);
ask("A single negative","Solve ~-7x=56~.","lnBalance",[-7,0,0,56,-7,1],-8,
  "Divide by the signed coefficient.","Calculate ~56\\div(-7)~.","The answer is −8. The check is ~(-7)(-8)=56~.");
ask("An unknown subtracted","Solve ~18-x=31~.","lnMove",[-1,18,0,31,1],-13,
  "First isolate −x.","Subtract 18 from both sides to give ~-x=13~.","Multiply by −1. The solution ~x=-13~ gives ~18-(-13)=31~.");
ask("A negative fraction","Solve ~6x+17=8~ exactly.","lnBalance",[6,17,0,8,-2,2],"-3/2",
  "The right side is smaller than the constant on the left.","Subtract 17 to get ~6x=-9~.","Dividing by 6 gives ~x=-\\frac32~. The left side becomes ~-9+17=8~.");
ask("Verify a claim","A learner proposes ~x=-3~ for ~8-5x=23~. What value does the left side give?","lnBalance",[-5,8,0,23,-3,1],23,
  "Write the negative input inside brackets.","The product ~(-5)(-3)~ is 15.","The left side is ~8+15=23~, confirming the solution.");
ask("Reverse the sides","Solve ~-28=4x-16~.","lnMove",[0,-28,4,-16,1],-3,
  "The equality can be read from either direction.","Write ~4x-16=-28~ and add 16 to both sides.","Divide ~4x=-12~ by 4. The solution is ~x=-3~.");
ask("One legal division","Which operations preserve the solution set of ~-4x=12~?","lnMove",[-4,0,0,12,1],"Divide both sides by −4|Add 4 to both sides",
  "Test whether the operation can be undone.","Adding 4 to both sides is reversible. Dividing by −4 is reversible too.","Multiplying by zero would remove all information, and adding only on the left would change the equation.",["Divide both sides by −4","Add 4 to both sides","Multiply both sides by zero","Add 4 to the left side only"]);

section("Unknowns on both sides",linear,9,[15,17,19,20],"Collect the unknown terms on one side and interpret the final statement.",
  ["Balance before dividing","For ~7x-4=3x+16~, subtract 3x from both sides to get ~4x-4=16~. Add 4, then divide by 4. Both sides equal 31 at ~x=5~."]);
ask("Two positive coefficients","Solve ~9x+7=4x+42~.","lnMove",[9,7,4,42,1],7,
  "Remove 4x from both sides.","The new equation is ~5x+7=42~, so ~5x=35~.","Divide by 5 to obtain ~x=7~. Both sides equal 70.");
ask("The larger coefficient on the right","Solve ~3x+26=8x-9~.","lnMove",[3,26,8,-9,1],7,
  "A negative coefficient after subtraction is fine.","Subtract 8x and then subtract 26 to get ~-5x=-35~.","Divide both sides by −5 to get 7.");
ask("A negative solution","Solve ~5x+18=2x-3~.","lnMove",[5,18,2,-3,1],-7,
  "Group the x terms on the left.","Subtract 2x to get ~3x+18=-3~. Subtracting 18 gives ~3x=-21~.","Divide by 3. Both sides are −17 when ~x=-7~.");
ask("A fraction balances","Solve ~7x-4=3x+3~ exactly.","lnBalance",[7,-4,3,3,6,4],"7/4",
  "Move the 3x before dividing.","After subtracting 3x and adding 4, ~4x=7~.","The solution is ~\\frac74~. Both sides then equal ~\\frac{33}4~.");
ask("An impossible balance","How many solutions does ~6x+2=6x-9~ have?","lnMove",[6,2,6,-9,1],"None",
  "What happens when the x terms cancel?","Subtracting 6x from both sides gives ~2=-9~.","That statement is false for every x. There is no solution.",["None","Exactly one","Every real number works"]);
ask("Both sides identical","Which statement describes ~-3x+8=8-3x~?","lnMove",[-3,8,-3,8,1],"Every real number works",
  "Put the two terms on the right in the same order as on the left.","After subtracting the same terms, ~0=0~ remains.","This is always true, so every real x is a solution.",["Only zero works","No solution","Every real number works"]);
ask("A zero solution","Solve ~-2x+14=7x+14~.","lnBalance",[-2,14,7,14,1,1],0,
  "The constants are already equal.","Subtract 14, then subtract 7x to get ~-9x=0~.","The coefficient is non-zero, so the only solution is 0.");

section("Build the equation",model,7,[22,24,27],"Choose an unknown and interpret the solution in the original units.",
  ["Compare two plans","One plan costs $8 plus $3 per visit. Another costs $20 plus $1 per visit. Equal cost means ~8+3x=20+x~. Solving gives six visits and a common cost of $26."]);
ask("A fixed charge","A printer charges $9 per order and $4 per poster. An order costs $53. Which equation models the number ~x~ of posters?","lnMachine",[4,9,53,0],"~4x+9=53~",
  "The order charge is paid just once.","The variable charge for x posters is ~4x~ dollars.","Add 9 and equate the result to 53. This gives 11 posters.",["~9x+4=53~","~4(x+9)=53~","~4x+9=53~","~53x=4+9~"]);
ask("A shared total","Lena has 12 more tokens than Tom. Together they have 74. How many does Tom have?","lnMove",[2,12,0,74,1],31,
  "Let Tom have x tokens.","Their total gives ~x+(x+12)=74~, so ~2x=62~.","Tom has 31 tokens. Lena has 43, giving 74 altogether.");
ask("When prices match","Studio A charges $12 plus $7 per hour. Studio B charges $36 plus $4 per hour. After how many hours do the totals agree?","lnBalance",[7,12,4,36,5,1],8,
  "Use the same number of hours for both studios.","Solve ~7x+12=4x+36~ to get ~3x=24~.","The costs agree after 8 hours, at $68.");
ask("A measured perimeter","A rectangle is 5 cm longer than it is wide. Its perimeter is 58 cm. Find the width in centimetres.","lnMove",[4,10,0,58,1],12,
  "Use two widths and two lengths.","Writing the width as x gives ~2x+2(x+5)=58~, so ~4x=48~.","The width is 12 cm. Two lengths of 17 cm and two widths of 12 cm give 58 cm.");
ask("Meeting levels","A tank starts with 94 litres and loses 6 litres per minute. Another starts with 14 litres and gains 4 litres per minute. After how many minutes are the amounts equal?","lnMove",[-6,94,4,14,1],8,
  "The rate for the first tank must be negative.","Set ~94-6x=14+4x~. Rearrangement gives ~80=10x~.","At 8 minutes both tanks hold 46 litres.");
ask("A time that makes sense","A club wants exactly 53 minutes of music. There is a 6-minute introduction followed by whole tracks of 4 minutes each. Can the club reach exactly 53 minutes?","lnMachine",[4,6,53,0],"No, the solution is not a whole number",
  "Solve for the track count before interpreting it.","The equation ~4x+6=53~ gives ~x=47/4=11.75~.","This solves the equation but cannot count whole tracks. Eleven give 50 minutes and twelve give 54.",["Yes, with 11 tracks","Yes, with 12 tracks","No, the solution is not a whole number","No, the equation has no real solution"]);

// Part 2 · Brackets, fractions and a common base
section("Remove brackets carefully",linear,8,[28,30,32,34],"Multiply every term by the outside factor before balancing.",
  ["Check the sign","For ~-3(x-4)=2x+2~, expansion gives ~-3x+12=2x+2~. Rearranging gives ~-5x=-10~ and ~x=2~. Both sides equal 6."]);
ask("A single bracket","Solve ~4(2x-3)=44~.","lnExpand",[4,2,-3,1,0,44,1],7,
  "You can divide by 4 before expanding.","This gives ~2x-3=11~. Add 3 to get ~2x=14~.","The answer is ~x=7~. Substitution gives ~4(14-3)=44~.");
ask("A negative multiplier","Solve ~-3(2x-5)=27~.","lnExpand",[-3,2,-5,1,0,27,1],-2,
  "What is the sign of the constant after expansion?","We have ~-6x+15=27~, so ~-6x=12~.","Divide by −6 to get −2. The original left side is ~-3(-9)=27~.");
ask("Brackets on both sides","Solve ~5(x+4)=3(2x+1)~.","lnExpand",[5,1,4,3,2,1,1],17,
  "Expand both products before collecting.","The equation becomes ~5x+20=6x+3~, so ~-x=-17~.","The answer is 17. Each side evaluates to 105.");
ask("Collect on the right","Solve ~2(3x+4)=5(x-1)+2x~.","lnExpand",[2,3,4,1,7,-5,1],13,
  "Combine the x terms on the right.","Expansion gives ~6x+8=7x-5~.","Subtract 6x and add 5 to obtain ~x=13~.");
ask("Check each sign","Solve ~-2(4x+1)=3(2-x)~.","lnExpand",[-2,4,1,3,-1,2,1],"-8/5",
  "The right bracket contributes −3x.","The expanded equation is ~-8x-2=6-3x~. Rearranging gives ~-5x=8~.","Divide by −5 to get ~-8/5~. Both original sides equal ~54/5~.");
ask("An invalid expansion","Which equation is the correct first expansion of ~3(1-2x)=-2(x-4)~?","lnExpand",[3,-2,1,-2,1,-4,1],"~3-6x=-2x+8~",
  "The second outside factor is −2.","The left side is ~3-6x~. On the right, ~(-2)(-4)=8~.","The expanded equation is ~3-6x=-2x+8~.",["~3-6x=-2x-8~","~3-6x=-2x+8~","~3-2x=-2x+8~","~3+6x=-2x+8~"]);
ask("A hidden identity","How many real values solve ~6(x-2)=3(2x-4)~?","lnExpand",[6,1,-2,3,2,-4,1],"All real values",
  "Expand before dividing by anything containing x.","Both sides expand to ~6x-12~.","Every real value works, including 2.",["Exactly one","None","All real values"]);

section("Clear numerical denominators",fractions,7,[35,37,40],"Group each numerator and multiply both sides by a common multiple.",
  ["Keep a numerator together","For ~\\frac{2x-1}{3}=\\frac{x+4}{2}~, multiply by 6. This gives ~2(2x-1)=3(x+4)~, so ~x=14~. Both original fractions equal 9."]);
ask("Clear a single divisor","Solve ~\\frac{3x-5}{4}=7~.","lnClear",[3,-5,4,0,7,1,1],11,
  "Multiply both sides by 4.","The result is ~3x-5=28~, so ~3x=33~.","Divide by 3 to get 11.");
ask("Choose an efficient multiplier","For ~\\frac{2x+1}{6}=\\frac{x-4}{9}~, give the least positive integer that clears both denominators.","lnClear",[2,1,6,1,-4,9,1],18,
  "Find the lowest common multiple of 6 and 9.","The multiples of 6 begin 6, 12, 18. The multiples of 9 begin 9, 18.","Multiplication by 18 gives ~3(2x+1)=2(x-4)~.");
ask("Two fractions","Solve ~\\frac{2x+1}{6}=\\frac{x-4}{9}~. Give an exact answer.","lnClear",[2,1,6,1,-4,9,1],"-11/4",
  "Start with a multiplier of 18.","Obtain ~3(2x+1)=2(x-4)~, so ~6x+3=2x-8~.","This gives ~4x=-11~, hence ~x=-11/4~.");
ask("Retain the whole numerator","Which line follows by multiplying ~\\frac{x+7}{5}=\\frac{3x-1}{4}~ by 20?","lnClear",[1,7,5,3,-1,4,1],"~4(x+7)=5(3x-1)~",
  "Each numerator is a group.","The left multiplier is ~20\\div5=4~. The right multiplier is ~20\\div4=5~.","Multiply each whole numerator to get ~4(x+7)=5(3x-1)~.",["~4x+7=15x-1~","~5(x+7)=4(3x-1)~","~4(x+7)=5(3x-1)~"]);
ask("Fraction against a linear term","Solve ~\\frac{5x+2}{3}=2x-4~.","lnClear",[5,2,3,2,-4,1,1],14,
  "The right side is multiplied by 3 too.","This gives ~5x+2=6x-12~.","Subtract 5x and add 12. The solution is 14 and both sides equal 24.");
ask("A sum of fractions","Solve ~\\frac{x}{3}+\\frac{x}{4}=14~.","lnClear",[1,0,3,-1,56,4,1],24,
  "Use 12 to clear both denominators. The lab places the second fraction on the right.","The lab writes ~14-x/4=(56-x)/4~. Multiplying the original equation by 12 gives ~4x+3x=168~.","The solution is ~x=24~. Check that ~8+6=14~.");

section("Recognise a power",direct,4,[41,43],"Express both sides using the same positive base greater than one.",
  ["Read the index","In ~3^x=81~, write ~81=3^4~. Different real powers of 3 have different values, so ~x=4~."]);
ask("A power of two","Solve ~2^x=128~.","sameBase",[2,1,0,0,7,3],7,
  "Double 64 once more.","Since ~64=2^6~, we have ~128=2^7~.","Equal powers of 2 give equal exponents, so ~x=7~.");
ask("A power giving one","Solve ~9^x=1~.","sameBase",[9,1,0,0,0,1],0,
  "Recall the zero index rule.","The right side is ~9^0~.","Matching exponents gives ~x=0~.");
ask("A reciprocal","Solve ~5^x=\\frac1{125}~.","sameBase",[5,1,0,0,-3,0],-3,
  "Write 125 as a power of 5 first.","We have ~125=5^3~ and ~1/125=5^{-3}~.","Therefore ~x=-3~.");
ask("The index includes a constant","Solve ~3^{x-2}=27~.","sameBase",[3,1,-2,0,3,2],5,
  "The exponent on the left is a complete expression.","Write ~27=3^3~. Hence ~x-2=3~.","Adding 2 gives ~x=5~.");

section("Extended · Match the bases",powers,6,[45,47,48],"Rewrite powers of related bases and solve the resulting linear equation in the exponents.",
  ["Use one base throughout","For ~4^x=2^{x+3}~, write the left side as ~2^{2x}~. Match ~2x=x+3~ to get ~x=3~. Both sides equal 64."]);
ask("Both powers change","Solve ~8^x=4^{x+2}~.","sameBase",[2,3,0,2,4,1],4,
  "Use 2 as the base on both sides.","We have ~2^{3x}=2^{2x+4}~, so ~3x=2x+4~.","This gives ~x=4~. Both exponents then equal 12.");
ask("A fractional index solution","Solve ~9^{x+1}=3^5~.","sameBase",[3,2,2,0,5,0],"3/2",
  "The 2 from the base change multiplies the whole exponent.","Write ~3^{2(x+1)}=3^5~. The linear equation is ~2x+2=5~.","Subtract 2 and divide by 2 to get ~x=3/2~.");
ask("A reciprocal power of four","Solve ~4^{x-1}=\\frac18~.","sameBase",[2,2,-2,0,-3,0],"-1/2",
  "Use a negative exponent on the right.","The equation becomes ~2^{2x-2}=2^{-3}~. Therefore ~2x-2=-3~.","This gives ~2x=-1~, so ~x=-1/2~.");
ask("Check the exponent line","Which equation follows from ~25^{x-1}=5^{x+4}~ after rewriting both sides with base 5?","sameBase",[5,2,-2,1,4,3],"~2(x-1)=x+4~",
  "The square in ~25=5^2~ affects the entire expression x−1.","The left side becomes ~5^{2(x-1)}~.","Set ~2(x-1)=x+4~. The full solution is ~x=6~.",["~2x-1=x+4~","~2(x-1)=x+4~","~5(x-1)=x+4~","~x-1=2(x+4)~"]);

section("Exit check",linear,5,[49,50,51],"Solve, keep exact values and check the original expressions.");
ask("Exit · Unknowns on both sides","Solve ~11x-17=4x+25~.","lnMove",[11,-17,4,25,1],6,
  "Remove 4x first.","The equation reduces to ~7x=42~.","The solution is ~x=6~, giving 49 on both sides.");
ask("Exit · A signed bracket","Solve ~-4(2x-3)=3(x+1)~ exactly.","lnExpand",[-4,2,-3,3,1,1,1],"9/11",
  "The left constant becomes positive.","Expand to get ~-8x+12=3x+3~. Hence ~11x=9~.","The solution is ~x=9/11~. Both sides give ~60/11~.");
ask("Exit · Check by substitution","For ~\\frac{3x-1}{5}=4~, what value of x makes the equation true?","lnClear",[3,-1,5,0,4,1,1],7,
  "Undo division and then undo subtraction.","Multiply by 5 to obtain ~3x-1=20~, so ~3x=21~.","The solution is 7. Check that ~(21-1)/5=4~.");

export const equationsDeck=assemble(course[33],groups,cards,{model:"lnMachine",seed:[5,8,43,0]},{
  hook:"A machine adds 8, then multiplies by 5. A second machine does those operations in the other order. If the output is the same, how could you recover the two inputs?",
  objective:"Solve linear equations with signs, brackets and numerical denominators. Compare powers of a common base and verify exact solutions.",
  success:"I can show a reversible operation on both sides, interpret the result and check a negative or fractional solution in the original equation.",
  codes:"C2.5 / E2.5 · C2.4 / E2.4",
  homework:"Create two linear equations with solution −3/2. Give one brackets and the other a numerical denominator. Show the balancing steps and check both answers. Then design a common-base equation with that solution.",
  examples,
  notes:[
    ["Inverse operations","A number machine is undone from its last operation to its first. To undo adding a negative number, subtract that negative number."],
    ["Balance","Add or subtract the same expression on both sides. Multiply or divide both sides by the same non-zero number."],
    ["Special cases","Once all x terms cancel, a true numerical statement means every real x works. A false one means there is no solution."],
    ["Brackets","Distribute a signed multiplier to every term. Keep the entire numerator grouped when clearing denominators."],
    ["Exact check","Use the original equation. Replace x by the full signed fraction and calculate both sides independently. Interpret the units and any restrictions in context."],
    ["Equal powers","For a fixed base greater than one, equal powers imply equal exponents. Extended problems may need a base change such as ~8^x=2^{3x}~ first."]
  ]
});
