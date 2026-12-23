import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-signed-integers",order="lower-0862-s7-powers-order";

section("Predict the direction",reader,6,[1,3,6],"Start with a positive number of equal groups. A negative value in each group gives a negative total. Say the sign before working out the size.",
  ["A lost point each turn","A team loses 3 points on each of 4 turns. Add four copies of −3. The change is ~4\\times(-3)=-12~. A change of −12 means a loss of 12 points."]);
ask("Dive in stages","A diver starts at sea level and moves down 4 m at each signal. With sea level at 0 and up positive, give the signed heights in metres after two signals and after five.",
  "ipTrail",[-4,5,0],[-8,-20],"Draw five equal jumps to the left from zero.",
  "At two signals the height is ~2\\times(-4)=-8~ m.","Five signals give ~5\\times(-4)=-20~ m. The depth is 20 m.","ordered");
ask("Score strips","One strip is worth 6 points. Another is worth −6 points. Find the totals for four copies of the first strip and four copies of the second.",
  "ipTrail",[6,4,0],[24,-24],"The totals are the same distance from zero.",
  "Four positive strips give ~4\\times6=24~.","Four negative strips give ~4\\times(-6)=-24~.","ordered");
ask("Hidden multiplier","Find the missing integers in order. ~5\\times\\Box=-35~ and ~\\Box\\times(-5)=-45~.",
  "ipFacts",[-7,5,1],[-7,9],"Which gap is a value per group? Which is a count of groups?",
  "Five equal losses must each be ~-35\\div5=-7~.","Groups of −5 take nine jumps to reach −45, since ~9\\times5=45~.","ordered");
ask("Freeze again","A temperature falls steadily by 6 °C over 3 hours. Give the signed change per hour and the signed change over 7 hours at this rate.",
  "ipFacts",[-2,3,1],[-2,-14],"A fall is a negative change.",
  "The hourly change is ~-6\\div3=-2~ degrees.","Seven such changes total ~7\\times(-2)=-14~ degrees.","ordered");
ask("Exchange the factors","Evaluate ~(-8)\\times6~ and ~6\\times(-8)~ in order. Explain to a partner why the signs match.",
  "ipTrail",[-8,6,0],[-48,-48],"Turn the product into six equal jumps.",
  "Multiplication allows the two factors to change places.","Both expressions give six copies of −8, a total of −48.","ordered");
ask("When nothing happens","A penalty is worth −9 points. Give the total penalty after zero fouls, then calculate the score change for nine turns each worth zero points.",
  "ipTrail",[-9,0,0],[0,0],"Compare making no jumps with jumping zero units.",
  "No penalties gives ~0\\times(-9)=0~.","Nine changes of zero also give ~9\\times0=0~. A zero factor makes the product zero.","ordered");

section("Read a journey in groups",reader,6,[7,9,11],"A product describes a change. Add the change to the start to find a final reading. In a calculation without brackets do the multiplication before the addition.",
  ["Steps on a ridge","A walker starts 5 m above a marker and goes down 2 m three times. The change is ~3\\times(-2)=-6~ m, so the finish is ~5+(-6)=-1~ m."]);
ask("Robot on a rail","A robot starts at position 8 and makes five jumps of −3. Give the position after two jumps, the five-jump change and the final position.",
  "rate",[8,-3,5],[2,-15,-7],"Use the clock model with one hour representing one jump.",
  "Two jumps take the robot to ~8+2\\times(-3)=2~.","The full change is ~5\\times(-3)=-15~. Add it to 8 to finish at −7.","ordered");
ask("Toll cards","A game charges 7 tokens per crossing. Starting with 18 tokens and allowing a negative balance, give the signed change for four crossings and the balance afterwards.",
  "rate",[18,-7,4],[-28,-10],"Read each hour in the model as a crossing.",
  "The charge changes the balance by ~4\\times(-7)=-28~.","The balance becomes ~18-28=-10~.","ordered");
ask("Three equal intervals","A sensor reads 4 °C at noon and −14 °C at 3 pm. It changes by the same amount each hour. Find the hourly change, then the reading at 2 pm.",
  "rate",[4,-6,3],[-6,-8],"Divide the change in reading by the number of one-hour gaps.",
  "The change is ~-14-4=-18~ over 3 hours, so each hour it is ~-18\\div3=-6~ degrees.","At 2 pm the sensor reads ~4+2\\times(-6)=-8~ °C.","ordered");
ask("Rebuild the start","Four rounds each cost 5 points. The score afterwards is −8. Give the signed change, then the starting score.",
  "ipTrail",[-5,4,0],[-20,12],"Undo a loss by adding its size back.",
  "Four losses give a total change of −20.","The start was ~-8-(-20)=12~. Check that ~12-20=-8~.","ordered");
ask("Match the readings","One gauge starts at 0 and drops by 6 units per tick. Another starts at −8 and drops by 2 units per tick. Give their readings after three ticks in that order.",
  "rate",[0,-6,3],[-18,-14],"Run the clock twice with a different start and change.",
  "The first reading is ~0+3\\times(-6)=-18~.","The second reading is ~-8+3\\times(-2)=-14~. Its starting value matters.","ordered");

section("Return from a total",reader,7,[12,14,17],"Division reverses multiplication. If you share a negative total equally, every share is negative. Check by multiplying back.",
  ["One level of a car park","A lift descends 24 m over 6 equal levels. The height change per level is ~-24\\div6=-4~ m. Six changes of −4 m give −24 m."]);
ask("Share a deduction","A team loses 42 points. The change is split equally among its 6 players. Give the signed change per player and the combined change for two players.",
  "ipFacts",[-7,6,1],[-7,-14],"Treat −42 as the total.",
  "Divide the loss equally. Each player receives ~-42\\div6=-7~.","Two players together receive ~2\\times(-7)=-14~.","ordered");
ask("Follow the cards","Find ~-56\\div8~ and ~56\\div8~ in that order.",
  "ipFacts",[-7,8,1],[-7,7],"Use the fact that eight sevens make 56.",
  "The first quotient is −7 because eight copies of −7 give −56.","The second quotient is 7 because eight copies of 7 give 56.","ordered");
ask("Match an inverse pair","Find the integer that makes ~9\\times\\Box=-72~ true. Then give the result of ~-72\\div9~.",
  "ipFacts",[-8,9,1],[-8,-8],"Read the two cards as the same fact in different directions.",
  "The missing number is −8 because ~9\\times(-8)=-72~.","Dividing the total by the 9 groups recovers that same value, −8.","ordered");
ask("One group or many","Compute ~-63\\div1~ and ~-63\\div7~ in order.",
  "ipFacts",[-9,7,1],[-63,-9],"One group keeps the entire change.",
  "The single group has all −63.","Seven groups share the change equally, so each has −9.","ordered");
ask("Dividing a zero total","Find ~0\\div11~. Then find the missing number in ~11\\times\\Box=0~.",
  "ipFacts",[0,11,1],[0,0],"The divisor 11 is positive.",
  "Zero shared among 11 groups gives 0 in each.","Only zero multiplied by 11 gives 0. This does not tell us how to divide by zero.","ordered");
ask("Signed divisor","Work out ~48\\div(-6)~ and ~-48\\div6~. First work with the sizes, then use the sign rule for division.",
  "ipFacts",[-8,6,1],[-8,-8],"A minus sign on just one number in a division gives a negative result when both are non-zero.",
  "Both divisions use the size fact ~48\\div6=8~.","Exactly one number in each division is negative. Both answers are −8. The model checks the second calculation.","ordered");

section("Use the missing fact",reader,7,[18,21,23],"Find which quantity is missing. A number of turns, a change on each turn and a total change have different meanings. Check the units as well as the sign.",
  ["How many turns?","A counter moves −5 spaces on each turn. A total of −40 spaces takes eight turns because ~8\\times(-5)=-40~. A count of turns is positive."]);
ask("A leaking tank","The volume changes by −54 litres in 9 minutes at a steady rate. Give the change in litres per minute and the change over the first 4 minutes.",
  "ipFacts",[-6,9,1],[-6,-24],"Share the total across nine minutes first.",
  "Each minute the change is ~-54\\div9=-6~ litres.","In four minutes this gives ~4\\times(-6)=-24~ litres.","ordered");
ask("Length of a game","A counter at zero moves −8 spaces per turn. How many turns take it to −64, and where is it one turn earlier?",
  "ipTrail",[-8,8,0],[8,-56],"Count equal jumps back from zero.",
  "Eight copies of −8 give −64.","One turn earlier the counter is at ~7\\times(-8)=-56~.","ordered");
ask("A pair of scales","Scale A multiplies its input by 4. Scale B divides its input by 4. For input −12 give their outputs in order.",
  "ipFacts",[-12,4,2],[-48,-3],"A multiplication by 4 increases the size of a non-zero value. Division by 4 reduces it.",
  "Scale A gives ~4\\times(-12)=-48~.","Scale B gives ~-12\\div4=-3~. Both results are below zero.","ordered");
ask("Two blank cards","One card shows ~\\Box\\div7=-12~. A second shows ~7\\times\\Box=-84~. Fill the two gaps in that order.",
  "ipFacts",[-12,7,2],[-84,-12],"The first gap is a total. The second is one share.",
  "Undo division by 7 using multiplication. The first gap is ~7\\times(-12)=-84~.","For the second gap divide −84 by 7 to get −12.","ordered");
ask("Swap the group size","A loss of 90 points is shared equally. Give each person's signed change with 10 people, then with 15 people.",
  "ipFacts",[-9,10,1],[-9,-6],"Try two different counts for the same total.",
  "With ten people, each change is ~-90\\div10=-9~.","With fifteen it is ~-90\\div15=-6~. More people means a smaller loss for each person.","ordered");
ask("Chain of machines","A machine multiplies by 6, then divides by 3. It gives −14. Find the value just before the division and then the original input.",
  "ipFacts",[-7,6,2],[-42,-7],"Undo the last operation first.",
  "A value divided by 3 gives −14, so that value is ~3\\times(-14)=-42~.","The original input is ~-42\\div6=-7~. Forward check, −7 becomes −42 and then −14.","ordered");

section("Convince a partner",reader,7,[24,25,27],"Make matching question and answer cards. Test a possible match using the sign, the size and an inverse calculation. A single wrong match should have a clear explanation.",
  ["A sign test","Is 45 the answer to ~9\\times(-5)~? The size is correct but the sign is wrong. Nine losses give a total loss, so replace 45 with −45."]);
ask("Two matching cards","Choose every calculation whose result is −12. Explain why the other cards do not match.",
  "ipFacts",[-12,5,1],"3 × (−4)|−60 ÷ 5","A minus sign alone does not fix the size.",
  "Three copies of −4 give −12. Five copies of −12 give −60, so ~-60\\div5=-12~ too.",
  "The other cards give 12 and −10. Neither matches −12.",["3 × (−4)","48 ÷ 4","−60 ÷ 5","2 × (−5)"]);
ask("Factor cards for a loss","A machine multiplies a positive whole number by a negative integer to make −24. Both numbers must have size less than 10. Which positive inputs work? Select all of them.",
  "ipFacts",[-6,4,2],"3|4|6|8","List the positive factor pairs of 24. Check both factors against the limit.",
  "The pairs in size are 1 with 24, 2 with 12, 3 with 8 and 4 with 6. Only the last two pairs fit.",
  "Either member of a fitting pair can be the positive input. Make the other member negative.",["1","2","3","4","6","8","9"]);
ask("Correct two errors","Amir writes ~-72\\div8=9~ and ~(-7)\\times6=-36~. Give the two corrected results in order.",
  "ipFacts",[-9,8,1],[-9,-42],"One error is in the sign and one is in the size.",
  "Eight groups of −9 give −72, so the division gives −9.","Six copies of −7 give −42. The negative sign was already correct.","ordered");
ask("A division with no answer","Which equation would have to work to give an answer of x to ~-15\\div0~? Use it to explain why the division is impossible.",
  "ipTrail",[-15,0,0],"0 × x = −15","Multiply the proposed quotient by the divisor.",
  "A quotient x would have to satisfy ~0\\times x=-15~.","Zero times any number is zero. No value of x gives −15.",["15 × x = 0","0 × x = −15","x + 0 = −15"]);

section("Estimate before calculating",reader,6,[28,31,35],"First use a friendly nearby number. Keep the negative sign. Then check whether the true answer should be a little larger or smaller than the estimate.",
  ["An estimate with a sign","For ~7\\times(-29)~ use ~7\\times(-30)=-210~. Each copy was made 1 smaller. Add 7 back to get −203."]);
ask("Orders of badges","Each of 6 orders reduces a stock count by 19. Replace −19 by −20 for an estimate of the signed change. Give the estimate and then the exact change.",
  "ipTrail",[-20,6,0],[-120,-114],"Round the change on each order.",
  "Six copies of −20 give an estimate of −120.","Each actual change is 1 higher. Add 6 to get −114.","ordered");
ask("Seven drops","Estimate ~7\\times(-41)~ using −40. Give the estimate followed by the exact value.",
  "ipTrail",[-40,7,0],[-280,-287],"Each actual drop is one unit greater in size.",
  "The estimate is ~7\\times(-40)=-280~.","Subtract 7 more to reach −287.","ordered");
ask("Positive benchmark","Use 50 to estimate ~8\\times49~. Give the estimate, then the exact product.",
  "ipFacts",[50,8,2],[400,392],"Replace each of eight 49s by 50.",
  "Eight fifties make 400.","The estimate is 8 too high, so the product is 392.","ordered");
ask("Choose a nearby multiple","Estimate ~-156\\div4~ using −160. Then give the exact quotient.",
  "ipFacts",[-40,4,1],[-40,-39],"How many units did you add to the total when you changed −160 to −156?",
  "Sharing −160 equally gives −40.","The true total is 4 higher. Each of four shares is 1 higher, giving −39.","ordered");
ask("A little below −30","Use −180 to estimate ~-192\\div6~. Give the estimate and the exact answer.",
  "ipFacts",[-30,6,1],[-30,-32],"The extra loss of 12 is shared six ways.",
  "The easy quotient is ~-180\\div6=-30~.","The remaining ~-12\\div6=-2~ takes the answer to −32.","ordered");
ask("Five tickets","Five ticket refunds each change the till by −98 dollars. Give the estimated total change using −100 and the exact total change in dollars.",
  "ipTrail",[-100,5,0],[-500,-490],"Each refund costs 2 dollars less than the rounded amount.",
  "Five copies of −100 make −500.","Add back ~5\\times2=10~ to find −490.","ordered");
ask("Correct the rounded total","For ~-312\\div8~ a pupil uses ~-320\\div8~. By how much must each estimated share increase? Give the increase then the exact quotient.",
  "ipFacts",[-40,8,1],[1,-39],"Compare the two totals before sharing.",
  "The total increases by 8, so each of eight shares increases by 1.","The estimate is −40. Adding 1 gives −39.","ordered");
ask("Charge first, then refund","Four accounts each lose 31 credits. The club then returns 12 credits to the group in total. Give the estimated group change using 30 for 31, then the exact group change.",
  "ipTrail",[-31,4,0],[-108,-112],"Only the charge is repeated. Add the single refund once.",
  "With the rounded charge the change is ~12+4\\times(-30)=-108~.","The actual charge is 1 higher per account. The true change is ~-108-4=-112~.","ordered");

section("What gets repeated?",order,5,[36,38],"Trace the journey before you calculate. Brackets can change one repeated move into a repeated pair of moves. At the same priority, work from left to right.",
  ["One start or three?","Compare ~2+(-4)\\times3=-10~ with ~(2+(-4))\\times3=-6~. In the second version, even the move of 2 is repeated three times."]);
ask("A start or a step?","From zero, route A goes right 5 once and left 3 four times. Route B repeats the pair right 5, left 3 four times. Give the two finishes in order.",
  "priority",[5,-3,4,0],[-7,8],"Which route repeats the move to the right?",
  "A finishes at ~5+(-3)\\times4=5-12=-7~.","B finishes at ~(5+(-3))\\times4=2\\times4=8~.","ordered");
ask("Two ways to use six","Find the endpoints of ~6-8\\times2~ and ~(6-8)\\times2~ on a number line, in order.",
  "priority",[6,8,2,1],[-10,-4],"Underline the first operation in each expression.",
  "Without the brackets, subtract 16 from 6 to land at −10.","With brackets, first reach −2 and then double the move to reach −4.","ordered");
ask("A negative start","The expression ~-4+3\\times5~ describes a journey. Give its endpoint. Then add brackets around the first two numbers and their plus sign, and give the new endpoint.",
  "priority",[-4,3,5,0],[11,-5],"Do you make the move of −4 once or five times?",
  "Multiply first to get ~-4+15=11~.","The brackets give ~(-4+3)\\times5=(-1)\\times5=-5~.","ordered");
ask("Keep the same start","Starting at −6, move right 4, then repeat just that rightward step twice more. Give the finish, then the finish if you repeated the whole pair of moves −6 and +4 three times from zero.",
  "priority",[-6,4,3,0],[6,-6],"There are three moves of +4 in both journeys.",
  "One starting point gives ~-6+4\\times3=6~.","Three complete pairs give ~(-6+4)\\times3=-6~.","ordered");

const wheel="In a division wheel, each outside total divided by its spoke number gives the centre. ";
section("Division wheels",reader,4,[40,43],"Recover the centre with one division. Multiply outwards along each spoke to check the other totals.",
  ["The missing spoke","The outside number −16 on spoke 2 gives a centre of −8. A different spoke with outside number −40 must be spoke 5 because ~5\\times(-8)=-40~."]);
ask("Finish the wheel",wheel+"Spoke 3 has total −21. Find the centre, then the totals on spokes 2 and 6.",
  "ipWheel",[-7,1],[-7,-14,-42],"Divide −21 by 3, then work outwards.",
  "The common centre is ~-21\\div3=-7~.","Twice −7 is −14 and six times −7 is −42.","ordered");
ask("Missing labels",wheel+"The centre is −5. The outside totals on three spokes are −30, −10 and −20. Give the three spoke numbers in any order.",
  "ipWheel",[-5,0],[2,4,6],"Count copies of −5 for each outside total.",
  "Six copies make −30 and two copies make −10.","Four copies make −20. The three spoke labels are 2, 4 and 6.");
ask("Turn up the centre",wheel+"The centre rises from −9 to −6. Give the increases in the outside totals for spokes 3 and 4, in order.",
  "ipWheel",[-9,0],[9,12],"What is the increase in a single copy?",
  "Each copy increases by 3. On spoke 3 the total moves from −27 to −18, up 9.","On spoke 4 the total moves from −36 to −24, up 12.","ordered");
ask("One label is wrong",wheel+"Spokes 2, 3, 4 and 6 have totals −12, −18, −20 and −36 respectively. Which total needs correcting?",
  "ipWheel",[-6,1],"−20","Find the centre suggested by each pair.",
  "Three spokes agree on −6. The calculation ~-20\\div4=-5~ disagrees.","Spoke 4 needs ~4\\times(-6)=-24~ in place of −20.",["−12","−18","−20","−36"]);

const frame="Corners A, B, C, D run clockwise from the top left. Each edge shows the product of its two corners. ";
section("Products on a square",reader,4,[44,46],"A corner belongs to two edges. Work forwards by multiplying or backwards by dividing. Check that a recovered corner satisfies both edges.",
  ["Trace a corner","If A is −2, B is 5 and D is 4, the top is −10 and the left is −8. Changing B cannot affect the left edge."]);
ask("A circuit of products",frame+"The corners in order are −3, 4, 2, 5. Give the top, right, bottom and left edges in order.",
  "ipFrame",[-3,4,2,5,0],[-12,8,10,-15],"Return to A for the last edge.",
  "Across the top ~(-3)\\times4=-12~, then down the right ~4\\times2=8~.","The bottom is ~2\\times5=10~ and the left is ~5\\times(-3)=-15~.","ordered");
ask("Restore three corners",frame+"B is 3. The top is −18, the right is 12 and the bottom is 20. Find A, C, D and the left edge in order.",
  "ipFrame",[-6,3,4,5,1],[-6,4,5,-30],"Start with the edges touching B.",
  "The top gives ~A=-18\\div3=-6~. The right gives ~C=12\\div3=4~.","The bottom gives ~D=20\\div4=5~. The left edge must be ~5\\times(-6)=-30~.","ordered");
ask("The last edge",frame+"The top, right and bottom edges are −8, 12 and 18. Which number must be on the left? Explain without guessing all four corners.",
  "ipFrame",[-2,4,3,6,1],"−12","Multiply opposite edges. Each pair uses all four corners once.",
  "Top times bottom is ~(-8)\\times18=-144~. Right times left must give the same four-factor product.","Divide −144 by the right edge, 12. The missing edge is −12.",["−18","12","−12","−6"]);

section("Brackets and indices",order,3,[47],"Work inside brackets, then evaluate powers, then multiply and divide from left to right, then add and subtract from left to right. The small raised number tells you how many copies of the base to multiply.",
  ["Find the base","In ~-3^2+1~ the square applies to 3. Take the negative of 9 and add 1 to get −8. In ~(5-3)^2~ the entire bracket is the base, so the answer is 4."]);
ask("Where does the square stop?","Calculate ~-4^2+7~. Then calculate ~(7-4)^2~. Give the answers in order.",
  "signPower",[4,2,7],[-9,9],"For the first expression use route A in the model. In the second, find the value inside the brackets first.",
  "The first square is ~4^2=16~, so ~-16+7=-9~.","The second square has base ~7-4=3~, giving ~3^2=9~.","ordered");
ask("Compare two routes","Evaluate ~18-3\\times2^2~ and ~(18-3)\\times2^2~ in order.",
  "priority",[18,3,4,1],[6,60],"Replace the power with its value. What is multiplied by it?",
  "The power is 4. The first route gives ~18-3\\times4=18-12=6~.","On the second route the bracket gives 15, so ~15\\times4=60~.","ordered");

section("Exit check",reader,5,[49,50,51],"Predict the sign, recover a missing value and explain a calculation with brackets. Try each question before opening the model.");
ask("Exit · estimate a fall","A lift makes three equal descents of 21 m. Taking up as positive, estimate the change in height using 20 m per descent and then give the exact change in metres.",
  "ipTrail",[-20,3,0],[-60,-63],"Use a negative step for each descent.",
  "Three changes of −20 m give an estimate of −60 m.","Each descent is 1 m farther. The change is ~3\\times(-21)=-63~ m.","ordered");
ask("Exit · one player","Eight players share a change of −88 points equally. What is the signed change for one player?",
  "ipFacts",[-11,8,1],-11,"Which number gives −88 when multiplied by 8?",
  "The size of a share is ~88\\div8=11~.","The change is −11 points. Check that ~8\\times(-11)=-88~.");
ask("Exit · order matters","Find ~14-5\\times3~ and ~(14-5)\\times3~ in order. Tell someone which operation you used first each time.",
  "priority",[14,5,3,1],[-1,27],"The brackets show when to subtract first.",
  "Multiply first in the expression without brackets, giving ~14-15=-1~.","Subtract first in the other expression, giving ~9\\times3=27~.","ordered");

export const integerProductsDeck=assemble(lowerLessons[1],groups,cards,{model:"ipTrail",seed:[-3,4,0]},{
  hook:"A game gives you a penalty of 4 points five times. How can you show the whole change in one calculation? Can you recover a single penalty if you only know the total and the number of turns?",
  objective:"Estimate and calculate products and quotients with one negative integer. Use the order of operations to explain why brackets can change an answer.",
  success:"I can predict the sign, check a division by multiplying back and explain which moves a pair of brackets makes me repeat.",
  codes:"7Ni.03 · 7Ni.02",
  homework:"Make six calculation cards with different answers. Include a zero product, two signed divisions and a pair with different brackets. Shuffle the answer cards and ask a partner to match them. Check each match and explain one tempting wrong match.",
  examples,notes:[
    ["Multiplication","A positive count of negative steps gives a negative change. The size is the number of steps times the size of one step. A zero factor gives zero."],
    ["Division","A single negative sign in a division of two non-zero numbers gives a negative quotient. Sharing a negative total equally keeps the sign negative."],
    ["Inverse check","Multiply the quotient by the divisor to recover the original number. Zero divided by a non-zero number is zero. Division by zero is undefined."],
    ["Estimate","Choose a nearby multiple of the divisor or round a factor. Keep the sign and check which way the estimate needs adjusting."],
    ["Order","Brackets first, then powers. Do multiplication and division from left to right. Finally do addition and subtraction from left to right. In ~-4^2~, square 4 before taking its negative."],
    ["Check the entry","On a calculator, use the negative key to enter a number below zero. Use the subtraction key between two numbers. Predict the sign before checking the display."]
  ]
});
