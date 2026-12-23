import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const value="ratio-best-value",ratio="ratio-simplifying",rates="rates-compound-measures",conversion="practical-graphs-conversion",
  slope="practical-graphs-straight-rates",direct="proportion-direct-linear",inverse="proportion-inverse-linear";

section("Keep a ratio fixed",ratio,4,[1,3],"When one quantity scales in direct proportion to another, multiplying one by a factor multiplies the other by the same factor.",
  ["A print run","Twelve identical prints need 30 ml of ink. A run of 20 needs ~30\\times20/12=50~ ml, provided there is no fixed amount lost in starting the printer."]);
ask("Frames and hooks","Six frames need 18 identical hooks. Find the number of hooks per frame and the number needed for 14 frames.",
  "wrParts",[6,18,0],[3,42],"Simplify the comparison to one frame first.",
  "The comparison 6 : 18 reduces to 1 : 3.",
  "Fourteen groups of three give 42 hooks.","ordered");
ask("A roll of labels","A printer makes 42 labels in 6 seconds at constant speed. Give the labels per second and the time in seconds needed for 147 labels.",
  "wrDouble",[1,7,6],[7,21],"Use a single second as one step.",
  "The rate is 42 ÷ 6 = 7 labels each second.",
  "The time is 147 ÷ 7 = 21 seconds.","ordered");
ask("A new length of chain","A uniform 8 m chain weighs 12 kg. Find the masses in kg of lengths 3 m and 22 m.",
  "wrDouble",[1,1.5,8],[4.5,33],"Find the mass of a metre, then use the same rate twice.",
  "One metre weighs 12 ÷ 8 = 1.5 kg. Three metres weigh 4.5 kg.",
  "The longer piece weighs 22 × 1.5 = 33 kg.","ordered");

section("Test direct proportion",direct,5,[4,5,7],"Constant cost per item gives a straight graph through the origin. A fixed charge changes the intercept and usually changes the average cost per item.",
  ["A booking fee","Six tickets cost $48 before fees. With a $4 charge per booking, 6 cost $52 and 12 cost $100. Doubling the number no longer doubles the cost."]);
ask("Mesh by the metre","A roll of uniform mesh costs $21 for 6 metres. With no fixed charge, give the cost per metre and the cost of 15 metres, in dollars.",
  "wrDouble",[1,3.5,6],[3.5,52.5],"Use the coefficient that maps metres to dollars.",
  "One metre costs 21 ÷ 6 = $3.50.",
  "Fifteen metres cost 15 × 3.5 = $52.50.","ordered");
ask("The point at zero","A machine charges $2.50 per badge with no set-up charge. Give the costs in dollars at 0 and 16 badges.",
  "propSample",[2.5,0,8,16],[0,40],"The graph starts at the origin.",
  "No badges incur no cost, so the first reading is zero.",
  "At 16 badges the cost is 16 × 2.5 = $40.","ordered");
ask("Compare the quotients","Four notebooks cost $14 and ten cost $35. Give the price per book in dollars for each order in that order.",
  "propSample",[3.5,0,4,10],[3.5,3.5],"Divide the charge by the number bought each time.",
  "The smaller order gives 14 ÷ 4 = 3.5 dollars per book.",
  "The larger gives 35 ÷ 10 = 3.5. The two orders are consistent with direct proportion.","ordered");
ask("An added charge","A print shop charges $6 per order plus $3 per poster. Find the average cost per poster for orders of 2 and 6 posters, in dollars.",
  "propSample",[3,6,2,6],[6,4],"Include the fee once in each order.",
  "Two posters cost 6 + 6 = $12, giving $6 each.",
  "Six cost 6 + 18 = $24, giving $4 each. These costs are not directly proportional.","ordered");

section("Compare like quantities",rates,3,[10,12],"The unitary method finds the amount for one unit before scaling to another quantity. If an initial amount is present, account for it separately.",
  ["A metered tank","A reading starts at 20 litres. Water flows in at 4 litres per minute. The amount added is proportional to time, but the amount present starts at 20 litres."]);
ask("Soap refill","A refill station charges $4.50 for 3 litres at a fixed price per litre. Give the cost in dollars for 7 litres and the litres obtainable for $18.",
  "wrDouble",[1,1.5,3],[10.5,12],"The price is $1.50 per litre.",
  "Seven litres cost 7 × 1.5 = $10.50.",
  "A budget of $18 buys 18 ÷ 1.5 = 12 litres.","ordered");
ask("A fabric order","Nine metres of a fabric cost $38.25. With the same unit rate, give the price of one metre and the cost of 16 metres in dollars.",
  "wrDouble",[1,4.25,9],[4.25,68],"Calculate the price per metre with no intermediate rounding.",
  "The unit price is 38.25 ÷ 9 = 4.25 dollars per metre.",
  "For 16 m, multiply 4.25 by 16 to get $68.","ordered");
ask("Print volume","A machine produces 270 pages in 6 minutes. At constant output, find the number made in 11 minutes and the minutes needed for 720 pages.",
  "wrDouble",[1,45,6],[495,16],"Page count scales with time when the rate stays fixed.",
  "The rate is 45 pages per minute. In 11 minutes it makes 495 pages.",
  "The longer job takes 720 ÷ 45 = 16 minutes.","ordered");
ask("Two pieces of wire","A 15 m wire weighs 600 g. Find the length in metres of a 360 g piece and the mass in grams of a 23 m piece of the same wire.",
  "wrDouble",[1,40,15],[9,920],"The uniform wire has a constant mass per metre.",
  "The rate is 600 ÷ 15 = 40 g/m, so 360 g gives 9 m.",
  "The 23 m piece weighs 23 × 40 = 920 g.","ordered");
ask("Find the fixed fee","An order of 4 signs costs $22 and an order of 10 signs costs $46. Each charge is a fixed fee plus a constant amount per sign. Give the amount per extra sign, then the fixed fee in dollars.",
  "propSample",[4,6,4,10],[4,6],"Subtract the two costs so that the fixed fees cancel.",
  "The extra six signs cost $24, so each extra sign costs $4.",
  "Four signs account for $16 of $22. The remaining $6 is the fee.","ordered");

section("Compare unit prices",value,6,[13,14,16],"Compare equal units and retain the exact cost until you decide. A lower unit price may still involve a bigger payment if only whole packs can be bought.",
  ["Which offer?","A pack of 6 pens at 270 cents costs 45 cents each. A pack of 10 at 430 cents costs 43 cents each. For only six pens, the smaller pack requires less spending."]);
ask("Sketch pads","Pack A contains 4 pads for 580 cents and B contains 6 pads for 840 cents. Give the two unit prices in cents, A first.",
  "propPrice",[4,580,6,840],[145,140],"Divide each pack price by its own count.",
  "A costs 580 ÷ 4 = 145 cents per pad.",
  "B costs 840 ÷ 6 = 140 cents per pad, so B is cheaper per pad.","ordered");
ask("A whole-pack decision","A pack of 4 pads costs 580 cents and a pack of 6 costs 840 cents. You need at least 7 pads. Give the minimum cost using only packs of 4, then only packs of 6, in cents.",
  "propPrice",[4,580,6,840],[1160,1680],"Round the required pack count up for each offer.",
  "Two small packs supply eight pads and cost 1160 cents.",
  "Two larger packs supply twelve pads and cost 1680 cents. Their unit price is lower but the purchase costs more.","ordered");
ask("An equal price","An 8-pack costs 360 cents. What should a 14-pack cost in cents for an equal unit price? Give the common unit price first, then the pack price.",
  "propPrice",[8,360,14,600],[45,630],"First divide by eight, then multiply by fourteen.",
  "The unit price is 360 ÷ 8 = 45 cents.",
  "A 14-pack at this price costs 14 × 45 = 630 cents.","ordered");
ask("Half-litre portions","A 1.5 litre bottle costs 225 cents and a 2 litre bottle costs 284 cents. Give the cost per half-litre for each bottle, in cents.",
  "propPrice",[3,225,4,284],[75,71],"Count half-litre portions in each bottle.",
  "The first has three portions at 225 ÷ 3 = 75 cents each.",
  "The second has four at 284 ÷ 4 = 71 cents each.","ordered");
ask("A price cut","Pack A contains 12 clips for 264 cents. Pack B contains 18 for 432 cents. Give A’s unit cost in cents and the price cut on the whole of B in cents to match it.",
  "propPrice",[12,264,18,432],[22,36],"Compare the price of B with 18 items at A’s rate.",
  "A costs 264 ÷ 12 = 22 cents per clip.",
  "The target is 18 × 22 = 396 cents. Reduce B by 432 − 396 = 36 cents.","ordered");
ask("Compare the spend","A refill pack costs 180 cents while a standard pack of the same quantity costs 240 cents. Give the simplest ratio of refill cost to standard cost.",
  "wrParts",[180,240,0],[3,4],"The quantities match, so compare the prices directly.",
  "One common factor of 180 and 240 is 60.",
  "Dividing by 60 gives 3 : 4. These terms share no larger factor.","ordered");

section("Convert in both directions",conversion,4,[19,21],"A conversion at a constant rate through zero is a direct proportion. Trace from the known axis to the line and then to the other axis.",
  ["Lengths in a model","A 2 cm model length corresponds to 5 m in reality. A straight line through (0, 0) and (2, 5) converts in either direction. For 9 m, divide by 2.5 to get 3.6 cm."]);
ask("Two currency units","At a fixed rate 4 units of A buy 9 units of B. Give the B received for 12 A and for 30 A with no fees.",
  "propLine",[2.25,12,0,0],[27,67.5],"One unit of A buys 9 ÷ 4 units of B.",
  "The unit rate is 2.25, so 12 A buys 27 B.",
  "30 A buys 30 × 2.25 = 67.5 B.","ordered");
ask("Exchange in reverse","At 2.25 B per A, find the amounts of A needed to obtain 18 B and 54 B with no fees.",
  "propLine",[2.25,8,1,0],[8,24],"Start on the output axis. Divide by the rate.",
  "For 18 B use 18 ÷ 2.25 = 8 A.",
  "For 54 B use 54 ÷ 2.25 = 24 A.","ordered");
ask("Miles and kilometres","Use the approximation 5 miles = 8 km. Give the kilometres for 22.5 miles and the miles for 60 km.",
  "cvTrace",[1,9,0,0],[36,37.5],"Multiply miles by 8 ÷ 5. Reverse that factor for kilometres.",
  "For 22.5 miles, use 22.5 × 8 ÷ 5 = 36 km.",
  "For 60 km, use 60 × 5 ÷ 8 = 37.5 miles.","ordered");
ask("Use the time scale","A line converts hours to minutes. Give the number of minutes corresponding to 2.75 h and the hours corresponding to 225 min.",
  "cvTrace",[2,11,0,1],[165,3.75],"Use the pair 1 hour and 60 minutes.",
  "Multiply 2.75 by 60 to obtain 165 minutes.",
  "Divide 225 by 60 to obtain 3.75 hours.","ordered");
ask("A mass scale","A graph uses kilograms horizontally and grams vertically. Give the reading in grams for 0.85 kg and the reading in kg for 650 g.",
  "cvTrace",[3,17,0,1],[850,0.65],"The vertical reading is 1000 times the horizontal one.",
  "0.85 kg gives 850 g.",
  "For the reverse conversion, 650 ÷ 1000 = 0.65 kg.","ordered");

section("Scale a recipe",ratio,6,[24,25,28],"Multiply every ingredient by the same target-to-original serving ratio. If one ingredient is limited, first find how many complete servings it supports.",
  ["Fruit bowls","Eight bowls need 240 g of berries. For 14 bowls the scale factor is 14 ÷ 8. Use 30 g per bowl, giving 420 g."]);
ask("Lunch for fifteen","Six servings need 180 g rice and 120 g peas. Give the masses of rice and peas for fifteen servings in grams.",
  "propMix",[6,15,180,120],[450,300],"The serving multiplier is 15 ÷ 6.",
  "Each serving uses 30 g rice and 20 g peas.",
  "For fifteen servings multiply by 15, giving 450 g and 300 g.","ordered");
ask("Reduce a batch","Twelve portions need 420 g oats and 144 g fruit. Find the masses needed for five portions in grams, oats first.",
  "propMix",[12,5,420,144],[175,60],"Scale through one portion to avoid rounding the multiplier.",
  "One portion uses 420 ÷ 12 = 35 g oats and 144 ÷ 12 = 12 g fruit.",
  "Five portions need 175 g oats and 60 g fruit.","ordered");
ask("Preserve a flavour","A mix uses cocoa to sugar in ratio 3 : 8. For a batch with 96 g of sugar give the mass of cocoa and the combined mass in grams.",
  "wrParts",[3,8,0],[36,132],"The sugar represents eight equal parts.",
  "One part is 96 ÷ 8 = 12 g. The cocoa weighs 3 × 12 = 36 g.",
  "The total is 36 + 96 = 132 g.","ordered");
ask("Capacity of a tray","A serving uses 75 ml of sauce. Give the amount for 16 servings in litres and the number of servings possible with 1.5 litres.",
  "wrDouble",[1,75,16],[1.2,20],"Use 1000 ml per litre.",
  "Sixteen servings need 1200 ml or 1.2 litres.",
  "1500 ml supplies 1500 ÷ 75 = 20 servings.","ordered");
ask("Which runs out first?","Four rolls need 240 g flour and 8 g yeast. With 750 g flour and 20 g yeast available, give the greatest number of whole rolls and the unused flour in grams.",
  "propMix",[4,10,240,8],[10,150],"Find the number of rolls each ingredient allows separately.",
  "A roll needs 60 g flour and 2 g yeast. Flour permits 12 whole rolls, yeast only 10.",
  "Ten rolls use 600 g flour. The remaining flour weighs 150 g.","ordered");

section("Construct a conversion graph",slope,7,[29,30,34],"Choose two scales, plot the origin and one measured pair, then draw the straight line through both. Use equal intervals within each axis.",
  ["A mass graph","A 5 m cable weighs 20 kg. A line through (0, 0) and (5, 20) has gradient 4 kg per metre. Reading from 36 kg back to length gives 9 m."]);
ask("Select two plotting points","A uniform strap has mass 2.5 g per cm. On axes of length in cm and mass in g, give the vertical coordinates at 0 cm and 8 cm.",
  "propLine",[2.5,8,0,0],[0,20],"There is no extra mass at zero length.",
  "At 0 cm the mass is zero.",
  "At 8 cm the mass is 8 × 2.5 = 20 g.","ordered");
ask("Read off the gradient","A line passes through (0, 0) and (12, 30), with cm horizontal and g vertical. Give the gradient in g per cm and the mass of 22 cm in grams.",
  "propLine",[2.5,12,0,1],[2.5,55],"Use rise divided by horizontal change.",
  "The gradient is 30 ÷ 12 = 2.5 g per cm.",
  "At 22 cm, read 22 × 2.5 = 55 g.","ordered");
ask("From the other axis","A strap graph rises 5 g for every 2 cm from the origin. Give the lengths corresponding to 35 g and 62.5 g in cm.",
  "propLine",[2.5,14,1,0],[14,25],"Divide the vertical reading by 2.5.",
  "A mass of 35 g gives a length of 14 cm.",
  "A mass of 62.5 g gives a length of 25 cm.","ordered");
ask("A non-zero starting mark","Two points on a direct proportion graph are (6, 15) and (18, 45). Give the rise and then the run from the first point to the second.",
  "propLine",[2.5,18,0,1],[30,12],"Subtract corresponding coordinates.",
  "The rise is 45 − 15 = 30.",
  "The run is 18 − 6 = 12. Their ratio checks the rate of 2.5.","ordered");
ask("Add two cut lengths","A conversion graph for a uniform material has rate 2.5 g per cm. Two pieces measure 9 cm and 17 cm. Give the mass of the first piece and total mass in grams.",
  "propLine",[2.5,9,0,1],[22.5,65],"The total length is 26 cm.",
  "The first piece weighs 9 × 2.5 = 22.5 g.",
  "The combined mass is 26 × 2.5 = 65 g.","ordered");
ask("Compare two straight lines","Light cord has mass 1.75 g per cm while heavy cord has mass 2.5 g per cm. Give the masses in grams of 24 cm of each, light first.",
  "propLine",[1.75,24,0,1],[42,60],"Compare at the same horizontal coordinate.",
  "The light cord weighs 1.75 × 24 = 42 g.",
  "The heavy cord weighs 2.5 × 24 = 60 g.","ordered");

section("Detect a change of rule",direct,3,[35,36],"With direct proportion, the ratio of the outputs equals the ratio of the corresponding positive inputs. A non-zero starting amount breaks this rule.",
  ["Test the origin","A 3 kg box is filled with uniform 2 kg packets. Doubling the packet count doubles the contents but leaves the box mass unchanged."]);
ask("Include the reel","A strap weighs 2.5 g per cm, and an empty reel weighs 12 g. Give the combined masses of reel and strap for lengths of 10 and 20 cm, in grams.",
  "propSample",[2.5,12,10,20],[37,62],"Add the reel once to each calculated mass.",
  "For 10 cm the mass is 25 + 12 = 37 g.",
  "For 20 cm it is 50 + 12 = 62 g. Doubling the length has not doubled the combined mass.","ordered");
ask("Remove the starting mass","A roll with 8 m of paper weighs 42 g and one with 20 m weighs 90 g. The cores are identical. Give the paper mass per metre and the mass of an empty core, in grams.",
  "propSample",[4,10,8,20],[4,10],"Use the difference in masses to cancel the common core.",
  "The extra 12 m weighs 48 g. One metre weighs 4 g.",
  "The first roll contains 32 g paper, leaving 42 − 32 = 10 g for the core.","ordered");

section("Hold the total work fixed",inverse,7,[37,40,41],"For a fixed job, equally productive workers sharing without delays need the same total worker-hours. The product of team size and time stays constant.",
  ["A job measured in worker-hours","Five people take 12 hours, so the job needs 60 worker-hours. With the same individual rate and no interference, eight people take 60 ÷ 8 = 7.5 hours."]);
ask("Preparing programmes","Six helpers prepare a stack of programmes in 8 hours. Give the total helper-hours and the time for 12 helpers in hours, assuming equal rates and a divisible job.",
  "propProduct",[6,8,12,0],[48,4],"Keep the rectangle area unchanged as the width doubles.",
  "The job requires 6 × 8 = 48 helper-hours.",
  "Twelve helpers need 48 ÷ 12 = 4 hours.","ordered");
ask("A smaller team","Eight equally fast workers finish a job in 9 days. How many worker-days does it require and how many days would six workers take under the same conditions?",
  "propProduct",[8,9,6,0],[72,12],"A smaller team needs more time for the same job.",
  "The job requires 8 × 9 = 72 worker-days.",
  "Six workers need 72 ÷ 6 = 12 days.","ordered");
ask("Extra packers","Four packers can finish a job in 18 hours. Assuming constant equal rates, calculate the hours needed by nine packers and the number of hours saved.",
  "propProduct",[4,18,9,0],[8,10],"Find the fixed work, then compare the two durations.",
  "The work is 4 × 18 = 72 packer-hours. Nine take 8 hours.",
  "The saving is 18 − 8 = 10 hours.","ordered");
ask("A deadline","A job takes five equally productive people 14 hours. Give the number of people needed to finish in 7 hours and the additional people beyond the original five.",
  "propProduct",[5,14,8,0],[10,5],"Halving the available time doubles the team needed.",
  "The work is 70 person-hours. Divide by 7 to find 10 people.",
  "There are already five, so add five more.","ordered");
ask("A fractional finish time","Ten people take 9 hours to complete a divisible job. With equal rates, how many hours would 12 people need? Give the decimal number of hours and the duration in minutes.",
  "propProduct",[10,9,12,0],[7.5,450],"Keep the product in person-hours until the final conversion.",
  "Ten people supply 90 person-hours. A dozen people need 90 ÷ 12 = 7.5 hours.",
  "The duration is 7.5 × 60 = 450 minutes.","ordered");

section("Find a missing factor",inverse,5,[42,44],"The fixed product may represent many types of work. Check the units and round the number of people up when a deadline must be met.",
  ["Whole people","A task needs 50 person-hours. Finishing in 6 hours requires at least 9 people, since 8 people supply only 48 person-hours."]);
ask("Join the workshop","Three workers need 25 hours for a fixed job. At the same rate, give the minimum whole number of workers to finish within 8 hours and their actual completion time in hours.",
  "propProduct",[3,25,10,0],[10,7.5],"The team count must be large enough. Test nine against the required product.",
  "The task needs 75 worker-hours. Nine supply only 72 in the time, so ten are necessary.",
  "With ten workers the job takes 75 ÷ 10 = 7.5 hours.","ordered");
ask("Identical printers","Five identical printers complete an order in 24 minutes. At a steady rate with work shared equally, give the time for eight printers and the minutes saved.",
  "propProduct",[5,24,8,0],[15,9],"Each printer is one member of the team.",
  "The work is 120 printer-minutes, requiring 120 ÷ 8 = 15 minutes.",
  "The saving is 24 − 15 = 9 minutes.","ordered");
ask("Close a print room","Six machines finish a run in 20 minutes. Two are unavailable. Give the time in minutes for the remaining identical machines and the percentage increase in time.",
  "propProduct",[6,20,4,0],[30,50],"Four machines must perform the original 120 machine-minutes.",
  "The new time is 120 ÷ 4 = 30 minutes.",
  "The extra 10 minutes is 10 ÷ 20 × 100 = 50% of the original time.","ordered");
ask("Survey crews","Twelve surveyors need 15 days for a fixed set of independent measurements. Give the number needed to finish in 10 days at the same rate and the percentage increase in team size.",
  "propProduct",[12,15,18,0],[18,50],"The number of surveyor-days stays fixed.",
  "The required work is 180 surveyor-days. Eighteen surveyors can finish in 10 days.",
  "The increase of 6 on an original 12 is 50%.","ordered");

section("When the team changes",inverse,5,[46,49],"Subtract the work already done before using the new team size. A fixed rate per person and independent work are essential assumptions.",
  ["Changing shifts","A task requires 90 worker-hours. Four people work for six hours and complete 24 worker-hours. Six new workers finish the remaining 66 worker-hours in eleven hours."]);
ask("A late start","A task would take 8 people 12 hours. For the first 3 hours only 4 people work. At equal rates, give the remaining person-hours and the further hours needed by 7 people.",
  "propProduct",[8,12,7,0],[84,12],"Use the model to find the original product. Subtract the work done before changing teams.",
  "Total work is 96 person-hours. Four people provide 12, leaving 84.",
  "Seven people finish in another 84 ÷ 7 = 12 hours.","ordered");
ask("Finish after lunch","A display would take 6 helpers 10 hours. Six work for 4 hours before three more join. Assuming equal rates, give the further working hours and the total working hours from the start, excluding breaks.",
  "propProduct",[6,6,9,0],[4,8],"The six original helpers have six hours of work left when the team grows.",
  "Remaining work is 6 × 6 = 36 helper-hours. Nine helpers need 4 more hours.",
  "The elapsed working time is 4 + 4 = 8 hours.","ordered");
ask("A machine stops","Four printers would complete a run in 30 minutes. All print for 12 minutes, then one stops. With no delays, give the remaining printer-minutes and the full elapsed minutes for the run.",
  "propProduct",[4,18,3,0],[72,36],"Start the comparison with the remaining 18 minutes for the original four printers.",
  "The remaining job needs 4 × 18 = 72 printer-minutes.",
  "Three printers take 24 more minutes. The total time is 12 + 24 = 36 minutes.","ordered");
ask("Keep a promised finish","Ten workers plan a six-hour job. Only six workers are available for the first two hours. Under equal steady rates give the remaining worker-hours and the number needed for the last four hours.",
  "propProduct",[10,6,12,0],[48,12],"Subtract two hours of work by six people from the original product.",
  "The work remaining is 10 × 6 − 6 × 2 = 48 worker-hours.",
  "The last four hours need 48 ÷ 4 = 12 workers.","ordered");

section("Independent check",value,5,[50,51,52],"Compare exact prices, reverse a conversion and decide how many workers a deadline needs.");
ask("Exit · chalk prices","Five packs of chalk cost 385 cents and nine cost 675 cents. Give the two costs per pack in cents, in order.",
  "propPrice",[5,385,9,675],[77,75],"Use cents per pack in both comparisons.",
  "The first unit price is 385 ÷ 5 = 77 cents.",
  "The other is 675 ÷ 9 = 75 cents.","ordered");
ask("Exit · two-way conversion","A direct conversion graph passes through (8, 26). Give the output at input 20 and the input for output 39.",
  "propLine",[3.25,8,0,0],[65,12],"The output per input is 26 ÷ 8.",
  "Multiply 20 by 3.25 to obtain 65.",
  "For the reverse conversion divide 39 by 3.25 to get 12.","ordered");
ask("Exit · staff a project","Nine equally fast staff members complete a project in 16 hours. Give the total staff-hours and the minimum whole number needed to finish within 10 hours at the same rate.",
  "propProduct",[9,16,14,0],[144,15],"Check whether a team of fourteen supplies enough hours.",
  "The project requires 9 × 16 = 144 staff-hours.",
  "Fourteen people supply only 140 staff-hours in ten hours. Round 14.4 up to 15 people.","ordered");

export const proportionDeck=assemble(course[118],groups,cards,{model:"propSample",seed:[3,6,2,6]},{
  hook:"A shop doubles your order and charges less than twice the price. Can the price per additional item still be constant?",
  objective:"Recognise direct proportion, compare unit prices, read conversion graphs, resize recipes and use a fixed product to share work.",
  success:"I can explain whether a quotient or a product stays fixed, check the units and justify rounding when only whole packs or people are possible.",
  codes:"C1.11 / E1.11 · C1.12 / E1.12 · C2.9 / E2.9",
  homework:"Design two pack offers for the same product. Find an order size where a lower unit price leads to greater total spending. Then plan a 120 person-hour task with two teams that start at different times and verify your total.",
  examples,notes:[
    ["Direct proportion","A fixed rate with no initial charge gives a constant output per unit and a straight graph through zero."],
    ["Unit prices","Compare prices for the same quantity. For a whole-pack purchase round pack counts up before comparing final costs."],
    ["Conversion","Multiply in the forward direction and divide in the reverse direction. Label the units on each axis."],
    ["Recipe","Use target servings divided by original servings. Check that every ingredient is available in the required amount."],
    ["Fixed work","Team size times duration stays fixed for a divisible job at equal individual rates. Subtract work completed before a team change."]
  ]
});
