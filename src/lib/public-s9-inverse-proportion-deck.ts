import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-ratio-models";

const job="s9FixedJob",deadline="s9Deadline";
const plan=(x:number,t:number,n:number,m=1)=>[x,t,n,m,0];
section("Test the product",reader,14,[1,2,3,4,5],
  "Positive quantities x and y are inversely proportional when xy is constant. Multiply one quantity by a factor and divide the other by that factor. Check the product before assuming that every falling relationship is inverse.",
  ["One parcel order","Four equal machines take 18 minutes. The fixed job uses 72 machine-minutes. Nine machines at the same individual rate take 72 ÷ 9 = 8 minutes, assuming the work divides freely."]);
ask("Stretch a rectangle","A fixed area is represented by a rectangle of width 6 and height 14. What height is needed if its width becomes 12?",job,plan(6,14,12),7,
  "Keep width times height unchanged.","The area is 6 × 14 = 84 square units.","The new height is 84 ÷ 12 = 7 units.");
ask("Calculate the constant","For inversely proportional x and y, x = 8 when y = 15. Find k in y = k/x.",job,plan(8,15,10),120,
  "Multiply both sides by x.","Then k = xy.","The fixed product is 8 × 15 = 120.");
ask("A falling sequence","A table gives (2, 18), (3, 12) and (5, 8). Is y inversely proportional to x throughout?",job,plan(2,18,5),"No",
  "Test all three products.","The first two products are 36. The third is 40.","The values fall, but the product changes. With inverse proportion the third y would be 7.2.",["Yes","No"]);
ask("Use the reciprocal factor","A fixed task takes 18 hours at 10 units per hour. How many hours does it take at 24 units per hour?",job,plan(10,18,24),7.5,
  "Calculate the total number of units.","The job contains 10 × 18 = 180 units.","It takes 180 ÷ 24 = 7.5 hours.");
ask("Solve for the input","When x = 9, y = 28 and xy is fixed. Find x when y = 12.",job,plan(28,9,12),21,
  "In the model take y as the width and x as the height.","The product is 9 × 28 = 252.","The required input is 252 ÷ 12 = 21.");
section("Keep the work fixed",reader,16,[6,7,8,9,10,11],
  "Treat the work as equal worker-hours or machine-hours. Assume equal constant rates, divisible work, unchanged hours per shift and no delays. If the job changes, update the product first.",
  ["Double change","Five people take 12 hours for one room. Two identical rooms require 120 worker-hours. A team of eight takes 120 ÷ 8 = 15 hours for both rooms."]);
ask("Team A · workload","Six volunteers sort a collection in 14 hours at equal rates. How many volunteer-hours of work are involved?",job,plan(6,14,6),84,
  "Each volunteer contributes 14 hours.","There are six contributions.","The total workload is 6 × 14 = 84 volunteer-hours.");
ask("Team A · increase staffing","Six volunteers take 14 hours. At the same individual rate, how many hours will seven volunteers need for the same work?",job,plan(6,14,7),12,
  "Share the fixed workload among seven.","The task needs 84 volunteer-hours.","Each person works for 84 ÷ 7 = 12 hours.");
ask("Team A · finish sooner","A job takes 6 volunteers 14 hours. How many volunteers in total are needed to complete it in exactly 4 hours?",job,plan(6,14,4),21,
  "In the model use the required hours as the new width. The other factor gives the team size.","The work is 84 volunteer-hours.","Divide 84 by 4 to get 21 volunteers.");
ask("Team B · fewer machines","Twelve machines fill an order in 5 hours. Four machines are unavailable. How many hours do the remaining machines need for that order?",job,plan(12,5,8),7.5,
  "Use the eight machines that remain.","The work is 12 × 5 = 60 machine-hours.","Eight machines need 60 ÷ 8 = 7.5 hours.");
ask("Team B · larger order","Twelve machines take 5 hours for a batch. How many hours will 15 identical machines take for three such batches?",job,plan(12,5,15,3),12,
  "Triple the workload before changing the machine count.","Three batches require 3 × 12 × 5 = 180 machine-hours.","The time is 180 ÷ 15 = 12 hours.");
ask("Team B · challenge the model","A fixed 2-hour safety check follows 10 hours of divisible work by 4 machines. At double the machine count the check still takes 2 hours. How many hours does the full process take?",job,plan(4,10,8),7,
  "Only the divisible stage has a constant machine-time product.","The work stage takes 40 ÷ 8 = 5 hours.","Add 2 hours for the check. The total is 7 hours, more than half the original 12.");

section("Journeys, tanks and deadlines",reader,22,[12,13,14,15,16,17,18],
  "For a fixed distance use speed × time. For a fixed volume use flow rate × time. In a staffing problem check the minimum whole number by testing one fewer worker. Distinguish finishing by a time from finishing strictly before it.",
  ["Exactly on the boundary","A job needs 72 worker-days. To finish within 9 days, 8 workers suffice. To finish in less than 9 days, 8 are too few. With 9 workers the job takes exactly 8 days."]);
ask("Change the speed","A train covers a route in 4 hours at an average 72 km/h. How long in hours will the same distance take at 96 km/h?",job,plan(72,4,96),3,
  "Keep the distance fixed.","The route is 72 × 4 = 288 km.","The new time is 288 ÷ 96 = 3 hours.");
ask("Critique the shortcut","A cyclist says a 25% increase in constant speed cuts journey time by 25% over the same distance. What is the actual percentage reduction?",job,plan(20,5,25),20,
  "The multiplier for speed is 1.25. Find its reciprocal.","Time becomes 1/1.25 = 0.8 of the original time.","The reduction is 1 − 0.8 = 0.2, or 20%.");
ask("Time in minutes","A journey takes 80 minutes at 45 km/h. At a constant 60 km/h on the same route, how many minutes are needed?",job,plan(45,80,60),60,
  "Both times will be in minutes, so use the speed ratio.","The speed multiplier is 60/45 = 4/3.","Multiply 80 by 3/4 to get 60 minutes. The distance is 60 km.");
ask("Fill the tank","A tank takes 35 minutes to fill at 12 litres per minute. How many minutes will it take at 20 litres per minute?",job,plan(12,35,20),21,
  "Keep the tank volume unchanged.","Its volume is 12 × 35 = 420 litres.","The time at the new rate is 420 ÷ 20 = 21 minutes.");
ask("Open both taps","One tap delivers 12 litres per minute and fills the tank in 35 minutes. Open a second tap delivering 18 litres per minute as well. How many minutes will both take from empty?",job,plan(12,35,30),14,
  "Add the rates, assuming constant independent flows.","Together they supply 30 litres per minute to the 420 litre tank.","The time is 420 ÷ 30 = 14 minutes.");
ask("Paint the crossing","Eight painters finish 240 m of uniform railing in 6 days. Find the least number of equally productive painters who can finish 600 m by the end of day 10.",deadline,[8,6,240,600,10,0,0],12,
  "Scale the work by length before dividing by the time limit.","The longer rail requires 8 × 6 × 600/240 = 120 painter-days.","Twelve painters take 10 days. Eleven give only 110 painter-days by the deadline.");
ask("Beat the closure","Eight painters finish 240 m of railing in 6 days. For 600 m of similar railing, how many painters are needed at minimum to finish in strictly less than 10 days?",deadline,[8,6,240,600,10,1,0],13,
  "Test the boundary case before rounding.","The work is 120 painter-days. Twelve painters need exactly 10 days.","Thirteen take 120/13 days, about 9.23 days, meeting the strict limit.");
section("Exit check",reader,8,[19,20,21],"Check the constant, use an inverse factor and meet a non-integer staffing limit.");
ask("Exit · Fixed product","If x and y are inversely proportional and (x, y) = (15, 12), find y at x = 40.",job,plan(15,12,40),4.5,
  "Start with the product 15 × 12.","The constant is 180.","The required value is 180/40 = 4.5.");
ask("Exit · Triple the rate","At 9 litres per minute a fountain tank fills in 48 minutes. How many minutes would it take at 27 litres per minute?",job,plan(9,48,27),16,
  "The flow triples and the volume is fixed.","Divide time by the same factor.","The new time is 48 ÷ 3 = 16 minutes.");
ask("Exit · Whole team","Five people paint 180 m of rail in 9 days. How many such people at minimum can paint the same rail in at most 7 days?",deadline,[5,9,180,180,7,0,0],7,
  "A fractional person is not available.","The requirement is 45 worker-days. Six people supply 42 in seven days.","Seven people supply up to 49, so seven is the minimum.");
export const fixedWork9Deck=assemble(lowerLessons[242],groups,cards,{model:job,seed:plan(6,14,7)},{
  hook:"If more people join a job, which quantity stays the same?",
  objective:"Recognise a constant product and use inverse proportion to solve work, speed and flow problems.",
  success:"I can explain the fixed quantity, separate changes in work from changes in rate and justify a minimum team.",
  codes:"9Nf.07 · TWM.07",
  homework:"Choose a job with 96 worker-hours. Tabulate times for four team sizes and sketch the corresponding rectangles. Compare deadlines of at most 8 hours and less than 8 hours. Explain one limitation of the model.",
  examples,notes:[
    ["Inverse","For positive values, xy = k and y = k/x."],
    ["Product","Identify the unchanged distance, volume or work."],
    ["Factor","Multiply one quantity and divide the other by that factor."],
    ["Change of job","Scale the workload before finding the new duration."],
    ["Deadline","Test the whole team and one fewer worker against the wording."]
  ]
});
