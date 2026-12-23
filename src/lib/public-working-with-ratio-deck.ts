import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {reduceParts} from "./public-working-with-ratio-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const ratio="ratio-simplifying",share="ratio-sharing",scale="ratio-scale",metric="mensuration-metric",
  flat="mensuration-flat",sphere="mensuration-spheres",rates="rates-flow-fuel";

function simplify(title:string,prompt:string,a:number,b:number,conversion?:string,rectangle=false){
  const {factor,left,right}=reduceParts(a,b);
  ask(title,prompt+" Give the ratio in simplest whole numbers, in this order.",
    rectangle?"wrWalk":"wrParts",rectangle?[left,right,factor,0]:[a,b,0],[left,right],
    conversion?"Use one common unit or denominator before reducing.":"Find the greatest number dividing both amounts.",
    (conversion?conversion+" ":"")+"The comparison is "+a+" : "+b+".",
    factor>1?"Divide both terms by "+factor+" to obtain "+left+" : "+right+".":"The terms share no factor greater than 1. Keep "+left+" : "+right+".","ordered");
}
section("Model and original",scale,2,[1],"A scale compares corresponding lengths in the same unit. Name the smaller model and the original before writing a ratio.",
  ["A model arch","A 3 cm model stands for a 4.5 m arch. Convert to get 3 : 450 and divide both terms by 3. The scale is 1 : 150."]);
ask("The observatory roof","A scale model of a hemispherical roof has radius 6 cm. The real radius is 12 m. Give the model diameter in cm and n for the scale ~1:n~.",
  "svSphere",[6,1,30],[12,200],"Rotate the half sphere. Use corresponding radii or corresponding diameters.",
  "The model diameter is 2 × 6 = 12 cm.",
  "The full radius is 1200 cm. The scale is 6 : 1200 = 1 : 200.","ordered");

section("Order and meaning",ratio,2,[4],"State what each term represents. Part to part and part to whole answer different questions.",
  ["A rack of bikes","If 8 bikes are blue and 12 are green, blue to green is 8 : 12 = 2 : 3. Blue to all is 8 : 20 = 2 : 5."]);
simplify("Badge colours","A tray holds 18 copper badges and 30 jade badges. Compare copper to jade.",18,30);
ask("Speed of a sorter","A sorter processes 42 parcels in 6 minutes at a steady rate. Give the parcels per minute and the number processed in 9 minutes.",
  "wrDouble",[1,7,6],[7,63],"Use one minute as a single step.",
  "The rate is 42 ÷ 6 = 7 parcels per minute.",
  "Nine steps give 9 × 7 = 63 parcels.","ordered");
simplify("Blue as part of the whole","A set contains 16 blue and 28 red counters. Compare blue counters to all counters.",16,44,"There are 16 + 28 = 44 counters.");

section("Follow a constant rate",rates,2,[6],"On a double number line, every step increases both quantities by corresponding amounts. Check which unit belongs on each line.",
  ["One fill cycle","In 3 minutes a pump supplies 21 litres. Steps of 1 minute and 7 litres show that 5 minutes supplies 35 litres at the same rate."]);
ask("A drawing of a footbridge","On a drawing 2 cm represents 5 m. Give the real lengths in metres represented by 6 cm and 14 cm.",
  "wrDouble",[2,5,3],[15,35],"Use steps of 2 cm.",
  "Three drawing steps represent 3 × 5 = 15 m.",
  "Seven steps represent 7 × 5 = 35 m.","ordered");
ask("Filling a pond","In 4 minutes a pump supplies 30 litres at a constant rate. Give the rate in litres per minute and the volume supplied in 14 minutes.",
  "wrDouble",[1,7.5,4],[7.5,105],"One minute is a quarter of the first interval.",
  "The rate is 30 ÷ 4 = 7.5 litres per minute.",
  "At that rate 14 minutes gives 14 × 7.5 = 105 litres.","ordered");
ask("Copy a pattern","A repeating pattern has 3 leaves for every 5 flowers. Give the number of leaves in eight complete repeats and the number of flowers for 36 leaves.",
  "wrDouble",[3,5,8],[24,60],"Read the two scales at different step numbers.",
  "Eight repeats contain 8 × 3 = 24 leaves.",
  "36 leaves require 12 repeats and therefore 12 × 5 = 60 flowers.","ordered");

section("Choose the denominator",ratio,3,[8,15],"Add the parts only if the requested comparison includes the whole. Reverse the order of the terms when the question reverses the objects.",
  ["Compare a club","A club has 7 beginners for every 4 experienced players. The ratio experienced to total is 4 : 11 and the fraction who are beginners is ~7/11~."]);
ask("From strips to a fraction","One flag has 5 equal gold strips and 7 equal blue strips. Give the numerator and denominator of the fraction that is blue in simplest form.",
  "wrParts",[5,7,0],[7,12],"Count all equal strips before choosing the denominator.",
  "Seven strips are blue out of 5 + 7 = 12.",
  "The fraction is ~7/12~, already reduced.","ordered");
simplify("Two widths","Compare a width of 45 cm with a width of 1.2 m.",45,120,"The second width is 120 cm.");
simplify("Switch the order","A rail rack has 28 small and 42 large hooks. Compare large to small.",42,28);
simplify("Where the seats are","A hall has 72 floor seats and 48 balcony seats. Compare balcony seats to all seats.",48,120,"Add 72 and 48 to get 120 seats.");
simplify("A missed shot","A team scores on 27 out of 45 attempts. Compare the number of misses to the number of goals.",18,27,"Subtract 27 from 45 to find 18 misses.");
simplify("Returning books","Of 84 books, 63 were returned on time. Compare books returned on time to all the books.",63,84);
simplify("The other fraction","Five ninths of a panel is clear. Compare the clear part with the rest.",5,4,"Out of 9 equal parts the remaining number is 9 − 5 = 4.");
simplify("Mixed collection","A kit contains 6 red, 9 blue and 15 clear lenses. Compare red and blue together to all lenses.",15,30,"The coloured group contains 15 lenses and the whole kit contains 30.");
ask("Total from the ratio","White and black squares are in the ratio 3 : 7. There are 21 white squares. Give the number of black squares and the total number.",
  "wrParts",[21,49,0],[49,70],"Find the number of squares represented by one part.",
  "One part is 21 ÷ 3 = 7. Black squares number 7 × 7 = 49.",
  "The total is 21 + 49 = 70.","ordered");
ask("The reverse question","A park has 36 fruit trees and 24 other trees. Express fruit trees as a fraction of all trees in lowest terms, giving numerator then denominator.",
  "wrParts",[36,24,0],[3,5],"Use 60 as the original denominator.",
  "The fraction is ~36/60~.",
  "Divide both numbers by 12 to obtain ~3/5~.","ordered");

section("Simplify using common factors",ratio,2,[23],"Divide every term by the same positive number. A ratio in simplest integer form has no common factor greater than one.",
  ["One step or two","Simplify 42 : 66 by dividing first by 2, then by 3. This gives 21 : 33 and then 7 : 11. Dividing by 6 gives the same result at once."]);
simplify("Hiking groups","Compare 24 adult walkers with 36 junior walkers.",24,36);
simplify("A jar of tiles","Compare 56 square tiles with 42 triangular tiles.",56,42);
simplify("Two tour groups","Compare the 45 visitors on Saturday with the 75 visitors on Sunday.",45,75);
simplify("A shared prime factor","Compare two piles containing 26 and 39 cards.",26,39);
simplify("After cancellation","Compare a score of 63 points with a score of 81 points.",63,81);
simplify("A reverse comparison","Red lanterns number 96 and green lanterns 60. Compare green to red.",60,96);
simplify("No shared divisor","Compare two collections with 17 and 28 coins.",17,28);
simplify("The second tray","Two trays contain 108 and 72 screws. Compare their contents, second to first.",72,108);

section("Use rectangles",flat,2,[27],"Match the horizontal length with the vertical length. Walk two adjacent sides and then the full boundary to see which lengths are repeated.",
  ["Side ratio","A 12 cm by 16 cm rectangle has horizontal to vertical ratio 3 : 4. Its perimeter is twice the sum of the two lengths."]);
simplify("A notice board","A board is 30 cm across and 18 cm high. Compare its horizontal length to its height.",30,18,undefined,true);
simplify("A tile sample","A rectangular tile is 28 cm wide and 21 cm tall. Compare width to height.",28,21,undefined,true);
simplify("Turn a poster","After a poster is rotated a quarter-turn, the previous height of 36 cm becomes the width and the previous width of 48 cm becomes the height. Compare new width to new height.",36,48,undefined,true);
simplify("Equal sides","A square frame has side 22 cm. Compare a horizontal side to a vertical side.",22,22,undefined,true);

section("Clear decimal places and denominators",ratio,3,[35,38],"Multiply both terms by one suitable power of ten or common denominator. Then reduce the resulting whole numbers.",
  ["Two fractions","For ~\\frac23:\\frac58~, multiply both terms by 24. The result is 16 : 15. Do not invert both fractions."]);
simplify("Two decimal lengths","Compare 1.8 cm with 4.2 cm.",18,42,"Multiply both lengths by 10 for the ratio.");
simplify("A decimal and an integer","Compare 0.75 kg with 3 kg.",75,300,"Multiply the two terms by 100.");
simplify("Decimal masses","Compare 2.4 g with 0.9 g.",24,9,"Multiplication by 10 gives integers.");
simplify("Two small doses","Compare 0.08 ml with 0.14 ml.",8,14,"Clear hundredths by multiplying both terms by 100.");
simplify("A fractional length","Compare ~\\frac34~ m with ~\\frac12~ m.",3,2,"In quarters of a metre these lengths are 3 and 2.");
simplify("Two portions","Compare ~\\frac56~ of a cake with ~\\frac23~ of the same cake.",5,4,"Sixths give 5 parts and 4 parts.");
simplify("A common denominator","Compare ~\\frac38~ of a strip with ~\\frac5{12}~ of it.",9,10,"Multiply both fractions by 24.");
simplify("Mixed values","Compare ~1\\frac12~ hours to ~2\\frac14~ hours.",6,9,"There are 6 and 9 quarter-hours.");
simplify("Fractions and decimals","Compare ~\\frac7{10}~ kg with 0.35 kg.",70,35,"Write 0.70 and 0.35 in hundredths.");
simplify("A half and an eighth","Compare ~2\\frac12~ litres to ~1\\frac18~ litres.",20,9,"Multiply both quantities by 8 to count eighths.");

section("Match the units",metric,4,[40,49],"Use matching units for like quantities. Squaring a length conversion gives an area conversion and cubing it gives a volume conversion.",
  ["A square on a scale","A square metre contains 10 000 square centimetres. To compare ~0.02\\,\\mathrm{m}^2~ with ~500\\,\\mathrm{cm}^2~, use 200 : 500 = 2 : 5."]);
simplify("A ribbon and a cord","Compare 84 cm with 1.4 m.",84,140,"Convert 1.4 m to 140 cm.");
simplify("Compare lesson lengths","Compare a 50-minute lesson with an 80-minute lesson.",50,80);
simplify("A day and a night","Compare 9 hours with the remaining hours in a 24-hour day.",9,15,"There are 24 − 9 = 15 hours remaining.");
simplify("A pair of sessions","Compare 1 hour 15 minutes with 2 hours.",75,120,"Write both times in minutes.");
simplify("Mass of two parcels","Compare 1.35 kg with 900 g.",1350,900,"Use 1350 g for the first mass.");
simplify("Juice jugs","Compare 35 cl with 1.05 litres.",35,105,"One litre is 100 cl, so 1.05 litres is 105 cl.");
simplify("The shorter walk","Compare a walk of 0.8 km with a walk of 2 km.",8,20,"Multiply both values by 10.");
simplify("Timetable choice","Compare 35 minutes with three quarters of an hour.",35,45,"Three quarters of 60 minutes is 45 minutes.");
simplify("Unequal pieces","Compare ~\\frac49~ of a roll with the rest of the same roll.",4,5,"There are 9 − 4 = 5 ninths left.");
simplify("An area conversion","Compare ~0.12\\,\\mathrm{m}^2~ with ~750\\,\\mathrm{cm}^2~.",1200,750,"One square metre contains 10 000 square centimetres. The first area is 1200 square centimetres.");
simplify("A volume conversion","Compare ~1.6\\,\\mathrm{cm}^3~ with ~640\\,\\mathrm{mm}^3~.",1600,640,"Each cubic centimetre contains 1000 cubic millimetres. The first volume is 1600 cubic millimetres.");

section("Scale up an equivalent pair",ratio,2,[53],"An equivalent ratio scales every term by the same factor. The cross products provide an independent check for positive quantities.",
  ["Fill the second space","If ~5:8=35:x~, multiply 5 by 7 to obtain 35. The missing term is 8 × 7 = 56. Check 5 × 56 = 8 × 35."]);
simplify("Find the basic pattern","The pattern 54 : 90 is several copies of one smallest whole-number pattern.",54,90);
function missing(title:string,a:number,b:number,multiplier:number,first=false){
  const c=a*multiplier,d=b*multiplier,unknown=first?c:d,known=first?d:c;
  const equation=first?a+":"+b+"=x:"+d:a+":"+b+"="+c+":x";
  ask(title,"In ~"+equation+"~, give the multiplier from the left pair to the right pair and then the missing number x.",
    "wrMissing",[a,b,first?c-1:c,first?d:d-1],[multiplier,unknown],"Use the two corresponding known terms. Verify with cross products.",
    "The multiplier is "+known+" ÷ "+(first?b:a)+" = "+multiplier+".",
    "So x = "+(first?a:b)+" × "+multiplier+" = "+unknown+". Both cross products are "+a*d+".","ordered");
}
missing("Scale a pair of integers",4,7,5);
missing("Complete the first position",9,2,6,true);
missing("A factor of eight",3,11,8);
missing("Keep the larger term first",13,5,4,true);
missing("A single unit on the left",1,12,7);
missing("The second term is one",8,1,9,true);
missing("Start with a common divisor",6,15,3);
missing("An unreduced pair",14,21,2,true);


section("Scale down or use a fractional multiplier",ratio,4,[61,66],"A multiplier can be less than one or lie between whole numbers. Divide known corresponding terms in the direction of the arrow.",
  ["Reduce in one step","In ~18:30=x:10~ the multiplier is ~10/30=1/3~. The first new term is ~18/3=6~."]);
missing("Halve both terms",18,26,0.5);
missing("A quarter of each amount",36,28,0.25,true);
missing("Three quarters of a pair",20,12,0.75);
missing("Compare a half-scale sketch",17,8,0.5,true);
missing("Keep a decimal in the answer",5,9,1.5);
missing("Increase each by the same factor",6,14,2.5,true);
missing("A non-integer first term",2.5,4,6);
missing("Both terms below five",1.25,3.5,4,true);
missing("A quarter-unit step",1.5,2.25,8);
missing("Choose the correct direction",8,12,1.25,true);

section("Check a proposed ratio",ratio,3,[71,74],"Two ratios a : b and c : d are equal when the cross products ad and bc match. For a missing term, divide by the known factor attached to it.",
  ["Near miss","The ratios 5 : 8 and 16 : 26 look close. But 5 × 26 = 130 and 8 × 16 = 128. The second term paired with 16 should be 25.6."]);
ask("Equal or just close?","For 6 : 11 and 18 : 34, find the products of the outer terms and the inner terms, in that order.",
  "wrMissing",[6,11,18,34],[204,198],"Compare the first with the last and the two middle numbers with each other.",
  "The outer product is 6 × 34 = 204.",
  "The inner product is 11 × 18 = 198. The proposed ratios differ.","ordered");
ask("Repair the final term","For 8 : 13 = 24 : x, give the known cross product and then x.",
  "wrMissing",[8,13,24,37],[312,39],"Set 8x equal to the product of 13 and 24.",
  "The known product is 13 × 24 = 312.",
  "Dividing by 8 gives x = 39.","ordered");
ask("A recipe audit","Flour and seeds should be in the ratio 12 : 5. A batch has 84 g of flour and 32 g of seeds. Give the required seed mass and how many grams to add.",
  "wrMissing",[12,5,84,32],[35,3],"Keep the flour fixed and scale up by 84 ÷ 12.",
  "Seven sets of 5 g give 35 g of seeds.",
  "The batch needs 35 − 32 = 3 g more.","ordered");
ask("The missing first term","A paint mix must satisfy 7 : 9 = x : 54. Find x and then the sum of the two terms on the right.",
  "wrMissing",[7,9,40,54],[42,96],"Multiply 7 by the factor that maps 9 to 54.",
  "The factor is 6, so x = 7 × 6 = 42.",
  "The new total is 42 + 54 = 96.","ordered");
ask("Undo a faulty increase","A pair 15 : 24 has been changed to 25 : 34 by adding ten to each term. Keep 25 fixed. Give the correct second term and its increase from 34.",
  "wrMissing",[15,24,25,34],[40,6],"The correct outer product equals 24 × 25.",
  "Divide 24 × 25 by 15 to obtain 40.",
  "Increase 34 by 6. Adding the same amount to both original terms changed the ratio.","ordered");

section("Reason about mixtures",ratio,3,[78],"Write a separate part for each ingredient. A ratio of ingredient to ingredient must be converted into ingredient to whole to give a fraction.",
  ["Two juices","Apple and pear in ratio 4 : 3 have 7 parts in total. A 210 ml glass contains 120 ml of apple and 90 ml of pear, assuming the volumes add."]);
ask("A clay blend","Red and white clay are mixed in the mass ratio 5 : 3. Give the number of equal parts in the mix and the percentage of red clay.",
  "wrParts",[5,3,0],[8,62.5],"First find the whole, then calculate the percentage of that whole.",
  "The blend contains 5 + 3 = 8 parts.",
  "Red clay accounts for 5 ÷ 8 × 100 = 62.5%.","ordered");
ask("Syrup for a jug","Syrup to water is 2 : 7 by volume. A jug uses 140 ml of syrup. Assuming volumes add, give the water volume and total volume in ml.",
  "wrDouble",[20,70,7],[490,630],"Two parts make 140 ml.",
  "One part is 70 ml, so seven parts give 490 ml of water.",
  "Add 140 and 490 to get 630 ml.","ordered");
ask("Check a metal sample","A sample has 84 g copper and 36 g zinc. Give its total mass and copper percentage.",
  "wrParts",[84,36,0],[120,70],"Use the whole sample as the denominator.",
  "The sample weighs 84 + 36 = 120 g.",
  "Copper accounts for 84 ÷ 120 × 100 = 70%.","ordered");
ask("Add just one colour","A dye mix has 40 g yellow and 60 g blue. Add yellow only until the masses are in the ratio 3 : 2. Give the final yellow mass and the amount added, in grams.",
  "wrMissing",[3,2,40,60],[90,50],"Keep the blue mass fixed throughout.",
  "Two parts weigh 60 g, giving a 30 g part. Three parts of yellow weigh 90 g.",
  "Subtract the original yellow mass to get 90 − 40 = 50 g added.","ordered");
ask("Equal batches","One 100 g sample is 40% silver and another 100 g sample is 70% silver. Give the total mass of silver in grams and the percentage of silver after mixing.",
  "wrParts",[40,70,0],[110,55],"Add the silver masses. The whole now weighs 200 g.",
  "The combined mass of silver is 40 + 70 = 110 g.",
  "The percentage is 110 ÷ 200 × 100 = 55%.","ordered");

section("Work on a 24-part scale",ratio,3,[80],"In these questions c carat gold contains c parts of gold by mass in 24 parts of alloy. The rest consists of other metals.",
  ["A 16 carat sample","The gold fraction is ~16/24=2/3~. Of 45 g of alloy, 30 g is gold and 15 g is other metals."]);
ask("A small pendant","A 32 g pendant is made from 18 carat gold. Give the masses of gold and other metals in grams.",
  "wrAlloy",[18,32,0],[24,8],"Use the fraction 18 out of 24 of the mass.",
  "Gold makes up three quarters of 32 g, which is 24 g.",
  "The other metals weigh 32 − 24 = 8 g.","ordered");
ask("Unknown purity","A 40 g sample contains 15 g gold. Give the carat number and the mass of other metals in grams.",
  "wrAlloy",[12,40,0],[9,25],"Convert the fraction 15 out of 40 into a fraction out of 24.",
  "The carat number is 24 × 15 ÷ 40 = 9.",
  "The balance of the mass is 40 − 15 = 25 g.","ordered");
ask("Gold to other metals","For a 14 carat alloy, give the simplest whole-number ratio of gold to other metals by mass.",
  "wrAlloy",[14,24,0],[7,5],"Subtract the gold parts from 24.",
  "There are 14 parts of gold to 10 parts of other metals.",
  "Divide by 2 to obtain 7 : 5.","ordered");
ask("Gold to total alloy","For a 22 carat alloy, give the simplest whole-number ratio of gold mass to total mass.",
  "wrAlloy",[22,24,0],[11,12],"The second term is all 24 parts.",
  "Gold to total is 22 : 24.",
  "Halving both terms gives 11 : 12.","ordered");

section("Change the recipe",share,4,[90],"Identify the amount that stays fixed, or keep track of every ingredient as you combine batches. Percentages of unequal masses must be weighted.",
  ["Adding water","A 120 ml drink has juice to water 1 : 2. Its 40 ml of juice stays fixed. A 1 : 4 drink needs 160 ml water, so add 80 ml to the original 80 ml of water."]);
ask("A weaker drink","A drink has 60 ml juice and 150 ml water. Add water until juice to water is 1 : 4. Give the water added and final volume in ml. Assume volumes add.",
  "wrMissing",[1,4,15,37.5],[90,300],"Use the fixed juice volume as one part. The model uses units of 4 ml.",
  "The water must total 4 × 60 = 240 ml. Add 240 − 150 = 90 ml.",
  "The final drink contains 60 + 240 = 300 ml.","ordered");
ask("A heavier batch","A 300 g alloy contains 20% tin. Add 100 g of a 60% tin alloy. Give the new tin mass in grams and the new percentage.",
  "wrParts",[60,60,0],[120,30],"Calculate the mass of tin in each batch separately.",
  "The batches contribute 60 g each, giving 120 g tin.",
  "The whole is 400 g, so the new percentage is 120 ÷ 400 × 100 = 30%.","ordered");
ask("Stones in a mosaic","A mosaic uses white and black stones in ratio 7 : 5. There are 18 more white stones than black. Give the numbers of white and black stones.",
  "wrDouble",[7,5,4],[63,45],"The difference represents two equal parts.",
  "Two parts give 18, so one part is 9.",
  "The numbers are 7 × 9 = 63 and 5 × 9 = 45.","ordered");
ask("Link two recipes","A mix has flour to oats 3 : 2 and oats to seeds 4 : 1. If there are 12 g of seeds, give the masses of flour and oats in grams.",
  "wrDouble",[6,4,12],[72,48],"Make the oats term 4 in both ratios.",
  "The joint ratio is 6 : 4 : 1. One part is 12 g.",
  "Flour weighs 6 × 12 = 72 g and oats weigh 4 × 12 = 48 g.","ordered");
ask("Remove a well-mixed portion","A 240 g mixture contains nuts and raisins in ratio 3 : 5. Exactly one quarter is removed in the same ratio. Give the masses of nuts and raisins left, in grams.",
  "wrShare",[180,3,5,0,0],[67.5,112.5],"The same ratio applies to the three quarters left.",
  "The remaining 180 g consists of 8 parts of 22.5 g.",
  "Three parts weigh 67.5 g and five parts weigh 112.5 g.","ordered");
ask("Add a third ingredient","A 120 g mix has two ingredients in ratio 2 : 3. A third is added until the ratio is 2 : 3 : 4. Give the mass added and final mass in grams.",
  "wrShare",[216,2,3,4,0],[96,216],"The first five parts still weigh 120 g.",
  "One part weighs 24 g, so the new ingredient weighs 4 × 24 = 96 g.",
  "Adding to the original gives 120 + 96 = 216 g.","ordered");
ask("Melt two pieces","A jeweller combines 24 g of 18 carat gold and 48 g of 12 carat gold without loss. Give the mass of gold in grams and the carat number of the new alloy.",
  "wrAlloy",[18,24,0],[42,14],"Work in grams of pure gold before returning to the scale of 24.",
  "The pieces contribute 18 g and 24 g, so the total gold mass is 42 g.",
  "There are 72 g altogether. The carat number is 24 × 42 ÷ 72 = 14.","ordered");

function split(title:string,prompt:string,unit:string,total:number,a:number,b:number,c=0){
  const parts=a+b+c,one=total/parts,terms=c?[a,b,c]:[a,b],amounts=terms.map(n=>n*one);
  ask(title,prompt+" Use the ratio "+terms.join(" : ")+". Give the shares in that order"+(unit?" in "+unit:"")+".",
    "wrShare",[total,a,b,c,0],amounts,"Add all ratio terms before dividing the total.",
    "There are "+terms.join(" + ")+" = "+parts+" equal parts. One part is "+total+" ÷ "+parts+" = "+one+".",
    "Multiplying gives "+terms.map((n,i)=>n+" × "+one+" = "+amounts[i]).join(", ")+". Check the sum is "+total+".","ordered");
}
section("Share between two recipients",share,3,[95],"Divide the total by the sum of the ratio terms. Multiply that part value by each term. Check both the sum and the order of the shares.",
  ["A budget split","Two teams split $175 in ratio 3 : 4. The seven parts are worth $25 each, so the teams receive $75 and $100."]);
split("Badge allocation","Divide 84 badges between two houses.","",84,2,5);
split("Timber lengths","Cut 156 cm of timber into two pieces with no loss.","cm",156,5,8);
split("Club grant","Divide a grant of $375 between two projects.","dollars",375,7,8);
split("Garden beds","Divide 144 square metres between herbs and vegetables.","square metres",144,3,5);
split("An awkward total","Two groups divide 75 litres of water.","litres",75,2,4);
split("Test bench","Divide 105 minutes between assembly and testing.","minutes",105,4,3);
split("Two destinations","Divide 550 parcels between two depots.","",550,6,5);
split("A fractional share","Pour 63 litres of water into two tanks.","litres",63,3,5);
section("Share among three recipients",share,3,[99],"Three terms mean three shares. Use their sum as the divisor, even when two of the recipients take equal amounts.",
  ["Three lengths","A rope of 132 cm is cut in ratio 2 : 3 : 6. Each of the eleven parts measures 12 cm, so the pieces measure 24, 36 and 72 cm."]);
split("Library shelves","Distribute 120 books among three shelves.","",120,2,3,5);
split("Three seed mixes","Divide 315 g of seed among three containers.","grams",315,1,3,5);
split("Stage lights","A stage uses 96 lamps in three colours.","",96,5,2,1);
split("A grant for three teams","Divide $840 among three teams.","dollars",840,3,7,4);
split("Concert seating","Assign 270 seats to three groups.","",270,4,4,7);
split("Course of study","Share 165 minutes among reading, practice and checking.","minutes",165,5,8,2);
split("Three-way delivery","Three sites divide 350 kg of aggregate.","kg",350,2,5,7);
split("Part litres","Share 45 litres among three containers.","litres",45,1,2,3);

section("Work back from a difference",share,3,[107],"A difference between shares corresponds to a difference of terms. The total corresponds to their sum.",
  ["Comparing grants","Two grants in ratio 3 : 8 differ by $125. The difference is five parts, so one part is $25. Their combined value is 11 × $25 = $275."]);
ask("Two bands","Green and purple bands are in the ratio 5 : 8. There are 27 more purple bands. Give the green count and the total count.",
  "wrShare",[117,5,8,0,0],[45,117],"The difference represents three parts.",
  "A part is 27 ÷ 3 = 9 bands. Green accounts for 45.",
  "There are 13 × 9 = 117 in all.","ordered");
ask("Buses on three lines","Bus counts are in ratio 2 : 4 : 7. The third line has 25 more buses than the first. How many buses serve the second line and how many serve all three?",
  "wrShare",[65,2,4,7,0],[20,65],"The first and last terms differ by five.",
  "Five parts represent 25 buses, so the second line has 4 × 5 = 20.",
  "The combined fleet has 13 × 5 = 65 buses.","ordered");
ask("From the largest amount","Three pots receive money in ratio 4 : 5 : 9. The largest receives $198. Give the other two shares in ratio order, in dollars.",
  "wrShare",[396,4,5,9,0],[88,110],"Here one known share gives the value of nine parts.",
  "Divide 198 by 9 to get $22 per part.",
  "Four parts give $88 and five give $110.","ordered");
ask("Spare paving stones","A builder keeps 12 of 180 stones in reserve. The rest are divided between two paths in ratio 3 : 4. Give the amounts used on the two paths.",
  "wrShare",[168,3,4,0,0],[72,96],"Subtract the reserve before dividing the total.",
  "The available number is 168, so each of seven parts contains 24 stones.",
  "The paths take 72 and 96 stones. Adding the reserve recovers 180.","ordered");

section("From sides to perimeter",flat,3,[111,113],"For a rectangle the perimeter contains two of each side. A triangle uses its three side lengths once each.",
  ["A closed border","A 54 cm rectangle perimeter with side ratio 4 : 5 has half-perimeter 27 cm. The nine parts on adjacent sides each measure 3 cm, giving side lengths 12 and 15 cm."]);
ask("Frame a photograph","The horizontal and vertical sides of a rectangle are in ratio 7 : 4. Its perimeter is 110 cm. Find its horizontal and vertical lengths in cm.",
  "wrWalk",[7,4,5,0],[35,20],"Walk the frame once and count how often each term appears.",
  "Two adjacent sides total 55 cm, representing 11 parts of 5 cm each.",
  "The side lengths are 35 and 20 cm. Twice their sum is 110 cm.","ordered");
ask("An allotment","The side lengths of a rectangular plot are in ratio 3 : 5. A full circuit is 128 m. Give the shorter side in metres and the area in square metres.",
  "wrWalk",[3,5,8,0],[24,960],"Use half the circuit for the sum of the two different sides.",
  "One part is 64 ÷ 8 = 8 m, so the sides are 24 m and 40 m.",
  "The area is 24 × 40 = 960 square metres.","ordered");
ask("A triangular walk","The three sides of a triangle are in ratio 4 : 5 : 7 and the perimeter is 192 m. Give the shortest and longest sides in metres.",
  "wrShare",[192,4,5,7,0],[48,84],"Add the three terms. There is one copy of each side.",
  "The 16 parts each represent 192 ÷ 16 = 12 m.",
  "Four parts give 48 m and seven give 84 m.","ordered");

section("Extended · compare lengths, areas and volumes",sphere,4,[114,115],"Scaling all lengths by a factor k scales areas by its square and volumes by its cube. For spheres compare the radii in the same units.",
  ["A sphere at three times the radius","From ~A=4\\pi r^2~ and ~V=\\frac43\\pi r^3~, tripling the radius multiplies area by 9 and volume by 27. The constants cancel in each comparison."]);
ask("A rectangular enlargement","A 4 cm by 7 cm rectangle is enlarged to 8 cm by 14 cm. Which statements are correct?",
  "wrWalk",[4,7,2,0],"The perimeter doubles|The area is four times the original","Compare corresponding sides, then their sums and products.",
  "Each side doubles, so the perimeter rises from 22 cm to 44 cm.",
  "The area rises from 28 to 112 square centimetres, a factor of 4.",
  ["The perimeter doubles","The area doubles","The area is four times the original","The side ratio changes"]);
ask("A pair of spherical beads","Two solid spheres have radii 3 mm and 6 mm. Compare smaller to larger. Which ratios are correct?",
  "svSphere",[3,0,25],"Surface area 1 : 4|Volume 1 : 8","Turn the model and double its radius. Compare like measures.",
  "The radius ratio is 1 : 2. Squaring gives the surface area ratio 1 : 4.",
  "Cubing gives the volume ratio 1 : 8.",
  ["Surface area 1 : 2","Surface area 1 : 4","Volume 1 : 8","Volume 1 : 6"]);
ask("Replace the sphere","A sphere of radius 4 cm is replaced by one of radius 12 cm. Give the multipliers for surface area and volume in that order.",
  "svSphere",[4,0,42],[9,27],"Find the linear multiplier first.",
  "The radius triples. Surface area is multiplied by ~3^2=9~.",
  "Volume is multiplied by ~3^3=27~.","ordered");

section("Independent check",ratio,5,[117,118,119],"Check the unit conversion, reconstruct a missing term and finish by checking the sum of three shares.");
ask("Exit · capacity units","Compare 0.48 litres to 720 ml. Give the simplest whole-number ratio in this order.",
  "wrParts",[480,720,0],[2,3],"Change the first amount to millilitres.",
  "The comparison is 480 ml to 720 ml.",
  "Divide both terms by 240 to get 2 : 3.","ordered");
ask("Exit · missing amounts","In 9 : 14 = 63 : x, give the common multiplier and then x.",
  "wrMissing",[9,14,63,91],[7,98],"Compare the first terms of the two ratios.",
  "The multiplier is 63 ÷ 9 = 7.",
  "Multiply the second term by the same factor to get 14 × 7 = 98.","ordered");
ask("Exit · three wards","A nursery shares 252 trees among three wards in the ratio 2 : 3 : 7. Give all three counts in that order.",
  "wrShare",[252,2,3,7,0],[42,63,147],"Divide the total by the sum of the terms.",
  "There are 12 parts. One part is 252 ÷ 12 = 21 trees.",
  "The wards receive 42, 63 and 147 trees. Their sum is 252.","ordered");

export const workingRatioDeck=assemble(course[114],groups,cards,{model:"wrParts",seed:[12,18,0]},{
  hook:"A jeweller adds the same mass to two unequal piles. Does the ratio stay the same? Test the idea with two strips.",
  objective:"Simplify ratios in common units, find missing terms, share a total and solve problems about rates, mixtures and measures.",
  success:"I can name the quantities in order, decide what one part represents and verify my answers by totals or equal products.",
  codes:"C1.11 / E1.11 · C1.12 / E1.12 · C4.3 / E4.3 · C5.1 / E5.1 · C5.4 / E5.4 · E4.4",
  homework:"Mix two colours on paper in ratio 4 : 7 for a 330 ml batch. Calculate the amounts. Work out how much of the first colour would make the mixture 1 : 1. Invent a three-colour version with the same total and check your shares.",
  examples,notes:[
    ["Order","In a : b, the first term belongs to the first named quantity. For the first part as a fraction of the total use ~a/(a+b)~."],
    ["Units","Convert like measures to the same unit. Clear fractions using a common denominator. Remove shared factors. For a scale of 1 : n, divide both lengths by the model length."],
    ["Equivalence","Multiply or divide every term by the same positive factor. Check ~a:b=c:d~ by verifying ~ad=bc~."],
    ["Sharing","Divide by the sum of the terms if you know the whole. If you know the difference, use the difference of the corresponding terms."],
    ["Mixtures","Track the mass of each component. In c carat gold, the fraction of gold by mass is ~c/24~."],
    ["Dimensions","Use the full boundary for a perimeter. The same length multiplier enters twice for area and three times for volume."]
  ]
});
