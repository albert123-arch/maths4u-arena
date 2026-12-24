import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-ratio-proportion",plans="lower-0862-s7-scales-coordinates";

section("What are we comparing?",reader,8,[1,4,5,7,11],"Name both quantities, choose their order and test whether two ratios describe the same mix.",
  ["Read the order","A bag holds 8 rings and 12 stars. Rings to stars is ~8:12=2:3~. Rings to all shapes is ~8:20=2:5~. Write the labels before writing the numbers."]);
ask("Circles first","A pattern contains 6 circles and 9 squares. Give the two numbers in the simplest ratio of circles to squares, then the total number of shapes in one smallest repeat.","s7MakePacks",[6,9,1],[2,3,5],
  "Try three equal packs.","Divide 6 and 9 by 3. The ratio becomes ~2:3~.","One smallest repeat contains five shapes.","ordered");
ask("Read it backwards","A display has 12 round labels and 18 square ones. Enter the simplest ratio of square labels to round labels, then the number of identical packs when each has those counts.","s7MakePacks",[12,18,3],[3,2,6],
  "The question names squares first.","The greatest common factor of 18 and 12 is 6.","Each of six packs has 3 squares and 2 circles.","ordered");
ask("A part and a whole","There are 14 round badges and 21 square badges. Give the total, then the simplest ratio of round badges to all badges.","s7MakePacks",[14,21,1],[35,2,5],
  "The second quantity includes the first.","The total is 35, so begin with ~14:35~.","Dividing both terms by seven gives ~2:5~.","ordered");
ask("Complete packs","A designer uses 24 discs and 32 squares for identical display packs. No shapes are left. Give the greatest possible number of packs and the counts of discs and squares per pack.","s7MakePacks",[24,32,4],[8,3,4],
  "Look for the greatest number dividing both counts.","Eight divides 24 and 32. The quotients 3 and 4 have no common factor above one.","Eight packs therefore give the smallest repeat, with 3 discs and 4 squares.","ordered");
ask("Which cards match?","Select every ratio equivalent to ~3:5~.","s7FairMix",[3,5,9,15,1,0],"6 to 10|9 to 15|21 to 35",
  "Check that both numbers use the same multiplier.","Multipliers 2, 3 and 7 give 6 to 10, 9 to 15 and 21 to 35.","The ratio 5 to 3 reverses the order, and adding three to both terms gives 6 to 8.",
  ["6 to 10","5 to 3","9 to 15","6 to 8","21 to 35"]);
ask("A convincing error","Nia says that adding 4 to both terms of ~2:7~ keeps the ratio equal. Select all true checks.","s7FairMix",[2,7,6,11,1,0],"Matching first terms gives 6 to 21 and 6 to 11|The two mixes have different first shares",
  "Match both first terms at 6.","Three original batches give ~6:21~. Adding 4 gives ~6:11~ instead.","At the same first amount the second amounts differ, so the shares differ.",
  ["Matching first terms gives 6 to 21 and 6 to 11","Both terms increased, so the mixes match","The two mixes have different first shares","The difference of five proves equivalence"]);
ask("Rice for a group","A dish uses 360 g of rice for 6 people. Give the grams for one person, four people and nine people at the same rate.","propMix",[6,9,360,120],[60,240,540],
  "Break the whole amount into equal portions first.","Divide 360 by 6 to get 60 g per person.","Four portions need 240 g. Nine need 540 g.","ordered");
ask("A row of prices","Four identical sheets cost 180 cents. Give the cost in cents of one, five and twelve sheets if the price per sheet is fixed.","wrDouble",[1,45,4],[45,225,540],
  "Find the price for one sheet.","One sheet costs ~180/4=45~ cents.","Multiply 45 by five and twelve to obtain 225 and 540 cents.","ordered");
ask("Scale down first","Ten matching flags need 15 m of ribbon. Give the metres needed for one, six and fourteen flags.","wrDouble",[1,1.5,10],[1.5,9,21],
  "The amount per flag can be a decimal.","One flag needs ~15/10=1.5~ metres.","Six flags need 9 m and fourteen flags need 21 m.","ordered");
ask("A printing table","A press prints 84 labels in 7 minutes at a steady rate. Give labels per minute, the number in 11 minutes and minutes needed for 180 labels.","wrDouble",[1,12,7],[12,132,15],
  "Decide which way to read the rate.","Divide by seven to find 12 labels per minute. Multiply by 11 to get 132 labels.","Divide 180 by 12 to get 15 minutes.","ordered");
ask("Halve a sheet","A 12 cm by 8 cm sheet is cut through the middle so the 12 cm side becomes two 6 cm sides. Which statements are true? Keep width before height.","wrParts",[6,8,0],"The old ratio was 3 to 2|Each new ratio is 3 to 4|The area of each piece is half the original",
  "The height of each new piece is still 8 cm.","The original ratio simplifies to ~3:2~. Each piece has ratio ~6:8=3:4~.","Its area is 48 square centimetres instead of 96. Halving only one length changes the ratio.",
  ["The old ratio was 3 to 2","Each new ratio is 3 to 4","Both lengths have halved","The area of each piece is half the original"]);

section("Count in the requested order",reader,7,[12,14,16,19],"Keep both terms in the same unit. Compare part with part and part with total.",
  ["One common factor","With 28 silver tiles and 42 black tiles, divide by 14 for ~2:3~. There are 14 equal groups, each with two silver and three black tiles."]);
ask("The unpainted tiles","A pattern has 30 tiles. Twelve are painted. Give the unpainted count and then the simplest painted to unpainted ratio.","s7MakePacks",[12,18,1],[18,2,3],
  "Find the second group before reducing.","Subtract 12 from 30 to obtain 18.","Divide 12 and 18 by 6 to get ~2:3~.","ordered");
ask("Find the repeat","Ten stars and 25 dots are arranged in the greatest possible number of identical groups. Give the group count, stars in one group and dots in one group.","s7MakePacks",[10,25,2],[5,2,5],
  "Check the last digit of each count.","Five is their highest common factor.","Each pack contains two stars and five dots.","ordered");
ask("Two ribbon lengths","The green ribbon is 45 cm and the white ribbon is 75 cm. Give their greatest common length in whole cm that divides both exactly, then the simplest green to white ratio.","wrParts",[45,75,0],[15,3,5],
  "Find the largest equal pieces that leave no offcuts.","The common length is 15 cm.","Three pieces make 45 cm and five make 75 cm, giving ~3:5~.","ordered");
ask("Read a room plan","A wall measures 4 cm on a plan and 8 m in the room. First give its actual length in cm. Then give both terms of the simplest plan to real ratio.","s7PlanScale",[4,8,6,0],[800,1,200],
  "One metre is one hundred centimetres.","The wall is 800 cm long, so the ratio in like units is ~4:800~.","Divide by four to get ~1:200~.","ordered");
ask("Blue and total","A bag contains 16 blue and 20 yellow counters. Enter the simplest blue to yellow ratio, then the simplest blue to total ratio, four numbers in all.","s7MakePacks",[16,20,1],[4,5,4,9],
  "The second comparison includes all 36 counters.","Reduce ~16:20~ by four to give ~4:5~.","The ratio ~16:36~ reduces to ~4:9~.","ordered");
ask("The hidden colour","A design has 28 shapes in two colours. Twenty are gold. Give the number that are silver and the simplest silver to gold ratio.","s7MakePacks",[8,20,1],[8,2,5],
  "Use subtraction to find a count, then division to simplify.","There are ~28-20=8~ silver shapes.","Divide 8 and 20 by four to obtain ~2:5~.","ordered");
ask("Round pieces last","Each pack needs three square pieces and two round pieces. The maker has 30 squares. Give the number of complete packs and the required number of round pieces.","s7MakePacks",[20,30,5],[10,20],
  "Use the known quantity and the matching part.","Ten packs use 30 squares.","They also need ~10\\times2=20~ round pieces.","ordered");
ask("One part per colour","There are 18 discs and 18 cubes. Give the simplest ratio of discs to cubes, then the number of objects in each smallest group.","s7MakePacks",[18,18,1],[1,1,2],
  "The quantities are equal.","Divide both by 18 to obtain ~1:1~.","One disc and one cube make two objects.","ordered");

section("Reduce without changing the comparison",reader,10,[20,23,27,30,34],"Use one common divisor or several smaller ones. Explain how you know when to stop.",
  ["Two valid routes","To simplify ~72:120~, divide by 8 then by 3, or divide by 24 in one step. Both give ~3:5~. The final terms have no common factor above 1."]);
ask("Start with an even pair","Simplify ~18:28~. Give the two terms in order.","s7MakePacks",[18,28,2],[9,14],
  "Try dividing both by two.","Halving gives ~9:14~.","Nine has only 3 as a prime factor. Fourteen is not divisible by 3.","ordered");
ask("More than one step","To simplify ~32:48~, first divide both terms by four. Give the intermediate pair and then the simplest pair.","wrParts",[32,48,0],[8,12,2,3],
  "Inspect the intermediate pair for another common factor.","Dividing by four gives ~8:12~.","Divide again by four to obtain ~2:3~.","ordered");
ask("An odd pair","Find the simplest form of ~27:45~ and give the number you divided both original terms by.","wrParts",[27,45,0],[3,5,9],
  "Try a factor that is itself a power of three.","Dividing by three gives 9 and 15. Both still divide by three.","The simplest terms are 3 and 5, with overall divisor 9.","ordered");
ask("Is reducing possible?","For ~14:25~, give the greatest common factor and the two terms of the simplest ratio.","s7MakePacks",[14,25,2],[1,14,25],
  "List the prime factors of the smaller term.","Fourteen has factors 2 and 7, and neither divides 25.","The greatest common factor is 1. Keep both terms unchanged.","ordered");
ask("Large term first","Reduce ~96:36~. Give the two final terms and their difference, larger minus smaller.","wrParts",[96,36,0],[8,3,5],
  "Do not swap the terms to make the smaller one come first.","Divide both terms by 12 for ~8:3~.","The difference is ~8-3=5~.","ordered");
ask("Use a factor of ten","Enter the pair obtained by dividing ~150:240~ by ten, then the simplest pair.","wrParts",[150,240,0],[15,24,5,8],
  "Check for a common factor after removing a zero.","The first step gives ~15:24~.","Divide by three to get ~5:8~.","ordered");
ask("Score ratio","In a game the sides score 63 and 81 points. Give their simplest ratio in that order, then the points corresponding to one part.","wrParts",[63,81,0],[7,9,9],
  "Both scores are multiples of nine.","Use ~63=7\\times9~ and ~81=9\\times9~.","The result is ~7:9~ with nine points per part.","ordered");
ask("A partly simplified answer","Someone writes ~84:126=14:21~ and stops. Give the factor used, the further divisor needed to finish in one step, then the simplest two terms.","wrParts",[84,126,0],[6,7,2,3],
  "Equivalent terms may still share a factor.","The first division by 6 is correct. Both 14 and 21 divide by 7.","The result is ~2:3~.","ordered");
ask("Whole metres first","Convert 2 m to cm, then give the simplest ratio of 2 m to 75 cm. Enter the converted length and the two terms.","wrParts",[200,75,0],[200,8,3],
  "Use one length unit.","Two metres are 200 cm.","Divide 200 and 75 by 25 to give ~8:3~.","ordered");
ask("A short duration","Give the simplest ratio of 45 seconds to 3 minutes. Then give the ratio of the shorter duration to the sum of the two durations, also in simplest form.","wrParts",[45,180,0],[1,4,1,5],
  "Three minutes contain 180 seconds.","The ratio ~45:180~ becomes ~1:4~.","The combined duration is five of the shorter units, giving ~1:5~.","ordered");
ask("Remove a decimal","Simplify ~1.2:1.8~. Enter the two terms after multiplication by ten, followed by the two fully reduced terms.","wrParts",[12,18,0],[12,18,2,3],
  "Multiply both terms before dividing.","Times ten gives ~12:18~.","Divide both by six to obtain ~2:3~.","ordered");
ask("Half units","A red cord is 2.5 m long and a blue one is 4 m. Give their lengths in half-metres in order, then the total number of half-metres.","wrParts",[5,8,0],[5,8,13],
  "Each metre is two half-metres.","Double the lengths to obtain 5 and 8. Their ratio is already in lowest terms.","There are ~5+8=13~ half-metres.","ordered");
ask("Unequal bottles","A small bottle holds 350 ml and a large one 1.4 litres. Give the large volume in ml and the simplest small to large ratio.","wrParts",[350,1400,0],[1400,1,4],
  "One litre contains 1000 ml.","The larger bottle holds 1400 ml.","There are four lots of 350 ml in it, so the ratio is ~1:4~.","ordered");
ask("One sum, two values","Luca says every ratio whose terms add to 20 simplifies in the same way. Simplify ~8:12~ and ~6:14~ in order to test this claim. Give four terms.","s7FairMix",[8,12,6,14,3,0],[2,3,3,7],
  "Use a different common factor for each pair.","The first ratio reduces by four to ~2:3~. The second reduces by two to ~3:7~.","Their sums originally matched but the shares differ. The claim fails.","ordered");
ask("Subtraction trap","A pupil subtracts 10 from each term of ~30:50~. Give the correct simplest ratio and then the simplest ratio of the altered numbers.","s7FairMix",[30,50,20,40,2,0],[3,5,1,2],
  "Compare ~30:50~ with ~20:40~ by division.","The original reduces to ~3:5~.","The altered pair gives ~1:2~. Subtraction changed the balance.","ordered");
ask("Check by restoring","Reduce ~132:108~ fully. Give the two terms, then the multiplier that restores the original numbers.","wrParts",[132,108,0],[11,9,12],
  "Try 12 as a shared divisor.","The quotients are 11 and 9, which have no shared factor above one.","Multiply by 12 to check both 132 and 108.","ordered");

section("Find a missing scale",plans,10,[36,37,38,41,44,48],"Align matching quantities in the same unit and use a known pair to predict an unknown measurement.",
  ["A plan without a scale","A 5 cm wall on paper is 15 m long. Since 15 m is 1500 cm, the ratio is ~5:1500=1:300~. On the plan a 7 cm path represents 21 m."]);
ask("Two missing gaps","Equivalent ratios are listed as ~3:8~, ~6:a~, ~b:24~, ~12:32~. Give a and b, then the next pair if each column continues with the same difference.","wrDouble",[3,8,4],[16,9,15,40],
  "Read the first and second columns separately.","The multipliers 2 and 3 give ~6:16~ and ~9:24~.","Use multiplier five next for ~15:40~.","ordered");
ask("School entrance","An entrance is 6 cm wide on a plan and 9 m in reality. Give both terms of the simplest plan to real ratio and the real width in metres of a 4 cm gate on this plan.","s7PlanScale",[6,9,4,0],[1,150,6],
  "Write 9 m as 900 cm for the ratio.","Divide 6 and 900 by six to get ~1:150~.","Four centimetres represent 600 cm or 6 m.","ordered");
ask("Which scale is correct?","A stage 12 m wide appears as 8 cm on a plan. Select every correct statement.","s7PlanScale",[8,12,10,0],"The scale is 1 to 150|1 cm stands for 1.5 m|10 cm stands for 15 m",
  "Compare centimetres with centimetres.","Twelve metres are 1200 cm, and ~8:1200=1:150~.","Every centimetre represents 150 cm or 1.5 m. Ten of them give 15 m.",
  ["The scale is 1 to 150","The scale is 8 to 12 in like units","1 cm stands for 1.5 m","10 cm stands for 15 m"]);
ask("A missing second term","Complete ~7:9=35:x~. Give the multiplier, x and the total of the two larger terms.","wrMissing",[7,9,35,36],[5,45,80],
  "Follow 7 to 35 and repeat the multiplication.","Multiply by five to get 45 as the second term.","The total is ~35+45=80~.","ordered");
ask("A missing first term","Complete ~12:5=x:35~. Give the multiplier and x.","wrMissing",[5,12,35,72],[7,84],
  "Start with the known second terms. The model places the known pair first.","Five becomes 35 by multiplying by seven.","So the first term becomes ~12\\times7=84~.","ordered");
ask("Scale down and back up","Find x in ~18:30=15:x~. Give the two terms of the original in simplest form, then x.","wrMissing",[18,30,15,24],[3,5,25],
  "Go through a small whole-number ratio.","Divide 18 and 30 by six to get ~3:5~.","Multiply by five for ~15:25~, so x is 25.","ordered");
ask("Two drawing lengths","A plan uses 3 cm for 12 m. Find the real metres for 1 cm and 7.5 cm, then the centimetres on paper for 36 m.","s7PlanScale",[3,12,9,0],[4,30,9],
  "Read the same rate in both directions.","One centimetre stands for 4 m, so 7.5 cm stands for 30 m.","Divide 36 by four to get 9 cm on the plan.","ordered");
ask("A running lane","A straight lane is 60 m long and is drawn as 15 cm. Give the scale denominator for a ratio starting with 1 and the real length represented by 8 cm in metres.","s7PlanScale",[15,60,8,0],[400,32],
  "Change 60 metres to 6000 centimetres.","Divide 6000 by 15 to find 400.","Eight lots of 400 cm are 3200 cm or 32 m.","ordered");
ask("Choosing a plan","A corridor measures 24 m. Plan A uses a scale of ~1:200~ and plan B uses ~1:300~. Give the drawing lengths in cm for A and B and the difference between them in cm.","s7PlanScale",[12,24,8,0],[12,8,4],
  "Use a real distance of 2400 cm for both plans.","Divide 2400 by 200 for 12 cm and by 300 for 8 cm.","Plan A shows the same corridor four centimetres longer.","ordered");
ask("A scale model","A model bridge is 16 cm long. The actual bridge is 80 m long. Give the real length in cm, the scale denominator when the first term is 1 and the actual length in metres of a 3 cm feature.","s7PlanScale",[16,80,3,0],[8000,500,15],
  "Use like units to state the scale.","The real length is 8000 cm. Division by 16 gives 500.","The scale is ~1:500~, so 3 cm represents 1500 cm or 15 m.","ordered");
ask("Check an estimate","At scale ~1:250~, a pupil says 14 cm represents 35 cm. Give the number of real centimetres for 14 cm, the length in metres and how many times the pupil’s estimate it is.","s7PlanScale",[14,35,10,0],[3500,35,100],
  "The scale factor multiplies lengths in the same unit.","Fourteen lots of 250 cm give 3500 cm, or 35 m.","The pupil used the right number of metres but the wrong unit. The true length is 100 times as large.","ordered");
ask("A new print size","On a plan 5 cm represents 10 m. A printer doubles every length on the paper. Give the old scale denominator, the printed length in cm for this wall and the new scale denominator. Use 1 as the first term each time.","s7PlanScale",[5,10,10,0],[200,10,100],
  "The actual wall is still 1000 cm long.","The original ratio is ~5:1000=1:200~. The printed length is now 10 cm.","The new ratio is ~10:1000=1:100~.","ordered");
ask("Recover the scale from the hall","A school hall measuring 18 m long and 12 m wide is drawn 9 cm long. Give the real metres per plan centimetre, the denominator of a scale beginning with 1 and the drawn width in cm.","s7PlanScale",[9,18,6,0],[2,200,6],
  "Use the known length to calibrate the width.","One plan centimetre represents ~18/9=2~ m, or 200 cm.","The scale is ~1:200~. The width is drawn as ~12/2=6~ cm.","ordered");

section("Compare mixtures fairly",reader,10,[49,51,53,55,58],"Check the order of ingredients. Match the first amount, second amount or total before judging the shares.",
  ["Equal amounts of water","Two drinks use syrup to water ratios ~2:5~ and ~3:8~. With 40 parts water each, the recipes need 16 and 15 parts syrup. The first mixture has the greater syrup share."]);
ask("Name the ingredient first","A jar contains 30 g of sesame seeds and 45 g of oats. Give the simplest oats to seeds ratio and then the simplest seeds to all ingredients ratio.","wrParts",[45,30,0],[3,2,2,5],
  "Write the names above both comparisons.","Oats to seeds gives ~45:30=3:2~.","Seeds to total gives ~30:75=2:5~.","ordered");
ask("Match the recipe","A paint uses blue and white in the ratio ~2:3~ by volume. Which recipes match? Read blue first.","s7FairMix",[2,3,8,12,1,0],"8 ml and 12 ml|14 ml and 21 ml|10 ml and 15 ml",
  "Compare the number of copies of each part.","The matching recipes multiply both numbers by 4, 7 or 5.","The amounts 6 and 4 reverse the order. The pair 5 and 6 changes the balance.",
  ["8 ml and 12 ml","6 ml and 4 ml","14 ml and 21 ml","10 ml and 15 ml","5 ml and 6 ml"]);
ask("Which has more mint?","Mint to water is ~4:7~ in drink A and ~6:12~ in B. Select every correct claim.","s7FairMix",[4,7,6,12,1,0],"A has a greater mint share|At 12 parts mint, A needs 21 water and B needs 24|B reduces to 1 to 2",
  "Match the mint amount at 12.","Triple A to get ~12:21~. Double B to get ~12:24~.","A uses less water for the same mint. Dividing B by six gives ~1:2~.",
  ["A has a greater mint share","B is stronger because 6 is more than 4","At 12 parts mint, A needs 21 water and B needs 24","B reduces to 1 to 2"]);
ask("Order on a label","One mixture is labelled ‘yellow to red, 5 to 2’. Which labels describe the same proportions?","s7FairMix",[5,2,15,6,2,0],"Red to yellow, 2 to 5|Yellow to red, 15 to 6|Yellow to total, 5 to 7",
  "A change of names changes the order.","Reversing the order gives ~2:5~. Tripling the original gives ~15:6~.","There are seven parts altogether, with five yellow.",
  ["Red to yellow, 2 to 5","Red to yellow, 5 to 2","Yellow to red, 15 to 6","Yellow to total, 5 to 7"]);
ask("Critique the shortcuts","For flour to sugar ratios ~3:2~ and ~7:5~, which methods give a fair comparison of the sugar shares?","s7FairMix",[3,2,7,5,3,0],"Compare sugar in 60 total parts each|Compare flour for 10 parts sugar each|Compare the fractions 2/5 and 5/12",
  "Either equalise one quantity or compare fractions of each total.","The fractions are ~2/5=24/60~ and ~5/12=25/60~. The second is larger.","With 10 parts sugar, the flour counts are 15 and 14, confirming the same decision. The raw sugar counts alone are misleading.",
  ["Compare only 2 with 5","Compare sugar in 60 total parts each","Compare flour for 10 parts sugar each","Compare the fractions 2/5 and 5/12"]);
ask("Equal flavour","A jar contains 48 g of almonds and 72 g of dates. Reduce the ratio and give the mass of dates needed with 20 g of almonds for the same flavour.","wrMissing",[48,72,20,25],[2,3,30],
  "Almonds are the first amount.","Reduce both by 24 to give ~2:3~.","Multiply by ten to obtain 20 g and 30 g.","ordered");
ask("Match 60 tiles","Board A has red to white tiles in the ratio ~2:3~. Board B has them in the ratio ~5:7~. If both have 60 tiles, give their red counts in order and the extra red tiles on B.","s7FairMix",[2,3,5,7,3,0],[24,25,1],
  "A has five parts in total. B has twelve.","Each A part is 12 tiles, giving 24 red. Each B part is 5 tiles, giving 25 red.","B has one extra red tile.","ordered");
ask("Two seed mixes","Mix A uses sunflower to millet ~3:7~ and mix B uses ~4:11~. For 150 g of each, give both sunflower masses in grams and the positive difference.","s7FairMix",[3,7,4,11,3,0],[45,40,5],
  "Use the same total mass for both.","A has three lots of 15 g and B has four lots of 10 g of sunflower.","The amounts are 45 g and 40 g, five grams apart.","ordered");
ask("The same colour?","One dye has red to blue volumes ~21:35~. Another has ~27:45~. Give the simplified terms of each in order to test whether the proportions match.","s7FairMix",[21,35,27,45,2,0],[3,5,3,5],
  "Reduce the ratios separately.","Divide the first by seven and the second by nine.","Both reduce to ~3:5~. They have the same proportions.","ordered");
ask("One part changes","A mixture has 20 g of cocoa and 30 g of flour. Add 5 g of each. Enter the simplest old ratio of cocoa to flour, then the simplest new ratio.","s7FairMix",[20,30,25,35,3,0],[2,3,5,7],
  "Equal additions need not keep a ratio equal.","The original ratio reduces to ~2:3~. The new amounts are 25 g and 35 g.","Dividing both new terms by five gives ~5:7~. The proportion has changed.","ordered");

section("Choose a useful common amount",reader,9,[59,61,62,63],"Judge the claim, choose an efficient scale and explain your method to another pair.",
  ["Different group sizes","In one group 6 out of 15 cycle, and in another 8 out of 24 cycle. Compare ~6/15=2/5~ and ~8/24=1/3~. The smaller count can represent the larger share."]);
ask("Music clubs","Club A has 12 guitarists and 18 other players. Club B has 18 guitarists and 42 others. Give the percentages playing guitar in A and B and the gap in percentage points.","s7FairMix",[12,18,18,42,3,0],[40,30,10],
  "Use each club’s own total.","A has 12 out of 30, or 40%. B has 18 out of 60, or 30%.","The gap is ten percentage points. B has more guitarists but a smaller share.","ordered");
ask("A fair comparison of groups","Of 24 runners in team A, 9 are new. Of 40 runners in team B, 14 are new. Scale both groups to a hypothetical 120 runners. Give new runners in A and B at that scale, then the difference.","s7FairMix",[9,15,14,26,3,0],[45,42,3],
  "Use the remaining counts 15 and 26 for experienced runners.","Multiply A by five and B by three. The new counts become 45 and 42.","A has three more per 120 runners.","ordered");
ask("One multiplier for three groups","For three paint recipes the blue to white ratios are ~2:3~, ~4:5~ and ~6:7~. Give the smallest positive common whole-number blue amount obtainable from whole batches, then the white amounts in order.","s7FairMix",[2,3,4,5,1,0],[12,18,15,14],
  "Find the least common multiple of 2, 4 and 6.","The common blue amount is 12. The batch counts are 6, 3 and 2.","Multiply the corresponding white amounts by these counts for 18, 15 and 14.","ordered");
ask("Defend a method","Two teams compare 7 wins to 8 losses with 9 wins to 11 losses. Choose every correct conclusion.","s7FairMix",[7,8,9,11,3,0],"With 60 matches, the first record gives 28 wins|With 60 matches, the second gives 27 wins|The first has the larger win share",
  "The totals 15 and 20 have a common multiple of 60.","Multiply by four and three respectively to obtain 28 and 27 wins.","The first team's share is greater. Simply comparing 7 with 9 misses the different totals.",
  ["With 60 matches, the first record gives 28 wins","With 60 matches, the second gives 27 wins","The second has the larger share because 9 exceeds 7","The first has the larger win share"]);
ask("Equal numbers of orange trees","Three gardens have lemon to orange ratios ~2:5~, ~3:8~ and ~7:20~. Give the lemon counts with 40 orange trees in each garden, then the number of the garden with the greatest orange share.","s7FairMix",[3,8,7,20,2,0],[16,15,14,3],
  "Keep the orange count fixed. Which garden then needs fewest lemons?","Multiply the three ratios by 8, 5 and 2. The lemon counts are 16, 15 and 14.","Garden 3 needs the fewest lemons for 40 oranges. Its fraction of orange trees is greatest.","ordered");

section("Independent check",reader,6,[64,65,66],"Reduce, rescale and compare without reading a result from the model.");
ask("Exit · order counts","A bag holds 28 round pieces and 42 triangular ones. Give the simplest ratio of triangular to round pieces and then triangular to total pieces.","wrParts",[42,28,0],[3,2,3,5],
  "Start with the triangular pieces both times.","The first ratio ~42:28~ becomes ~3:2~.","The total is 70, giving ~42:70=3:5~.","ordered");
ask("Exit · unknown scale","A path 45 m long is shown as 9 cm. Give the real metres per plan centimetre, the denominator of the scale beginning with 1 and the real metres represented by 7 cm.","s7PlanScale",[9,45,7,0],[5,500,35],
  "Use the known distance first.","Each centimetre is 5 m, or 500 cm. The scale is ~1:500~.","Seven centimetres represent 35 metres.","ordered");
ask("Exit · judge a drink","The syrup to water ratios are ~2:9~ for A and ~3:12~ for B. Use 165 ml of each mixture. Give both syrup volumes in ml and the difference, larger minus smaller.","s7FairMix",[2,9,3,12,3,0],[30,33,3],
  "Divide the common volume by the number of parts in each drink.","Each part is 15 ml in A and 11 ml in B. Syrup volumes are ~2\\times15=30~ and ~3\\times11=33~ ml.","B has 3 ml more syrup in the same total volume.","ordered");

export const simplifyRatiosDeck=assemble(lowerLessons[59],groups,cards,{model:"s7MakePacks",seed:[12,16,3]},{
  hook:"Can a drink contain more syrup but taste less sweet? Compare the share of syrup when the two batches have different sizes.",
  objective:"Use equal groups to simplify ratios, apply a unit rate, interpret the scale of a plan and compare mixtures on a fair basis.",
  success:"I can label terms, convert to like units, keep ratios equivalent and defend my choice of a common amount.",
  codes:"7Nf.10 · 7Nf.09 · 7Gp.01 · TWM.07",
  homework:"Draw a classroom plan using a real length and its chosen drawing length. Write the scale and use it to predict a second length. Then invent two juice recipes with unequal totals. Compare them by matching both totals and then one ingredient. Which calculation was easier?",
  examples,notes:[
    ["Labels","Refer to the quantities in the order named. A part to whole ratio includes both groups in the whole."],
    ["Like units","Put lengths in a common unit before simplifying a scale."],
    ["Equivalence","Multiply or divide every term by the same positive factor. Adding equal amounts usually changes the ratio."],
    ["Simplest terms","For two positive whole numbers divide by their highest common factor."],
    ["Unit rate","Find the amount for one before scaling to the required number."],
    ["Compare","Match totals or a chosen quantity. Compare matching shares and explain why a raw count can mislead."]
  ]
});
