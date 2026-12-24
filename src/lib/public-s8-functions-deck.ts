import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-linear-functions",graphs="lower-0862-s8-straight-lines";

section("Getting started · from words to points",reader,7,[1,2,4,6,7],"Identify the starting amount and the change per unit. Match inputs and outputs to the two coordinates of a point.",
  ["A growing trail","A path is 3 m long. A team adds 4 m each day. After ~x~ days the length is ~4x+3~ m. After two days the point on the graph is ~(2,11)~."]);
const trace="s8RateTrace",work="s8CompleteUnits",drain="s8DrainRule",step="s8StepBorder",point="s8ThroughOne",prices="s8Fees";
ask("Two kinds of charge","A ticket machine charges 5 credits for a card and 3 credits per ride. Give the fixed charge first and the rate per ride second.",trace,[3,5,2,1,0],[5,3],
  "Only one part repeats.","The card costs 5 once.","Each additional ride costs another 3 credits.","ordered");
ask("Packs and singles","A shelf holds x packs of eight cards and six loose cards. Write an expression for the total number of cards.",trace,[8,6,3,1,1],"8x+6",
  "Separate the full packs from the loose cards.","The packs contain ~8x~ cards.","Adding the loose cards gives ~8x+6~.","expression");
ask("A changing balance","A gift card starts with 35 credits. Each game uses 4. Enter the balance after x games as an expression in x, while there is enough credit.","s8LinearMachine",[-4,1,35,3,1,0],"35-4x",
  "The total spent rises with the number of games.","The games use ~4x~ credits.","Subtract from the original balance to obtain ~35-4x~.","expression");
ask("Read in order","On ~y=2x+7~, find the coordinates of the point at ~x=4~. Give x first.",trace,[2,7,4,0,1],[4,15],
  "Keep the input as the first coordinate.","Substitution gives ~y=2(4)+7=15~.","The point is ~(4,15)~.","ordered");
ask("Missing coordinate","The point ~(x,26)~ belongs to ~y=5x+1~. What is x?",trace,[5,1,5,0,1],5,
  "Start from the second coordinate.","Subtract 1 from 26 to get 25.","Dividing by five gives ~x=5~.");
ask("Two lines meet","One walker is 4 km along a route and walks at 2 km per hour. Another starts at the beginning at the same time and walks at 4 km per hour in the same direction. What does the crossing of the distance-along-route graphs mean?","s8RoadPair",[2,4,4,0,2],"Same place at the same time",
  "The graphs have time on the common horizontal axis.","Equal heights at a shared time mean equal distances along the same route.","Both are 8 km from the start after 2 hours. Their speeds are different.",["Same speed","Same place at the same time","Both stop walking"]);
ask("When and where?","A cyclist starts at the beginning of a trail at 9 km per hour. Another starts at the same time 6 km ahead at 6 km per hour in the same direction. Give their meeting time in hours and distance in km from the start.","s8RoadPair",[9,0,6,6,2],[2,18],
  "Find how many kilometres the faster cyclist gains each hour.","The gap closes by ~9-6=3~ km per hour, so they meet after ~6/3=2~ hours.","Both have reached the 18 km point since ~9(2)=6+6(2)~.","ordered");

section("A rule has two parts",reader,6,[8,10,11,12],"Record the fixed part once. Multiply only the rate by the input. Explain the meaning and units of each coordinate.",
  ["Studio hire","A studio costs 15 credits to book plus 8 per hour. For ~x~ hours the cost is ~8x+15~. The point ~(3,39)~ describes three hours for 39 credits."]);
ask("Follow a coordinate","A graph shows minutes on the horizontal axis and cost in credits on the vertical axis. What does the point ~(7,31)~ mean?",trace,[4,3,7,0,1],"7 minutes cost 31 credits",
  "Read the horizontal axis first.","The first coordinate is the input of seven minutes.","The second coordinate shows the cost of 31 credits.",["31 minutes cost 7 credits","7 minutes cost 31 credits","Each minute costs 31 credits"]);
const bus="A shuttle costs 16 credits to reserve and another 5 per passenger. ";
ask("Find the two parts",bus+"For six passengers give the passenger charge alone and the total cost.",trace,[5,16,6,1,1],[30,46],
  "Multiply only the per-passenger fee.","Six passengers cost ~6\\times5=30~ credits.","Add the fixed charge once to obtain 46 credits.","ordered");
ask("Two bookings",bus+"Give the total costs for three and four passengers respectively.",trace,[5,16,3,1,0],[31,36],
  "Work out one booking before changing the passenger count.","Three passengers cost ~16+15=31~.","The next passenger adds 5, making 36 credits.","ordered");
ask("Two points reveal a fee","Two shuttle quotes are 26 credits for two passengers and 51 for seven. Assume a fixed fee and constant charge per passenger. Give the rate and then the fixed fee.",trace,[5,16,7,1,1],[5,16],
  "The difference in costs pays for five more places.","~(51-26)/(7-2)=5~ per passenger.","Remove two fares from 26 to find ~26-10=16~ credits.","ordered");
ask("A general booking",bus+"Enter the total cost for x passengers as an expression in x.",trace,[5,16,4,1,0],"5x+16",
  "Separate the repeated fare.","A group of x pays ~5x~ for passengers.","Add the reservation once to get ~5x+16~.","expression");

section("Build a function from its story",reader,10,[13,16,18,20,22,24,26,28],"Try inputs zero and one, build a short table and write the rule. Explain whether the inputs can include fractions.",
  ["The first entry is special","Three cartons hold 31 jars. Four hold 40 including the same display jars. The rate is 9 per carton and the display contains ~31-3(9)=4~ jars. The rule is ~9x+4~."]);
const press="A press warms up for 7 minutes and then takes 4 minutes to finish each poster in turn. ";
ask("Finish times",press+"Give the elapsed times to finish poster 1 and poster 4, in minutes.",work,[7,4,23],[11,23],
  "Pay the warm-up time once.","The first poster is ready at ~7+4=11~ minutes.","The fourth is ready at ~7+16=23~ minutes.","ordered");
ask("Read a production table",press+"Two table entries have outputs 27 and 39 minutes. Give their inputs in finished posters.",work,[7,4,27],[5,8],
  "Remove seven minutes before dividing.","~(27-7)/4=5~.","~(39-7)/4=8~.","ordered");
ask("Only complete items",press+"After 45 minutes give the number completed and the minutes spent on the next poster.",work,[7,4,45],[9,2],
  "First find the useful time.","There are ~45-7=38~ minutes of printing. Nine posters take 36 minutes.","The last 2 minutes belong to the tenth poster, still unfinished.","ordered");
ask("Press rule",press+"Enter the minutes needed to finish x posters, including warm-up.",trace,[4,7,5,1,0],"4x+7",
  "Keep warm-up separate.","Printing x posters takes ~4x~ minutes.","The total is ~4x+7~ minutes.","expression");
const rope="A spool has 11 m of rope on it. A machine winds on another 6 m each minute at a steady rate. ";
ask("Wind the spool",rope+"Give the total lengths after 2 and 5 minutes, in metres.",trace,[6,11,2,0,0],[23,41],
  "Include the existing 11 m.","~11+2(6)=23~ m.","~11+5(6)=41~ m.","ordered");
ask("Half minutes count",rope+"Give the additional length and the total length after 90 seconds in metres.",trace,[6,11,1.5,0,1],[9,20],
  "Convert seconds to minutes.","90 seconds is 1.5 minutes, so the gain is ~6(1.5)=9~ m.","The spool now holds ~11+9=20~ m.","ordered");
ask("A point on a continuous line",rope+"After how many minutes is the length 38 m? Give the point in time, length order.",trace,[6,11,4.5,0,1],[4.5,38],
  "The machine must add 27 m.","~27/6=4.5~ minutes.","The point is ~(4.5,38)~. Fractions of a minute are possible.","ordered");
ask("Winding rule",rope+"Enter the total length in metres after x minutes.",trace,[6,11,3,0,1],"6x+11",
  "At zero minutes some rope is already present.","Every minute contributes 6 m, adding ~6x~.","Together the length is ~6x+11~ m.","expression");
const seats="A hall has a fixed front bench for 12 people. Each extra row seats 14. ";
ask("Seats in the hall",seats+"Give the capacity with zero and then with eight extra rows.",trace,[14,12,8,1,0],[12,124],
  "Zero extra rows leaves the bench.","The bench alone seats 12.","Adding eight rows gives ~12+8(14)=124~ seats.","ordered");
ask("Make enough room",seats+"Give the fewest extra rows for 100 visitors and the resulting number of spare seats.",trace,[14,12,6,1,1],[7,10],
  "Try the whole row counts either side of the target.","Six rows seat ~12+84=96~. A seventh is needed.","Seven rows seat 110, leaving 10 spaces.","ordered");
ask("Two entries in a table",seats+"Capacities of 54 and 82 are recorded. How many extra rows does each use?",trace,[14,12,3,1,0],[3,5],
  "Subtract the bench seats from each capacity.","~(54-12)/14=3~ rows.","~(82-12)/14=5~ rows.","ordered");
ask("A seating rule",seats+"Give capacity as an expression in the number x of extra rows.",trace,[14,12,5,1,0],"14x+12",
  "Each complete extra row has 14 seats.","The extra rows contain ~14x~ seats.","Include the bench for ~14x+12~.","expression");
const lab="A laboratory starts with 135 litres of water. Each one-minute test drains 9 litres steadily. ";
ask("Two test runs",lab+"Give the volumes left after 3 tests and after 10 tests, in litres.",drain,[135,9,3,0],[108,45],
  "Remove the volume used for each run.","After three tests ~135-27=108~ L remain.","After ten tests ~135-90=45~ L remain.","ordered");
ask("Return to an earlier reading",lab+"How many tests have been carried out when 90 L remain and when 18 L remain?",drain,[135,9,5,0],[5,13],
  "The difference from 135 is the amount used.","~(135-90)/9=5~.","~(135-18)/9=13~.","ordered");
ask("A practical end",lab+"Give the greatest number of complete tests and the amount left at that point.",drain,[135,9,15,0],[15,0],
  "The stock cannot go below zero.","~135/9=15~ tests are possible.","All ~15(9)=135~ L are used. The balance is 0 L.","ordered");
ask("A decreasing rule",lab+"Enter the volume remaining in L after x tests while stock lasts.",drain,[135,9,6,0],"135-9x",
  "Subtract the total volume used.","The tests use ~9x~ L.","The volume remaining is ~135-9x~ L for whole x from 0 through 15.","expression");

section("Work backwards and choose a plan",reader,10,[29,30,32,34,35,37,38,40,42],"Undo the fixed change before dividing by the rate. Compare two rules at the same input. If a boundary lies between two whole inputs, test both.",
  ["A budget limit","Delivery costs 9 credits and each folder costs 5 credits. With 50 credits, the amount for folders is 41. Eight folders cost 40 plus delivery, but nine cost 45 plus delivery. The limit is eight."]);
const kayak="A kayak costs 18 credits to book plus 8 per full hour. Only whole hours are sold. ";
ask("Known bills",kayak+"Two bills are 50 and 90 credits. Give the two hire times in hours.",trace,[8,18,4,1,1],[4,9],
  "Compare each bill with the fixed booking cost.","~(50-18)/8=4~.","~(90-18)/8=9~.","ordered");
ask("Hire rule",kayak+"Enter the bill for x hours as an expression.",trace,[8,18,6,1,0],"8x+18",
  "The booking charge does not depend on time.","The hire charge is ~8x~.","The total is ~8x+18~.","expression");
ask("A spending limit",kayak+"With 65 credits give the greatest number of hours and the money left over.",trace,[8,18,5,1,0],[5,7],
  "Only 47 credits can pay for the hourly part.","Five hours cost ~18+40=58~ credits. Six would cost 66.","The five-hour booking leaves ~65-58=7~ credits.","ordered");
ask("A doubtful receipt",kayak+"Which bill is possible?",trace,[8,18,7,1,0],"74 credits",
  "Subtract 18. The result must be a multiple of eight.","The hourly parts would be 52, 56 and 60.","Only 56 is divisible by eight. Seven hours cost 74 credits.",["70 credits","74 credits","78 credits"]);
ask("A change of units","A workshop needs 6 minutes to set up and then 7 minutes per assembled clock. How many complete clocks are ready in 1 hour 20 minutes?",work,[6,7,80],10,
  "Convert the full allowance into minutes.","There are ~80-6=74~ minutes for assembly.","~74=10(7)+4~. Ten clocks are complete.");
ask("Time to assemble","Allow 6 minutes for setup and then 7 minutes per clock. Write the total minutes for x complete clocks.",work,[6,7,41],"7x+6",
  "Find all the time spent assembling.","That part takes ~7x~ minutes.","Adding setup gives ~7x+6~.","expression");
const two="A charges 13 credits per badge. B charges 36 credits for setup plus 9 per badge. ";
ask("A small order",two+"Give the charges for six badges in A, B order.",prices,[13,0,9,36,6],[78,90],
  "Use the same number of badges.","~13(6)=78~.","~36+9(6)=90~. A is cheaper.","ordered");
ask("Find the tie",two+"Give the order size and payment when the two quotes are equal.",prices,[13,0,9,36,8],[9,117],
  "The difference per badge is 4 credits.","The difference covers setup after ~36/4=9~ badges.","Each charges ~13(9)=117~ credits.","ordered");
ask("First strictly better quote",two+"What is the smallest order for which B is cheaper, and how much does B then save?",prices,[13,0,9,36,10],[10,4],
  "At nine badges the plans tie.","At ten, A costs 130 while B costs ~36+90=126~.","The first saving is 4 credits on ten badges.","ordered");
ask("Write the second rule",two+"Express B’s payment for x badges.",prices,[13,0,9,36,11],"9x+36",
  "Look only at supplier B.","Each badge contributes 9 to the bill.","Add 36 once to get ~9x+36~.","expression");
const hire="A cart rents for 7 credits per hour at A. B charges a fee of 13 and 5 credits per hour. ";
ask("Beside the boundary",hire+"Give both quotes for six hours in A, B order.",prices,[7,0,5,13,6],[42,43],
  "Keep the 13 separate.","A costs ~7(6)=42~.","B costs ~13+5(6)=43~.","ordered");
ask("Check the next whole input",hire+"Give both quotes at seven hours in the same order.",prices,[7,0,5,13,7],[49,48],
  "One quote rises by seven and the other by five.","A costs ~7(7)=49~.","B costs ~13+5(7)=48~. The cheaper company has changed.","ordered");
ask("Compare by subtraction",hire+"Enter A’s charge minus B’s charge for x hours.",prices,[7,0,5,13,7],"2x-13",
  "Subtract both terms of B.","~7x-(5x+13)=7x-5x-13~.","The difference is ~2x-13~. A negative value favours A.","expression");
ask("A fractional tie",hire+"Allow part hours at proportional rates. Give the tie time and the common payment.",trace,[5,13,6.5,0,1],[6.5,45.5],
  "The difference between the rates is 2.","B recovers its fee after ~13/2=6.5~ hours.","A and B both charge ~7(6.5)=45.5~ credits.","ordered");

section("Trace the graph and stop at a limit",graphs,7,[43,45,47,48],"Use equal time steps. Decide whether a line represents every intermediate value and identify where the real situation ends.",
  ["A collector fills a jar","A jar holds 12 g and gains 3 g each second. Its graph starts at ~(0,12)~ and reaches ~(4,24)~. If it holds only 30 g, the same rule ends at six seconds."]);
const reel="A winding drum holds 22 m of cable and gains 3 m per second. Its capacity is 70 m. ";
ask("The vertical axis",reel+"Give the coordinates of the starting point as seconds, metres.",trace,[3,22,0,0,1],[0,22],
  "Time starts at zero.","Before winding, the drum already holds 22 m.","The first point is ~(0,22)~.","ordered");
ask("Follow the guides",reel+"Give the lengths in metres at 6 seconds and at 11 seconds.",trace,[3,22,6,0,1],[40,55],
  "Use ~y=3x+22~.","At six seconds the length is ~18+22=40~.","At eleven seconds the length is ~33+22=55~.","ordered");
ask("Read from the vertical axis",reel+"Give the times when the drum holds 37 m and 61 m, in seconds.",trace,[3,22,5,0,1],[5,13],
  "Remove the existing cable.","Gaining ~37-22=15~ m takes five seconds.","Gaining ~61-22=39~ m takes thirteen seconds.","ordered");
ask("Find the endpoint",reel+"Give the coordinates of the last point while winding, in seconds and metres.",trace,[3,22,16,0,1],[16,70],
  "Find the spare capacity.","There is room for ~70-22=48~ m.","That takes 16 seconds. The final point is ~(16,70)~.","ordered");
ask("A choice of graph",reel+"Can the graph include the point ~(3.5,32.5)~?",trace,[3,22,3.5,0,1],"Yes, the length changes continuously",
  "Check the rule and whether the time is allowed.","~3(3.5)+22=32.5~ m, below capacity.","Half seconds make sense here. The point lies on the segment.",["No, time must be whole","Yes, the length changes continuously","No, this exceeds capacity"]);
ask("A tank has an endpoint","A tank starts with 126 L and drains at 12 L per minute. Give the time to empty and the amount of water actually left after 12 minutes.",drain,[126,12,12,1],[10.5,0],
  "The equation cannot describe negative water.","~126/12=10.5~ minutes to empty.","After that, the amount stays at 0 L even though the extended formula would give ~-18~.","ordered");

section("Find a rule and its limits",reader,8,[49,50,52,54,55],"Find the parts that stay constant and the parts that vary. Test a formula with a value at a boundary.",
  ["A border with a notch","Removing a square of side 3 cm from one corner of a rectangle removes two 3 cm edges and creates two new 3 cm edges. The area decreases, but the perimeter remains the same."]);
const outline="A rectangle has width ~2x+4~ cm and height ~x+2~ cm. A square of side x cm is removed from its top right corner. ";
ask("Follow the outline",outline+"For ~x=5~, what is the perimeter of the remaining shape in cm?",step,[5,4,2,0],42,
  "Restore the corner in the model.","Two removed 5 cm edges are replaced by two edges of the same lengths.","The full rectangle is 14 by 7, so the border is ~2(14+7)=42~ cm.");
ask("A general perimeter",outline+"Give the perimeter in centimetres as an expression in x.",step,[3,4,2,0],"6x+12",
  "The replacement lengths cancel those taken away.","Use the original perimeter ~2(2x+4)+2(x+2)~.","Collect terms to get ~6x+12~.","expression");
const pipe="A pool contains 240 L and loses 15 L per minute until empty. ";
ask("Read two volumes",pipe+"Give the volumes in litres after 3 and 12 minutes.",drain,[240,15,3,0],[195,60],
  "The volume falls by 15 for each minute.","~240-15(3)=195~.","~240-15(12)=60~.","ordered");
ask("Two target readings",pipe+"When are there 150 L left and when are there 30 L left? Give times in minutes.",drain,[240,15,6,0],[6,14],
  "Find how much has been drained.","Losing ~240-150=90~ L takes six minutes.","Losing ~240-30=210~ L takes fourteen minutes.","ordered");
ask("A fraction of a minute",pipe+"After 7.5 minutes, give the amount drained and the volume remaining in litres.",drain,[240,15,7.5,0],[112.5,127.5],
  "Each half minute drains 7.5 L.","~15(7.5)=112.5~ L have gone.","~240-112.5=127.5~ L remain.","ordered");
ask("The last valid time",pipe+"Give the time in minutes when empty and the algebraic value of ~240-15x~ at 18 minutes.",drain,[240,15,18,1],[16,-30],
  "Test the extended line separately from the real tank.","The water lasts ~240/15=16~ minutes.","The equation gives ~240-270=-30~ at 18 minutes. The pool is actually empty.","ordered");
ask("An equation with a limit",pipe+"For ~0\\le x\\le16~, enter the volume in litres after x minutes.",drain,[240,15,8,0],"240-15x",
  "Use the initial volume and a negative rate.","The amount that leaves is ~15x~ L.","The volume is ~240-15x~ L on the given interval.","expression");

section("Can one point identify the function?",graphs,7,[56,57,59,61,63],"Keep one point fixed and vary the rate. Test another input to distinguish the rules. Interpret the fixed part of the rule in words.",
  ["One reading permits many stories","Both ~y=2x+3~ and ~y=4x-1~ give 7 for input 2. At input zero the outputs are 3 and ~-1~. A second distinct input can distinguish these two rules."]);
ask("Find a matching rule","Which of the following rules passes through ~(2,5)~?",point,[2,5,3,0],"y = 3x − 1",
  "Test x equal to two.","The outputs of the three rules are 7, 5 and 4 respectively.","Only ~3(2)-1=5~.",["y = 3x + 1","y = 3x − 1","y = 2x"]);
ask("Select every possible rule","Which rules contain the point ~(3,4)~? Select all that apply.",point,[3,4,1,0],"y = x + 1|y = 2x − 2|y = 7 − x",
  "Test each rule with the same input.","~3+1=4~, ~2(3)-2=4~ and ~7-3=4~.","The other rule gives ~3+2=5~. One point does not fix a unique rate.",["y = x + 1","y = 2x − 2","y = x + 2","y = 7 − x"]);
ask("A known rate","A line through ~(3,4)~ has rate of change ~-2~. What is its output at zero?",point,[3,4,-2,0],10,
  "Reverse three steps, each falling by two.","From zero to three the output falls by six.","It must start at ~4+6=10~.");
ask("A second reading","The rules ~y=x+1~, ~y=2x-2~ and ~y=7-x~ all pass through ~(3,4)~. Which also passes through ~(1,6)~?",point,[3,4,-1,1],"y = 7 − x",
  "Try the second input.","At one, the three outputs are 2, 0 and 6.","Only ~7-x~ fits both readings.",["y = x + 1","y = 2x − 2","y = 7 − x"]);
ask("Describe a formula","The running time for x cycles is ~y=12x+5~ minutes. Give the setup time and then the time per cycle.",trace,[12,5,3,1,0],[5,12],
  "Which part remains when x is zero?","At zero cycles the formula gives 5 minutes.","Each further cycle adds 12 minutes.","ordered");
ask("From a rule to a story","Which story is represented by ~y=6x+10~?",trace,[6,10,4,1,1],"Start with 10, add 6 for each item",
  "Read the value at zero before finding the rate.","An input of zero gives 10.","Increasing x by one adds six to the total.",["Start with 6, add 10 for each item","Start with 10, add 6 for each item","Add 10 to the number of items, then multiply by 6"]);
ask("Test a claim","A classmate writes ~y=5(x+2)~ for a booking costing 5 credits per person with a single fee of 2. For four people, how many credits too large is the prediction?",trace,[5,2,4,1,1],8,
  "Compare the two fixed amounts.","The prediction is 30 and the correct payment is ~20+2=22~.","The extra ~30-22=8~ comes from multiplying the fee by five.");
ask("Explain the evidence","Two different straight-line rules give 5 when x is 4. Which observation would distinguish them?","s8ThroughOne",[4,5,1,0],"Compare outputs for a different input",
  "Two distinct straight lines that meet can share only one point.","Repeating input 4 will give the same reading again.","A new input gives a second point. Only one of these lines can pass through both.",["Repeat the reading at 4","Compare outputs for a different input","Write the first point in a table"]);

section("Exit · interpret the terms",reader,5,[64,65,66],"Write a rule, interpret a time limit and check a second point.");
ask("Exit · equipment hire","Equipment rental costs 21 credits plus 6 for each hour. Give the charge for x hours as an expression in x.",trace,[6,21,5,0,1],"6x+21",
  "Use the hourly rate as the multiplier.","The hourly part is ~6x~.","Add the single fee to get ~6x+21~.","expression");
ask("Exit · finished items","A cutter needs 9 minutes of setup, then 8 minutes per part. In 70 minutes, how many parts are complete and how many minutes have been used on the next?",work,[9,8,70],[7,5],
  "Subtract setup first.","~70-9=61~ minutes remain. Seven parts take 56 minutes.","There are ~61-56=5~ minutes on the next part.","ordered");
ask("Exit · two readings","A straight line through ~(1,4)~ rises by three for every step right. Give the output at zero and then at five.",point,[1,4,3,5],[1,16],
  "Go back one step to find the start.","~4-3=1~.","The rule ~y=3x+1~ gives 16 when x is five.","ordered");

export const contextFunctions8Deck=assemble(lowerLessons[137],groups,cards,{model:trace,seed:[5,16,3,1,1]},{
  hook:"Two shops quote the same price for nine badges. What could happen if you ordered ten instead?",
  objective:"Represent real situations by straight-line rules. Move between words, tables, coordinates and expressions, and decide where a rule is valid.",
  success:"I can explain a rate and a starting value with units, find allowed inputs, and test whether two rules agree at more than one point.",
  codes:"8As.04 · 8As.05 · 8As.07 · TWM.05",
  homework:"Design a production line with setup time and a time per item. Write the rule and show three table entries. Give a deadline that leaves one part half finished. Explain the inputs that are possible, then compare a second production line.",
  examples,notes:[
    ["Starting amount","In ~y=mx+c~, the fixed amount c is the output at zero when zero is allowed."],
    ["Rate","Increasing the input by one changes the output by m. State the units."],
    ["Work backwards","Remove the fixed part and divide by the non-zero rate."],
    ["Allowed values","Check for whole items, part units and practical limits."],
    ["Evidence","Many lines pass through one point. Two points at distinct inputs fix one straight-line rule."]
  ]
});
