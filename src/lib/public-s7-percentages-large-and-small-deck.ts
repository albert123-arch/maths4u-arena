import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links";

section("Smaller than a cell",reader,10,[1,4,6,9,12],"Distinguish a fraction of one per cent from a fraction of the whole.",
  ["Two tenths of one cell","A hundred square stands for 600 g. One cell is 6 g. Two tenths of it represent 1.2 g. This is 0.2% of 600 g, or ~2/1000~ of the whole."]);
ask("A cell under the lens","One board of 100 equal squares represents 800 beads. Fill half of just one square. Give the number of beads for a full square, for the half-square and the decimal fraction of the board filled.","s7ZoomCell",[5,800,0],[8,4,.005],
  "How many halves are in the whole board?","A full square accounts for ~800/100=8~ beads. Half of it accounts for 4.","The shaded share is ~4/800=5/1000=0.005~, or 0.5%.","ordered");
ask("Ribbon sample","A maker trims 0.7% from a 2 m ribbon. Give the number of thousandths trimmed, the decimal multiplier and the cut length in mm.","s7ZoomCell",[7,2000,1],[7,.007,14],
  "Change metres to millimetres first.","One per cent is ten thousandths, so 0.7% is seven thousandths or 0.007.","Of 2000 mm this is ~2000\\times0.007=14~ mm.","ordered");
ask("A tiny colour patch","Three of the ten equal strips inside one cell are blue. In a grid with 100 cells, give the blue share as a percentage and a decimal, then the number of strips left clear in the entire grid if all cells are split in ten.","s7ZoomCell",[3,1000,1],[.3,.003,997],
  "Count the strips in a whole grid.","Each strip is one thousandth. Three make 0.3% or 0.003.","There are ~1000-3=997~ clear strips.","ordered");
ask("Longer banner","The new banner length is 125% of a 160 cm original. Give the percentage increase, the extra centimetres and the new length in cm.","s7ExtraGrid",[125,160,0],[25,40,200],
  "One board already represents the whole old banner.","The extra part is ~125\\%-100\\%=25\\%~, a quarter of 160 cm or 40 cm.","The new length is ~160+40=200~ cm.","ordered");
ask("Larger bag","A standard bag holds 240 g of oats. A family bag holds 360 g. Give the mass of the family bag as a percentage of the standard mass and the percentage extra.","pcShare",[360,240],[150,50],
  "Which mass should represent 100%?","Use 240 g as the whole. The ratio ~360/240=1.5~ gives 150%.","Subtract the original 100% to find the extra 50%.","ordered");
ask("Which poster claims fit?","A print is enlarged from 20 cm wide to 48 cm wide. Select every correct statement about its width.","pcChange",[20,48],"The final width is 240% of the original|The increase is 140%|The change is 28 cm",
  "Compare both the new width and the difference with 20 cm.","The increase is 28 cm, so the percentage increase is ~28/20\\times100=140\\%~.","The final width is ~48/20\\times100=240\\%~ of the original.",
  ["The increase is 240%","The final width is 240% of the original","The increase is 140%","The change is 28 cm","The final width is 140% of the original"]);
ask("Small donation","A club sets aside 0.5% of $20. Give the whole in cents, the cents for 1% and the cents set aside.","s7ZoomCell",[5,2000,1],[2000,20,10],
  "One dollar is 100 cents.","The club has 2000 cents. Divide by 100 to get 20 cents.","Half of 20 cents is 10 cents.","ordered");
ask("A second collection","From another $20, a class donates 0.8% and spends 30%. Give the donation, the spending and the remainder, all in cents.","s7ZoomCell",[8,2000,1],[16,600,1384],
  "Use 20 cents per percentage point.","Eight tenths of 20 cents gives 16 cents. Thirty lots of 20 cents give 600 cents.","Subtract both amounts from 2000 cents to leave 1384 cents.","ordered");
ask("Steps of half a per cent","The scale on a tank starts at 0% and each interval is 0.5% of 360 litres. How many litres does one interval represent? Give the percentage and litres at the seventh interval after zero too.","pcAmount",[360,3.5],[1.8,3.5,12.6],
  "Find one per cent and halve it.","One per cent is 3.6 litres, so an interval is 1.8 litres.","Seven intervals give 3.5% and ~7\\times1.8=12.6~ litres.","ordered");
ask("Dust in a sample","A 3500 g sample contains 0.4% dust. Give the decimal multiplier for dust and the mass of dust in grams.","s7ZoomCell",[4,3500,1],[.004,14],
  "Four tenths of one per cent means four thousandths.","Write ~0.4/100=0.004~.","One thousandth of 3500 g is 3.5 g, so four thousandths weigh 14 g.","ordered");
ask("Read a decimal carefully","A sensor uses 0.009 of a full charge. Give this in thousandths, as a percentage, then as the percentage left.","s7ZoomCell",[9,1000,0],[9,.9,99.1],
  "A full charge is one thousand thousandths.","The decimal means 9 thousandths. Multiply by 100 to get 0.9%.","The other ~100-0.9=99.1~ per cent is left.","ordered");
ask("One missing zero","A pupil uses 0.06 as the multiplier for 0.6%. Give the correct multiplier, the percentage that 0.06 really means and how many times too large the pupil’s multiplier is.","s7ZoomCell",[6,1000,0],[.006,6,10],
  "Change each decimal to a percentage to test it.","Dividing 0.6 by 100 gives 0.006. Multiplying 0.06 by 100 gives 6%.","The ratio ~0.06/0.006=10~ explains the error.","ordered");
ask("Just above one cell","A colour covers one whole cell and two tenths of the next on a hundred square. Give the number of thousandths covered, the decimal and the percentage.","pcAmount",[1000,1.2],[12,.012,1.2],
  "A whole cell has ten little strips.","Count ~10+2=12~ strips of the 1000 possible.","The decimal is 0.012 and the percentage is 1.2%.","ordered");
ask("Two small marks","On a full metre, mark 0.1% and 0.8% of its length from the same end. Give their distances from that end and the gap, all in mm.","s7ZoomCell",[1,1000,1],[1,8,7],
  "There are 1000 millimetres in one metre.","One thousandth measures 1 mm. Eight thousandths measure 8 mm.","Subtract the distances to get a gap of 7 mm.","ordered");

section("Keep the same whole",reader,8,[15,18,19,24],"Compare small shares and move between percentages, fractions and decimals.",
  ["Equivalent amounts","Of a 1200 g batch, 0.5% is 6 g. The fraction ~6/1200~ simplifies to ~1/200~, which equals 0.005. These labels all refer to the same whole."]);
ask("Half of what?","Find 0.5% and 50% of 640, in that order. How many times the smaller result is the larger one?","s7ZoomCell",[5,640,0],[3.2,320,100],
  "Compare half a cell with half a board.","Half of 1% is half of 6.4 or 3.2. Half of the whole is 320.","There are 100 lots of 3.2 in 320.","ordered");
ask("Same amount of dye","A 1500 ml mixture contains 0.4% red dye and 0.6% yellow dye. Give each amount in ml, red first, then their combined percentage.","s7ZoomCell",[4,1500,1],[6,9,1],
  "How many millilitres make up one per cent?","One per cent is 15 ml. Four tenths give 6 ml and six tenths give 9 ml.","The two add to 15 ml, or 1% of the same mixture.","ordered");
ask("The gap between two bids","Two groups plan to spend 99.5% and 100.5% of a $400 fund. Give their planned amounts in dollars in order, then the difference in dollars.","pcAmount",[400,99.5],[398,402,4],
  "Work either side of $400.","Half of one per cent is $2. Subtract this to get $398, then add it to the original to get $402.","The gap is $4 or 1% of the fund.","ordered");
ask("Triple comparison","For an original 120 g, find the masses represented by 0.5%, 5% and 150% in that order, in grams.","s7ExtraGrid",[150,120,0],[.6,6,180],
  "The same 120 g must represent 100% each time.","Half of 1.2 is 0.6, and five lots of 1.2 make 6.","One and a half times 120 gives 180.","ordered");
ask("A fraction below one per cent","Write 0.8% as a fraction in lowest terms. Give the numerator, denominator and decimal value in order.","s7ZoomCell",[8,1000,1],[1,125,.008],
  "Clear the decimal from the top of the fraction.","Write ~0.8/100=8/1000~ and divide both terms by 8.","This gives ~1/125~, equivalent to 0.008.","ordered");
ask("Thousandths to percentage","A factory reuses 17 out of every 1000 offcuts. Give the decimal and percentage reused, then the number reused in 4000 offcuts at this rate.","pcShare",[17,1000],[.017,1.7,68],
  "Scale both parts of the ratio together.","The decimal 0.017 gives 1.7%.","Four batches of 1000 give ~4\\times17=68~ offcuts reused.","ordered");
ask("Cancel before comparing","Simplify ~18/3000~. Enter the numerator and denominator of the reduced fraction and its value as a percentage.","s7ZoomCell",[6,3000,0],[3,500,.6],
  "Look for a factor shared by 18 and 3000.","Both numbers divide by 6, giving ~3/500~.","Multiply this fraction by 100 to get ~3/5=0.6~ per cent.","ordered");
ask("Read the counter","A counter records 0.023 of a walk. Give the number of thousandths, the percentage of the walk and the number of metres completed on a 2 km route.","pcAmount",[2000,2.3],[23,2.3,46],
  "Use 2000 m for the route.","The share is 23 thousandths, or 2.3%.","Each thousandth is 2 m, so the walker has travelled 46 m.","ordered");
ask("Five in a batch","Exactly 5 of 2000 labels peel off. Give the simplest fraction that peel off, its percentage and the number left attached.","pcShare",[5,2000],["1/400",.25,1995],
  "Divide the part and whole by the same number.","Reduce ~5/2000~ by 5 to get ~1/400~. This is a quarter of one per cent.","The remaining ~2000-5=1995~ labels stay attached.","ordered");
ask("Put four marks in order","Label 1 is 0.9%, label 2 is ~1/125~, label 3 is 0.011 and label 4 is 7 thousandths. Enter the labels from smallest value to largest.","s7ZoomCell",[9,1000,1],[4,2,1,3],
  "Compare on a scale of thousandths.","Labels 1 and 2 are 9 and 8 thousandths. Labels 3 and 4 are 11 and 7 thousandths.","The increasing sequence 7, 8, 9, 11 gives labels 4, 2, 1, 3.","ordered");

section("Scale from one per cent",reader,8,[25,29,32,35],"Use a known share as a building block and check whether the answer is reasonable.",
  ["One and a half per cent","For 2600 tickets, 1% is 26 and 0.5% is 13. Together these give ~1.5\\%=39/2600~. A rate just above 1% must give a little more than 26."]);
ask("Trail repair","A crew repairs 0.2% of a 4500 m path. Give the length of 1% of the path and the length repaired, in metres.","s7ZoomCell",[2,4500,0],[45,9],
  "Think of one fifth of one per cent.","Divide 4500 by 100 to get 45 m.","Divide 45 by 5 to obtain 9 m.","ordered");
ask("Museum tickets","A museum prints 3200 tickets. It gives away 1.5%. Give the numbers for 1%, for 0.5% and for the entire gift.","pcAmount",[3200,1.5],[32,16,48],
  "Use one full cell and half another.","One cell represents 32 tickets, half a cell represents 16.","Add them for a gift of 48 tickets.","ordered");
ask("Illustrated pages","In a digital collection of 2400 pages, 2.5% have maps. Give the map page count and the number without maps.","pcAmount",[2400,2.5],[60,2340],
  "One per cent is 24 pages.","Double 24 and add half of 24. This gives ~48+12=60~ pages.","Subtract 60 from the collection to get 2340 pages without maps.","ordered");
ask("A pinch of spice","A 750 g mix contains 0.6% spice. Give the gram values of 1%, 0.1% and the spice itself.","s7ZoomCell",[6,750,0],[7.5,.75,4.5],
  "Divide by 100, then by 10.","One per cent is 7.5 g, and one tenth of that is 0.75 g.","Six of these smaller amounts give 4.5 g.","ordered");
ask("Check three methods","Select every calculation that gives 0.4% of 1800.","s7ZoomCell",[4,1800,0],"18 × 0.4|1800 ÷ 1000 × 4|9 − 1.8",
  "Start from the values for 1% and 0.1%.","One per cent is 18, so 0.4% is ~18\\times0.4=7.2~. Four lots of 1.8 agree.","Subtracting 0.1% from 0.5% gives ~9-1.8=7.2~ too. Multiplying by 0.4 alone gives 40%.",
  ["18 × 0.4","1800 × 0.4","1800 ÷ 1000 × 4","18 ÷ 4","9 − 1.8"]);
ask("Short release","A reservoir contains 4800 litres. It releases 0.9%. Find 1% in litres, the amount released in litres and the remainder in litres.","s7ZoomCell",[9,4800,1],[48,43.2,4756.8],
  "Take away 0.1% from 1%.","One per cent is 48 litres. Subtract 4.8 litres to get 43.2 litres.","There are ~4800-43.2=4756.8~ litres left.","ordered");
ask("A small handling fee","A fee is 2.4% of $350. Find the 2% part, the 0.4% part and the entire fee, all in dollars.","pcAmount",[350,2.4],[7,1.4,8.4],
  "A single per cent costs $3.50.","Twice $3.50 is $7. Four tenths of $3.50 give $1.40.","Add the two parts to get $8.40.","ordered");
ask("Run just beyond the target","The target is 800 m. A runner covers 103.5% of this. Give the extra distance in metres and the distance covered in metres.","pcAmount",[800,103.5],[28,828],
  "How far does 3.5% take the runner?","One per cent is 8 m, so 3.5% is ~3\\times8+4=28~ m.","Add the extra distance to 800 m to obtain 828 m.","ordered");
ask("Double and a little more","A stall planned for 150 cups. It needs 210% of that amount. Give the numbers of cups for 200%, the extra 10% and the whole order.","s7ExtraGrid",[210,150,0],[300,15,315],
  "Use two full boards and one row.","Two boards make 300 cups. A tenth of one board represents 15 cups.","The stall needs 315 cups.","ordered");
ask("Different bases","Compare 0.5% of 4000 with 4% of 400. Give the two amounts and their positive difference.","s7ZoomCell",[5,4000,0],[20,16,4],
  "The larger percentage uses the smaller base.","Half of 40 is 20. Four lots of 4 make 16.","The first amount is larger by 4.","ordered");
ask("Rebuild the full quantity","A 0.3% sample weighs 12 g. Give the weights of 0.1%, 1% and the whole batch, in grams.","s7ZoomCell",[3,1000,1],[4,40,4000],
  "Split the sample into three equal portions. Adjust the whole in the model to test your result.","Each portion is 4 g, so ten portions give 40 g for 1%.","One hundred lots of 40 g give a 4000 g batch.","ordered");

section("Exact or rounded?",reader,7,[36,38,40],"Distinguish a recurring decimal from a rounded terminating value by multiplying back.",
  ["Test a label","If one third were exactly 33.3%, three thirds would give 99.9%. The missing 0.1 percentage point shows the label was rounded. Keep the fraction to calculate exactly."]);
ask("A third of a class fund","Three teams share $150 equally. Give the percentage per team to two decimal places, the total of those three rounded percentages and the exact dollars per team.","s7ThirdsLine",[1,3333,0],[33.33,99.99,50],
  "Split the money before rounding anything.","The percentage ~100/3~ rounds to 33.33%. Three displayed shares add to 99.99%.","Each team gets exactly ~150/3=50~ dollars.","ordered");
ask("Two out of three","Round two thirds to a percentage with two decimal places. Triple the rounded number, then state how far it lies above 200 as a positive difference.","s7ThirdsLine",[2,6667,0],[66.67,200.01,.01],
  "Inspect the third figure after the decimal point.","The value ~200/3=66.666\\ldots~ rounds up to 66.67.","Three lots give 200.01, which is 0.01 above 200.","ordered");
ask("Choose exact comparisons","Which comparisons are true? Use the exact fraction wherever it appears.","s7ThirdsLine",[1,3333,0],"1/3 > 33.33%|33.33% = 0.3333|2/3 < 66.67%",
  "Multiply each side of the fraction comparisons by three.","Three times 33.33% falls short of 100% and three times 66.67% exceeds 200%.","Dividing 33.33 by 100 gives 0.3333 exactly.",
  ["1/3 = 33.33%","1/3 > 33.33%","33.33% = 0.3333","2/3 < 66.67%","2/3 > 66.67%"]);
ask("Order near a third","Which number lies strictly between 33.33% and one third?","s7ThirdsLine",[1,3333,1],"0.33331",
  "Write the endpoints as decimals.","The lower endpoint is 0.33330 and the upper one is ~0.33333\\ldots~.","Only 0.33331 lies above the first and below the second.",
  ["0.33329","0.3333","0.33331","0.33334"]);
ask("Four equal thirds","A paper strip is one third of a metre long. Give the exact total length of four such strips as an improper fraction in metres, the percentage of one metre to two decimal places and the percentage obtained by adding four copies of 33.33%.","s7ThirdsLine",[4,13332,0],["4/3",133.33,133.32],
  "Add exact lengths before rounding.","Four thirds give ~4/3~ metres. The percentage ~400/3~ rounds to 133.33%.","Four rounded copies give 133.32%. Rounding early has changed the result.","ordered");

section("Across several grids",reader,9,[41,45,49,51],"Count whole grids and reduce the part left over. Express mixed amounts on a percentage scale.",
  ["Build 235%","Two complete boards give 200%. The other 35 cells are ~35/100=7/20~ of a board. This makes ~2\\frac{7}{20}~ boards, measured against one board as 100%."]);
ask("One extra row","A mural fills one board and one row of a second board, each board a ten by ten grid. Give its percentage of one board and the numerator and denominator of the fractional part in simplest form.","s7ExtraGrid",[110,100,0],[110,1,10],
  "One row is ten cells.","The mural covers 110 cells, which is 110% of one board.","The part past one board is ~10/100=1/10~.","ordered");
ask("A fifth more","Express 120% as a mixed number. Give its whole number, numerator and denominator in order, reducing the fraction.","s7ExtraGrid",[120,100,0],[1,1,5],
  "Remove the first 100%.","The remaining 20% is ~20/100=1/5~.","So 120% is ~1\\frac15~.","ordered");
ask("From a mixed number to a percentage","A bottle holds ~1\\frac34~ times a standard serving. Give the percentage for the fraction alone, the percentage for the full bottle and the volume in ml if a serving is 200 ml.","s7ExtraGrid",[175,200,0],[75,175,350],
  "A quarter of a serving is 25%.","Three quarters make 75% and the full bottle gives 175%.","A serving and three quarters add to ~200+150=350~ ml.","ordered");
ask("Several full boards","Change 248% to a mixed number in simplest form. Enter the whole number followed by the numerator and denominator.","s7ExtraGrid",[248,100,0],[2,12,25],
  "Mark as many full boards as possible.","After two full boards there are 48 cells left.","Divide 48 and 100 by 4. The mixed number is ~2\\frac{12}{25}~.","ordered");
ask("Part of a square","A pattern covers 162.5% of a board. Give the count of complete boards, the remaining percentage and the remaining fraction of one board.","s7EightShares",[5,800,0],[1,62.5,"5/8"],
  "Use eighths when a cell must be cut in half.","Subtract one full board to leave 62.5%.","Each eighth is 12.5%, so the remainder is five eighths.","ordered");
ask("Sets of tiles","A tile order is ~2\\frac25~ times the usual 75 tiles. Give the percentage ordered, then the number of tiles for two whole sets and the extra fraction separately.","s7ExtraGrid",[240,75,0],[240,150,30],
  "Each fifth is 20% of the usual set.","Two sets give 200% and two fifths give 40%, so the order is 240%.","Two sets have 150 tiles. Two fifths of 75 give another 30 tiles.","ordered");
ask("Nearly two","An amount is 196% of a reference. Write it as a mixed number with a simplified fraction. Give the whole part, numerator and denominator.","s7ExtraGrid",[196,100,0],[1,24,25],
  "A second whole needs four more cells.","The amount is one whole and ~96/100~ of another.","Divide both terms by 4 to write ~1\\frac{24}{25}~.","ordered");
ask("Small part past two","An antenna reaches ~2\\frac1{20}~ times the height of a 60 cm stand. Give the extra fraction as a percentage, the total percentage and the height in cm.","s7ExtraGrid",[205,60,0],[5,205,123],
  "Divide 100 into twenty equal parts.","One twentieth is 5%. With two wholes the total is 205%.","Two stand heights are 120 cm. Another twentieth adds 3 cm, giving 123 cm.","ordered");
ask("Three quarters or three halves?","A full roll provides 40 stickers. A pupil has 60 stickers. Give the number of whole rolls, the fraction of a roll left over and the total as a percentage of a roll.","pcShare",[60,40],[1,"1/2",150],
  "Separate the first 40 stickers.","There are 20 stickers after one full roll, half of another 40.","This is one and a half rolls or 150%.","ordered");
ask("Comparing lengths of cable","One cable is 270 cm long. Take 120 cm as one unit. Give the length in mixed units as a whole number and a simplified fractional part, then its percentage of the unit.","pcShare",[270,120],[2,"1/4",225],
  "Two units take up 240 cm.","There are 30 cm left, or ~30/120=1/4~ of the unit.","Two and one quarter units give 225%.","ordered");
ask("Three forms past a whole","A container is marked at ~1\\frac78~ litres. Give the amount as a percentage of a litre, the number of millilitres and the millilitres needed to reach two litres.","pcAmount",[1000,187.5],[187.5,1875,125],
  "An eighth of a litre is 125 ml.","Seven eighths give 87.5%, so the mark is at 187.5% of a litre.","It is at ~1000+7\\times125=1875~ ml. One eighth, 125 ml, is still needed.","ordered");

section("Which amount is the reference?",reader,7,[52,54,56,58,64],"Name the whole before calculating a percentage. Account for non-overlapping parts.",
  ["Reverse a comparison","A tall tower is 30 cm and a short one is 20 cm. The tall tower is ~30/20=150\\%~ of the short one. In reverse, ~20/30=2/3~. The base changes when the comparison changes direction."]);
ask("Mass of a refill","A refill holds 145% of the usual 280 g. Give the extra mass and the total mass in grams.","s7ExtraGrid",[145,280,0],[126,406],
  "Build 45% from 40% and 5%.","Four tenths of 280 give 112 and 5% gives 14. This makes 126 extra grams.","The full mass is ~280+126=406~ g.","ordered");
ask("Reading a double bar","A model car goes 45 cm on its first run and 72 cm on its next run. Select the correct descriptions.","pcChange",[45,72],"The second distance is 160% of the first|The increase is 60% of the first|The first distance is 62.5% of the second",
  "Use the amount after the word ‘of’ as the base.","The new distance is ~72/45=1.6~ of the old. The increase is ~27/45=0.6~ of the old.","Reversing the comparison gives ~45/72=5/8=62.5\\%~.",
  ["The second distance is 160% of the first","The increase is 160% of the first","The increase is 60% of the first","The first distance is 40% of the second","The first distance is 62.5% of the second"]);
ask("Identify the denominator","The library had 90 visitors on Monday, 120 on Tuesday and 105 on Wednesday. To express Monday’s total as a percentage of Tuesday’s, which calculation should you use?","pcShare",[90,120],"90 ÷ 120 × 100",
  "Underline the day after ‘of’.","Tuesday’s 120 visitors are the reference amount.","Use ~90/120\\times100=75~. Wednesday’s count is irrelevant.",
  ["90 ÷ 120 × 100","120 ÷ 90 × 100","90 ÷ 105 × 100","30 ÷ 120 × 100"]);
ask("Swap the base","A large badge costs 80 cents and a small badge costs 64 cents. Give the small price as a percentage of the large one, then the large price as a percentage of the small one.","pcShare",[64,80],[80,125],
  "The first base is 80 cents and the second is 64 cents.","Use ~64/80=4/5~ to get 80%.","In reverse ~80/64=5/4~, which is 125%.","ordered");
ask("A price falls and returns","A $50 jacket is reduced to $40. Find the percentage decrease from $50 and the percentage increase from $40 needed to return to $50.","pcChange",[50,40],[20,25],
  "The difference stays at $10. The reference price changes.","A drop of $10 from $50 is ~10/50=20\\%~.","A rise of $10 on $40 is ~10/40=25\\%~.","ordered");
ask("Distance goal","A cycling goal is 32 km and the rider covers 44 km. Give the distance as a percentage of the goal and the percentage above the goal.","pcShare",[44,32],[137.5,37.5],
  "Use the target for both denominators.","The rider covers ~44/32=11/8~ of the goal, or 137.5%.","Subtract 100% to get 37.5% beyond the goal.","ordered");

ask("Three kinds of paint","A 500 ml pot contains 0.6% blue pigment, 1.4% white pigment and clear base. Give the three volumes in that order, in ml.","s7ZoomCell",[6,500,0],[3,7,490],
  "Both pigments are percentages of the entire pot.","One per cent is 5 ml. The two pigments occupy 3 ml and 7 ml.","Their total is 10 ml, leaving 490 ml of base.","ordered");
ask("Where do they go?","Of 800 letters, 62% go by rail and 37.5% by road. The rest go by air. Give the air percentage and the number sent by air.","pcAmount",[800,.5],[.5,4],
  "Each letter travels by exactly one method.","The known share is 99.5%. There is 0.5% left.","Half of one per cent of 800 gives 4 letters.","ordered");
ask("Count the extra seats","The first hall seats 160 people. A second hall seats 125% as many. Give the second capacity, their combined capacity and the combined capacity as a percentage of the first.","s7ExtraGrid",[225,160,0],[200,360,225],
  "The first hall counts as 100%.","The second has ~160+40=200~ seats. Together they have 360.","The combined capacity is ~100\\%+125\\%=225\\%~ of the first.","ordered");
ask("Plan the mosaic","A design uses 35% gold tiles, three eighths black tiles and the rest white. For 400 tiles give the black percentage, the white percentage and the number of white tiles.","s7EightShares",[3,400,0],[37.5,27.5,110],
  "Convert the black share before subtracting.","Three eighths give 37.5%. After 35% and 37.5% there is 27.5% left.","One per cent is 4 tiles. Multiply by 27.5 to get 110 white tiles.","ordered");
ask("Two printers","Printer A completes 80% of a 350-page job and printer B finishes the remaining pages. Give the page counts for A and B, then B’s output as a percentage of A’s.","pcAmount",[350,80],[280,70,25],
  "The last comparison has a different whole.","A completes ~350\\times0.8=280~ pages. B completes 70.","The last comparison uses 280 pages as its base. The fraction ~70/280=1/4~ means 25%.","ordered");
ask("Two different homes","One shelter has 60 animals, 40% of them cats. Another has 40 animals, 75% of them cats. Give the cat counts in order and the percentage of cats in the combined population.","pcAmount",[60,40],[24,30,54],
  "Find actual counts before combining groups.","The shelters house ~60\\times0.4=24~ and ~40\\times0.75=30~ cats.","The 54 cats are out of 100 animals in total, giving 54%.","ordered");
ask("Can all the votes fit?","Each of 200 voters has exactly one vote. The announced shares for three options are 48%, 37.5% and 15%. Give the sum of the percentages, the number of votes they would require and the excess number of votes.","pcAmount",[200,100.5],[100.5,201,1],
  "These are exact shares, with no rounding.","The shares total 100.5%. Each 1% means two votes.","The shares would need 201 votes, one more than available. The announcement cannot be correct.","ordered");
ask("Work back from the rest","In a box, 32% of the counters are yellow, 43% green and the other 60 are purple. Test this claim. Give the implied percentage purple, total count and green count, even if a count is impossible.","s7ColourHundred",[32,43,3,0],[25,240,103.2],
  "Check if the data can describe whole counters.","The remaining 25% represents 60, so there would be 240 counters.","But ~0.43\\times240=103.2~, so these exact shares cannot describe a box of whole counters.","ordered");

section("Total or extra?",reader,6,[66,70,74,75],"Use the wording to decide whether the original 100% must be added or removed.",
  ["Two labels","On a base of 40, a total of 160% gives 64. An increase by 160% adds 64 to the original 40, giving 104. Check the difference between the results against the base."]);
ask("Same label, two offers","A starter pack has 80 cards. Offer A has 150% of the starter count. Offer B has 150% more than the starter count. Give A, B and the difference in cards.","s7ExtraGrid",[150,80,0],[120,200,80],
  "In offer B, 150% describes the extra cards.","Offer A supplies ~1.5\\times80=120~ cards. Offer B adds 120 cards to 80, giving 200.","The difference is one starter pack, 80 cards.","ordered");
ask("Record a growth","A bean plant grows from 16 cm to 36 cm. Give the increase in cm, its percentage increase and its new height as a percentage of the initial height.","pcChange",[16,36],[20,125,225],
  "Compare the difference with 16.","The plant gains 20 cm, or ~20/16=125\\%~ of its initial height.","The whole plant is at ~100\\%+125\\%=225\\%~ of the initial height.","ordered");
ask("Booth attendance","Last year 320 people came to a booth. This year attendance increases by 12.5%. Give the extra visitors and this year’s total.","s7EightShares",[1,320,0],[40,360],
  "Use the fraction equivalent to 12.5%.","One eighth of 320 is 40 visitors.","Add the increase to get 360 visitors.","ordered");
ask("Stretch a spring","A spring is 25 cm long before loading. Its length increases by 8%. Give the increase in mm and its final length in mm.","pcMultiplier",[250,8],[20,270],
  "Convert the starting length to millimetres.","Start at 250 mm. Eight lots of 2.5 mm give an increase of 20 mm.","The final length is 270 mm.","ordered");
ask("A very small gain","A 2400 g parcel gains 0.5% in mass when wrapped. Give the added mass and the final mass in grams, then the final percentage of the unwrapped mass.","s7ZoomCell",[5,2400,0],[12,2412,100.5],
  "Use half of one per cent.","Half of 24 g is 12 g. Add this to get 2412 g.","Retaining the original 100% gives a final percentage of 100.5%.","ordered");
ask("Above double","The number of seats at a show increases by 115% from 200. Give the extra seats, the new number of seats and the total as a percentage of the original.","s7ExtraGrid",[215,200,0],[230,430,215],
  "The increase itself is greater than the old number.","The gain is ~200+30=230~ seats. Adding 200 gives 430 seats.","The new total represents ~100\\%+115\\%=215\\%~.","ordered");
ask("Find the starting stock","After an increase of 25%, a shop holds 375 notebooks. Find the stock for one quarter of the original amount, the original stock and the increase in notebooks.","s7ExtraGrid",[125,100,0],[75,300,75],
  "How many original quarters are in 125%? Test your starting stock on the board.","There are five quarters. Each contains ~375/5=75~ notebooks.","Four quarters give 300 notebooks originally. The extra quarter is 75 notebooks.","ordered");
ask("Compare two growth plans","A club has 64 members. Plan A increases membership by 50%. Plan B increases it to 175% of its present size. Give the target for A, the target for B and their positive difference.","s7ExtraGrid",[175,64,0],[96,112,16],
  "Aims of 150% and 175% are a quarter of the original apart.","A needs ~64+32=96~ members. B needs ~64+48=112~.","The targets differ by ~112-96=16~ members.","ordered");
ask("A fair comparison","Red team improves from 24 points to 36. Blue improves from 40 to 56. Give the two percentage increases, red first, then the positive gap in percentage points.","pcChange",[24,36],[50,40,10],
  "Use each team’s own starting score.","Red gains ~12/24=50\\%~ and blue gains ~16/40=40\\%~.","The gap is 10 percentage points. Red has the greater relative gain.","ordered");
ask("Read the original carefully","A 180 ml drink is replaced by a 315 ml drink. Give the new volume as a percentage of the old, the percentage increase and the extra volume in ml.","pcChange",[180,315],[175,75,135],
  "Write both comparisons over 180.","The ratio ~315/180=7/4~ gives 175%. The increase is 75%.","Check that ~315-180=135~ ml, three quarters of the original.","ordered");

section("Independent check",reader,5,[76,77,78],"Show how the base controls a small share, a large share and the size of an increase.");
ask("Exit · a speck of ink","One of 100 identical cells is split into ten strips. Two strips are inked. Give the percentage, the decimal share of the sheet and the inked area if the sheet has area 900 square centimetres.","s7ZoomCell",[2,900,0],[.2,.002,1.8],
  "There are 1000 strip-sized areas on the page.","Two thousandths of the page give 0.2% or 0.002.","The area is ~900\\times0.002=1.8~ square centimetres.","ordered");
ask("Exit · a larger screen","A screen has 225% of the area of a 360 square centimetre panel. Give its area in square centimetres and the percentage increase over the panel.","s7ExtraGrid",[225,360,0],[810,125],
  "Use two full panels and a quarter panel.","The area is ~720+90=810~ square centimetres.","Remove the first 100% to obtain an increase of 125%.","ordered");
ask("Exit · two ways to advertise","A 96-page notebook gets 24 extra pages. Give the percentage increase, the new page count and the new count as a percentage of the original.","pcChange",[96,120],[25,120,125],
  "Decide which page count represents 100%.","The increase is ~24/96=1/4~, so 25%. The notebook now has 120 pages.","The new total represents 125% of the old one.","ordered");

export const extremePercentsDeck=assemble(lowerLessons[51],groups,cards,{model:"s7ZoomCell",seed:[5,600,0]},{
  hook:"Can you colour half a per cent of a hundred square? How many boards would you need to show an increase of 150%?",
  objective:"Represent percentages below one and above one hundred. Compare exact shares and rounded labels, then calculate amounts and increases from the correct base.",
  success:"I can zoom in on one cell or add more boards, name my reference amount and explain the difference between a total and an increase.",
  codes:"7Nf.01 · 7Nf.05 · 7Nf.06",
  homework:"Design two labels for a refill that now contains 420 ml instead of 240 ml. Use a percentage of the original on one label and the percentage extra on the other. Sketch the grids and check both labels. Then calculate a 0.5% sample of each size.",
  examples,notes:[
    ["Zoom in","On a hundred square, one cell represents 1%. Half a cell is 0.5% of the whole square, or 0.005."],
    ["Zoom out","Keep the same size board for 100%. More than one board is possible. A percentage of 250% means two and a half boards."],
    ["Scale","Divide the reference amount by 100 to find 1%. Divide by 10 again to find 0.1%."],
    ["Exactness","A rounded decimal may look like an exact fraction. Multiply back before using an equality sign."],
    ["Base","To express A as a percentage of B, use ~100\\times A/B~. Reversing the comparison changes the denominator."],
    ["Change","An increase of 30% makes a total of 130%. If you know the final percentage, subtract 100% to find the percentage increase."]
  ]
});
