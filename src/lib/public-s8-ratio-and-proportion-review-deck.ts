import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-ratio-proportion";

section("Check your progress · simplify and share",reader,16,[1,2,3,4,5,6,7],"Write the terms in the requested order. Match units before reducing the ratio. Identify what a known amount represents on a bar diagram before dividing.",
  ["Start with a unit conversion","A length of 1.4 m compared with 35 cm gives ~140:35=4:1~. If these lengths represent shares of a ribbon, the whole ribbon has five parts, each of length 35 cm."]);
const equal="s8EqualGroups",unit="s8RatioUnits",bar="s8ShareBar",clue="s7ShareClue",scale="s8RatioScale",bars="s8WholeBars",rect="s8OverlayRects",walk="s8RatioWalk",batch="s8BatchTest";
ask("Two colours","A mosaic contains 108 dark tiles and 156 light tiles. Give the simplest ratio of dark to light.",equal,[108,156,0,6],[9,13],
  "Look for the greatest number of identical groups.","The HCF of 108 and 156 is 12.","Divide both counts by 12 to get ~9:13~.","ordered");
ask("Three ingredients","The masses of oats, nuts and raisins in a mix are 210 g, 126 g and 84 g. Give the simplest whole-number ratio in that order.",equal,[210,126,84,14],[5,3,2],
  "Every term must share the divisor.","All three masses are multiples of 42 g.","Cancelling 42 gives ~5:3:2~. Multiplying by 42 restores each mass.","ordered");
ask("Decimal parts","Simplify ~0.42:1.05~ to the smallest positive whole numbers.",equal,[42,105,0,7],[2,5],
  "Choose one scale for both amounts.","Multiplying both by 100 gives ~42:105~.","Divide both by 21 to obtain ~2:5~.","ordered");
ask("Lengths recorded differently","A cable is 2.25 m long. A second cable is 135 cm long. Give the simplest first to second length ratio.",unit,[2.25,135,2,0],[5,3],
  "Use centimetres for the whole comparison.","The lengths are 225 cm and 135 cm.","~225:135=5:3~ by cancelling 45.","ordered");
ask("A shared donation","Two teams divide 264 credits in the ratio ~5:7~. Give their shares in order.",bar,[264,5,7,0,1],[110,154],
  "Twelve equal parts represent 264 credits.","Each part is 22 credits.","Five parts give 110 and seven give 154. The shares add to 264.","ordered");
ask("A three-way split","Share 390 ml in the ratio ~2:4:7~. Give the three volumes in ml.",bar,[390,2,4,7,0],[60,120,210],
  "Count every part before dividing.","Thirteen parts give ~390/13=30~ ml each.","The shares are 60, 120 and 210 ml.","ordered");
ask("Use the difference","Two shelves contain books in the ratio ~5:8~. The second has 27 more than the first. Give the two counts.",clue,[5,8,27,4,1],[45,72],
  "The extra books correspond to three parts.","Each part represents nine books.","Five and eight parts give 45 and 72 books, with difference 27.","ordered");

section("Check your progress · compare proportions",reader,10,[8,9,10,11],"Separate part-to-part and part-to-whole comparisons. Work with equal amounts or exact fractions so that rounding cannot change a decision.",
  ["Two colours in a bag","A bag holds purple and white counters in the ratio ~3:7~. Purple is ~3/7~ of the white count and ~3/10~ of the full bag."]);
ask("Two descriptions of the same jar","A jar has 14 blue and 21 yellow beads. Give blue as a fraction of yellow and then as a fraction of all the beads.",scale,[2,3,7,1],["2/3","2/5"],
  "Decide what goes in the denominator each time.","Relative to yellow, the fraction is ~14/21=2/3~.","There are 35 beads in all, so the second fraction is ~14/35=2/5~.","ordered");
ask("Increase a recipe","Flour and water have mass ratio ~5:3~. A recipe uses 450 g of flour. Give the mass of water and the total mass in grams.",clue,[5,3,450,2,0],[270,720],
  "The flour accounts for five parts.","One part is ~450/5=90~ g. Water accounts for 270 g.","The total is ~450+270=720~ g.","ordered");
ask("Compare two colours","A paint mix uses blue to white ~5:7~ and B uses ~7:10~. Each mix has volume 204 ml. Give the blue amounts in A, B order in ml.",bars,[5,7,7,10,0],[85,84],
  "Compare the fractions ~5/12~ and ~7/17~.","A has ~204(5/12)=85~ ml of blue.","B has ~204(7/17)=84~ ml. The difference is just 1 ml.","ordered");
ask("Two close rates","Class A has 17 successes in 24 trials. Class B has 12 in 17. Give the two numerators for these fractions over a common denominator of 408.",bars,[17,7,12,5,0],[289,288],
  "Multiply each success count by the other total.","A gives ~17(17)=289~.","B gives ~12(24)=288~. A has the slightly greater proportion.","ordered");

section("Investigation · design a display",reader,14,[12,13,14,16,17],"Make several rectangles with the same side ratio. Place their lower left corners together. Explain how the dimensions, perimeter and area change when the scale changes.",
  ["Scale affects lengths and areas differently","A rectangle 2 cm by 3 cm has perimeter 10 cm and area 6 square centimetres. Doubling each side gives perimeter 20 cm and area 24 square centimetres. Each area uses two scaled lengths."]);
const sign="A rectangular sign has width to height ~5:3~. ";
ask("One known dimension",sign+"Its width is 40 cm. Give its height and perimeter in cm.",scale,[5,3,8,1],[24,128],
  "Scale from a width of five.","Each part is 8 cm so the height is 24 cm.","The perimeter is ~2(40+24)=128~ cm.","ordered");
ask("A different boundary",sign+"A 192 cm strip fits around the sign exactly. Give the width and height in cm.",walk,[192,5,3,0,1],[60,36],
  "Count both pairs of sides.","The sixteen perimeter parts are 12 cm each.","Width and height are ~5(12)=60~ and ~3(12)=36~ cm.","ordered");
ask("Stack three copies",sign+"Three similar signs have widths of 5, 10 and 15 cm. Give the height to width fraction of each sign as one value. Explain why their top right corners align.",rect,[5,3,3,0],"3/5",
  "Record three coordinate pairs using width first.","The pairs are ~(5,3),(10,6),(15,9)~.","Each height is ~3/5~ of the width. The three points lie on a straight line through the origin.");
ask("A rejected design",sign+"A sketch gives a width of 75 cm and height of 48 cm. Keep the width fixed. Give the correct height and the size of the correction in cm.",scale,[5,3,15,0],[45,3],
  "Divide the width by five.","The scale factor is 15, so the correct height is 45 cm.","Shorten the height by ~48-45=3~ cm.","ordered");
ask("Enlarge both sides","The original sign is 40 cm wide and 24 cm high. Double both dimensions. Give the factors by which the perimeter and the area change in order.",rect,[5,3,2,1],[2,4],
  "Check each type of measurement separately.","Every side length doubles, so the perimeter doubles.","Area is width times height. Both factors double, so the area is four times as large.","ordered");
ask("Two enlargement methods","One pupil adds 10 cm to both dimensions of a 40 cm by 24 cm sign. Another multiplies both by 1.25. Which produces a similar sign?",bars,[50,34,50,30,0],"Only the multiplication",
  "Compare the two new heights for the same new width.","The first design is 50 by 34. The second is 50 by 30.","Only ~50:30=5:3~. Equal additions do not preserve this side ratio.",["Only the addition","Only the multiplication","Both methods"]);

section("Audit a proposed allocation",reader,13,[18,19,21,22],"Challenge each split. Check the total, check the ratio and ask whether the items can be divided. A correct total alone is insufficient evidence.",
  ["A split that adds up","An allocation of 42 and 48 out of 90 adds correctly but its ratio is ~7:8~. For a required ratio of ~2:3~, the shares should be 36 and 54."]);
ask("Whole packs only","Two groups receive 52 badges in the ratio ~6:10~. Can the requested split be made with whole badges?",batch,[6,10,52],"No, 52 is not a multiple of 8",
  "The original parts have a common factor.","The simplest ratio is ~3:5~, so every whole batch contains eight.","The nearest valid totals are 48 and 56. A total of 52 cannot be used exactly.",["Yes, 52 is even","No, 52 is not a multiple of 8","Yes, round both shares"]);
ask("Repair the order","A school has 52 badges and can buy more. Find the fewest extra badges needed for a ~6:10~ split and the smaller share after buying them.",batch,[6,10,52],[4,21],
  "Use complete batches in the reduced ratio.","The next multiple of eight is 56, requiring four more badges.","There are seven batches of three and five, so the smaller share is 21.","ordered");
ask("Reduce the weights first","There are 36 indivisible tiles in the ratio ~4:6:8~. Give the three shares.",bar,[36,4,6,8,1],[8,12,16],
  "Start with the reduced weights.","The ratio is ~2:3:4~, so there are nine equal parts of four.","Allocate 8, 12 and 16. The original weights would also give whole shares.","ordered");
ask("A stronger test","A pupil claims that 27 objects cannot be shared in the ratio ~4:6:8~ because ~27/18~ is not whole. Give the correct three shares.",bar,[27,4,6,8,1],[6,9,12],
  "The final shares must be whole. The size of an unreduced part need not be.","Reduce to ~2:3:4~. Each of the nine parts now contains three.","Allocate 6, 9 and 12. The same result follows from multiplying the original terms by 1.5.","ordered");
ask("Challenge the total","Two groups receive 28 and 42 notebooks. The agreed ratio is ~3:4~. Give the correct shares using all the same notebooks.",bar,[70,3,4,0,1],[30,40],
  "Check whether the proposed ratio is correct before changing the split.","~28:42=2:3~, while the total is 70 notebooks.","Seven parts give ten each. The agreed split is 30 and 40.","ordered");

section("Exit · justify the whole",reader,7,[23,24,25],"Simplify mixed units, find a missing side and compare equal totals.");
ask("Exit · two durations","Give the simplest whole-number ratio of 1.4 hours to 63 minutes.",unit,[1.4,63,1,0],[4,3],
  "Use minutes for both.","~1.4(60)=84~ minutes.","~84:63=4:3~ by cancelling 21.","ordered");
ask("Exit · a boundary","A triangular outline has sides in the ratio ~4:5:6~ and perimeter 105 cm. Give the lengths in cm.",walk,[105,4,5,6,1],[28,35,42],
  "Fifteen parts represent the full boundary.","Each part is 7 cm.","The three sides are 28, 35 and 42 cm. The shorter two exceed the longest together.","ordered");
ask("Exit · a final comparison","Two 280 g blends use seeds to oats in the ratios ~2:5~ and ~3:5~ respectively. Give the masses of seeds in grams in order.",bars,[2,5,3,5,0],[80,105],
  "The first mixture has seven parts and the second eight.","~280(2/7)=80~ g.","~280(3/8)=105~ g. The second has 25 g more seeds.","ordered");

export const ratioReview8Deck=assemble(lowerLessons[146],groups,cards,{model:rect,seed:[5,3,3,0]},{
  hook:"A share adds up, but is the ratio right? A sketch looks right, but is it similar? Decide which checks settle each question.",
  objective:"Review equivalent ratios, direct proportion and sharing. Compare close fractions exactly and test whether an allocation meets every condition.",
  success:"I can choose a common unit, explain which amount is the whole and defend a scale or allocation by checking the result.",
  codes:"8Nf.10 · 8Nf.11 · 8Nf.09",
  homework:"Design two signs in the ratio 5 to 3 with different perimeters. Give a partner their boundary lengths and ask for the dimensions. Then design a three-way allocation with an unreduced ratio whose final shares are whole numbers. Explain why it works.",
  examples,notes:[
    ["Simplify","Match units, then divide every term by the same common factor."],
    ["Share","A known total uses the sum of the weights. A gap uses their difference."],
    ["Compare","Use equal-sized wholes or exact fractions to compare proportions."],
    ["Scale","Multiplying both lengths by k multiplies perimeter by k and area by ~k^2~."],
    ["Check","The ratio, sum, order and any whole-object constraints must all agree."]
  ]
});
