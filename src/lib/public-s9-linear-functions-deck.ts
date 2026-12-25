import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-inputs-and-rules";

const pairs="s9ExactPairs",rate="s8RateTrace",line="s8ThroughOne";
const budget=(a:number,b:number,c:number,x=1)=>[x,a,b,c,0,0];
section("One line, two forms",reader,16,[1,2,4,5,7,8,9,10],
  "A rule of the form ~y=mx+c~ gives the rate of change m and the output c at zero. A fixed total can give ~ax+by=d~. To see y as a function of x, isolate by and divide every term by the non-zero coefficient b.",
  ["Convert a total","From ~3x+2y=24~, subtract 3x and divide by 2 to obtain ~y=12-1.5x~. If x increases by 2, y decreases by 3. The total stays at 24."]);
ask("Read the fixed amount","A service charges ~y=7x+16~ dollars for x hours. How many dollars are independent of the time used?",rate,[7,16,2,0,0],16,
  "Set the input to zero.","7 × 0 + 16 = 16.","The fixed charge is 16 dollars.");
ask("Use the rate","A delivery charge is ~y=7x+16~ dollars for x km. How much does y increase in dollars when x increases by 3?",rate,[7,16,3,0,0],21,
  "Only the variable part changes.","The rate is 7 dollars per kilometre.","Three extra kilometres add 3 × 7 = 21 dollars.");
ask("Find the intercept","The rule ~y=19-3x~ gives which value of y at the vertical axis?",line,[5,4,-3,0],19,
  "The vertical axis has x = 0.","Compute 19 − 3 × 0.","The intercept is 19.");
ask("Rearrange a total","Make y the subject of ~6x+3y=42~. Give the collected expression on the right.",pairs,budget(6,3,42),"14-2x",
  "Remove the 6x term and then divide.","3y = 42 − 6x.","Divide both terms by 3 to get y = 14 − 2x.","collected");
ask("Interpret the negative coefficient","A packing rule is ~6x+3y=42~. When the number x of large cartons increases by one, how many small cartons must be removed?",pairs,budget(6,3,42,2),2,
  "Exchange equal contributions to the total.","One more large carton uses 6 units.","Two small cartons of 3 units each release those 6 units.");
ask("Clear a fractional coefficient","Which total is equivalent to ~y=12-\\frac{5}{2}x~ for every real x?",pairs,budget(5,2,24),"5x + 2y = 24",
  "Multiply the complete equation by 2.","2y = 24 − 5x.","Adding 5x gives 5x + 2y = 24.",["5x + 2y = 12","5x + 2y = 24","2x + 5y = 24"]);
ask("Test an ordered pair","Which ordered pair satisfies ~5x+2y=24~?",pairs,budget(5,2,24,0),"(2, 7)",
  "Multiply the first coordinate by 5 and the second by 2.","For (2, 7) the contributions are 10 and 14.","Their sum is 24. The other sums are 22 and 25.",["(2, 6)","(2, 7)","(3, 5)"]);
const pets="An animal shelter has x rabbits and y hens. Together the animals have 46 legs. ";
ask("Write a shelter model",pets+"Which equation counts legs?",pairs,budget(4,2,46),"4x + 2y = 46",
  "Count the legs of each species.","Each rabbit contributes four legs and each hen contributes two.","Add the contributions to obtain 4x + 2y = 46.",["x + y = 46","2x + 4y = 46","4x + 2y = 46"]);
ask("Read a feasible point",pets+"If there are 8 rabbits, find the number of hens.",pairs,budget(4,2,46,8),7,
  "Deduct the rabbit legs from 46.","Eight rabbits account for 32 legs.","14 legs remain, giving 14 ÷ 2 = 7 hens.");
ask("Decide a maximum",pets+"What is the greatest possible number of rabbits if at least one hen is present?",pairs,budget(4,2,46,9),11,
  "Reserve at least two legs for a hen.","At most 44 legs are available for rabbits.","11 rabbits and 1 hen use exactly 46 legs.");

section("Equivalent rules and practical limits",reader,15,[11,12,13,14,16,17,18],
  "Multiplying an equation by a non-zero number preserves all its points. A context can impose extra conditions. Check whether a pair represents whole objects, and whether a stated total is an exact requirement or a maximum.",
  ["Check a context","A kit has 18 connectors and uses 4 per large unit and 3 per small unit. The point (2, 10/3) solves ~4x+3y=18~ mathematically, but a fractional unit cannot be built."]);
ask("Same line","Which rule gives exactly the same line as ~4x+6y=60~?",pairs,budget(4,6,60),"2x + 3y = 30",
  "Divide every term by the same number.","The common factor is 2.","Dividing gives 2x + 3y = 30. Doubling confirms equivalence.",["2x + 3y = 60","2x + 3y = 30","4x + 3y = 30"]);
ask("Rearrange with a fraction","Which function gives y for each x on ~4x+6y=60~?",pairs,budget(4,6,60,3),"y = 10 − 2x/3",
  "Isolate the y term.","6y = 60 − 4x.","Dividing by 6 gives y = 10 − 2x/3.",["y = 10 − 4x","y = 10 − 2x/3","y = 60 − 2x/3"]);
ask("Group tickets","A hall issues x packs of 6 tickets and y packs of 9 tickets. Which point represents exactly 72 tickets in whole packs?",pairs,budget(6,9,72),"(6, 4)",
  "Check the total and both coordinates.","6 × 6 + 9 × 4 = 72.","(3, 5) provides only 63 and (7.5, 3) requires half a pack.",["(3, 5)","(7.5, 3)","(6, 4)"]);
ask("An hourly hire","A rowing boat costs 14 dollars to book plus 9 dollars per complete hour. With 75 dollars, what is the maximum whole number of hours affordable?",rate,[9,14,4,1,0],6,
  "The booking charge is paid once.","9x + 14 ≤ 75 leaves 61 dollars for hours.","Six hours cost 68 dollars. Seven cost 77 and are too expensive.");
const stools="A maker uses exactly 51 legs for x three-legged stools and y four-legged stools. ";
ask("Count the legs",stools+"Select the function that gives y in terms of x.",pairs,budget(3,4,51),"y = (51 − 3x)/4",
  "Three-legged stools use 3x legs.","Four-legged stools use the remaining 51 − 3x.","Divide by 4 to count the four-legged stools.",["y = 51 − 3x/4","y = (51 − 3x)/4","y = (51 − 4x)/3"]);
ask("Use a known order",stools+"An order calls for 9 three-legged stools. Find y.",pairs,budget(3,4,51,9),6,
  "Find how many legs remain.","9 × 3 = 27, leaving 24.","24 ÷ 4 = 6 four-legged stools.");
ask("A failed order",stools+"For x = 7, what value of y does the equation predict even though it is impractical?",pairs,budget(3,4,51,7),7.5,
  "Ignore the whole-item restriction for the calculation.","51 − 21 = 30.","30 ÷ 4 gives 7.5. Half a stool cannot fill the order.");
ask("Repair the order",stools+"Find the least x greater than 7 for which y is a non-negative integer.",pairs,budget(3,4,51,7),9,
  "Test the next two integers.","For x = 8 the remaining 27 is not divisible by 4.","For x = 9 the remaining 24 is divisible by 4, so y = 6.");

section("Which combinations work?",reader,23,[19,21,22,23,24,26,28,29,30],
  "Plot non-negative solutions and mark whole-number pairs. State whether zero is allowed. List systematically by changing x in the smallest step that keeps y a whole number. Check the endpoints separately.",
  ["A complete list","Fill 24 seats using only 4-seat and 6-seat tables. From 4x + 6y = 24, adding three small tables replaces two large ones. The complete list is (0, 4), (3, 2) and (6, 0)."]);
const seats="A theatre uses x rows of 8 seats and y rows of 12 seats for exactly 120 seats. ";
ask("Two row sizes",seats+"Which rule counts all the seats?",pairs,budget(8,12,120),"8x + 12y = 120",
  "Multiply each row count by the seats in that row.","The short rows contain 8x seats and the long rows contain 12y.","The sum must be exactly 120.",["12x + 8y = 120","8x + 12y = 120","20(x + y) = 120"]);
ask("A seating function",seats+"Choose the expression equal to y.",pairs,budget(8,12,120,3),"10 − 2x/3",
  "Divide the seat total by 12 after removing 8x.","12y = 120 − 8x.","The function is y = 10 − 2x/3.",["10 − 2x/3","15 − 3x/2","10 − 8x"]);
ask("A request for short rows",seats+"Find y when x = 6.",pairs,budget(8,12,120,6),6,
  "Six short rows have 48 seats.","The remaining 72 must be in long rows.","72 ÷ 12 = 6 long rows.");
ask("List every plan",seats+"How many non-negative whole pairs are possible if either type may be absent?",pairs,budget(8,12,120,0),6,
  "Use the condition that 2x/3 is an integer.","The possible x values are 0, 3, 6, 9, 12 and 15.","Each gives a different non-negative integer y. There are six plans.");
ask("Both types required",seats+"If there must be at least one row of each type, what is the greatest possible value of x?",pairs,budget(8,12,120,10),12,
  "Find the final whole pair before y becomes zero.","Only multiples of 3 can be used for x. The maximum 15 would give y = 0.","The preceding value x = 12 gives y = 2, so both types occur.");
const cafe="A stall sells x small coffees at 3 dollars each and y large coffees at 5 dollars each. Revenue is exactly 90 dollars. ";
ask("Two prices",cafe+"Identify the correct model.",pairs,budget(3,5,90),"3x + 5y = 90",
  "A price multiplies the corresponding number sold.","The two revenue contributions are 3x and 5y.","Add them to obtain 3x + 5y = 90.",["5x + 3y = 90","3x + 5y = 90","3 + 5(x + y) = 90"]);
ask("One size only",cafe+"If there were no small coffees, find the number of large coffees.",pairs,budget(3,5,90,0),18,
  "Take x = 0.","5y = 90.","The vertical intercept gives y = 18.");
ask("A sales record",cafe+"The cashier records 15 small coffees. Find the number of large coffees.",pairs,budget(3,5,90,15),9,
  "Calculate the small-coffee revenue first.","It is 45 dollars. The remaining revenue is also 45 dollars.","9 large coffees account for the other 45 dollars.");
ask("Check a receipt",cafe+"A receipt lists 17 small coffees. How many dollars of revenue are left for large coffees, and can that revenue come from whole large coffees? Choose the correct pair.",pairs,budget(3,5,90,17),"39 dollars, impossible",
  "Subtract 17 × 3 from 90.","The remainder is 39 dollars.","39 is not divisible by 5. A fractional number of drinks would be needed.",["39 dollars, possible","39 dollars, impossible","41 dollars, impossible"]);
ask("Exchange without loss",cafe+"If sales of small coffees increase by 5 while the total revenue stays fixed, by how many must large-coffee sales decrease?",pairs,budget(3,5,90,10),3,
  "Balance the added revenue.","Five small coffees add 15 dollars.","Three large coffees remove the same 15 dollars.");
ask("More large than small",cafe+"How many whole-number pairs have y greater than x if zero sales of either type are permitted?",pairs,budget(3,5,90,0),3,
  "Move from x = 0 in steps of 5.","The pairs begin (0, 18), (5, 15), (10, 12), (15, 9).","The first three qualify. As x rises, y falls, so no later pair works.");
ask("Fill every vehicle","Exactly 84 passengers use x cars seating 4 and y vans seating 10. Every vehicle is full. Use at least one of each. Find the pair with the fewest vehicles, giving x then y.",pairs,budget(4,10,84,1),[1,8],
  "Use as many full vans as possible.","Eight vans carry 80 passengers, leaving 4 for one car.","Nine vehicles suffice. Eight vehicles could carry at most 80, so (1, 8) is optimal.","ordered");

section("Exit check",reader,6,[31,32,33],
  "Write a rule, interpret a point and justify which inputs make sense.");
ask("Exit · A new subject","For ~8x+4y=52~, make y the subject. Give the collected expression on the right.",pairs,budget(8,4,52),"13-2x",
  "Remove 8x first.","4y = 52 − 8x.","Divide every term by 4, giving y = 13 − 2x.","collected");
ask("Exit · A distance charge","A taxi charges 6 dollars plus 3 dollars for each kilometre travelled. Find the total in dollars for 8 km.",rate,[3,6,8,0,0],30,
  "The base fee is paid once.","8 × 3 = 24.","Adding 6 gives 30 dollars.");
ask("Exit · Whole trays","Exactly 68 seedlings are shared between x full trays of 6 and y full trays of 8. Find the smallest non-negative x that works.",pairs,budget(6,8,68,0),2,
  "Test x values from zero upwards.","68 and 62 are not divisible by 8.","For x = 2 the remainder is 56, allowing seven trays of 8.");

export const pairs9Deck=assemble(lowerLessons[229],groups,cards,{model:pairs,seed:budget(4,10,84,1)},{
  hook:"Why can a point lie on the correct line yet describe an order that no one can make?",
  objective:"Represent situations by linear functions in two variables, move between forms and test feasible combinations.",
  success:"I can interpret a rate and intercept, write a total as a linear equation and justify a complete list of whole-number pairs.",
  codes:"9As.04",
  homework:"Plan 96 places using rows of 6 and rows of 10. Write the total in two forms, list all whole-number pairs and justify which plan uses the fewest rows when both sizes are required.",
  examples,notes:[
    ["Rate","In y = mx + c, increasing x by one changes y by m."],
    ["Intercept","At x = 0 the value is c."],
    ["Total","The separate contributions add to the fixed total."],
    ["Rearrange","Divide every term by the same non-zero coefficient."],
    ["Feasible","A whole-item problem needs non-negative integers and any extra stated conditions."]
  ]
});
