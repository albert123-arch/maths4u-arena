import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-factors-multiples";

section("Start at the right",reader,5,[1,3,5],"A factor divides a number exactly. To test for 2, 5 or 10, look at the ones digit. The hundreds and tens already make whole tens.",
  ["Packets of five","A box holds 235 pins. The 230 before the final five is a whole number of tens. One more five gives 235, so five fits exactly. The last digit rules out pairs."]);
ask("Sort the tickets","Tickets are numbered 125, 204, 310, 425, 638 and 940. Give all the ticket numbers divisible by both 2 and 5.",
  "s7Compare",[310,2,5,0],[310,940],"A multiple of 5 ends in 0 or 5. Which of those digits is even?",
  "The numbers 125 and 425 end in 5 and are odd. The numbers 204 and 638 are even but fail the test for 5.","Only 310 and 940 end in 0, passing both tests.");
ask("Nearest pairs","There are 387 shoes. How many complete pairs can you make and how many shoes remain? Give the pair count first.",
  "divisibility",[387,2],[193,1],"An odd final digit means one shoe will be left.",
  "Remove one shoe to leave 386, an even number.","Divide 386 by 2. The 193 pairs use 386 shoes and leave 1.","ordered");
ask("Two quick remainders","Find the remainders when 746 is divided by 5 and by 10, in that order.",
  "s7Compare",[746,5,10,0],[1,6],"Take away the complete tens. Work with the last digit.",
  "The 740 divides by both numbers. Of the 6 units left, five make one more group of 5, leaving 1.","No further group of 10 fits. Its remainder is 6.","ordered");
ask("Move to a full tray","A tray holds 10 items. Starting with 563 items, how many must you remove to fill only complete trays? How many would you add instead to reach the next multiple of 10?",
  "s7Slot",[5,6,3,2,10],[3,7],"Find the multiples of ten on either side.",
  "Remove 3 to reach 560.","To reach 570 instead, add ~570-563=7~.","ordered");
ask("Different pack sizes","A store has 865 pens. Give the number of complete packs of 5 and then the number of individual pens left if packed in tens instead.",
  "s7Compare",[865,5,10,0],[173,5],"Notice that the first answer counts packs and the second counts loose pens.",
  "The final 5 shows that ~865\\div5=173~ is exact.","With tens, 86 packs use 860 pens and leave 5.","ordered");

section("Use the digit sum",reader,6,[6,8,10],"For 3 or 9, add the digits. Test that sum using the same divisor. Adding a ten instead of a one adds 9, so the remainder on division by 3 or 9 stays the same.",
  ["A useful breakdown","For 472, the hundreds contribute ~4\\times99~ extra beyond four ones. The tens contribute ~7\\times9~ extra beyond seven ones. Both extras divide by 9 and by 3. Test ~4+7+2=13~."]);
ask("Test for three","Give the digit sum of 582 and its remainder on division by 3.",
  "divisibility",[582,3],[15,0],"Calculate the digit sum before deciding.",
  "Add ~5+8+2=15~.","Five threes make 15 exactly. The remainder for 582 is 0.","ordered");
ask("Nearly a nine","Give the digit sum of 637 and the number of units needed to add to 637 to reach the next multiple of 9.",
  "s7Slot",[6,3,7,2,9],[16,2],"Compare the digit sum with 18.",
  "The sum is ~6+3+7=16~.","Two more units give 639 with digit sum 18. Adding just 1 would give a sum of 17.","ordered");
ask("One sum, two tests","For 7254 give the remainders on division by 3 and by 9 in that order.",
  "s7Compare",[7254,3,9,0],[0,0],"The same digit sum works twice.",
  "The digits add to ~7+2+5+4=18~.","Both 3 and 9 divide 18. Both remainders are zero.","ordered");
ask("A zero in the middle","Find the digit sum of 4056. Then find its remainder on division by 9.",
  "divisibility",[4056,9],[15,6],"Count the zero as zero. Keep every other digit.",
  "The sum is ~4+0+5+6=15~.","Since ~15=9+6~, the remainder is 6.","ordered");
ask("Three without nine","Give the remainder of 753 when divided by 3 and the remainder when divided by 9.",
  "s7Compare",[753,3,9,0],[0,6],"Try the digit sum against each divisor separately.",
  "The digit sum is 15, which is five threes.","The remainder is 0 for 3, but 6 for 9. Passing the test for 3 alone is not enough for 9.","ordered");
ask("Swap a pair of digits","Find the digit sums of 384 and 843 in that order. Explain why their remainders on division by 3 are equal.",
  "s7Compare",[384,3,9,0],[15,15],"Changing the order of addition leaves the sum unchanged.",
  "The sums are ~3+8+4=15~ and ~8+4+3=15~.","Both sums are multiples of 3, so both numbers divide exactly by 3.","ordered");

section("Check the ending block",reader,6,[12,13,16],"For 4, use the last two digits because 100 is a multiple of 4. For 8, use the last three digits because 1000 is a multiple of 8. Keep zeros in the ending block.",
  ["Why two digits?","To test 7316 for 4, split it into 7300 and 16. The 73 hundreds divide by 4, and so does 16. The whole number is therefore a multiple of 4."]);
ask("Which pass the fours test?","List all numbers divisible by 4 from 318, 424, 706, 932 and 1100.",
  "divisibility",[932,4],[424,932,1100],"Test 18, 24, 06, 32 and 00.",
  "The endings 24 and 32 are multiples of 4, as is zero. The endings 18 and 06 leave 2.","The three complete numbers are 424, 932 and 1100.");
ask("Same final digit","Find the remainders of 714 and 724 on division by 4. Give them in that order.",
  "s7Slot",[7,1,4,1,4],[2,0],"Look at the tens as well as the ones.",
  "The first ending is ~14=3\\times4+2~. Its remainder is 2.","The second is ~24=6\\times4~. Its remainder is 0.","ordered");
ask("Read the last three","Give the number formed by the last three digits of 5216, then its remainder on division by 8.",
  "divisibility",[5216,8],[216,0],"Thousands contribute no remainder for 8.",
  "The last three digits form 216.","Since ~216=27\\times8~, the remainder is zero for 216 and for 5216.","ordered");
ask("Keep the zero","For 6032 give the number represented by the ending 032 and then the number of groups of 8 in that ending.",
  "divisibility",[6032,8],[32,4],"The first zero is a placeholder for hundreds.",
  "The ending has value 32.","There are ~32\\div8=4~ groups. The other 6000 also divides exactly by 8.","ordered");
ask("Four or eight?","For 1348 give the remainder for division by 4, then the remainder for division by 8.",
  "s7Compare",[1348,4,8,0],[0,4],"Use 48 for one test and 348 for the other.",
  "The ending 48 gives 12 fours, so the first remainder is zero.","Since ~348=43\\times8+4~, the second remainder is 4.","ordered");

section("Combine two tests",reader,6,[17,18,20],"To test for 6 check both 2 and 3. For 12 check both 3 and 4. The two tests in each pair supply different factors. Testing 2 and 4 together would only guarantee a multiple of 4.",
  ["Both conditions","For 534, the last digit 4 is even and the digit sum 12 is a multiple of 3. The number is divisible by 6. Its ending 34 fails the test for 4, so 12 is not a factor."]);
ask("A complete rule","Which single description guarantees that a number is divisible by 6?",
  "s7Compare",[438,2,3,0],"Even with a digit sum divisible by 3","Look for one test for 2 and another for 3.",
  "A multiple of 6 must be even and a multiple of 3. Together those two tests are sufficient.","For example, 438 ends in 8 and has digit sum 15, so ~438=6\\times73~.",["Even","Digit sum divisible by 3","Even with a digit sum divisible by 3"]);
ask("Make teams of six","Which groups can be arranged into teams of six with nobody left? Give every suitable group size from 126, 153, 248, 312 and 450.",
  "s7Compare",[312,2,3,0],[126,312,450],"Eliminate odd numbers first. Then test each digit sum.",
  "153 is odd. The even number 248 has digit sum 14 and fails the test for 3.","126, 312 and 450 are even with digit sums 9, 6 and 9. All three work.");
ask("A dozen per box","A factory has 1116 screws. Which evidence proves they will fill complete boxes of 12?",
  "s7Compare",[1116,3,4,0],"The sum is 9 and the ending 16 divides by 4","Use both the digit sum and the final two digits.",
  "The digit sum 9 is divisible by 3. The last two digits give 16, divisible by 4.","Together these show 12 is a factor. Indeed, ~1116\\div12=93~.",["It is even","It ends in 6","The sum is 9 and the ending 16 divides by 4"]);
ask("Exact cartons","A store packs 756 eggs. Give the number of complete cartons if each holds 6 and then the number if each holds 12. Check both divisions first.",
  "s7Compare",[756,6,12,0],[126,63],"The digit sum is 18. Inspect the ending 56.",
  "The number is even, 3 divides 18 and 4 divides 56. Both cartons can be used without leftovers.","There are ~756\\div6=126~ smaller cartons or ~756\\div12=63~ larger ones.","ordered");

const slot="A square stands for one missing digit. ";
section("Fill the empty place",reader,7,[21,24,26,29,31],"Write the possibilities from 0 to 9. A hundreds digit cannot be zero in a three-digit number. Apply the quickest restriction first and check every remaining option.",
  ["Two possible endings","For ~37\\Box~ to be divisible by 4, test endings 70 through 79. The multiples of 4 in this range are 72 and 76. The missing digit can be 2 or 6."]);
ask("A final zero",slot+"Which digit makes ~43\\Box~ divisible by 10?",
  "s7Slot",[4,3,1,2,10],0,"Ask which numbers of ones can fill complete tens.",
  "Only a zero in the ones place passes the test for 10.","The number is 430, which is 43 tens.");
ask("Five but not ten",slot+"The number ~71\\Box~ is divisible by 5 but not by 10. Find the digit.",
  "s7Slot",[7,1,0,2,5],5,"There are two possible final digits for 5.",
  "The endings 0 and 5 both work for 5.","Remove 0 because 710 divides by 10. The missing digit is 5.");
ask("Target of nine",slot+"Find the digit that makes ~26\\Box~ a multiple of 9.",
  "s7Slot",[2,6,0,2,9],1,"The known digits add to 8.",
  "The digit sum could be anything from 8 to 17. Only 9 is a multiple of 9.","Add 1 to 8. The number 261 has digit sum 9.");
ask("In the middle",slot+"Which digit makes ~8\\Box5~ divisible by 9?",
  "s7Slot",[8,0,5,1,9],5,"What multiple of 9 lies between 13 and 22?",
  "The known sum is ~8+5=13~. The target is 18.","Use ~18-13=5~. Check that 855 has digit sum 18.");
ask("The first position",slot+"The three-digit number ~\\Box42~ is divisible by 9. What goes in the hundreds place?",
  "s7Slot",[1,4,2,0,9],3,"The missing digit must be at least 1.",
  "The digits 4 and 2 contribute 6. The possible digit sums run from 7 to 15.","Only 9 works. The missing digit is 3, giving 342.");
ask("Two ways to reach nine",slot+"Which digits make ~63\\Box~ divisible by 9? Select all that work.",
  "s7Slot",[6,3,4,2,9],"0|9","The known digits already total 9.",
  "The final sum can range from 9 to 18, including both ends.","A final 0 gives 630 and a final 9 gives 639. Both pass the test.",["0","1","3","6","9"]);
ask("Only one even choice",slot+"Which of the digits 1, 2, 5 and 7 makes ~31\\Box~ divisible by 6?",
  "s7Slot",[3,1,1,2,6],2,"A multiple of 6 must be even. Check the remaining candidate for 3.",
  "Of the four choices only 2 gives an even number.","The digit sum of 312 is 6. Thus 2 passes the second test too.");
ask("Greatest possible digit",slot+"What is the greatest digit that makes ~56\\Box~ divisible by 4?",
  "s7Slot",[5,6,9,2,4],8,"Start with 69 and work down.",
  "69 is odd. The preceding number 68 is ~17\\times4~.","The greatest ending is 68, so the missing digit is 8.");
ask("Least possible digit",slot+"What is the least digit that makes the three-digit number ~\\Box52~ divisible by 3?",
  "s7Slot",[1,5,2,0,3],2,"Zero is not an allowed first digit. Begin with 1.",
  "The fixed sum is 7. With first digit 1, the sum 8 fails.","With first digit 2, the sum 9 passes. The smallest possible number is 252.");
ask("Keep two conditions",slot+"A number ~45\\Box~ is a multiple of both 5 and 3. Give the missing digit.",
  "s7Slot",[4,5,5,2,3],0,"Test the two possible endings for a multiple of 5.",
  "450 has digit sum 9 while 455 has digit sum 14.","Only 450 passes the test for 3, so the missing digit is zero.");
ask("Meet the dozen test",slot+"Find all three-digit multiples of 12 of the form ~4\\Box8~. Give the complete numbers in increasing order.",
  "s7Slot",[4,1,8,1,12],[408,468],"Check divisibility by 3 first. Then check the last two digits for 4.",
  "The fixed digit sum is 12, so the tens digit can be 0, 3, 6 or 9 for divisibility by 3.","Of the endings 08, 38, 68 and 98 only 08 and 68 divide by 4. The answers are 408 and 468.","ordered");

section("Compare two methods",reader,5,[32,33,35],"A division tells you the quotient as well as the remainder. A digit test can be quicker if you need only an exact yes or no. Compare the work and what each method tells you.",
  ["Is 3 a factor of 452?","Long division gives 150 remainder 2. The digit sum is 11, which also leaves 2. To decide only whether 3 is a factor, the sum is enough. To count full groups, the division is useful."]);
ask("Same conclusion twice","For 671 give the remainder when its digit sum is divided by 3, then the remainder when 671 itself is divided by 3.",
  "s7Compare",[671,3,9,0],[2,2],"The digits total 14. Compare 671 with 669.",
  "The digit sum gives ~14=4\\times3+2~.","For the full number ~671=223\\times3+2~. The remainders agree.","ordered");
ask("What does the method tell you?","You need the number of complete teams of 9 from 487 runners. Which method gives the answer directly?",
  "divisibility",[487,9],"Divide 487 by 9 and keep the whole quotient","Is it enough to know that a remainder exists?",
  "The digit sum 19 proves that 9 does not divide exactly. It cannot count the teams on its own.","Division gives ~487=54\\times9+1~. That gives the 54 complete teams directly.",["Check whether the final digit is even","Divide 487 by 9 and keep the whole quotient","Check only the digit sum"]);
ask("Nearest known multiple","Lee knows ~9\\times60=540~. For 547 find the remainder on division by 9 using that fact, then give the remainder from testing the digit sum.",
  "s7Compare",[547,9,3,0],[7,7],"Subtract 540. Also test the sum of the three digits.",
  "There are 7 units beyond 540. Since 7 is less than 9, it is the remainder.","The sum is 16 and ~16-9=7~. Both methods work.","ordered");
ask("Inspect fewer digits","For 6452 give the value of its last two digits, then the remainder when the whole number is divided by 4. Explain why the first two digits can be ignored.",
  "divisibility",[6452,4],[52,0],"Split the number into hundreds and a final block.",
  "The final block is 52. Every hundred is divisible by 4.","Since ~52=13\\times4~, the whole number divides exactly with remainder 0.","ordered");

section("Keep every valid answer",reader,6,[36,38,39],"To improve a search, first eliminate impossible candidates. Then check the remaining possibilities against every condition. Use a second method to look for a missed answer.",
  ["Avoid a long search","For multiples of 6 between 210 and 225, start at 210 and add 6. The next two are 216 and 222. Use the even and digit-sum tests to confirm them."]);
ask("Multiples of nine",slot+"Give the set of all three-digit numbers ~7\\Box2~ divisible by 9.",
  "s7Slot",[7,1,2,1,9],[702,792],"The two fixed digits total 9. Include zero in the middle.",
  "The digit sum must be 9 or 18, so the middle digit must be 0 or 9.","The two numbers are 702 and 792.");
ask("Rearrange three digits","Use 1, 2 and 6 once each. Give all three-digit numbers you can make that are divisible by 4.",
  "s7Compare",[126,4,3,0],[216,612],"A valid ending must be even. Test the two-digit endings using distinct digits.",
  "The possible even endings are 12, 16, 26 and 62. Only 12 and 16 are multiples of 4.","Place the unused digit in front. The two numbers are 612 and 216.");
ask("An even multiple of three",slot+"Give every number ~52\\Box~ divisible by 6.",
  "s7Slot",[5,2,0,2,6],[522,528],"Consider only endings 0, 2, 4, 6 and 8.",
  "With those endings the digit sums are 7, 9, 11, 13 and 15. Only 9 and 15 pass.","The missing digits are 2 and 8, so the complete numbers are 522 and 528.");
ask("A short window","Give the least and greatest multiples of 12 strictly between 300 and 350.",
  "s7Compare",[312,3,4,0],[312,348],"Start one step above 300, itself a multiple of 12.",
  "The positive steps from 300 give 312, 324, 336 and 348. The next, 360, is outside.","The first and last allowed values are 312 and 348.","ordered");

section("Look for a counterexample",reader,5,[40,42,44],"One example that passes a proposed rule but fails the real test disproves the rule. To show that a rule always works, explain why its conditions force the result.",
  ["A tempting rule","A pupil says that ending in 8 guarantees divisibility by 8. The number 118 ends in 8, but ~118=14\\times8+6~. This one example defeats the rule."]);
ask("Even is not enough","Which number shows that an even number need not be divisible by 4?",
  "s7Compare",[314,2,4,0],"314","Choose an even number whose last two digits leave remainder 2 on division by 4.",
  "314 is even, but ~14=3\\times4+2~.","It is the counterexample. The endings 16, 20 and 24 all divide by 4.",["316","314","320","324"]);
ask("Does the reverse work?","Every multiple of 9 is a multiple of 3. Which number disproves the reverse statement?",
  "s7Compare",[123,3,9,0],"123","Choose a digit sum divisible by 3 but not by 9.",
  "The digit sum of 123 is 6, so 3 divides it and 9 does not.","The remaining numbers have digit sums 9 or 18. They pass both tests.",["117","123","234","459"]);
ask("A zero at the end","A pupil says every number ending in 0 is divisible by 6. Pick a counterexample.",
  "s7Compare",[250,10,6,0],"250","Ending in 0 guarantees an even number. What else is needed?",
  "The digit sum of 250 is 7. It fails the test for 3 and therefore the test for 6.","The alternatives 120 and 330 are even and their digit sums are divisible by 3.",["120","250","330"]);
ask("A repeated test","Which number passes both tests for 2 and 4 but fails the test for 8?",
  "s7Compare",[124,4,8,0],"124","Passing the test for 4 already guarantees an even number.",
  "124 is ~31\\times4~. Dividing by 8 leaves 4.","The other options, 112 and 136, equal 14 eights and 17 eights respectively.",["112","136","124"]);
ask("A pair of endings","Test the claim that only the last two digits matter for 8. Give the remainders for 112 and 212 on division by 8, in that order.",
  "s7Slot",[1,1,2,0,8],[0,4],"Both numbers end in 12. Compare the effect of adding a hundred.",
  "112 is exactly 14 eights.","212 is ~26\\times8+4~. Equal endings of two digits can give different remainders.","ordered");
ask("The same sum again","Find the remainders of 144 and 414 on division by 4. Use the results to judge a digit-sum test for 4.",
  "s7Compare",[144,3,4,0],[0,2],"Both sums are 9 but the last two digits differ.",
  "The ending 44 gives remainder 0, while 14 gives remainder 2.","Equal digit sums give different remainders for 4. Use the last two digits instead.","ordered");

section("Repair the rule",reader,4,[46,49],"When a rule fails, identify what information is missing. Replace it with a test that is both necessary and sufficient. Try the improved version on the counterexample.",
  ["Keep both checks","The rule that a multiple of 12 must be even misses some information. For example 126 is even and a multiple of 3. It fails the test for 4. Insist on both 3 and 4 instead."]);
ask("Fix the test for four","A classmate tests just the last digit for divisibility by 4. Which change gives a reliable rule?",
  "s7Compare",[132,2,4,0],"Test the number formed by the last two digits","Which place value always divides exactly by 4?",
  "Every hundred contains 25 fours. Only the last two digits can affect the remainder.","For example 132 ends in 2 but 32 is divisible by 4. The one-digit rule misses it.",["Add all the digits","Test the number formed by the last two digits","Check only the tens digit"]);
ask("Fix the test for nine","A pupil only accepts numbers with digit sum 9. Which rule also catches 891?",
  "divisibility",[891,9],"Accept any digit sum divisible by 9","Check the sum for 891 before choosing.",
  "The digits add to 18. That makes 891 divisible by 9.","The digit sum can be any multiple of 9. It need not equal 9 itself.",["Accept sums ending in 9","Accept any digit sum divisible by 9","Accept any odd sum"]);
ask("Fix the word or","A sign says a number is divisible by 6 if it is even or its digit sum is divisible by 3. Which word should replace ‘or’?",
  "s7Compare",[214,2,3,0],"and","Try the even number 214 and the odd number 213.",
  "214 is even but fails the test for 3. The number 213 passes for 3 but is odd.","Both conditions are necessary, so the word is ‘and’.",["and","unless","before"]);
ask("A shorter test for ten","Someone tests whether a number is divisible by 2, then whether it is divisible by 5. Which single check gives exactly the same decision?",
  "s7Compare",[670,2,5,0],"The last digit is 0","Only one ending passes both tests.",
  "The possible endings for 5 are 0 and 5. Only 0 is even.","A final zero is the complete test for 10.",["The last digit is 5","The digit sum is even","The last digit is 0"]);
ask("Fix the test for twelve","Which two tests together guarantee divisibility by 12?",
  "s7Compare",[516,3,4,0],"3 and 4","Avoid counting the same factor of 2 twice.",
  "The pair 3 and 4 supplies a factor of 3 and two factors of 2. Their first shared positive multiple is 12.","Tests for 2 and 6 both pass at 102, and tests for 2 and 4 both pass at 104. Neither number divides by 12 exactly.",["2 and 6","3 and 4","2 and 4"]);

section("Choose an efficient argument",reader,5,[51,54,55],"Decide what you must show. A final digit, an ending block, a digit sum or a known nearby multiple may be sufficient. Give a short reason for choosing the method.",
  ["A large label","For 63425, the final 5 settles the question of divisibility by 5. Adding every digit would take longer and would not test the right property."]);
ask("Fastest rejection","You see 48375 labels. Which single observation immediately proves they cannot all be paired?",
  "divisibility",[48375,2],"The last digit is odd","Pairing is a test for 2.",
  "The number ends in 5. Every other place contributes a multiple of 10.","One label remains after making pairs. Neither a digit sum nor the leading digit is needed.",["The number has five digits","The last digit is odd","The first digit is even"]);
ask("Choose a useful landmark","A student wants to test 8997 for 9. Which observation by itself proves that it fails?",
  "divisibility",[8997,9],"It is 3 less than 9000, which is divisible by 9","Consecutive multiples of 9 differ by 9.",
  "The multiples on either side are 8991 and 9000. The distance from 9000 is only 3.","The number is not a multiple of 9. The final digit or the number of digits alone would not decide this.",["It ends in 7","It has four digits","It is 3 less than 9000, which is divisible by 9"]);
ask("One change, two tests","Change only the hundreds digit of 328. Which new number is still divisible by 4 but is now also divisible by 3?",
  "s7Slot",[3,2,8,0,3],"528","The ending 28 stays the same. Compare the new digit sums.",
  "All candidates pass the test for 4. Their digit sums are 14, 15 and 16 respectively.","Only 528 has a digit sum divisible by 3.",["428","528","628"]);
ask("Which evidence is enough?","A school has 1272 books and shelves for exactly 12 books each. Which argument proves that no book will be left over?",
  "s7Compare",[1272,3,4,0],"Digit sum 12 and ending 72 pass the tests for 3 and 4","Check both parts of the test for a dozen.",
  "The sum 12 is divisible by 3 and 72 is divisible by 4.","Together these guarantee a multiple of 12. Being even or just having a multiple of 3 as a digit sum does not suffice.",["The number is even","Digit sum 12 and ending 72 pass the tests for 3 and 4","The digit sum passes the test for 3"]);
ask("Improve a packing plan","A warehouse has 953 cards. Find the smallest number to add for complete packs of 9. Then give the number of full packs after the addition.",
  "s7Compare",[953,9,3,0],[1,106],"Use the digit sum to find the shortage. Then calculate a quotient.",
  "The sum is 17. Adding 1 makes 954 with digit sum 18.","Now divide ~954\\div9=106~. The test found the adjustment and the division found the count.","ordered");

section("Exit check",reader,5,[56,57,58],"Choose a test, explain its limits and recover a missing digit.");
ask("Exit · identify factors","From 2, 3, 4, 5, 6 and 9, give all the factors of 714.",
  "s7Compare",[714,3,4,0],[2,3,6],"Check the last digit, last two digits and digit sum.",
  "The number is even. Its digits total 12, so 3 and 6 divide it but 9 does not.","The ending 14 fails the test for 4 and the last digit rules out 5. The set is 2, 3 and 6.");
ask("Exit · missing digit",slot+"Which digit makes ~5\\Box6~ divisible by 9?",
  "s7Slot",[5,0,6,1,9],7,"The digit sum is 11 plus the missing digit.",
  "Between 11 and 20 the only multiple of 9 is 18.","Use ~18-11=7~. Check that 576 has digit sum 18.");
ask("Exit · reject a claim","Which number disproves the claim that every multiple of 3 is also a multiple of 6?",
  "s7Compare",[327,3,6,0],"327","Find an odd multiple of 3.",
  "327 has digit sum 12, but ends in an odd digit.","It passes for 3 and fails for 6. The other two are even multiples of 3.",["126","234","327"]);

export const digitRulesDeck=assemble(lowerLessons[4],groups,cards,{model:"s7Compare",seed:[438,3,4,0]},{
  hook:"A packer sees 438 counters. Can you tell whether they fill trays of 3 or trays of 4 without doing either long division? What extra work would tell you how many trays to buy?",
  objective:"Use divisibility tests to find factors of numbers greater than 100, compare possible methods and repair a rule that gives wrong decisions.",
  success:"I can select the useful digits, explain my choice, give a counterexample and replace a faulty test with a reliable one.",
  codes:"7Ni.05 · TWM.07 · TWM.08",
  homework:"Make a three-digit puzzle with a missing tens digit and exactly two possible answers. List all ten trials. Improve your method by using a test to discard several at once. Give a counterexample to an unreliable shortcut.",
  examples,notes:[
    ["One digit","For 2, look for an even ending. For 5, look for 0 or 5. For 10, require 0."],
    ["Digit sum","For 3 or 9 add all digits. The sum must be a multiple of the same divisor. Rearranging the digits preserves this sum."],
    ["Ending blocks","Test the final two digits for 4 and the final three digits for 8. Every hundred is divisible by 4 and every thousand by 8."],
    ["Combine tests","For 6 check 2 and 3 together. For 12 check 3 and 4 together. A remainder of 0 means the division is exact."],
    ["Compare methods","A quick test can decide whether a factor works. To count groups, also find the quotient."],
    ["Improve a rule","Look for an example where the proposed rule makes the wrong prediction. Correct the test and check it against that example and another new one."]
  ]
});
