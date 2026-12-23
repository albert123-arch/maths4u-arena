import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-formulas";

section("From a grid to a formula",reader,7,[1,3,4,5],"A formula connects quantities. Its subject is the letter shown on its own on one side. Substitute by replacing each input letter with its value, keeping the operations and units.",
  ["A rectangular card","A card has length 7 cm and width 3 cm. For area ~A=lw~, replace l by 7 and w by 3. This gives ~A=7\\times3=21~ cm². A is the subject."]);
ask("Count cells or edges","A rectangular grid has 9 columns and 4 rows of unit squares. Use ~A=lw~ and ~P=2(l+w)~ to give its area in square units, then its perimeter in units.",
  "s7Grid",[9,4,0],[36,26],"Shade the cells for A and trace the outside for P.",
  "There are ~9\\times4=36~ unit squares.","The boundary measures ~2(9+4)=26~ units. A cell and an edge have different units.","ordered");
ask("Change the width","For a rectangle of length 8 cm use ~A=lw~ to find the areas when w is 3 cm and then 5 cm. Give the results in cm².",
  "s7Grid",[8,3,0],[24,40],"Change only the number of rows.",
  "Three rows of 8 give 24 cm².","Five rows of 8 give 40 cm². Each extra row adds 8 cm².","ordered");
ask("Two lengths joined","Two pieces of cord have lengths a and b in cm. Use ~T=a+b~ first for a = 18, b = 7 and then for a = 13, b = 12. Give the two totals.",
  "s7Formula",[18,7,0,3],[25,25],"A different pair of inputs can give the same output.",
  "The first total is ~18+7=25~ cm.","The second is ~13+12=25~ cm. The decrease of 5 is matched by an increase of 5.","ordered");
ask("Name the subject","In the formula ~C=pn~, p is the price of one notebook and n is the number bought. Which letter is the subject?",
  "s7Formula",[3,5,2,3],"C","In the model the output is named T. Look for the corresponding letter in this formula.",
  "The formula calculates the total cost from the price and number of items.","C is alone on the left, so C is the subject. The letters p and n are inputs.",["n","C","p"]);
ask("Give a rule for the total","A store has u red umbrellas and v blue ones. Complete the formula ~N=\\Box~ for the total. Enter only the expression after the equals sign.",
  "s7Formula",[13,8,0,3],"u+v","Combine the two counts.",
  "Add the red and blue counts to get ~N=u+v~.","If there are 13 red and 8 blue umbrellas, the total is 21.","expression");
ask("Same letters, new operation","Use a = 16 and b = 4. Find ~a-b~ and then ~a\\div b~.",
  "s7Formula",[16,4,1,3],[12,4],"Keep the order a then b for both operations.",
  "The difference is ~16-4=12~.","The quotient is ~16\\div4=4~.","ordered");

section("Replace the letter everywhere",reader,6,[7,9,12],"Read adjacent letters and numbers as multiplication. If a letter occurs twice, replace both copies with the same value. Put brackets around a negative input to keep its sign.",
  ["One input twice","For ~x=5~, the expression ~2x+x~ gives ~2\\times5+5=15~. The same x appears twice, so the two replacements match."]);
ask("Scale a positive input","Find the values of ~3x~ and ~5x~ when x is 7, in that order.",
  "s7Formula",[7,3,2,3],[21,35],"The number next to x is a multiplier.",
  "Three copies of 7 give 21.","Five copies give 35.","ordered");
ask("One fixed extra","Find ~4n+2~ for ~n=0~ and ~n=6~ in order.",
  "s7Ops",[0,4,2,0,0],[2,26],"Multiply before adding the 2.",
  "With zero the variable part disappears, giving ~4\\times0+2=2~.","With 6 the value is ~4\\times6+2=26~.","ordered");
ask("A negative input","Use ~x=-4~ to find ~5x~ and ~5x+7~, in that order.",
  "s7Ops",[-4,5,7,0,0],[-20,-13],"Write the input as (−4) when multiplying.",
  "The product ~5\\times(-4)=-20~.","Adding 7 gives −13.","ordered");
ask("Two appearances","Find ~y+3y~ for y = 2 and then y = 9.",
  "s7Ops",[2,4,0,0,0],[8,36],"One copy and three copies make four.",
  "With 2, the result is ~2+3\\times2=8~.","With 9, ~9+3\\times9=36~.","ordered");
ask("Read a negative term","Calculate ~10-k~ and ~k-10~ when ~k=-3~.",
  "s7Move",[10,-3,1,0],[13,-13],"Subtracting a negative and starting from a negative are different.",
  "The first value is ~10-(-3)=13~.","The second is ~-3-10=-13~.","ordered");
ask("Substitute on both sides of a sum","Use ~a=-5~ and ~b=8~. Give ~a+b~ followed by ~2a+b~.",
  "s7Ops",[-5,2,8,0,0],[3,-2],"Use two copies of the negative input in the second calculation.",
  "The first sum is ~-5+8=3~.","The second is ~2\\times(-5)+8=-2~.","ordered");

section("Locate the first operation",reader,5,[13,15,17],"Substitution does not change the order of operations. Brackets still group terms and a fraction bar still groups the whole numerator.",
  ["The top is one group","For ~n=14~, the expression ~\\frac{n+6}{2}~ gives ~20\\div2=10~. The expression ~n+\\frac{6}{2}~ gives 17."]);
ask("A pair of brackets","At x = 5, calculate ~3x+4~ and ~3(x+4)~ in order.",
  "s7Ops",[5,3,4,0,0],[19,27],"Which expression triples the 4?",
  "The first gives ~3\\times5+4=19~.","The other gives ~3(5+4)=27~.","ordered");
ask("Two differences","At ~p=9~, evaluate ~4p-3~ and ~4(p-3)~.",
  "s7Ops",[9,4,-3,1,0],[33,24],"In the second expression subtract first.",
  "Multiply 9 by 4, then subtract 3 to get 33.","Subtract 3 from 9 and multiply by 4 to get 24.","ordered");
ask("Which part is shared?","For x = 16, find ~\\frac{x+8}{4}~ and ~\\frac{x}{4}+8~.",
  "s7Ops",[16,4,8,2,0],[6,12],"The second 8 is added after the division.",
  "The first expression gives ~24\\div4=6~.","The second gives ~16\\div4+8=12~.","ordered");
ask("Use left to right","At ~n=24~, evaluate ~n\\div4\\times2~ and ~n\\div(4\\times2)~.",
  "equalRank",[24,4,2,0],[12,3],"Multiplication and division have equal priority.",
  "For the first, work left to right to get ~6\\times2=12~.","For the second, divide 24 by 8 to get 3.","ordered");
ask("One change to a negative input","When ~a=-6~, find ~2a+9~ and ~2(a+9)~.",
  "s7Ops",[-6,2,9,1,0],[-3,6],"Use brackets around −6 during substitution.",
  "The first expression is ~2\\times(-6)+9=-3~.","The second is ~2(-6+9)=2\\times3=6~.","ordered");

section("Track both inputs",reader,6,[18,20,22],"Make a small key for the values of each letter. When two letters are adjacent, multiply their values. Check whether the result should increase or decrease if one input changes.",
  ["A product and a sum","For a = 3 and b = 7, ~ab=21~ and ~a+b=10~. Writing 37 would simply join the digits."]);
ask("Side lengths and area","Use a = 11 and b = 6 to find ~a+b~ and ~ab~ in order.",
  "s7Formula",[11,6,2,3],[17,66],"The expression ab has an unwritten multiplication sign.",
  "The sum is ~11+6=17~.","The product is ~11\\times6=66~.","ordered");
ask("Exchange the inputs","Use a = 13 and b = 19. Give ~a-b~ and ~b-a~.",
  "s7Formula",[13,19,1,3],[-6,6],"Swapping the order reverses a signed difference.",
  "The first result is ~13-19=-6~.","The second is ~19-13=6~.","ordered");
ask("Two letters, one negative","Let ~m=-7~ and ~n=4~. Find ~mn~ and ~m+n~.",
  "s7Formula",[-7,4,2,3],[-28,-3],"Multiply in the first and add in the second.",
  "The product is ~(-7)\\times4=-28~.","The sum is ~-7+4=-3~.","ordered");
ask("Divide by a letter","Let p = 42 and q = 7. Find ~p\\div q~ and ~p\\div q+q~.",
  "s7Formula",[42,7,3,3],[6,13],"Divide before adding the second copy of q.",
  "The quotient is ~42\\div7=6~.","Adding 7 gives 13.","ordered");
ask("One input changes","Use ~T=ab~. First a = 7 and b = 6. Next a increases by 2 while b stays fixed. Give the first total and the increase in T.",
  "s7Formula",[7,6,2,3],[42,12],"The second answer is the change, not the new total.",
  "The first product is 42. The new product is ~9\\times6=54~.","The increase is ~54-42=12~. There are two more groups of 6.","ordered");

section("Choose the unit of time",reader,5,[23,24,25],"Give every quantity a name and unit. The subject tells you which unit the answer needs. Use a known time interval to check the direction of a conversion.",
  ["From weeks to days","A week contains 7 days. For w complete weeks, the formula for the number of days is ~D=7w~. Three weeks give 21 days, which confirms the direction."]);
ask("Name the output","A programme lasts h hours. The rule ~M=60h~ is used. What does M measure?",
  "s7Formula",[3,60,2,3],"Duration in minutes","Each hour is made up of 60 of the smaller unit.",
  "Three hours give ~60\\times3=180~.","There are 180 minutes in three hours, so M measures the duration in minutes.",["Duration in hours","Duration in minutes","Number of programmes"]);
ask("From seconds to minutes","An event lasts s seconds. Complete ~M=\\Box~ for its length in minutes. Enter the expression only.",
  "s7Formula",[180,60,3,3],"s/60","Group seconds in sixties.",
  "There are 60 seconds in every minute, so ~M=\\frac{s}{60}~.","At 180 seconds this gives 3 minutes.","expression");
ask("Training blocks","A practice block lasts 12 minutes. Write a rule for M minutes in n blocks. Give the values of M for 4 and 9 blocks.",
  "s7Formula",[12,4,2,3],[48,108],"Multiply the fixed time per block by the block count.",
  "The rule is ~M=12n~ minutes.","Four blocks give 48 minutes and nine give 108 minutes.","ordered");

section("Make a shop formula",reader,6,[26,27,28,30],"Give each price a letter. In pairs, choose two items and describe a basket in words. Write a one-operation formula. Substitute prices expressed in the same units before finding the total.",
  ["Change the units first","A card costs 85 cents and paper costs 2 dollars. In cents, use ~T=c+p=85+200=285~. This is 2 dollars and 85 cents."]);
ask("A basket of two items","A notebook costs n cents and glue costs g cents. Which formula gives the total T in cents for one of each?",
  "s7Shop",[160,70,1,1,0],"T = n + g","The prices are already in the same unit.",
  "Add the two prices. The formula is ~T=n+g~.","For 160 cents and 70 cents the total is 230 cents.",["T = ng","T = n + g","T = n − g"]);
ask("Six identical items","A badge costs p cents. Complete the formula ~C=\\Box~ for the cost in cents of six badges. Enter the expression only.",
  "s7Shop",[35,0,6,0,0],"6p","The same price is counted six times.",
  "Six copies of p give ~C=6p~.","At 35 cents each the total is 210 cents.","expression");
ask("One price in dollars","A sketch pad costs 3 dollars and a pen costs 65 cents. Use the formula ~T=a+b~ with both prices in cents. Give T in cents and then the amount in dollars as a decimal.",
  "s7Shop",[300,65,1,1,0],[365,3.65],"Convert 3 dollars to cents before adding.",
  "The total is ~300+65=365~ cents.","Divide by 100 to get 3.65 dollars.","ordered");
ask("Spot the unit error","Nora adds 2.40 dollars and 75 cents as ~2.40+75=77.40~ dollars. Which change corrects the method?",
  "s7Shop",[240,75,1,1,1],"Add 2.40 and 0.75 in dollars","The two entries in an addition must use the same unit.",
  "75 cents is 0.75 dollars, so the cost in dollars is ~2.40+0.75=3.15~.","A second check in cents gives ~240+75=315~ cents.",["Add 2.40 and 0.75 in dollars","Add 240 and 0.75 in cents","Add 2.40 and 75 in cents"]);
ask("Use the price and the count","Each ruler costs p cents. A class buys r rulers. Complete ~C=\\Box~ for their total cost in cents. Enter the expression only.",
  "s7Shop",[55,0,7,0,0],"pr","There are r copies of the price p.",
  "Multiply the unit price by the quantity to get ~C=pr~.","At 55 cents each, seven rulers cost 385 cents.","expression");
ask("Change only the quantity","Rulers cost 45 cents each. Use ~C=pr~ for 6 rulers and then for 10 rulers. Give both costs in cents.",
  "s7Shop",[45,0,6,0,0],[270,450],"Only the number bought changes.",
  "At 6 rulers, ~C=45\\times6=270~.","At 10 rulers, ~C=45\\times10=450~.","ordered");

section("Pay, savings and comparisons",reader,7,[32,34,36,38],"A rate is an amount for one unit. If the rate is in dollars per hour, multiply by time in hours. Describe the meaning of the letters in a formula before substituting.",
  ["A check on pay","For a worker earning 8 dollars per hour, ~P=8h~ gives pay in dollars for h hours. For half an hour the pay is 4 dollars."]);
ask("Pay for a shift","A café pays r dollars per hour for h hours. Which formula gives total pay P in dollars when the rate stays the same?",
  "s7Formula",[9,5,2,3],"P = rh","Repeat the hourly amount h times.",
  "Multiplication gives ~P=rh~.","At 9 dollars per hour for 5 hours this gives 45 dollars.",["P = r + h","P = r ÷ h","P = rh"]);
ask("Read the rule aloud","A stall uses ~E=4b~ for earnings in dollars, where b is the number of bunches sold. Which statement matches?",
  "s7Formula",[4,6,2,3],"Every bunch earns 4 dollars","Check what happens when b is 1.",
  "Putting in 1 gives earnings of 4 dollars.","Every bunch earns 4 dollars. The rule does not include a fixed extra payment.",["Every bunch earns 4 dollars","The earnings are always 4 dollars","Add 4 dollars to the bunch count"]);
ask("Two workers","One worker earns 7 dollars per hour for 6 hours and another earns 9 dollars per hour for 5 hours. Use ~P=rh~ to find their pay in that order, in dollars.",
  "s7Formula",[7,6,2,3],[42,45],"Use the correct pair of rate and time for each worker.",
  "The first earns ~7\\times6=42~ dollars.","The second earns ~9\\times5=45~ dollars despite working fewer hours.","ordered");
ask("Convert minutes first","A helper earns 12 dollars per hour and works for 90 minutes. Which time value should replace h in ~P=12h~?",
  "s7Formula",[90,60,3,3],"1.5","Convert minutes to hours using 60 minutes per hour.",
  "Ninety minutes is one hour and half an hour.","Use ~h=1.5~. The pay is ~12\\times1.5=18~ dollars.",["90","0.9","1.5"]);
ask("A fixed amount saved","A runner saves s dollars each week. What does the formula ~S=8s~ say?",
  "s7Formula",[8,5,2,3],"S is the amount saved in eight weeks","Read 8 as a count of equal deposits.",
  "Each week adds the same amount s. Eight of them total ~8s~.","S therefore represents savings from eight weeks of deposits.",["S is the amount saved in eight weeks","Each week the runner saves 8 more dollars","S is the weekly saving divided by 8"]);
ask("Find the saving per week","A total of 84 dollars is saved in equal amounts. Find the weekly saving over 7 weeks, then the weekly saving over 12 weeks. Give both in dollars.",
  "s7Formula",[84,7,3,3],[12,7],"Divide the amount by the number of weeks.",
  "Over seven weeks, ~84\\div7=12~ dollars per week.","Over twelve weeks, ~84\\div12=7~ dollars per week.","ordered");
ask("Which job pays more?","Job A pays 8 dollars per hour for 7 hours. Job B pays 10 dollars per hour for 6 hours. Give the greater total pay and the difference between the two totals, in dollars.",
  "s7Formula",[8,7,2,3],[60,4],"Calculate both totals before comparing the rates.",
  "The payments are ~8\\times7=56~ and ~10\\times6=60~.","Job B pays more. Its total is 60 dollars and the difference is 4 dollars.","ordered");

section("Recover a missing input",reader,7,[39,42,44,45],"If the output and one input are known, use the inverse operation to recover the other input. Always put your answer back into the original formula.",
  ["A missing price","Use ~T=p+q~ with T = 95 and p = 40. Subtract 40 from 95 to get q = 55. The check is ~40+55=95~."]);
ask("Find the missing price","A paper folder and a pen cost 180 cents in total. The folder costs 65 cents. Give the price of the pen and the total you get by checking, both in cents.",
  "s7Formula",[115,65,0,1],[115,180],"Remove the known part from the total.",
  "The pen costs ~180-65=115~ cents.","Substitute into the addition to get ~115+65=180~ cents.","ordered");
ask("Boxes of bolts","The formula ~N=kb~ counts bolts in k equal boxes with b bolts each. For 7 boxes and 91 bolts, find b and then the number in 4 such boxes.",
  "s7Formula",[13,7,2,1],[13,52],"Divide by the known number of boxes.",
  "The count per box is ~91\\div7=13~.","Four boxes then hold ~4\\times13=52~ bolts.","ordered");
ask("Recover the time","At a rate of 8 dollars per hour, a person earns 72 dollars. Give the hours worked, then the pay in dollars for two extra hours of work alone.",
  "s7Formula",[9,8,2,1],[9,16],"Find h from ~72=8h~. The second part asks only for the extra pay.",
  "The time is ~72\\div8=9~ hours.","Two additional hours give ~2\\times8=16~ dollars more.","ordered");
ask("A missing deduction","After a discount of d dollars, a 45 dollar item costs 32 dollars. Use ~C=45-d~. Give the discount and then the price of a 60 dollar item with the same discount.",
  "s7Formula",[45,13,1,2],[13,47],"The discount is what was taken away from 45.",
  "Recover ~d=45-32=13~ dollars.","Subtract 13 from 60 for a new price of 47 dollars.","ordered");
ask("Recover the starting height","The final height f is the start height s minus a drop d. If f = 14 m and d = 9 m, give s, then the final height for a drop of 12 m from the same start.",
  "s7Formula",[23,9,1,1],[23,11],"Use ~f=s-d~ and add the drop back.",
  "The start height is ~14+9=23~ m.","A drop of 12 m gives a finish at ~23-12=11~ m.","ordered");
ask("Find the original total","The formula ~s=t\\div n~ gives an equal share. If 8 people get 15 tokens each, find t and then the share if the same total is split among 10 people.",
  "s7Formula",[120,8,3,1],[120,12],"Multiply the share by the number of people.",
  "The total is ~15\\times8=120~ tokens.","Dividing 120 by 10 gives 12 tokens each.","ordered");
ask("The unknown divisor","A total of 96 sheets is split equally. Every group receives 12 sheets. Give the number of groups, then the share per group if the group count is doubled.",
  "s7Formula",[96,8,3,2],[8,6],"The total divided by the share gives the number of groups.",
  "There are ~96\\div12=8~ groups.","Double to 16 groups. Each now receives ~96\\div16=6~ sheets.","ordered");

section("Check a claim on both sides",reader,6,[46,48,50],"A proposed value must give the stated result when substituted. Compare the two sides in the same unit. One successful check of a pair of rules is not enough to prove they always match.",
  ["Reject a proposal","Someone suggests ~a=8~ for ~54=6a~. The right side gives 48. The sides do not agree, so try ~54\\div6=9~ and check again."]);
ask("Which value fits?","For ~T=7a~ with T = 84, which value gives equal sides?",
  "s7Formula",[12,7,2,1],"12","Check each proposed value by multiplying it by 7.",
  "The products for 11, 12 and 13 are 77, 84 and 91.","Only 12 gives 84.",["11","12","13"]);
ask("Explain the letter","In ~F=B-R~, B is a starting balance in dollars and R is a refund paid out in dollars. What is F?",
  "s7Formula",[70,16,1,3],"The balance after the refund is paid out","Read the calculation as an instruction to the person paying the refund.",
  "Start with B and remove R. For 70 dollars and a 16 dollar refund, the result is 54 dollars.","F records the remaining balance.",["The original balance","The balance after the refund is paid out","The size of the refund"]);
ask("Test the proposed width","A rectangle has area 96 cm² and length 12 cm. A classmate claims the width is 6 cm. Which check correctly evaluates this claim?",
  "s7Grid",[12,6,0],"12 × 6 = 72 so the width cannot be 6 cm","Use an area result, in square units, on both sides.",
  "A 12 by 6 grid contains 72 unit squares, different from 96.","The claim fails. A width of ~96\\div12=8~ cm gives the required area.",["12 + 6 = 18 so the width must be 6 cm","12 × 6 = 72 so the width cannot be 6 cm","96 − 12 = 84 so the width is 84 cm"]);
ask("Choose the right operation","A pupil uses ~C=p+n~ to find the cost of n identical items at p cents each. Which correction works for every whole number of items?",
  "s7Shop",[40,0,3,0,0],"Use C = pn","With three items there are three copies of the price.",
  "Three items at 40 cents cost 120 cents, whereas adding gives 43.","The number of equal groups multiplies the unit price. Use ~C=pn~.",["Use C = pn","Use C = p − n","Divide p by n"]);
ask("Two rules, one matching result","Compare ~A=2x+5~ and ~B=x+9~. They agree at x = 4. Give A and B in order when x = 7. Does the match at 4 prove the rules are equivalent?",
  "s7Lengths",[7,2,5,1,9],[19,16],"Use lengths of 7 in the bar model, then change them to 4.",
  "At 7, ~A=2\\times7+5=19~ and ~B=7+9=16~.","Both give 13 at 4. The different values at 7 disprove equivalence.","ordered");
ask("Choose a useful check","A cost formula gives 15 dollars for five identical tickets. How can you check a proposed unit price of 3 dollars directly in the original formula?",
  "s7Formula",[3,5,2,1],"Multiply 3 by 5 and compare with 15","Use the proposed price as an input.",
  "The original rule is cost equals unit price multiplied by ticket count.","Substitute 3 and 5. The product 15 agrees with the known cost.",["Add 3 to 5","Multiply 3 by 5 and compare with 15","Multiply 15 by 5"]);

section("Exit check",reader,5,[52,53,54],"Write one rule, substitute using a consistent unit and use an inverse operation.");
ask("Exit · two sections","A rope is made from sections of lengths a metres and b metres joined without overlap. Complete ~L=\\Box~ for the length in metres. Enter the expression only.",
  "s7Formula",[16,9,0,3],"a+b","Both sections contribute to the final length.",
  "The rule is ~L=a+b~.","With lengths of 16 m and 9 m this gives 25 m.","expression");
ask("Exit · one currency unit","A bookmark costs 85 cents and a small diary costs 4 dollars. Give the total for one of each in cents and then in dollars.",
  "s7Shop",[85,400,1,1,0],[485,4.85],"Make both entries cents to start.",
  "Four dollars is 400 cents. The total is ~85+400=485~ cents.","This equals 4.85 dollars.","ordered");
ask("Exit · reverse the rule","A robot travels at 6 metres per minute. The formula ~D=6t~ gives its distance in metres. How many minutes did it take to travel 102 metres?",
  "s7Formula",[17,6,2,1],17,"Undo the multiplication by 6.",
  "Divide ~102\\div6=17~.","The travel time was 17 minutes. Substitution gives ~6\\times17=102~ metres.");

export const formulaValuesDeck=assemble(lowerLessons[9],groups,cards,{model:"s7Grid",seed:[6,4,0]},{
  hook:"A 6 by 4 grid gives two answers, 24 and 20. Can both be correct? Name the measurement and the unit before you choose a formula.",
  objective:"Move between words and single-operation formulae, substitute consistently and use the usual order of operations in expressions.",
  success:"I can name the subject and units, replace letters with numbers, and check an unknown input by working forwards.",
  codes:"7Ae.02 · 7Ae.05 · TWM.07",
  homework:"Make a price list for ten imaginary shop items. Give each price a different letter. Write a formula for the cost of buying one of each of two different items. Write another for several copies of one item. Swap with a partner. Substitute a mixture of dollars and cents after converting and check the totals.",
  examples,notes:[
    ["Expression or formula","An expression such as ~3x+1~ has a value. A formula such as ~T=ab~ relates quantities. T is its subject."],
    ["Substitute","Replace a letter everywhere with its given value. Use brackets around a negative value. Read ~ab~ as a times b."],
    ["Order","Calculate inside brackets first. Multiply and divide from left to right, then add and subtract from left to right. Group a complete fraction numerator before dividing."],
    ["Time and money","Match units before adding or subtracting. One hour is 60 minutes. One dollar is 100 cents. Return to the unit requested."],
    ["Inverse","Undo multiplication by a non-zero value with division. Undo addition with subtraction. When recovering a deduction, subtract the final amount from the start."],
    ["Check","Put the recovered value back into the original formula. Compare values in matching units. A counterexample is enough to reject a claim."]
  ]
});
