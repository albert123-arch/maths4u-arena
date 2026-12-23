import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-algebra-basics",rules="lower-0862-s7-formulas",equations="lower-0862-s7-equations-inequalities";

section("Getting started · signs",rules,4,[2,7],"Rehearse signed changes and equal groups. Read the sign attached to a number separately from the operation between two numbers.",
  ["Start with a number","Start at −4, add 9 and subtract 2. The two stops are 5 and 3. Later we will describe this journey from any starting point."]);
ask("Two stops on a rail","From −7 go 12 units right, then 4 left. Give both stopping positions in order.",
  "journey",[-7,12,-4],[5,1],"Going right adds. Going left subtracts.",
  "The first stop is ~-7+12=5~.","The second stop is ~5-4=1~.","ordered");
ask("Reverse a move","From 6 subtract −3. From the result subtract 12. Give the two successive answers.",
  "s7Move",[6,-3,1,0],[9,-3],"Subtracting a negative reverses a leftward move.",
  "The first change gives ~6-(-3)=9~.","Next ~9-12=-3~.","ordered");
ask("Two cold readings","A sensor moves from −14 °C to −5 °C and then to 2 °C. Give the two signed changes in degrees in order.",
  "journey",[-14,9,7],[9,7],"Find the finish minus the start for each stage.",
  "The first change is ~-5-(-14)=9~ degrees.","The second change is ~2-(-5)=7~ degrees.","ordered");
ask("Distance and displacement","Go from position 3 to −8 and back to −2. Give the total distance and the overall signed change.",
  "journey",[3,-11,6],[17,-5],"Distance counts every step. Change compares the endpoints.",
  "There are 11 steps left and 6 back, a distance of 17.","The signed change is ~-2-3=-5~.","ordered");
ask("Scale a penalty","A loss of 3 points happens seven times. Give the total change and the change for just the first four losses.",
  "ipTrail",[-3,7,0],[-21,-12],"Multiply the change by the number of copies.",
  "Seven copies of −3 total −21.","Four copies give −12.","ordered");
ask("Equal shares of a cost","Share a change of −45 dollars among 9 people. Give the change per person and the change for three of them together.",
  "ipFacts",[-5,9,1],[-5,-15],"Divide first, then multiply.",
  "A single share is ~-45\\div9=-5~ dollars.","Three shares make −15 dollars.","ordered");
ask("One operation after another","Multiply −8 by 3. Then divide that result by 6. Give the two outputs.",
  "ipFacts",[-8,3,2],[-24,-4],"Keep the sign negative at each step.",
  "First ~(-8)\\times3=-24~.","Then ~-24\\div6=-4~.","ordered");
ask("A zero output","Divide 0 by 5, then subtract 7. Give both outputs in order.",
  "s7Ops",[0,5,-7,3,0],[0,-7],"The divisor is positive, so the first step is allowed.",
  "Zero shared into five equal groups gives zero in each.","Subtracting 7 from 0 gives −7.","ordered");

section("Getting started · order",rules,4,[10,15],"Follow each pair of instructions in order. Compare the result with the same numbers in a different order. Brackets make the intended order visible.",
  ["Change one instruction","Starting at 5, double then add 1 to get 11. Add 1 then double to get 12. The second calculation doubles the extra 1 too."]);
ask("Add before scaling","Start with 4. Add 3 and then multiply by 5. Give the value after adding and the final result.",
  "s7Ops",[4,5,3,1,0],[7,35],"The whole sum is multiplied.",
  "Adding gives ~4+3=7~.","Multiplying that sum gives ~7\\times5=35~.","ordered");
ask("Exchange two instructions","Start at 4. Multiply by 5 and then add 3. Give the result after each step.",
  "s7Ops",[4,5,3,0,0],[20,23],"This time only the starting value is multiplied.",
  "First ~4\\times5=20~.","Then ~20+3=23~. The extra 3 is added only once.","ordered");
ask("Divide the total","Start at 18. Add 6 and divide the total by 3. Give the two successive results.",
  "s7Ops",[18,3,6,2,0],[24,8],"Group the addition in brackets.",
  "Add to get 24.","The result is ~(18+6)\\div3=8~.","ordered");
ask("Add after sharing","Start at 18. Divide by 3 and then add 6. Enter the two outputs.",
  "s7Ops",[18,3,6,3,0],[6,12],"Do not share the extra six.",
  "Each share is ~18\\div3=6~.","Adding 6 gives 12.","ordered");
ask("An order check","Find ~15-3\\times4~ and ~(15-3)\\times4~ in order.",
  "priority",[15,3,4,1],[3,48],"What do you multiply by 4 each time?",
  "The first expression gives ~15-12=3~.","The second gives ~12\\times4=48~.","ordered");
ask("Two paths with a negative","Evaluate ~-3+2\\times6~ and ~(-3+2)\\times6~.",
  "priority",[-3,2,6,0],[9,-6],"The first path repeats only the 2.",
  "The first result is ~-3+12=9~.","The second is ~(-1)\\times6=-6~.","ordered");
ask("The word from","Double 9 and subtract the result from 25. Give the doubled number, then the final answer.",
  "s7Ops",[9,2,25,4,0],[18,7],"The number after the word ‘from’ is the starting amount for subtraction.",
  "Twice 9 is 18.","Subtract that result from 25 to obtain ~25-18=7~.","ordered");
ask("A share taken away","Take one quarter of 28 away from 20. Give the quarter, then the amount left.",
  "s7Ops",[28,4,20,5,0],[7,13],"Work out the amount removed before subtracting.",
  "A quarter is ~28\\div4=7~.","The remainder is ~20-7=13~.","ordered");

section("Getting started · missing numbers",equations,4,[19,26],"Use a box for an unknown. Undo the last step first and check the result forwards. A letter can take the place of a box.",
  ["Turn a machine round","An input is multiplied by 4 and then increased by 2 to reach 30. Undo the addition to get 28, then divide by 4 to recover 7. Check that ~4\\times7+2=30~."]);
ask("A hidden addend","Find the missing numbers in order. ~\\Box+9=21~ and ~\\Box+9=4~.",
  "s7Move",[4,9,1,0],[12,-5],"Subtract 9 from each total.",
  "The first number is ~21-9=12~.","The second is ~4-9=-5~. Check that −5 plus 9 is 4.","ordered");
ask("Two missing factors","Find the gaps in ~6\\times\\Box=48~ and ~6\\times\\Box=-30~ in order.",
  "ipFacts",[8,6,1],[8,-5],"Divide each result by the known factor.",
  "The first gap is ~48\\div6=8~.","The second is ~-30\\div6=-5~.","ordered");
ask("Undo two steps","I triple a number and add 8 to reach 35. Give the value just before I added 8, then my starting number.",
  "s7Ops",[6,3,8,0,0],[27,9],"Subtract before dividing. Change the trial input to check.",
  "Undoing the addition gives ~35-8=27~.","Dividing by 3 gives 9. Check that ~3\\times9+8=35~.","ordered");
ask("Undo a whole bracket","I add 5 to my number, then double the sum to reach 14. Give the sum before doubling and the original number.",
  "s7Ops",[4,2,5,1,0],[7,2],"Take half of the output before undoing the addition.",
  "The sum is ~14\\div2=7~.","The starting number is ~7-5=2~.","ordered");
ask("An unknown total","A total is shared equally among four people. Each then receives 3 extra and has 10. Give the original share and the original total.",
  "s7Ops",[12,4,3,3,0],[7,28],"Take away the extra amount per person first.",
  "The share was ~10-3=7~.","There were four equal shares, so the total was 28.","ordered");
ask("Recover the number removed","Start at 32. Subtract twice a number to finish at 14. Give the amount removed and then the number.",
  "s7Ops",[5,2,32,4,0],[18,9],"Compare the starting and finishing values.",
  "The amount removed is ~32-14=18~.","Half of 18 is 9. Check that ~32-2\\times9=14~.","ordered");
ask("Check with two inputs","A rule multiplies the input by 4 and subtracts 5. Give the final outputs for inputs 0 and 3 in order.",
  "s7Ops",[0,4,-5,0,0],[-5,7],"Use the same instructions both times.",
  "For zero, ~4\\times0-5=-5~.","For 3, ~4\\times3-5=7~.","ordered");
ask("Check the reversed rule","A second rule subtracts 5 first and then multiplies by 4. Give its final outputs for inputs 0 and 3 in order.",
  "s7Ops",[0,4,-5,1,0],[-20,-8],"The subtraction happens inside the bracket.",
  "For zero, ~4(0-5)=-20~.","For 3, ~4(3-5)=-8~.","ordered");
ask("A repeated middle brick","Each brick is the sum of the two below. The bottom is 3, 5, 7. Give the top, then the new top if only the middle bottom brick increases by 1.",
  "s7Wall",[3,5,7,6],[20,22],"The centre is used in both sums above it.",
  "The first middle row is 8 and 12, giving 20.","The next middle row is 9 and 13, giving 22. The centre contributes twice.","ordered");
ask("From a box to a letter","A number goes into a machine which adds 6. What can stand for the input when we want a rule for any input?",
  "s7Ops",[4,1,6,0,0],"A variable such as x","The output should change when you change the input.",
  "One fixed number only shows a single example.","A variable x can represent any allowed input. The output is ~x+6~.",["Only 6","A variable such as x","Only the output"]);

function rule(title:string,task:string,seed:number[],answer:string,hint:string,reason:string,check:string){
  ask(title,task,"s7Ops",seed,answer,hint,reason,check,"expression");
}

section("Write the rule with a letter",reader,6,[27,29,32,34],"A variable can take different values. In an expression, multiplication by a letter is often written without the multiplication sign. Give a rule in the stated letter, without an equals sign.",
  ["A changing number of seats","Let r be the number of seats in one row. Five rows have ~5r~ seats. If two more seats are added once, the total is ~5r+2~. For ~r=6~ this gives 32."]);
ask("What stays fixed?","A ticket printer always adds 2 spare tickets to the number ordered. Give the totals for orders of 5 and 11 in that order. What is constant?",
  "s7Ops",[5,1,2,0,0],[7,13],"Change the trial input. Watch which quantity stays at 2.",
  "For 5 the total is 7. For 11 the total is 13.","The order size varies. The extra 2 is constant.","ordered");
rule("A larger collection","I have n stamps. A friend gives me 7 more. Write my new total in terms of n.",
  [3,1,7,0,0],"n+7","Keep the unknown starting count as n.",
  "Each extra stamp increases the total by one. The total is ~n+7~.","For ~n=3~, the expression gives 10 stamps.");
rule("Take away five","A tray starts with x cakes and 5 are sold. Write the number left, assuming there were at least 5.",
  [12,1,-5,0,0],"x-5","The starting amount comes first.",
  "Subtract 5 from x to get ~x-5~.","With 12 cakes the expression gives 7.");
rule("Subtract from a total","A 30 cm ribbon is shortened by p cm. Write its remaining length in cm.",
  [8,1,30,4,0],"30-p","The ribbon starts at 30, not at p.",
  "Take the variable length p from 30. This gives ~30-p~.","When ~p=8~, we get 22 cm.");
rule("Identical cartons","There are 8 cartons, each holding b bottles. Give the total bottle count in terms of b.",
  [6,8,0,0,0],"8b","The carton count multiplies the amount in one carton.",
  "Add eight copies of b, written ~8b~.","If ~b=6~, there are 48 bottles.");
rule("A fair share","A total of t litres is poured equally into 4 tanks. Write the amount per tank in litres.",
  [28,4,0,3,0],"t/4","The total goes above the fraction bar.",
  "Each tank holds ~\\frac{t}{4}~ litres. Type t/4.","With 28 litres the tanks each get 7. Four times the expression returns t.");
rule("Two more than a triple","Write an expression in x for two more than three times x.",
  [5,3,2,0,0],"3x+2","Triple first. Then increase that result by two.",
  "Three times the input is ~3x~. Two more gives ~3x+2~.","At 5 the output is 17. Tripling the sum instead would give 21.");
rule("A smaller fare","A coach trip costs y dollars per person. Five friends book and receive one discount of 4 dollars on the group total. Write their final cost in dollars.",
  [8,5,-4,0,0],"5y-4","There is one discount for the whole booking.",
  "The starting cost is ~5y~. The group pays ~5y-4~.","At 8 dollars each, 40 dollars becomes 36.");
rule("Half a length and a join","A rod is z cm long. Half the rod is joined to a separate 6 cm piece, with no overlap. Write the combined length in cm.",
  [20,2,6,3,0],"z/2+6","The extra 6 cm is used in full.",
  "Half of z is ~\\frac{z}{2}~. The combined length is ~\\frac{z}{2}+6~.","For a 20 cm rod this gives 16 cm.");

section("Unknown, variable or constant?",reader,4,[36,37,38],"Classify a letter by the job it does. An unknown is a particular number we need to find. A variable can take different values. A constant keeps a fixed value in a given rule.",
  ["A named constant","In ~T=kn~ a club fixes k at 4 points per game. The number of games n can vary. In this situation k is a constant, even though it is written with a letter."]);
ask("Same rule, new input","The price rule is ~C=3n+4~. Find C for ~n=2~ and ~n=7~ in order. Which numbers in the rule remain fixed?",
  "s7Ops",[2,3,4,0,0],[10,25],"Replace n each time. Leave 3 and 4 alone.",
  "With two items the cost is ~3\\times2+4=10~. Seven items give ~3\\times7+4=25~.","Both C and n can vary. The rate 3 and the fixed charge 4 stay constant.","ordered");
ask("One missing number","In the equation ~3x+4=25~, what role does x play if we are asked to find the number that makes the sentence true?",
  "s7Ops",[5,3,4,0,0],"An unknown with one required value","The output is already specified.",
  "The equation asks for one input. Remove 4 to get 21 and divide by 3 to get 7.","Here x is the unknown. Only 7 gives the required output.",["A unit of length","An unknown with one required value","Any input will work"]);
ask("A rate set by the club","A club gives k points per lap, with k fixed at 6 throughout a race. In ~P=kn~, n is the number of laps. Which classification is correct for the race?",
  "s7Ops",[4,6,0,0,0],"k is constant and n is variable","Ask which value can change from one runner to another.",
  "Every runner has the same rate k. Different runners can finish different numbers of laps.","The rate k is constant and the lap count n is variable. The total P can vary too.",["Both letters are unknown totals","k is variable and n is constant","k is constant and n is variable"]);

section("Lengths with a fixed total",reader,7,[39,42,45],"Use a single letter for equal lengths. The perimeter is the sum of the sides. Mark which lengths can vary and which total stays fixed. Only use values that make a real shape.",
  ["A rectangle from a loop","A loop 30 cm long makes a rectangle. A length and a width together measure 15 cm. If the width is w cm, the length is ~15-w~ cm."]);
rule("Square frame","A square has side s cm. Write its perimeter in cm.",
  [6,4,0,0,0],"4s","There are four equal sides.",
  "The perimeter is ~s+s+s+s=4s~.","At 6 cm per side the perimeter is 24 cm.");
rule("Missing part of a strip","A 42 cm strip is cut into two pieces. One measures a cm. Write the length of the other in cm.",
  [13,1,42,4,0],"42-a","The two parts add to the fixed total.",
  "Subtract the known part to get ~42-a~.","If a is 13, then the other part is 29 cm.");
rule("Two equal sides","An isosceles triangle has two equal sides each of length x cm and a base of 7 cm. Write the perimeter in cm.",
  [8,2,7,0,0],"2x+7","Use the same letter twice.",
  "The sides sum to ~x+x+7=2x+7~.","For ~x=8~ this is 23 cm.");
ask("Recover the base","A triangle has perimeter 24 cm. Its two sloping sides are each x cm. Write the base length in cm in terms of x.",
  "s7Perim",[9,9,0],"24-2x","Subtract both equal sides from the full perimeter.",
  "Together the slopes measure ~2x~ cm. This leaves ~24-2x~ cm for the base.","For ~x=9~, the base is 6 cm. Three lengths of 9, 9 and 6 add to 24.","expression");
ask("Unequal sloping sides","A triangle has perimeter 24 cm. Its left and right sides measure a cm and b cm. Write the length of the third side in cm.",
  "s7Perim",[7,9,0],"24-a-b","First add the two known lengths.",
  "The known sides total ~a+b~. Subtract the entire sum to get ~24-(a+b)~.","This equals ~24-a-b~. For 7 and 9 it gives 8 cm.","expression");
rule("Two long sides and two short","A rectangle has length m cm and width 4 cm. Give its perimeter in cm.",
  [10,2,4,1,0],"2(m+4)","There are two copies of the sum of the length and width.",
  "Add ~m+4~ and double it. The perimeter is ~2(m+4)~.","When ~m=10~ the perimeter is 28 cm.");
ask("Classify three triangles","Keep the perimeter at 24 cm. Use sloping side pairs (8, 8), (9, 9) and (7, 9). Enter the three base lengths in cm in order. Classify the triangles by equal sides.",
  "s7Perim",[8,8,0],[8,6,8],"Subtract both sloping lengths from 24 each time. Look at all three sides.",
  "The bases are ~24-16=8~, ~24-18=6~ and ~24-16=8~.","The first is equilateral. The second has exactly two equal sides, so is isosceles. The last has three different sides, so is scalene.","ordered");

section("Keep a group together",rules,6,[46,47,50],"When instructions refer to the sum or difference you have just made, keep that result together. Put brackets around the group before multiplying or dividing it.",
  ["A group or an extra?","Six packets each containing x cards and 2 bonus cards give ~6(x+2)~. Six packets of x with just 2 bonus cards for the whole order give ~6x+2~."]);
rule("Double after adding","Start with n, add 9 and double the result. Give the expression.",
  [4,2,9,1,0],"2(n+9)","The extra nine is doubled too.",
  "First make ~n+9~. Two copies make ~2(n+9)~.","At 4, the first result is 13 and the final result is 26.");
rule("Add after doubling","Start with n, double it and then add 9. Give the expression.",
  [4,2,9,0,0],"2n+9","Only n is doubled.",
  "The first result is ~2n~. Adding 9 gives ~2n+9~.","At 4 this gives 17, different from doubling the sum.");
rule("Four identical bags","Each bag originally has p counters. Remove 3 from each of four bags. Write the total number remaining, assuming each bag has at least 3.",
  [8,4,-3,1,0],"4(p-3)","Find the new amount in one bag.",
  "One bag has ~p-3~. Four bags have ~4(p-3)~.","At 8 counters per bag, the four bags now hold 20.");
rule("Take three just once","Four bags hold p counters each. Three counters are removed from the combined collection. Write the total left.",
  [8,4,-3,0,0],"4p-3","The removal happens once.",
  "The combined amount starts at ~4p~. Now subtract 3 to get ~4p-3~.","Four bags of 8 give 32, leaving 29.");
rule("Share a bonus","Add 12 points to a pool of p points, then split the new total equally among three teams. Write each team's share.",
  [15,3,12,2,0],"(p+12)/3","Divide the whole new total.",
  "Share ~p+12~ to give ~\\frac{p+12}{3}~. Use brackets when typing (p+12)/3.","If ~p=15~, then 27 points are shared, giving 9 each.");
rule("A bonus each","Split p points equally among three teams. Give each team 12 extra points. Write one team's final score.",
  [15,3,12,3,0],"p/3+12","Only the original points are divided.",
  "Each team starts with ~\\frac{p}{3}~ and finishes with ~\\frac{p}{3}+12~.","For 15 points the final score is 17 for each team.");

section("Read the direction of subtraction",rules,6,[52,55,57,58],"For ‘subtract A from B’, write B first. A quantity can itself be an expression. Use a trial number to catch a reversal.",
  ["Check the order","Three less than x is ~x-3~. Subtract x from 3 gives ~3-x~. For an input of 8 those outputs are 5 and −5."]);
rule("Two tickets","I have 50 dollars and buy two tickets costing t dollars each. Write the amount of money left.",
  [11,2,50,4,0],"50-2t","Calculate the cost of both tickets before removing it.",
  "The tickets cost ~2t~. The balance is ~50-2t~.","At 11 dollars each the balance is 28 dollars.");
rule("Half taken away","Write the result of subtracting half of x from 18.",
  [12,2,18,5,0],"18-x/2","18 is the starting amount.",
  "Half of x is ~\\frac{x}{2}~. Remove that from 18 to give ~18-\\frac{x}{2}~.","At ~x=12~ the result is 12.");
rule("A third of what remains","A jug has v millilitres. Pour out 30 millilitres. Divide the rest equally among three cups. Give the amount in one cup.",
  [39,3,-30,2,0],"(v-30)/3","The liquid left in the jug is shared.",
  "The remaining amount is ~v-30~. A third is ~\\frac{v-30}{3}~.","At 39 ml, 9 ml remain to be shared and each cup receives 3 ml.");
rule("A fixed allowance","A runner has a 90-minute training allowance. Each of five intervals lasts r minutes. Write the number of minutes left for other activities.",
  [12,5,90,4,0],"90-5r","Remove the entire duration of the five intervals.",
  "The intervals take ~5r~ minutes. The time left is ~90-5r~.","For ~r=12~, the intervals take 60 minutes, leaving 30.");
rule("Four degrees below","A sensor should read twice the outside temperature t. Its reading is 4 degrees lower than that. Write the actual reading.",
  [-3,2,-4,0,0],"2t-4","Read ‘lower than’ as subtracting from the intended reading.",
  "The intended reading is ~2t~, so the actual reading is ~2t-4~.","For ~t=-3~, this gives ~-6-4=-10~.");
ask("Test your translation","A machine subtracts three times its input from 22. Find its outputs for 4 and −2, in order.",
  "s7Ops",[4,3,22,4,0],[10,28],"Use ~22-3x~. Take care when the input is negative.",
  "For 4 the output is ~22-12=10~.","For −2 it is ~22-(-6)=28~.","ordered");
ask("Back to words","Which instruction describes ~5(x-2)~?",
  "s7Ops",[8,5,-2,1,0],"Take 2 from x and multiply the difference by 5","Identify the quantity inside the bracket.",
  "The inner calculation is ~x-2~. The outer factor 5 multiplies that whole difference.","Multiplying first would give ~5x-2~. Taking x from 2 would reverse the difference.",["Multiply x by 5 and subtract 2","Take 2 from x and multiply the difference by 5","Take x from 2 and multiply by 5"]);
rule("One final reversal","Begin with w. Divide by 5 and subtract that answer from 13. Give the expression.",
  [20,5,13,5,0],"13-w/5","The final calculation begins with 13.",
  "The result after division is ~\\frac{w}{5}~. The expression is ~13-\\frac{w}{5}~.","At 20 the output is ~13-4=9~.");

section("Match equivalent rules",rules,7,[60,61,64,66],"Two expressions are equivalent when they always give the same result for allowed inputs. One differing result disproves equivalence. A few matching results alone do not prove it.",
  ["Explain a match","~3(x+1)~ and ~3x+3~ agree because three copies of the bracket contain three copies of x and three extra ones."]);
ask("Same rule in disguise","Choose all expressions equivalent to ~4x+6~ for every x.",
  "s7Ops",[2,4,6,0,0],"6 + 4x|4 × x + 6","Change the order of addition or show the hidden multiplication.",
  "Writing the fixed part first gives ~6+4x~. Writing the multiplication sign gives ~4\\times x+6~.","In ~4(x+6)~ the extra six is repeated four times. In ~6x+4~ the multiplier changes.",["6 + 4x","4(x + 6)","4 × x + 6","6x + 4"]);
ask("One example can mislead","A pupil checks ~2x+4~ and ~3x+2~ at ~x=2~ and says they are equivalent. Which observation settles the question?",
  "s7Lengths",[2,2,4,3,2],"At x = 3 the outputs are 10 and 11","Try a different piece length in the model.",
  "At 2 both outputs are 8. This single match is insufficient.","At 3 the values are 10 and 11. A single disagreement proves they are different rules.",["Both contain x","Both give 8 at x = 2","At x = 3 the outputs are 10 and 11"]);
rule("Three rows and a spare","Three rows each contain c chairs. One extra chair stands by the door. Write the total number of chairs.",
  [7,3,1,0,0],"3c+1","The spare chair appears once.",
  "Three rows give ~3c~. Including the spare gives ~3c+1~.","For seven chairs per row the room holds 22 chairs.");
rule("One spare in every row","Three rows each contain c chairs and one extra seat. Write the total number of seats.",
  [7,3,1,1,0],"3(c+1)","The extra seat is repeated in all three rows.",
  "One row contains ~c+1~ seats. The total is ~3(c+1)~.","With seven ordinary chairs per row, all the rows together seat 24.");
rule("Write a shorter rule","A scoreboard adds n points, adds n again, adds another n, then gives 5 bonus points. Write a single expression for the increase.",
  [9,3,5,0,0],"3n+5","Three equal additions form one product.",
  "The expression ~n+n+n+5~ is equivalent to ~3n+5~.","Three nines plus five give 32.");
rule("Two out of every pack","Four packs each contain m stickers. Two stickers are removed from each of the four packs. Write the total left.",
  [6,4,-2,1,0],"4(m-2)","Count the removed stickers across the four packs.",
  "Each pack has ~m-2~ left, so there are ~4(m-2)~ in total.","Starting from ~4m~ and removing 8 gives the same amount. At ~m=6~ it is 16.");
rule("Use the same letter twice","One box holds b beads. Another holds 6 more than the first. Give the total bead count.",
  [8,2,6,0,0],"2b+6","Write the contents of each box, then add them.",
  "Adding b to ~b+6~ gives ~b+(b+6)~ or ~2b+6~.","For ~b=8~, the boxes hold 8 and 14 beads, making 22.");
rule("A fixed fee first","A workshop charges 8 dollars plus 4 dollars for each of h hours. Write the total cost in dollars.",
  [3,4,8,0,0],"8+4h","The fee is paid once, regardless of the number of hours.",
  "The time charge is ~4h~. Adding the fee gives ~8+4h~.","For three hours, the total is 20 dollars. Writing ~4h+8~ is equivalent.");

section("Compare lengths",rules,7,[68,71,74],"Mark equal pieces with the same letter. For a total, join the lengths. For the excess of A over B, subtract the entire length of B. Check that the variable and the fixed lengths use the same unit.",
  ["Two bars","A bar has length ~4x+8~ cm and another has length ~2x+3~ cm. Remove two x pieces and 3 cm from the longer bar. The excess is ~2x+5~ cm."]);
ask("Join two rails","A rail consists of two pieces of length x cm and an extra 3 cm. A second rail is one piece of length x cm plus 8 cm. Write their total length in cm.",
  "s7Lengths",[5,2,3,1,8],"3x+11","Add the lengths, including both fixed parts.",
  "The rails have lengths ~2x+3~ and ~x+8~. Together they give ~3x+11~.","For 5 cm pieces the rails are 13 and 13 cm, a total of 26 cm.","expression");
ask("Cancel a matching end","Ribbon A contains five equal lengths of r cm and a 2 cm tab. Ribbon B contains two lengths of r cm and the same 2 cm tab. How much longer is A in cm?",
  "s7Lengths",[4,5,2,2,2],"3r","The two identical tabs make no difference to the comparison.",
  "Remove the two lengths of r and the 2 cm tab that both ribbons share.","Three lengths remain, giving ~3r~ cm. At 4 cm per length this is 12 cm.","expression");
ask("A short extension","A frame is x cm wide. A second frame has three times the width of the first plus 4 cm. Write the width of the second frame in cm.",
  "s7Lengths",[6,3,4,1,0],"3x+4","The fixed extension is attached just once.",
  "Three equal widths make ~3x~. The extra length makes ~3x+4~.","For a 6 cm frame, the wider frame is 22 cm wide.","expression");
ask("Remove a whole length","A is ~6p+9~ cm long and B is ~2p+5~ cm long. Write how much longer A is than B, in cm.",
  "s7Lengths",[3,6,9,2,5],"4p+4","Subtract all of B, including its 5 cm end.",
  "The difference is ~(6p+9)-(2p+5)~. Remove two p pieces and 5 cm.","The four remaining pieces and 4 cm give ~4p+4~. At ~p=3~ the difference is 16 cm.","expression");
ask("Both ends extended","A straight path of length d m is extended by 5 m at each end. Give its new length in metres.",
  "s7Lengths",[12,1,10,1,0],"d+10","Count the two extensions before adding.",
  "The extra length is ~5+5=10~ m.","The path measures ~d+10~ m. A path of 12 m would become 22 m.","expression");
ask("Cross the bridge","A walking route uses three paths of length x m and a 14 m bridge on the way out. The walker returns along exactly the same route. Give the round trip distance in metres.",
  "s7Lengths",[10,3,14,3,14],"2(3x+14)","The bridge is crossed on both journeys.",
  "One direction covers ~3x+14~ metres.","Doubling gives ~2(3x+14)~ or ~6x+28~. At ~x=10~ the distance is 88 m.","expression");
ask("Compare two ladder rails","One rail consists of seven sections each of length s cm and an extra 11 cm. The other uses four such sections and an extra 6 cm. Write the difference, longer minus shorter, in cm. Explain why the first is longer for every positive s.",
  "s7Lengths",[8,7,11,4,6],"3s+5","Take away four sections and 6 cm from each rail.",
  "Subtract ~(4s+6)~ from ~7s+11~. The difference is ~3s+5~.","This is positive for any positive s. At ~s=8~ the lengths are 67 cm and 38 cm, a difference of 29 cm.","expression");

section("Exit check",reader,5,[75,76,77],"Identify the role of a letter, translate a new instruction and check that your expression follows the story.");
ask("Exit · the unknown","A printer rule is ~P=5n+2~. For one job the recorded total is 37. When we ask which n gave 37, what is n in this question?",
  "s7Ops",[4,5,2,0,0],"An unknown input","This job has a known output.",
  "The specified output gives ~5n+2=37~. Subtract 2 and divide by 5 to get 7.","We are finding one unknown input. Across many different jobs n may vary.",["A fixed charge of 2","An unknown input","The total output"]);
rule("Exit · give the expression","A team starts with q tokens. Another 6 are added and the whole collection is divided equally among four players. Give the tokens per player.",
  [14,4,6,2,0],"(q+6)/4","Share the added tokens too.",
  "The combined collection is ~q+6~. Each player gets ~\\frac{q+6}{4}~.","Try 14 tokens. With the six extras, each of four players gets 5.");
ask("Exit · two lengths","One bar contains four equal sections of x cm and a 9 cm end. Another contains two sections of x cm and a 3 cm end. Give the excess length of the first bar in cm.",
  "s7Lengths",[5,4,9,2,3],"2x+6","Compare the number of sections, then the end pieces.",
  "The difference is ~(4x+9)-(2x+3)~.","Two extra sections and another 6 cm remain, giving ~2x+6~. At 5 cm per section this is 16 cm.","expression");

export const expressionWordsDeck=assemble(lowerLessons[8],groups,cards,{model:"s7Ops",seed:[4,2,3,1,0]},{
  hook:"Two players hear ‘add three and double’. One writes ~2x+3~. The other writes ~2(x+3)~. Can you make a quick test that tells which player followed the instructions?",
  objective:"Represent unknowns, variables and constants clearly. Translate a situation into a linear expression and read an expression back as instructions.",
  success:"I can explain the order of operations, build a rule using a letter, check it with an input and justify when two rules agree.",
  codes:"7Ae.01 · 7Ae.02 · 7Ae.04 · Warm-up 7Ae.06 · TWM.02 · TWM.05 · TWM.06 · TWM.07",
  homework:"Write four short situations using one letter. Include addition, subtraction, multiplication and sharing. Swap with a partner, translate the stories into expressions and compare results for two trial values. Explain one pair of equivalent rules.",
  examples,notes:[
    ["Letter roles","An unknown has a value we need to find. A variable can take different values. A constant stays fixed in a given situation and can be a number or a named letter."],
    ["Write an expression","Use the requested letter. Three copies of n give ~3n~. A quarter of n is ~\\frac{n}{4}~. An expression alone does not need an equals sign."],
    ["Order","The usual arithmetic rules still apply. Use brackets to keep a sum or difference together. In ~2(x+3)~ the entire sum is doubled."],
    ["Subtraction","Subtract a from b means ~b-a~. When removing a whole length, group all its parts before subtracting."],
    ["Geometry","Use the same letter for equal lengths. Subtract the sum of known sides from a fixed perimeter to find a missing side."],
    ["Test a rule","A single disagreement rules out equivalence. For an argument that always works, explain how the two expressions count the same pieces for every allowed input."]
  ]
});
