import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-ratio-proportion";

section("Getting started · keep the order",reader,6,[1,2,3,5,7,8],"Name the first and second categories before writing the comparison. Equivalent ratios multiply every term by the same positive number. Use a separate answer box for each term.",
  ["A bag of counters","A bag contains 10 stars and 15 moons. Stars to moons is ~10:15=2:3~. Stars to all counters is instead ~10:25=2:5~."]);
const packs="s7MakePacks",equal="s8EqualGroups",unit="s8RatioUnits",mix="s7FairMix",rect="s8OverlayRects",share="s7ShareClue";
ask("Read two colours","A tray has 8 green circles and 12 red squares. Enter the green to red ratio as counts before simplifying.",packs,[8,12,4],[8,12],
  "Find green first.","The eight circles are green.","Twelve squares are red, giving ~8:12~.","ordered");
ask("Change the order","Another tray has 15 green circles and 10 red squares. Give red to green in simplest whole numbers.",packs,[15,10,5],[2,3],
  "Squares now come first.","Start from ~10:15~.","Divide both counts by five for ~2:3~.","ordered");
const simple="Give the simplest whole-number ratio in the stated order.";
function reduce(title:string,values:number[],h:number,answer:number[],extra=""){
  const raw=values.join(":"),out=answer.join(":");
  ask(title,"Simplify ~"+raw+"~ to whole numbers with no common factor above one.",equal,[values[0],values[1],values[2]??0,Math.min(200,Math.max(1,Math.floor(h/2)))],answer,
    extra||"Find a factor of every term. Check that no greater factor works.",
    "The highest common factor of the terms is "+h+".",h===1?"The ratio is already in simplest form, ~"+out+"~.":"Divide every term by "+h+" to get ~"+out+"~. Multiplying back recovers all the original terms.","ordered");
}
reduce("Make small groups",[14,21],7,[2,3]);
reduce("One term divides another",[36,9],9,[4,1]);
reduce("Keep a one",[16,80],16,[1,5]);
reduce("A common multiple of six",[42,30],6,[7,5]);
ask("One part","Share 84 tokens in the ratio ~3:4~. Give the total number of ratio parts and the size of one part.",share,[3,4,84,1,0],[7,12],
  "Count both sets of parts.","There are ~3+4=7~ equal parts.","Each part contains ~84/7=12~ tokens.","ordered");
ask("Two lengths","Split a 90 cm strip in the ratio ~2:3~. Give the lengths in cm in that order.",share,[2,3,90,1,0],[36,54],
  "Divide the length into five equal parts.","One part is ~90/5=18~ cm.","Two and three parts give 36 cm and 54 cm. They total 90 cm.","ordered");

section("Convert before comparing",reader,5,[9,10,12,14],"Choose a single unit for quantities of the same kind. In this section keep the converted pair before any cancelling.",
  ["Millimetres or centimetres","A length of 4 cm and another of 65 mm give ~40:65~ in millimetres. Converting both to centimetres instead gives ~4:6.5~, which represents the same comparison."]);
ask("Centimetres","Write 1.35 m and 90 cm as a pair of lengths in centimetres, in order.",unit,[1.35,90,2,0],[135,90],
  "Use 100 cm for 1 m.","Multiply 1.35 by 100 for 135 cm.","The second length stays at 90 cm.","ordered");
ask("Minutes","Express 45 minutes and 1.5 hours in minutes, in order.",unit,[1.5,45,1,1],[45,90],
  "Each hour contains 60 minutes.","Keep 45 first.","~1.5\\times60=90~ minutes.","ordered");
ask("Grams","Give 0.72 kg and 480 g as a pair in grams.",unit,[.72,480,3,0],[720,480],
  "Use 1000 grams in a kilogram.","~0.72\\times1000=720~ g.","The pair is 720 and 480 grams.","ordered");
ask("Millilitres","Give 375 ml and 1.25 L in ml, preserving order.",unit,[1.25,375,3,1],[375,1250],
  "A litre contains 1000 ml.","The first amount is already 375 ml.","A litre and a quarter give 1250 ml.","ordered");
ask("Hours","Write 2.5 days and 42 hours in hours.",unit,[2.5,42,4,0],[60,42],
  "One day contains 24 hours.","Two days give 48 hours, half a day adds 12.","The pair is 60 and 42 hours.","ordered");
ask("Millimetres","Give 84 mm and 12.6 cm in mm, in order.",unit,[12.6,84,0,1],[84,126],
  "Use 10 mm in each centimetre.","Keep 84 as the first amount.","~12.6\\times10=126~ mm.","ordered");

section("Find a common factor",reader,7,[15,16,18,20,23,25],"Make as many identical groups as possible. The counts in one group give the simplest whole-number ratio. Preserve the position of every term.",
  ["Groups of tiles","For 28 blue and 42 white tiles the largest equal group count is 14. Each contains two blue and three white. Thus ~28:42=2:3~."]);
ask("One matching pack","Use all 18 counters and 30 cards in six identical packs. Give the counters and cards in one pack.",equal,[18,30,0,6],[3,5],
  "Divide each item count by the pack count.","Each pack contains ~18/6=3~ counters.","It also contains ~30/6=5~ cards.","ordered");
reduce("Work in two stages",[48,72],24,[2,3],"Halve repeatedly, then check for a factor of three.");
reduce("Cancel a prime factor",[39,65],13,[3,5],"Both numbers are in the thirteen times table.");
reduce("Equal quantities",[57,57],57,[1,1]);
reduce("Keep the larger term first",[96,60],12,[8,5]);
reduce("Two composite terms",[75,105],15,[5,7]);
reduce("Trailing zeros",[240,360],120,[2,3],"After cancelling ten, look for other factors.");
reduce("A factor of eleven",[77,121],11,[7,11]);
reduce("Consecutive terms",[49,50],1,[49,50],"A common divisor of these numbers must also divide their difference.");
reduce("A whole multiple",[144,24],24,[6,1]);
reduce("A square and a cube",[81,27],27,[3,1]);

section("Divide every term together",reader,8,[26,28,30,34,36,38],"For a three-term ratio, a factor of the first pair may fail to divide the last term. Check that your result scales back to the entire list.",
  ["Three containers","Simplify ~16:24:36~. Eight divides the first pair but leaves a remainder on 36. Four divides all three, giving ~4:6:9~. No factor above one divides all the new terms."]);
reduce("Three colours",[12,18,30],6,[2,3,5]);
reduce("A descending triple",[56,42,28],14,[4,3,2]);
reduce("A misleading pair",[24,36,50],2,[12,18,25],"Twelve divides two terms. Does it divide fifty?");
reduce("One of each size",[45,15,60],15,[3,1,4]);
reduce("Pairs share different factors",[6,10,15],1,[6,10,15],"The only possible common factor above one of 6 and 10 is 2. Test 15.");
reduce("Repeat the first count",[32,48,32],16,[2,3,2]);
reduce("A factor beyond ten",[91,52,117],13,[7,4,9]);
reduce("Three large counts",[180,240,420],60,[3,4,7]);
ask("Recipe for a smoothie","A recipe uses 125 g of fruit, 75 g of yoghurt and 50 g of oats. "+simple,equal,[125,75,50,5],[5,3,2],
  "All quantities are in grams already.","The HCF is 25. The first two numbers of parts are five and three.","The last is two, giving ~5:3:2~.","ordered");
ask("Reorder before dividing","A display has 30 blue, 45 green and 12 red flags. Find red to blue to green in simplest form.",equal,[12,30,45,3],[4,10,15],
  "Write the colour names before the numbers.","In the requested order the counts are 12, 30 and 45.","Divide every term by three to give ~4:10:15~.","ordered");
ask("Build identical kits","Use all 36 cables, 54 plugs and 90 labels in the greatest possible number of identical kits. Give the number of kits and the number of labels per kit.",equal,[36,54,90,9],[18,5],
  "The kit count must divide each total.","The HCF of 36, 54 and 90 is 18.","Each of the 18 kits contains ~90/18=5~ labels.","ordered");
ask("Restore a missing count","The ratio of red to yellow to blue is ~4:7:5~. There are 42 yellow tiles. Give the numbers of red and blue tiles.",equal,[4,7,5,1],[24,30],
  "Find the size of each of the seven yellow parts.","Each part has ~42/7=6~ tiles.","Red has 24 and blue has 30 tiles.","ordered");
ask("An invalid simplification","A pupil changes ~36:54:75~ to ~2:3:75~. Which instruction repairs the method?",equal,[36,54,75,18],"Divide all three by 3",
  "The same divisor must work for 75 as well as for the first two terms.","Eighteen does not divide 75. The HCF of all three terms is three.","Divide each by three to get ~12:18:25~.",["Divide all three by 18","Divide all three by 3","Leave 75 unchanged"]);
ask("One part in the whole","A drink contains 60 ml of lime, 80 ml of apple and 140 ml of water. Give the simplest ratio of lime to total drink.",equal,[60,280,0,10],[3,14],
  "The second amount includes all three ingredients.","The whole is ~60+80+140=280~ ml.","~60:280=3:14~ by dividing both terms by 20.","ordered");

section("A common unit before a common factor",reader,9,[40,41,42,46,50,53,56],"Convert measurements of the same kind into matching units. Keep the requested order and simplify. Check the direction by comparing the original sizes.",
  ["Shorter to longer","Compare 45 cm with 1.8 m. Write the lengths as ~45:180~ in centimetres. Divide by 45 to obtain ~1:4~. The first length is a quarter of the second."]);
ask("Which order?","A red ribbon is 90 cm and a blue ribbon is 1.2 m. Which simplified ratio gives blue to red?",unit,[1.2,90,2,0],"4 to 3",
  "Blue must be the larger term.","Blue measures 120 cm and red measures 90 cm.","~120:90=4:3~.",["3 to 4","4 to 3","1 to 75"]);
ask("Mistaken units","A pupil writes 0.6 kg to 450 g as ~6:4500~. What is missing?",unit,[.6,450,3,0],"Convert both masses to the same unit",
  "Compare six tenths of a kilogram with 450 grams.","Multiplying both written numbers by ten leaves unmatched units.","First use 600 g and 450 g. The ratio is ~4:3~.",["Cancel a zero only","Convert both masses to the same unit","Reverse the two numbers"]);
function convert(title:string,prompt:string,a:number,b:number,k:number,reverse:number,same:number[],divisor:number,answer:number[]){
  ask(title,prompt+" "+simple,unit,[a,b,k,reverse],answer,
    "Convert the larger unit into the smaller unit. Preserve the stated order.","In a single unit the amounts give ~"+same.join(":")+"~.",
    "Divide both by "+divisor+" to get ~"+answer.join(":")+"~.","ordered");
}
convert("Compare metres and centimetres","Compare 2.4 m to 84 cm.",2.4,84,2,0,[240,84],12,[20,7]);
convert("A small model","Compare 36 cm to 1.5 m.",1.5,36,2,1,[36,150],6,[6,25]);
convert("The thickness of a stack","Compare 3.6 cm to 54 mm.",3.6,54,0,0,[36,54],18,[2,3]);
convert("Tape widths","Compare 75 mm to 12.5 cm.",12.5,75,0,1,[75,125],25,[3,5]);
convert("Two routes","Compare 1.8 km to 750 m.",1.8,750,3,0,[1800,750],150,[12,5]);
convert("Running and cycling","Compare 960 m to 2.4 km.",2.4,960,3,1,[960,2400],480,[2,5]);
convert("Different masses","Compare 1.25 kg to 875 g.",1.25,875,3,0,[1250,875],125,[10,7]);
convert("A baking tray","Compare 225 g to 0.6 kg.",.6,225,3,1,[225,600],75,[3,8]);
convert("A full bottle","Compare 1.5 L to 625 ml.",1.5,625,3,0,[1500,625],125,[12,5]);
convert("A cup and a jug","Compare 350 ml to 1.4 L.",1.4,350,3,1,[350,1400],350,[1,4]);
convert("Hours and minutes","Compare 1.75 hours to 45 minutes.",1.75,45,1,0,[105,45],15,[7,3]);
convert("A short recording","Compare 40 seconds to 2.5 minutes.",2.5,40,1,1,[40,150],10,[4,15]);
convert("A longer journey","Compare 30 hours to 2 days.",2,30,4,1,[30,48],6,[5,8]);
convert("Several weeks","Compare 3 weeks to 35 days.",3,35,5,0,[21,35],7,[3,5]);
convert("A cable roll","Compare 7.5 m to 225 cm.",7.5,225,2,0,[750,225],75,[10,3]);

section("Compare on an equal basis",reader,8,[57,59,60,62,65],"Compare two mixtures by matching the amount of one ingredient, or compare prices for one unit. Include units when reporting a rate.",
  ["Compare concentration","A contains 2 parts syrup to 5 water, B has 3 to 8. Match the syrup at six parts. A needs 15 water and B needs 16. A is stronger because the same syrup has less water."]);
ask("Design a matching batch","For a paint ratio of ~4:7~, which recipe uses the same proportions? Create another example by scaling its ingredients.",mix,[4,7,12,21,1,0],"12 and 21",
  "Find a single multiplier for both counts.","Tripling four gives twelve. Tripling seven gives twenty-one.","The matching pair is 12 and 21. For example, ~20:35~ is another.",["8 and 11","12 and 21","16 and 21"]);
ask("The same colour","A dye recipe uses 15 blue drops for every 24 clear drops. Give the simplest ratio of blue to clear.",equal,[15,24,0,3],[5,8],
  "Use a common factor of three.","~15/3=5~.","~24/3=8~. The ratio is ~5:8~.","ordered");
ask("Set the water equal","A uses juice to water ~3:5~ and B uses ~4:7~. For 35 parts of water in each, give the juice parts in A, B order.",mix,[3,5,4,7,2,0],[21,20],
  "Multiply each recipe by its own factor.","A needs ~3(7)=21~ parts of juice.","B needs ~4(5)=20~. A contains more juice for the same water.","ordered");
ask("Match the flour","A recipe uses sugar to flour ~2:9~ and another uses ~3:14~. Compare with 126 parts flour in each. Give the sugar amounts in order.",mix,[2,9,3,14,2,0],[28,27],
  "Use the same flour quantity in both.","Multiply the first ratio by fourteen to get ~28:126~.","Multiply the second by nine to get ~27:126~.","ordered");
ask("Equal total volumes","A uses concentrate to water ~2:3~. B uses ~3:5~. Give the concentrate in ml for 200 ml of each drink.",mix,[2,3,3,5,3,0],[80,75],
  "The first total has five parts. The other has eight.","A uses ~200(2/5)=80~ ml.","B uses ~200(3/8)=75~ ml.","ordered");
ask("A unit rate","A box of 12 pencils costs 42 credits. What is the cost of one pencil in credits?",equal,[42,12,0,6],3.5,
  "Divide the cost by the count.","The rate is ~42/12=7/2~ credits per pencil.","One pencil costs 3.5 credits.");
ask("Price comparison","A sells 8 pens for 18 credits. B sells 12 for 26 credits. Which is cheaper per pen?",mix,[18,8,26,12,2,0],"B",
  "Compare the costs for 24 pens.","Three packs at A cost 54 credits. Two packs at B cost 52.","For the same 24 pens B costs less.",["A","B","The unit prices are equal"]);
ask("Find equal rates","A printer makes 84 pages in 6 minutes and another makes 126 pages in 9 minutes. Give their rates in pages per minute.",equal,[84,6,0,6],[14,14],
  "Divide each page count by its own time.","~84/6=14~ pages per minute.","~126/9=14~ pages per minute. The two rates match.","ordered");
ask("A flawed shortcut","Does adding 3 to both terms of ~4:9~ preserve this ratio?",mix,[4,9,7,12,2,0],"No, the cross-products differ",
  "Test whether ~4/9=7/12~.","The cross-products are ~4(12)=48~ and ~7(9)=63~.","They differ. Adding the same number here changes the ratio.",["Yes, the difference stays five","No, the cross-products differ","Yes, all terms are positive"]);

section("Clear decimals and fractions",reader,7,[66,68,70,73,75,76],"Multiply every term by one common scale to make all terms whole. Then reduce by the highest common factor.",
  ["Clear then cancel","For ~0.75:1.2~, multiply both terms by 100 to obtain ~75:120~. Cancel 15 to get ~5:8~."]);
function scaled(title:string,raw:string,scale:number,counts:number[],divisor:number,answer:number[]){
  ask(title,"Write ~"+raw+"~ as a simplest whole-number ratio.",equal,[counts[0],counts[1],counts[2]??0,Math.min(divisor,200)],answer,
    "Find one multiplier that clears every decimal place or denominator.",
    "Multiplying throughout by "+scale+" gives ~"+counts.join(":")+"~.",
    "Divide by "+divisor+" for ~"+answer.join(":")+"~.","ordered");
}
scaled("Tenths","1.8:2.4",10,[18,24],6,[3,4]);
scaled("Mixed decimal places","0.45:1.2",100,[45,120],15,[3,8]);
scaled("A hundredth counts","0.06:0.15",100,[6,15],3,[2,5]);
scaled("Whole and decimal","4:0.32",100,[400,32],16,[25,2]);
scaled("Three decimal amounts","0.8:1.4:2.2",10,[8,14,22],2,[4,7,11]);
scaled("Three places","0.375:0.625",1000,[375,625],125,[3,5]);
scaled("Two fractions","\\frac{3}{4}:\\frac{9}{10}",20,[15,18],3,[5,6]);
scaled("Three fractions","\\frac{2}{3}:\\frac{5}{6}:\\frac{1}{2}",12,[8,10,6],2,[4,5,3]);
ask("Find the error","When simplifying ~1.2:0.08~, a student obtains ~12:8~. Which change corrects this?",equal,[120,8,0,8],"Multiply both original terms by 100",
  "Use one scale on both terms.","The first term was multiplied by ten but the second by a hundred.","Multiplying both by 100 gives ~120:8=15:1~.",["Multiply only 1.2 by 10","Multiply both original terms by 100","Divide the smaller term by 10"]);
ask("Decimal time","How many minutes are equal to 0.35 hours?",unit,[.35,21,1,0],21,
  "The hour is divided into sixty minutes.","~0.35\\times60=21~.","This is 21 minutes, not 35 minutes.");
ask("Time in two forms","Compare 0.35 hours to 49 minutes. "+simple,unit,[.35,49,1,0],[3,7],
  "Convert to minutes before simplifying.","The first measurement is ~0.35(60)=21~ minutes.","Divide ~21:49~ by seven to get ~3:7~.","ordered");

section("Reflect and investigate",reader,5,[77,79,80],"Decide which features of a comparison stay fixed under scaling. Place similar rectangles with one corner at the origin. Predict the path of their opposite corners.",
  ["Keep both dimensions in proportion","The rectangles 3 by 8 and 6 by 16 share the ratio ~3:8~. The second doubles each dimension. Their opposite corners lie on the same line through the origin."]);
ask("Check a rule","Which operation always preserves a ratio of three positive quantities?",equal,[9,12,21,3],"Divide all three by the same positive number",
  "Test all terms together.","Every pairwise quotient is unchanged when the same positive factor is cancelled.","Using different factors or changing only two terms can alter the comparison.",["Divide all three by the same positive number","Add one to each term","Double only the first two terms"]);
ask("Use an example","Two quantities are in the ratio ~5:8~. If both are doubled, which feature is guaranteed to stay unchanged?",mix,[5,8,10,16,1,1],"The first as a fraction of the second",
  "Check ~5:8~ against ~10:16~.","The difference changes from three to six and the sum doubles.","The fraction ~10/16=5/8~ stays the same.",["Their sum","Their difference","The first as a fraction of the second"]);
ask("Describe the corners","Stack rectangles with widths 2, 4, 6 cm and matching heights 3, 6, 9 cm at the origin. What connects their opposite corners?",rect,[2,3,3,0],"A straight line through the origin",
  "Compare height divided by width in each case.","Every height is 1.5 times the width.","The coordinates satisfy ~y=1.5x~, a line through the origin.",["A horizontal line","A straight line through the origin","A vertical line"]);
ask("Make a similar rectangle","A model measures 0.9 m wide by 60 cm high. Give the simplest width to height ratio in whole numbers. Then stack copies on the same corner to test your result.",rect,[3,2,3,1],[3,2],
  "Make both dimensions centimetres.","Width to height is ~90:60~.","Dividing by 30 gives ~3:2~. The copies have widths 3, 6, 9 and heights 2, 4, 6 in model units.","ordered");

section("Exit · keep the comparison exact",reader,5,[81,82,83],"Reduce three terms, compare mixed units and use equal totals.");
ask("Exit · three quantities","Simplify the ratio of 72 white to 108 orange to 90 black tiles.",equal,[72,108,90,6],[4,6,5],
  "Find a factor of all three counts.","The HCF is 18.","Dividing all three counts by 18 gives ~4:6:5~.","ordered");
ask("Exit · match units","Write 525 ml to 0.8 L in simplest whole numbers.",unit,[.8,525,3,1],[21,32],
  "Use millilitres.","The pair becomes ~525:800~.","Divide by 25 to give ~21:32~.","ordered");
ask("Exit · compare two jars","A contains red to blue beads ~3:7~. B contains ~2:3~. Each jar has 120 beads. Give the numbers of red beads in A and B.",mix,[3,7,2,3,3,0],[36,48],
  "Use the fraction of the whole that is red.","A has ~120(3/10)=36~ red beads.","B has ~120(2/5)=48~ red beads.","ordered");

export const simplifyRatios8Deck=assemble(lowerLessons[143],groups,cards,{model:equal,seed:[24,36,50,12]},{
  hook:"A divisor works for the first two terms. Does that make it a safe choice for three? Experiment with 24, 36 and 50.",
  objective:"Simplify and compare two-part and three-part ratios, using common units and exact scaling, then recognise equal side ratios in similar rectangles.",
  success:"I can preserve the stated order, identify a common factor, convert mixed units and compare mixtures using an equal basis.",
  codes:"8Nf.10 · 8Nf.11 · 8Nf.09",
  homework:"Draw four rectangles with width to height 3 to 5 and place their lower left corners together. Explain why the opposite corners lie on one line. Record one pair of dimensions in different units. Then compare two three-ingredient recipes by matching one ingredient.",
  examples,notes:[
    ["Order","Write category names before comparing amounts."],
    ["Units","For quantities of one kind, convert to the same unit before cancelling."],
    ["Factors","Divide every term by a factor common to all the terms."],
    ["Scaling","Clear fractions and decimals with one multiplier, then simplify."],
    ["Comparison","Match one ingredient or the whole. For a rate, state the units per unit."]
  ]
});
