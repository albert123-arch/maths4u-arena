import type { Investigation } from "./number-path";

// English teaching prompts for the public editions only. Answers stay on the server.
export const investigations:Record<string,Investigation>={
  "igcse-0580-operations-signed":{
    objective:"Follow a sequence of signed changes",tier:"Core & Extended",
    prediction:"If you subtract a negative change, which way should the marker move? Compare it with adding a positive change.",
    prompt:"An overnight temperature of −8 degrees rises by 13 degrees. A sensor correction then subtracts 7 degrees. What is the corrected temperature?",
    hints:["What temperature is reached before the correction?","Keep the signs on both changes. Start from the initial reading.","A reading of −4 rises by 9 to 5. A downward correction of 2 gives 3."],
  },
  "igcse-0580-operations-decimal-add-subtract":{
    objective:"Line up decimal places before calculating",tier:"Core & Extended",
    prediction:"How much does adding seven tenths change a reading compared with adding seven hundredths? Keep the starting number fixed.",
    prompt:"A bottle contains 2.05 litres. After 0.675 litres are poured out, 0.3 litres are added. How many litres are there now?",
    hints:["Which changes increase the amount?","Write each amount to three decimal places. Line up the decimal points.","For 1.2 minus 0.035, align 1.200 above 0.035. The difference is 1.165."],
  },
  "igcse-0580-operations-decimal-multiply-divide":{
    objective:"Track the decimal point in a quotient",tier:"Core & Extended",
    prediction:"When the divisor is positive and below one, can the quotient exceed the dividend? Test two divisors.",
    prompt:"A printer lays down 0.045 metres of tape on each label. How many complete labels can it make from 2.7 metres if there is no waste?",
    hints:["How many pieces of the shorter length fit?","Express both lengths in the same whole-number unit before dividing.","For pieces of 0.025 m from a 0.5 m strip, divide 500 mm by 25 mm to obtain 20 pieces."],
  },
  "igcse-0580-operations-fraction-add-subtract":{
    objective:"Build a common unit for fractions",tier:"Core & Extended",
    prediction:"Does adding the denominators make a sensible result? Compare the sum with the larger addend on the model.",
    prompt:"A walk of 2 and one third kilometres includes 5 eighths of a kilometre on a bridge. How many twenty-fourths of a kilometre are off the bridge?", tex:"2\\frac13-\\frac58",
    hints:["How many twenty-fourths make the whole distance?","Each third contains eight twenty-fourths. Each eighth contains three.","One and a half minus a third is nine sixths minus two sixths. Seven sixths remain."],
  },
  "igcse-0580-operations-fraction-multiply-divide":{
    objective:"Interpret division by a fraction",tier:"Core & Extended",
    prediction:"If you halve the size of each share, what happens to the number of shares? Keep the total fixed.",
    prompt:"A workshop has 3 and three quarters of a metre of wire. Each frame needs five sixteenths of a metre. How many complete frames can be made?", tex:"3\\frac34\\div\\frac5{16}",
    hints:["How many sixteenths are available?","Divide the available number of sixteenths by the number per frame.","Two metres is 16 eighths of a metre. With two eighths per loop, this makes eight loops."],
  },
  "igcse-0580-operations-operation-order":{
    objective:"Choose brackets to control the order",tier:"Core & Extended",
    prediction:"Will moving a pair of brackets always change the value? Find a case where it does and one where it does not.",
    prompt:"A game combines 27 and 9 by addition, divides their sum by 6 and then subtracts the square of 4. Calculate the score.", tex:"(27+9)\\div6-4^2",
    hints:["Which two numbers make the sum?","Write brackets around that sum. Square the 4 before the final subtraction.","For the sum of 8 and 4 divided by 3, then minus the square of 2, calculate 12 divided by 3 minus 4."],
  },
  "igcse-0580-ordering-signed-values":{
    objective:"Decide which endpoints count",tier:"Core & Extended",
    prediction:"On a number line, how does changing a strict inequality to one that includes equality affect the allowed integers?",
    prompt:"A cold store logs whole temperatures greater than −7 and at most −2 degrees Celsius. How many different readings meet the rule?",
    hints:["Which end of the interval is included?","Start at the first integer to the right of −7. Count through the last permitted value.","Above −4 and at most 0 allows −3, −2, −1 and 0. Both the direction and the endpoint matter."],
  },
  "igcse-0580-ordering-same-form":{
    objective:"Order measurements on one scale",tier:"Core & Extended",
    prediction:"Does adding a zero to the right of a decimal always change its position? Compare equal lengths in two units.",
    prompt:"Three cords measure 0.805 m, 81 cm and four fifths of a metre. Write the middle length in millimetres.",
    hints:["What do you gain by using just one unit?","Convert each length into millimetres before sorting.","For 0.61 m, 59 cm and half a metre the lengths are 610, 590 and 500 mm. The middle is 590 mm."],
  },
  "igcse-0580-ordering-mixed-forms":{
    objective:"Rank shares without rounding early",tier:"Core & Extended",
    prediction:"Could a decimal and a percentage occupy exactly the same place in a list? Build an example and test it.",
    prompt:"Three success rates are 0.624, five eighths and 62.45%. Give the middle rate as a percentage, entering only the number before the percent sign.",
    hints:["Put the three results on the same scale.","Compare the hundredths of a percentage point. Keep all digits until you have chosen.","0.375, 37.4% and two fifths become 37.5%, 37.4% and 40%. The middle is 37.5%."],
  },
  "igcse-0580-fdp-fraction-forms":{
    objective:"Regroup parts into whole units",tier:"Core & Extended",
    prediction:"A fraction is larger than one. Does changing it to a mixed number change the shaded length? Test by joining strips.",
    prompt:"A baker has 3 whole trays and 5 eighths of another tray. How many eighths are there altogether?",
    hints:["How many eighths fill a tray?","Express each whole in eighths before adding the leftover pieces.","Two and three fifths has ten fifths in its two wholes. Add three to get thirteen fifths."],
  },
  "igcse-0580-fdp-terminating-decimals":{
    objective:"Identify a terminating decimal",tier:"Core & Extended",
    prediction:"Which denominators produce a decimal that stops? Compare exact results for eighths and fifths with thirds.",
    prompt:"A gauge marks one whole turn as 1. Write the reading for 11 sixteenths of a turn as a decimal.",
    hints:["How could you make the denominator a power of ten?","Multiply both parts by the number that changes 16 to 10 000.","For 3 eighths, multiply by 125 above and below. This gives 375 thousandths."],
  },
  "igcse-0580-fdp-percentages":{
    objective:"Compare equivalent shares",tier:"Core & Extended",
    prediction:"Does a larger numerator guarantee a larger percentage? Keep one share fixed and vary the total.",
    prompt:"A display uses 18 of its 48 spaces for photographs. What percentage of the spaces show photographs? Give the number before the percent sign.",
    hints:["Which number represents the whole?","Simplify the fraction, then multiply the share by 100.","For 9 out of 40, each unit is worth 2.5 percentage points. Nine are worth 22.5."],
  },
  "igcse-0580-fdp-recurring":{
    objective:"Remove a repeating block",tier:"Extended",
    prediction:"What happens to the recurring tail when you multiply by 10 or 100? Find a shift that lines up two copies of the same tail.",
    prompt:"A decimal starts with 0.2 followed by the digits 45 repeating forever. Express the decimal as a fraction in lowest terms. What is its denominator?",
    hints:["Which digit occurs just once before the repetition starts?","For x equal to the decimal, subtract 10x from 1000x. The two recurring tails cancel.","For 0.1333… subtract 10x from 100x. The difference is 12, so the fraction is 12 over 90, or 2 over 15."],
  },
  "igcse-0580-powers-squares":{
    objective:"Find the jump between square numbers",tier:"Core & Extended",
    prediction:"If you add a border to two adjacent sides of a square, does the area always grow by an even number? Build consecutive squares.",
    prompt:"A square display holds 196 tiles. Extend it by one row and one column to make the next larger square. How many extra tiles are needed?",
    hints:["What is the side length now?","Count two new strips and the shared corner exactly once.","Going from side 5 to side 6 adds 5 plus 5 plus 1 tiles."],
  },
  "igcse-0580-powers-cubes":{
    objective:"Rebuild a cube from its volume",tier:"Core & Extended",
    prediction:"If a cube has twice the edge length, how many copies of the smaller cube will fit? Compare layers.",
    prompt:"A solid cube consists of 125 unit cubes. Take off one complete top layer. How many unit cubes remain?",
    hints:["Which number cubed is 125?","A layer contains the square of the edge length.","A cube of edge 3 has 27 blocks. Removing a layer of 9 leaves 18."],
  },
  "igcse-0580-powers-higher":{
    objective:"Choose the correct root",tier:"Core & Extended",
    prediction:"Does a fourth root reverse squaring once or twice? Try a positive perfect fourth power.",
    prompt:"A sensor takes a positive whole number to its fourth power and displays 625. What was the starting number?",
    hints:["Which power needs undoing?","Taking the square root twice undoes the fourth power of a positive number.","Starting at 81, the first square root is 9 and the second is 3."],
  },
  "igcse-0580-powers-mixed":{
    objective:"Trace a negative sign through a calculation",tier:"Core & Extended",
    prediction:"Compare a negative sign inside and outside a power. Does an odd exponent behave like an even one?",
    prompt:"A machine cubes negative three, then adds the square of negative four. Find the output.",
    hints:["Write the negative bases in brackets.","Work out the two powers separately before adding.","Cubing negative two gives −8. Squaring negative three gives 9. Together they give 1."],
  },
  "igcse-0580-sets-notation":{
    objective:"Read a set rule and count distinct elements",tier:"Core & Extended",
    prediction:"If you include one more endpoint, will the count always increase? Test a value inside and outside the rule.",
    prompt:"Count the multiples of 3 greater than 6 and at most 18.",
    hints:["Which endpoint is included?","Test 6 and 18 against both the rule and the inequalities.","The even numbers above 2 and up to 8 are 4, 6 and 8. Only the upper endpoint counts."],
  },
  "igcse-0580-sets-two-regions":{
    objective:"Describe two-set regions and complements",tier:"Core & Extended",
    prediction:"Is the complement of a union the union of the complements? Test a point belonging to just one set.",
    prompt:"Cards are numbered 1 to 10. Set A contains the even numbers and B the multiples of 3. How many cards are outside both circles?",
    hints:["What does it mean to be outside both circles?","List the numbers outside A, then remove those inside B.","For 1 to 6 with sets of even numbers and multiples of 5, only 1 and 3 lie outside both."],
  },
  "igcse-0580-sets-two-counts":{
    objective:"Recover a missing intersection from totals",tier:"Core & Extended",
    prediction:"Keep both set totals fixed. If the overlap increases by one, what happens to the number outside both sets?",
    prompt:"At a workshop 43 visitors can try weaving or printing. Six try neither, 23 try weaving and 22 try printing. How many try both?",
    hints:["How many visitors tried at least one craft?","The sum of the two set totals counts the overlap twice.","For a union of 30 with totals 19 and 16, the overlap is 35 minus 30, or 5."],
  },
  "igcse-0580-sets-three-regions":{
    objective:"Separate exactly two sets from all three",tier:"Extended",
    prediction:"When one person belongs to all three sets, how many pair totals include that person? Test a central entry.",
    prompt:"At a festival the three pairwise overlaps are 13, 11 and 9. Each includes the 4 people at all three events. How many attend exactly two?",
    hints:["Which part of a pair overlap must be excluded?","Remove the central count from each pair before adding the disjoint regions.","If the pair totals are 6, 7 and 8 with 2 in all three, exactly two gives 4 plus 5 plus 6, or 15."],
  },
};
