import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sequences";

section("Getting started · signed jumps",reader,5,[1,4,7],"Read consecutive terms from left to right. Use a signed change for each jump and the opposite operation to go back.",
  ["A falling list","For ~11,7,3,-1~ the signed change is ~7-11=-4~. Subtract 4 again to get ~-5~. To go backwards from 11, add 4."]);
ask("Step past zero","Start at −9 and add 4 each time. Give the next three terms in order.","s7TermTrace",[-9,4,3,0],[-5,-1,3],
  "Count four places to the right for each step.","From −9 reach −5, then −1.","The last jump passes through zero to reach 3.","ordered");
ask("Changing floors","A lift display reads 13, 8, 3 as it stops every five floors. Give the next two readings if the pattern continues below zero.","s7TermTrace",[13,-5,4,0],[-2,-7],
  "The readings decrease by 5.","Subtract 5 from 3 to reach −2.","Subtract 5 again to reach −7.","ordered");
ask("Missing on the left","Fill the two gaps in order in a constant-step list ending with −10, −3, 4. The gaps are both immediately before −10.","s7TermTrace",[-24,7,2,0],[-24,-17],
  "Find the step between the known terms before working backwards.","The change is +7. One step back from −10 gives −17.","Another step back gives −24. Read forwards as −24, −17, −10.","ordered");
ask("Bridge a gap","The list 16, 10, □, −2, −8 uses one repeated addition. Enter the signed step and the missing term.","s7TermTrace",[16,-6,3,0],[-6,4],
  "Subtract the first number from the second.","~10-16=-6~. Adding this step to 10 gives 4.","The next step from 4 reaches −2 as required.","ordered");
ask("A frozen lake","Temperatures recorded an hour apart begin −15°C, −12°C, −9°C. Assume the same rise every hour. Enter the fourth and fifth readings in degrees Celsius.","s7TermTrace",[-15,3,5,0],[-6,-3],
  "A rise moves a negative reading towards zero.","Each rise is 3°C. The fourth reading is −6°C.","The fifth is −3°C. The sixth will be zero.","ordered");
ask("Further below zero","Start at −7 and repeatedly subtract 8. Give terms 2, 3 and 4.","s7TermTrace",[-7,-8,3,0],[-15,-23,-31],
  "Do not count the starting term as a subtraction.","The first two subtractions give −15 and −23.","Another subtraction gives −31 in position 4.","ordered");
ask("Three jumps in one","A sequence has a constant step. It goes from −11 in position 1 to 13 in position 4. Enter the step and the terms in positions 2 and 3.","s7TermTrace",[-11,8,2,0],[8,-3,5],
  "Four positions leave three gaps.","The total increase is ~13-(-11)=24~, so each jump is 8.","Adding 8 successively gives −3, 5 and then 13.","ordered");
ask("Return to the start","A robot moves left by 9 units per move. Its positions after moves 2 and 3 are −1 and −10. Give its starting position, then its position after move 1.","s7TermTrace",[17,-9,1,0],[17,8],
  "Go back from move 2 by reversing the leftward jumps.","One move back from −1 gives 8.","One more reverse move gives 17. The starting position comes first.","ordered");

section("Getting started · number cards",reader,5,[9,12,17],"Try positive, zero and negative values in a machine. Record the intermediate result as well as the output.",
  ["A two-box machine","With input −4, multiplying by 3 gives −12. Adding 5 then gives −7. Write each box in order so a minus sign is not lost."]);
ask("Five extra","Double the card 6 and then add 5. Enter the double and the final value.","s7CardMachine",[6,2,5,0,0],[12,17],
  "Use the output of the first box in the second.","Doubling 6 gives 12.","Adding 5 gives 17.","ordered");
ask("Below the line","Multiply the card −3 by 4 and subtract 2. Enter the two successive outputs.","s7CardMachine",[-3,4,-2,0,0],[-12,-14],
  "A negative times a positive is negative.","Four copies of −3 give −12.","Moving down another 2 gives −14.","ordered");
ask("Start at zero","Multiply an input of 0 by 7, then add −6. What are the middle and final numbers?","s7CardMachine",[0,7,-6,0,0],[0,-6],
  "Multiplication comes before the final addition.","Multiplying zero by 7 still gives zero.","Adding −6 gives −6.","ordered");
ask("Opposite of a triple","Multiply −5 by −3 and then subtract 11. Record both results in order.","s7CardMachine",[-5,-3,-11,0,0],[15,4],
  "Decide the sign of the product before using 11.","The two negative factors give a positive product of 15.","Now ~15-11=4~.","ordered");
ask("Two cards, one machine","A machine triples a number and adds 1. Feed in −2 and then 3. Enter the two final outputs in input order.","s7CardMachine",[-2,3,1,0,0],[-5,10],
  "Restart the machine for the second card.","With −2 the two stages give −6 and −5.","With 3 they give 9 and 10. The final outputs are −5 and 10.","ordered");
ask("Build the middle","Increase the input −8 by 5 and then double the result. Give the intermediate value and the output.","s7CardMachine",[-8,2,5,1,0],[-3,-6],
  "Here the addition is the first box.","Adding 5 to −8 gives −3.","Doubling −3 gives −6.","ordered");
ask("Cross zero twice","Subtract 9 from 4. Then multiply the result by −2. Enter the results after the first and second boxes.","s7CardMachine",[4,-2,-9,1,0],[-5,10],
  "Keep the negative result of the subtraction.","~4-9=-5~.","~(-5)\\times(-2)=10~.","ordered");
ask("Find the forgotten input","A card is multiplied by 5 and then 7 is added. The result is −8. Give the number just before the addition and then the input.","s7CardMachine",[1,5,7,0,0],[-15,-3],
  "Work through the boxes backwards using inverse operations.","Subtract 7 from −8 to obtain −15.","Divide −15 by 5 to recover the input −3.","ordered");
ask("Track the pattern in outputs","Apply the rule multiply by −2 then add 9 to cards 2, 3 and 4. Give the three outputs in order. Describe the change when the input increases by 1.","s7CardMachine",[2,-2,9,0,0],[5,3,1],
  "The same 9 is added after each multiplication.","The products are −4, −6 and −8. Add 9 to each.","Outputs 5, 3 and 1 decrease by 2 for every increase of 1 in the input.","ordered");

section("Getting started · operation order",reader,4,[18,21],"Use brackets to say which action comes first. Compare two rules on exactly the same input.",
  ["Changing the order","On card 5, the rule ~2x+3~ gives ~10+3=13~. The rule ~2(x+3)~ gives ~2\\times8=16~. The second rule doubles the extra 3 too."]);
ask("Move the bracket","For ~x=4~, evaluate ~3x+2~ and ~3(x+2)~ in that order.","s7CardMachine",[4,3,2,0,0],[14,18],
  "First decide if the 2 is being tripled.","The first rule gives ~3\\times4+2=14~.","The second gives ~3\\times6=18~. The difference is two extra copies of 2.","ordered");
ask("Subtract before or after","For ~x=9~, calculate ~4(x-5)~ and ~4x-5~ in order.","s7CardMachine",[9,4,-5,1,0],[16,31],
  "Do the bracket first in the first rule.","~9-5=4~ and ~4\\times4=16~.","The second rule gives ~36-5=31~.","ordered");
ask("Two negatives","Find ~2x-7~ and ~2(x-7)~ for ~x=-4~. Give both answers in order.","s7CardMachine",[-4,2,-7,0,0],[-15,-22],
  "Keep the input sign in each calculation.","Twice −4 is −8. Then ~-8-7=-15~.","Inside the bracket ~-4-7=-11~. Doubling gives −22.","ordered");
ask("A negative multiplier","For the input 5 find ~-3(x+1)~ and ~-3x+1~. Enter the results in order.","s7CardMachine",[5,-3,1,1,0],[-18,-14],
  "Only one rule multiplies the extra 1 by −3.","First ~-3\\times6=-18~.","Then ~-3\\times5+1=-14~.","ordered");
ask("Can both agree?","For ~x=-6~, evaluate ~1(x+8)~ then ~1x+8~. Explain if changing the input could separate these two rules.","s7CardMachine",[-6,1,8,1,0],[2,2],
  "Multiplying by one changes nothing.","Both rules reduce to ~x+8~. With −6 each gives 2.","They give equal outputs for every input, since either order simply adds 8.","ordered");
ask("A zero multiplier","For ~x=12~, evaluate ~0x+4~ and ~0(x+4)~. Give the results in that order.","s7CardMachine",[12,0,4,0,0],[4,0],
  "Ask whether the extra 4 is inside or outside the multiplication.","The first calculation is ~0+4=4~.","In the second, the entire bracket is multiplied by zero, giving 0.","ordered");
ask("Build the instruction","The instruction says to subtract 3 from a card and then multiply the result by 6. Apply it to 1, then to 5. Record the two final values.","s7CardMachine",[1,6,-3,1,0],[-12,12],
  "The rule uses ~6(x-3)~.","Subtracting 3 gives −2 and 2.","Multiplication by 6 gives −12 and 12.","ordered");
ask("Track an error","The intended rule is ~5x-4~. A learner applies ~5(x-4)~ to the input 7. Give the intended answer, the learner’s answer and the positive difference.","s7CardMachine",[7,5,-4,0,0],[31,15,16],
  "In the incorrect rule how many fours are subtracted?","The intended answer is ~35-4=31~. The learner gets ~5\\times3=15~.","The difference is 16, which is four extra copies of 4.","ordered");

section("Getting started · positions and pairs",reader,7,[26,30,31,32],"Separate the position from the value at that position. Then use the previous two values together to build a different kind of list.",
  ["One position, two ways","A list starting 5, 8 can continue by adding 3 each time. It could also continue by adding the two previous terms. The third term would be 11 in one list and 13 in the other."]);
ask("Position and value","A term is twice its position plus 7. Enter the terms at positions 1, 4 and 7.","sqLine",[2,7,4],[9,15,21],
  "Multiply each position by 2 before adding 7.","Twice the three positions gives 2, 8 and 14.","Adding 7 gives 9, 15 and 21.","ordered");
ask("Three removed","Multiply the position by 5 and subtract 3. Enter the terms at positions 2 and 6 and the step between neighbouring terms.","sqLine",[5,-3,2],[7,27,5],
  "Watch what happens when the position increases by one.","The requested values are ~10-3=7~ and ~30-3=27~.","One more position adds one more group of five, so the step is 5.","ordered");
ask("A falling rule","A sequence uses ~18-3n~ at position n. Enter the values at positions 3, 6 and 8.","sqLine",[-3,18,6],[9,0,-6],
  "The position is positive even when the term is negative.","Subtract 9, 18 and 24 in turn from 18.","The results are 9, 0 and −6.","ordered");
ask("Spot the shift","Compare the rules ~4n~ and ~4n+1~ at position 9, then give the difference between their terms at position 20, larger minus smaller.","sqLine",[4,1,9],[36,37,1],
  "Only one constant is different.","At position 9 the answers are 36 and 37.","The extra 1 is present at every position. At position 20 the difference is ~81-80=1~.","ordered");
ask("Two starting cards","Start with 2 and 7. Make each new term by adding the two immediately before it. Give terms 3, 4 and 5.","s7SeedSearch",[2,7,280,2],[9,16,25],
  "Move your chosen pair one place right after each addition.","~2+7=9~. The next pair is 7 and 9, making 16.","Now ~9+16=25~. These are Fibonacci-type steps.","ordered");
ask("A spiral design","Design 1 has three solid spirals and five dashed ones. Each new design uses the previous dashed count for its solid curves and the sum for its dashed curves. Sketch design 2 or count the ends in the model. Enter the two counts in design 2 from smaller to larger, then the new larger count.","s7SpiralRing",[2,0,0],[5,8,13],
  "Use Mark ends on one family at a time. Count each curve once.","There are five solid curves and eight dashed curves. Start at a marked end and count once around the circle.","Keep 8 and add ~5+8=13~. Design 3 has counts 8 and 13.","ordered");
ask("Work from a pair","Each term after the first two is the sum of its two predecessors. Terms 4 and 5 are 17 and 28. Give the first two terms and term 6.","sqPair",[5,6,4],[5,6,45],
  "Work backwards by subtraction, then forwards by addition.","Term 3 is ~28-17=11~. Term 2 is ~17-11=6~, and term 1 is ~11-6=5~.","Now add 17 and 28 to find term 6, which is 45.","ordered");

section("Find the term-to-term rule",reader,9,[33,35,38,40,42,43],"Check all visible jumps before filling a gap. A repeated addition can be positive, negative or zero.",
  ["Counting the gaps","In ~-4,\\square,\\square,17~ there are three equal steps. Each is ~21/3=7~. Check the filled list −4, 3, 10, 17 by subtraction."]);
ask("A trail of lights","Lights switch on in groups. The counts after successive switches are 7, 13, 19, 25. If the change stays constant, give the signed change and the next two counts.","s7TermTrace",[7,6,5,0],[6,31,37],
  "Compare the second count with the first, then test that jump again.","Each difference is 6. Six more lights bring 25 up to 31.","Adding another 6 gives 37.","ordered");
ask("Down the slope","A path has height readings 42, 35, 28, 21 metres. Use equal drops. Give the signed step and the next two heights in metres.","s7TermTrace",[42,-7,5,0],[-7,14,7],
  "Write the change as a negative number.","~35-42=-7~ and ~28-35=-7~.","The next two heights are ~21-7=14~ and ~14-7=7~ metres.","ordered");
ask("Reverse the machine","Each term becomes the next by adding 11. The fourth term is 19. Give terms 1, 2 and 3 in order.","s7TermTrace",[-14,11,1,0],[-14,-3,8],
  "Undo each addition in turn.","Stepping back gives 8, then −3, then −14.","The forward list starts −14, −3, 8, 19.","ordered");
ask("Bridge the river","Stepping stones are equally spaced. The first is at 6 m and the fifth at 38 m along a line. Give the positions in metres of stones 2, 3 and 4.","s7TermTrace",[6,8,3,0],[14,22,30],
  "There are four equal intervals between five stones.","~(38-6)/4=8~ metres per gap.","The missing positions are 14 m, 22 m and 30 m. One more step reaches 38 m.","ordered");
ask("A constant display","The readings are 17, 17, 17, 17. Use a constant additive rule. Enter the step and the seventh term.","sqWalk",[17,1,0,7],[0,17],
  "The step is found by subtraction even if the terms agree.","The change is ~17-17=0~.","Adding zero leaves every reading at 17, including the seventh.","ordered");
ask("Between negative terms","Fill both gaps in the constant-step sequence ~-3,\\square,\\square,-24,-31~. Give the missing terms in order.","s7TermTrace",[-3,-7,2,0],[-10,-17],
  "Look at the last two visible terms.","~ -31-(-24)=-7~. The step is negative.","From −3 subtract 7 to get −10 and again to get −17.","ordered");
ask("One error in a list","A list should start at 12 and add 9 each time. It reads 12, 21, 30, 38, 48, 57. Give the position of the error and the correct term.","s7TermTrace",[12,9,4,0],[4,39],
  "Use the rule from the start instead of continuing from a possible error.","The term after 30 must be 39. It is at position 4.","From 39 the next two terms are 48 and 57, so only position 4 needs repair.","ordered");
ask("First fall through zero","Start at 26 and subtract 6 repeatedly. Give the position and value of the first negative term.","s7TermTrace",[26,-6,6,0],[6,-4],
  "The starting value already occupies position 1.","The terms begin 26, 20, 14, 8, 2.","One more subtraction gives −4, which is the sixth term.","ordered");
ask("Meet the middle","A constant-step sequence has first term −18 and fifth term 6. Enter its signed step, middle term and sixth term.","s7TermTrace",[-18,6,3,0],[6,-6,12],
  "Compare the endpoints and divide by the four jumps.","The increase is 24 over four jumps. Each jump adds 6. Two jumps from −18 reach −6.","From the fifth term 6 add 6 to reach 12.","ordered");
ask("Which side of zero?","The second term is 3 and the sixth is −17. All changes are equal. Give the first, third and fifth terms.","s7TermTrace",[8,-5,1,0],[8,-2,-12],
  "How many steps are there from position 2 to position 6?","Four steps give a change of −20, so each step subtracts 5. Going back one from 3 gives 8.","Moving on from 3 gives −2, −7 and −12. Terms 3 and 5 are −2 and −12.","ordered");
ask("Calendar cards","Event numbers repeat every 14 days. The third event is on day 36. Give the day numbers for events 1, 2 and 4.","s7TermTrace",[8,14,2,0],[8,22,50],
  "The day number is the term. The event number is its position.","Subtract 14 twice from 36 to find day 22 and day 8.","One event later than day 36 is day 50. In order, the requested days are 8, 22 and 50.","ordered");

section("One term becomes the next",reader,8,[44,46,48,50,53],"Feed each result back into the rule. Look for a repeated factor as well as a repeated difference.",
  ["Same change or same factor?","Both 3, 6, 9 and 3, 6, 12 start the same way. The first adds 3 each time, while the second doubles each time. Check the second jump before deciding."]);
ask("Doubling the group","Start with 3 counters. Double the total at each new stage. Give the totals at stages 2, 3 and 4 when the initial set is stage 1.","sqWalk",[3,5,0,2],[6,12,24],
  "Reuse the entire previous total.","Twice 3 is 6, and twice 6 is 12.","The next doubling makes 24. The differences are changing.","ordered");
ask("Unfold the halves","Repeatedly halve the previous term, starting from 96. Give the fourth, fifth and sixth terms.","sqWalk",[96,10,0,4],[12,6,3],
  "Keep 96 as term 1.","The first three terms are 96, 48 and 24.","The next three halvings give 12, 6 and 3.","ordered");
ask("Alternate signs","The rule multiplies by −2. Start with −3 and enter the next four terms.","sqWalk",[-3,3,0,3],[6,-12,24,-48],
  "The magnitude doubles and the sign changes at each step.","The first two moves give 6 and −12.","The next two moves give 24 and −48.","ordered");
ask("From a later term","The machine triples the previous term. Term 4 is 108. Find terms 1, 2 and 3.","sqWalk",[4,6,0,4],[4,12,36],
  "Which operation undoes a multiplication by three?","Divide 108 by 3 to get 36, then by 3 to get 12, then by 3 to get 4.","The sequence runs forwards as 4, 12, 36, 108.","ordered");
ask("Numbered lockers","A caretaker checks lockers 71, 59, 47, 35, then continues at the same interval. Give the signed step and the next two locker numbers.","s7TermTrace",[71,-12,5,0],[-12,23,11],
  "The numbers fall by the same amount each time.","The difference is ~59-71=-12~.","Subtracting 12 twice more gives 23 and 11.","ordered");
ask("Fading score","The score after successive rounds is −28, −21, −14, □, 0, □. Use equal steps and enter both missing scores.","s7TermTrace",[-28,7,4,0],[-7,7],
  "What is the change from −28 to −21?","Each score increases by 7, so the fourth is −7.","The next score is 0 and the sixth is 7.","ordered");
ask("A faulty scale","Labels at equal spacings are −16, □, 2, □, 20. Give the step and both missing labels in order.","s7TermTrace",[-16,9,2,0],[9,-7,11],
  "Two jumps from −16 reach 2.","The increase is 18 across two intervals, giving a step of 9.","The missing readings are ~-16+9=-7~ and ~2+9=11~.","ordered");
ask("Dividing lanterns","A light pattern has 81, 27 and 9 illuminated points. Use the same division at every step. Enter the divisor and the next two counts.","sqWalk",[81,11,0,3],[3,3,1],
  "Compare 81 with 27, then 27 with 9.","Both steps divide by 3.","Nine divided by 3 gives 3. Dividing that result by 3 gives 1.","ordered");
ask("Four gaps below zero","A descending sequence with constant change has term 2 equal to −6 and term 6 equal to −42. Give the signed step, term 1 and term 4.","s7TermTrace",[3,-9,4,0],[-9,3,-24],
  "Find the change over four jumps.","~(-42+6)/4=-9~. Reverse a jump to get ~-6+9=3~.","Two steps on from term 2 give ~-6-18=-24~.","ordered");
ask("Recover both ends","The middle four terms of a six-term constant-step list are −9, 2, 13, 24. Give the first and final terms, then their positive difference.","s7TermTrace",[-20,11,6,0],[-20,35,55],
  "Extend the list once in each direction.","The step is 11. The first term is ~-9-11=-20~ and the last is ~24+11=35~.","Their difference is 55, spanning five jumps of 11.","ordered");

section("Where should the list stop?",reader,7,[54,56,57,60,61],"State the starting value, the rule and any stopping condition. Test the first rejected term.",
  ["Stop below 20","Start at 4 and add 5. The list 4, 9, 14, 19 contains four terms. The next trial is 24, so 19 is the last value below 20. Without a stopping rule the list could continue."]);
ask("Below the limit","Start at 5 and add 6. Keep only terms below 35. Enter the last term kept, how many terms are kept and the next trial value.","s7Stop",[5,6,3],[29,5,35],
  "Check whether 35 itself qualifies.","The accepted terms are 5, 11, 17, 23 and 29.","There are five. The trial 35 equals the boundary, so it is excluded.","ordered");
ask("An inclusive limit","Start at 5 and add 6, this time keeping terms at most 35. Give the last term, the number of terms and the first rejected value.","s7Stop",[5,6,4],[35,6,41],
  "At most allows equality.","The sixth value is ~5+5\\times6=35~, which is allowed.","There are six terms. Adding 6 once more gives 41, which is too large.","ordered");
ask("Finish at a negative boundary","Start at 18 and subtract 5, keeping terms greater than −8. Enter the number kept, the final term kept and the next trial.","s7Stop",[18,-5,3],[6,-7,-12],
  "The last accepted number may be negative.","The list is 18, 13, 8, 3, −2, −7. All six terms exceed −8.","The next trial is −12, so −7 is the last term kept.","ordered");
ask("No finishing instruction","Start at −2 and keep adding 4, with no stopping condition. Which statement is correct?","s7Stop",[-2,4,6],"The list has no last term",
  "A model can show only a limited number of cards. Think about the rule beyond the display.","After any term, adding 4 always gives another term.","A finite display is just part of the sequence. No last term was specified.",["The sixth card must be last","The list stops at zero","The list has no last term","The list stops at the first positive value"]);
ask("Generate from a diagram","A strip starts with two end tiles and one group of three centre tiles. Each new design adds one more group of three, keeping both end tiles. Give the tile totals for designs 1, 2, 3 and 4.","sqLine",[3,2,1],[5,8,11,14],
  "Keep the two end tiles at every stage.","One group plus the ends gives ~3+2=5~. Two groups give 8.","Another group each time gives 11 then 14.","ordered");
ask("Every second term","Start at 1 and add 7 repeatedly. Write the first six terms, then give just the terms in the even-numbered positions in order.","s7TermTrace",[1,7,4,0],[8,22,36],
  "Select positions 2, 4 and 6, regardless of whether the values themselves are even.","The list begins 1, 8, 15, 22, 29, 36.","The selected values are 8, 22 and 36. Their step is twice the original step.","ordered");
ask("A machine that turns back","Start at 2. At every step subtract the current value from 9. Enter the next three terms and the value at position 10.","s7CardMachine",[2,-1,9,0,0],[7,2,7,7],
  "Use ~9-x~ rather than subtracting 9 from the current value.","~9-2=7~ and ~9-7=2~. The next value is 7 again.","The sequence alternates. Positions 2, 4, 6, 8 and 10 all contain 7.","ordered");
ask("Test the whole list","A card says start with 4 and double each term. Which list follows both instructions for every step? Identify the first error in each rejected list.","sqWalk",[4,5,0,3],"4, 8, 16, 32, 64",
  "Check the start as well as every pair of neighbours.","Doubling 4 gives 8, then 16, 32 and 64. A constant jump of four already fails at the third term.","The list starting with 2 fails at the start. The list ending in 60 fails its last doubling.",["4, 8, 12, 16, 20","2, 4, 8, 16, 32","4, 8, 16, 32, 64","4, 8, 16, 32, 60"]);

section("Can two rules agree?",reader,9,[62,64,67,69,70,71],"Propose a rule, make a prediction and look for evidence that distinguishes it from an alternative. For the tenth-term search, record trials systematically.",
  ["One more digit","Under the add-the-last-two rule, starting with 1, 0 gives 1, 0, 1, 1, 2, 3, 5, 8, 13, 21. Starting with 0, 1 gives 0, 1, 1, 2, 3, 5, 8, 13, 21, 34. Test how much the tenth term changes when you increase just one starting digit by 1."]);
ask("Two pairs of gloves","A count begins 4, 8. Continue first by adding 4 and then, in a separate list, by doubling. Give the two third terms in that order and the difference between them.","s7SplitRules",[4,2,2],[12,16,4],
  "Both rules fit the first move.","Adding 4 gives 12 next. Doubling 8 gives 16.","Their third terms differ by 4. The starting pair alone cannot decide between them.","ordered");
ask("Triples or jumps?","A list starts 2, 6. One rule adds 4 each time and another triples each term. Give their fourth terms in that order.","s7SplitRules",[2,3,2],[14,54],
  "Take two further steps in each list.","The additive list goes 2, 6, 10, 14.","The other goes 2, 6, 18, 54. The fourth terms are 14 and 54.","ordered");
ask("Change direction","Starting with 3, −6, compare subtracting 9 with multiplying by −2. Give the third term of each list, then state on paper which one has alternating signs.","s7SplitRules",[3,-2,2],[-15,12],
  "Decide the sign of each new value before calculating.","Subtract 9 from −6 to reach −15. The terms will keep decreasing.","Multiplying −6 by −2 gives 12. The multiplication rule changes the sign every time.","ordered");
ask("Always different?","Nora thinks an addition rule and a multiplication rule must produce different third terms. Start at 0 and compare adding 0 with multiplying by 3. Give both fifth terms and decide whether this disproves her claim.","s7SplitRules",[0,3,2],[0,0],
  "Try just one jump and see whether the input changes.","Both operations leave zero unchanged. The same input therefore goes to each next step.","Both fifth terms are zero, and so are both third terms. This is a counterexample.","ordered");
ask("A negative beginning","The first terms are −2, −6. Find the third term under a constant additive rule and then under a constant multiplying rule. Which rule fits if the third term is −10?","s7SplitRules",[-2,3,2],[-10,-18],
  "Find the difference and the multiplying factor separately.","The signed difference is −4, giving −10. The multiplying factor is 3, giving −18.","Only the constant addition of −4 fits the given third term.","ordered");
ask("Look farther ahead","The first pair is 5, 10. Which of the following fourth terms could occur if the rule is either add 5 or double? Select all that apply.","s7SplitRules",[5,2,2],"20|40",
  "Continue each possible rule for two more steps.","Adding 5 gives 15 then 20. Doubling gives 20 then 40.","The possible fourth terms are 20 and 40. A single extra term at position 3 would distinguish these rules.",["15","20","30","40"]);
ask("What evidence is enough?","Two rules fit 1, 2. One adds 1. The other doubles. A third term of 3 is revealed. Choose the strongest justified statement.","s7SplitRules",[1,2,2],"Only adding 1 fits out of these two",
  "Predict what each proposed rule gives after 2.","Adding 1 gives 3. Doubling gives 4 and therefore contradicts the third term.","Only the first of the two proposals survives. A few terms cannot rule out every other imaginable pattern.",["Only adding 1 fits out of these two","Both rules still fit","No other rule could ever fit these three terms","Doubling has been proved"]);
ask("Run a rule in reverse","Each new term is twice the previous one plus 3. The fourth term is 53. Work backwards to find the first three terms. Enter them in forward order.","s7CardMachine",[4,2,3,0,0],[4,11,25],
  "Undo the addition before undoing the multiplication.","~(53-3)/2=25~ and ~(25-3)/2=11~.","One more reverse step gives 4. The forward list is 4, 11, 25, 53.","ordered");
ask("Target 186","Choose two starting digits from 0 to 9. Each new term is the sum of the preceding two. Find the pair giving a tenth term of 186. Record your trials and enter the two digits in order, then term 9.","s7SeedSearch",[2,3,186,2],[4,3,115],
  "Begin with 2, 3. Raise the first digit by one each time, leaving the second fixed.","Starts 2, 3 and 3, 3 give tenth terms of 144 and 165. Increasing the first digit once more should add another 21.","The list 4, 3, 7, 10, 17, 27, 44, 71, 115, 186 verifies the prediction.","ordered");
ask("An odd tenth term","Someone claims an even second starting digit always gives an even tenth term when each new term is the sum of the previous two. Keep the second digit 4. Find a first digit that gives 199 at position ten. Enter the first digit and terms 8 and 9. Use the result to assess the claim.","s7SeedSearch",[2,4,199,2],[3,76,123],
  "Hold the second digit fixed. Compare the tenth terms for first digits 2 and 3.","The start 2, 4 gives 178. Increasing the first digit by 1 adds 21 at position ten.","The list 3, 4, 7, 11, 18, 29, 47, 76, 123, 199 gives an odd tenth term. This single example disproves the claim.","ordered");

section("Independent check",reader,6,[72,73,74],"Find a step, test a boundary and make an alternative prediction without seeing the next term first.");
ask("Exit · signed rule","The third term in a constant-step sequence is 1 and the seventh term is −23. Find the signed step and the first term.","s7TermTrace",[13,-6,1,0],[-6,13],
  "There are four jumps from term 3 to term 7.","The change is −24 over four steps, so the step is −6.","Going back twice from 1 gives 7 then 13.","ordered");
ask("Exit · check the boundary","Start at −3 and add 8 repeatedly while the result is at most 37. Include the starting value. Give the last value, number of terms and first rejected value.","s7Stop",[-3,8,4],[37,6,45],
  "Equality with 37 is permitted.","The terms are −3, 5, 13, 21, 29, 37. There are six.","Another step gives 45, which is too large.","ordered");
ask("Exit · justify the prediction","A sequence starts 6, 12. Rule A adds 6. Rule B doubles. Rule C adds the preceding two terms after the starting pair. Enter the fourth term under each rule in alphabetical order.","s7SplitRules",[6,2,2],[24,48,30],
  "Compare the third terms before continuing each rule.","Rule A gives 18, 24. Rule B gives 24, 48. Rule C gives ~6+12=18~ and then ~12+18=30~.","A and C agree for three terms but separate at position 4. The requested answers are 24, 48 and 30.","ordered");

export const generatingSequencesOneDeck=assemble(lowerLessons[44],groups,cards,{model:"s7SplitRules",seed:[4,2,2]},{
  hook:"A friend writes 4, 8 and asks for the next term. Can you defend two different answers and say what evidence would distinguish them?",
  objective:"Generate integer sequences from term-to-term rules, find missing values and test conjectures by changing two starting digits systematically.",
  success:"I can distinguish a position from its value, reverse a step, explain a stopping rule and use an example to test a prediction.",
  codes:"7As.01 · TWM.01 · TWM.03",
  homework:"Start a Fibonacci-type sequence with two digits of your choice. Change only the first digit and record the effect at position ten. Repeat for the second digit. Predict a pair that gives 241 at position ten, verify it, then pose a new question about odd and even terms.",
  examples,notes:[
    ["Term","A term is a value in the list. Its position counts from 1."],
    ["Change","Subtract the earlier term from the later term to find the signed change. Test your rule on every available jump."],
    ["Direction","To reverse a two-step rule, undo the second operation first."],
    ["Stopping","Check both the last term accepted and the first one rejected. A display ending does not end a sequence."],
    ["Two starting values","For a Fibonacci-type rule add the two previous terms. Change one starting value at a time to test its effect."],
    ["Evidence","Different rules may agree at first. One counterexample is enough to disprove a claim about all starting pairs."]
  ]
});
