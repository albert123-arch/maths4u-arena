import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-functions";

section("One output per input",reader,10,[1,2,3,4],"Read a mapping diagram from left to right. Check the arrows leaving each input. A rule must give exactly one result for every allowed input.",
  ["A shared destination","The inputs 1, 2, 3 all give output 6. This is a function because each input has exactly one output. Reading backwards from 6 would not identify just one input."]);
ask("Follow the arrows","The arrows are ~1\\to3~, ~2\\to6~, ~3\\to9~, ~4\\to12~. Enter the output of 3, the input giving 6 and the output of 4. Describe the rule in words.","s7ArrowSets",[1,3,0],[9,2,12],
  "Reverse the reading direction only for the middle request.","Follow the arrow from 3 to 9. Trace back from 6 to input 2.","The final arrow goes from 4 to 12. Each input is multiplied by three.","ordered");
ask("One operation, two directions","A machine multiplies each input by 6. Find the output for −4 and the input for an output of 42.","s7RunStages",[-4,0,6,0,0,0],[-24,7],
  "Use multiplication on the way in and division on the way back.","~(-4)\\times6=-24~.","For an output of 42 the input is ~42/6=7~.","ordered");
ask("A broken mapping","The allowed inputs are 1, 2, 3 and 4. The arrows show 1 to 3, 2 to both 6 and 9, 3 to 9, and 4 to 12. What stops this being a function?","s7ArrowSets",[3,2,0],"Input 2 has two outputs",
  "Count the arrows that leave each input rather than the arrows that arrive.","Two different inputs may lead to 9. That is allowed.","The problem is at input 2, which gives both 6 and 9. Removing either of those two arrows would fix the problem.",["Two inputs lead to 9","Input 2 has two outputs","There are four input labels","The values increase"]);
ask("One shared output","A machine sends each of the four inputs 1, 2, 3, 4 to 6. Enter the number of arrows leaving 3 and the number of inputs that could give output 6. Explain why these counts are different.","s7ArrowSets",[2,3,0],[1,4],
  "Follow arrows out of 3 and then back from 6.","Only one arrow leaves 3, so its output is certain.","All four arrows arrive at 6. There are four possible inputs when reading backwards.","ordered");

section("Run the machine",reader,12,[5,6,7,8,10,11,12],"Keep the signs on the numbers. Use the output of each box as the input of the next box.",
  ["A temperature correction","A reading x has 3 added to it. For a reading of −5 the corrected value is −2. To recover the reading from the corrected value, subtract 3."]);
ask("Step down","A machine subtracts 8. Give the outputs for inputs −3, 0 and 12 in order.","s7RunStages",[-3,0,1,-8,0,0],[-11,-8,4],
  "Apply the same subtraction to each fresh input.","~ -3-8=-11~ and ~0-8=-8~.","With input 12 the result is ~12-8=4~.","ordered");
ask("Triple and shift","A machine triples the input and adds 7. Enter the two intermediate products and then the two final outputs for inputs −2 and 5, keeping input order within each pair.","s7RunStages",[-2,0,3,7,0,0],[-6,15,1,22],
  "Write one row per input and one column per operation.","Multiply to get −6 and 15. Add 7 separately to each.","The outputs are 1 and 22.","ordered");
ask("First remove five","Starting with 2, subtract 5 then multiply by 4. Enter the number between the boxes and the output.","s7RunStages",[2,-5,4,0,0,0],[-3,-12],
  "Subtract before multiplying.","~2-5=-3~.","Multiplying −3 by 4 gives −12.","ordered");
ask("Find the input","A machine sends x to ~x+17~. Enter the inputs that give outputs 21, 0 and −3 in order.","s7RunStages",[4,0,1,17,1,0],[4,-17,-20],
  "Each output is 17 greater than the input.","The inverse action is subtract 17. From 21 and 0 this gives 4 and −17.","For the last input, ~-3-17=-20~. Adding 17 returns −3.","ordered");
ask("Division box","An input is divided by 5 to give an integer output. Find the outputs of 35 and −20, then the input that produces −9.","s7RunStages",[-9,0,5,0,1,0],[7,-4,-45],
  "Use the multiply-by-five machine backwards for division.","~35/5=7~ and ~-20/5=-4~.","To undo division by 5 multiply −9 by 5, giving −45.","ordered");
ask("Compare nearby inputs","A machine adds 2 and multiplies the result by 3. Give the outputs for 6 and 7, followed by the change in output when any input increases by 1.","s7RunStages",[6,2,3,0,0,0],[24,27,3],
  "Compare the two numbers just before the multiplication.","The numbers 8 and 9 become 24 and 27.","Adding 2 preserves the difference of 1. Tripling makes every such difference 3.","ordered");
ask("One more operation","Start with −5, add 8, multiply by 4, then subtract 10. Enter the result after each operation.","s7RunStages",[-5,8,4,-10,0,0],[3,12,2],
  "Complete one operation at a time.","~ -5+8=3~ and ~3\\times4=12~.","The final subtraction gives ~12-10=2~.","ordered");
ask("Write the mapping","Each input x is paired with a value y that is four less than x. Write the expression for y in terms of x. Enter only the expression.","s7RunStages",[7,0,1,-4,0,0],"x-4",
  "Try input 7. Which subtraction gives an output of 3?","Start with x and take away 4. Every input leads to one result.","The rule is ~y=x-4~. At 7 this gives 3.","expression");

section("Undo the last operation first",reader,13,[13,14,15,16,17,18],"Draw the arrows going backwards. Reverse both the operations and their order. Exchange a three-step puzzle with a partner.",
  ["Back from 31","A machine adds 6 and then multiplies by 3, so all its integer inputs give multiples of 3. An output of 31 is impossible for an integer input. For an output of 30, divide by 3 and then subtract 6 to recover 4."]);
ask("Which way back?","A machine multiplies by 4, then subtracts 9. Which instructions recover the starting input from the given output?","s7RunStages",[8,0,4,-9,1,0],"Add 9, then divide by 4",
  "Reverse the subtraction first.","If 9 was taken away at the end, put 9 back before dividing.","Now divide by 4. For example, output 23 becomes 32 then 8.",["Divide by 4, then add 9","Add 9, then divide by 4","Subtract 9, then divide by 4","Add 4, then multiply by 9"]);
ask("Negative output","A machine multiplies by 3 and adds 5. Its output is −16. Enter the number just before the final addition, then the input.","s7RunStages",[-7,0,3,5,1,0],[-21,-7],
  "Undo the last addition first.","Subtracting 5 from −16 gives −21.","Divide by 3 to recover −7. Check ~3(-7)+5=-16~.","ordered");
ask("An output of zero","An input has 6 subtracted from it, then is multiplied by 7. Find the input for output 0 and the input for output 28.","s7RunStages",[10,-6,7,0,1,0],[6,10],
  "Divide first because the final action was multiplication.","Dividing the two outputs by 7 gives 0 and 4.","Add 6 back to each value. The inputs were 6 and 10.","ordered");
ask("Reverse a three-box chain","Add 4, multiply by 5, then subtract 7. The final value is 8. Starting at the output, give the result after each of the three inverse operations.","s7RunStages",[-1,4,5,-7,1,0],[15,3,-1],
  "Begin by restoring the missing 7.","~8+7=15~ and ~15/5=3~.","Subtract the initial 4 to recover −1.","ordered");
ask("Spot a wrong inverse","A rule multiplies by 2 and adds 8. To reverse output 30, Jo divides by 2 then subtracts 8. Enter Jo’s proposed input, the correct input, and the actual output from Jo’s proposed input.","s7RunStages",[7,0,2,8,0,0],[7,11,22],
  "Use the original machine to check both suggestions.","Jo gets ~30/2-8=7~. Reversing the addition first gives ~(30-8)/2=11~.","Jo’s 7 gives ~2\\times7+8=22~. Only 11 returns the required 30.","ordered");
ask("Partner puzzle","The three operations are subtract 3, multiply by 6 and add 11. Your partner reports output −19. Enter the recovered input, the output for an input one unit larger and the change in output. Make a new three-operation puzzle for your partner and predict the change before testing.","s7RunStages",[-2,-3,6,11,1,0],[-2,-13,6],
  "Remove 11, divide by 6 and restore the 3.","The reverse values are −30, −5 and −2. With input −1 the output is ~(-1-3)\\times6+11=-13~.","The output increases by 6. Fixed additions leave a change unchanged, while multiplication scales it.","ordered");

section("Arrows, tables and words",reader,9,[19,20,21,22,23],"Name the input and output. Describe a rule in words, then use x and y to represent the same relationship.",
  ["A fixed bonus","A team receives 9 bonus points on top of x points earned. The total is ~y=x+9~. This differs from awarding 9 points per success, which would give ~y=9x~."]);
ask("A table of packs","The inputs x are 1, 2, 3, 4 packs. The outputs y are 7, 14, 21, 28 pens. All packs are identical. Enter the expression for y in terms of x.","s7RunStages",[3,0,7,0,0,0],"7x",
  "Every pack contributes the same number of pens.","Each group has seven pens, so the total grows by seven per pack.","For x packs the rule is ~y=7x~.","expression");
ask("Start with a reserve","The pairs are ~0\\to12~, ~1\\to13~, ~4\\to16~ and ~9\\to21~. The rule adds a fixed amount. Enter the expression for the output y using input x.","s7RunStages",[4,0,1,12,0,0],"x+12",
  "Compare the output with the input for each arrow.","Every output exceeds the corresponding input by 12.","The expression is ~x+12~. Substituting 0 gives the reserve of 12.","expression");
ask("Describe a rule in words","For a club selling tickets, x counts the tickets sold and y counts the coins collected. Which statement represents ~y=4x~?","s7CompareOffers",[6,4,4,0],"Each ticket earns four coins",
  "Check what happens when no tickets have been sold.","The rule gives zero coins for zero tickets, and four coins for one.","There is no fixed payment. Each additional ticket brings four coins.",["There are four more coins than tickets","Each ticket earns four coins","Four coins are removed from the ticket count","The ticket count is four times the number of coins"]);
ask("Find two settings","A machine first multiplies by a fixed whole number and then adds a fixed amount. An input of 0 gives 5 and an input of 3 gives 17. Enter the multiplier, the amount added and the output for input 8.","s7RunStages",[3,0,4,5,0,0],[4,5,37],
  "Use the zero input to find the second box.","Zero makes the product zero, so the addition is 5. The other pair gives ~(17-5)/3=4~ for the multiplier.","Use ~4\\times8+5=37~.","ordered");
ask("Kit boxes","A science kit uses six clips. Let x count complete kits and y count clips used. Write the rule on paper. How many clips are needed for 14 kits? How many kits use 108 clips? Enter both answers in order.","s7RunStages",[14,0,6,0,0,0],[84,18],
  "The rule multiplies the input by six.","~y=6x~ gives ~6\\times14=84~ clips.","Reverse the multiplication. ~108/6=18~ kits use 108 clips.","ordered");

section("Compare competing offers",reader,10,[24,25,26,27,28],"Decide which offer gives more at several inputs. Predict where the lead will change, then justify the prediction.",
  ["Two offers","A gives 3 credits per game. B gives 1 credit per game plus 8 extra. Four games give 12 credits under either offer. A then grows by 3 at each step while B grows by 1."]);
ask("A turning point","Offer A pays 4 points per lap. B pays 1 per lap plus a fixed 9. Enter the two totals after two laps in A, B order and then the number of laps at which the totals are equal.","s7CompareOffers",[2,4,9,0],[8,11,3],
  "A gains three more points than B for every extra lap.","At two laps A has 8 and B has 11. The gap is 3.","One more lap gives ~4\\times3=3+9=12~. The totals agree after three laps.","ordered");
ask("Predict the lead","At an exhibition A awards 2 stamps per activity. B awards one per activity and 7 welcome stamps. Which statement is true for every whole number of activities above seven?","s7CompareOffers",[7,2,7,0],"A gives more",
  "Evaluate both offers at seven before predicting the next one.","At seven activities both give 14 stamps.","Each later activity gives A two more stamps and B just one. The lead of A therefore grows.",["A gives more","B gives more","The totals always tie","The offers alternate in the lead"]);
ask("Can the totals tie?","A gives 5 points per entry and B gives one per entry plus 14. Find the first whole number of entries for which A is ahead. Enter that number, then the A and B totals there. Explain why a tie is impossible for whole entries.","s7CompareOffers",[3,5,14,0],[4,20,18],
  "A gains 4 on B per entry, starting 14 behind.","Three entries give 15 and 17, so A is behind. Four give 20 and 18.","A catches up by a multiple of 4. No whole number of jumps of 4 equals 14.","ordered");
ask("A fixed lead","Rule A gives one point for each item. Rule B gives one point per item and an extra six. Select every statement that must hold for non-negative whole inputs.","s7CompareOffers",[4,1,6,0],"B always leads by six|Both increase by one per item",
  "Compare the changes, then compare the starting values.","These rules are ~y=x~ and ~y=x+6~. Each increases by 1 per item.","B starts at 6 and stays exactly 6 ahead. A never catches B.",["The rules meet at six items","B always leads by six","Both increase by one per item","A eventually overtakes B"]);
ask("Donations for a reading challenge","A sponsor donates 4 coins per chapter read. Another donates one coin per chapter plus 15 coins. Write both functions using x chapters and y coins. Give their donations after eight chapters in order, then how many chapters would earn 36 coins from each sponsor separately, in the same order.","s7CompareOffers",[8,4,15,0],[32,23,9,21],
  "Write ~y=4x~ and ~y=x+15~. Use the inverse operation for each offer.","For eight chapters the totals are ~4\\times8=32~ and ~8+15=23~ coins.","To receive 36 coins requires ~36/4=9~ chapters for the first offer and ~36-15=21~ for the second.","ordered");

section("Independent check",reader,6,[29,30,31],"Check a mapping, reverse a machine and describe a linear rule.");
ask("Exit · missing arrow","The only arrows from the allowed inputs 1, 2, 3, 4 are 1 to 3, 2 to 3 and 4 to 9. Give the number of the input missing an arrow and the number of arrows you must add from it to make a function.","s7ArrowSets",[4,3,0],[3,1],
  "Sharing a destination is allowed. Every input needs a destination.","The input 3 has no output. The other three inputs have one each.","Draw one arrow from 3 to any single allowed output. The rule now has one output per input.","ordered");
ask("Exit · recover the input","A machine adds 5, multiplies by 4 and subtracts 6. The output is 22. Enter all three results while working backwards from 22.","s7RunStages",[2,5,4,-6,1,0],[28,7,2],
  "Begin by undoing subtraction.","~22+6=28~. Divide 28 by 4 to get 7.","Subtract 5 to recover the input 2.","ordered");
ask("Exit · replace words","A game gives each player nine starting tokens in addition to x tokens they collect. Enter the expression for their total y using x.","s7RunStages",[6,0,1,9,0,0],"x+9",
  "The starting tokens are awarded once.","Begin with x collected tokens. Add the nine fixed tokens.","The rule is ~y=x+9~. When ~x=0~ the player still has nine.","expression");

export const simpleFunctionsDeck=assemble(lowerLessons[47],groups,cards,{model:"s7ArrowSets",seed:[3,2,0]},{
  hook:"Two inputs lead to the same output. Is the machine broken? Trace the arrows from each input and decide what a function must guarantee.",
  objective:"Identify functions, generate integer outputs, recover inputs by reversing operations and translate between words, arrows, tables and linear rules.",
  success:"I can check every input, reverse a three-step machine and explain how two rules change when their shared input grows.",
  codes:"7As.03 · 7As.04 · TWM.02 · TWM.03",
  homework:"Build a machine with three reversible operations and a secret input. Give a partner the output and the operations. Check the recovered input forwards. Write two sponsorship rules of your own, one for a rate and one for a fixed bonus plus one per item. Predict a tie or explain why there is none.",
  examples,notes:[
    ["Function","Each allowed input has exactly one output. Several inputs may share an output."],
    ["Reverse","Undo the last operation first. Check by running the recovered input through the original machine."],
    ["Words","Name both variables and their units. A rate per item multiplies the input. A fixed bonus is added once."],
    ["Change","Compare the outputs for neighbouring inputs. A fixed addition preserves the change and a multiplication scales it."],
    ["Domain","When the input counts whole items, a fractional solution cannot give an actual tie."]
  ]
});
