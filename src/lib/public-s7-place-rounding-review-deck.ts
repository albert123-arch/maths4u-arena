import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-place-value";

section("Check the factor",reader,10,[1,2,3,4],"Start without a calculator. Read the exponent aloud, estimate the size and use a second representation to justify the factor. Explain one mistake that someone might make.",
  ["Make a comparison","A factor of ~10^4~ has four factors of 10. Combining a factor of 1000 and a factor of 10 has the same effect. Adding those numbers gives only 1010."]);
ask("An order of labels","A supplier has ten crates. Each contains ten packets of ten labels. Express the total as a power of 10. Enter the exponent then the number of labels.","s7BuildTen",[3,0],[3,1000],
  "Multiply the three counts together.","~10\\times10\\times10=10^3~. The exponent counts the three factors.","There are 1000 labels. For a second check, each crate holds 100 labels.","ordered");
ask("Which two routes?","Which two calculations give exactly ~10^5~? Explain how you can tell without multiplying every digit.","s7BuildTen",[5,0],"100 × 1000|1000000 ÷ 10",
  "Count the net number of factors of ten.","Two and three factors combine to give five. A million divided by ten also has five remaining factors.","Both results are 100000. The other calculations give 10000 and 50000.",["100 × 1000","1000000 ÷ 10","10 × 1000","5 × 10000"]);
ask("Reverse a scale","A number is multiplied by ~10^7~ and then divided by ~10^3~. Enter the single multiplier that does the same thing. Explain with factors.","s7BuildTen",[7,0],10000,
  "Cancel one factor of ten for each division by ten.","Seven factors followed by three cancellations leave four factors.","The multiplier is ~10^4=10000~. Check with a starting value of 1.");
ask("The missing power","A fixed positive power of ten is used on two successive rises in a wall. The bottom is 3 and the top is 3000000. Give the multiplier for one rise, then the middle row.","s7ScaleWall",[3,0,3,0],[1000,3000],
  "How many places did the 3 move? Share this move equally.","The 3 moves six columns left altogether. Three places per rise give a multiplier of 1000.","The middle number is 3000. Another multiplication by 1000 gives 3000000.","ordered");

section("Track one digit",reader,12,[5,6,7,8],"Sketch a place chart for each calculation. Circle the starting digit, keep the decimal point fixed and explain its final place. Check each answer with an inverse operation.",
  ["A digit changes value","In 0.905 the 9 means 9 tenths. After multiplication by 100, it means 9 tens. The resulting number is 90.5."]);
ask("A decimal with two zeros","Find ~3.007\\times10^3~. Then give the value of the 7 in your answer.","s7FixedPoint",[3007,3,3,0],[3007,7],
  "The 7 begins in thousandths.","Three shifts left take 3 to thousands and 7 to ones.","The product is 3007. The 7 contributes seven ones. Reversing gives 3.007.","ordered");
ask("Part of one","Find ~54\\div1000~ and check the values of both digits in your answer.","s7FixedPoint",[54,0,3,1],.054,
  "Three places right will take both digits beyond ones.","The 5 represents five hundredths and the 4 represents four thousandths.","~0.05+0.004=0.054~. Multiplying by 1000 returns 54.");
ask("The same two digits","Starting with 0.079, multiply first by 100 and separately by 10000. Enter both results in that order. How many times as large is the second?","s7FixedPoint",[79,3,4,0],[7.9,790],
  "For the second calculation restart at 0.079.","Two places left put 7 in ones, giving 7.9. Four places left give 790.","The second result is 100 times as large, because there are two extra factors of ten.","ordered");
ask("Three divisions","Begin with 6.03. After each of three divisions by 10, record the result. Give the three numbers in order.","s7RepeatedTenth",[603,2,3],[.603,.0603,.00603],
  "Keep the zero between 6 and 3 in every row.","The first two results are 0.603 and 0.0603.","One more step gives 0.00603. Multiplying this by 1000 gives the starting number.","ordered");

section("Check an inverse or a unit",reader,12,[9,10,11,12],"Choose a direction before calculating. For the same length, the count of smaller units is larger. Use this to challenge the operation and check the result.",
  ["A unit as a test","A 2.5 m board measures 250 cm. A reading of 0.025 cm is too small, because centimetres are the smaller unit and more are needed."]);
ask("Recover the start","Multiplying a small number by 10000 gives 640. Find the starting number and show where the 6 began.","s7FixedPoint",[640,0,4,1],.064,
  "The inverse moves all digits four columns right.","640 becomes 0.064. The 6 begins in hundredths before the multiplication.","Moving four columns left takes the 6 back to hundreds.");
ask("A missing divisor","A drawing shrinks a 2300 mm length to 0.023 mm. By what number did the designer divide? Give the divisor, not the exponent.","s7FixedPoint",[2300,0,5,1],100000,
  "Follow 2 from thousands to hundredths.","The 2 moves three places to reach ones and two more to reach hundredths.","Five places give a divisor of ~10^5=100000~. Multiplying 0.023 by this gives 2300.");
ask("Two labels for a bridge","A bridge is 0.615 km long. Enter its length in metres and then in millimetres.","s7LengthStep",[615,3,3,0],[615,615000],
  "Use two factors of a thousand.","First ~0.615\\times1000=615~ m.","Then ~615\\times1000=615000~ mm. The total factor is a million.","ordered");
ask("Find the longer route","One route is 0.37 km and another is 38900 cm. Which route is longer? Enter the difference in metres.","s7LengthStep",[37,2,3,2],19,
  "Convert both distances to metres.","0.37 km is 370 m. Divide 38900 by 100 to get 389 m.","The second is longer by ~389-370=19~ m.");

section("Choose the nearest value",reader,11,[13,14,15,16],"Identify the requested place and describe the two nearest candidates. Test the original number against the halfway mark. Keep every requested zero when you write the result.",
  ["Direct rounding","9.448 rounds to 9.4 to one place. Rounding first to 9.45 and then to 9.5 would give a different answer."]);
ask("Accuracy on a dial","A dial shows 12.349. Give the reading to one and then two decimal places, starting from the original for each.","decimalLens",[12349,3,1],["12.3","12.35"],
  "Underline the deciding digit separately for each answer.","For tenths the 4 in hundredths means keep the 3. For hundredths the 9 means round up.","The answers are 12.3 and 12.35. Rounding the second answer again would give 12.4, which is incorrect for the original.","precision");
ask("Halfway to the next whole","Round 8.995 to two decimal places. Explain why the ones digit changes.","s7HalfStep",[899,2,50],"9.00",
  "Write the neighbouring hundredths, including zeros.","8.995 is midway between 8.99 and 9.00. Choose the larger value.","The carry passes through both nines. The two zeros in 9.00 show the required places.","precision");
ask("Check the interval","A display reads 4.7 after rounding to one decimal place. Original readings have exactly two decimal places. Give the smallest and the largest possible originals, in order.","s7WindowTest",[47,1,-5],["4.65","4.74"],
  "Which of 4.65 and 4.75 rounds to 4.7?","The lower midpoint 4.65 works. The upper midpoint 4.75 rounds to 4.8.","The last available hundredth below 4.75 is 4.74. The answers are 4.65 and 4.74.","precision");
ask("A shared distance","A 19 m roll is cut into seven identical lengths without waste. Give one length in metres to three decimal places.","s7Quotient",[19,7,3],"2.714",
  "Use the original quotient. Locate the fourth decimal digit.","The quotient starts 2.714285. The next digit after 2.714 is 2.","Each length is about 2.714 m. The rounded lengths total 18.998 m because of rounding.","precision");

section("Report a measurement",reader,7,[17],"Combine a change of units and a rounding instruction. Mark the exact and approximate answers separately. Explain which information would be lost by rounding early.",
  ["Keep the exact reading","A path is 3276 m, exactly 3.276 km. Reported to two places it is 3.28 km. This report represents a reading 4 m longer than the original."]);
ask("A timing comparison","A clock records 6045 milliseconds. There are 1000 milliseconds in a second. Enter the exact time in seconds, then the reading in seconds to two decimal places. How many milliseconds does the rounded display add?","s7HalfStep",[604,2,50],["6.045","6.05"],
  "Convert to seconds first. Keep all the digits until the last step.","~6045\\div1000=6.045~ seconds. The midpoint between 6.04 and 6.05 rounds up to 6.05 seconds.","The display is 0.005 seconds above the exact time, which is 5 milliseconds.","precision");

section("Exit check",reader,8,[18,19,20],"Choose the power, recover the input and round a calculated measurement. Check at least one answer with a different model.");
ask("Exit · find the power","A length changes from 0.004 m to 40 m after multiplication by ~10^n~. Give n.","s7FixedPoint",[4,3,4,0],4,
  "Follow the 4 from thousandths to tens.","Three steps reach ones and the fourth reaches tens.","~0.004\\times10000=40~. The exponent is 4.");
ask("Exit · reverse the scale","What number gives 0.088 when divided by a million?","s7FixedPoint",[88,3,6,0],88000,
  "Recover the starting amount by multiplying.","Move the digits six places to the left. Three shifts give 88 and three more give 88000.","Dividing 88000 by one million gives 0.088.");
ask("Exit · a mean reading","Six readings total 48.03 m. Give the mean in metres to two decimal places.","s7HalfStep",[800,2,50],"8.01",
  "Find the exact mean before rounding.","~48.03\\div6=8.005~. This is midway between 8.00 and 8.01.","The exact halfway value rounds to 8.01 m.","precision");

export const placeRoundingReviewDeck=assemble(lowerLessons[17],groups,cards,{model:"s7ScaleWall",seed:[4,1,2,0]},{
  hook:"A length is recorded in millimetres and converted to metres. Then its label is rounded. Which step can be undone exactly? Give two readings that could have the same final label.",
  objective:"Review scaling by powers of ten and rounding to decimal places. Explain the order of operations when reporting a measurement.",
  success:"I can reverse a scale factor, check a unit change, round once and explain why the original value may be unknown.",
  codes:"7Np.01 · 7Np.02",
  homework:"Create two millimetre lengths that are different but give the same rounded metre reading to two decimal places. Find the smallest and largest whole millimetre lengths with this reading. Check a boundary with the number line.",
  examples,notes:[
    ["Count","An exponent counts factors. Compare the start and end columns of the same non-zero digit."],
    ["Move","Keep the decimal point fixed. Multiplication by 100 moves the digits two places left and division by 100 moves them two places right."],
    ["Check","Undo a multiplication with a division. Check that smaller units require a larger count for a fixed positive length."],
    ["Precision","Find the two neighbours at the required place. For a positive halfway value choose the higher neighbour. Keep the final zeros."],
    ["Report","Convert exactly before rounding. A rounded label can represent several original readings, so keep the original for future calculations."]
  ]
});
