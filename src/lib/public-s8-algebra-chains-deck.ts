import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-expressions",equations="lower-0862-s8-equations-intervals";

section("Six missing-card challenges",reader,14,[1,2,3,4,5,6],"Copy each chain with gaps. Decide whether to work forwards or backwards. Check by reading every arrow in order.",
  ["Use both ends","Start at three, multiply by four, add an unknown amount and divide by two to finish at ten. The first middle card is 12. Going backwards gives 20 before division. The missing operation adds eight."]);
ask("The two hidden middle cards","Start with 7. Multiply by 4, subtract 9 and divide by 3. The end card is 19/3. Give the two middle numbers in order.","s8Chain",[7,4,-9,3,1],[28,19],
  "Work from opposite ends and check the subtraction.","The first card is ~7\\times4=28~. Multiply the end by three to recover 19.","Subtracting nine from 28 indeed gives 19.","ordered");
ask("A start below zero","A chain multiplies by 5, adds 17 and divides by 2. It ends at −4. Give the start and the card just before division.","s8Chain",[-5,5,17,2,3],[-5,-8],
  "Reverse the arrow order and use inverse operations.","Double −4 to get −8. Subtract 17 to get −25.","Dividing by five recovers −5. Check that ~(-5)(5)+17=-8~.","ordered");
ask("A blank multiplier","Start at 6, multiply by a missing whole number, add 4 and divide by 8 to reach 5. Find the multiplier.","s8Chain",[6,3,4,8,2],6,
  "Adjust the multiplier only after predicting it.","Before the division there must be 40, so the product before adding four is 36.","Since ~6m=36~, the missing multiplier is six.");
ask("Signed change","A chain starts at 8, multiplies by 3, adds a signed number and divides by 5 to end at 2. Which signed number is added?","s8Chain",[8,3,0,5,0],-14,
  "Find the target immediately before division.","The product is 24. To finish at two the next number must be ten.","The required change is ~10-24=-14~, which subtracts fourteen.");
ask("An exact divisor","Begin at −7, multiply by 4 and then add 10. Dividing by a positive integer leaves −3. Find the divisor.","s8Chain",[-7,4,10,1,2],6,
  "Evaluate up to the missing operation.","The dividend is ~-28+10=-18~.","The divisor is ~(-18)\\div(-3)=6~.");
ask("Two starts reveal two cards","A chain multiplies by m and adds b. Input 2 gives 13 and input 5 gives 25. Find m and b, in that order.","s8Chain",[2,2,3,1,0],[4,5],
  "Compare differences so the same addition cancels.","The output rises by twelve when the input rises by three, so ~m=12/3=4~.","Input two now gives ~8+b=13~, so b is five. The other start gives ~20+5=25~.","ordered");

section("Design a second chain",reader,14,[7,8,9,10,11],"Use at least three trials including zero and a negative input. Replace the input by x to explain why a match lasts.",
  ["Two chains for any input","Adding three then multiplying by four gives ~4(x+3)~. Multiplying by four then adding twelve gives ~4x+12~. The distributive law proves a match for all x."]);
ask("Same cards, different order","From input 4, add 5 then double. In the second chain double then add 5. Give the outputs in order.","s8ChainOrder",[4,2,5,5,0],[18,13],
  "Record the middle cards before continuing.","In the first chain nine doubles to eighteen.","In the second chain eight increases to thirteen. The five is doubled only in the first chain.","ordered");
ask("Make the outputs agree","The first chain adds 5 then doubles. The second doubles then adds c. Which c makes the outputs agree for every input?","s8ChainOrder",[4,2,5,5,0],10,
  "Test zero and then expand with input x.","The first output is ~2(x+5)=2x+10~.","The second needs ~c=10~. Changing the input cannot change this equality.");
ask("Move a subtraction","Chain A subtracts 6 then multiplies by 4. Chain B multiplies by 4 then adds b. Give b and the shared output for input −2.","s8ChainOrder",[-2,4,-6,-6,0],[-24,-32],
  "Write subtraction as a negative change.","Expansion gives ~4(x-6)=4x-24~, hence b is −24.","For −2 both give ~-8-24=-32~.","ordered");
ask("Recover the first change","A chain adds a then multiplies by 7. It agrees for every input with multiplying by 7 and adding 35. Find a.","s8ChainOrder",[1,7,2,35,0],5,
  "Try using zero for the starting card.","The equality at zero is ~7a=35~.","The first change is five. Expansion gives ~7x+35~ for all inputs.");
ask("Can one input rescue the chain?","A adds 3 then multiplies by 5. B multiplies by 5 then adds 12. Which claim is correct?","s8ChainOrder",[-4,5,3,12,0],"A always gives 3 more",
  "Subtract the two algebraic outputs.","The outputs are ~5x+15~ and ~5x+12~.","The variable terms cancel. The difference stays three for every input.",["They match at zero","A always gives 3 more","B always gives 3 more"]);

section("What changes with a power?",reader,12,[12,13,14,15],"Test a claim with opposite inputs. Explain why a single match cannot prove equivalence.",
  ["A square can hide a sign","The chain that adds two then squares takes input −5 to 9. Input 1 gives 9 too. The values before squaring are −3 and 3. A square alone cannot tell them apart."]);
ask("An apparent match","Start at zero. A adds one then squares. B squares then adds one. Give the outputs of A and B.","s8ChainPower",[0,1,2,0],[1,1],
  "Carry out one operation at a time.","A gives ~1^2=1~. B gives ~0^2+1=1~.","Record this as one matching trial. A second input may behave differently.","ordered");
ask("Challenge the match","Use input −3. Add one then square for A, and square then add one for B. Give the two outputs.","s8ChainPower",[-3,1,2,0],[4,10],
  "Include brackets when squaring a negative input.","For A the intermediate value is −2 and its square is four.","B gives ~(-3)^2+1=10~. This trial disproves a match for all inputs.","ordered");
ask("Two possible beginnings","A chain subtracts 2 then squares to give 25. List every real starting value.","s8ChainPower",[4,-2,2,0],[-3,7],
  "Write down both numbers whose square is 25.","Just before squaring the card is either −5 or 5.","Reverse the subtraction by adding two. The starts are −3 and 7.");
ask("Now use a cube","A chain subtracts 2 then cubes to give −27. Give the starting value and the output from cubing that start before subtracting 2.","s8ChainPower",[3,-2,3,0],[-1,-3],
  "There is one real cube root of −27.","Before cubing the card is −3. Adding back two gives a start of −1.","Reversing the operation order gives ~(-1)^3-2=-3~.","ordered");

section("Build and exchange a puzzle",equations,14,[16,17,18,19,20],"Construct a puzzle with a partner. Give enough clues for a unique answer, explain any ambiguity and improve the clues.",
  ["Test the clues","A chain multiplies by m then adds b. Saying only that two becomes ten allows ~m=3,b=4~ and ~m=4,b=2~. Add a second clue that zero becomes four. Now b must be four, so m must be three."]);
ask("Too few clues","A chain multiplies by m and adds b. Input 3 gives 17. Select all possible pairs (m, b).","s8Chain",[3,2,1,1,0],"(3, 8)|(6, −1)",
  "Test the same start with each pair of controls.","The values ~3(3)+8~ and ~3(6)-1~ are both 17.","The other choices give 16 and 19. A second clue is needed.",["(3, 8)","(4, 4)","(6, −1)","(5, 4)"]);
ask("A clue that separates them","A chain multiplies by m and adds b. Input 3 gives 17 and input 0 gives −1. Find m and b.","s8Chain",[3,4,4,1,0],[6,-1],
  "Which operation remains visible when the start is zero?","Zero times m leaves zero, so the output gives b equal to −1.","Now ~3m-1=17~, giving ~m=6~. Check both inputs.","ordered");
ask("A divisible target","Design a chain that multiplies by 4, adds a constant and divides by 3. Input 6 must give 11. Give the constant and the output for input 0.","s8Chain",[6,4,3,3,0],[9,3],
  "Work backwards from eleven.","The value before division must be 33, while the product is 24. Add nine.","With input zero the chain gives ~9/3=3~.","ordered");
ask("Choose a whole output","Multiply the input by 5, add 2 and divide by 3. Which of the starting cards 1, 2, 3, 4, 5 give integer outputs?","s8Chain",[1,5,2,3,0],[2,5],
  "Test divisibility before dividing.","The five numerators are 7, 12, 17, 22 and 27.","Only 12 and 27 divide exactly by three. Their input cards are two and five.");
ask("A chain that returns home","Multiply a starting number by 3, add 8 and divide by 5. It returns to its start. Give the start and the number before the final division.","s8Chain",[1,3,8,5,1],[4,20],
  "Write the final card as x, the same as the start.","From ~(3x+8)/5=x~ we get ~3x+8=5x~ and then ~2x=8~.","The start is four. The next two cards are 12 and 20, giving four again.","ordered");

section("Exit · a chain of your own",equations,6,[21,22,23],"Explain how to recover a missing card, compare two rules and test whether a starting value is unique.");
ask("Exit · unknown change","Start at −4, multiply by 6, add a number and divide by 2. The result is −5. Find the number added.","s8Chain",[-4,6,1,2,0],14,
  "Undo the division.","The card before division is −10. The card before addition is −24.","The signed change is ~-10-(-24)=14~.");
ask("Exit · equivalent instructions","A adds −3 then multiplies by 8. B multiplies by 8 then adds b. Give b for identical outputs and the output when the start is five.","s8ChainOrder",[5,8,-3,0,0],[-24,16],
  "Use the distributive law.","The formula ~8(x-3)=8x-24~ fixes b at −24.","Starting at five gives ~40-24=16~.","ordered");
ask("Exit · more than one start","Add 4 and square. The final card shows 16. Find both possible inputs.","s8ChainPower",[2,4,2,0],[-8,0],
  "Both signs can produce a square of sixteen.","The middle card is four or negative four.","Subtracting four gives zero or negative eight. Both return sixteen.");

export const algebraChainsDeck=assemble(lowerLessons[100],groups,cards,{model:"s8Chain",seed:[7,4,-9,3,1]},{
  hook:"A chain has lost two cards. Can one person work forwards and another backwards so the two answers meet?",
  objective:"Use the order of operations, including squares and cubes, to reconstruct and design algebra chains. Justify whether two chains agree.",
  success:"I can reverse a chain, explain why some clues give several answers and build two rules that agree for every input.",
  codes:"8Ae.02 · 8Ae.01 · 8Ae.03 · 8Ae.06 · TWM.07 · TWM.08",
  homework:"Create two missing-card puzzles. Make one have a unique start and the other have two possible starts. Give the clues to a partner and verify all proposed solutions using the visible arrows.",
  examples,notes:[
    ["Record","Write one number between each pair of arrows."],
    ["Reverse","Undo the last arrow first. Keep both signs when reversing a positive square."],
    ["Compare","Use zero and opposite inputs as trials, then write a rule for x."],
    ["Justify","Expand to prove a match. One unequal pair disproves a claim that the outputs always agree."],
    ["Design","Test your clues by looking for a second possible solution."]
  ]
});
