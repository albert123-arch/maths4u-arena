import {advancedLessons} from "./public-advanced-lessons";
import type {S1DistinctArrangementsModel} from "./public-s1-distinct-arrangements-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1DistinctArrangementsModel>();
const route="s1TwoBranches",places="s1OrderedPlaces",ends="s1OuterDigits",gap="s1NamedDistance",order="s1RelativeOrder";
const start=(...v:number[])=>[...v,0];


section("Count one outcome once",undefined,8,[1,2,4],
  "Describe a complete outcome before you count. If each of a first choices has b possible continuations, there are ~ab~ outcomes. When different choices give different numbers of continuations, split them into cases. Add case totals only when the cases cannot overlap and together cover the required outcomes.",
  ["Build a workshop pass","A pass names one workshop and one starting time. Two printing workshops each run three times. Four binding workshops each run once. The two types cannot overlap, giving ~2(3)+4(1)=10~ passes."]);
ask("Make one ticket","A ticket names a route and an option on that route. There are three west routes with four options each, and two east routes with two options each. Give the west count, east count and total, in order.",
  route,start(4,3,2),[12,4,16],"First count the tickets using just one direction.",
  "There are ~3(4)=12~ west tickets and ~2(2)=4~ east tickets.",
  "Each ticket uses just one direction. The cases are disjoint, giving ~12+4=16~ tickets.","ordered");
ask("Recover the missing options","Three west routes have the same number of options. Four east routes have two each. A ticket selects a route and one option. If 26 tickets are possible, how many options does each west route have?",
  route,start(2,3,4),6,"Account for all the east tickets before dividing.",
  "The east routes give ~4(2)=8~ tickets, so the west routes account for ~26-8=18~.",
  "The three routes share those 18 possibilities equally, giving ~18/3=6~.");
ask("Enlarge one branch","Four west routes offer seven options each and three east routes offer two each. Each ticket names a route and an option. Add one option to every west route and one new east route with two options. How many more tickets are possible?",
  route,start(7,4,3),6,"Count only the new outcomes.",
  "Each of the four west routes gains one option, adding four tickets. The extra east route gives two.",
  "These are separate gains, so the increase is 6. The total rises from 34 to 40.");
ask("Separate the cases","Three studios offer five classes each and four studios offer two each. A booking names one studio and one of its classes. Which expression counts all bookings?",
  route,start(5,3,4),"3 × 5 + 4 × 2","Check whether any single booking selects both types of studio.",
  "The first group gives 15 possible bookings and the second gives 8.",
  "Each booking comes from exactly one group. Add these counts to obtain 23.",
  ["3 × 5 × 4 × 2","(3 + 4) × (5 + 2)","3 × 5 + 4 × 2","3 + 5 + 4 + 2"]);
ask("Introduce another stage","Two west routes have three stops each. Five east routes have two stops each. A ticket identifies a route, one stop on that route and one of three departure times available for every stop. How many tickets are possible?",
  route,start(3,2,5),48,"Count route and stop pairs before choosing a time.",
  "The disjoint route groups give ~2(3)+5(2)=16~ possible pairs.",
  "Every pair can take any of three departure times. There are ~16(3)=48~ tickets.");

section("Fill distinct positions",undefined,10,[6,7,8,10],
  "A permutation is an ordered arrangement. For r positions filled from n distinct objects without repetition, count ~{}^nP_r=n!/(n-r)!~ for ~0\\le r\\le n~. The factorial ~n!~ counts a full row and ~0!=1~ counts the empty row. A combination selects a group without assigning places. Each r-member group has ~r!~ orders.",
  ["A shelf or a selection","Four different lamps are available. A pair for the left and right sides of a shelf can be chosen in ~4(3)=12~ ways. Without labels the same two lamps form just one selection in either order. The number of pairs is ~12/2!=6~."]);
ask("Choose three speakers","Five speakers are available for the opening, middle and closing talks. Nobody talks twice. How many programmes are possible?",
  places,start(3,5,0),60,"Assign the talks in time order.",
  "There are five choices for the opening and four for the middle.",
  "The three remaining speakers can each close the programme. This gives ~5(4)(3)=60~.");
ask("Fill the whole display","Six distinct sketches occupy six places along one wall. How many different displays are possible?",
  places,start(6,6,0),720,"The wall is read from left to right.",
  "Every choice removes one available sketch, giving factors 6, 5, 4, 3, 2 and 1.",
  "Their product is ~6!=720~. A reversed display is a different row.");
ask("Remove the job labels","From seven trainees choose a lead, a recorder and a presenter, all different. Then count groups of three with no roles. Give the two counts in order.",
  places,start(3,7,0),[210,35],"Count how many ordered outcomes describe the same group.",
  "The three roles give ~7(6)(5)=210~ ordered assignments.",
  "Each unordered group occurs ~3!=6~ times. There are ~210/6=35~ groups.","ordered");
ask("Change the repeat rule","A four-note signal uses six distinct pitches. Give the number of signals when repetition is allowed, followed by the count when pitches must all differ.",
  places,start(4,6,1),[1296,360],"Decide whether a pitch disappears from the choices after use.",
  "Allowing repeats gives six choices at every stage, hence ~6^4=1296~.",
  "Without repeats the factors decrease. The count is ~6(5)(4)(3)=360~.","ordered");
ask("Explain equal counts","Five different cards can fill a row of four places or a row of five places without repeats. Select every true statement.",
  places,start(4,5,0),"Both counts are 120.|Every four-card row has one full extension.|There is one empty arrangement.","How many unused cards remain after place four?",
  "The four-card row has ~5(4)(3)(2)=120~ possibilities. Exactly one card remains for the last place, so there are also 120 full rows.",
  "There is one way to put nothing into no places. This is why ~0!=1~. The orders of the four chosen cards matter.",
  ["Both counts are 120.","Every four-card row has one full extension.","There is one empty arrangement.","The four-card row is an unordered selection."]);

section("Choose the first and last digits",undefined,12,[11,12,13,15],
  "A number with a stated length cannot start with zero. An even number can end in zero. If digits must be distinct, a final zero and a final non-zero even digit leave different choices for the first place. Set both ends before filling the middle positions in order.",
  ["Two-digit even numbers","Use 0, 1, 2 and 3 without repetition. Ending in zero allows 10, 20, 30. Ending in 2 allows 12, 32. The two lists have no overlap, giving five even numbers."]);
ask("No leading zero","How many three-digit numbers can be made from 0, 1, 2, 3, 4 without repeating a digit?",
  ends,start(3,5,0),48,"Only the first position forbids zero.",
  "The first digit has four choices. The unused digits, including zero, give four choices for the second digit.",
  "The third digit has three choices. Multiply to get ~4(4)(3)=48~.");
ask("Split the even endings","Use digits 0 to 5 without repetition to make four-digit even numbers. Give the number ending in zero and the number ending in a non-zero even digit, in order.",
  ends,start(4,6,1),[60,96],"Once the ends are fixed, four digits remain for two places.",
  "With last digit 0 the first has five choices. The two middle places have ~4(3)=12~ fillings. This gives 60.",
  "With last digit 2 or 4 the first has four choices. The second case gives ~2(4)(12)=96~.","ordered");
ask("Extend the digit pool","How many four-digit even numbers can be made from the digits 0 to 6 inclusive without repetition?",
  ends,start(4,7,1),420,"The non-zero even endings are 2, 4 and 6.",
  "There are six pairs of end digits with a zero last, and ~3(5)=15~ pairs with a non-zero even digit last.",
  "The two middle places can be filled in ~5(4)=20~ ways for each pair. The count is ~21(20)=420~.");
ask("Use the complement","Use 0 to 5 without repetition. How many four-digit numbers are odd?",
  ends,start(4,6,2),144,"There are three possible last digits. Each removes one possible first digit.",
  "Choose the last digit from 1, 3 and 5, then the first from the four unused non-zero digits. The middle has ~4(3)~ choices.",
  "The product is ~3(4)(4)(3)=144~. As a check, all 300 four-digit numbers split into 156 even and 144 odd.");
ask("Add a size condition","Using the digits 0 to 5 without repetition, how many four-digit even numbers are greater than 3000?",
  ends,start(4,6,3),96,"Keep only rows for first digits 3, 4 and 5 in the end-pair grid.",
  "First digit 3 or 5 allows last digit 0, 2 or 4. First digit 4 allows only 0 or 2. There are ~2(3)+2=8~ end pairs. Equality with 3000 would require repeats.",
  "Every pair allows ~4(3)=12~ middle arrangements. The total is ~8(12)=96~.");

section("Count positions before people",undefined,11,[16,18,19],
  "For two named people in a row of n, exactly g people between them means their places differ by ~g+1~. The earlier place has ~n-g-1~ possibilities for ~0\\le g\\le n-2~. For each pair decide whether one or both orders are allowed. Fill the remaining places in ~(n-2)!~ ways.",
  ["Three possible pairs","Five different runners stand in a row. Exactly one person separates Ivo and Ren. The place pairs are (1, 3), (2, 4), (3, 5). Each allows two orders of the pair and ~3!~ orders of everyone else. There are ~3(2)(6)=36~ rows."]);
ask("Keep two neighbours together","Six different performers line up. Nia and Eli must be next to each other. How many rows are possible?",
  gap,start(0,6,0),240,"Treat Nia and Eli as a unit with two internal orders.",
  "The pair and the other four performers form five units. Those units have ~5!~ arrangements.",
  "Both orders inside the pair are allowed. The count is ~2(5!)=240~. The grid gives the same count as ~5(2)(4!)~.");
ask("Keep two neighbours apart","Six different performers line up. Nia and Eli must not be next to each other. How many rows are allowed?",
  gap,start(1,6,2),480,"Subtract the forbidden rows from all rows.",
  "All six can stand in ~6!=720~ rows. Combining the named pair into one unit gives ~2(5!)=240~ adjacent rows.",
  "The disjoint remainder has ~720-240=480~ rows. It allows one or more people between the pair.");
ask("Exactly two in between","Seven different readers stand in a line. Exactly two other readers must stand between Jo and Kai. Count the rows.",
  gap,start(2,7,0),960,"Two in between means a position difference of three.",
  "The pairs are (1, 4), (2, 5), (3, 6), (4, 7). Jo and Kai can take either order in each pair.",
  "The other five fill the remaining places freely, giving ~4(2)(5!)=960~ rows.");
ask("At least two in between","Seven different readers include Jo and Kai. Count the rows with at least two readers standing between Jo and Kai.",
  gap,start(2,7,2),2400,"Count the pairs for each possible gap without overlap.",
  "Gaps of 2, 3, 4 and 5 people give 4, 3, 2 and 1 possible place pairs. Their sum is 10.",
  "Each pair gives two orders and ~5!~ ways to fill the remaining places. The result is ~10(2)(120)=2400~.");
ask("Fix the earlier person","Six different speakers take turns. Al speaks before Bea with exactly one speaker in between. How many schedules are possible?",
  gap,start(1,6,1),96,"Once the two places are chosen the pair has just one order.",
  "The earlier place can be 1, 2, 3 or 4. The later place is fixed two places after it.",
  "There are ~4!~ orders for the other four speakers. The total is ~4(24)=96~.");

section("Relative order and blocks",undefined,12,[21,22,24,26],
  "For three named members of a row, ignore all other names and read their order. Each choice of their three positions allows all six orders. The six orders therefore occur equally often. If the trio must also be consecutive, treat it as one unit and allow only the permitted internal orders.",
  ["Two ways to be first","Five people include A, B and C. A must be earlier than both B and C. The acceptable relative orders are ABC and ACB. With gaps allowed the count is ~5!(2/6)=40~. If the three must also be together the count becomes ~3!(2)=12~."]);
ask("One precedence rule","Six distinct talks include A, B and C. A must be earlier than B. How many programmes are possible if C may appear anywhere?",
  order,start(0,6,0),360,"Pair every programme with the one obtained by swapping A and B.",
  "The swap pairs each programme with A earlier and exactly one with B earlier. No programme is paired with itself.",
  "Exactly half of all ~6!~ programmes qualify, giving ~720/2=360~.");
ask("Earlier than two others","Six different talks include A, B and C. A must be earlier than both B and C. Find the number of programmes with gaps allowed.",
  order,start(1,6,1),240,"Write down all acceptable orders after ignoring the other three talks.",
  "Among the six possible relative orders, ABC and ACB qualify. Each represents ~6!/6=120~ programmes.",
  "The count is ~2(120)=240~. The events that A precedes B and that A precedes C are dependent.");
ask("Fix the order of three","A row of six distinct flags includes A, B and C. They must appear in the order A, then B, then C, with other flags allowed in between. How many rows are possible?",
  order,start(0,6,2),120,"Exactly one of the six orders of these three is permitted.",
  "Each choice of three positions for the named flags allows the same six orders before imposing the rule.",
  "Keep only ABC. This leaves ~6!/3!=120~ rows, including rows with other flags between them.");
ask("Now require a block","In a row of six distinct flags, A, B and C must be consecutive, with A the first of the three. Count the rows.",
  order,start(0,6,4),48,"Count the trio as one object alongside three other flags.",
  "There are four units to arrange, giving ~4!=24~ orders.",
  "The block can be ABC or ACB. Its two internal choices give ~24(2)=48~ rows.");
ask("Exclude a single tight block","Seven different people include A, B and C. Their relative order must be ABC, but they must not all occupy three consecutive places. Count the rows.",
  order,start(0,7,2),720,"Remove only the rows in which all three are together.",
  "With the relative order fixed, there are ~7!/6=840~ rows. A consecutive ABC block and four others give ~5!=120~ rows.",
  "Subtract to obtain ~840-120=720~. A row in which only A and B are adjacent can still be valid.");
ask("Use both ends","Seven distinct portraits include A, B and C. A and B occupy the two ends and C must be somewhere after A and before B, reading left to right. How many displays are possible?",
  gap,start(5,7,1),120,"The middle five places include C automatically.",
  "The order condition forces A at the left end and B at the right. The five middle portraits include C.",
  "Every middle arrangement now qualifies. The total is ~5!=120~ with no extra choice of an end.");
ask("Two independent order rules","Eight distinct talks include A, B, C and D. A must precede B and C must precede D. How many programmes are possible?",
  order,start(0,8,0),10080,"Use swaps involving two disjoint pairs.",
  "For each programme, independently swapping A with B and C with D forms a group of four programmes. Exactly one has both required orders.",
  "The equal groups give ~8!/4=40320/4=10080~. This argument relies on the two pairs having no shared member.");

section("Combine the restrictions",undefined,7,[28,29,30],
  "Decide which choices are most restricted. Choose those first, then count what remains. Check that every finished row belongs to exactly one case and that an order factor has not already been fixed by a condition.",
  ["A fixed start and a free pair","Six different talks include A, B and C. A opens and B and C must follow one another somewhere in the remaining five places. Combining B and C gives four units there. Either internal order is allowed, giving ~4!(2)=48~ programmes."]);
ask("A longer even number","Use each digit at most once from 0 to 5. How many five-digit even numbers are possible?",
  ends,start(5,6,1),312,"Count the valid end pairs before filling three middle places.",
  "A final zero allows five first digits. A final 2 or 4 allows four each. There are ~5+2(4)=13~ end pairs.",
  "For each pair the middle has ~4(3)(2)=24~ fillings. There are ~13(24)=312~ numbers.");
ask("A minimum gap in one direction","Seven different swimmers queue for a check. Ana must stand earlier than Ben with at least two swimmers in between. Count the queues.",
  gap,start(2,7,3),1200,"Count each pair of positions only once and fix the direction.",
  "The possible position differences are 3, 4, 5 and 6. The earlier positions give ~4+3+2+1=10~ pairs.",
  "Ana must be in the earlier position. There is just one order per pair and ~5!~ ways to fill the other places. The count is 1200.");
ask("A block after A","Six distinct talks include A, B and C. B and C must be consecutive in either order, with A earlier than both. How many programmes are possible?",
  order,start(1,6,6),120,"Treat the BC pair as one unit and compare that unit with A.",
  "There are five units. Of the ~5!~ orders, half put A before the pair. This gives 60 orders of units.",
  "The pair may be BC or CB. Restore these two possibilities to get ~60(2)=120~ programmes.");

export const s1DistinctArrangementsDeck=assemble(advancedLessons.find(l=>l.id==="s1DistinctArrangements")!,groups,cards,{model:ends,seed:start(4,6,1)},{
  hook:"Why can an even number ending in zero have more possible first digits than one ending in 2?",
  objective:"Count distinct arrangements by stages and cases, using factorials, end positions, gaps and relative order.",
  success:"I can justify each factor, explain which cases are disjoint and check that each permitted row occurs once.",
  codes:"9709 S1 · 5.2 Permutations and combinations · Distinct objects",
  homework:"Count four-digit odd numbers from 0 to 6 without repeated digits. Count rows of eight distinct people with exactly three between two named people. For seven distinct talks count programmes with A before B and C, first with gaps allowed and then with the three together.",
  examples,notes:[
    ["Stages","Multiply choices with equal continuation counts. Add disjoint cases."],
    ["Positions","Use ~{}^nP_r=n!/(n-r)!~ for ordered choices without replacement."],
    ["Digits","Separate a final zero before counting non-zero first digits."],
    ["Distance","Exactly g people between two places gives a difference of ~g+1~."],
    ["Relative order","Fixing the order of three keeps one row in six. Consecutive places add a restriction."]
  ]
});
