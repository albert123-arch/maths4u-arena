import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {LettersModel} from "./public-letters-tools";

const {groups,cards,examples,section,ask}=lessonCards<LettersModel>();
const reader="intro-algebra-letters",rule="expression";

section("What does the letter mean?",reader,6,[1,6],"Define the quantity, its unit and the values it can take.",
  ["A changing count","If each tray holds ~t~ cakes, four identical full trays hold ~4t~ cakes. The letter stands for the number of cakes on one tray. It is a number, not a label for a tray."]);
ask("Mystery bags","There are five identical bags of counters and two loose counters. The total is written as ~5x+2~. What does ~x~ represent?","bags",[6,5,2],"Counters in one bag",
  "Imagine opening one bag. Which count was hidden?","The 5 counts the bags and the 2 counts the loose counters.","Each bag contributes the same number of counters. That number is ~x~.",["Number of bags","Counters in one bag","All the counters","Loose counters"]);
ask("A bag is opened","Four identical bags each contain ~x~ beads. There are seven extra beads. If ~x=6~, how many beads are there in all?","bags",[6,4,7],31,
  "Replace each bag by six beads.","Four bags contribute ~4\\times6=24~ beads.","Add the seven loose beads to get 31.");
ask("The same letter twice","Two shelves each hold ~x~ books. One more book is placed on the second shelf. Write an expression in ~x~ for the new total.","bags",[7,2,1],"2x+1",
  "Write the shelf totals separately before adding.","The first shelf holds ~x~ and the second holds ~x+1~.","Their sum is ~x+(x+1)=2x+1~.",rule);
ask("Allowed values","Let ~p~ be the number of people using a lift that can hold at most eight people. An empty lift is possible. Which cards can be values of ~p~?","bags",[1,8,0],"0|5|8",
  "People are counted in whole numbers. Check both limits.","The smallest count is zero and the largest is eight.","The cards 0, 5 and 8 meet the conditions. A fraction of a person is not a count.",["−1","0","2.5","5","8","9"]);
ask("One value or many?","A fee in dollars is given by ~4n+6~ for ~n~ visits. Which quantity varies when the number of visits changes?","feeGraph",[3,4,6],"The total fee",
  "Identify what is fixed and what depends on the input.","The charge per visit is 4 dollars and the fixed fee is 6 dollars.","The total fee depends on ~n~. One more visit increases the fee by 4 dollars.",["The fixed fee","The charge per visit","The total fee"]);
ask("Write a general count","There are seven equal bags, with ~x~ seeds in each, and nine more seeds on the table. Write the total number of seeds in terms of ~x~.","bags",[3,7,9],"7x+9",
  "How many copies of the hidden number are there?","Seven bags contribute ~7x~. Add the loose seeds once.","The total is ~7x+9~. With three in each bag this gives 30.",rule);
ask("Which quantities can be equal?","Two packets contain ~a~ and ~b~ cards respectively. Does writing different letters require the counts to be different?","bags",[5,2,0],"No, they can be equal",
  "Try filling the packets with five cards each.","The symbols name two quantities. Their values depend on the contents.","It is possible to have ~a=5~ and ~b=5~. Different letters can have equal values.",["Yes, always different","No, they can be equal"]);

section("Read the notation",reader,7,[8,14],"Distinguish a coefficient, a sum and a power by testing several inputs.",
  ["Three readings","At ~x=5~, the expressions ~3x~, ~3+x~ and ~x^2~ give 15, 8 and 25. Writing a number beside a letter indicates multiplication."]);
ask("Three rules at once","For ~x=4~, enter the values of ~2x~, ~2+x~ and ~x^2~ in that order.","symbolBars",[4,2],[8,6,16],
  "Read the three operations aloud before replacing x.","Twice 4 is 8. Adding 2 to 4 gives 6.","The square is ~4\\times4=16~. The three results are 8, 6 and 16.","ordered");
ask("Count the copies","Which expressions always mean five copies of ~x~ added together? Select every correct card.","symbolBars",[3,5],"~5x~|~x+x+x+x+x~|~x\\times5~",
  "Distinguish repeated addition from repeated multiplication.","The sum of five copies is ~5x~. The product ~x\\times5~ has the same value.","The power ~x^5~ multiplies five copies. The sum ~x+5~ adds a fixed number.",["~5x~","~x^5~","~x+x+x+x+x~","~x+5~","~x\\times5~"]);
ask("Find the coefficient","In the expression ~11-6x~, what signed number multiplies ~x~?","wordMachine",[1,6,11],-6,
  "Write subtraction as addition of a negative term.","The expression is ~11+(-6)x~.","The coefficient of ~x~ is −6. Increasing ~x~ by 1 reduces the result by 6.");
ask("Use a power","Write three factors of ~m~ multiplied together as an expression in ~m~. Try using a power.","factorChain",[2,3,1,1],"m^3",
  "The exponent records how many times a factor occurs.","The product is ~m\\times m\\times m~.","Its short form is ~m^3~. For ~m=2~ it gives 8, while ~3m~ would give 6.",rule);
ask("A negative test","When ~x=-3~, find ~3x~, ~3+x~ and ~x^2~, in that order.","symbolBars",[-3,3],[-9,0,9],
  "Use brackets when replacing x by a negative number.","The product is ~3(-3)=-9~ and the sum is ~3+(-3)=0~.","The square ~(-3)^2~ equals 9.","ordered");
ask("Two rules meet","Find both whole numbers ~x~ for which ~3x=x^2~. Give them in either order.","symbolBars",[1,3],[0,3],
  "Try zero before dividing by a letter.","Zero gives two zeros. For a non-zero value divide both sides by ~x~.","This gives ~x=3~. Check that both rules then give 9.");
ask("Three equal heights","Find the one value of ~x~ for which ~2x~, ~2+x~ and ~x^2~ all agree. Enter ~x~, then the shared result.","symbolBars",[1,2],[2,4],
  "Start by comparing twice a number with the number plus two.","For ~2x=x+2~, subtract one copy of ~x~ from both sides. This leaves ~x=2~.","The three values are ~2\\times2=4~, ~2+2=4~ and ~2^2=4~.","ordered");
ask("One test is misleading","A learner claims ~4x=x^2~ for every value because both give 16 at ~x=4~. Select all the counterexamples.","symbolBars",[4,4],"~x=1~|~x=-2~|~x=5~",
  "A counterexample makes the two results different.","At 1 the outputs are 4 and 1. At −2 they are −8 and 4. At 5 they are 20 and 25.","At 0 and 4 the two results match, so those values fail to disprove the claim.",["~x=0~","~x=1~","~x=-2~","~x=4~","~x=5~"]);

section("Products of letters",reader,7,[16,20],"Use adjacent letters for multiplication and powers for repeated factors.",
  ["A tiled rectangle","With ~a~ tiles in a row and ~b~ rows, a rectangle contains ~ab~ tiles. The product ~ba~ is equal to ~ab~. Letters are usually written in alphabetical order."]);
ask("Three panels","Each rectangular panel measures ~a~ metres by ~b~ metres. Write the total area of three such panels in square metres.","areaProduct",[4,3,3],"3ab",
  "Find the area of one panel, then take three copies.","One panel has area ~a\\times b=ab~.","The total is ~3ab~. If the sides are 4 m and 3 m, the three areas add to 36 square metres.",rule);
ask("Swapping the sides","A rectangle measures ~a~ by ~b~ units. Which expressions give its area for all positive side lengths?","areaProduct",[5,4,1],"~ab~|~ba~|~a\\times b~",
  "Turn the rectangle through a right angle.","Counting rows or columns gives the same number of unit squares.","The area is ~ab=ba=a\\times b~. Adding the sides gives a length.",["~ab~","~a+b~","~ba~","~a\\times b~","~2(a+b)~"]);
ask("Perimeter versus area","Write the perimeter of a rectangle of length ~l~ and width ~w~ in terms of ~l~ and ~w~.","areaProduct",[7,4,1],"2(l+w)",
  "Walk around all four sides.","Opposite sides are equal, giving ~l+w+l+w~.","This is ~2l+2w=2(l+w)~. For lengths 7 and 4 the perimeter is 22.",rule);
ask("Repeated dimensions","A square has side length ~a~. Write the total area of five identical squares.","areaProduct",[3,3,5],"5a^2",
  "There are two equal factors in the area of one square.","A single area is ~a\\times a=a^2~.","Five such areas give ~5a^2~. For side 3 this is 45 square units.",rule);
ask("Keep the repeated factor","Write ~p\\times q\\times p\\times 4~ as an expression in ~p~ and ~q~. Use conventional notation if you can.","factorChain",[3,2,5,4],"4p^2q",
  "Collect the numerical factor and the repeated letter.","Reorder as ~4\\times p\\times p\\times q~.","This gives ~4p^2q~. The exponent 2 belongs to ~p~ alone.",rule);
ask("Power of the whole product","If ~a=2~ and ~b=3~, give the values of ~ab^2~ and ~(ab)^2~ in order.","areaProduct",[2,3,1],[18,36],
  "Check whether the base is b or the whole product.","The first expression gives ~2\\times3^2=18~.","The other gives ~(2\\times3)^2=36~. Both factors are squared.","ordered");
ask("A hidden coefficient","How many copies of ~ab~ are in ~a\\times3\\times b\\times2~?","areaProduct",[3,2,1],6,
  "Move the numerical factors together.","The two numbers give ~3\\times2=6~.","The product is ~6ab~, so there are six copies.");

section("Translate in the right order",reader,9,[23,29],"Identify the input, the first instruction and the final operation.",
  ["Five more than a triple","Start with ~x~. Triple it to get ~3x~ and add five to get ~3x+5~. Tripling after adding five would give ~3(x+5)~."]);
ask("A number machine","A machine multiplies ~x~ by 4, then adds 7. Write the output as an expression in ~x~.","wordMachine",[2,4,7],"4x+7",
  "Which number is multiplied by four?","The multiplication gives ~4x~. Add 7 afterwards.","The expression is ~4x+7~. For ~x=2~ the output is 15.",rule);
ask("Change the order","A machine adds 7 to ~x~ and then multiplies the result by 4. Write the output.","wordMachine",[2,4,7],"4(x+7)",
  "The words ‘the result’ refer to the whole sum.","The first step gives ~x+7~.","Multiply that group by 4 to get ~4(x+7)~. With input 2 the output is 36.",rule);
ask("Less than a product","Write an expression for 9 less than six times ~x~.","wordMachine",[3,6,-9],"6x-9",
  "Start with the quantity after the words ‘less than’.","Six times the number is ~6x~. Reduce it by 9.","The result is ~6x-9~. At ~x=3~ this is 9.",rule);
ask("Subtract from a fixed amount","Write an expression for the result of subtracting three times ~x~ from 14.","wordMachine",[2,3,14],"14-3x",
  "The word ‘from’ names the starting quantity.","The amount removed is ~3x~.","Start at 14 and remove the product. This gives ~14-3x~. With input 2 it gives 8.",rule);
ask("Which instruction?","Which sentence describes ~8(x-3)~ for every input?","wordMachine",[5,8,-3],"Subtract three, then multiply by eight",
  "The bracket is completed before the outside operation.","The inner expression reduces the input by 3.","Multiplying this difference by 8 gives ~8(x-3)~.",["Multiply by eight, then subtract three","Subtract three, then multiply by eight","Subtract the input from three, then multiply by eight"]);
ask("A signed input","A number is doubled after adding 5 to it. If the number is −8, what is the result?","wordMachine",[-8,2,5],-6,
  "Add before doubling. Keep the negative sign on the input.","The first result is ~-8+5=-3~.","Double −3 to obtain −6.");
ask("Compare two machines","Machine A adds 4 to three times ~x~. Machine B triples the sum of ~x~ and 4. By how much does B exceed A for every input?","wordMachine",[3,3,4],8,
  "Count how many copies of 4 appear in each output.","The outputs are ~3x+4~ and ~3(x+4)=3x+12~.","The ~3x~ parts are the same. The difference is always ~12-4=8~.");
ask("The square of a sum","Write an expression in ~x~ for the square of the sum of ~x~ and 6.","squareScope",[3,6],"(x+6)^2",
  "The complete sum is the base.","First form ~x+6~. Multiply that sum by itself.","This gives ~(x+6)^2~. With input 3, the result is 81.",rule);
ask("A sum involving a square","Write six more than the square of ~x~.","squareScope",[3,6],"x^2+6",
  "Check whether the 6 belongs inside the power.","The square is ~x^2~. Only then add 6.","The expression is ~x^2+6~. With input 3 this gives 15.",rule);

section("What is divided?",reader,7,[32,36],"Place an entire shared amount above a fraction bar when the words require it.",
  ["A shared gift","Add 9 to a fund of ~x~ dollars, then divide it equally among three people. Each share is ~\\frac{x+9}{3}~. In one line type (x+9)/3."]);
ask("Pool the money","A group adds $12 to a fund of ~x~ dollars and divides the whole fund equally among five people. Write one person’s share in dollars.","shareBar",[23,12,5],"(x+12)/5",
  "Put the full amount in one group before dividing.","The group has ~x+12~ dollars.","One share is ~\\frac{x+12}{5}~. If ~x=23~, each person gets 7 dollars.",rule);
ask("Share just the bonus","Each person already has ~x~ dollars. Four people share an extra $20 equally. Write how much each person has afterwards.","shareBar",[7,20,4],"x+20/4",
  "The original amount belongs to each person separately.","Only the bonus is divided. Each person receives ~20\\div4=5~ dollars.","The new amount is ~x+5~ dollars. The original ~x~ stays intact.",rule);
ask("Extra for each person","Six people share ~x~ metres of ribbon equally. Each person then receives 2 more metres. Write the final length per person in metres.","shareBar",[30,2,6],"x/6+2",
  "Decide whether the two metres are shared.","Each initial length is ~\\frac{x}{6}~.","Add 2 to each length, giving ~\\frac{x}{6}+2~. At ~x=30~ this gives 7 m.",rule);
ask("A payment first","A group spends $8 from a budget of ~x~ dollars and splits the rest equally among four members. Give the share per member in dollars. Assume ~x\\ge8~.","shareBar",[20,-8,4],"(x-8)/4",
  "The amount remaining must be calculated before sharing.","After spending, the group has ~x-8~ dollars.","One share is ~\\frac{x-8}{4}~. With 20 dollars at first, each member gets 3 dollars.",rule);
ask("Same words, different groups","For ~x=24~, find ~\\frac{x+12}{3}~, ~x+\\frac{12}{3}~ and ~\\frac{x}{3}+12~ in that order.","shareBar",[24,12,3],[12,28,20],
  "Identify the numerator of each fraction.","Sharing the whole sum gives ~36\\div3=12~. Sharing only 12 gives ~24+4=28~.","Sharing only 24 gives ~8+12=20~.","ordered");
ask("The mean of two readings","The two readings are ~a~ and ~b~. Write their arithmetic mean.","shareBar",[14,20,2],"(a+b)/2",
  "What is the total of the readings? How many readings are there?","The sum is ~a+b~ and the count is 2.","Their mean is ~\\frac{a+b}{2}~. This gives 17 for readings 14 and 20.",rule);
ask("Half the difference","Write half the result of subtracting ~y~ from ~x~.","shareBar",[18,-6,2],"(x-y)/2",
  "Work out the difference in the order described before taking half.","Subtracting ~y~ from ~x~ gives ~x-y~.","Half of that is ~\\frac{x-y}{2}~. With ~x=18~ and ~y=6~ the result is 6.",rule);

section("A rule that grows",reader,7,[39,43],"Explain a general expression by counting the fixed and changing parts of a pattern.",
  ["Shared edges","Two adjacent squares share one side. There are two top sticks, two bottom sticks and three vertical sticks. That makes seven, rather than eight, sticks."]);
ask("Another frame","Build one horizontal row of connected square frames. Neighbours share a side. How many new sticks are needed to add one more frame at the end?","tileTrain",[3,1],3,
  "Which side is already there?","A frame has four sides but the existing end provides one.","One vertical and two horizontal sticks are new. That makes three.");
ask("Count two ways","How many sticks make a single row of eight connected square frames?","tileTrain",[8,1],25,
  "Count the vertical and horizontal sticks separately.","There are eight sticks along the top, eight along the bottom and nine vertical sticks.","The total is ~8+8+9=25~. Equivalently, start with one end stick and add three per frame.");
ask("Any number of frames","Write an expression for the number of sticks in a single row of ~n~ connected square frames, where ~n\\ge1~.","tileTrain",[5,1],"3n+1",
  "Start by counting the first vertical stick.","The initial stick is fixed. Each of the ~n~ frames adds three sticks.","The rule is ~3n+1~. For five frames it gives 16.",rule);
ask("Two equivalent rules","Which rules always give the stick count for one row of ~n~ connected square frames? Select all that apply.","tileTrain",[4,1],"~4+3(n-1)~|~2n+(n+1)~|~3n+1~",
  "Count either the first frame separately or the rows of sticks separately.","The first frame uses four sticks. Each later frame adds three, giving ~4+3(n-1)~.","The horizontal and vertical counts give ~2n+(n+1)~. Both simplify to ~3n+1~. The expression ~4n~ double-counts shared edges for ~n>1~.",["~4n~","~4+3(n-1)~","~2n+(n+1)~","~3n+1~"]);
ask("Three separate rows","Each of three separate rows contains ~n~ connected square frames. Different rows share no sticks. Write the total number of sticks.","tileTrain",[6,3],"3(3n+1)",
  "The fixed end stick is needed once in every row.","One row uses ~3n+1~ sticks.","Three rows use ~3(3n+1)=9n+3~ sticks. For six frames in each row this gives 57.",rule);
ask("Find the width","Two separate rows contain the same number of connected square frames. They use 50 sticks in total. How many frames are in one row?","tileTrain",[5,2],8,
  "First find the stick count for a single row.","Each row uses 25 sticks. Set one aside for the first vertical edge.","The remaining 24 sticks form ~24\\div3=8~ frames per row.");

section("A fixed part and a rate",reader,6,[45,50],"Link a constant and a coefficient to quantities with units.",
  ["Hire a locker","A deposit of $6 and a fee of $2 per day give ~6+2d~ dollars for ~d~ days. The graph starts at 6 when the locker is reserved and the fee rises by 2 each day."]);
ask("Museum workshop","A group pays a booking fee of $15 and $4 for each student. Write the total cost in dollars for ~n~ students.","feeGraph",[5,4,15],"15+4n",
  "Which cost occurs only once?","Student tickets cost ~4n~ dollars in total. The fixed charge is $15.","The rule is ~15+4n~. At five students the cost is $35.",rule);
ask("Read the starting point","A machine charges ~6k+9~ cents to print ~k~ cards, including its setup charge. What is the setup charge in cents?","feeGraph",[0,6,9],9,
  "Set the number of cards equal to zero.","At ~k=0~ the variable part is ~6\\times0=0~.","The remaining 9 cents is the setup charge.");
ask("The next unit","A shop charges ~8p+3~ dollars for ~p~ prints. By how many dollars does the cost increase when the customer orders two more prints?","feeGraph",[4,8,3],16,
  "Does the fixed fee change?","The extra cost is ~8(p+2)+3-(8p+3)~.","Only two new charges of $8 remain. The increase is $16.");
ask("Build a rule from two bills","A rental shop charges a fixed fee plus a constant hourly rate. Two hours cost $17 and five hours cost $32. Write the cost in dollars for ~h~ hours.","feeGraph",[2,1,0],"5h+7",
  "Compare the extra cost with the extra hours.","Three more hours cost $15, so the rate is $5 per hour. Two hours at this rate cost $10.","The fixed part is ~17-10=7~. The cost is ~5h+7~ dollars. At five hours this gives $32.",rule);
ask("Two kinds of ticket","Adult tickets cost ~a~ dollars and student tickets cost ~s~ dollars. A family buys two adult tickets and four student tickets. Write the total ticket cost.","tickets",[8,5,2,4],"2a+4s",
  "Find a subtotal for each kind separately.","Two adults cost ~2a~ dollars. Four students cost ~4s~ dollars.","Add the subtotals to get ~2a+4s~. With prices 8 and 5 the total is $36.",rule);
ask("Which plan is cheaper?","Plan A costs ~5+3n~ dollars. Plan B costs ~11+2n~ dollars. For eight uses, by how many dollars is the cheaper plan less expensive?","feeGraph",[8,3,5],2,
  "Use the same value of n in both rules.","At eight uses A costs ~5+24=29~ dollars. B costs ~11+16=27~ dollars.","Plan B is cheaper by 2 dollars.");
ask("Generalise the saving","A day pass costs $17. A single ride costs $3. Write the saving in dollars from buying a pass instead of paying separately for ~r~ rides. Allow a negative saving.","wordMachine",[6,3,-17],"3r-17",
  "Saving is the original cost minus the new cost.","Separate tickets cost ~3r~ dollars. A pass costs 17 dollars.","The saving is ~3r-17~. For six rides it is $1 and for five rides it is −$2.",rule);

section("An expression or an equation?",reader,5,[52,56],"Use an equals sign for a condition and verify an unknown by comparing both sides.",
  ["From a rule to a condition","Three bags of ~x~ and four loose counters give the expression ~3x+4~. If there are 19 counters, the equation is ~3x+4=19~. The value 5 makes it balance."]);
ask("Select the equation","Five identical boxes each hold ~x~ nails. With seven loose nails there are 47 nails altogether. Which card represents the full statement?","equalPans",[3,5,7,47],"~5x+7=47~",
  "The total is known, so use an equals sign.","The boxes and loose nails give ~5x+7~.","Set that expression equal to 47. A check with eight per box gives 47.",["~5x+7~","~5(x+7)=47~","~5x+7=47~","~5+x+7=47~"]);
ask("Test a suggested value","A student suggests ~x=6~ for ~4x+3=29~. By how much is the left side smaller than the right side?","equalPans",[6,4,3,29],2,
  "Evaluate the left side without changing the right.","The left side is ~4\\times6+3=27~.","The gap is ~29-27=2~, so the suggestion fails.");
ask("Make a balance","A balance shows three equal boxes and five extra units on the left, with 32 units on the right. What is the value of one box?","equalPans",[4,3,5,32],9,
  "Remove the extra units before sharing.","The boxes have total value ~32-5=27~.","Each is worth 9 units. Check ~3\\times9+5=32~.");
ask("A whole-number constraint","A packer puts the same whole number of objects into each of four boxes. Three objects remain outside. Which totals are possible? Choose all.","equalPans",[3,4,3,15],"15|23|31",
  "Subtract 3 from each proposed total. The remainder must be a multiple of four.","The totals 15, 23 and 31 leave 12, 20 and 28, giving 3, 5 and 7 per box.","The totals 18 and 28 leave 15 and 25, which are not multiples of four.",["15","18","23","28","31"]);
ask("Same expression, new statement","Two equations are ~2x+5=17~ and ~2(x+5)=17~. Which one does ~x=6~ satisfy?","equalPans",[6,2,5,17],"Only the first",
  "In the second equation the 5 is doubled too.","Substitution into the first gives ~2\\times6+5=17~.","The second gives ~2(6+5)=22~. Only the first equation balances.",["Both","Only the first","Only the second","Neither"]);
ask("Name the statement","Which card is an expression for the cost of ~x~ identical items priced at $4 each plus $6 postage? Choose the expression without specifying a final total.","feeGraph",[5,4,6],"~4x+6~",
  "A rule for the cost can stand on its own.","The items cost ~4x~ dollars. Add 6 for postage.","The expression is ~4x+6~. Writing ~4x+6=26~ would add a condition about the total.",["~4x+6=26~","~4(x+6)~","~4x+6~"]);

section("Exit check",reader,6,[58,59,60],"Write a rule from words, compare two forms and test a proposed value.");
ask("Exit · Whole difference","A machine subtracts 4 from ~x~ and multiplies the result by 5. Write the output.","wordMachine",[7,5,-4],"5(x-4)",
  "Which operation acts first?","The first step gives ~x-4~.","Multiply the whole difference by 5 to get ~5(x-4)~. With input 7 the result is 15.",rule);
ask("Exit · Check the power","At ~x=5~, give the values of ~3x~ and ~x^2~ in that order.","symbolBars",[5,3],[15,25],
  "One expression uses 3 as a multiplier and the other multiplies the input by itself.","The first value is ~3\\times5=15~.","The second is ~5\\times5=25~.","ordered");
ask("Exit · A possible total","Six identical packets each contain ~x~ cards. Together with 11 loose cards they make 65 cards. How many cards are in one packet?","equalPans",[5,6,11,65],9,
  "Write an equation and test the packet size.","The equation is ~6x+11=65~. This leaves 54 cards inside the packets.","Each packet holds ~54\\div6=9~ cards. Check ~6\\times9+11=65~.");

export const lettersDeck=assemble(course[8],groups,cards,{model:"bags",seed:[4,3,2]},{
  hook:"Can you describe the total before you know how many counters are hidden in each bag?",
  objective:"Use a letter for a number, translate words into expressions and check the meaning of a rule with different values.",
  success:"I can define a variable and its units, show which parts are grouped and use a counterexample to distinguish rules.",
  codes:"C2.1 / E2.1 · C1.7 / E1.7 · C2.5 / E2.5",
  homework:"Invent a cost rule with a fixed charge and a price per item. Write a different rule that agrees with it for exactly four items. Check both rules for three, four and five items and explain the change.",
  examples,
  notes:[
    ["Define the letter","A variable represents a number that may change. An unknown can be fixed by a condition. A letter keeps the same value throughout one calculation. State any restrictions and units."],
    ["Read a product","Write ~3x~ for three times ~x~ and ~ab~ for ~a\\times b~. The number multiplying a letter is its coefficient. Write ~x^2~ for ~x\\times x~."],
    ["Build a group","Double the sum of ~x~ and 4 means ~2(x+4)~. Four more than double ~x~ means ~2x+4~. For a whole sum divided by 3, type (x+4)/3."],
    ["Read subtraction carefully","Subtracting twice ~x~ from 9 gives ~9-2x~. Compare this with ~2x-9~ by trying a small input."],
    ["Test a rule","Try zero when allowed, then another value. One disagreement disproves an always claim. A few matches alone do not prove it."],
    ["Use equality","An expression gives a value. An equation states that two expressions are equal. To check a proposed solution, substitute it on both sides."]
  ]
});
