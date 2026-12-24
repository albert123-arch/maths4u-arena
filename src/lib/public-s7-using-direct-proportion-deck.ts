import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-ratio-proportion",maps="lower-0862-s7-scales-coordinates";

section("Start from a steady rate",reader,9,[1,2,3,4],"Read the quantities in a pair and say what is fixed as the number of units changes.",
  ["Paint a row of signs","A painter uses 96 ml for four identical signs. A single sign uses ~96\\div4=24~ ml. For seven signs use ~24\\times7=168~ ml. The amount per sign stays fixed. For eight signs simply double 96 ml."]);
ask("Three empty cells","A machine seals 54 bags in 6 minutes at a constant rate. Complete the table with the numbers of bags sealed in 1 minute, 4 minutes and 10 minutes.","s7RateRoute",[6,54,10,0,0],[9,36,90],
  "Use the same number of bags in each minute.","Six minutes give 54, so one gives nine.","Multiplying by 4 and by 10 gives 36 and 90 bags.","ordered");
ask("Per panel","A screen needs 140 small lights for 7 identical panels. How many lights are needed for one panel, three panels and twelve panels?","s7RateRoute",[7,140,12,0,0],[20,60,240],
  "Make seven equal groups.","Each panel takes ~140\\div7=20~ lights.","Three groups contain 60 and twelve contain 240.","ordered");
ask("Route in reverse","A tap delivers 24 litres in 8 minutes at a steady rate. Give the litres per minute, the volume in litres after 11 minutes and the minutes needed for 45 litres.","propLine",[3,11,0,0],[3,33,15],
  "Use litres per minute. For the last answer work backwards.","The rate is ~24\\div8=3~ litres per minute. Eleven minutes give 33 litres.","To find a time, divide litres by the rate. It takes ~45\\div3=15~ minutes.","ordered");
ask("Repeat a tray","One tray of 6 oat bites uses 120 g of oats and 72 g of dates. For 24 bites give the number of complete trays, then the grams of oats and dates in order.","s7OatBites",[24,1,0,0],[4,480,288],
  "Use full trays before trying a unit rate.","The number of trays is ~24\\div6=4~.","Multiply both masses by four to give 480 g and 288 g.","ordered");

section("Move through one",reader,11,[5,7,8,10,12],"Use one unit to connect two quantities when the target is between complete batches.",
  ["A smaller order","Ten equal pieces of cord cost 175 cents. The price per piece is 17.5 cents. Keep the half-cent in the calculation. For six pieces the exact total is 105 cents. Rounding early to 18 cents would give 108 cents."]);
ask("The craft stall","Nine equal sheets of patterned paper cost 315 cents. Give the price of one sheet and the prices of 5 and 14 sheets in cents at the same rate.","s7RateRoute",[9,315,14,1,0],[35,175,490],
  "Find cents per sheet.","The price per sheet is ~315\\div9=35~ cents.","Five cost 175 cents and fourteen cost 490 cents.","ordered");
ask("Along the path","A walker travels 1800 m in 15 minutes at a steady speed. Give metres per minute, then distances in metres after 6 and 22 minutes.","s7RateRoute",[15,1800,22,1,0],[120,720,2640],
  "A shorter time should give a shorter distance.","One minute covers ~1800\\div15=120~ m.","Six minutes cover 720 m. Twenty-two cover 2640 m.","ordered");
ask("A decimal rate","A robot uses 18 ml of ink to draw 8 identical designs. Give the ml for one design and the ml for 6 and 14 designs, keeping exact values.","s7RateRoute",[8,18,14,1,0],[2.25,13.5,31.5],
  "Share the 18 ml without rounding.","Each design uses ~18\\div8=2.25~ ml.","Six use 13.5 ml and fourteen use 31.5 ml.","ordered");
ask("Finish the pairs","At a fixed rate, 5 m of wire weigh 125 g. Give the grams per metre, the length in metres of 200 g of wire and the mass in grams of 13 m.","wrDouble",[1,25,8],[25,8,325],
  "Label each pair with metres above grams.","A metre weighs 25 g. Divide 200 by 25 to recover 8 m.","For a known length multiply by 25. Thirteen metres weigh 325 g.","ordered");
ask("A ticket check","At a fixed price, 12 ride tickets cost $21. Give the cost in cents for 1, 4 and 15 tickets.","s7RateRoute",[12,2100,15,1,0],[175,700,2625],
  "Convert the whole bill to cents first.","The rate is ~2100\\div12=175~ cents per ticket.","Four cost 700 cents and fifteen cost 2625 cents.","ordered");
ask("A fractional middle step","Three metres of fabric weigh 200 g. Enter the exact mass per metre as a fraction, then the masses of 9 m and 12 m in grams.","s7RateRoute",[3,200,9,1,0],["200/3",600,800],
  "Keep the division by three until it cancels.","One metre weighs ~\\frac{200}{3}~ g. For 9 m there are three groups of 3 m, giving 600 g.","Four groups give 800 g for 12 m. No rounding is needed.","ordered");
ask("Between the marks","A printer makes 48 pages in 4 minutes with no start-up delay. Give the number of pages at the end of 90 seconds and 5 minutes, then the minutes for 84 pages.","propLine",[12,1.5,0,0],[18,60,7],
  "Convert seconds to minutes.","One minute gives 12 pages. In 1.5 minutes the printer makes 18 pages and in 5 minutes it makes 60.","To print 84 pages takes ~84\\div12=7~ minutes.","ordered");
ask("Find the bad entry","A table for identical boxes claims that 4, 7 and 10 boxes weigh 36, 65 and 90 kg respectively. The first and last masses are right. Give the kg per box, the correct middle mass and the error size in kg.","s7RateRoute",[4,36,7,1,0],[9,63,2],
  "Check two reliable columns first.","Both ~36\\div4~ and ~90\\div10~ give 9 kg per box.","Seven boxes weigh 63 kg. The table is 2 kg too high.","ordered");

section("Which method would you choose?",reader,13,[13,14,15,17,18],"Compare multiplying a batch, going via one, and adding known batches. Reject a fixed charge as a direct proportion.",
  ["Six or seven?","For 5 cakes use 125 g of flour. For 10 cakes doubling is quick. For 7 cakes it helps to find 25 g per cake, then multiply by 7. Adding two grams to 125 g would mix up cakes and grams."]);
ask("Two ways to weigh flour","Eight flatbreads need 280 g of flour. For 12 flatbreads give the grams for one bread, the multiplier from 8 breads to 12 and the final mass in grams.","s7RateRoute",[8,280,12,0,0],[35,1.5,420],
  "Twelve consists of eight and half of eight.","One flatbread uses 35 g, so twelve use 420 g.","The multiplier is ~12\\div8=1.5~. A full batch and half a batch give ~280+140=420~ g.","ordered");
ask("Five more servings","Six servings need 150 g of apple. Select every calculation that gives the mass for eleven servings.","s7OatBites",[11,3,0,0],"150 divided by 6 then multiplied by 11|150 plus five lots of 25|Double 150 then subtract 25",
  "Find the amount in a single portion.","Each serving takes 25 g. Eleven need 275 g.","Start from six and add five portions or start from twelve and remove one. Adding five grams would be only one fifth of one extra portion.",
  ["150 divided by 6 then multiplied by 11","150 plus five lots of 25","150 plus 5","Double 150 then subtract 25"]);
ask("A delivery fee","A delivery costs $3 plus $2 per parcel. Select every true statement about the total charge.","propSample",[2,3,2,4],"Two parcels cost $7|Four parcels cost $11|The charge per parcel including delivery changes",
  "Work out the cost of two parcels and then four.","For two parcels the cost is ~3+4=7~ dollars and for four it is ~3+8=11~ dollars.","Doubling the parcels fails to double the bill because the $3 fee occurs only once.",
  ["Two parcels cost $7","Four parcels cost $11","The total charge is directly proportional to parcel count","The charge per parcel including delivery changes"]);
ask("A whole batch shortcut","For 9 identical flags use 117 cm of tape. Select all correct predictions at the same rate.","s7RateRoute",[9,117,27,0,0],"27 flags use 351 cm|3 flags use 39 cm|10 flags use 130 cm",
  "One flag uses thirteen centimetres.","Tripling a batch gives 351 cm. A third of a batch uses 39 cm.","Adding one flag adds 13 cm to 117 cm, giving 130 cm.",
  ["27 flags use 351 cm","3 flags use 39 cm","10 flags use 118 cm","10 flags use 130 cm"]);
ask("Protect the last digit","A 6 m strip has a mass of 100 g. Choose all true claims about the mass of 15 m of the same strip.","s7RateRoute",[6,100,15,1,0],"The exact multiplier is 2.5|Keeping the fraction gives 250 g|Using 17 g per metre gives 5 g too much",
  "Compare the exact rate with the rounded rate.","Multiply 100 by ~15\\div6=2.5~ to get 250 g.","Rounding the unit rate to 17 gives 255 g, an excess of five grams.",
  ["The exact multiplier is 2.5","The exact rate is 17 g per metre","Keeping the fraction gives 250 g","Using 17 g per metre gives 5 g too much"]);
ask("A method for every order","A cook uses 84 g of seeds for 7 loaves. Select all arguments that hold at a fixed rate.","s7RateRoute",[7,84,16,0,0],"For 35 loaves multiply the mass by 5|For 16 loaves use 12 g per loaf|Two batches and two extra loaves need 192 g",
  "One batch is seven loaves.","The unit rate is ~84\\div7=12~ g. Five batches serve 35 loaves.","For 16 loaves use ~2\\times84+2\\times12=192~ g. Whole batches alone would miss the last two.",
  ["For 35 loaves multiply the mass by 5","For 16 loaves use 12 g per loaf","For 16 loaves add 9 g to the batch","Two batches and two extra loaves need 192 g"]);

section("Test a new order",reader,12,[19,20,22,23,24],"Keep the rate fixed across a table and apply a common multiplier to every ingredient.",
  ["A second recipe","For 3 drinks, mix 90 ml of lime juice and 360 ml of water. Per drink use 30 ml and 120 ml. For 8 drinks use 240 ml and 960 ml. Both rows use the same multiplier ~\\frac83~."]);
ask("The price board","A shop sells identical labels in packs of 6 for 144 cents or 10 for 230 cents. Give the two prices per label in cents and the saving in cents on 30 labels using the cheaper choice.","propPrice",[6,144,10,230],[24,23,30],
  "Compare the same number of labels. Thirty is a multiple of both pack sizes.","The rates are 24 and 23 cents. For thirty labels either buy five smaller packs or three larger packs.","The costs are 720 cents and 690 cents. The larger packs save 30 cents.","ordered");
ask("Complete a paint table","Paint covers 28 square metres for every 4 litres. Give the area for 9 litres in square metres and the litres for areas of 21 and 84 square metres.","propLine",[7,9,0,0],[63,3,12],
  "A litre covers seven square metres.","Nine litres cover ~9\\times7=63~ square metres.","For area to litres divide by seven. The amounts are 3 litres and 12 litres.","ordered");
ask("One millilitre at a time","A pump moves 420 ml in 12 seconds. Give the volume per second in ml, the seconds for 700 ml and the volume after half a minute in ml.","s7RateRoute",[12,420,30,1,0],[35,20,1050],
  "Use the same flow rate and convert half a minute to seconds.","The rate is ~420\\div12=35~ ml per second, so 700 ml takes 20 seconds.","Thirty seconds gives 1050 ml.","ordered");
ask("Part of a tray","Six servings of oat bites need 90 ml of water and 15 ml of oil. Give the water and oil for one serving, then for five servings, all in ml.","s7OatBites",[5,5,0,0],[15,2.5,75,12.5],
  "Divide each volume by six and keep the decimal.","One serving needs 15 ml of water and 2.5 ml of oil.","Five servings need 75 ml of water and 12.5 ml of oil.","ordered");
ask("The club order","Six oat bites use 120 g oats, 72 g dates, 150 g apple, 90 ml water and 15 ml oil. Give all five amounts for 17 bites in that order, using the stated units.","s7OatBites",[17,2,0,0],[340,204,425,255,42.5],
  "Build a column for one bite. Label each row with its own unit.","The amounts per bite are 20 g, 12 g, 25 g, 15 ml and 2.5 ml.","Multiply each by 17. The masses are 340 g, 204 g and 425 g. The volumes are 255 ml and 42.5 ml.","ordered");
ask("What stays fixed?","A recipe for 6 oat bites uses 120 g of oats and 72 g of dates. A new order needs 15 bites. Select every true claim.","s7OatBites",[15,2,0,0],"The oats to dates ratio stays 5 to 3|The dates weigh 180 g|Scaling the oats alone changes the recipe",
  "Compare masses per bite before and after the change.","Every mass is multiplied by 2.5. The result is 300 g of oats and 180 g of dates.","Both pairs simplify to ~5:3~. Increasing just the oats changes the ratio.",
  ["The oats to dates ratio stays 5 to 3","The dates weigh 180 g","Each ingredient needs 9 g more","Scaling the oats alone changes the recipe"]);

section("Recover a missing scale",maps,9,[25],"Measure a familiar stretch. Find the distance represented by each centimetre and verify a second stretch.",
  ["A plan without a key","A hall drawn 8 cm long is 20 m long. Each plan centimetre represents ~20\\div8=2.5~ m, or 250 cm. The scale is ~1:250~. A 6 cm wall should measure 15 m. Measure a second wall to test your scale."]);
ask("A map for the fun run","A straight 180 m path is 6 cm on a map. Give the metres per centimetre, the denominator in a scale starting with 1, the metres along a 14 cm route and the map length in cm for 270 m.","s7PlanScale",[6,180,14,0],[30,3000,420,9],
  "Use a common unit to write the scale. Swap the operation for the reverse journey.","Each map centimetre represents 30 m or 3000 cm. The scale is ~1:3000~.","For 14 cm multiply by 30 to get 420 m. For 270 m divide by 30 to get 9 cm.","ordered");

section("Exit check",reader,6,[26,27,28],"Read one rate, scale two amounts and recognise a fixed charge.");
ask("Exit · steady turns","A wheel turns 126 times in 7 minutes at constant speed. Give the turns per minute, the turns in 16 minutes and the minutes for 360 turns.","s7RateRoute",[7,126,16,0,0],[18,288,20],
  "Divide by seven for one minute.","The rate is 18 turns per minute. Multiply by 16 to get 288.","Divide 360 by 18 for a time of 20 minutes.","ordered");
ask("Exit · snack bowls","For 8 bowls use 220 g of fruit and 100 g of nuts. Give the grams of fruit and nuts for one bowl, then the two masses for 14 bowls.","propMix",[8,14,220,100],[27.5,12.5,385,175],
  "Scale both masses by the same factor.","Per bowl use 27.5 g of fruit and 12.5 g of nuts.","Fourteen bowls need 385 g of fruit and 175 g of nuts.","ordered");
ask("Exit · hire cost","A hall costs $5 to book plus $8 per hour. Give the total costs in dollars for 3 hours and 6 hours, then how much twice the first bill exceeds the second.","propSample",[8,5,3,6],[29,53,5],
  "Add the booking charge once for each booking.","The bills are ~5+3\\times8=29~ and ~5+6\\times8=53~ dollars.","Doubling 29 gives 58. The extra $5 is the booking charge counted twice.","ordered");

export const unitRatesDeck=assemble(lowerLessons[61],groups,cards,{model:"s7RateRoute",seed:[4,96,7,0,0]},{
  hook:"A tray serves six people. To serve seventeen, could you start with three trays and remove exactly one portion?",
  objective:"Use a constant rate to complete tables, adapt a recipe, recover a map scale and explain when a shortcut is valid.",
  success:"I can name the unit, choose a route through one or a full batch, keep exact values and challenge a claim of direct proportion.",
  codes:"7Nf.09 · 7Gp.01 · TWM.07",
  homework:"Design a five-ingredient recipe for four people using grams and millilitres. Resize it for eight and for thirteen. Compare two methods and explain when each is quicker. Create a question outside cooking where the same unit method works.",
  examples,notes:[
    ["Direct proportion","At a fixed rate, multiplying one quantity by a factor multiplies the other by the same factor."],
    ["Via one","Divide the amount by its number of units. Multiply that rate by the target number of units."],
    ["Reverse","Divide a known amount by the amount per unit to find the number of units."],
    ["Precision","Keep a fraction if a unit amount has a recurring decimal."],
    ["Check","A separate charge added once per order usually changes the average cost per item."],
    ["Maps","For a scale, express both measurements in the same units before simplifying."]
  ]
});
