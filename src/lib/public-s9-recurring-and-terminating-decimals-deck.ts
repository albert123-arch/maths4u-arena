import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-fraction-sums";

const div="rnDivide",align="rnBlock",test="rnEnd",run="s9FractionRun",screen="s8DigitLens";
const kind=["Terminating","Recurring"],[ends,recurs]=kind;
section("Spot a repeating remainder",reader,18,[1,2,3,4,6,8,10],
  "Write one more decimal digit by multiplying the remainder by 10 and dividing again. Zero ends the calculation. A repeated non-zero remainder starts the same sequence of digits again. A bar or dots over the first and last digits mark the shortest repeated block. One repeating digit needs just one dot.",
  ["Watch the remainders, including the first one","For 7 ÷ 15 the remainders go 7, 10, 10. The digits are 4 then 6 and the 6 keeps returning. Write ~0.4\\dot{6}~. For 7 ÷ 20 the remainders go 7, 10, 0, giving exactly 0.35."]);
ask("Follow a return","Work out 4 ÷ 11 by written division. After how many decimal digits does the original remainder first return?",div,[4,11,1],2,
  "Start with a remainder of 4.","40 = 3 × 11 + 7. The next step gives 70 = 6 × 11 + 4.","After two digits the remainder is back to 4. The block 36 repeats for ever.");
ask("A fixed beginning","Write the first five digits after the decimal point of 7/12. Which single digit needs a dot above it?",div,[7,12,2],3,
  "List the remainders rather than guessing from a rounded value.","70 gives 5 remainder 10. Next 100 gives 8 remainder 4, then 40 gives 3 remainder 4.","The digits begin 58333. Only the 3 repeats, so write ~0.58\\dot{3}~.");
ask("Line up the tails","Let ~x=0.\\overline{27}~. Use 100x − x to write x as a fraction in simplest form.",align,[0,-1,27,2],"3/11",
  "Choose a power of ten that shifts one complete block.","~100x=27.2727\\ldots~. Subtract x to obtain ~99x=27~.","~x=27/99=3/11~. The repeated block 27 is a pair of digits, not just a repeating 7.","reduced");
ask("When zero appears","Use long division to decide how many decimal places 13/16 needs when written exactly without trailing zeros.",div,[13,16,2],4,
  "Record the remainder after writing each digit.","The digits are 8, 1, 2, 5 with remainders 2, 4, 8, 0.","The fourth digit finishes the division. The exact value is 0.8125.");
ask("The same bottom number","Make a prediction for 1/12 through 12/12. How many of these twelve fractions terminate? Include whole numbers.",run,[1,12,0,1,0],4,
  "Which factor of 12 cannot divide a power of ten?","The factor 3 must cancel. Numerators 3, 6, 9 and 12 remove it, leaving only powers of 2 or denominator 1.","These four values terminate. The others have a factor of 3 in the reduced denominator.");
ask("Repeat a zero too","Use division to find the shortest recurring block of 1/27. Give the number of digits in the block, including any zeros.",div,[1,27,2],3,
  "Do not stop if one of the digits happens to be zero.","10 gives 0 remainder 10, then 100 gives 3 remainder 19 and 190 gives 7 remainder 1.","The first remainder returns after three steps. The block is 037, so its length is 3.");
ask("Read a short screen","The display shows 0.4545 for 5/11. Why is this an approximation?",screen,[5,11,4,0],"A non-zero remainder has returned",
  "Consider what happens after two digits.","50 ÷ 11 gives 4 remainder 6 and 60 ÷ 11 gives 5 remainder 5.","The starting remainder has returned. The next two digits are 45 again and the division never ends.",["Four places always means rounding","A non-zero remainder has returned","The denominator is odd"]);
ask("Mark the pair","For 2/33, number the decimal places from one. Give the first and last positions of the shortest repeating block, starting as early as possible.",div,[2,33,1],[1,2],
  "The first division step writes a zero.","20 gives 0 remainder 20. Then 200 gives 6 remainder 2. The digits are 060606…","Mark positions 1 and 2, as in ~0.\\dot{0}\\dot{6}~. The zero is part of the cycle.","ordered");
ask("Stop without dividing","Predict the decimal type of 19/80 without calculating its digits.",test,[19,80],ends,
  "Can 80 divide a power of ten?","~80=2^4\\times5~. It divides 10 000.","An equivalent fraction with denominator 10 000 has a terminating decimal.",kind);
ask("A factor that survives","Predict the decimal type of 13/70 and give the factor that decides it in your explanation.",test,[13,70],recurs,
  "Check whether 13 cancels any factor of 70.","~70=2\\times5\\times7~. The 7 survives in the reduced denominator.","No power of ten contains a factor 7. Division cannot finish and a remainder must eventually repeat.",kind);
ask("A finite set of remainders","A division by 17 has not terminated. At most how many different non-zero remainders can you see before one returns?",div,[3,17,6],16,
  "The remainder must be less than 17.","The possible non-zero remainders are 1 to 16.","There are 16 choices. Once a remainder returns, every later step repeats a previous calculation.");

section("Sort after simplifying",reader,14,[12,13,14,15,17],
  "Cancel all common factors before testing. A reduced denominator made only of 2s and 5s divides some power of ten. Denominator 1 gives a whole number. If another prime remains, no power of ten works. For a terminating fraction, count how many 2s and 5s are needed and take the larger count.",
  ["Two fractions over 56","21/56 reduces to 3/8. Three factors of 2 require three decimal places, since 8 divides 1000. But 22/56 reduces to 11/28 and the factor 7 remains. Its decimal recurs."]);
ask("First tray","Sort 33/88 by decimal type. Give the reduced denominator as evidence when you explain.",test,[33,88],ends,
  "Look for a shared factor of 11.","Divide by 11 to get 3/8. The denominator is ~2^3~.","The decimal terminates after three places, even though 88 itself includes a factor of 11.",kind);
ask("Second tray","Classify 34/88 without finding the decimal expansion.",test,[34,88],recurs,
  "Reduce this fraction independently of 33/88.","Cancelling 2 leaves 17/44. Now ~44=2^2\\times11~.","The factor 11 cannot be removed, so the expansion recurs.",kind);
ask("Two piles of factors","Reduce 39/120. Enter the reduced denominator.",test,[39,120],40,
  "Factor 39 into two primes.","39 = 3 × 13. The denominator has a factor 3 but no factor 13.","Dividing both parts by 3 gives 13/40. Only 2s and 5s remain below the line.");
ask("Confirm the prediction","Write 39/120 as an exact decimal to check the prediction from its simplest denominator.",div,[13,40,1],0.325,
  "Use 13/40 or convert to thousandths.","Multiply 13/40 by 25/25 to obtain 325/1000.","The decimal is 0.325. In division by 40 the remainders after each digit are 10, 20, 0.");
ask("Smallest power of ten","What is the smallest non-negative integer k for which 27/160 can be written with denominator ~10^k~?",test,[27,160],5,
  "Count the factors of 2 in 160.","~160=2^5\\times5~ and there is no cancellation with 27.","A power of ten must supply five factors of 2. The smallest is ~10^5~, so k = 5.");
ask("A fraction greater than one","Reduce 231/90, then enter the factor remaining in the denominator after all factors 2 and 5 have also been removed.",test,[231,90],3,
  "A whole-number part does not decide whether the decimal terminates.","Divide by 3 to get 77/30. The factorisation below the line is 2 × 3 × 5.","Removing 2 and 5 leaves 3. The value is greater than 1 and its decimal still recurs.");
ask("Match the notation","Which expression gives 37/30 exactly?",div,[37,30,1],"1.2 followed by recurring 3",
  "Separate the whole-number part first.","There is 1 whole with remainder 7. Now 70 gives 2 remainder 10 and 100 gives 3 remainder 10.","Only the 3 repeats. In dot notation this is ~1.2\\dot{3}~.",["1.23 exactly","1.2 followed by recurring 3","1 followed by recurring 23"]);

section("Test claims about denominators",reader,20,[19,20,23,24,27,28,31,32],
  "Write down a conjecture before revealing each set of fractions. One counterexample disproves an ‘always’ statement. Many successful examples can suggest a pattern, but a proof must say why every allowed fraction behaves that way.",
  ["Keep a prediction precise","‘A denominator ending in 5 guarantees a terminating decimal’ fails for 4/15. The factor 3 survives. A valid replacement is that a reduced denominator which is a power of 5 guarantees termination."]);
ask("Odd denominators","A learner claims every fraction with an odd denominator recurs. Which of these is a counterexample?",run,[1,25,0,1,0],"1/25",
  "Find an odd denominator with no prime other than 5.","25 is odd and divides 100. The decimal for 1/25 is 0.04.","The denominators 21 and 27 both retain factors of 3, so the other two examples support the claim without proving it.",["1/21","1/25","1/27"]);
ask("Repair the odd rule","Suppose a fraction in simplest form has an odd denominator greater than 1. Which condition guarantees termination?",test,[7,125],"The denominator is a power of 5",
  "An odd number contains no factor 2.","A terminating reduced denominator can have no prime other than 2 or 5.","Removing 2 from the possibilities leaves only powers of 5. For example 7/125 ends.",["The numerator is even","The denominator is a power of 5","The denominator is prime"]);
ask("Even means finite","Test the claim ‘an even denominator always gives a terminating decimal’. Which value disproves it?",run,[1,14,1,1,0],"1/14",
  "An even number can include other primes.","14 = 2 × 7. Its 7 remains in 1/14.","This decimal recurs. Both 1/16 and 1/20 terminate.",["1/16","1/20","1/14"]);
ask("Twelve numerators over fourteen","Count the terminating values among 1/14, 2/14, …, 12/14.",run,[1,14,0,1,0],1,
  "Which numerators remove the 7?","Every multiple of 7 cancels that factor. Between 1 and 12 only 7 does this.","Exactly one fraction terminates, since 7/14 is 1/2.");
ask("A multiple of three","Give the smallest positive numerator that makes a fraction over 45 terminate.",run,[1,45,0,1,0],9,
  "One copy of a prime may be insufficient.","45 = 3 × 3 × 5. Both factors of 3 must cancel.","The smallest numerator is 9. Then 9/45 = 1/5.");
ask("Only one three","What decimal type does 12/45 have? Explain why a numerator divisible by 3 was insufficient.",test,[12,45],recurs,
  "Use the greatest common factor, not the first one you see.","Cancelling 3 gives 4/15. No further cancellation is possible.","One factor 3 remains in 15, so the decimal recurs.",kind);
ask("Two primes","A learner thinks a fraction of two different primes must recur. Which pair in numerator, denominator order gives a counterexample?",run,[3,5,1,1,0],"3 and 5",
  "Check the denominator, not the size of the primes.","The value 3/5 = 0.6 terminates, while 3/7 and 5/11 have an uncancelled prime other than 2 or 5 below the line.","The pair 3 and 5 disproves the claim.",["3 and 7","3 and 5","5 and 11"]);
ask("Prime denominator","How many primes p less than 30 make 1/p terminate?",run,[1,1,1,1,0],2,
  "A prime denominator is already a single prime factor.","Only primes 2 and 5 divide a power of ten.","Both 1/2 and 1/5 terminate. No other prime qualifies.");
ask("Same denominator, same type","For which of these original denominators will every positive numerator give a terminating decimal?",run,[1,40,0,1,0],40,
  "Try numerator 1 to rule out possible denominators.","40 = 8 × 5 and every divisor of 40 also uses only 2s and 5s. The numbers 42 and 44 each contain another prime.","Any fraction over 40 terminates. Cancellation can only remove factors.",["40","42","44"]);
ask("Count without listing","Among all proper fractions with positive numerator and denominator 60 before simplifying, how many terminate?",run,[1,60,0,1,0],19,
  "Which factor of 60 must cancel? Do not include 60/60.","60 = 3 × 20. The numerator must be a multiple of 3.","From 3 to 57 there are 57 ÷ 3 = 19 such numerators.");
ask("A long display","The decimal for 1/128 has many digits. Predict how many decimal places are required for the exact value.",test,[1,128],7,
  "Express 128 as a power of two.","~128=2^7~. Six factors of ten cannot supply seven factors of 2.","Seven places suffice. The exact value is 0.0078125.");
ask("A nearby display","A screen shows 0.007752 for 1/129 to six places. Can it be exact?",screen,[1,129,6,1],"No, a factor 3 remains",
  "The number of displayed digits alone cannot settle this.","129 = 3 × 43, so no power of ten is divisible by 129.","The value cannot terminate. In fact 0.007752 × 129 = 1.000008.",["Yes, there are six digits","No, a factor 3 remains","Yes, 129 is odd"]);
ask("One numerator, many denominators","Hold the numerator at 6. Count the terminating fractions as the denominator takes all integer values from 9 to 20 inclusive.",run,[6,9,1,1,0],5,
  "Reduce each fraction before inspecting the denominator.","The working denominators are 10, 12, 15, 16 and 20. They reduce to 5, 2, 5, 8 and 10.","These five denominators work. For instance 6/9 and 6/18 still leave 3, and each other excluded denominator retains a different prime.");
ask("Prove the test","Which observation explains why a reduced fraction with a factor 7 in the denominator can never terminate?",test,[9,35],"No power of ten is divisible by 7",
  "What would a decimal ending after k places imply about its denominator?","Its denominator before cancelling could be written as ~10^k~. Reducing it could only remove prime factors.","All powers of ten have only 2 and 5 as prime factors. A 7 in a reduced denominator is impossible for a terminating decimal.",["No power of ten is divisible by 7","A denominator over 5 is too large","Division by 7 has a long cycle"]);

section("Exit check",reader,8,[33,34,35],
  "Give an exact reason in each case. Test one counterexample of your own without relying on the length of a calculator display.");
ask("Exit · Cancel completely","How many decimal places are needed for 63/224 after removing trailing zeros?",test,[63,224],5,
  "The common factor is 7.","63/224 = 9/32. Its reduced denominator is ~2^5~.","Five decimal places are needed, giving 0.28125.");
ask("Exit · The first repeated remainder","Use long division for 11/18. Which non-zero remainder appears twice first?",div,[11,18,1],2,
  "Begin with 11 and bring down a zero.","110 = 6 × 18 + 2. Next, 20 = 1 × 18 + 2.","The repeated remainder is 2. The repeated digit is 1.");
ask("Exit · Design a counterexample","Find the least positive numerator for a terminating fraction with denominator 84. Justify why no smaller numerator works.",run,[16,84,0,1,0],21,
  "Every prime factor other than 2 and 5 must cancel, including all its copies.","84 = 4 × 3 × 7, so the numerator must contain both 3 and 7.","Their smallest positive common multiple is 21. This works because 21/84 = 1/4.");
export const termination9Deck=assemble(lowerLessons[206],groups,cards,{model:run,seed:[1,12,0,1,0]},{
  hook:"Twelve fractions have the same denominator. Could some decimal expansions stop while others repeat for ever?",
  objective:"Deduce which decimal expansions terminate, identify recurring blocks and explain the test for a reduced denominator.",
  success:"I can identify a repeated remainder, use recurring notation and test a conjecture with a counterexample or a proof.",
  codes:"9Nf.01 · TWM.03",
  homework:"Choose two denominators from 24, 35 and 90. Predict all the positive proper fractions over each that terminate. Test the prediction with long division on one example of each type. State a general rule for the numerators that work.",
  examples,notes:[
    ["Remainder","Zero gives an exact end. A repeated non-zero remainder gives a cycle."],
    ["Notation","Use a bar over the block or dots over its first and last digits. Keep zeros inside the block."],
    ["Reduce","Cancel all common factors before classifying a fraction."],
    ["Powers of ten","Only prime factors 2 and 5 can occur below the line of a reduced terminating fraction."],
    ["Evidence","One counterexample can overturn a conjecture. A general explanation must cover all allowed cases."]
  ]
});
