import {advancedLessons} from "./public-advanced-lessons";
import type {S1RepeatedObjectsModel} from "./public-s1-repeated-objects-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1RepeatedObjectsModel>();
const visible="s1VisibleRows",table="s1PairTable",gaps="s1SeparateGaps",runs="s1CounterRuns",shared="s1JoinedEvents";
const start=(...v:number[])=>[...v,0];


section("Count visible patterns",undefined,10,[1,2,4],
  "A visible pattern records the symbols in order. Temporarily label equal copies to count all ~n!~ arrangements, then divide by the number of labellings of each visible pattern. For groups of a and b identical symbols this gives ~n!/(a!b!)~. When an end is fixed, remove the tile used there before applying the rule.",
  ["A four-tile strip","The tiles P, P, Q, Q have ~4!~ labelled arrangements. Each visible strip has ~2!2!=4~ labellings, giving six strips. Fixing a P on the left leaves P, Q, Q and gives ~3!/2!=3~ strips."]);
ask("Hide the labels","A sign uses A, A, A, B, B, C, D once each. Equal letters look identical. How many different signs can appear in a single row?",
  visible,start(3,2,0),420,"How many swaps of temporary labels leave exactly the same sign?",
  "Seven labelled tiles have ~7!=5040~ orders. The three A labels can be reassigned in six ways and the two B labels in two.",
  "The 12 labellings per visible sign give ~5040/12=420~ signs.");
ask("Fix the opening letter","Arrange A, A, A, B, B, C, D with A first. Equal letters are identical. How many visible rows are possible?",
  visible,start(3,2,1),180,"Write the inventory after using one A.",
  "The six free positions receive A, A, B, B, C, D. The repeated counts are now 2 and 2.",
  "The number is ~6!/(2!2!)=180~. Choosing which A starts the row would count a single sign several times.");
ask("Reserve both ends","Arrange A, A, A, B, B, C, D with A at both ends. Equal letters are identical. How many rows remain?",
  visible,start(3,2,2),60,"Only one A remains for the middle.",
  "Removing the two fixed tiles leaves A, B, B, C, D for five places.",
  "Only B repeats in the middle. The count is ~5!/2!=60~.");
ask("Either orientation","Use A, A, A, B, B, C, D. Equal tiles are identical. The ends must contain one A and one B in either order. Count the visible rows.",
  visible,start(3,2,3),120,"Start by fixing A on the left and B on the right.",
  "The free tiles are A, A, B, C, D, giving ~5!/2!=60~ patterns for the chosen orientation.",
  "Reversing the end choices gives another 60 patterns. The end letters distinguish the two cases, so the count is 120.");
ask("Find the overcount factor","A display uses four identical A tiles, three identical B tiles and the two single tiles C and D. How many temporarily labelled orders give any one visible display?",
  visible,start(4,3,0),144,"Count label assignments while holding all visible letters still.",
  "The four A positions receive their labels in ~4!~ ways and the three B positions in ~3!~ ways.",
  "The assignments combine independently, giving ~4!3!=24(6)=144~ labellings. There is only one way to label C and D.");

section("Separate the pair events",undefined,11,[6,7,9,10],
  "Two named tiles together form a block. Equal members give one internal order. Two distinct members give two if either order is allowed. For two events X and Y, count the four cases neither, X alone, Y alone and both. The sum of the two event counts includes the overlap twice.",
  ["At least one joined pair","A row contains P, P, Q, Q and X. Joining the Ps gives ~4!/2!=12~ rows. Joining the Qs also gives 12. Joining both gives ~3!=6~. The number with at least one joined pair is ~12+12-6=18~."]);
ask("Join the As","Arrange A, A, B, B, X, Y with the two As adjacent. Equal letters are identical. How many visible rows qualify, whether or not the Bs touch?",
  table,start(6,2,0),60,"Count the AA block alongside B, B, X, Y.",
  "There are five units and the two Bs remain identical.",
  "The single internal order of AA gives ~5!/2!=60~ rows. This includes rows with both pairs joined.");
ask("Join just one type","Arrange A, A, B, B, X, Y. Equal letters are identical. Exactly one of the pairs AA and BB must be adjacent. How many rows qualify?",
  table,start(5,2,0),72,"Subtract the overlap separately from each single event.",
  "AA together gives 60 rows and BB together gives 60. Both together give ~4!=24~ rows of the units AA, BB, X, Y.",
  "The two disjoint cases give ~(60-24)+(60-24)=72~ rows.");
ask("Keep both pairs apart","Use the identical pairs AA, BB and the distinct single tiles X, Y. Count visible rows with no equal neighbours.",
  table,start(0,2,0),84,"Subtract the union of the two forbidden events.",
  "There are ~6!/(2!2!)=180~ rows. Each joined event has 60 rows and their overlap has 24.",
  "The union has ~60+60-24=96~ rows. Removing these leaves ~180-96=84~.");
ask("Mix a distinct pair with an equal pair","Arrange A, C, B, B, X, Y with A and C next to each other in either order and the two identical Bs apart. How many rows are possible?",
  table,start(1,2,1),72,"Keep the internal factor for AC when counting the overlap too.",
  "Joining A and C gives ~2(5!)/2!=120~ rows because the Bs are equal.",
  "Of these, ~2(4!)=48~ have the Bs joined as well. The required count is ~120-48=72~.");
ask("Two separate named pairs","Seven distinct people include A, B, C and D. Exactly one of the pairs A with C and B with D must be adjacent, in either order. Count the lines.",
  table,start(5,3,2),1920,"The two pairs do not share a person.",
  "Joining a specified pair gives ~2(6!)=1440~ lines. Both pairs joined give ~2^2(5!)=480~ lines.",
  "There are ~1440-480=960~ lines for each choice of the sole joined pair. Their sum is 1920.");

section("Select gaps without collisions",undefined,10,[11,12,13,15],
  "Arrange the k distinct ordinary pieces first. They create ~k+1~ gaps, including one at each end. Choose one gap for each special counter if no two may touch. Write ~\\binom{g}{r}~ for the number of ways to choose r different gaps from g. Only internal gaps are available when both ends must be ordinary.",
  ["Two blank cards","Three distinct pictures can be ordered in ~3!=6~ ways. They leave four gaps. Two identical blank cards can occupy ~\\binom42=6~ pairs of gaps without touching. The total is ~6(6)=36~."]);
ask("Place two separators","A row contains four different photographs and two identical blank cards. No blank cards may touch. Count the rows.",
  gaps,start(2,4,0),240,"Draw the row of photographs first, with a space before the first and after the last.",
  "The photographs have ~4!=24~ orders. Each creates five possible gaps.",
  "Choose two gaps in ~\\binom52=10~ ways. The blanks are identical, so the count is ~24(10)=240~.");
ask("Close both ends","Four distinct photographs and two identical blank cards form a row. Both ends must be photographs and the blanks must be separated. Count the rows.",
  gaps,start(2,4,1),72,"Remove the two external gaps.",
  "Each of the 24 orders of the photographs gives three internal gaps.",
  "There are ~\\binom32=3~ choices of two different gaps, giving ~24(3)=72~.");
ask("Give the counters names","Four distinct prizes are displayed with three special counters, no two counters adjacent. Give the count when all counters are identical and then when they are marked X, Y and Z.",
  gaps,start(3,4,3),[240,1440],"Choose a gap set, then decide whether counter order changes the display.",
  "There are ~4!\\binom53=24(10)=240~ rows with identical counters.",
  "The three marked counters can be placed in each set of gaps in ~3!=6~ orders. This gives ~240(6)=1440~ rows.","ordered");
ask("Block only the first gap","Five different books and three identical dividers are arranged in a line. No dividers may touch and the leftmost object must be a book. How many rows are possible?",
  gaps,start(3,5,2),1200,"The right end is still available for a divider.",
  "There are ~5!=120~ arrangements of books. Closing the leftmost of six gaps leaves five.",
  "Three gaps can be chosen in ~\\binom53=10~ ways, giving ~120(10)=1200~ rows.");
ask("Test capacity first","Three distinct pictures and four identical markers make a row. Markers must not touch. Give the count with unrestricted ends and then the count with pictures required at both ends.",
  gaps,start(4,3,0),[6,0],"How many gaps are available in each version?",
  "The three pictures give four gaps. With unrestricted ends every gap is used, giving just ~3!=6~ rows.",
  "Only two internal gaps remain when both ends must be pictures. Four separated markers cannot fit, giving 0.","ordered");

section("Distinguish a pair from a triple",undefined,10,[16,17,18],
  "A run is a maximal uninterrupted group of identical counters. Each occupied gap contains one run. Three counters in two gaps give run lengths 2 and 1 in either order. A triple contains two touching pairs, so it fails a condition of exactly one touching pair. With m counters in r runs there are ~m-r~ touching pairs.",
  ["One pair and a single","Three different books and three identical dividers form a row with exactly one touching pair of dividers. Arrange the books in six ways. Choose the gap for the double in four ways and a different gap for the single in three ways. This gives ~6(4)(3)=72~."]);
ask("Exactly one adjacent pair","Four distinct picture cards and three identical red counters form a row. There must be exactly one pair of consecutive reds, with the third red separate. Count the rows.",
  runs,start(2,4,0),480,"The gap for the pair and the gap for the single have different roles.",
  "The four cards give ~4!=24~ orders and five gaps. Choose one of five for the pair and one of the remaining four for the single.",
  "The result is ~24(5)(4)=480~. A run of three would use just one gap and is excluded.");
ask("Check the partition","A line contains four distinct cards and three identical reds. Give the numbers of lines with exactly one, two and three red runs, in that order.",
  runs,start(1,4,0),[120,480,240],"Every possible row has one of these three run counts.",
  "A triple has five gap choices, giving ~24(5)=120~. A pair and a single have ~5(4)~ gap assignments, giving 480.",
  "Three singles occupy ~\\binom53=10~ gap sets, giving 240. The total ~120+480+240=840~ agrees with ~7!/3!~.","ordered");
ask("Four counters and one pair","Four distinct cards and four identical reds are arranged in a row. Exactly one pair of reds must touch. The two other reds must each be isolated. Count the rows.",
  runs,start(3,4,2),720,"Use three occupied gaps and decide which gets the double.",
  "The cards have 24 orders. Three of the five gaps are occupied in ~\\binom53=10~ ways.",
  "One of the three selected gaps receives the double, the others a single each. The count is ~24(10)(3)=720~.");
ask("Two runs are not always two pairs","Five distinct tiles and four identical reds form a row. Give the number of rows with exactly two red runs, followed by the number with exactly two red runs of length two.",
  runs,start(2,5,2),[5400,1800],"List the possible run lengths from left to right.",
  "The tiles and the two occupied gaps can be chosen in ~5!\\binom62=120(15)=1800~ ways.",
  "The length patterns are (1, 3), (2, 2) and (3, 1). All three give 5400 rows, while just (2, 2) gives 1800.","ordered");
ask("Keep the outer cards visible","Five distinct cards and three identical reds make a row. Both ends must be cards. Exactly one red pair touches and the other red is isolated. Count the rows.",
  runs,start(2,5,1),1440,"Use two different internal gaps and assign their roles.",
  "Each of ~5!=120~ card orders has four internal gaps.",
  "Choose one gap for the pair and a different one for the single. There are ~120(4)(3)=1440~ rows.");

section("Pairs with a shared member",undefined,12,[21,22,24,26],
  "When two pair conditions share a member, draw the overlap before using a block. If B must touch both A and C, the only consecutive triples are ABC and CBA. If AB and BC must each appear in the stated order, only ABC remains. A requirement for AB and CB together would give B two immediate predecessors, which is impossible.",
  ["One person in the middle","Five people include A, B and C. For B to stand next to both A and C, join ABC or CBA as a block. With the other two people there are three units. This gives ~2(3!)=12~ arrangements."]);
ask("Find the shared block","Six different singers include A, B and C. B must stand next to both A and C. How many lines are possible?",
  shared,start(2,6,0),48,"B needs a neighbour on each side.",
  "The shared block must be ABC or CBA. There are two internal orders.",
  "Treat this triple and the three other singers as four units. The count is ~2(4!)=48~.");
ask("Allow either neighbour","Six distinct singers include A, B and C. B must stand beside at least one of A and C. How many lines are possible?",
  shared,start(3,6,0),432,"The rows with both neighbours are counted twice when the two individual counts are added.",
  "B beside A gives ~2(5!)=240~ lines and B beside C gives 240. Both together give ~2(4!)=48~.",
  "Leave one copy of the common rows by subtracting 48 once. The count is ~240+240-48=432~.");
ask("Require just one neighbour","Six distinct singers include A, B and C. B must have exactly one of A and C as a neighbour. Count the lines.",
  shared,start(1,6,0),384,"Each individual event includes the common lines.",
  "Each adjacency event has ~2(5!)=240~ lines. Both occur in ~2(4!)=48~ lines.",
  "Remove the overlap from each count. There are ~2(240-48)=384~ valid lines.");
ask("Forbid both neighbours","Six different singers include A, B and C. B must not be beside A or C. How many rows qualify?",
  shared,start(0,6,0),288,"Take the complement of at least one named neighbour.",
  "All rows number ~6!=720~. A beside B or B beside C accounts for ~2(240)-48=432~ rows.",
  "Subtracting from 720 gives ~720-432=288~ rows.");
ask("Order both pairs","A row of six distinct cards includes A, B and C. Count the rows containing AB or BC or both, where each pair must be adjacent in the written order.",
  shared,start(3,6,1),216,"Each directed block admits a single internal order.",
  "The block AB gives ~5!=120~ rows and BC also gives 120. Both occur precisely in the block ABC, giving ~4!=24~ rows.",
  "The inclusive total is ~120+120-24=216~.");
ask("Competing predecessors","A row of six different cards includes A, B and C. Count the rows containing the adjacent sequence AB or the adjacent sequence CB in the written order.",
  shared,start(3,6,2),240,"Consider whether B could have both immediate predecessors.",
  "The block AB has ~5!=120~ placements with the other cards. The same count holds for CB.",
  "B has only one place directly before it. The overlap is empty, giving ~120+120=240~.");
ask("Compare two overlaps","Seven different people include A, B, C and D. First count rows with A adjacent to B and C adjacent to D. Then count rows with A adjacent to B and B adjacent to C. Give both counts in order.",
  shared,start(2,7,0),[480,240],"Decide whether the two pairs can be treated as independent blocks.",
  "The disjoint pairs give two blocks and three others. Both blocks can reverse, giving ~2^2(5!)=480~.",
  "The shared pairs give a single triple ABC or CBA and four others, giving ~2(5!)=240~.","ordered");

section("Audit the count",undefined,7,[28,29,30],
  "Name what is visible, remove fixed objects, then choose blocks or gaps. Check end restrictions and whether the word exactly excludes shared cases. As a final test, add the disjoint categories and compare their total with the unrestricted count.",
  ["All gaps accounted for","Two distinct books and two identical markers form ~4!/2!=12~ rows. The markers together give ~3!=6~ rows. The markers apart give ~2!\\binom32=6~. The categories add back to 12."]);
ask("Two fixed tiles and two repeated groups","A row uses four identical As, two identical Bs and the single tiles C and D. Both ends must be A. Give the number of visible rows.",
  visible,start(4,2,2),180,"Remove two A tiles before counting free labels.",
  "Six free places receive A, A, B, B, C, D. Labelling them would give 720 orders.",
  "The two repeated groups give four labellings per pattern. The count is ~720/(2!2!)=180~.");
ask("A double inside the row","Four distinct cards and three identical markers form a row. Both ends are cards. There must be one double marker run and one isolated marker. How many rows qualify?",
  runs,start(2,4,1),144,"The two chosen internal gaps have different jobs.",
  "The four cards have 24 orders and three internal gaps. Select the double gap in three ways.",
  "Two choices remain for the single. There are ~24(3)(2)=144~ rows.");
ask("Exactly one overlap event","Seven distinct people include A, B and C. B must be next to exactly one of A and C. Count the possible lines.",
  shared,start(1,7,0),2400,"Remove both copies of the common overlap.",
  "A specified adjacency gives ~2(6!)=1440~ lines. The two possible shared triples give ~2(5!)=240~ lines.",
  "There are ~1440-240=1200~ lines with A alone as the named neighbour and 1200 with C alone. The answer is 2400.");

export const s1RepeatedObjectsDeck=assemble(advancedLessons.find(l=>l.id==="s1RepeatedObjects")!,groups,cards,{model:runs,seed:start(2,4,0)},{
  hook:"When three identical counters touch in a row, have you made one adjacent pair or two?",
  objective:"Count visible arrangements with repetitions, choose gaps, control run lengths and account for overlapping blocks.",
  success:"I can identify the correct labelling factor, place a double and a single in different gaps and count an overlap exactly once.",
  codes:"9709 S1 · 5.2 Permutations and combinations · Repeated objects",
  homework:"Arrange three identical As, two identical Bs and one C with B first. Count rows of six different books and three identical markers with no two markers touching and books at both ends. For eight different people including A, B and C count lines in which B touches exactly one of A and C.",
  examples,notes:[
    ["Visible rows","Remove fixed positions before dividing by the remaining multiplicity factorials."],
    ["Pair blocks","A block of equal symbols cannot be reversed to give a new pattern."],
    ["Gaps","There are ~k+1~ gaps around k ordered pieces and ~k-1~ internal gaps."],
    ["Runs","A run of length m contains ~m-1~ touching pairs."],
    ["Overlap","To count exactly one of two events, remove their overlap from each."]
  ]
});
