import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sequences";

section("Match a rule to a times table",reader,10,[1,2,3,5,6,8],"Count positions from 1. Use n to mean a position number, and match each rule card to a list of multiples.",
  ["A table of sixes","The terms 6, 12, 18, 24 are six times 1, 2, 3, 4. Write ~6n~ for the term at position n. At position 15 this gives ~6\\times15=90~."]);
ask("Check the labels","A number track shows the positive multiples of 4 in order. Enter the values at positions 1, 3 and 8.","s7PositionRow",[1,4,3,0],[4,12,32],
  "Multiply the position number by four.","At position 1 the value is 4. At position 3 it is 12.","Position 8 gives ~4\\times8=32~.","ordered");
ask("Three per envelope","Each envelope holds three tickets. With 1, 2, 3 and 4 envelopes there are 3, 6, 9 and 12 tickets. Write the rule for n envelopes using n.","s7PositionRow",[1,3,2,0],"3n",
  "Use the number of equal groups, not the previous total.","At position 4 there are four groups of three, making 12.","With n groups there are ~3\\times n=3n~ tickets.","expression");
ask("Choose the multiplier","Find the nth term for the times-table sequence 8, 16, 24, 32, … . Write the expression in n.","s7PositionRow",[1,8,3,0],"8n",
  "Divide the fourth term by its position.","~32/4=8~. The same factor works for all four displayed terms.","Multiplying n by 8 gives ~8n~.","expression");
ask("An empty box in the table","The rule is ~7n~. Give the values at positions 2, 5 and 11.","s7PositionRow",[1,7,5,0],[14,35,77],
  "Use 2, 5 and 11 as the inputs.","~7\\times2=14~ and ~7\\times5=35~.","The last value is ~7\\times11=77~.","ordered");
ask("Position or term?","A sequence starts 9, 18, 27, 36 and continues by adding 9. Enter the term at position 5, the position of 72 and the term at position 12.","s7TermHunt",[1,9,72,5],[45,8,108],
  "Multiply to find a term. Divide to recover a position.","The fifth term is ~9\\times5=45~. For 72 use ~72/9=8~.","The twelfth term is ~9\\times12=108~.","ordered");
ask("Start with a missing card","A sequence is made by multiplying the position by one fixed whole number. The terms in positions 2, 3 and 4 are 24, 36 and 48. Find the nth term in n.","s7PositionRow",[1,12,4,0],"12n",
  "The first number shown is at position 2.","At position 2 the value is 24, so the multiplier is 12.","Check ~12\\times3=36~ and ~12\\times4=48~. The rule is ~12n~.","expression");
ask("Beyond the first row","Use the rule ~13n~ to find terms 6 and 20 and the difference between terms 21 and 20, later minus earlier.","sqLine",[13,0,20],[78,260,13],
  "Each increase of one position adds a group of thirteen.","Terms 6 and 20 are ~13\\times6=78~ and ~13\\times20=260~.","The next term is 273. The difference is 13.","ordered");
ask("Two coloured tracks","The red track has term ~5n~ and the green track has term ~8n~. Enter their values at position 7 in red, green order. Then enter the positive difference at position 7.","s7PositionRow",[1,8,7,0],[35,56,21],
  "Compare both tracks at the same position.","The red value is 35. The green value is 56.","The gap is ~56-35=21~, three times the position.","ordered");

section("Make and test a rule card",reader,10,[9,11,12,13,14,15],"Create a times-table rule, predict a distant term and test the difference between doubling n and doubling the previous term.",
  ["Scale the position","A list made by tripling positions has value 3 at the start and value 12 at position 4. Tripling every previous term from a start of 3 would give 3, 9, 27, 81 instead."]);
ask("A row of trays","One tray has 14 seedlings. Stage n uses n full trays. Write the term for the number of seedlings using n.","s7PositionRow",[1,14,4,0],"14n",
  "Each tray has the same number.","Two trays need 28 seedlings, three need 42.","There are n groups of fourteen, giving ~14n~.","expression");
ask("Every term is the same","The first five terms of a times-table sequence are all 0. Its rule multiplies n by one fixed number. Give an expression for the nth term.","s7PositionRow",[1,0,3,0],"0n",
  "The multiplier is also the first term.","At position 1 the product must be zero, so the multiplier is zero.","The rule ~0n~ gives 0 at every positive position.","expression");
ask("A distant clue","The 25th value on a times-table track is 425. Write the nth term using n.","s7PositionRow",[1,17,25,0],"17n",
  "Find the size of one group by division.","Divide 425 by 25 to get 17.","The rule ~17n~ gives 425 when ~n=25~.","expression");
ask("A stack of labels","A label sheet contains 16 labels. Position n represents n whole sheets. Enter the total at positions 9 and 30, then the position with 320 labels.","s7PositionRow",[1,16,20,0],[144,480,20],
  "Every term is a multiple of 16.","Nine sheets hold 144 labels and thirty sheets hold 480.","To find the position of 320, divide by 16 to get 20.","ordered");
ask("Compare positions","A times-table rule gives 63 at position 7. Give the multiplier, term 14 and term 21.","s7PositionRow",[1,9,14,0],[9,126,189],
  "Find the value at position 1.","~63/7=9~, so the nth term is ~9n~.","Positions 14 and 21 give 126 and 189. Doubling or tripling the position doubles or triples the value.","ordered");
ask("Two even numbers","For the rule ~2n~ find the terms in positions 17 and 18. Then give the position where the value is 96.","s7TermHunt",[1,2,96,17],[34,36,48],
  "The position is half the term on this track.","The neighbouring values are ~2\\times17=34~ and ~2\\times18=36~.","The value 96 occurs at ~96/2=48~.","ordered");
ask("Two meanings of double","List A has the nth term ~2n~. List B starts at 2 and doubles the previous term. Give the first position where the lists differ, then the two values at position 6 in A, B order.","s7DoubleRule",[3,0],[3,12,64],
  "Both lists start 2, 4. Which input is doubled next?","At position 3, A has 6 and B has 8. This is their first disagreement.","At position 6, A has ~2\\times6=12~. B goes 2, 4, 8, 16, 32, 64.","ordered");

section("Find a fixed gap",reader,12,[16,17,18,19,21,22,23,24],"Compare each value with its position. When the term minus its position is fixed, add that signed difference to n.",
  ["A head start","The terms 8, 9, 10, 11 are each seven more than their positions. The nth term is ~n+7~. Although the first term is 8, the number added to n is 7."]);
ask("First card is eleven","A list starts 11, 12, 13, 14 and continues by adding 1. Write its nth term using n.","s7PositionRow",[2,10,1,0],"n+10",
  "Compare the first term with position 1.","The gap is ~11-1=10~. At position 3 the value is also 10 more than 3.","Add the fixed gap to the position, giving ~n+10~.","expression");
ask("A lead of fifteen","Use ~n+15~ to give the terms at positions 1, 8 and 50.","s7PositionRow",[2,15,8,0],[16,23,65],
  "Each term stays 15 ahead of its position.","~1+15=16~ and ~8+15=23~.","The fiftieth term is ~50+15=65~.","ordered");
ask("Starts below zero","The rule is ~n-6~. Enter the first term, the position of the zero term and the value at position 10.","s7TermHunt",[3,6,0,3],[-5,6,4],
  "Positions must start at 1 even when a value is negative.","The first term is ~1-6=-5~. Subtracting 6 gives zero at position 6.","At position 10 the value is 4.","ordered");
ask("Climb from minus three","Write the nth term of −3, −2, −1, 0, 1, … using n. The increase is always 1.","s7PositionRow",[3,4,3,0],"n-4",
  "Find the difference between −3 and 1, in that order.","The first term minus its position is ~-3-1=-4~. At position 4 the same shift gives zero.","The rule is ~n-4~.","expression");
ask("Match a distant entry","A sequence increases by 1 and has term 42 at position 17. Write its nth term using n.","s7PositionRow",[2,25,17,0],"n+25",
  "Subtract the position from the value.","~42-17=25~ is the fixed lead.","Every term is 25 more than its position, giving ~n+25~.","expression");
ask("A zero at the start","The list is 0, 1, 2, 3, … with constant step 1. Give its nth term using n.","s7PositionRow",[3,1,1,0],"n-1",
  "The first position is 1, even though its value is 0.","Each value is one less than its position.","The expression ~n-1~ gives zero at the first position and 3 at the fourth.","expression");
ask("Flag numbers","Flags labelled −12, −11, −10, … stand in that order, increasing by one each time. Write a rule in n for the label on the nth flag.","s7PositionRow",[3,13,2,0],"n-13",
  "What must be added to position 1 to make −12?","The signed gap is ~-12-1=-13~.","The rule ~n-13~ also gives −10 at position 3.","expression");
ask("Two offsets","At position 13 find the values of ~n+9~ and ~n-9~ in order. Find the gap between the two lists at position 60.","s7PositionRow",[3,9,13,0],[22,4,18],
  "The same position appears in both rules.","At 13 the two values are 22 and 4.","At 60 the values are 69 and 51. The gap remains 18.","ordered");
ask("Read both ways","The nth term is ~n+18~. Enter the value at position 12 and the position of the value 52.","s7TermHunt",[2,18,52,12],[30,34],
  "Reverse the addition to find a position.","The value at position 12 is ~12+18=30~.","For the term 52, solve ~n+18=52~ by subtracting 18. The position is 34.","ordered");

section("Compare positions and terms",reader,10,[25,26,28,29,31,32],"Use a table to test a conjecture. Distinguish a change of one position from a change of one unit in the term.",
  ["Equal jumps, unequal starts","The lists with rules ~n+4~ and ~n-2~ both rise by 1. At every position the first term is six more than the corresponding term of the second list."]);
ask("No zero position","For ~n-11~ enter the first term, the position of −1 and the position of 1.","s7TermHunt",[3,11,-1,1],[-10,10,12],
  "Add 11 to the target value to undo the rule.","At position 1 the value is −10. The value −1 is at ~-1+11=10~.","The value 1 is at ~1+11=12~. Zero lies between them at position 11.","ordered");
ask("First positive","A list has rule ~n-24~. Give the number of negative terms, the position of zero and the position of the first positive term.","s7PositionRow",[3,24,24,0],[23,24,25],
  "Identify the first position that does not give a negative result.","Zero occurs at 24. All 23 positions from 1 to 23 give negative values.","Position 25 gives 1, the first positive term.","ordered");
ask("The missing headings","Three neighbouring terms of ~n+13~ are 47, 48, 49. Enter the three position numbers.","s7TermHunt",[2,13,48,30],[34,35,36],
  "The term is ahead of the position.","Subtracting 13 from 47 gives 34.","The next positions are 35 and 36. Their terms are 48 and 49.","ordered");
ask("Find the incorrect card","One card pairs a rule with a list that does not start at position 1 for that rule. Pick the incorrect pair and repair it on paper.","s7PositionRow",[2,6,1,0],"n + 6 gives 6, 7, 8",
  "Evaluate each expression at 1 before looking at later values.","~n+6~ gives 7 at position 1. The list must start 7, 8, 9.","The other cards all begin at the correct value and use the correct change.",["n + 6 gives 6, 7, 8","n − 5 gives −4, −3, −2","6n gives 6, 12, 18","n − 1 gives 0, 1, 2"]);
ask("A comparison at two places","List A uses ~n+8~ and list B uses ~n-3~. Enter A minus B at positions 2 and 70. What stays the same?","s7PositionRow",[3,3,2,0],[11,11],
  "Compare terms using the very same n.","At position 2 the terms are 10 and −1, giving a difference of 11.","At position 70 the terms are 78 and 67, also differing by 11. Both lists increase by 1.","ordered");
ask("Separate the inputs","Find the term at position 16 of ~n-7~, the position of 16 in this list and the positive difference between those two answers.","s7TermHunt",[3,7,16,16],[9,23,14],
  "The first request gives the input. The second gives the output.","Substitute 16 to get 9. To recover an input giving 16, add 7 to get 23.","The positive difference is ~23-9=14~.","ordered");
ask("Catch the lead","One list has rule ~2n~ and the other has rule ~n+6~. Find the position where the terms agree, their common value and which value the first list reaches one position later.","s7PositionRow",[2,6,6,0],[6,12,14],
  "The first list gains one extra unit per step relative to the other.","For ~2n=n+6~, subtract n from both sides. This gives ~n=6~ and a common term of 12.","At position 7 the first rule gives 14. The second gives 13.","ordered");
ask("Use the two clues","The terms increase by 1. Position 8 holds −7 and position 30 holds 15. Find the rule in n. Check both clues.","s7PositionRow",[3,15,8,0],"n-15",
  "Calculate term minus position twice.","The two differences are ~-7-8=-15~ and ~15-30=-15~.","A constant increase of 1 keeps this difference fixed. The rule is ~n-15~.","expression");

section("Does a number belong?",reader,11,[33,34,35,36,37,38],"Work back from a term. A valid position must be a positive whole number. If no position works, justify the rejection.",
  ["Position zero is not allowed","Can 6 occur in ~n+6~? Subtract 6 to find a trial position of 0. The list starts at position 1 with 7, so the answer is no."]);
ask("Check the expression cards","Which rule makes 30 at position 5? Test all the cards by substitution.","s7PositionRow",[1,6,5,0],"6n",
  "Replace n by 5, not by 30.","The four results are 11, 30, 25 and −1 respectively.","Only ~6n~ gives 30 at position 5.",["n + 6","6n","5n","n − 6"]);
ask("Across one column","For the same position ~n=14~, give the values of ~3n~, ~n+3~ and ~n-3~ in order.","s7PositionRow",[1,3,14,0],[42,17,11],
  "Apply each rule to the original position.","~3\\times14=42~. Adding 3 to 14 gives 17.","Subtracting 3 from 14 gives 11. Only the first rule multiplies the position.","ordered");
ask("Between neighbours","Can 73 occur in the sequence ~8n~? Give the two consecutive position numbers whose terms lie immediately below and above 73, then the two terms.","s7TermHunt",[1,8,73,8],[9,10,72,80],
  "Use the nearest multiples of eight.","~8\\times9=72~ and ~8\\times10=80~.","The positions are 9 and 10. The gap between 72 and 80 excludes 73 because no whole position falls between 9 and 10.","ordered");
ask("More than one home","Select every rule whose list includes the number 18 at some positive whole position. Give the successful positions on paper.","s7TermHunt",[2,18,18,1],"3n|n − 7|n + 15",
  "The position need not be the same for the different sequences.","For ~3n~ use 6, for ~n-7~ use 25 and for ~n+15~ use 3.","For ~4n~ the position would be 4.5. For ~n+18~ it would be zero. Neither position is allowed.",["3n","4n","n − 7","n + 15","n + 18"]);
ask("Where is zero?","Find the position of zero in ~n-19~. Then enter the positions of −5 and 17 in the same sequence.","s7TermHunt",[3,19,0,10],[19,14,36],
  "The position is the target plus 19.","Adding 19 to 0 gives position 19. Adding 19 to −5 gives position 14.","The value 17 occurs at position 36. Check ~36-19=17~.","ordered");
ask("A membership argument","A learner says 10 belongs to the list ~n+12~ because substituting −2 gives 10. Choose the strongest response.","s7TermHunt",[2,12,10,1],"The calculation works but −2 is not a position",
  "Test the smallest allowed position.","The substitution gives 10, but the list starts at ~n=1~. Its first value is 13.","Every later term exceeds 13. No term equals 10.",["The addition is wrong","The calculation works but −2 is not a position","Negative terms are never allowed","Position 2 would work instead"]);

section("Independent check",reader,7,[39,40,41],"Write a rule card, test a target and compare two rules that agree at the first term.");
ask("Exit · a first value of minus eight","A list starts −8, −7, −6 and continues by adding one. Give its nth term as an expression in n.","s7PositionRow",[3,9,2,0],"n-9",
  "Read the signed difference at position 1.","~ -8-1=-9~. The next gap is also ~-7-2=-9~.","The rule is ~n-9~. Check it at position 3 to get −6.","expression");
ask("Exit · a multiple of eleven","For the rule ~11n~ give the value at position 9 and the position where the term is 110.","s7TermHunt",[1,11,110,9],[99,10],
  "Multiply for the first part and divide for the second.","~11\\times9=99~.","~110/11=10~. The value 110 occurs in position 10.","ordered");
ask("Exit · same beginning","The rules ~5n~ and ~n+4~ both start at 5. Give their terms at position 12 in that order, then the positive difference between those terms.","s7PositionRow",[2,4,12,0],[60,16,44],
  "Which list is a times table?","The first gives ~5\\times12=60~. The second gives ~12+4=16~.","The gap is ~60-16=44~. At each step the first list gains four more than the second.","ordered");

export const usingNthTermDeck=assemble(lowerLessons[46],groups,cards,{model:"s7DoubleRule",seed:[2,0]},{
  hook:"Two lists begin 2, 4. One doubles the position and the other doubles the previous value. Which will reach 20 at position 10?",
  objective:"Describe position-to-term rules of the forms ~an~, ~n+a~ and ~n-a~ for a whole number ~a~. Match rules with sequences and check whether a term occurs.",
  success:"I can use n as a position, write an algebraic rule and reject a target when its calculated position is not a positive whole number.",
  codes:"7As.02",
  homework:"Make three cards using a multiplier, a positive shift and a negative shift. Put five terms on separate cards and ask someone to match them. For each rule, choose a target value, predict whether it occurs and check the position.",
  examples,notes:[
    ["Position","The first position is 1. The term there may be positive, zero or negative."],
    ["Multiple","A rule such as 7n multiplies the position by seven. Consecutive terms differ by seven."],
    ["Shift","When every term is the position plus the same amount or minus the same amount, neighbouring terms differ by one."],
    ["Substitute","To find a term, replace n by the given position. To find a position, undo the operation."],
    ["Membership","Check that a proposed position is a whole number at least 1, then substitute it into the rule."]
  ]
});
