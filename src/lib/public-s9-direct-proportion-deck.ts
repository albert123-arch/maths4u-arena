import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-ratio-models";

const line="s9DoubleLine",pack="s9PackRate";
const rate=(x:number,y:number,n:number,reverse=0,fee=0)=>[x,y,n,reverse,fee,0];
section("Keep the rate constant",reader,18,[1,2,3,4,5,7],
  "Two quantities are directly proportional when multiplying one by any positive factor multiplies the other by the same factor. The ratio output divided by input stays constant for positive inputs. The rule y = kx gives zero output for zero input.",
  ["A steady printer","In 8 minutes a printer produces 136 pages. At a steady 17 pages per minute, 20 minutes gives 340 pages. The same answer follows by multiplying both 8 and 136 by 2.5."]);
ask("A machine setting","A pump moves 54 litres in 6 minutes at a steady rate. How many litres does it move in 15 minutes?",line,rate(6,54,15),135,
  "Find the amount moved in one minute.","The pump moves 54 ÷ 6 = 9 litres per minute.","It moves 15 × 9 = 135 litres.");
ask("Similar frames","A photo frame measures 32 cm wide by 20 cm high. A similar frame is 56 cm wide. What is its height in cm?",line,rate(32,20,56),35,
  "Width and height share the same multiplier.","The scale factor is 56/32 = 7/4.","The height is 20 × 7/4 = 35 cm.");
ask("Inspect a claim","A shop charges $4 per print plus a single $6 order fee. Is the total charge directly proportional to the number of prints?",line,rate(1,4,2,0,6),"No",
  "Compare the totals for one and two prints.","One print costs $10. Two cost $14.","Doubling the count does not double the bill. The order fee is fixed.",["Yes","No"]);
ask("Walk at a constant pace","A walker covers 600 m in 8 minutes. At the same pace how far in metres will the walker go in 22 minutes?",line,rate(8,600,22),1650,
  "Work in metres and minutes throughout.","The pace is 600 ÷ 8 = 75 metres per minute.","In 22 minutes the distance is 22 × 75 = 1650 m.");
ask("Find the walking time","At a steady 600 m in 8 minutes, how many minutes are needed for 2.1 km?",line,rate(8,600,2100,1),28,
  "Convert the target to metres and reverse the rate.","2100 m is 3.5 times 600 m.","The time is 3.5 × 8 = 28 minutes.");
ask("Write the constant","For y directly proportional to x, y = 84 when x = 24. Find k in y = kx.",line,rate(24,84,1),3.5,
  "Make x equal to one.","Divide both 24 and 84 by 24.","Each input unit gives 84/24 = 3.5 output units.");
ask("Go back to x","When x = 16, y = 44. Given direct proportion, find x when y = 121.",line,rate(16,44,121,1),44,
  "Compare the two y-values first.","The multiplier is 121/44 = 11/4.","Multiply 16 by 11/4 to obtain 44.");
section("Exchange in both directions",reader,15,[8,9,10,11,13,14],
  "Use the fixed example exchange rates given in each question. Ignore fees unless stated. Label both currencies and decide which is the input. For the reverse conversion, invert the original rate.",
  ["Read a quote","At €4 for $5, $35 buys 7 groups of €4, or €28. Conversely, €12 buys 3 groups of $5, or $15. These are classroom rates."]);
ask("Dollars to crowns","At $8 for 100 crowns, how many crowns are exchanged for $46?",line,rate(8,100,46),575,
  "Find crowns per dollar.","One dollar buys 100 ÷ 8 = 12.5 crowns.","So $46 buys 46 × 12.5 = 575 crowns.");
ask("Crowns to dollars","At the same $8 for 100 crowns, how many dollars will 375 crowns buy?",line,rate(8,100,375,1),30,
  "Choose crowns as the input.","There are 3.75 lots of 100 crowns.","Multiply by $8 to get $30.");
ask("Euros to tokens","A model ticket desk gives 36 tokens for €15. How many tokens can €55 buy?",line,rate(15,36,55),132,
  "Use the ratio of tokens to euros.","One euro buys 36/15 = 2.4 tokens.","The full purchase gives 55 × 2.4 = 132 tokens.");
ask("Tokens to euros","At €15 for 36 tokens, what is the cost in euros of 90 tokens?",line,rate(15,36,90,1),37.5,
  "Scale the token quantity from 36 to 90.","The multiplier is 90/36 = 2.5.","The cost is 15 × 2.5 = €37.50.");
ask("A second currency","A booth exchanges £12 for 210 units. How many units does £34 buy?",line,rate(12,210,34),595,
  "Determine the units per pound.","The rate is 210/12 = 17.5 units per pound.","For £34 the result is 34 × 17.5 = 595 units.");
ask("Build a budget","At £12 for 210 units, how many pounds must be exchanged to receive 735 units?",line,rate(12,210,735,1),42,
  "Use the same conversion backwards.","735 units are 3.5 times 210 units.","The required amount is 3.5 × £12 = £42.");
ask("Correct the direction","At $5 for 8 coins a traveller multiplies 48 coins by 8/5 to find dollars. What is the correct dollar amount?",line,rate(5,8,48,1),30,
  "The rate must give dollars for one coin.","Use 5/8 dollars per coin. The traveller used coins per dollar.","48 × 5/8 = 30 dollars.");

section("Unit price and workload",reader,19,[15,16,17,18,19,20],
  "Compare costs per item using the same units. Then check whole-pack restrictions. Model work by direct proportion only when the team, working rate and work per unit stay fixed.",
  ["Paper packs","Ten sheets cost $2.30 and 16 sheets cost $3.52. Their unit prices are 23 and 22 cents. The larger pack costs less per sheet, but for exactly 10 sheets the first pack has the smaller bill."]);
const offers=[8,360,12,504,0];
ask("Choose a pack","Pack A contains 8 pens for $3.60. Pack B contains 12 for $5.04. How many cents lower is B’s price per pen?",pack,offers,3,
  "Express the prices in cents before dividing.","A costs 360 ÷ 8 = 45 cents each. B costs 504 ÷ 12 = 42 cents each.","The saving is 45 − 42 = 3 cents per pen.");
ask("Check the purchase","A class needs at least 15 pens. Packs of 8 cost $3.60 and packs of 12 cost $5.04. With whole packs only, what is the least cost in dollars?",pack,offers,7.2,
  "A single pack cannot supply 15. Compare the possible pairs.","Two small packs supply 16 pens at $7.20. A mixed pair costs $8.64 and two large packs $10.08.","Two small packs are cheapest. Buying three or more packs must cost more.");
ask("Tile coverage","At a fixed spacing, 72 identical tiles cover 6 square metres. How many tiles are needed for 19 square metres with no waste?",line,rate(6,72,19),228,
  "Use tiles per square metre.","Each square metre needs 72 ÷ 6 = 12 tiles.","The full surface requires 19 × 12 = 228 tiles.");
ask("Allocate a delivery","The same tiles cover 6 square metres per 72 tiles. How many square metres can 330 tiles cover at this spacing?",line,rate(6,72,330,1),27.5,
  "This time the inputs are tile counts.","Each square metre uses 12 tiles.","330 ÷ 12 = 27.5 square metres.");
ask("Loading time","A crew loads 18 crates in 24 minutes at a constant rate. How many minutes of loading are required for 45 crates?",line,rate(18,24,45),60,
  "Keep the crew and crate size unchanged.","The number of crates is multiplied by 45/18 = 2.5.","Multiply 24 by 2.5 to get 60 minutes.");
ask("Bridge inspection","A team checks 360 m of bridge rail in 9 hours. A similar rail runs for 1.2 km. Assuming the same team, uniform work per metre and no delays, find the hours needed.",line,rate(360,9,1200),30,
  "Make the distance units match.","The fixed team covers 360 ÷ 9 = 40 m per hour.","The rail is 1200 m long. It requires 1200 ÷ 40 = 30 hours.");
section("Exit check",reader,8,[21,22,23],"Convert a quantity, compare rates and test an assumption.");
ask("Exit · Exchange","An exchange gives 65 tokens for $25 with no fee. How many dollars buy 104 tokens?",line,rate(25,65,104,1),40,
  "Check which quantity is the input.","104 is 1.6 times 65.","The payment is $25 × 1.6 = $40.");
ask("Exit · Compare","A offers 14 labels for 350 cents. B offers 20 for 480 cents. Which costs less per label?",pack,[14,350,20,480,0],"B",
  "Divide each cost by its own count.","A costs 25 cents per label, B costs 24.","B has the lower unit price.",["A","B","Same"]);
ask("Exit · Delivery fee","A courier charges $2 per kilometre plus $5 per trip. A 3 km trip costs $11. How much in dollars does a 6 km trip cost?",line,rate(1,2,6,0,5),17,
  "Separate the fixed and variable charges.","Only the distance charge doubles from $6 to $12.","Add the fee once to get $17. The full bill is not directly proportional to distance.");
export const directRate9Deck=assemble(lowerLessons[241],groups,cards,{model:line,seed:rate(6,54,15)},{
  hook:"If you double the order, will you always double the bill?",
  objective:"Model direct proportion with a constant rate, convert in either direction and identify limits of a model.",
  success:"I can use a double number line, compare unit prices and explain when scaling both quantities is justified.",
  codes:"9Nf.07 · TWM.07",
  homework:"Create a table for a team that checks 150 metres of fencing every three hours. Add a fixed hour of preparation to each job. Compare the two tables and explain which has direct proportion.",
  examples,notes:[
    ["Rate","For positive inputs, output divided by input stays constant in direct proportion."],
    ["Scale","Multiply both amounts by the same factor."],
    ["Reverse","Use the reciprocal conversion rate."],
    ["Packs","A lower unit price can still give a higher whole-pack bill."],
    ["Assumptions","State which quantities stay fixed and check for extra charges."]
  ]
});
