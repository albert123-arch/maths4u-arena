import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-place-value-rounding",calc="lower-0862-s8-decimals-percentages";

section("Getting started · read and compare",reader,4,[1,2,4,5],"Read measurements, align corresponding places and use the first unequal digit to decide.",
  ["Which ribbon is longer?","Compare 0.79 m with 0.8 m by writing 0.790 and 0.800. The tenths digits differ first. The second ribbon is longer by 0.010 m."]);
ask("Two race times","A sprint takes 13.6 s and another takes 13.52 s. Give the faster time and the time difference in seconds.","s7DecCompare",[136,1,1352,2,0],[13.52,.08],
  "For the same distance, the shorter time wins.","Write ~13.60>13.52~. The faster time is 13.52 s.","The gap is eight hundredths of a second.","ordered");
ask("A scale reading","Compare 1.085 kg and 1.09 kg. Give the heavier mass and the gap in kg.","s7DecCompare",[1085,3,109,2,0],[1.09,.005],
  "Extend the shorter decimal with a zero.","The readings are 1.085 and 1.090, so the latter is greater.","The gap is 0.005 kg.","ordered");
ask("Two lengths in metres","Give 0.96, 0.906 and 0.69 in ascending order.","s7DecCompare",[96,2,906,3,0],[.69,.906,.96],
  "Start with the smallest tenths digit.","The number 0.690 starts with six tenths.","The remaining values have 906 and 960 thousandths respectively.","ordered");
ask("Compare two prices","The prices of two pens are 2.05 and 2.50 credits. Give the lower price and the combined price.","s7DecCompare",[205,2,250,2,0],[2.05,4.55],
  "The tenths digit determines the order.","Zero tenths is less than five tenths, so 2.05 is lower.","Adding 205 and 250 hundredths gives 455 hundredths, or 4.55.","ordered");
ask("Three fills","A bottle contains 0.75 litre, another 0.705 litre and a third 0.57 litre. Give the largest and smallest volumes in litres.","s7DecCompare",[75,2,705,3,0],[.75,.57],
  "Compare all three in thousandths.","The amounts are 750, 705 and 570 thousandths.","The extremes are 0.75 and 0.57 litre.","ordered");

section("Getting started · products and shares",calc,7,[6,8,10,11,13,15],"Check a product or quotient against a known fact and decide whether it is reasonable.",
  ["An order of six","A single strip costs 0.45 credit. Six cost ~6\\times45=270~ hundredths, or 2.70 credits. Dividing 2.70 by six restores 0.45."]);
ask("Seven small labels","Each label costs 0.36 credit. Give the price of seven labels and the change from 3 credits.","s7ScaleProduct",[36,2,7,0],[2.52,.48],
  "Use hundredths of a credit.","Seven groups of 36 hundredths make 252 hundredths, or 2.52.","Subtracting from three gives 0.48.","ordered");
ask("A pack of bottles","Five bottles each hold 1.25 litres. Give the total in litres and the amount in litres after 0.8 litre is used.","s7DecLots",[125,2,5,0],[6.25,5.45],
  "Multiply the capacity by five.","The five bottles hold 6.25 litres.","Taking off 0.80 litre leaves 5.45 litres.","ordered");
ask("A smaller factor","A tile has sides 0.6 m and 0.4 m. Give the product of 6 and 4 and then the area in square metres.","estimateFactors",[.6,.4,1],[24,.24],
  "Each dimension is in tenths.","Six fours give 24. Tenths times tenths give hundredths.","The product is 24 hundredths of a square metre, or 0.24.","ordered");
ask("Estimate first","Each of eight badges costs 1.93 credits. Use 2 credits per badge for an estimate, then give the exact cost.","s7ScaleProduct",[193,2,8,0],[16,15.44],
  "Eight times two is a little high.","The estimate is sixteen. The extra 0.07 per badge totals 0.56.","Deduct 0.56 to get the exact 15.44 credits.","ordered");
ask("Which calculation is reasonable?","Choose the correct value of ~0.8\\times0.7~.","estimateFactors",[.8,.7,1],"0.56",
  "A fraction of a positive number below one remains below one.","Eight tenths times seven tenths is 56 hundredths.","The correct product is 0.56.",["5.6","0.56","0.056"]);
ask("Fill the jars","There are 4.8 litres of juice and each jar holds 0.6 litre. Give the jar count and the litres used by three jars.","estimateFactors",[4.8,1,.6],[8,1.8],
  "Express the volumes as tenths.","There are 48 tenths to share in sixes, so eight jars.","Three jars require 18 tenths, or 1.8 litres.","ordered");
ask("How many lengths?","Cut 7.2 m into 0.9 m pieces with no loss. Give the number of pieces and the total length in metres of five pieces.","estimateFactors",[7.2,1,.9],[8,4.5],
  "Multiply both parts of the division by ten.","The quotient ~72/9~ is eight.","Five lengths total ~5\\times0.9=4.5~ m.","ordered");
ask("Six equal fares","Six friends share 15.90 credits equally. Give one share and the amount paid by two friends together.","s7MultiplyBack",[1590,2,6,25,1],[2.65,5.3],
  "Check the quotient by multiplying back.","In hundredths each pays ~1590/6=265~, or 2.65.","A pair pays ~2\\times2.65=5.30~ credits.","ordered");
ask("Check a proposed answer","For ~3.15\\div0.5~ a pupil suggests 0.63. Give the product of the suggestion and 0.5, then the correct quotient.","estimateFactors",[3.15,1,.5],[.315,6.3],
  "Division by one half counts halves.","The suggested answer gives ~0.63\\times0.5=0.315~, too small.","Doubling 3.15 gives the correct 6.3.","ordered");
ask("A comparison sign","Which sign belongs between 0.67 and 0.607, in that order?","s7DecCompare",[67,2,607,3,0],">",
  "Use 0.670 for the first value.","Compare 670 thousandths with 607 thousandths.","The first is greater, so use the greater-than sign.",["<","=",">"]);

section("Match the columns",reader,9,[16,17,19,21,23,25,27],"Align the decimal points. Add zeros on the right when helpful and identify the first unequal column.",
  ["Compare 6.103 and 6.13","Write 6.103 and 6.130. The units and tenths agree. Zero hundredths is less than three hundredths. Thus ~6.103<6.13~, regardless of the last digit."]);
ask("Which comes first?","Give 3.098 and 3.12 in increasing order.","s7DecCompare",[3098,3,312,2,0],[3.098,3.12],
  "Compare tenths before hundredths.","The units match, but the first number has zero tenths.","That gives ~3.098<3.120~.","ordered");
ask("A common unit for the comparison","Which statement is true about 1.03 m and 103 cm?","s8UnitMatch",[103,2,103,0,2,0],"They are equal",
  "Count centimetres in a metre.","The first length is 100 cm and another 3 cm.","Both are exactly 103 cm.",["The first is longer","They are equal","The first is shorter"]);
ask("Closest pair of thousandths","Between 0.381 and 0.38 give the larger number and then their difference.","s7DecCompare",[381,3,38,2,0],[.381,.001],
  "Write both to three decimal places.","The rightmost digits of 0.381 and 0.380 decide.","The former is greater by one thousandth.","ordered");
ask("Convert the smaller unit","Compare 3.6 m and 358 cm. Give both lengths in centimetres, shorter first.","s8UnitMatch",[36,1,358,0,2,0],[358,360],
  "Multiply metres by one hundred.","The first length is 360 cm.","The order is 358 cm, 360 cm.","ordered");
ask("Mass to one scale","Place 0.84 kg and 804 g in decreasing order, giving both in grams.","s8UnitMatch",[84,2,804,0,3,0],[840,804],
  "Use a thousand grams for each kilogram.","The kilogram measure is 840 g.","Start with 840, then 804.","ordered");
ask("A long tail","Which is larger out of 0.3999 and 0.4, and by how much?","s7DecCompare",[3999,4,4,1,0],[.4,.0001],
  "Append three zeros to 0.4.","The first value has 3999 ten-thousandths and the second has 4000.","The larger is 0.4, by 0.0001.","ordered");
ask("Same units, different tenths","Give 8.18, 8.081 and 8.108 in increasing order.","s7DecCompare",[818,2,8108,3,0],[8.081,8.108,8.18],
  "First isolate the number with zero tenths.","The number 8.081 is smallest.","Now compare 8.108 and 8.180. The hundredths digits put 8.108 first.","ordered");
ask("Across a units boundary","Place 1.02, 0.999 and 1.002 in decreasing order.","s7DecCompare",[102,2,1002,3,0],[1.02,1.002,.999],
  "Compare the units digit before looking at the decimal part.","Both numbers starting with one exceed 0.999.","The greater of those is 1.020, followed by 1.002.","ordered");
ask("What is between them?","Use 0.48, 0.408 and 0.484. Give the middle value and the gap between the extremes.","s7DecCompare",[408,3,484,3,0],[.48,.076],
  "Write the values as thousandths.","In increasing order the counts are 408, 480, 484.","The middle is 0.48. The gap is ~484-408=76~ thousandths.","ordered");
ask("A shortest route","Three routes measure 6.09 km, 6.9 km and 6.099 km. Give the two shortest distances in km, shorter first.","s7DecCompare",[609,2,6099,3,0],[6.09,6.099],
  "Find the routes with zero tenths.","Both 6.090 and 6.099 are shorter than 6.900.","The shorter of the pair is 6.090 km.","ordered");
ask("Missing thousandths","Write the two numbers with exactly three decimal places strictly between 1.209 and 1.212, in order.","s7DecCompare",[1209,3,1212,3,0],["1.210","1.211"],
  "Add one thousandth at each step.","The next mark after 1.209 is 1.210.","The next is 1.211. The following number is the excluded upper end.","precision");
ask("A narrow gap","Between 9.976 and 9.981, give the first and last possible values in steps of one thousandth, excluding both ends.","s7DecCompare",[9976,3,9981,3,0],[9.977,9.98],
  "Move a thousandth inwards from each endpoint.","The first is ~9.976+0.001=9.977~.","The last is ~9.981-0.001=9.980~.","ordered");

section("Compare different representations",reader,7,[28,30,31,32,34,36],"Compare fraction and decimal cards on the same line. Use a common denominator when a decimal expansion is inconvenient.",
  ["A common denominator","To compare ~5/8~ with 0.63, write ~0.63=63/100~. With denominator 800 the numerators are 500 and 504. So ~5/8<0.63~."]);
ask("A useful eighth","Give ~3/8~ as a decimal and then its distance from 0.4.","s8SignedCards",[3,8,4,1,0],[.375,.025],
  "Each eighth is 0.125.","Three eighths make 0.375.","The gap is ~0.400-0.375=0.025~.","ordered");
ask("Four cards","Arrange 0.62, 0.602, ~3/5~ and 0.6 in ascending order. Give the smallest value and the largest as decimals.","s8SignedCards",[3,5,602,3,0],[.6,.62],
  "Keep a repeated value in your ordered list.","The fraction equals 0.600. The order is 0.600, 0.600, 0.602, 0.620.","The extremes are 0.6 and 0.62.","ordered");
ask("Fractions on either side","Which is greater, ~7/20~ or 0.349? Give the larger value as a decimal and then the gap.","s8SignedCards",[7,20,349,3,0],[.35,.001],
  "Convert twentieths into thousandths.","Seven twentieths are 350 thousandths.","The fraction is larger by one thousandth.","ordered");
ask("All valid symbols","Select every symbol that gives a true statement between ~2/5~ and 0.40 in that order.","s8SignedCards",[2,5,40,2,0],"=|≤|≥",
  "Both non-strict inequalities allow equality.","Two fifths equal 0.4.","The true symbols are equals, less than or equal to and greater than or equal to.",["<","=",">","≤","≥","≠"]);
ask("A non-terminating fraction","Select the true comparison of ~2/3~ with 0.667.","s8SignedCards",[2,3,667,3,0],"2/3 < 0.667",
  "Use the denominator 3000 to avoid rounding.","The fraction becomes ~2000/3000~. The decimal becomes ~2001/3000~.","The decimal is larger by one three-thousandth.",["2/3 > 0.667","2/3 = 0.667","2/3 < 0.667"]);
ask("Is equality possible?","Choose the only false comparison.","s8SignedCards",[9,20,45,2,0],"9/20 ≠ 0.45",
  "Rewrite the fraction as hundredths.","Nine twentieths give ~45/100=0.45~.","The claim that the two values are unequal is false.",["9/20 ≤ 0.45","9/20 ≠ 0.45","9/20 ≥ 0.45"]);
ask("Order three cards","Give ~7/8~, 0.87 and 0.807 as decimals in ascending order.","s8SignedCards",[7,8,87,2,0],[.807,.87,.875],
  "Write each in thousandths.","Seven eighths are 875 thousandths.","The counts increase as 807, 870, 875.","ordered");
ask("Two cards with the same tenths","Write 0.242 and ~6/25~ in decreasing order as decimals.","s8SignedCards",[6,25,242,3,0],[.242,.24],
  "Each twenty-fifth equals four hundredths.","The fraction is 0.240.","Since 242 exceeds 240, the decimal card comes first.","ordered");
ask("Use a halfway value","Find the midpoint between 0.36 and ~2/5~ and then its distance from each endpoint.","s8SignedCards",[2,5,36,2,0],[.38,.02],
  "Convert both values to hundredths.","The endpoints are 36 and 40 hundredths. Their mean is 38 hundredths.","The midpoint is 0.38 and each gap is 0.02.","ordered");
ask("Two equal values in a group","The cards are ~11/20~, 0.505, 0.55 and 0.56. Give the value appearing twice and the range of all four.","s8SignedCards",[11,20,55,2,0],[.55,.055],
  "Start by changing the fraction to hundredths.","The fraction is 0.55. It matches the third card.","The range is ~0.560-0.505=0.055~.","ordered");

section("Measure on one scale",reader,11,[38,40,43,45,47,49,51,54],"Choose a common unit before ordering. Use the correct scale factor and attach a unit to a difference.",
  ["Two types of package","The first mass is 0.806 kg and the second 812 g. Convert 0.806 kg to 806 g. The second package is heavier by 6 g. Comparing only the written numbers would hide how close these readings are."]);
ask("Two thicknesses","Compare 0.84 cm with 8.6 mm. Give both thicknesses in millimetres, smaller first.","s8UnitMatch",[84,2,86,1,1,0],[8.4,8.6],
  "Each centimetre has ten millimetres.","The first thickness is 8.4 mm.","It is less than 8.6 mm.","ordered");
ask("Length of a bench","A bench is 1.82 m long and an alcove is 185 cm wide. Give the bench length and the spare length in centimetres.","s8UnitMatch",[182,2,185,0,2,0],[182,3],
  "Convert metres to centimetres before subtracting.","The bench is 182 cm long.","The gap is ~185-182=3~ cm.","ordered");
ask("Two jogging routes","One route is 1.305 km and another is 1350 m. Give the longer distance and then the difference in metres.","s8UnitMatch",[1305,3,1350,0,3,0],[1350,45],
  "A kilometre is one thousand metres.","The first route measures 1305 m.","The second route is longer at 1350 m, by 45 m.","ordered");
ask("Order three ribbons","Put 0.87 m, 8.9 cm and 880 mm in increasing order, giving all three in centimetres.","s8UnitMatch",[87,2,880,0,3,0],[8.9,87,88],
  "Choose centimetres as the shared unit.","The metre length is 87 cm and 880 mm is 88 cm.","The order in centimetres is 8.9, 87, 88.","ordered");
ask("Measure a component","Compare 0.074 m with 7.04 cm. Give both in millimetres, larger first.","s8UnitMatch",[74,3,704,2,2,0],[74,70.4],
  "There are 1000 mm per metre and ten per centimetre.","The first component is 74 mm.","The second is 70.4 mm, so the first is longer.","ordered");
ask("Two parcels","Parcel A weighs 1.006 kg and B weighs 1016 g. Give the smaller mass in grams and the gap in grams.","s8UnitMatch",[1006,3,1016,0,3,0],[1006,10],
  "Read the zero between whole kilograms and grams.","The first is 1006 g.","It is lighter by ~1016-1006=10~ g.","ordered");
ask("A set of weights","Order 0.92 kg, 902 g and 0.929 kg from heaviest to lightest, using grams.","s8UnitMatch",[92,2,902,0,3,0],[929,920,902],
  "Convert both decimal kilogram readings.","The converted masses are 920 g and 929 g.","The decreasing order is 929, 920, 902 grams.","ordered");
ask("A laboratory balance","One sample weighs 0.048 g and another weighs 48.5 mg. Give the heavier mass and the difference, both in milligrams.","s8UnitMatch",[48,3,485,1,3,0],[48.5,.5],
  "Each gram contains a thousand milligrams.","The first sample weighs 48 mg.","The second is heavier at 48.5 mg, a difference of 0.5 mg.","ordered");
ask("A target mass","A recipe needs 0.725 kg of flour. A supply of 702 g is available. Give the target in grams and the shortfall in grams.","s8UnitMatch",[725,3,702,0,3,0],[725,23],
  "Use grams throughout.","The recipe calls for 725 g.","An extra ~725-702=23~ g is needed.","ordered");
ask("A liquid measure","Compare 0.68 litre with 608 ml. Give the smaller amount in ml and the difference in ml.","s8UnitMatch",[68,2,608,0,3,0],[608,72],
  "Multiply litres by one thousand.","The amounts are 680 ml and 608 ml.","The latter is smaller by 72 ml.","ordered");
ask("Fill a beaker","The marks on a beaker are 0.045 litre, 54 ml and 0.050 litre. Give their increasing order in ml.","s8UnitMatch",[45,3,54,0,3,0],[45,50,54],
  "Three decimal places in litres correspond to single millilitres.","The two litre readings represent 45 ml and 50 ml.","The order is 45, 50, 54 ml.","ordered");
ask("Which container holds more?","A bottle holds 1.125 litres and a flask holds 1120 ml. Give the larger capacity and the difference, both in litres.","s8UnitMatch",[1125,3,1120,0,3,0],[1.125,.005],
  "Convert 1120 ml to litres.","The flask holds 1.120 litres.","The bottle holds 1.125 litres, greater by 0.005 litre.","ordered");
ask("A budget in two units","An item costs 6.08 credits online and 605 cents in a shop. There are 100 cents per credit. Give the lower price and the saving in cents.","s8UnitMatch",[608,2,605,0,2,0],[605,3],
  "Convert credits to cents.","The online price is 608 cents.","The shop is cheaper at 605 cents, saving three cents.","ordered");
ask("A map scale","On a map 1 cm means 100 m. Compare 3.07 cm on the map with an actual length of 312 m. Give the mapped distance in metres and the difference in metres.","s8UnitMatch",[307,2,312,0,2,0],[307,5],
  "Use the map key as the conversion factor.","The drawn distance represents ~3.07\\times100=307~ m.","This is five metres less than 312 m.","ordered");
ask("Two material rolls","One roll has 0.035 km of fabric and another has 3490 cm. Give the shorter length in metres and the difference in metres.","s7LengthStep",[35,3,3,2],[34.9,.1],
  "Express each length in metres.","The rolls contain 35 m and 34.90 m.","The shorter length is 34.9 m. The difference is 0.1 m.","ordered");
ask("A delivery limit","Three loads weigh 2.09 kg, 2095 g and 2.009 kg. Give the median and range in grams.","s8UnitMatch",[209,2,2095,0,3,0],[2090,86],
  "Sort all three masses after conversion.","The list in grams is 2009, 2090, 2095. The middle is 2090.","The range is ~2095-2009=86~ g.","ordered");
ask("An exact tie","Lengths A, B and C are 0.208 m, 20.8 cm and 209 mm. Give the shared length of the equal pair and the gap to the third, in millimetres.","s8UnitMatch",[208,3,208,1,2,0],[208,1],
  "Convert both A and B into the unit of C.","A is 208 mm and B is also 208 mm.","C is one millimetre longer.","ordered");
ask("Bridge two scales","A shelf fits a space of 0.965 m. Its supports take 4.5 cm in total, leaving room for a 915 mm box. Give the usable width and the leftover width in mm.","s8UnitMatch",[965,3,915,0,3,0],[920,5],
  "Deduct the supports before comparing with the box.","The width is 965 mm and the supports take 45 mm. That leaves 920 mm.","The difference between 920 and 915 is five millimetres.","ordered");

section("Negative values and finish times",reader,9,[56,58,59,61,63,64,65,67],"Place negative numbers on a continuous scale. For a fixed distance distinguish the shortest time from the greatest speed.",
  ["Which is greater?","The two cards ~-3/4~ and −0.73 have values −0.75 and −0.73. The latter lies two hundredths farther right, so ~-3/4<-0.73~. A smaller magnitude gives a larger negative value."]);
ask("Below freezing","Order −1.8, −1.08 and −1.81 from coldest to warmest.","s8SignedCards",[-9,5,-181,2,0],[-1.81,-1.8,-1.08],
  "The coldest temperature lies farthest left.","Write the numbers in hundredths as −180, −108 and −181.","The increasing order is −1.81, −1.80, −1.08.","ordered");
ask("A negative comparison","Which statement holds for ~-7/10~ and −0.68?","s8SignedCards",[-7,10,-68,2,0],"−7/10 < −0.68",
  "Write the fraction as negative hundredths.","Negative seventy hundredths lies left of negative sixty-eight hundredths.","The fraction is smaller.",["−7/10 = −0.68","−7/10 > −0.68","−7/10 < −0.68"]);
ask("Either side of zero","Arrange −0.052, 0.005 and −0.025 in ascending order.","s8SignedCards",[-52,1000,-25,3,0],[-.052,-.025,.005],
  "The only positive entry must come last.","Among the negatives, −52 thousandths lies left of −25 thousandths.","The numbers increase from −0.052 to −0.025 to 0.005.","ordered");
ask("Distance below sea level","Markers are at −3.05 m and −3.5 m relative to sea level. Give the higher signed reading and their separation in metres.","s8SignedCards",[-7,2,-305,2,0],[-3.05,.45],
  "A higher position is farther right on the number line.","The reading −3.05 is above −3.50.","The gap is ~-3.05-(-3.50)=0.45~ m.","ordered");
ask("A fraction below zero","Give ~-5/8~ and −0.63 as decimals in decreasing order.","s8SignedCards",[-5,8,-63,2,0],[-.625,-.63],
  "Use the denominator 1000.","Negative five eighths equal −0.625.","This is farther right than −0.630, so write it first.","ordered");
ask("A cold morning","The temperature rises from −2.65°C to 0.45°C and later falls to −1.2°C. Give the initial rise and the later fall as positive differences in degrees.","s8SignedCards",[-265,100,45,2,0],[3.1,1.65],
  "For a change across zero, add the distances to zero.","The rise is ~2.65+0.45=3.10~ degrees.","The fall is ~0.45+1.20=1.65~ degrees.","ordered");
ask("Choose the middle","From −0.6, ~-2/3~ and −0.606, give the median as a decimal and the largest value.","s8SignedCards",[-2,3,-606,3,0],[-.606,-.6],
  "Compare the fraction without rounding it to tenths.","Negative two thirds is less than −0.606. The remaining number is −0.600.","The median is −0.606 and the largest is −0.6.","ordered");
ask("A drop through zero","A balance starts at 0.32 credit and falls to −0.49 credit. Give the size of the fall and the amount needed to return from the final balance to zero.","s8SignedCards",[-49,100,32,2,0],[.81,.49],
  "Measure both distances on the line.","The first change spans ~0.32+0.49=0.81~ credit.","The final position is 0.49 credit below zero.","ordered");
ask("A swimming heat","Lanes 1, 2 and 3 finish in 32.71, 32.17 and 32.70 seconds. Give the winning lane number and the margin over the runner-up in seconds.","s8SwimClock",[3271,3217,3270,0],[2,.53],
  "Sort times with the earliest first.","Lane 2 is fastest at 32.17 s. Lane 3 is next at 32.70 s.","The winning margin is ~32.70-32.17=0.53~ s.","ordered");
ask("A local race record","The previous best is 48.60 s. New times are 48.58, 48.06 and 48.61 s. Give the number of swimmers beating the record and the improvement made by the fastest in seconds.","s8SwimClock",[4858,4806,4861,0],[2,.54],
  "Only times below 48.60 count.","The first two times are faster. The second is the lowest.","Subtract 48.06 from 48.60 to find 0.54 s.","ordered");
ask("A tie in the final","The times are 27.5, 27.49 and 27.50 seconds. Give the number of swimmers tied for second and the spread of all three times in seconds.","s8SwimClock",[2750,2749,2750,0],[2,.01],
  "Write the first time with a final zero.","The third time equals the first, with both behind 27.49 s.","Two swimmers share second. The spread is one hundredth of a second.","ordered");
ask("A time rounded too soon","Can 25.33 s and 25.34 s be ranked using only the times rounded to one decimal place?","s8SwimClock",[2533,2534,2540,0],"No, both round to 25.3",
  "Round each time, then see if the order is still visible.","Both hundredths digits are below five.","Each result reads 25.3 s. The original times distinguish the swimmers.",["Yes, the second becomes 25.4","No, both round to 25.3","No, both round to 25.4"]);

section("Compare fifth terms",reader,6,[68,70,72,74],"Move four times to reach term five. Predict whether the order changes or the two sequences meet.",
  ["Four additions","Start A at 0.12 and add 0.09 each time. Start B at 0.60 and subtract 0.03. The fifth terms are ~0.12+4(0.09)=0.48~ and ~0.60-4(0.03)=0.48~. The initial gap closes by 0.12 on each step."]);
ask("Two growing sequences","A starts at 0.45 and adds 0.08. B starts at 0.60 and adds 0.03. Give their fifth terms, A first.","s8DecimalSteps",[45,8,60,3,1,0],[.77,.72],
  "From the first term, take four steps.","A reaches ~0.45+0.32=0.77~.","B reaches ~0.60+0.12=0.72~. A has overtaken B.","ordered");
ask("One decreasing sequence","A starts at 1.02 and subtracts 0.09. B starts at 0.19 and adds 0.12. Give the fifth terms in that order.","s8DecimalSteps",[102,-9,19,12,1,0],[.66,.67],
  "Take care with the negative step.","Four subtractions give ~1.02-0.36=0.66~.","Four additions give ~0.19+0.48=0.67~.","ordered");
ask("Meet at a negative value","A starts at −1.4 with step 0.25. B starts at 0.2 with step −0.15. Give the two fifth terms, A first.","s8DecimalSteps",[-140,25,20,-15,1,0],[-.4,-.4],
  "Compare changes of one whole and six tenths.","A increases by one to reach −0.4.","B decreases by 0.6 to reach −0.4 too.","ordered");
ask("Separating starts","A starts at −0.08 and adds 0.04. B starts at −0.05 and subtracts 0.06. Give the larger fifth term and the gap between the fifth terms.","s8DecimalSteps",[-8,4,-5,-6,1,0],[.08,.37],
  "Find both fifth terms before comparing.","A reaches 0.08 and B reaches −0.29.","The larger is 0.08. Their separation is ~0.08+0.29=0.37~.","ordered");
ask("When does A pass B?","A starts at 0.3 and adds 0.11. B starts at 0.58 and adds 0.02. Give the first term number at which A is greater and the fifth term of A.","s8DecimalSteps",[30,11,58,2,1,0],[5,.74],
  "The initial gap shrinks by nine hundredths per move.","After three moves the fourth terms are 0.63 and 0.64. A is still behind.","After four moves the values are 0.74 and 0.66. Term five is the first crossing.","ordered");
ask("Find a starting card","A adds 0.14 and reaches 0.91 at term five. B starts at 0.35 and adds 0.12. Give A's start and B's fifth term.","s8DecimalSteps",[20,14,35,12,1,0],[.35,.83],
  "Subtract four steps from the target for A.","The start is ~0.91-0.56=0.35~.","B reaches ~0.35+0.48=0.83~.","ordered");
ask("Equal at the fifth","A starts at 0.82 and subtracts 0.07. B starts at 0.06. Give the positive step B needs to tie at term five and the common term.","s8DecimalSteps",[82,-7,6,10,1,0],[.12,.54],
  "Compute A first, then divide the missing gain by four.","The target is ~0.82-0.28=0.54~.","The gain for B is 0.48 across four steps. Its step is 0.12.","ordered");

section("Which endpoints count?",reader,4,[75,76,78],"Draw two boundaries, test equality and select mixed cards that meet both conditions.",
  ["A pile of cards","For ~0.25<x\\le0.75~, reject ~1/4~ but keep ~3/4~. A card marked 0.251 belongs because it exceeds the lower bound by one thousandth."]);
ask("The two extreme cards","From 0.25, 0.28, 0.5, 0.75 and 0.9, give the smallest and largest values satisfying ~0.25<x\\le0.75~.","s8Both",[.25,.75,0,1,.5,0],[.28,.75],
  "Check each endpoint first.","The lower bound is excluded, making 0.28 the first usable card.","The upper bound is included, so 0.75 is the last.","ordered");
ask("Signed selection","From −1, −0.75, −0.4, 0, 0.25 and 0.5, list all the cards in ~-0.75\\le x<0.25~.","s8Range",[-.75,.25,1,0,-.75,0],[-.75,-.4,0],
  "Check the solid mark and the ring.","Keep −0.75 and exclude 0.25.","The internal cards −0.4 and zero also belong.");
ask("A fraction at the edge","Which card lies outside ~0.6<x\\le0.9~?","s8SignedCards",[3,5,6,1,0],"3/5",
  "Express each fraction in tenths or hundredths.","Three fifths equals the excluded value 0.6.","The other values are 0.61, 0.8 and 0.9, all inside.",["0.61","4/5","3/5","9/10"]);
ask("An unequal pair","Select all true symbols that compare ~-3/8~ with −0.38, in that order.","s8SignedCards",[-3,8,-38,2,0],">|≥|≠",
  "Convert to signed thousandths.","Negative three eighths equals −0.375, which lies to the right of −0.380.","Greater than, greater than or equal to, and unequal are all true.",["<","≤",">","≥","≠","="]);
ask("A hidden value","Which card is strictly between ~5/8~ and 0.63?","s8SignedCards",[5,8,627,3,0],"0.627",
  "Compare using three decimal places.","The open boundaries are 0.625 and 0.630.","Only 0.627 is strictly inside.",["0.625","0.627","0.630","0.632"]);

section("Exit · order and justify",reader,3,[80,81,82],"Compare signed cards and measures, then test an endpoint.");
ask("Exit · descending order","Write −0.41, ~-2/5~ and −0.405 in decreasing order as decimals.","s8SignedCards",[-2,5,-405,3,0],[-.4,-.405,-.41],
  "Start with the number closest to zero.","The three values in thousandths are −410, −400 and −405.","Start at −400 and move left through −405 to −410 thousandths.","ordered");
ask("Exit · a mass difference","Compare 0.307 kg and 37.5 g. Give the greater mass and their difference in grams.","s8UnitMatch",[307,3,375,1,3,0],[307,269.5],
  "Convert to grams first.","The larger mass is 307 g.","Subtract 37.5 to get 269.5 g.","ordered");
ask("Exit · check both signs","Which card satisfies ~-0.5<x\\le-0.25~?","s8Both",[-.5,-.25,0,1,-.5,0],"−1/4",
  "Test the two fraction cards as decimals.","The number −0.5 is excluded and −0.25 is included.","Only −1/4 fits. The number −0.2 lies too far right.",["−0.6","−1/2","−1/4","−0.2"]);

export const compareQuantitiesDeck=assemble(lowerLessons[104],groups,cards,{model:"s8SignedCards",seed:[-3,8,-38,2,0]},{
  hook:"Would a longer decimal always win? Race two number cards to the right of a line, then decide why a swimmer wants the smaller time.",
  objective:"Compare and order positive and negative decimals and fractions, including quantities in different units and values in intervals.",
  success:"I can justify all six comparison symbols, use common units and explain which endpoint a value meets.",
  codes:"8Nf.06 · 8Nf.07 · 8Nf.08",
  homework:"Create five decimal cards and five fraction cards between −0.6 exclusive and 0.8 inclusive. Draw pairs, describe each comparison in words and symbols, then place all ten on one line. Include an equal pair.",
  examples,notes:[
    ["Compare","Align points, complete place columns with zeros and read the first unequal place."],
    ["Represent","Fractions with a common positive denominator follow the order of their numerators."],
    ["Measure","Convert into one unit before comparing or subtracting."],
    ["Signed values","The greater number is farther right. The negative number closer to zero is greater."],
    ["Intervals","Use the equality bar to decide whether a boundary belongs. The symbol ≠ rules out a tie."],
    ["Sequences","The fifth term is four changes after the first."]
  ]
});
