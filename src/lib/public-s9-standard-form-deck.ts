import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-standard-form";

const place="sfPlace",balance="sfBalance",compare="sfCompare",round="sfRound",prod="sfProduct",sum="sfSum",trip="s9TripFactor",board="s9DoublingGrid";
const form=" Give the coefficient, then the exponent, in standard form.";
section("Move through place values",reader,9,[1,2,3,5],
  "For a positive number in standard form write ~a\\times10^n~ where ~1\\le a<10~ and n is an integer. Multiplying by ten makes each digit worth ten times as much. A decimal point identifies the units column.",
  ["A stadium counter","A display reads 735 000. From 7.35 to 735 000 takes five multiplications by 10. The standard form is ~7.35\\times10^5~."]);
ask("Starting from a decimal","Write ~6.28\\times10^4~ as an ordinary number.",place,[6.28,4],62800,
  "Track the place value of the 6.","It moves from units to ten-thousands. The 2 is in the thousands and the 8 in the hundreds.","The value is 62 800.");
ask("Bounds for a coefficient","Select every number that is allowed as the positive coefficient in standard form.",balance,[1,4,0],"1|7.09|9.99",
  "Apply both ends of ~1\\le a<10~.","The lower endpoint 1 is included. The upper endpoint 10 is excluded.","The allowed values are 1, 7.09 and 9.99.",["0.99","1","7.09","9.99","10"]);
ask("One place less","Calculate ~8.05\\times10^5\\div10~. Give the ordinary number.",place,[8.05,5],80500,
  "Reduce the exponent by one.","Dividing by 10 gives ~8.05\\times10^4~.","The result is 80 500.");
ask("Find the missing power","Find n if ~3.6\\times10^n=36000000~.",place,[3.6,0],7,
  "Count place-value shifts from 3.6 to 36 million.","The 3 moves to the ten-millions place.","The required index is 7.");
ask("A digit inside the number","A counter displays ~4.07\\times10^6~. What is the value of the digit 7?",place,[4.07,6],70000,
  "The zero keeps the 7 in the hundredths place of the coefficient.","Seven hundredths of a million is ~7\\times10^4~.","The digit represents 70 000.");
section("Preserve the value",reader,10,[6,7,9,11,13],
  "Dividing the coefficient by 10 requires increasing the exponent by one to preserve the value. An equivalent expression may still need adjusting to be in standard form.",
  ["Repair the coefficient","~38.2\\times10^5~ is equivalent to ~3.82\\times10^6~. Dividing the coefficient by ten is balanced by multiplying the power of ten by ten."]);
ask("Normalise a coefficient","Rewrite ~52\\times10^3~."+form,balance,[5.2,4,1],[5.2,4],
  "The starting coefficient exceeds the upper limit.","Divide 52 by 10 and add 1 to the exponent.","The result is ~5.2\\times10^4~.","ordered");
ask("Across the boundary","Multiply ~9.6\\times10^4~ by ten. What is the new exponent when the result is in standard form?",place,[9.6,4],5,
  "Keep the coefficient unchanged.","Multiplication by ten adds one to the power of ten.","The new exponent is 5.");
ask("A coefficient below one","Rewrite ~0.73\\times10^8~."+form,balance,[7.3,7,-1],[7.3,7],
  "The coefficient must be at least one.","Multiply 0.73 by 10, so divide the power of ten by 10.","The value is ~7.3\\times10^7~.","ordered");
ask("A large archive","A sensor archive contains 582 000 000 readings."+form,balance,[5.82,8,1],[5.82,8],
  "Keep one non-zero digit before the decimal point.","The 5 represents five hundred million.","The number is ~5.82\\times10^8~.","ordered");
ask("Preserve the internal zero","A library holds 3 040 000 records."+form,balance,[3.04,6,2],[3.04,6],
  "Keep the zero between 3 and 4.","The leading digit lies in the millions column.","The value is ~3.04\\times10^6~.","ordered");
ask("A single leading digit","Write 90 000 000 000 in standard form. Give the coefficient and exponent in order.",balance,[9,10,1],[9,10],
  "Count the places following 9.","There are ten digits after the leading 9.","This gives ~9\\times10^{10}~.","ordered");
ask("Same value, three cards","Select every expression equal to 650 000, including any equivalent form that still needs normalising.",balance,[6.5,5,1],"~65\\times10^4~|~6.5\\times10^5~|~0.65\\times10^6~",
  "Compensate each multiplication or division of the coefficient with a change in the exponent.","Six hundred and fifty thousand is ~6.5\\times10^5~.",
  "Using 65 requires exponent 4. Using 0.65 requires exponent 6.",["~65\\times10^4~","~6.5\\times10^5~","~0.65\\times10^6~","~65\\times10^5~"]);
ask("Compare large counts","Which number is greater, ~9.98\\times10^5~ or ~1.01\\times10^6~?",compare,[9.98,5,1.01,6],"~1.01\\times10^6~",
  "Both coefficients already lie in the standard interval.","The two values are 998 000 and 1 010 000.","The larger exponent gives the larger number here.",["~9.98\\times10^5~","~1.01\\times10^6~","Equal"]);
section("Round the coefficient",reader,7,[14,16,17],
  "Keep the required number of significant figures. Use the next digit to round, then check the coefficient again. A carry can move a number into a new power of ten.",
  ["A carry","To two significant figures, ~9.96\\times10^5~ first gives ~10\\times10^5~. Write ~1.0\\times10^6~ so the coefficient is valid and the precision is clear."]);
ask("Round to two figures","Round ~6.74\\times10^8~ to two significant figures."+form,round,[6.74,8,2],[6.7,8],
  "The third digit decides what happens to the second digit.","The next digit is 4 so keep 6.7.","This gives ~6.7\\times10^8~.","ordered");
ask("Round upwards","Give ~2.86\\times10^7~ to two significant figures."+form,round,[2.86,7,2],[2.9,7],
  "Keep the first two significant digits initially.","The next digit is 6, so raise the 8 to 9.","The rounded result is ~2.9\\times10^7~.","ordered");
ask("Carry into a new power","Round ~9.98\\times10^6~ to two significant figures. Select the standard form showing that precision.",round,[9.98,6,2],"~1.0\\times10^7~",
  "The rounded coefficient reaches ten.","Normalise the coefficient and raise the exponent by one.","Write ~1.0\\times10^7~. The final zero shows two significant figures.",["~1.0\\times10^7~","~1.0\\times10^6~","~9.9\\times10^6~","~10\\times10^6~"]);
ask("One significant figure","Round ~4.51\\times10^9~ to one significant figure and enter the resulting ordinary number.",round,[4.51,9,1],5000000000,
  "Check the tenths digit.","The coefficient rounds to 5 and stays below ten.","The answer is 5 000 000 000.");

section("Calculate, then round",reader,11,[18,19,20,22,24],
  "For products and quotients, use index laws on powers of ten. For sums and differences, put both amounts in the same power of ten first. Keep unrounded values until the final step.",
  ["One power for adding","~3.5\\times10^6+4\\times10^5=(3.5+0.4)\\times10^6=3.9\\times10^6~. Both coefficients now count millions."]);
ask("A direct product","Calculate ~(2.1\\times10^3)(4\\times10^5)~."+form,prod,[2.1,3,4,5,0],[8.4,8],
  "Treat the coefficients and indices separately.","The coefficient is ~2.1\\times4=8.4~ and the index sum is 8.","The result is ~8.4\\times10^8~.","ordered");
ask("A product needing adjustment","Multiply ~6\\times10^4~ by ~5.5\\times10^3~."+form,prod,[6,4,5.5,3,0],[3.3,8],
  "Check whether the first coefficient is in range.","The product is ~33\\times10^7~.","Rewrite this as ~3.3\\times10^8~.","ordered");
ask("Division and a small coefficient","Calculate ~(2.4\\times10^9)\\div(8\\times10^3)~."+form,prod,[2.4,9,8,3,1],[3,5],
  "The quotient of the coefficients is less than one.","The first result is ~0.3\\times10^6~.","Adjust to ~3\\times10^5~.","ordered");
ask("A direct quotient","Divide ~8.4\\times10^8~ by ~3\\times10^2~."+form,prod,[8.4,8,3,2,1],[2.8,6],
  "Subtract the divisor index.","The coefficients give 2.8. The power is ~10^{8-2}~.","The result is ~2.8\\times10^6~.","ordered");
ask("Add two totals","Combine ~4.6\\times10^7~ and ~8\\times10^6~ by addition."+form,sum,[4.6,7,8,6,0],[5.4,7],
  "Write the second amount in tens of millions.","The second term is ~0.8\\times10^7~.","Add the coefficients to get ~5.4\\times10^7~.","ordered");
ask("A remaining quantity","Work out ~3.1\\times10^6-2.8\\times10^6~."+form,sum,[3.1,6,2.8,6,1],[3,5],
  "Keep the common power of ten while subtracting.","The difference is ~0.3\\times10^6~.","The standard form is ~3\\times10^5~.","ordered");
ask("Avoid a double rounding","Multiply ~2.49\\times10^3~ by ~3.01\\times10^2~. Round only the final answer to two significant figures."+form,prod,[2.49,3,3.01,2,0],[7.5,5],
  "Multiply before shortening the coefficients.","The unrounded product is ~7.4949\\times10^5~.","The next digit after 7.4 is 9, giving ~7.5\\times10^5~.","ordered");
section("Use a rate or one turn",reader,9,[25,26,28,29],
  "Choose units that match. Multiplying time by a rate gives distance. Divide the total distance by the distance per wheel turn to count complete turns. State any approximation used.",
  ["Estimate turns","A wheel travels 2 m per turn. A trip of 36 km covers ~3.6\\times10^4~ m. Divide by 2 to estimate ~1.8\\times10^4~ turns."]);
ask("A long flight","A survey aircraft flies at 240 km per hour for a total of ~1.5\\times10^3~ hours. Find the total distance in kilometres."+form,trip,[1.5,3,240,0,0,0],[3.6,5],
  "Write 240 as ~2.4\\times10^2~.","Multiply ~1.5\\times2.4~ and add the indices.","The distance is ~3.6\\times10^5~ km.","ordered");
ask("Hours on the route","A train travels ~7.2\\times10^5~ km at an average 90 km per hour. Find the travelling time in hours."+form,trip,[7.2,5,90,1,0,0],[8,3],
  "Divide the distance by the speed.","Use ~90=9\\times10^1~. This gives ~0.8\\times10^4~ hours.","The result is ~8\\times10^3~ hours.","ordered");
ask("Scale up the journeys","A fleet makes ~3.2\\times10^4~ journeys of 125 km each. Find the combined distance in km."+form,prod,[3.2,4,1.25,2,0],[4,6],
  "Write 125 in standard form.","The coefficient product is ~3.2\\times1.25=4~.","The distance is ~4\\times10^6~ km.","ordered");
ask("Wheel revolutions","A wheel covers 2.4 m per revolution. How many revolutions cover 96 km?"+form,trip,[9.6,4,2.4,1,1,0],[4,4],
  "Change kilometres to metres before dividing.","The distance is ~9.6\\times10^4~ m.","Divide by 2.4 to get ~4\\times10^4~ turns.","ordered");
ask("An underestimated circumference","A rider estimates the distance per turn as 2 m. The actual value is 2.5 m. For 50 000 m, how many extra turns does the estimate predict?",trip,[5,4,2,1,1,90],5000,
  "Test both distances per turn on the same journey.","The estimated count is 25 000. The actual count is ~50000/2.5=20000~.","The estimate exceeds the actual number by 5000 turns.");
section("Investigate a doubling board",reader,8,[30,32,33,34],
  "Place one counter on square 1. Put twice as many on each following square. Distinguish the number on the last square from the total placed so far.",
  ["First four squares","The counts are 1, 2, 4, 8. Their sum is 15. Doubling the sum and subtracting the original cancels every term except the new 16 and the missing 1."]);
ask("The eighth square","A board starts with one counter and doubles on each successive square. How many counters are on square 8?",board,[8,1,0,0],128,
  "Count the number of moves from square 1.","Seven doublings give ~2^7~.","There are 128 counters on square 8.");
ask("Count the doublings","With one counter on square 1 and twice as many on each new square, which power of two gives the number on square 31? Enter the exponent.",board,[31,1,0,0],30,
  "Square 1 contains ~2^0~ counters.","Each move advances the exponent by one.","The exponent on square 31 is 30.");
ask("The running total","Starting at one and doubling each time, how many counters have been used through the end of square 12?",board,[12,1,0,0],4095,
  "The total through a square is one less than the next square’s count.","Square 13 would take ~2^{12}=4096~.","The running total through square 12 is 4095.");
ask("A large power","Square 31 contains ~2^{30}=1073741824~ counters. Round this count to three significant figures."+form,board,[31,1,0,0],[1.07,9],
  "The leading digit is in the billions column.","Begin with ~1.073741824\\times10^9~.","The fourth digit is 3, giving ~1.07\\times10^9~.","ordered");
ask("A grain for every counter","A full 64-square board starts with one grain and doubles each time. The total is 18 446 744 073 709 551 615 grains. Give this total to three significant figures in standard form, coefficient then exponent.",board,[64,1,1,0],[1.84,19],
  "Count the digits before deciding the power.","The total has twenty digits and starts with 1844.","The first three digits stay unchanged, giving ~1.84\\times10^{19}~.","ordered");
section("Exit check",reader,6,[35,36,37],"Check the coefficient interval, the sign of the power and the requested accuracy.");
ask("Exit · A large count","Write 70 500 000 in standard form, giving the coefficient and the exponent in order.",balance,[7.05,7,1],[7.05,7],
  "Keep the internal zero.","The leading digit is in the ten-millions position.","The number is ~7.05\\times10^7~.","ordered");
ask("Exit · A short product","Calculate ~(7.2\\times10^5)(5\\times10^2)~."+form,prod,[7.2,5,5,2,0],[3.6,8],
  "First accept a temporary coefficient above 10.","The product is ~36\\times10^7~.","Normalise to ~3.6\\times10^8~.","ordered");
ask("Exit · A difference","Calculate ~6.4\\times10^8-9\\times10^7~."+form,sum,[6.4,8,9,7,1],[5.5,8],
  "Use a common exponent of 8.","Subtract 0.9 from 6.4.","The answer is ~5.5\\times10^8~.","ordered");

export const standardForm9Deck=assemble(lowerLessons[172],groups,cards,{model:board,seed:[16,1,0,0]},{
  hook:"A board doubles its counters on every square. How could you compare the totals once the numbers no longer fit on a calculator display?",
  objective:"Write and calculate with large numbers in standard form, apply rates and round the final result sensibly.",
  success:"I can normalise a coefficient, align powers for addition, apply index laws to products and distinguish an exact count from its rounded form.",
  codes:"9Ni.03 · 9Np.01",
  homework:"Choose a wheel circumference between 1.5 m and 2.5 m. Estimate the number of turns in 150 km, calculate it to three significant figures and check by multiplying back. Explain how the answer changes if the circumference doubles.",
  examples,notes:[
    ["Standard form","~a\\times10^n~ with ~1\\le a<10~ for positive values and integer n."],
    ["Balance","Dividing a coefficient by ten increases the exponent by one."],
    ["Addition","Align the exponents first."],
    ["Products","Multiply coefficients and add exponents. In division subtract exponents."],
    ["Precision","Round once at the end and check for a carry."]
  ]
});
