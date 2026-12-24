import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sequences",machine="lower-0862-s8-linear-functions";

section("Getting started · spot what grows",reader,7,[1,4,6,9,11],"Describe the change from one term to the next. A position tells you where to look. A term is the value there.",
  ["Pairs around a centre","Start with one centre square and add one pair at each stage. Stage 1 has three squares, stage 2 has five and stage 3 has seven. A move to the next stage always adds two."]);
const next="Give the next two terms in order.";
ask("Step up","Use a constant change for ~6,11,16,21,26~. "+next,"s8StepStrip",[6,5,1,5,0,0],[31,36],
  "Compare 11 with 6.","The change is ~11-6=5~ each time.","Add 5 twice to 26 to get 31 and 36.","ordered");
ask("Step down","Continue ~54,46,38,30,22~ with the same difference. "+next,"s8StepStrip",[54,-8,1,5,0,0],[14,6],
  "Find the signed step.","~46-54=-8~.","Subtract 8 from 22 to get 14, then again to get 6.","ordered");
ask("Cross through zero","Use a constant difference for ~-13,-9,-5,-1,3~. "+next,"s8StepStrip",[-13,4,1,5,0,0],[7,11],
  "A negative start can still lead to an increasing list.","The change is positive four.","~3+4=7~ and ~7+4=11~.","ordered");
ask("Two missing entries","A constant-step sequence reads ~9,4,\\square,-6,\\square~. Fill the two boxes from left to right.","s8StepStrip",[9,-5,1,5,1,0],[-1,-11],
  "Find the step from the first two terms.","Subtract five from 4 to get ~-1~. Another step lands on ~-6~.","The last step gives ~-11~.","ordered");
ask("Infer a start","Five equally spaced terms finish with ~17,24,31~. Give the first and second terms.","s8StepStrip",[3,7,1,5,1,0],[3,10],
  "Work backwards twice.","The step is 7, so the second term is ~17-7=10~.","Subtract 7 again. In forward order the missing terms are 3 and 10.","ordered");
ask("One square and pairs","A fixed square has one new pair of squares beside it for each stage reached. How many squares are at stage 6?","s8PairPattern",[6,0,1],13,
  "Count the pairs separately.","Six pairs give twelve squares.","Include the fixed one to get thirteen.");
ask("Grow the display","Stage 1 shows a fixed square and one pair. Each next stage adds one pair. Give the totals at stages 8 and 9.","s8PairPattern",[8,0,1],[17,19],
  "Use twice the stage number plus one.","Eight pairs and one make 17.","Add the ninth pair to get 19.","ordered");
ask("Find the right picture","In the fixed-square pattern there are 23 squares. Give the number of pairs and the stage number.","s8PairPattern",[4,0,0],[11,11],
  "Remove the one permanent square.","There are 22 other squares, arranged in eleven pairs.","Each stage contributes one pair, so it is stage 11.","ordered");
ask("A missing stage","In the same pattern a picture has 15 squares and a later one has 23. Give the number of steps between them and the number of pictures strictly between them.","s8PairPattern",[7,0,1],[4,3],
  "Every step adds two.","The increase of 8 requires ~8/2=4~ steps.","Stages 7 and 11 have three pictures between them, stages 8, 9 and 10.","ordered");
ask("Position and value","Term n has value ~3n+2~. Give the values at positions 4 and 7.","s8StepStrip",[5,3,1,7,0,0],[14,23],
  "Replace n with each position.","~3\\times4+2=14~.","~3\\times7+2=23~.","ordered");
ask("Work back to a position","The term at position n is ~30-2n~. Give the value at position 5 and the position of the value 12.","s8StepStrip",[28,-2,1,9,0,0],[20,9],
  "One answer is a value. The second is a whole-number position.","~30-2\\times5=20~.","For value 12 solve ~30-2n=12~, so ~2n=18~ and ~n=9~.","ordered");

section("Getting started · machines and triangles",machine,5,[12,15,16],"Send a number through each instruction exactly once. Compare that process with a sequence that reuses an output.",
  ["A two-step machine","Multiply by three, then add two. Input 4 gives 14. To recover the input from 14, subtract two first and then divide by three."]);
ask("Two inputs","A machine doubles a number, then adds 7. Give the outputs for 1 and 6 in order.","s7CardMachine",[1,2,7,0,0],[9,19],
  "Each input starts a new calculation.","~2\\times1+7=9~.","~2\\times6+7=19~.","ordered");
ask("Order matters","A machine subtracts 4, then multiplies by 3. Give the outputs for 2 and 10.","s7CardMachine",[2,3,-4,1,0],[-6,18],
  "Put the subtraction in brackets.","~(2-4)\\times3=-6~.","~(10-4)\\times3=18~.","ordered");
ask("Two missing inputs","A machine triples a number and subtracts 5. Which inputs give outputs 4 and 25 respectively?","s7CardMachine",[3,3,-5,0,0],[3,10],
  "Undo the subtraction first.","For output 4, ~(4+5)/3=3~.","For output 25, ~(25+5)/3=10~.","ordered");
ask("Put the result back","Multiply by two and subtract one. Begin with 5. Give the first output and the next output when you put that first answer back in.","s8FeedBack",[5,2,1,-1,1],[9,17],
  "For the second pass replace the input with the output you just found.","~2\\times5-1=9~.","The next calculation is ~2\\times9-1=17~.","ordered");
ask("Growing triangles","The first triangle has a single dot. Stage n adds a row of n dots below stage ~n-1~. Give the totals for stages 5 and 6.","s8PairPattern",[4,1,1],[15,21],
  "Look at how the row lengths grow.","Stages 1 to 5 give ~1+2+3+4+5=15~ dots at stage 5.","Add a new row of six for 21 dots. Here the increase changes each time.","ordered");

section("Keep the unit fixed",reader,8,[17,18,21,24,27],"The term-to-term rule describes what to do to the current term. For a fractional step choose equal parts, then simplify each answer.",
  ["An increasing sequence","Start at ~1/3~ and add ~1/4~. In twelfths the first term is ~4/12~ and the step is ~3/12~. The next two terms are ~7/12~ and ~10/12=5/6~."]);
ask("Reuse each output","Start at 17. Subtract six every time. Give terms 3 and 4.","s8FeedBack",[17,1,1,-6,1],[5,-1],
  "The start is already the first term.","One step reaches 11 and the next reaches 5.","Another step reaches ~-1~. Terms 3 and 4 are 5 and ~-1~.","ordered");
ask("A strip of fifths","Start at ~2/5~ and add ~3/5~ each time. Give terms 4 and 5.","s8StepStrip",[2,3,5,5,1,0],["11/5","14/5"],
  "Change only the numerator while counting fifths.","The first four numerators are 2, 5, 8 and 11.","The next is 14. Enter ~11/5~ and ~14/5~.","ordered");
ask("A first term of zero","A machine adds 9 to the previous answer. Begin at zero. Give the fourth and sixth terms.","s8FeedBack",[0,1,1,9,1],[27,45],
  "Count the steps from position one.","The fourth term is three increments of 9, or 27.","The sixth uses five increments, giving 45.","ordered");
ask("A run of thirds","Continue by a constant step from ~1/3,1,5/3~. "+next,"s8StepStrip",[1,2,3,5,1,0],["7/3",3],
  "Write one as three thirds.","The numerators 1, 3, 5 rise by two.","The next terms are ~7/3~ and ~9/3=3~.","ordered");
ask("Into negative eighths","Use the common difference in ~7/8,1/2,1/8~. "+next,"s8StepStrip",[7,-3,8,5,1,0],["-1/4","-5/8"],
  "Count down in eighths.","The values are ~7/8,4/8,1/8~. The step is ~-3/8~.","Next come ~-2/8=-1/4~ and ~-5/8~.","ordered");
ask("Sixths hiding in thirds","Start with ~-2/3~ and add ~5/6~ each time. Give terms 2 and 3.","s8StepStrip",[-4,5,6,3,0,0],["1/6",1],
  "Convert the start to sixths.","~-4/6+5/6=1/6~.","~1/6+5/6=1~.","ordered");
ask("From a mixed number","Start at ~2\\frac14~ and subtract ~1/2~ each time. Give terms 4 and 5.","s8StepStrip",[9,-2,4,5,0,0],["3/4","1/4"],
  "Read the numbers as quarters.","Starting at nine quarters, subtract two quarters each time.","The numerators are 9, 7, 5, 3, 1. Enter ~3/4~ and ~1/4~.","ordered");
ask("A step larger than one","A sequence starts with ~1/6,4/3,5/2~ and has a constant change. Give the step and the next term.","s8StepStrip",[1,7,6,4,0,0],["7/6","11/3"],
  "Compare 1, 8 and 15 sixths.","The step is ~7/6~.","The next term is ~22/6=11/3~.","ordered");
ask("A smaller change","A sequence starts at ~7/10~. Each next term is ~1/15~ less. Give the next two terms.","s8StepStrip",[21,-2,30,3,0,0],["19/30","17/30"],
  "Use thirtieths.","~7/10=21/30~ and ~1/15=2/30~.","Subtracting two thirtieths at a time gives ~19/30~ and ~17/30~.","ordered");
ask("Steps of three quarters","Start at ~-1\\frac12~. Add three quarters each time. Give the first two positive terms.","s8StepStrip",[-6,3,4,5,0,0],["3/4","3/2"],
  "Zero is neither positive nor negative.","The first three terms are ~-6/4,-3/4,0~.","Then come ~3/4~ and ~6/4=3/2~.","ordered");
ask("A steady fall","The first terms are ~3,2\\frac16,1\\frac13~. Give the signed constant step and the fourth term.","s8StepStrip",[18,-5,6,4,1,0],["-5/6","1/2"],
  "Express all three as sixths.","The numerators 18, 13 and 8 decrease by five, so the step is ~-5/6~.","The next numerator is 3 and ~3/6=1/2~.","ordered");

section("Decimals and repeated changes",reader,7,[28,31,33,35,38],"Write values to the same number of decimal places before looking for differences. Test the rule on more than one gap.",
  ["Keep the zero","For ~1.2,1.05,0.9~ write ~1.20,1.05,0.90~. The common step is ~-0.15~. The next term is ~0.75~."]);
ask("Tenths","Continue ~0.4,0.7,1.0~ by the same step. "+next,"s8StepStrip",[4,3,10,5,1,1],[1.3,1.6],
  "One unit is ten tenths.","The numerators in tenths rise by three.","The next terms are thirteen and sixteen tenths, or 1.3 and 1.6.","ordered");
ask("Hundredths","Add a constant step in ~0.07,0.19,0.31~. "+next,"s8StepStrip",[7,12,100,5,1,1],[0.43,0.55],
  "Use 7, 19 and 31 hundredths.","The difference is 12 hundredths.","Adding twice gives 43 and 55 hundredths.","ordered");
ask("A decreasing decimal","Continue by a constant step from ~1.65,1.30,0.95~. "+next,"s8StepStrip",[165,-35,100,5,0,1],[0.6,0.25],
  "Subtract the first value from the second.","The step is ~-0.35~.","Subtracting 0.35 twice from 0.95 gives 0.60 and 0.25.","ordered");
ask("Across zero in tenths","Start at 0.6 and decrease by 0.4. Give the first two negative values.","s8StepStrip",[6,-4,10,4,0,1],[-0.2,-0.6],
  "Check the signs of the first few terms.","The second term is 0.2.","The third and fourth terms are ~-0.2~ and ~-0.6~.","ordered");
ask("Negative start","Find the common step and the fourth term for ~-1.45,-1.20,-0.95~.","s8StepStrip",[-29,5,20,4,0,1],[0.25,-0.7],
  "Do the values move towards or away from zero?","The change is ~-1.20-(-1.45)=0.25~.","Adding 0.25 to ~-0.95~ gives ~-0.70~.","ordered");
ask("Two forms","Continue ~0.25,1/2,0.75,1~ by the same step. Give terms 5 and 6 as fractions.","s8StepStrip",[1,1,4,6,0,1],["5/4","3/2"],
  "Read the four terms in quarters.","The numerators increase by one each time.","Terms 5 and 6 are ~5/4~ and ~6/4=3/2~.","ordered");
ask("A roll of fabric","A roll has 12 m left at the first reading. Each later reading is 1.5 m less. Give the amounts in metres at readings 3 and 6.","s8StepStrip",[24,-3,2,6,0,1],[9,4.5],
  "The first reading comes before any cuts.","Reading 3 follows two cuts, giving ~12-3=9~ m.","Reading 6 follows five cuts, giving ~12-7.5=4.5~ m.","ordered");
ask("Lift readings","A platform starts at ~-8~ m at reading 1. Each new reading is 3 m higher. Give the first positive reading number and its value in metres.","s8FeedBack",[-8,1,1,3,1],[4,1],
  "Feed each height back through the same addition.","The first four heights are ~-8,-5,-2,1~ m.","Reading 4 is the first positive height, 1 m.","ordered");
ask("Tenth of a litre","A beaker holds 1.4 litres at stage 1. At every stage after that remove 0.2 litres. Give the stage at which 0.4 litres remain and the next amount in litres.","s8StepStrip",[14,-2,10,7,0,1],[6,0.2],
  "How many removals reduce 1.4 to 0.4?","Five removals take away one litre. This is stage six.","One more removal leaves 0.2 litres.","ordered");
ask("A constant sequence","The first term is 13. Add zero after each term. Give terms 2 and 7.","s8FeedBack",[13,1,1,0,1],[13,13],
  "A change may be zero.","The next term is ~13+0=13~.","The same calculation repeats, so term 7 is also 13.","ordered");
ask("Recover the change","A digital counter first shows ~-0.4~, then 0.15, then 0.70. Give the constant step and the next value.","s8StepStrip",[-40,55,100,4,0,1],[0.55,1.25],
  "Subtract a negative number for the first gap.","~0.15-(-0.40)=0.55~. Check ~0.70-0.15=0.55~.","Adding 0.55 to 0.70 gives 1.25.","ordered");
ask("A falling temperature","A sensor first reads 4°C. It then falls by 3°C at every reading. Give the readings at positions 5 and 7, in °C.","s8FeedBack",[4,1,1,-3,1],[-8,-14],
  "Count four and six changes.","~4-4\\times3=-8~.","~4-6\\times3=-14~.","ordered");

section("Missing terms and membership",reader,8,[40,43,46,48,49],"When the step is constant, divide the total change by the number of gaps. To test membership, check that the number of steps from the start is a non-negative integer.",
  ["Seven terms, six gaps","Term 1 is ~1/4~ and term 7 is ~13/4~. The step is ~(13/4-1/4)/6=1/2~. The target ~7/4~ lies three steps after the start, at position 4."]);
ask("Between two ends","Seven equally spaced terms begin at 8 and end at 44. Give the step and the fourth term.","s8StepStrip",[8,6,1,7,1,0],[6,26],
  "Six gaps bridge the endpoints.","~(44-8)/6=6~.","The fourth term is ~8+3\\times6=26~.","ordered");
ask("Descending gaps","Seven terms start at 10 and finish at ~-14~. Give the signed constant step and the fifth term.","s8StepStrip",[10,-4,1,7,1,0],[-4,-6],
  "Take last minus first.","~(-14-10)/6=-4~.","Term 5 is ~10+4(-4)=-6~.","ordered");
ask("Find two fractions","The first and seventh terms of a constant-step list are ~1/5~ and ~13/5~. Find the second and sixth terms.","s8StepStrip",[1,2,5,7,1,0],["3/5","11/5"],
  "Work in fifths.","The numerator rises by 12 over six gaps, so the step is ~2/5~.","Move forward once and backward once from the ends to get ~3/5~ and ~11/5~.","ordered");
ask("Two hidden decimals","Term 1 equals 0.75 and term 7 equals 2.25. The step is constant. Give the step and the middle term.","s8StepStrip",[3,1,4,7,1,1],[0.25,1.5],
  "The middle term is three steps from either end.","The step is ~(2.25-0.75)/6=0.25~.","The middle term is ~0.75+3\\times0.25=1.50~.","ordered");
ask("Zero in the middle","A seven-term list with a constant step runs from ~-9/8~ to ~9/8~. Give term 3 and term 5.","s8StepStrip",[-9,3,8,7,1,0],["-3/8","3/8"],
  "Find the central term by symmetry.","The middle value is zero. Each step is ~18/8\\div6=3/8~.","Term 3 is one step before zero and term 5 is one step after. Enter ~-3/8~ and ~3/8~.","ordered");
ask("Missing starting term","A sequence increases by the same amount each step. Term 3 is 12 and term 7 is 26. Give term 1 and term 5.","s8StepStrip",[10,7,2,7,1,1],[5,19],
  "Count the gaps between positions 3 and 7.","The step is ~14/4=3.5~. Two steps back from 12 give 5.","Two steps forward from 12 give 19.","ordered");
ask("On the list?","A sequence starts at 5 and increases by 6. Give the number of jumps to reach 101 and its position.","s8StepStrip",[5,6,1,7,0,0],[16,17],
  "Subtract the start before dividing.","~(101-5)/6=16~ whole jumps, so the target occurs.","The position is one more than the jump count, or 17.","ordered");
ask("Two targets","Start at ~3/8~ and add ~1/4~. Does ~17/8~ occur? Does ~5/2~ occur? Enter 1 for yes and 0 for no.","s8StepStrip",[3,2,8,9,0,0],[1,0],
  "Which numerator parity is preserved in eighths?","~(17-3)/2=7~ jumps, so ~17/8~ occurs.","For ~5/2=20/8~ we need ~17/2~ jumps. This is not a whole number. Enter 1 and 0.","ordered");
ask("A downward search","The first term is 5.6 and each term decreases by 0.7. Give the position of the zero term and the value immediately after it.","s8StepStrip",[56,-7,10,10,0,1],[9,-0.7],
  "Count seven-tenths steps.","Eight steps take 5.6 to 0. The position is nine.","One further step gives ~-0.7~.","ordered");
ask("Regroup small pieces","A press makes three eighths of a full mosaic in each cycle. The pieces can be joined. Give the number of whole mosaics after 10 cycles and the fraction of another available.","s8StepStrip",[3,3,8,10,0,0],[3,"3/4"],
  "The first cycle gives the first term. Keep all the eighths.","Ten cycles yield ~30/8~ mosaics. Three whole mosaics use 24 eighths.","The six remaining eighths give ~3/4~ of a mosaic.","ordered");

section("Two operations at every step",reader,8,[50,52,53,55,58],"Use both instructions on every move. Check a proposed rule against more than one pair of consecutive terms.",
  ["Check the second move","From 2 to 5 you might add 3, or double and add 1. The first rule next gives 8 and the second gives 11. A short list may fit more than one rule."]);
ask("Double, then add","Begin with 3. Each new term is twice the previous term plus 4. Give terms 3 and 4.","s8FeedBack",[3,2,1,4,1],[24,52],
  "Check the second term first.","~3\\times2+4=10~. Then ~10\\times2+4=24~.","Term 4 is ~24\\times2+4=52~.","ordered");
ask("Triple, then reduce","Start at 2, multiply by 3 and subtract 4 each time. Give terms 2 and 5.","s8FeedBack",[2,3,1,-4,1],[2,2],
  "The output may return to the initial input.","~3\\times2-4=2~.","Every step uses the same input 2, so both terms equal 2.","ordered");
ask("Halve and add","Start at 18. Halve the current term and then add 2. Give terms 3 and 4.","s8FeedBack",[18,1,2,2,1],["15/2","23/4"],
  "Keep the fractional part at each step.","The next value is 11, followed by ~11/2+2=15/2~.","Another step gives ~15/4+2=23/4~.","ordered");
ask("Test three rules","The terms start 2, 6, 14. Rule A adds 4. Rule B multiplies by 3. Rule C doubles and adds 2. Give the number of rules that fit the first move and the number that fit both moves.","s8FeedBack",[2,2,1,2,1],[3,1],
  "Test all rules on both inputs 2 and 6.","All three produce 6 from 2.","Starting at 6 they give 10, 18 and 14. Only C fits both moves.","ordered");
ask("A negative multiplier","Start with 4. Multiply by ~-2~ and add 1. Give the next two terms.","s8FeedBack",[4,-2,1,1,1],[-7,15],
  "Include the minus sign when you feed back the result.","~4(-2)+1=-7~.","~(-7)(-2)+1=15~.","ordered");
ask("An alternating pair","The rule is to multiply by ~-1~ and add 10. Begin at 3. Give terms 6 and 7.","s8FeedBack",[3,-1,1,10,1],[7,3],
  "Look for a repeated input.","The first three values are 3, 7 and 3. The cycle has length two.","Even positions have 7 and odd positions have 3. Enter 7 and 3.","ordered");
ask("Divide by three, then subtract","Start at 30. Divide by 3 and subtract 2 at each step. Give terms 2 and 3.","s8FeedBack",[30,1,3,-2,1],[8,"2/3"],
  "Apply both instructions before beginning the next step.","~30/3-2=8~.","~8/3-2=2/3~.","ordered");
ask("Changing the order","Start at 6. Rule A multiplies by 2 then adds 3. Rule B adds 3 then multiplies by 2. Give the second term for A and for B.","s7CardMachine",[6,2,3,0,0],[15,18],
  "Place brackets around the first operation of each rule.","A gives ~6\\times2+3=15~.","B gives ~(6+3)\\times2=18~. The extra three is also doubled.","ordered");
ask("Repeat a fractional multiplier","Start at 8. Each next term is three quarters of the current term plus 1. Give terms 2 and 3.","s8FeedBack",[8,3,4,1,1],[7,"25/4"],
  "Multiply by three, divide by four and then add one.","~8\\times3/4+1=7~.","~7\\times3/4+1=25/4~.","ordered");

section("A number that stays put",reader,5,[59,60,61],"Find an input that is its own output. Compare sequences that begin above or below that fixed value.",
  ["A fixed point","For the instruction halve and add 3, starting at 6 gives ~6/2+3=6~. Starting at 10 gives 8, then 7. Each step halves the gap from 6."]);
ask("Stay or move","Use the rule double and subtract 5. Give the next term for a start of 5, then the next term for a start of 6.","s8FeedBack",[5,2,1,-5,1],[5,7],
  "Use each starting value separately.","~2\\times5-5=5~. This start stays fixed.","~2\\times6-5=7~. This start moves away from five.","ordered");
ask("Find a constant sequence","What start makes the rule multiply by three and subtract 12 produce a constant sequence?","s8FeedBack",[5,3,1,-12,1],6,
  "Set the result equal to the starting number.","~3x-12=x~ gives ~2x=12~.","The start is 6. Check ~3\\times6-12=6~.");
ask("Halve the gap","Start at 22, halve and add 3 each time. Give term 4 and its distance from the fixed value 6.","s8FeedBack",[22,1,2,3,1],[8,2],
  "Compare the gap from six at each position.","The values are 22, 14, 10, 8. The gaps are 16, 8, 4, 2.","Term 4 is 8 and its distance from 6 is 2.","ordered");

section("Work back and design",reader,7,[62,64,67,69],"Step backwards using the inverse operations in reverse order. Test your answer by running the sequence forwards.",
  ["Reverse one move","If doubling and then adding 7 gives 25, subtract 7 first to obtain 18. Divide by 2 to recover 9. Check ~2\\times9+7=25~."]);
ask("Count the changes","A sequence starts at 18 and decreases by ~3/4~ per step. How many changes take it to 6?","s8StepStrip",[72,-3,4,6,0,0],16,
  "Find the size of the total decrease.","~18-6=12~.","~12\\div(3/4)=16~ changes. The value 6 is term 17.");
ask("Between two positions","Term 4 is 12 and term 10 is 3. Give the number of gaps between these terms and the signed constant change.","s8StepStrip",[33,-3,2,10,0,0],[6,"-3/2"],
  "Subtract the position numbers.","There are ~10-4=6~ gaps.","The step is ~(3-12)/6=-3/2~.","ordered");
ask("Recover two earlier terms","Double and add 3 to make each next term. Term 3 is 29. Give term 1 and term 2 in order.","s8FeedBack",[5,2,1,3,1],[5,13],
  "Use subtract three, then halve, twice.","Term 2 is ~(29-3)/2=13~.","Term 1 is ~(13-3)/2=5~. In order the answers are 5 and 13.","ordered");
ask("Find its position","A sequence begins with ~-2~ and rises by ~1/2~. At which position does 11 occur?","s8StepStrip",[-4,1,2,8,0,0],27,
  "First calculate the number of increases.","The rise is 13, which takes 26 half-unit steps.","Position 1 is the start. Add 26 to get position 27.");
ask("Reverse a division","A machine divides by 4 then adds 6. Which input gives 11?","s8FeedBack",[20,1,4,6,1],20,
  "Undo the addition before the division.","~11-6=5~.","~5\\times4=20~. Check ~20/4+6=11~.");
ask("Recover the start","The rule multiplies by ~-2~ and adds 1. Term 3 is 19. What is term 1?","s8FeedBack",[5,-2,1,1,1],5,
  "Subtract one, then divide by negative two.","Term 2 is ~(19-1)/(-2)=-9~.","Term 1 is ~(-9-1)/(-2)=5~.");
ask("Design an increase","Choose a constant step so a sequence starting at 1.2 reaches 4.8 at term 7. Enter the step.","s8StepStrip",[12,4,10,7,1,1],0.6,
  "Adjust the change in the lab until the endpoints fit.","A total rise of 3.6 is shared across six jumps.","A step of ~3.6/6=0.6~ works.");
ask("Design a decrease","A sequence falls by ~2/5~ at every step. Which first term gives 1 at term 6?","s8StepStrip",[15,-2,5,6,1,0],3,
  "Start at 1 and reverse five steps.","Five decreases remove ~5\\times2/5=2~.","The first term must be ~1+2=3~.");
ask("One more possibility","Both rules start at 4. Rule A adds 3. Rule B multiplies by 2 and subtracts 1. At what position do the values first differ?","s8FeedBack",[4,2,1,-1,1],3,
  "Compare the values starting at position one.","The first two terms are 4 and 7 for both rules.","At position 3, A gives 10 while B gives 13. This is the first difference.");

section("Exit · state the rule",reader,5,[71,72,73],"Use an exact fractional step, recover an earlier term and decide whether a proposed value belongs.");
ask("Exit · constant difference","The terms are ~-3/4,-1/4,1/4~. Give the constant change and the next term.","s8StepStrip",[-3,2,4,4,1,0],["1/2","3/4"],
  "Count the increase in quarters.","Each jump adds two quarters, or ~1/2~.","The next value is ~1/4+2/4=3/4~.","ordered");
ask("Exit · use the inverse","Each step multiplies by 3 then subtracts 7. Term 2 equals 20. Find the first term.","s8FeedBack",[9,3,1,-7,1],9,
  "Undo the subtraction first.","~20+7=27~.","Divide 27 by three to get 9. Check ~3\\times9-7=20~.");
ask("Exit · whole steps","The sequence starts at 1.5 and increases by 0.4. Which target occurs?","s8StepStrip",[15,4,10,8,0,1],"4.3",
  "Work in tenths. The starting numerator is 15.","For 4.1, 4.3 and 4.5 the increases in tenths are 26, 28 and 30.","Only 28 is a multiple of 4. Seven steps give 4.3.",["4.1","4.3","4.5"]);

export const sequenceSteps8Deck=assemble(lowerLessons[129],groups,cards,{model:"s8FeedBack",seed:[5,2,1,-5,1]},{
  hook:"A machine doubles a number and subtracts five. What happens if you start at five? What if you start one unit higher and use each result as the next input?",
  objective:"Generate numerical and spatial sequences from term-to-term rules, including fractional changes, and check gaps, targets and earlier terms.",
  success:"I can explain what changes at each step, decide whether a target occurs and run a two-operation rule backwards.",
  codes:"8As.01 · 8As.02 · 8As.03",
  homework:"Design a sequence with a fraction step and a negative start that reaches three exactly. Find the position. Create a different rule with the same first two terms but a different third term. Compare the predictions.",
  examples,notes:[
    ["Position","The first term is at position 1. There are ~n-1~ changes to reach position n."],
    ["Equal gaps","Divide the signed change between two terms by the number of steps between them."],
    ["Fractions","Choose a common denominator for the start and the step. Simplify after adding."],
    ["Feedback","Apply the whole rule to the latest term. A fixed value is its own output."],
    ["Reverse","Undo the operations in reverse order. Check by running the original rule forwards."]
  ]
});
