import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sequences",functions="lower-0862-s7-functions";

section("Read the whole sequence",reader,11,[1,2,3,4],"Decide whether you need a constant difference or a rule using earlier terms. Check a prediction against every clue.",
  ["A backward check","A sequence falls by 8 each time. If the third term is −5, the second is 3 and the first is 11. Check by subtracting 8 twice."]);
ask("Complete the jump record","The values −22, −15, □, −1, □ have a constant step. Enter the signed step and both missing terms in order.","s7TermTrace",[-22,7,3,0],[7,-8,6],
  "Calculate the second term minus the first.","~ -15-(-22)=7~. Add 7 to −15 to reach −8.","One more jump gives −1 as required, then 6.","ordered");
ask("Hidden start","A constant-step sequence has term 3 equal to 12 and term 6 equal to −15. Enter the step, the first term and term 4.","s7TermTrace",[30,-9,1,0],[-9,30,3],
  "Three jumps carry the third term to the sixth.","The change is −27, so each jump is −9. Reverse two jumps from 12 to get 30.","One forward jump from 12 gives 3 at position 4.","ordered");
ask("A valid pair","Each term from the third onwards equals the sum of the previous two. Terms 4 and 5 are 13 and 21. Enter the first two terms and the sixth term. Check the whole list.","s7SeedSearch",[1,2,233,2],[3,5,34],
  "Subtract the earlier value from the later one to find their predecessor.","The third term is ~21-13=8~, the second is ~13-8=5~, and the first is ~8-5=3~.","The list is 3, 5, 8, 13, 21, 34. The sixth term is 34.","ordered");
ask("Which prediction?","A list starts −3, 6. One suggestion is add 9 and another is multiply by −2. Enter the predicted third terms in that order. The actual third term is −12. Find the fourth term with the matching rule.","s7SplitRules",[-3,-2,2],[15,-12,24],
  "Use the second term as input to each proposal.","Adding 9 gives 15. Multiplying by −2 gives −12, so the multiplication matches.","Continue by multiplying −12 by −2 to obtain 24.","ordered");

section("Check what grows",reader,12,[5,6,7,8],"Sketch the next stage, mark the new pieces and use them to check a prediction without a full drawing.",
  ["Count just once","A chain of six four-stick diamonds has five shared edges. Start with 24 sticks for separate diamonds and remove five repeats to get 19. Equivalently keep one edge and add three per diamond."]);
ask("A border that stays fixed","A display has two tiles at each end. Between them every new stage adds a column of six tiles. The first stage contains one column. Enter totals for stages 2, 5 and 15.","s7TileMat",[2,6,2,0],[16,34,94],
  "How many tiles are present outside the columns?","There are four fixed tiles. Two columns use 12 more and five columns use 30 more.","The totals are 16, 34 and ~4+15\\times6=94~.","ordered");
ask("Rebuild the fan","A design has one central bead. Each arm grows by one bead per stage, starting with one bead per arm. Stages 3 and 4 use 25 and 33 beads. Give the number of arms, the first total and the stage 9 total.","s7Rays",[3,8,1,0],[8,9,73],
  "How many beads appeared in exactly one step?","The change from 25 to 33 is 8. The eight arms have one bead each at stage 1 plus a shared centre.","The first total is 9. At stage 9 there are ~8\\times9+1=73~ beads.","ordered");
ask("Rectangular frames","Each frame is three sticks across and one high. Neighbours in a row share an upright. Give the stick totals for one frame and two joined frames, then the number of complete frames in a strip of exactly 71 sticks.","s7Panels",[2,3,1,0],[8,15,10],
  "Reserve the first upright. How many sticks are then needed for each panel?","One frame needs 8 sticks. A second adds 7, making 15.","With 71 sticks, reserve one upright and divide the other 70 into groups of seven. This gives ten frames.","ordered");
ask("A rejected total","Equal diamonds share one edge between neighbours. A builder has 53 sticks. Give the largest number of complete diamonds, the unused count and how many more sticks would finish another diamond.","s7DiamondBudget",[53,0],[17,1,2],
  "The first diamond costs four sticks and each new one costs three.","Set one edge aside. Seventeen groups of three need 51 more sticks, using 52 in total.","One stick remains. Two more would complete diamond 18.","ordered");

section("Match positions to terms",reader,15,[9,10,11,12,13,14],"Test a rule on a small position. For a target, reverse the rule and check that the position is allowed.",
  ["Signals nine seconds apart","One signal every nine seconds gives times 9, 18, 27, … after the start. The nth signal comes at ~9n~ seconds. A time of 46 seconds would need a non-whole position, so it is not a signal time."]);
ask("Rows of chairs","A hall has 18 chairs in every complete row. Write the rule in n for the total number of chairs in the first n rows.","s7PositionRow",[1,18,3,0],"18n",
  "Count n identical groups.","One row gives 18, two give 36 and three give 54.","The number of chairs is ~18n~.","expression");
ask("A negative offset","The terms −6, −5, −4, −3, … continue by adding one. Give a rule in n for the nth term.","s7PositionRow",[3,7,1,0],"n-7",
  "Use the gap between the position and the value there.","At the first position ~-6-1=-7~. At the fourth position ~-3-4=-7~.","The fixed shift gives ~n-7~.","expression");
ask("Position and value exchange","For the rule ~n+14~ enter the value at position 33 and the position of the value 33. Give the positive difference of your answers.","s7TermHunt",[2,14,33,33],[47,19,28],
  "Use opposite operations for the two requests.","Adding 14 to 33 gives a value of 47. Subtracting 14 from 33 gives position 19.","The answers differ by ~47-19=28~.","ordered");
ask("Skip over 100","For the rule ~6n~, enter the last position with value below 100, its term and the first value above 100.","s7TermHunt",[1,6,100,14],[16,96,102],
  "What are the neighbouring multiples of six?","~6\\times16=96~ and ~6\\times17=102~.","The final position below 100 is 16, with term 96. The next value is 102.","ordered");
ask("Check two lists","List A uses ~n-8~. List B uses ~n+4~. Find the position of 12 in A, the position of 12 in B and the difference B minus A at position 40.","s7PositionRow",[3,8,20,0],[20,8,12],
  "Find the positions first, then find both values at 40.","For A use ~12+8=20~. For B use ~12-4=8~.","At 40 the terms are 32 and 44, a difference of 12.","ordered");
ask("Predict a distant double","One list doubles its position. The other starts with 2 and doubles its previous term. Give the eighth value of each list in order. What is the first position at which the second value is larger?","s7DoubleRule",[8,0],[16,256,3],
  "The first two values agree in the two lists.","The eighth value of the first list is 16. The second lists 2, 4, 8, 16, 32, 64, 128, 256.","At position 3 the comparison is 8 against 6. This is the first time the second value is larger.","ordered");

section("Run, reverse and explain",functions,12,[15,16],"Use the inverse operations in order. Represent one function with arrows, words and a formula in two variables.",
  ["A fixed fee","A charge of one coin per card plus six coins for delivery gives ~y=x+6~. A total of 20 coins therefore means ~x=14~ cards."]);
ask("Swap machines","A partner adds 7 to a secret integer, multiplies by 3 and subtracts 5. The output is 13. Enter the three results as you reverse the operations, ending with the secret integer. Predict the change in output if the input increases by one.","s7RunStages",[-1,7,3,-5,1,0],[18,6,-1],
  "Add back 5 before dividing by 3.","Reverse the machine to obtain 18, 6 and −1. Running −1 forwards gives ~6\\times3-5=13~.","Increasing the input to 0 increases the output to 16. The change is 3 because only the multiplication scales the difference.","ordered");
ask("Opening bonus","A stall gives one token per game plus an opening bonus. The arrows show games to tokens as ~0\\to8~, ~2\\to10~ and ~5\\to13~. Write y in terms of x on paper. Enter the bonus, the tokens after 11 games and the number of games for 32 tokens.","s7RunStages",[5,0,1,8,0,0],[8,19,24],
  "Use the output for zero games to identify the bonus.","The bonus is 8 tokens. The rule ~y=x+8~ gives 19 tokens after 11 games.","Undo the addition to find ~32-8=24~ games. Each number of games gives one token total.","ordered");

section("Independent check",functions,10,[17,18,19],"Check an exact supply, an algebraic rule and a reverse calculation.");
ask("Exit · complete frames","Make joined panels two sticks wide and three sticks high, with one upright shared at each join. How many panels use 59 sticks exactly? Give the panel count and the number of upright strips.","s7Panels",[5,2,3,0],[8,9],
  "Keep three sticks for the first upright.","Each panel adds four horizontal sticks and three vertical sticks, a group of seven.","~(59-3)/7=8~ panels require nine upright strips.","ordered");
ask("Exit · shifted positions","A list has term 21 at position 9 and grows by one each step. Write the nth term using n.","s7PositionRow",[2,12,9,0],"n+12",
  "Find the same signed gap for every position.","The term is ~21-9=12~ ahead of its position.","This gives ~n+12~. At position 9 the result is 21.","expression");
ask("Exit · test one output","A machine multiplies an input by 5 and subtracts 4. Enter the output for input −2, then the input needed to make output 41.","s7RunStages",[-2,0,5,-4,0,0],[-14,9],
  "Use the forward machine for the first part and the reverse machine for the second.","Multiplying −2 by 5 and subtracting 4 gives −14.","To reverse 41, add 4 then divide by 5. The input is 9.","ordered");

export const sequencesFunctionsReviewDeck=assemble(lowerLessons[48],groups,cards,{model:"s7SplitRules",seed:[-3,-2,2]},{
  hook:"Two rules predict the same next number. How can you find the first place where their predictions separate?",
  objective:"Relate growing patterns and integer sequences to simple nth terms, then use functions to generate outputs and recover inputs.",
  success:"I can explain a pattern using a sketch, justify whether a value occurs and translate a rule into words and algebra.",
  codes:"7As.01 · 7As.02 · 7As.03 · 7As.04 · TWM.01 · TWM.02 · TWM.03",
  homework:"Create a four-question quiz. Include a pattern with a shared edge, two possible continuations of a list, a target that a position rule misses and a machine to undo. Provide a check for each answer.",
  examples,notes:[
    ["Sequence","A term-to-term rule acts on previous values. A position-to-term rule acts on the position."],
    ["Drawing","The repeated group gives the change. Count fixed pieces and shared edges only once."],
    ["Position","When you reverse an nth-term rule the position must be a positive whole number."],
    ["Function","Each allowed input has exactly one output. Write down what both variables mean."],
    ["Reverse","Undo operations in reverse order and substitute the recovered input to check it."]
  ]
});
