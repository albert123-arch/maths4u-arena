import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links";

section("Getting started · the whole matters",reader,6,[1,5,9,11],"Simplify equal shares. Identify the reference whole before converting a share or finding an amount.",
  ["A board of forty spaces","Sixteen of forty spaces are marked. The fraction is ~16/40=2/5~. Each fifth is 20% of the board, so the marked share is 40%."]);
ask("A box of chalk","There are 18 blue sticks among 24. Divide both counts by their highest common factor. Enter that factor, then the simplified numerator and denominator.","eqFactor",[18,24,6],[6,3,4],
  "Look for the largest number dividing both counts.","Both 18 and 24 divide by 6. No larger common factor works.","The new counts are 3 and 4, so the blue share is three quarters.","ordered");
ask("Crowded row","Of 45 seats, 27 are taken. Enter the occupied and empty fractions in that order.","eqFactor",[27,45,9],["3/5","2/5"],
  "Use 45 as the whole for both fractions.","~27/45=3/5~. The other 18 seats are empty.","The empty share is ~18/45=2/5~. Both shares total one.","ordered");
ask("Shade a banner","A banner has 35 red squares out of 50 equal squares. Find the reduced red fraction, then the number of red squares on an equivalent hundred-square picture.","eqFactor",[35,50,5],["7/10",70],
  "Use groups of five or double both counts.","Divide by 5 to get ~7/10~.","Seventy squares out of a hundred give the same fraction.","ordered");
ask("Test a cancellation","A student changes ~32/80~ into ~4/8~. Give the correct fraction in simplest form, then the number of fortieths with that same value.","eqFactor",[32,80,16],["2/5",16],
  "A numerator and denominator must be divided by the same number.","The incorrect fraction divides the top by 8 and the bottom by 10. Divide both original numbers by 16 instead.","This gives ~2/5=16/40~.","ordered");
ask("More than one strip","Each strip is divided into fifths. Eight fifths are marked across two strips. Using one strip as the whole, give the complete strip count, remaining fifths and total as a decimal.","eqMixed",[8,5],[1,3,1.6],
  "Five fifths complete one strip.","Eight fifths contain one full strip and three more fifths.","Each fifth is 0.2, so the total is 1.6 strips.","ordered");
ask("Two equal mats","Each mat has eight equal panels. Ten panels are covered across two mats. Enter the covered fraction of one mat and the covered fraction of both mats together.","eqMixed",[10,8],["5/4","5/8"],
  "The count ten does not change. Which denominator changes?","One mat has 8 panels, so the amount is ~10/8=5/4~ of one.","Both mats have 16 panels, so the share is ~10/16=5/8~ of the pair.","ordered");
ask("Beads in packets","Find three fifths of a pack of 85 beads. Give the number in one fifth and the required amount.","frScale",[3,5,85],[17,51],
  "Split 85 into five equal groups.","One group has ~85/5=17~ beads.","Three groups have 51 beads.","ordered");
ask("A juice carton","A carton has 560 ml. Two sevenths are poured out. Enter the millilitres poured out and the millilitres left.","frScale",[2,7,560],[160,400],
  "One seventh is 80 ml.","Two portions of 80 ml make 160 ml.","Subtract from the whole to leave 400 ml.","ordered");
ask("One tenth of a team","A sports club has 230 members. Enter 10% of the members and then 30% of the members.","pcAmount",[230,30],[23,69],
  "Ten per cent is one tenth.","~230/10=23~.","Three groups of 23 give 69.","ordered");
ask("Half and a quarter","A path is 148 m long. Give the distances in metres at 50% and 25% of its length from the start.","pcAmount",[148,25],[74,37],
  "Halve the full length and then halve again.","Half of 148 is 74.","Half of 74 is 37, which is a quarter of 148.","ordered");
ask("A fair picture","Which drawings guarantee that exactly 40% of the whole is coloured? Select all that work.","s7ColourHundred",[40,0,1,0],"40 of 100 equal squares|4 of 10 equal strips",
  "Check the sizes of the pieces before counting them.","Forty equal cells out of 100 or four equal strips out of 10 give the fraction ~2/5~.","Four unequal regions may have any total area. A count of forty squares needs the total as well.",["40 of 100 equal squares","4 of 10 unequal regions","4 of 10 equal strips","40 of 80 equal squares"]);
ask("The corners are blank","In a ten by ten square all cells except the four corners are shaded. Give the shaded percentage and its decimal equivalent.","s7ColourHundred",[96,0,1,0],[96,0.96],
  "Counting the four missing cells is quicker.","The shaded count is ~100-4=96~.","That gives 96%, or ~96/100=0.96~.","ordered");
ask("Compare two pictures","One hundred square has 43 shaded cells. A second has four complete rows of ten. Give both percentages in order, then the difference in numbers of cells.","s7ColourHundred",[40,3,4,0],[43,40,3],
  "A row represents one tenth of a hundred square.","The first shows 43%, while four complete rows show 40%.","The first therefore has three more marked cells.","ordered");

section("From sectors to hundredths",reader,9,[14,16,18,20,24],"Compare equal parts of one shape. Decide which fractions can be written using a whole number of hundredths.",
  ["A ten-sector dial","Three out of ten equal sectors give ~3/10=30/100=0.3~. That means 30%. A full dial is 100%, so the rest represents 70%."]);
ask("Design your own square","Shade fewer than 50 cells on a blank hundred square. Write your fraction, decimal and percentage. Now test a picture with 36 cells marked. Enter its fraction in lowest terms, decimal and percentage number.","s7ColourHundred",[36,0,1,0],["9/25",0.36,36],
  "Count each marked cell as one hundredth.","~36/100=9/25~ after dividing top and bottom by 4.","The decimal is 0.36 and the percentage is 36%. Check that your own picture is also below one half.","ordered");
ask("Seven lit sectors","Seven of ten equal sectors are lit. Give the fraction and percentage of the dial lit.","s7WheelTen",[7,0],["7/10",70],
  "One sector represents ten per cent.","The share is seven tenths.","Multiply both counts by 10 to get 70 out of 100, or 70%.","ordered");
ask("Read the unlit part","Two of the ten equal sectors on a wheel are dark. Enter the decimal and percentage for the part that is lit.","s7WheelTen",[2,1],[0.8,80],
  "Count the other sectors.","Eight sectors are lit. Eight tenths is 0.8.","This is 80% of the wheel.","ordered");
ask("Sector change","A gauge moves from four to nine coloured sectors out of ten equal sectors. Enter each reading as a percentage, then the number of newly coloured sectors.","s7WheelTen",[4,0],[40,90,5],
  "Use 10% per sector.","The first reading is 40%, the second is 90%.","Nine minus four gives five new sectors.","ordered");
ask("Choose a possible share","A spinner has ten equal sectors and only whole sectors can be painted. Select every possible percentage.","s7WheelTen",[6,0],"0%|60%|100%",
  "List the possible readings in jumps of 10%.","Painting 0, 6 or 10 sectors gives 0%, 60% or 100%.","A 25% share needs two and a half sectors, and 95% needs nine and a half.",["0%","25%","60%","95%","100%"]);
ask("Which fractions reduce to three tenths?","Select every fraction equivalent to 0.30. Give a cancellation for each selected card.","eqFactor",[21,70,7],"15/50|21/70|27/90",
  "Write the decimal as three tenths.","Dividing by 5, 7 and 9 respectively gives ~15/50=21/70=27/90=3/10~.","The fourth card ~3/100~ is 0.03, ten times smaller.",["15/50","21/70","27/90","3/100"]);
ask("Equal groups on the grid","A hundred square must be divided into equal groups of whole cells. Select every possible number of groups.","s7BarParts",[6,7,1],"4|20|25|50",
  "Try dividing 100 by every proposed count.","Four, twenty, twenty-five and fifty groups contain 25, 5, 4 and 2 cells each.","Eight groups would require 12.5 cells each. The value is possible as a fraction of the area but not as whole cells.",["4","8","20","25","50"]);
ask("Twenty-eight per cent","Convert 28% to a decimal and a fraction in lowest terms. Enter the decimal, then the numerator and denominator of the fraction.","eqFactor",[28,100,4],[0.28,7,25],
  "Divide 28 by 100.","The decimal is 0.28.","Reduce ~28/100~ by 4 to get ~7/25~.","ordered");
ask("Seventeen twentieths","Convert ~17/20~ to a fraction with denominator 100. Enter its numerator, decimal and percentage number.","s7BarParts",[5,17,1],[85,0.85,85],
  "To make hundredths, scale both numbers by five.","~17/20=85/100~.","The decimal is 0.85 and the percentage is 85%.","ordered");
ask("Two digits after the point","Write 0.48 as a reduced fraction and a percentage.","eqFactor",[48,100,4],["12/25",48],
  "Count the hundredths.","~48/100=12/25~.","Forty-eight hundredths mean 48%.","ordered");
ask("A small label","Give 0.06 as a fraction in lowest terms and as a percentage.","eqFactor",[6,100,2],["3/50",6],
  "Read the zero in the tenths place.","Six hundredths reduce to ~3/50~.","The percentage is 6%, not 60%.","ordered");
ask("A three-quarter sign","An indicator reads 75%. Give its simplest fraction and the complementary fraction left to reach a full indicator.","eqFactor",[75,100,25],["3/4","1/4"],
  "Use groups of twenty-five hundredths.","~75/100=3/4~.","There is one quarter left because ~1-3/4=1/4~.","ordered");
ask("From fiftieths","Write ~31/50~ as a decimal and percentage. Give the two values in order.","eqFactor",[62,100,2],[0.62,62],
  "What doubles to give 100?","Double both fraction parts to get ~62/100~.","This equals 0.62 and 62%.","ordered");

section("Read the grid and the bar",reader,11,[27,33,34,37,41,43],"Split a hundred square or bar into equal groups. Describe a marked share and its complement in different forms.",
  ["Two colours","Twenty solid cells and fifteen striped cells make 35 marked cells. The total fraction marked is ~35/100=7/20~. Empty cells make up the remaining 65%."]);
ask("Close to a quarter","Picture A shades 24 cells in a hundred square. Picture B shades a quarter. Enter the percentages in order and the difference in cells.","s7ColourHundred",[24,1,4,0],[24,25,1],
  "One quarter of a hundred is 25.","A shows 24%. B shows 25%.","B needs one more shaded cell than A.","ordered");
ask("A comparison in hundredths","Represent 0.58 and ~3/5~ on two hundred squares. Give the two cell counts in order, then the larger percentage number.","s7ColourHundred",[58,2,4,0],[58,60,60],
  "Convert both values to hundredths.","The first number is 58 hundredths. Three fifths equal 60 hundredths.","The larger share is 60%.","ordered");
ask("Full rows and a part","Five complete rows of ten and four extra cells are shaded on a hundred square. For the shaded part give the decimal, then the numerator and denominator of the fraction in lowest terms.","s7ColourHundred",[54,0,1,0],[0.54,27,50],
  "Each full row contributes 0.1.","~5\\times10+4=54~ cells represent 0.54.","Divide 54 and 100 by 2 to obtain ~27/50~.","ordered");
ask("Eleven blanks","A hundred square has 11 blank cells. Give the shaded fraction and percentage.","eqHundred",[89,1],["89/100",89],
  "Subtract the blank count from 100.","There are 89 shaded cells.","The fraction ~89/100~ already has no common factor above one. It represents 89%.","ordered");
ask("Five equal bands","A hundred square is divided into five equal bands. Two are coloured. Enter the number of cells in one band, the total coloured and its decimal share.","s7ColourHundred",[40,0,1,0],[20,40,0.4],
  "Each band gets one fifth of a hundred.","~100/5=20~. Two bands give 40 cells.","The share is ~40/100=0.4~.","ordered");
ask("One cell","A single cell of a hundred square is marked. Give the decimal and percentage for the marked part and the percentage for the empty part.","s7ColourHundred",[1,0,1,0],[0.01,1,99],
  "One cell is one hundredth.","One hundredth equals 0.01 or 1%.","The remaining 99 cells are 99%.","ordered");
ask("Half of the blank space","A grid of 100 has 68 shaded cells. You now shade half the blank cells too. Give the number newly shaded and the final decimal share shaded.","s7ColourHundred",[68,16,4,0],[16,0.84],
  "Halve the blank count, not the original shaded count.","There are 32 blank cells. Half of 32 is 16.","The new count is 84, so the decimal is 0.84.","ordered");

ask("Four equal intervals","A bar shows three of four equal parts shaded. Give the number of hundredths in one part and in the shaded length.","s7BarParts",[2,3,0],[25,75],
  "A quarter of the bar contains a quarter of the hundredths.","~100/4=25~ hundredths per group.","Three groups of 25 make 75 hundredths.","ordered");
ask("Twenty equal intervals","A progress strip has 20 equal sections and 13 have filled. Give the percentage per section, then the total percentage filled.","s7BarParts",[5,13,0],[5,65],
  "How many hundredths are in one twentieth?","Twenty equal groups each represent 5%.","Thirteen groups represent ~13\\times5=65~ per cent.","ordered");
ask("Twenty-five markers","A ruler strip splits a whole into 25 equal intervals. The first 11 intervals are coloured. Enter the percentage coloured and the remaining percentage.","s7BarParts",[6,11,0],[44,56],
  "Each of the equal intervals is worth 4%.","The coloured share is ~11\\times4=44~ per cent.","The amount left is ~100-44=56~ per cent.","ordered");
ask("Two per group","On a strip of fifty equal groups shade 19. Give the number of hundredths shaded, then the fraction left unshaded.","s7BarParts",[7,19,0],[38,"31/50"],
  "There are two hundredths per group.","Nineteen groups occupy 38 hundredths.","The remaining 31 of the 50 groups are unshaded, giving ~31/50~.","ordered");
ask("Restore the group count","A bar uses equal groups of 5 hundredths and has a shaded length of 70%. Enter the total number of groups and the number shaded.","s7BarParts",[5,14,1],[20,14],
  "Divide each amount by five.","~100/5=20~ groups make the bar.","The shaded length takes ~70/5=14~ of them.","ordered");
ask("Same length, different groups","A strip is shaded over 8 tenths. How many twentieths and how many fiftieths are shaded? Give those two counts, then the common percentage.","s7BarParts",[4,8,1],[16,40,80],
  "Repartition without changing the length.","~8/10=16/20=40/50~.","All three fractions equal ~80/100~ or 80%.","ordered");
ask("Solid and striped","There are 26 solid and 19 striped cells on a hundred square. Give the marked percentage and the percentage left empty.","s7ColourHundred",[26,19,4,0],[45,55],
  "No cell has both markings.","The total marked is ~26+19=45~ cells or 45%.","The complement is 55%.","ordered");
ask("Two fifths solid","Two fifths of a hundred square are solid and 35% is striped. Give the solid count, the blank count and the fraction blank in simplest form.","s7ColourHundred",[40,35,3,0],[40,25,"1/4"],
  "Count both types of marking before looking for blanks.","Two fifths give 40 cells. Together with 35 striped cells there are 75 marked.","The 25 blank cells are one quarter of the square.","ordered");
ask("Change the marking","A grid has 32 solid and 18 striped cells out of 100. Change 7 striped cells to solid. Give the new solid and striped percentages, then the percentage still empty.","s7ColourHundred",[32,18,1,0],[39,11,50],
  "Changing a mark cannot fill an empty cell.","The solid count becomes 39. The striped count falls to 11.","The marked total remains 50, so 50% stays empty.","ordered");
ask("Find the stripes","In a hundred square 66% of cells are marked. One third of the marked cells are striped. Enter the striped percentage of the entire square and the percentage solid.","s7ColourHundred",[44,22,2,0],[22,44],
  "Start with just the 66 marked cells.","A third of 66 is 22, giving 22 striped cells or 22% of all cells.","The other 44 marked cells are solid, or 44% of all cells.","ordered");

section("Choose a common scale",reader,8,[44,46,47],"Compare exact representations. For each comparison use equality or inequality first, then decide which quantity is larger.",
  ["A misleading last digit","0.4 means 40%, whereas 0.04 means 4%. Keep the whole fixed. The former is ten times the latter."]);
ask("Concert seats","Three quarters of 164 seats are reserved. Give the percentage reserved and the number of seats reserved.","frScale",[3,4,164],[75,123],
  "Begin with one quarter of 164.","The share is 75%. A quarter of 164 is 41.","Three quarters use ~3\\times41=123~ seats.","ordered");
ask("Cafe orders","Seven tenths of 250 orders are collected before noon. Enter the number before noon, the number collected later if all are collected, and the later percentage.","frScale",[7,10,250],[175,75,30],
  "Ten equal groups of 25 orders make the whole.","Seven groups contain 175 orders. The remaining three groups contain 75.","Three tenths is equivalent to 30%.","ordered");
ask("Check six pairs","Select every true comparison. Redraw any false comparison with the correct sign in your notebook.","s7ColourHundred",[32,3,4,0],"0.35 = 7/20|0.32 ≠ 3/10|0.7 > 69%|9/25 < 0.4",
  "Convert each side into hundredths.","In hundredths the true pairs compare 35 with 35, 32 with 30, 70 with 69 and 36 with 40.","The other two read ~0.08<0.8~ and ~17/50=34\\%~. Correct those signs.",["0.35 = 7/20","0.32 ≠ 3/10","0.7 > 69%","9/25 < 0.4","0.08 = 80%","17/50 ≠ 34%"]);
ask("Four close cards","Which is greatest among 0.61, ~3/5~, 62% and ~31/51~? Choose a card, then justify your comparison without rounding.","s7DigitRace",[31,51,62,100,2,0],"62%",
  "Compare 31/51 with 31/50 using the common numerator.","The first two cards give 61% and 60%. Also ~31/51<31/50~ because the same number of smaller parts is taken.","Since ~31/50=62\\%~, the 62% card exceeds each of the others.",["0.61","3/5","62%","31/51"]);
ask("A whole percentage","Select every fraction that equals a whole number of per cent.","s7BarParts",[5,9,0],"9/20|7/25|3/50",
  "Calculate the number of hundredths in each fraction.","~9/20=45\\%~, ~7/25=28\\%~ and ~3/50=6\\%~.","The remaining fraction ~1/8~ gives 12.5%, which is not a whole percentage.",["9/20","7/25","1/8","3/50"]);
ask("Match 72%","Which cards have the same value as 72%? Select every match.","eqFactor",[72,100,4],"18/25|0.72|36/50",
  "Simplify 72 hundredths.","Dividing top and bottom by 4 gives ~18/25~. Dividing by 2 gives ~36/50~.","The decimal is 0.72. Moving the point one extra place gives 0.072, which is only 7.2%.",["18/25","0.72","0.072","36/50"]);
ask("Choose the smaller share","Which shares are strictly below 45%? Select all that apply.","s7DigitRace",[4,9,45,100,2,0],"4/9|0.44",
  "Compare without rounding. Use cross products for ninths.","~4\\times100=400~ and ~45\\times9=405~, so four ninths is smaller. Also 0.44 is 44%.","Nine twentieths equals 45%, so it is excluded. The remaining share, 46%, is larger.",["4/9","9/20","0.44","46%"]);

section("Scale a known share",reader,13,[51,54,57,59,61,64],"Use the most convenient part of the whole. Combine shares or use the complement, and include units in your working.",
  ["Find 35% of 180","Ten per cent is 18. Halving that gives 5% or 9. Combine three tens and a five to get ~54+9=63~. Check with ~7/20~ of 180."]);
ask("A fifth of the stock","Find 20% of 365 by using an equivalent fraction. Enter the fraction and the amount.","frScale",[1,5,365],["1/5",73],
  "Count groups of twenty in one hundred.","~20/100=1/5~.","One fifth of 365 is 73.","ordered");
ask("Costume fabric","A workshop cuts 40% of a 95 m roll. Give the fraction used and the length in metres.","frScale",[2,5,95],["2/5",38],
  "Rewrite 40% as a number of fifths.","~40/100=2/5~. A fifth of 95 m is 19 m.","Two fifths are 38 m.","ordered");
ask("Music club","A group has 132 members. Three quarters attend a rehearsal. Give the percentage attending and the number absent.","frScale",[3,4,132],[75,33],
  "Use a quarter to describe the missing group.","Three quarters represent 75%.","The remaining quarter is ~132/4=33~ people.","ordered");
ask("Half a tenth","Find 5% of 460 using half of 10%. Enter 10% of 460, then 5% of 460.","pcAmount",[460,5],[46,23],
  "Divide by ten first.","A tenth of 460 is 46.","Halving gives 23.","ordered");
ask("Two scales","Use 15% of 240 and 15% of 360. Give the two amounts and the difference, larger minus smaller.","pcAmount",[240,15],[36,54,18],
  "Fifteen per cent equals three twentieths.","A twentieth is 12 in the first case and 18 in the second. Triple each.","This gives 36 and 54 with a gap of 18.","ordered");
ask("Volunteer hours","A team records 280 hours. Of these, 45% are spent outdoors. Find the hours for 50%, the hours for 5% and the hours spent outdoors.","pcAmount",[280,45],[140,14,126],
  "Think of 45% as half the whole less one twentieth.","Half of 280 is 140. Five per cent is 14.","Subtract those 14 hours to leave 126 outdoors.","ordered");
ask("Equipment fund","Find 12% of 650. Enter the values of 1%, 2% and 12% in that order.","pcAmount",[650,12],[6.5,13,78],
  "Divide by a hundred for 1%.","One per cent is 6.5, so 2% is 13.","Ten per cent is 65. Add 13 to obtain 78.","ordered");
ask("Packing oranges","A crate has 375 oranges. Eight per cent are small. Find the number of small oranges and then the number that are not small.","pcAmount",[375,8],[30,345],
  "The total number in a whole crate represents 100%.","One per cent is 3.75. Multiplying by eight gives 30 small oranges.","There are ~375-30=345~ other oranges.","ordered");
ask("Books returned","A class returns 92% of 225 borrowed books. Find the number still out and then the number returned.","pcAmount",[225,92],[18,207],
  "First find 8% of the loaned books.","One per cent is 2.25. Eight times this is 18.","Eighteen are still out, so ~225-18=207~ are back.","ordered");
ask("Painting a wall","A wall has area 360 square metres. The first coat covers 65%. How many square metres does this cover, and how many are still bare?","pcAmount",[360,65],[234,126],
  "Use 60% plus 5%.","Six tenths of 360 give 216. A further 5% gives 18.","Together this is 234 square metres. The bare part is ~360-234=126~ square metres.","ordered");
ask("Check a shortcut","Which methods correctly find 24% of 350? Select every valid method.","pcAmount",[350,24],"Find 25% and subtract 1%|Multiply 3.5 by 24|Add 20% and 4%",
  "Each percentage in a method refers to the same whole, 350.","One per cent is 3.5. Multiply by 24 to get 84. A quarter less 1% gives ~87.5-3.5=84~.","Adding 70 and 14 also gives 84. Dividing the whole by 24 finds one twenty-fourth instead.",["Find 25% and subtract 1%","Multiply 3.5 by 24","Divide 350 by 24","Add 20% and 4%"]);
ask("Find the original group","A tray with 18 cups represents 15% of all the cups at a party. Give the number of cups represented by 5%, then the total number of cups.","pcShare",[18,120],[6,120],
  "Split the known share into three equal parts.","Five per cent is ~18/3=6~ cups.","Twenty such portions give ~20\\times6=120~ cups.","ordered");
ask("The same percentage","A club has 35% of 80 learners working on maps, and a second club has 35% of 120. Which statement is correct?","pcAmount",[120,35],"The second group has 14 more map readers",
  "Use 30% plus 5% of each group.","For 80 the count is ~24+4=28~. For 120 the count is ~36+6=42~.","The percentage matches but the totals differ. The difference is ~42-28=14~ learners.",["Each group has 35 map readers","The first group has 14 more map readers","The second group has 14 more map readers","Each group has 28 map readers"]);
ask("Two descriptions","A bottle contains 480 ml. Which statements describe 60% of its contents? Select all the true ones.","pcAmount",[480,60],"288 ml|Three fifths of the bottle|Six lots of 48 ml",
  "Convert 60% to a fraction first.","It equals ~3/5~. Each fifth is 96 ml, so three give 288 ml.","Ten per cent is 48 ml and six of these also give 288 ml. The other 192 ml represent the remaining 40%.",["288 ml","Three fifths of the bottle","192 ml","Six lots of 48 ml"]);

section("Split a percentage further",reader,7,[65,66,67,68],"Compare quarters with eighths and decide which amount represents the original whole.",
  ["An eighth of a strip","Each quarter is 25%. Bisecting each quarter gives eighths of 12.5% each. Five eighths give ~50\\%+12.5\\%=62.5\\%~."]);
ask("A half and a half of a half","A hundred square is split into two equal halves. Shade one half and then half of what was blank. Enter the final shaded fraction, percentage and decimal.","s7ColourHundred",[50,25,4,0],["3/4",75,.75],
  "Use 50 cells for the first half.","Half of the other 50 cells is 25, making 75 shaded cells.","The share is three quarters, 75% or 0.75.","ordered");
ask("An eighth on a number line","A ribbon of 320 cm is divided into eight equal lengths. Give one length in cm, the percentage for one length and the percentage for three lengths.","s7EightShares",[3,320,0],[40,12.5,37.5],
  "Halve the length and percentage of a quarter.","A quarter is 80 cm or 25%. An eighth is 40 cm or 12.5%.","Three eighths correspond to ~3\\times12.5=37.5~ per cent.","ordered");
ask("Seven eighths","Which of these describe seven eighths of 240? Select all correct descriptions.","s7EightShares",[7,240,1],"210|87.5% of 240|240 minus 30",
  "Use the missing eighth for a quick check.","One eighth of 240 is 30. Remove 30 to leave 210.","One eighth is 12.5%. Its complement is 87.5%. The percentage on its own is not the number of units.",["210","87.5% of 240","240 minus 30","87.5 units"]);
ask("Name the reference","A large sketchbook has 120 sheets and a small one has 90. Taking the large one as 100%, give the fraction and percentage represented by the small one and the percentage of the large book missing from the small book.","pcShare",[90,120],["3/4",75,25],
  "Use 120 for the denominator in both comparisons.","The fraction is ~90/120=3/4~, or 75%.","The 30 missing sheets give ~30/120=25\\%~ of the large book.","ordered");

section("Independent check",reader,6,[69,70,71],"Check a conversion, compare exact quantities and calculate a share without a calculator.");
ask("Exit · a strip of twenty","Nine of twenty equal blocks are coloured. Give the coloured decimal and percentage, then the fraction left clear.","s7BarParts",[5,9,0],[.45,45,"11/20"],
  "Scale the denominator 20 to 100.","Nine blocks represent 45 hundredths. This gives 0.45 or 45%.","The other 11 of the 20 blocks are clear.","ordered");
ask("Exit · rank the cards","Card 1 shows ~7/8~, card 2 shows 0.86 and card 3 shows 88%. Enter the card numbers in increasing order of value.","s7DigitRace",[7,8,88,100,2,0],[2,1,3],
  "Rewrite all three as percentages.","The three values are 87.5%, 86% and 88%.","The order is 86%, 87.5%, 88%, so use cards 2, 1 and 3.","ordered");
ask("Exit · mental percentage","Find 35% of 420 by combining 30% and 5%. Give the two parts in order and their sum.","pcAmount",[420,35],[126,21,147],
  "Use 10% as your starting point.","Ten per cent is 42. Three lots make 126 and half a lot gives 21.","Add to obtain 147.","ordered");

export const fractionPercentsDeck=assemble(lowerLessons[50],groups,cards,{model:"s7WheelTen",seed:[3,0]},{
  hook:"Which tells you more about a coloured design, the number of painted pieces or the fraction of the whole? Try changing the size of the whole.",
  objective:"Recognise equal fractions, terminating decimals and percentages. Compare their values and calculate shares of shapes and whole numbers.",
  success:"I can name the whole, convert a share in three ways, compare close values accurately and use a known percentage to find another.",
  codes:"7Nf.01 · 7Nf.05 · 7Nf.06",
  homework:"Colour fewer than half the cells of a hundred square. Give two equivalent fractions, a decimal and a percentage. Write six comparisons using different representations. Include equal and unequal pairs, then order the unequal ones. Finish by finding your percentage of 200 and 350.",
  examples,notes:[
    ["Reference","Identify the whole that represents 100%. A count alone may not tell you the share."],
    ["Equal parts","A fraction can be counted from equal areas. For unequal regions compare their areas first."],
    ["Convert","Write a percentage over 100. Reduce to a fraction, or divide the percentage number by 100 to get its decimal."],
    ["Compare","Use the same whole and a common scale. Compare exactly before rounding."],
    ["Calculate","One per cent is one hundredth. Ten per cent is one tenth. Combine known shares or subtract a complement."],
    ["Eighths","One eighth is 12.5%. Use a quarter as a pair of eighths."]
  ]
});
