import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-signed-integers";

section("Find your starting point",reader,5,[1,4],"Integers are whole numbers, their negatives and zero. Place zero first. Positive steps go right, negative steps go left. The warm-up also revisits multiples, factors and squares.",
  ["Count the spaces","On a line marked in ones, three steps left from 1 pass through 0 and −1 and finish at −2. Count intervals, including the first one to zero."]);
ask("A path across zero","A robot starts at −4 on a number line. It moves 7 unit steps right. Give its position after four steps, then its final position.",
  "s7Move",[-4,7,0,0],[0,3],"Reach zero before counting the remaining steps.",
  "Four moves right take the robot from −4 to 0.","Three moves remain, giving a finish at 3.","ordered");
ask("Warm-up · two rhythms","One drum sounds every 4 beats and another every 6 beats. They sound together at beat 0. Give the next two beat numbers when both sound.",
  "cycles",[4,6,12],[12,24],"List positive multiples of 4 and 6.",
  "The first list starts 4, 8, 12, 16, 20, 24. The second starts 6, 12, 18, 24.","The first two positive matches are 12 and 24.");
ask("Warm-up · a rectangle","Arrange 35 tiles in equal rows. Each row must contain more than one tile and there must be more than one row. Give the two possible row lengths.",
  "array",[35,4],[5,7],"Find a factor pair of 35 other than 1 and 35.",
  "The pairs are 1 with 35 and 5 with 7. The first would give a single row or a single tile per row.","The rectangle can have rows of 5 or rows of 7.");
ask("Warm-up · a square border","A square mosaic has 8 tiles along each side. How many tiles fill the square, and how many more would fill a square with 9 tiles along each side?",
  "tiles",[8],[64,17],"Compare the two complete squares.",
  "The first square uses ~8^2=64~ tiles. The second needs ~9^2=81~.","The increase is ~81-64=17~ tiles. Count the new corner only once.","ordered");

section("Below and above zero",reader,5,[5,8],"A negative reading is below the chosen zero. The change describes the move from the starting value to the last value. Its sign tells the direction.",
  ["A falling temperature","From 3 °C to −2 °C the temperature goes down 3 degrees to zero and another 2 below. The change is −5 °C."]);
ask("A frosty start","A weather station records −6 °C at sunrise and 4 °C at noon. By how many degrees has the temperature risen?",
  "s7Temp",[-6,4,0],10,"Split the change at 0 °C.",
  "A rise of 6 degrees reaches 0 °C.","Another 4 degrees reaches 4 °C. The rise is ~6+4=10~ degrees.");
ask("Choose the greater integer","Which statement explains why −2 is greater than −9?",
  "signedOrder",[-2,-9],"−2 is farther right","Look at the direction in which numbers increase.",
  "Walking right from −9 reaches −2 after 7 steps.","Numbers increase to the right, so ~-2>-9~.",["9 is bigger than 2","−2 is farther right","−2 has more digits","Both are below zero"]);
ask("Three cave markers","Three markers have positions −8, 3 and −1 metres relative to the entrance. List their positions from lowest to highest.",
  "signedOrder",[-8,-1],[-8,-1,3],"Start with the farthest point below the entrance.",
  "Among the negative readings, −8 lies below −1.","The positive marker is above both. The order is −8, −1, 3.","ordered");
ask("A change and a gap","A lift moves from level 5 to level −3. Give the signed change in level, then the number of levels travelled.",
  "signedOrder",[5,-3],[-8,8],"A downward move is negative, but a distance is never negative.",
  "The lift goes down 5 levels to zero and 3 more below it.","The change is −8 levels and the distance is 8 levels.","ordered");
ask("Reading a wider scale","The equally spaced marks on a line start at −18 and end at 6. There are six intervals. Give the interval size and the number at the second mark to the right of −18.",
  "s7Move",[-18,8,0,0],[4,-10],"Find the whole span before dividing it into six.",
  "The span is ~18+6=24~. Each interval represents ~24/6=4~.","Two intervals add 8 to −18, giving −10.","ordered");

section("Add a signed number",reader,6,[10,13,15],"For addition, keep the first number as your starting point. The second number is a move. A positive move goes right and a negative move goes left.",
  ["Two losses","A score of −3 followed by a loss of 4 is ~-3+(-4)=-7~. From −3 go four places farther left."]);
ask("Still below zero","Find ~-13+8~.",
  "s7Move",[-13,8,0,0],-5,"Do eight steps reach zero from −13?",
  "The number −13 is 13 steps below zero.","After moving right 8 steps, 5 remain to reach zero. The answer is −5.");
ask("Two steps into the positive side","Find ~-7+9~.",
  "s7Move",[-7,9,0,0],2,"Use seven steps to get to zero.",
  "From −7 the first 7 steps right reach 0.","The remaining ~9-7=2~ steps place you at 2.");
ask("Add a loss","A player has 12 points. A card adds −17 points. What is the new score?",
  "s7Move",[12,-17,0,0],-5,"Adding a negative moves left.",
  "Use 12 of the 17 steps left to get to zero.","The last 5 steps leave a score of −5.");
ask("Both changes are negative","Evaluate ~-8+(-6)~. Use counters to check your sign.",
  "counters",[0,14,0],-14,"Neither group contains a positive counter.",
  "Eight negative counters and six more give 14 negative counters.","There are no opposite pairs to cancel. The total is −14.");
ask("Balance the counters","There are 11 positive counters and 14 negative counters. Give the number of zero pairs you can remove, then the value left.",
  "counters",[11,14,0],[11,-3],"Pair one positive with one negative.",
  "All 11 positives can be matched. Each of the 11 pairs has value zero.","Three negative counters remain. The value is −3.","ordered");
ask("Zero is a possible answer","Find ~-19+19~ and then ~0+(-19)~.",
  "s7Move",[-19,19,0,0],[0,-19],"Opposites cancel. Adding zero leaves a number unchanged.",
  "The first calculation adds exactly the distance from −19 to zero.","The second begins at zero and moves 19 places left to −19.","ordered");

section("Subtract a move",reader,7,[16,19,21,22],"Subtraction undoes addition. To subtract an integer, move in the opposite direction to adding it. The operation sign and the sign of a number have different jobs.",
  ["Undo a penalty","Adding −5 takes a score from 2 to −3. Removing that penalty takes the score back to 2. So ~-3-(-5)=-3+5=2~."]);
ask("Subtract through zero","Calculate ~6-14~.",
  "s7Move",[6,14,1,0],-8,"Subtracting a positive number moves you left.",
  "Six steps left reach zero from 6.","There are 8 steps left to take. The result is −8.");
ask("Go farther below zero","Calculate ~-11-4~.",
  "s7Move",[-11,4,1,0],-15,"Begin at −11, then move four places left.",
  "The points passed are −12, −13 and −14.","The fourth step ends at −15.");
ask("Undo a negative change","A score is 3 after a penalty of −7 was added. The penalty is cancelled. What is the corrected score?",
  "s7Move",[3,-7,1,0],10,"Remove the change by reversing its direction.",
  "The penalty moved the score left by seven. Cancelling it moves the score right by seven.","The corrected score is ~3-(-7)=3+7=10~.");
ask("Two different minus signs","Find ~-12-(-5)~.",
  "s7Move",[-12,-5,1,0],-7,"What would adding −5 do? Undo that move instead.",
  "Subtracting a negative five is a move of five to the right.","From −12 this takes you to ~-12+5=-7~.");
ask("Cross zero to the right","Compute ~-4-(-13)~.",
  "s7Move",[-4,-13,1,0],9,"Replace the subtraction by adding the opposite.",
  "Write ~-4+13~. Four steps bring the marker to zero.","Nine more steps put the answer at 9.");
ask("Compare both operations","Give the values of ~7+(-10)~ and ~7-(-10)~, in that order.",
  "s7Move",[7,-10,0,0],[-3,17],"Switch between Add and Subtract. Keep the starting point fixed.",
  "Adding −10 takes 7 ten places left to −3.","Subtracting −10 takes 7 ten places right to 17.","ordered");
ask("A subtraction that gives zero","Compute ~-16-(-16)~ and then ~-16-0~.",
  "s7Move",[-16,-16,1,0],[0,-16],"Subtracting the same number and subtracting zero are different.",
  "Subtracting −16 adds 16, so the first result is 0.","Subtracting zero makes no move. The second result stays at −16.","ordered");

section("Combine the changes",reader,5,[23,26,28],"Treat each change as a separate signed step. Check that the starting value plus the net change gives the final value.",
  ["A dive and a rise","A diver starts at −3 m, descends 5 m and rises 2 m. The net change is ~-5+2=-3~ m and the final level is ~-3+(-3)=-6~ m."]);
ask("Two stops","A lift begins on level −2. It goes up 9 levels and then down 11. Give its level after the first move and its final level.",
  "journey",[-2,9,-11],[7,-4],"Write a positive change for up and a negative change for down.",
  "The first stop is ~-2+9=7~.","Next ~7-11=-4~, so the final level is −4.","ordered");
ask("A cooler night","At dusk it is −1 °C. The temperature falls by 8 degrees, then rises by 3 degrees before dawn. Find the dawn temperature in °C.",
  "journey",[-1,-8,3],-6,"The changes have different directions.",
  "A fall of 8 takes −1 to −9.","The rise gives ~-9+3=-6~, so the temperature is −6 °C.");
ask("Reverse a fall","A digital record shows a level of −14 m. This includes a downward correction of 6 m entered in error. Cancel the correction, then add a new upward correction of 3 m. Find the final level in metres.",
  "journey",[-14,6,3],-5,"Undo the downward change first.",
  "Removing the −6 correction gives ~-14-(-6)=-8~.","Now add 3 to reach −5 m.");
ask("Distance or change?","A token starts at 4. It moves 13 steps left and 7 steps right. Give the net change, final position and total number of steps, in order.",
  "journey",[4,-13,7],[-6,-2,20],"Count every step for distance but include signs for change.",
  "The net change is ~-13+7=-6~. The finish is ~4-6=-2~.","Distance counts both moves positively, so there are ~13+7=20~ steps.","ordered");
ask("A pair of brackets","Evaluate ~-5-(3-11)~.",
  "s7Move",[-5,-8,1,0],3,"Work inside the brackets first.",
  "The bracket has value ~3-11=-8~.","The expression becomes ~-5-(-8)=-5+8=3~.");
ask("Spot the first error","A learner writes ~-3-(-8)=-3-8=-11~. Which replacement for the middle expression is correct?",
  "s7Move",[-3,-8,1,0],"−3 + 8","Only the move being subtracted changes direction.",
  "The starting number stays −3. Undoing a move of −8 means adding 8.","The correct calculation is ~-3+8=5~. Check that ~5+(-8)=-3~.",["3 − 8","3 + 8","−3 + 8","−3 − 8"]);

section("Work backwards",reader,5,[29,31,33],"For a missing start, undo the moves from the end. For a missing change, subtract the start from the finish. Put your answer into the original story to check it.",
  ["Where did it start?","After moving left 9 a counter rests at −5. Undo the move by adding 9. It started at ~-5+9=4~."]);
ask("Find the start","An integer increases by 12 and becomes 5. What was the integer?",
  "s7Move",[5,12,1,0],-7,"Start at the result and subtract the increase.",
  "Undo the increase with ~5-12=-7~.","Check that ~-7+12=5~.");
ask("A missing change","A balloon marker moves from −9 to 4. What signed change was added?",
  "signedOrder",[-9,4],13,"Use finish minus start.",
  "From −9 to zero is an increase of 9. From zero to 4 adds another 4.","The full change is ~4-(-9)=13~.");
ask("A missing subtracted number","Find the integer x in ~6-x=14~.",
  "s7Move",[6,14,1,0],-8,"The answer is larger than 6. The number subtracted must be negative.",
  "Since ~14+x=6~, the unknown is ~6-14=-8~.","Check by subtracting −8 from 6 to obtain 14.");
ask("Reverse a subtraction","Solve ~x-(-9)=-2~.",
  "s7Move",[-2,9,1,0],-11,"Subtracting −9 adds 9. Undo that addition.",
  "Rewrite the equation as ~x+9=-2~.","Subtract 9 from both sides to get ~x=-11~.");
ask("A two-move mystery","A diver rises 8 metres, then descends 13 metres, finishing at −17 m. What was the starting level in metres?",
  "journey",[-17,13,-8],-12,"Reverse the last move first.",
  "Undo the descent to get ~-17+13=-4~. Undo the rise with ~-4-8=-12~.","From −12, adding 8 and subtracting 13 returns to −17.");

section("Check a claim",reader,4,[35,37],"Test a proposed rule with zero, a positive value and a negative value. A single example that breaks a claim is a counterexample.",
  ["Test a statement","The claim that adding an integer always changes the starting value fails for ~8+0=8~. Zero is an integer."]);
ask("Choose a check","Which calculation verifies that the missing number in ~x+7=-4~ is −11?",
  "s7Move",[-11,7,0,0],"−11 + 7 = −4","Substitute the proposed number for x.",
  "The original operation is addition of 7.","Starting at −11 and moving 7 right gives −4.",["−11 − 7 = −18","−11 + 7 = −4","11 − 7 = 4"]);
ask("Must a sum be positive?","A learner says that a positive integer plus a negative integer must be positive. Select every counterexample.",
  "counters",[5,8,0],"5 + (−8)|4 + (−4)","A zero result is also enough to disprove the claim.",
  "The first sum is −3 and the last sum is zero. Neither is positive.","The middle sum is 6, so it supports this example of the rule but cannot prove it.",["5 + (−8)","9 + (−3)","4 + (−4)"]);
ask("Which operand is missing?","A move starts at −5 and ends at −13. Which operation completes the journey?",
  "signedOrder",[-5,-13],"Subtract 8","The destination lies eight spaces to the left.",
  "The signed change is ~-13-(-5)=-8~.","Subtracting 8 gives exactly this move. Subtracting −8 would reverse it.",["Add 8","Subtract −8","Subtract 8"]);
ask("What did the scorekeeper undo?","Removing one signed change from a score of −6 produces a corrected score of 1. Which change was removed?",
  "s7Move",[-6,-7,1,0],"A loss of 7","The correction moves the score 7 points up.",
  "To increase the score by removing a change, that change must have been negative.","A loss of 7 was removed because ~-6-(-7)=1~.",["A loss of 7","A gain of 7","A loss of 5"]);
ask("Back to the first reading","The temperature rose by 6 degrees, fell by 9 degrees and ended at −8 °C. Give the temperature just before the fall, then the initial temperature in °C.",
  "journey",[-8,9,-6],[1,-5],"Reverse the fall before the rise.",
  "Before the fall the reading was ~-8+9=1~ °C.","The starting reading was ~1-6=-5~ °C.","ordered");

section("Build and repair a pyramid",reader,6,[39,41,43],"Each brick is the sum of its two neighbours directly below. Work upwards by adding. Work downwards by subtracting the neighbour you know.",
  ["Recover a neighbour","If a brick marked 3 sits on −5 and a hidden number, the hidden value is ~3-(-5)=8~. Adding −5 and 8 checks the result."]);
const wall="Each brick in an addition pyramid is the sum of the two touching bricks below it. ";
ask("Fill both rows",wall+"The base is −5, 8, −2 from left to right. Give the middle row from left to right, then the top.",
  "s7Wall",[-5,8,-2,6],[3,6,9],"Use the centre brick in both sums.",
  "The middle bricks are ~-5+8=3~ and ~8+(-2)=6~.","The top is ~3+6=9~.","ordered");
ask("A negative centre",wall+"The base is 4, −9, 7. Find the top.",
  "s7Wall",[4,-9,7,6],-7,"Find the middle row first.",
  "The middle numbers are ~4-9=-5~ and ~-9+7=-2~.","Their sum is ~-5+(-2)=-7~.");
ask("Recover the right brick",wall+"The middle row is −6 and a hidden number. The top is −10. What is the hidden middle number?",
  "s7Wall",[-4,-2,-2,5],-4,"Undo the addition of −6.",
  "Subtract the known neighbour from the top to get ~-10-(-6)=-4~.","The check is ~-6+(-4)=-10~.");
ask("Recover a corner",wall+"The bottom centre is −7, the bottom right is 3 and the left middle brick is 2. Find the bottom left brick.",
  "s7Wall",[9,-7,3,1],9,"The bottom right value does not enter the left middle sum.",
  "The missing corner plus −7 gives 2.","The corner must be ~2-(-7)=9~.");
ask("Check the centre twice",wall+"The base is −8, a hidden value, 5. The middle row is −5, 8. Find the hidden value and then the top.",
  "s7Wall",[-8,3,5,2],[3,3],"Use either neighbour to find the centre. Check with the other.",
  "From the left, ~-5-(-8)=3~. From the right, ~8-5=3~.","The top is ~-5+8=3~ too.","ordered");
ask("Two routes to the top",wall+"Only the middle brick of the bottom row increases by 1. What happens to the top?",
  "s7Wall",[4,-5,7,0],"It increases by 2","Trace the two sums using the changed brick.",
  "Both bricks in the next row increase by 1.","Their sum increases by ~1+1=2~, whatever the starting values.",["It increases by 1","It increases by 2","It stays fixed","It decreases by 2"]);

section("Estimate before calculating",reader,4,[45,48],"Round each integer to the nearest ten to estimate the result. Use the estimate to check the sign and size, then calculate exactly.",
  ["Check the sign","For ~-62+39~, estimate ~-60+40=-20~. The exact answer −23 is close and has the expected sign."]);
const estimate="Give an estimate by rounding each number to the nearest ten, then give the exact answer for ";
ask("A positive difference",estimate+"~68-31~.",
  "s7Move",[68,31,1,0],[40,37],"Round 68 to 70 and 31 to 30.",
  "The estimate is ~70-30=40~.","The exact answer is ~68-31=37~, three below the estimate.","ordered");
ask("A negative total",estimate+"~-83+27~.",
  "s7Move",[-83,27,0,0],[-50,-56],"The closest multiple of 10 to −83 is −80.",
  "The estimate is ~-80+30=-50~.","Add 20, then 7, to −83. The result is −56.","ordered");
ask("Subtract a larger number",estimate+"~23-79~.",
  "s7Move",[23,79,1,0],[-60,-56],"Use the sign of the larger move as a check.",
  "The estimate is ~20-80=-60~.","Since ~79-23=56~, reversing the subtraction gives −56.","ordered");
ask("A negative number is removed",estimate+"~-38-(-72)~.",
  "s7Move",[-38,-72,1,0],[30,34],"Replace subtraction of a negative by addition.",
  "The estimate is ~-40+70=30~.","The exact result is ~-38+72=34~.","ordered");
ask("When the estimate is zero",estimate+"~-51+48~.",
  "s7Move",[-51,48,0,0],[0,-3],"The rounded numbers are opposites.",
  "The estimate is ~-50+50=0~.","The exact negative has greater size by 3, giving −3. A zero estimate can hide the sign.","ordered");
ask("Add two negative integers",estimate+"~-29+(-43)~.",
  "s7Move",[-29,-43,0,0],[-70,-72],"Both moves are to the left.",
  "The estimate is ~-30+(-40)=-70~.","The magnitudes add to ~29+43=72~, so the exact answer is −72.","ordered");

section("Regroup signed terms",reader,4,[51,54],"Write each subtraction as adding the opposite. Keep the sign with its term when changing the order. Look for zero pairs or totals ending in zero.",
  ["Make a friendly pair","For ~17-29+13~, group the positives first. The total is ~(17+13)-29=30-29=1~."]);
ask("Opposites first","Calculate ~-18+11+18~ by finding a zero pair.",
  "journey",[-18,11,18],11,"Which numbers cancel?",
  "The terms −18 and 18 have sum zero.","The remaining term is 11.");
ask("Make twenty","Evaluate ~14-19+6~.",
  "journey",[14,-19,6],1,"Pair the two positive terms.",
  "The positive terms have sum ~14+6=20~.","Now add −19 to get 1.");
ask("Group the losses","Evaluate ~-12+19-8~.",
  "journey",[-12,19,-8],-1,"Keep the minus sign attached to 8.",
  "The two losses add to ~-12+(-8)=-20~.","Adding 19 gives −1.");
ask("Keep the sign attached","Find ~-16-(-9)+7~.",
  "journey",[-16,9,7],0,"Rewrite the middle move first.",
  "Subtracting −9 is adding 9. The two positive moves add to 16.","Together with −16 the result is zero.");
ask("Subtract a sum","Calculate ~10-(17+3)~ and then ~10-17+3~.",
  "journey",[10,-17,-3],[-10,-4],"In the first expression the entire bracket is subtracted.",
  "The first is ~10-20=-10~.","The second is ~-7+3=-4~. The final move is now positive.","ordered");
ask("Four signed terms","Calculate ~-24+37-16+13~.",
  "s7Move",[-40,50,0,0],10,"Combine all positive terms and all negative terms separately.",
  "The positives make ~37+13=50~ and the negatives make ~-24-16=-40~.","Their sum is ~50-40=10~.");

section("From examples to a rule",reader,5,[57,60,64],"Test a claim on contrasting examples, then explain why the same reasoning works for every starting number. Distinguish a rule from a pattern that holds only sometimes.",
  ["Same shift, same gap","From −6 to −1 is a change of 5. Shifting both endpoints 8 right gives 2 and 7, still 5 apart. Equal shifts do not stretch the gap."]);
ask("Which rearrangement is safe?","Which expression is equal to ~-8+5-3~?",
  "journey",[-8,5,-3],"5 + (−3) + (−8)","Move the signed terms, not just the digits.",
  "The three terms are −8, 5 and −3.","The order 5, −3, −8 keeps those terms and gives the same result, −6.",["8 + 5 − 3","5 + 3 − 8","5 + (−3) + (−8)"]);
ask("Shift both endpoints","Calculate ~3-(-8)~ and then ~10-(-1)~.",
  "signedOrder",[-8,3],[11,11],"The second pair has moved 7 to the right.",
  "The first change is ~3+8=11~.","The second change is ~10+1=11~. Shifting both endpoints by 7 preserves the change.","ordered");
ask("Two equal changes","A marker starts at −15, moves 9 right, then 9 left. Give its final position and its net change.",
  "journey",[-15,9,-9],[-15,0],"What do the two moves add to?",
  "The marker reaches −6 before returning to −15.","The changes add to ~9+(-9)=0~.","ordered");
ask("Turn a difference around","Calculate ~-6-7~ and ~7-(-6)~ in that order.",
  "signedOrder",[-6,7],[-13,13],"The same endpoints are used in opposite directions.",
  "From 7 to −6 the change is −13.","From −6 to 7 the change is 13. The signs reverse.","ordered");
ask("A claim about subtraction","Which rule is true for every integer a?",
  "s7Move",[-8,-3,1,0],"Subtracting −3 gives a result 3 greater than a","Try a negative start, zero and a positive start. Then explain the direction.",
  "Subtracting −3 reverses a move of three left.","This is always a move of three right from a, including when a is negative.",["Subtracting −3 always gives a positive result","Subtracting −3 gives a result 3 greater than a","Subtracting −3 gives a result 3 less than a"]);
ask("A claim about addition","Which condition on an integer b makes ~a+b<a~ for every integer a?",
  "s7Move",[4,-6,0,0],"b is negative","A smaller result must lie to the left of the start.",
  "Every negative move goes left. A zero move stays put and a positive move goes right.","Thus the addend must be negative.",["b is zero","b is positive","b is negative"]);
ask("Find all the starts","Which integers are exactly 6 units from −2? Give both.",
  "signedOrder",[-2,4],[-8,4],"One point lies on each side of −2.",
  "Six places left gives ~-2-6=-8~.","Six places right gives ~-2+6=4~. Both distances are 6.");
ask("Explain a constant difference","Why does adding 4 to both numbers in a subtraction leave the result unchanged?",
  "signedOrder",[-5,6],"Both endpoints move the same distance in the same direction","Think of subtraction as a journey between two points.",
  "Moving both ends of the journey four places right preserves its direction and length.","Equivalently, the extra 4 added to the first number is cancelled by subtracting the extra 4 in the second.",["Both endpoints move the same distance in the same direction","The two new numbers must both be positive","The larger number stays fixed"]);

section("Exit check",reader,4,[65,66,67],"Predict the sign, calculate and check with a reverse move or a second route.");
ask("Exit · a negative move","What is the result of ~-17-(-24)~?",
  "s7Move",[-17,-24,1,0],7,"Undo a move of 24 to the left.",
  "Subtracting −24 is adding 24.","From −17, reaching zero uses 17 of those steps. There are 7 left, so the answer is 7.");
ask("Exit · a missing change","A score of −7 becomes −19 after a single signed change is added. Which integer was added?",
  "s7Move",[-19,-7,1,0],-12,"Find the finish minus the start.",
  "The score falls by 12, so the signed change is ~-19-(-7)=-12~.","Adding −12 to −7 returns the stated score.");
ask("Exit · a missing brick",wall+"The bottom row is 6, −10, x. The top is −9. Find x.",
  "s7Wall",[6,-10,5,3],5,"Find the left middle brick, then the right middle brick.",
  "The left middle brick is ~6-10=-4~. The right must be ~-9-(-4)=-5~.","Solve ~-10+x=-5~ to find ~x=5~. Check that the middle row sums to −9.");

export const integerSumsDeck=assemble(lowerLessons[0],groups,cards,{model:"s7Move",seed:[-3,-5,1,0]},{
  hook:"A score is below zero. Can you make it bigger by subtracting a number? Try it on the number line and explain the direction of the move.",
  objective:"Estimate, add and subtract integers, recover a missing value and explain which patterns work for every starting number.",
  success:"I can show a signed change on a number line, work backwards to check an answer and use an example to test a rule.",
  codes:"7Ni.01 · TWM.01 · TWM.02 · Warm-up 7Ni.04 and 7Ni.06",
  homework:"Make an addition pyramid with top −6 in two different ways. Change only the bottom centre by 3 and predict the new top. Explain why both pyramids change by the same amount.",
  examples,notes:[
    ["Position and move","Zero separates positive and negative integers. A point farther right is greater. The distance between two points is never negative."],
    ["Addition","Start at the first number. Adding a positive number moves right. Adding a negative number moves left. Adding zero leaves the position unchanged."],
    ["Subtraction","Reverse the second move. In particular, ~a-(-b)=a+b~. Keep the starting value a as it is."],
    ["Check a difference","Change equals finish minus start. Add the change back to the starting point to check the finish."],
    ["Estimate","Round each input, compare the estimated sign and size with the exact answer and investigate any big difference."],
    ["Think like a mathematician","Choose examples on both sides of zero. A single counterexample can rule out a claim. To justify a rule for every integer, explain the move for any starting point."]
  ]
});
