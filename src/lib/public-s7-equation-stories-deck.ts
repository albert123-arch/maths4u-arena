import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-equations-inequalities",letters="lower-0862-s7-algebra-basics",rules="lower-0862-s7-formulas";

section("Does it balance?",letters,5,[1,4,6],"An equation says two values are equal. A solution is a number that makes that statement true. Replace x by a trial number and compare both sides.",
  ["A missing score","A team scored x points before a bonus of 6 took it to 17. In ~x+6=17~, try 10 and then 11. Only 11 makes the total 17."]);
ask("A sealed envelope","A sealed envelope holds x badges. With four loose badges there are 16 in all. Write an equation and enter the number inside.","lnBalance",[1,4,0,16,10,1],12,
  "Read the total as the whole collection.","~x+4=16~. Remove four from each side to get ~x=12~.","The envelope alone holds 12. Putting the loose four back gives 16.");
ask("Both readings","Test ~x=5~ in ~3x+2=17~. Give the left and right readings in order.","lnBalance",[3,2,0,17,5,1],[17,17],
  "Multiply before adding.","The left reading is ~3\\times5+2=17~.","The right reading is already 17. Both sides match, so 5 works.","ordered");
ask("Spot the tilt","Test ~x=7~ in ~2x-3=13~. Enter the left value then the right value. Does the trial work?","lnBalance",[2,-3,0,13,7,1],[11,13],
  "Only one side changes as you vary x.","The left side is ~14-3=11~. The right is 13.","These differ by two, so 7 fails. Raising x by one raises the left by two.","ordered");
ask("Check below zero","At ~x=-2~, what are the two sides of ~5x+7=-3~ in order?","lnBalance",[5,7,0,-3,-2,1],[-3,-3],
  "Keep the minus sign on the number you substitute.","~5(-2)+7=-10+7=-3~.","Both sides equal −3. A negative number can be a solution.","ordered");
ask("Three candidates","Which of 1, 3 and 5 solves ~4x+1=13~? Enter the solution.","lnBalance",[4,1,0,13,1,1],3,
  "List the three outputs in the same order.","The outputs are 5, 13 and 21.","Only the middle value matches 13, so x is 3.");
ask("Repair the trial","A pupil thinks ~x=6~ solves ~4x-5=23~. Enter the left side at this trial, then the corrected x.","lnBalance",[4,-5,0,23,6,1],[19,7],
  "How much does one extra x unit add to the total?","At 6 the result is ~24-5=19~, four too small.","Increase x by 1. At 7 the result is ~28-5=23~.","ordered");

function solve(title:string,rule:string,v:number[],answer:number,move:string,check:string){
  ask(title,"Solve ~"+rule+"~ for x. Check in the original equation.","lnMove",[...v,1],answer,
    "Undo the last operation on the unknown. Keep both sides equal.",move,check);
}
section("Undo a shift",reader,4,[7,9],"Adding or subtracting the same amount on both sides keeps an equation balanced. Write a new line with the unknown on its own.",
  ["Across zero","~x+8=3~ gives ~x=3-8=-5~. Substituting back gives ~-5+8=3~."]);
solve("Remove nine","x+9=24",[1,9,0,24],15,"Subtract 9 from both sides. ~x=24-9=15~.","~15+9=24~.");
solve("Replace seven","x-7=12",[1,-7,0,12],19,"Add 7 to both sides. ~x=12+7=19~.","~19-7=12~.");
solve("Below the starting mark","x+12=5",[1,12,0,5],-7,"Subtract 12 from both sides. ~x=5-12=-7~.","~-7+12=5~.");
solve("Finish in debt","x-9=-6",[1,-9,0,-6],3,"Add 9 to both sides. ~x=-6+9=3~.","~3-9=-6~.");
solve("Zero as the target","x+15=0",[1,15,0,0],-15,"Subtract 15. ~x=0-15=-15~.","~-15+15=0~.");
solve("Two negative readings","x-5=-13",[1,-5,0,-13],-8,"Add 5. ~x=-13+5=-8~.","~-8-5=-13~.");

section("Share a total",rules,4,[13,17],"Divide both sides by the same non-zero factor to find one share. Keep the sign of the quotient and check using multiplication.",
  ["Four equal changes","~4x=-28~ means four identical changes together give −28. Each change is −7 because ~4(-7)=-28~."]);
solve("Six equal portions","6x=54",[6,0,0,54],9,"Divide each side by 6. ~x=54\\div6=9~.","~6\\times9=54~.");
solve("A dozen units","12x=84",[12,0,0,84],7,"Divide by 12. ~x=84\\div12=7~.","~12\\times7=84~.");
solve("A negative total","5x=-35",[5,0,0,-35],-7,"Divide by 5. ~x=-35\\div5=-7~.","~5(-7)=-35~.");
solve("Nothing left","9x=0",[9,0,0,0],0,"Divide both sides by 9. ~x=0~.","~9\\times0=0~. Dividing zero by nine is allowed.");
solve("A negative multiplier","-3x=18",[-3,0,0,18],-6,"Divide by −3. ~x=18\\div(-3)=-6~.","~(-3)(-6)=18~.");
solve("A half unit matters","4x=26",[4,0,0,26],6.5,"Divide by 4. ~x=26\\div4=6.5~.","~4\\times6.5=26~. Whole coefficients can give a fractional solution.");

section("Read either way",reader,5,[19,24],"The equals sign works in either direction. Swap the two complete sides, keeping each sign with its term. Explain why reversing the two sides needs no change of operation.",
  ["Who goes first?","~31=x+14~ reads as 31 equals the sum of x and 14. The same equation is ~x+14=31~, giving ~x=17~."]);
solve("Total first","29=x+11",[0,29,1,11],18,"Write ~x+11=29~ and subtract 11 to get 18.","~29=18+11~.");
solve("A smaller left side","6=x-18",[0,6,1,-18],24,"Write ~x-18=6~ and add 18 to get 24.","~6=24-18~.");
solve("Four steps back","-11=x+4",[0,-11,1,4],-15,"Write ~x+4=-11~ and subtract 4 to get −15.","~-11=-15+4~.");
solve("Zero on the left","0=x-13",[0,0,1,-13],13,"Add 13 to both sides. ~13=x~.","~0=13-13~.");
solve("Left of a product","56=8x",[0,56,8,0],7,"Divide both sides by 8. ~7=x~.","~56=8\\times7~.");
solve("Reversed and negative","-32=4x",[0,-32,4,0],-8,"Divide each side by 4. ~-8=x~.","~-32=4(-8)~.");
solve("A number removed","7=20-x",[0,7,-1,20],13,"Read ~20-x=7~. Subtract 20 to get ~-x=-13~ and take opposites.","~7=20-13~.");

section("Tell the story in symbols",letters,6,[26,28,29],"Say what the letter measures. Record each operation in the order it happens. Write a complete equation with the given result. Try reading the equation back to a partner.",
  ["Which happens first?","A machine triples a number and then adds 2 to give 20. Its equation is ~3x+2=20~. Tripling after adding 2 would instead give ~3(x+2)=20~."]);
ask("A card turned over","I subtract 14 from the number on a hidden card and get 9. Write my equation and enter the hidden number.","lnBalance",[1,-14,0,9,20,1],23,
  "Start with the hidden number x.","~x-14=9~. Add 14 to both sides to find x.","The card shows 23, since ~23-14=9~.");
ask("A second thought","I get 42 when I multiply my secret number by seven. Write the equation and enter the number.","lnBalance",[7,0,0,42,5,1],6,
  "How many equal copies are there?","~7x=42~. Divide both sides by 7.","~x=6~ works because ~7\\times6=42~.");
ask("Subtract from a fixed score","I subtract a hidden number from 16 and get 21. Enter the hidden number.","lnBalance",[-1,16,0,21,-3,1],-5,
  "The starting value is 16. Removing a negative makes it larger.","~16-x=21~ gives ~-x=5~ after subtracting 16.","~x=-5~. Check ~16-(-5)=21~.");
ask("Three more than twice","Which equation says that three more than twice x is 25?","lnMachine",[2,3,25,0],"2x + 3 = 25",
  "Double x before adding 3.","The doubled number is ~2x~. Add 3 once to make ~2x+3=25~.","~x=11~ gives ~22+3=25~.",["3x + 2 = 25","2(x + 3) = 25","2x + 3 = 25"]);
ask("Read a bracket aloud","Which story describes ~4(x-2)=28~ exactly?","lnMachine",[4,-2,28,1],"Reduce x by 2 then quadruple",
  "Read inside the bracket first.","The bracket means reduce x by 2. Multiply the entire new number by 4 to get 28.","The reduced number is 7, so ~x=9~ gives ~4(9-2)=28~.",["Quadruple x then subtract 2","Reduce x by 2 then quadruple","Subtract x from 2 then quadruple"]);
ask("A difference of two amounts","Which instruction gives ~30-3x=12~?","lnBalance",[-3,30,0,12,5,1],"Subtract triple x from 30",
  "Name the amount being removed.","The removed amount is ~3x~. It is taken from 30 to leave 12.","The removed amount is 18, so ~x=6~.",["Triple the difference of 30 and x","Subtract triple x from 30","Subtract 30 from triple x"]);

section("Work backwards",reader,6,[32,33,36],"Undo operations in reverse order. To undo multiply then add, first subtract and then divide. If the expression has a bracket, identify the operation outside it first.",
  ["A two-stage code","~5x+6=41~ gives ~5x=35~ after subtracting 6. Divide by 5 to get 7. The forward journey is 7 to 35 to 41."]);
ask("Find the middle number","I double a number and add 9 to reach 35. Enter the value just after doubling, then my starting number.","lnMachine",[2,9,35,0],[26,13],
  "Travel from 35 towards the start.","~2x+9=35~ gives ~2x=26~. Halve 26.","The starting number is 13. Double to get 26 and add 9 to reach 35.","ordered");
ask("The order matters","I add 9 to a number and then double the result to reach 34. Enter the starting number.","lnMachine",[2,9,34,1],8,
  "This time the last action is doubling.","~2(x+9)=34~. Halve both sides, giving ~x+9=17~.","Subtract 9. Starting at 8 gives 17 and then 34.");
solve("Undo addition first","3x+8=29",[3,8,0,29],7,"Subtract 8 to get ~3x=21~. Divide by 3 to get 7.","~3(7)+8=21+8=29~.");
solve("Restore a deduction","4x-6=26",[4,-6,0,26],8,"Add 6 to get ~4x=32~. Divide by 4 to get 8.","~4(8)-6=32-6=26~.");
solve("A two-step reversal","45=6x+9",[0,45,6,9],6,"Subtract 9 to get ~36=6x~. Divide by 6 to get ~6=x~.","~45=6(6)+9~.");

section("Keep the signs",rules,5,[37,40,42],"Keep a negative multiplier attached to x. When the unknown is the amount being removed, look for the total removed before finding one unit.",
  ["Subtracted groups","~25-4x=13~ means four groups were taken from 25. The difference is 12, so each group was 3. Check ~25-4(3)=13~."]);
solve("A product below zero","3x+10=-8",[3,10,0,-8],-6,"Subtract 10 to get ~3x=-18~. Divide by 3 to get −6.","~3(-6)+10=-18+10=-8~.");
solve("Add to a negative","7x-13=-6",[7,-13,0,-6],1,"Add 13 to get ~7x=7~. Divide by 7 to get 1.","~7(1)-13=-6~.");
solve("Subtract four groups","41-4x=9",[-4,41,0,9],8,"The four groups removed total ~41-9=32~. Divide 32 by 4.","~41-4(8)=9~.");
solve("Remove a negative quantity","12-2x=20",[-2,12,0,20],-4,"Subtract 12 from both sides. ~-2x=8~. Divide by −2.","~12-2(-4)=12+8=20~.");
solve("A quotient between integers","6x+4=19",[6,4,0,19],2.5,"Subtract 4 to get ~6x=15~. Divide by 6 to get 2.5.","~6(2.5)+4=15+4=19~.");
solve("Choose the first operation","-17=3-5x",[0,-17,-5,3],4,"Subtract 3 to get ~-20=-5x~. Divide by −5.","~-17=3-5(4)~.");

section("Measure a row",reader,6,[43,45,46],"Draw a row with no gaps or overlaps. Label equal lengths x and mark the fixed length separately. Set the total equal to the target and check the units.",
  ["Fence panels","Four identical panels and a 5 cm strip make a 49 cm model fence. ~4x+5=49~ gives ~4x=44~. Each panel is 11 cm wide."]);
ask("Three blocks and a spacer","Three blocks each measure x cm. A 7 cm spacer completes a row of 34 cm. Write the left side of the equation ~\\square=34~ in terms of x.","s7Blocks",[3,7,34,7],"3x+7",
  "The spacer appears only once.","Three blocks contribute ~3x~ and the spacer adds 7, giving ~3x+7=34~.","Solving gives ~3x=27~ and ~x=9~ cm. ~27+7=34~.","expression");
ask("Two end strips","A row of five equal bricks of length x cm has a 3 cm strip at each end. Write the total length in cm as an expression to set equal to 46.","s7Blocks",[5,6,46,6],"5x+6",
  "Slide the two strips together to make the model’s single end piece.","~5x+3+3=5x+6~. Set this equal to 46.","Removing 6 leaves 40. Each brick is 8 cm long. ~5(8)+6=46~.","expression");
ask("Fit six tiles","Six tiles of equal width and one 8 cm trim fit a 74 cm shelf. Find the width of one tile in cm.","s7Blocks",[6,8,74,9],11,
  "First remove the trim from the shelf length.","~6x+8=74~ gives ~6x=66~. Divide by 6.","One tile is 11 cm wide. ~6(11)+8=74~.");
ask("Challenge a measurement","Four equal bricks and a single 8 cm block fill 56 cm. A pupil gets 6 cm per brick from ~4(x+8)=56~. What has gone wrong in the model?","s7Blocks",[4,8,56,6],"The fixed block was counted four times",
  "Count how many separate 8 cm blocks the equation describes.","The fixed block is used once, so the equation is ~4x+8=56~. The incorrect model adds four copies of the spacer.","With the correct model ~4x=48~ and each brick is 12 cm. Four bricks and 8 cm give 56 cm.",
  ["The fixed block was counted four times","The four equal lengths should be subtracted","The total must be divided by eight"]);

section("Keep the perimeter fixed",letters,5,[47,48,49],"Use one letter for equal sides. Compare several triangles with a fixed perimeter, then state a rule that works for all valid choices. Check that two sides together exceed the third.",
  ["An 18 m border","A triangular patch has a 4 m base and two equal sides x metres long. ~2x+4=18~ gives 7 m per equal side. Since ~7+7>4~, it closes."]);
ask("A triangular garden","A triangular border is 32 m long. Its base is 8 m and its other sides are equal. Find one equal side in metres.","s7Fence",[8,9,32],12,
  "Subtract the base before sharing.","~2x+8=32~ gives ~2x=24~ and ~x=12~.","~12+12+8=32~. The two equal sides together exceed the base.");
ask("Change only the base","A 32 m triangle now has a 12 m base and two equal sides. Enter one equal side in metres, then how much shorter it is than a 12 m reference length.","s7Fence",[12,12,32],[10,2],
  "The extra 4 m in the base comes from two equal sides.","~2x+12=32~ gives ~2x=20~, so ~x=10~.","Each equal side loses 2 m. Check ~10+10+12=32~.","ordered");
ask("Generalise the change","For a fixed perimeter, the base of an isosceles triangle grows by 6 m. Both triangles are possible. By how many metres must each equal side shrink? Explain your rule for any increase.","s7Fence",[14,12,32],3,
  "Both equal sides must cover the increase between them.","Together the equal sides must lose 6 m, so each loses ~6\\div2=3~ m.","In general each side loses half the increase. At perimeter 32 m the base can go from 8 to 14 while the sides go from 12 to 9.");

section("Build a model from words",letters,5,[50,53,55],"Name the unknown quantity and its units. Distinguish a fixed amount from a cost for each item. Think about whether your final answer is possible in the situation.",
  ["An entry fee","Two visits cost x dollars each. With an 8 dollar joining fee, the total is 32 dollars. ~2x+8=32~ gives ~x=12~ dollars per visit."]);
function story(title:string,context:string,k:number,add:number,total:number,answer:string,reason:string,check:string){
  ask(title,context+" Write the expression in x on the left of ~\\square="+total+"~.","lnBalance",[k,add,0,total,2,1],answer,
    "Which quantity repeats? Is the fixed amount added or removed?",reason,check,"expression");
}
story("Entry and skates","Three tickets cost x dollars each. One pair of skates costs 4 dollars to hire. The total is 31 dollars.",3,4,31,"3x+4",
  "The tickets cost ~3x~ dollars. Add 4 once to get ~3x+4=31~.","~3x=27~, so ~x=9~ dollars. Three nines and four give 31.");
story("Spend from a gift card","A card holds 50 dollars. After buying four books at x dollars each, 14 dollars remain.",-4,50,14,"50-4x",
  "The books cost ~4x~. The remaining amount is ~50-4x~.","~50-4x=14~ gives ~4x=36~ and ~x=9~ dollars. Subtract 36 to leave 14.");
story("Six full sleeves","Six sleeves each hold x cards. With 11 loose cards there are 65 altogether.",6,11,65,"6x+11",
  "There are ~6x~ in sleeves. Include 11 loose cards to get ~6x+11=65~.","~6x=54~, so ~x=9~. Six groups of nine plus eleven make 65.");
story("One discount","Five identical notebooks cost x dollars each. A discount of 6 dollars on the whole order leaves 34 dollars to pay.",5,-6,34,"5x-6",
  "Subtract 6 just once from ~5x~. This gives ~5x-6=34~.","~5x=40~ gives ~x=8~ dollars. Five eights less six give 34.");
ask("Charity lap total","A team starts with 12 dollars and earns 4 dollars per lap. It finishes with 68 dollars. How many laps did it complete?","lnMachine",[4,12,68,0],14,
  "Only the money earned after the start comes from laps.","~4x+12=68~ gives ~4x=56~. Divide by 4.","There were 14 laps. ~4(14)+12=68~.");
ask("Rising water","A tank starts with 18 litres. Seven equal buckets raise this to 67 litres. Find the litres per bucket.","lnBalance",[7,18,0,67,6,1],7,
  "Count the added litres before sharing equally.","~7x+18=67~ gives ~7x=49~.","One bucket holds 7 litres. ~18+7(7)=67~.");
ask("An afternoon temperature","The temperature rises by 9 degrees from the morning reading to reach 2°C. Find the morning temperature in °C.","lnBalance",[1,9,0,2,-3,1],-7,
  "The morning reading can be negative.","~x+9=2~ gives ~x=2-9=-7~.","A rise from −7°C by 9 degrees reaches 2°C.");
ask("A bag of tokens","A player spends 3 tokens each turn. After some turns there are 8 left from 35. How many turns were played?","lnBalance",[-3,35,0,8,6,1],9,
  "Find the tokens used first.","~35-3x=8~ means ~3x=27~.","The player had 9 turns. ~35-3(9)=8~.");
ask("Can the answer fit?","A club has 38 identical badges. It keeps 5 and puts all others equally into four bags. Which conclusion is correct if badges must stay whole?","lnMachine",[4,5,38,0],"It is impossible with these totals",
  "You cannot put part of a badge in a bag.","~4x+5=38~ gives ~4x=33~. Division gives 8.25.","The equation has a solution, but it is unsuitable. Eight per bag leaves one extra and nine needs three more.",
  ["Round to 8 badges in each","It is impossible with these totals","Round to 9 badges in each"]);

section("Nine card pairs",rules,5,[59,60],"Choose one multiplier and one amount to add. Solve the equation for each pair. Look for patterns in the divisibility of the amount left after subtraction.",
  ["One pair","For a target of 22, choosing ×3 then +4 gives ~3x+4=22~. Subtract 4 then divide 18 by 3 to find 6."]);
ask("Count whole answers","Multiply x by 2, 3 or 5 and then add 1, 4 or 7 to make 19. How many of the nine pairs give a whole-number solution? Count a repeated answer each time.","s7EquationPairs",[19,1,0],6,
  "Test which of 18, 15 and 12 divide exactly by each multiplier.","For ×2, two work. For ×3 all three work. For ×5 only 15 works.","The number of suitable pairs is ~2+3+1=6~.");
ask("A repeated solution","Form nine equations by multiplying x by 2, 3 or 5, then adding 1, 4 or 7 to reach 19. Which value of x solves two of the equations? Name both equations.","s7EquationPairs",[19,3,0],6,
  "Organise solution values by multiplier.","For 2 the row is 9, 7.5, 6. For 3 it is 6, 5, 4. For 5 it is 3.6, 3, 2.4.","Only 6 repeats. ~2(6)+7=19~ and ~3(6)+1=19~.");

section("Exit check",reader,4,[61,62,63],"Read a new equation, explain an inverse operation and turn a situation into an equation. Verify each answer.");
solve("Exit · read from the right","26=4x+2",[0,26,4,2],6,"Subtract 2 on both sides. ~24=4x~ gives ~6=x~.","~4(6)+2=26~.");
ask("Exit · test the sign","For ~9-3x=21~, find x and then give the value of the left side at your solution.","lnBalance",[-3,9,0,21,0,1],[-4,21],
  "After removing 9, divide by a negative number.","~-3x=12~ gives ~x=-4~.","~9-3(-4)=9+12=21~.","ordered");
ask("Exit · a model train","A row of seven equal carriages and a 9 cm engine is 93 cm long, with no gaps. Form an equation and find the length of one carriage in cm.","s7Blocks",[7,9,93,8],12,
  "Set aside the engine length first.","~7x+9=93~ gives ~7x=84~ and ~x=12~.","Each carriage is 12 cm long. ~7(12)+9=93~.");

export const equationStoriesDeck=assemble(lowerLessons[12],groups,cards,{model:"s7Blocks",seed:[3,4,25,6]},{
  hook:"Three identical blocks and one 4 cm stop must fill a 25 cm channel. A designer suggests 6 cm blocks. How could you show the problem and correct it without guessing?",
  objective:"Translate words into equations with integer coefficients and the unknown on one side. Solve by inverse operations and check by substitution.",
  success:"I can name the unknown, keep an equation balanced, solve in either direction and explain whether the answer makes sense.",
  codes:"7Ae.01 · 7Ae.02 · 7Ae.06 · TWM.02",
  homework:"Make three triangle designs with a perimeter of 40 m and two equal sides. Write and solve an equation for each design. Explain how changing the base changes each equal side. Find a base that gives an equation solution but no possible triangle.",
  examples,notes:[
    ["Equality","The two sides must have the same value. ~3x=18~ and ~18=3x~ ask for the same number."],
    ["Model","Let x stand for one unknown amount and state its unit. Repeated equal groups give a product. Include each fixed amount exactly once."],
    ["Undo","Use inverse operations in reverse order. Apply the same change to both sides. Never divide by zero."],
    ["Signs","For ~17-2x=9~, the removed amount is 8. Therefore ~2x=8~ and ~x=4~."],
    ["Check","Put your result back into the original equation. Compare the two sides, then check the units and any limits on possible values."],
    ["Generalise","If two equal sides share what is left of a fixed perimeter, each is half of the remainder. Each side changes by half the opposite change in the base."]
  ]
});
