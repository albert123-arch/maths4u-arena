import {additionalLessons} from "./public-additional-lessons";
import type {AmCountOrderModel} from "./public-am-count-order-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCountOrderModel>();
const swap="amSwapTest",row="amRowStarters",grid="amPairGrid",team="amTeamList",roles="amRoleCount";
const start=(...v:number[])=>[...v,0];

section("What does the record keep?",undefined,9,[1,3,4],
  "A permutation records an order or assigns different positions. A combination records which members belong to a group. Imagine exchanging two different members. If that changes the required outcome, order matters. If every rearrangement gives the same outcome, count the group once. In this lesson all objects are distinct and each can be used only once.",
  ["One concert, two records","Iris, Leo and Min play at a concert. Swapping Iris and Leo changes the running order, so a programme needs a permutation. The list of performers stays the same, so recording who played needs just one combination."]);
ask("A podium photograph","Three finalists receive gold, silver and bronze. The record gives the name beside each medal. Which type of outcome is recorded?",swap,start(3,1,0),"Permutation",
  "Exchange gold and silver. Check the names beside the medals.","The same finalists remain, but the winner changes when the first two names are exchanged.",
  "The three positions have different meanings. The result is a permutation.",
  ["Combination","Permutation"]);
ask("Equal access passes","Four students each receive the same access rights. Only their names are stored, with no issue times. A clerk enters the names in reverse order. What changes?",swap,start(4,0,1),"Only the entry order",
  "Check whether reversing the list changes anyone's access.","All four students still receive identical rights. No position in the list has a special role.",
  "The entry order changes, while the selected group stays the same. This is a combination.",
  ["The group of recipients","Only the entry order","Both the group and the rights"]);
ask("Which records need positions?","Three distinct images are available. Select every record for which exchanging two of the recorded images produces a different outcome.",swap,start(3,1,2),"A left, centre and right display|A first, second and third ranking",
  "Try exchanging the first and last images in each situation.","In a display the images occupy named positions. In a ranking each image has a place. A swap changes both kinds of record.",
  "An unordered archive and a list of approved images contain the same members after any rearrangement.",
  ["A left, centre and right display","An unordered archive of the images","A first, second and third ranking","A list recording only which images are approved"]);
ask("Two log entries","Two visits to stations are logged as ABC and BAC. How many distinct sets of stations and how many distinct routes do these two entries represent? Give the counts in that order.",swap,start(3,1,0),[1,2],
  "Compare membership first. Then compare the first stop.","The station sets both contain A, B and C, giving just one set.",
  "The routes start at different stations. Hence the two logs give two distinct routes.","ordered");
ask("A printed list can be misleading","A fixed team of five is printed alphabetically. Each member tries entering the same five names in a different order. How many different final alphabetical lists can appear?",swap,start(5,0,2),1,
  "The printing rule determines the order once the members are known.","Every entry contains the same five different people. Sorting always puts the same name first, and so on.",
  "All the entries give one alphabetical list. A different team would require at least one different person.");

section("Build line-ups systematically",undefined,10,[6,7,8,9],
  "Fix one starter. Arrange the remaining cards, then repeat for each possible starter. Rows in different starter lists cannot overlap. The number of choices drops by one whenever a position is filled. Multiply the choices to count complete rows. The shorthand ~n!~ means the product from n down to 1.",
  ["Three speakers in a line","With A first, the two rows are ABC and ACB. With B first they are BAC and BCA. With C first they are CAB and CBA. There are ~3\\times2\\times1=6~ permutations. They all use one group of speakers."]);
ask("Complete one starter list","The three distinct cards A, B and C are placed in a row. Select every valid row starting with B and using all three cards once.",row,start(3,1),"BAC|BCA",
  "Fix B first. List the two possible orders of the remaining cards.","After B, either A or C goes next. The last position is then forced.",
  "The two rows are BAC and BCA. ABC starts with A, and BCB uses B twice.",
  ["BAC","ABC","BCB","BCA"]);
ask("From three to four cards","Arrange four different cards in a row. How many rows start with A? How many rows are there altogether? Enter the counts in order.",row,start(4,0),[6,24],
  "Count the orders of the remaining three cards, then vary the starter.","With A fixed first, the remaining cards have ~3\\times2\\times1=6~ orders.",
  "There are four possible starters with six rows each. The total is ~4\\times6=24~.","ordered");
ask("Find the missing row","A list of rows starting with C reads CABD, CADB, CBAD, CBDA and CDAB. Which row using A, B, C and D once is missing?",row,start(4,2),"CDBA",
  "Group the rows by the second letter. Each possible second letter should occur twice.","CA and CB each appear twice. CD appears only in CDAB.",
  "After CD the remaining letters A and B can also be BA. The missing row is CDBA.",
  ["CBDA","CDBA","DCBA","CDAD"]);
ask("Connect five positions to factorials","Five different lanterns are displayed in a straight row. Give the value of ~4!~ for any fixed first lantern, then the value of ~5!~ for all rows.",row,start(5,0),[24,120],
  "Factorial notation abbreviates successive choices without replacement.","Fixing the first lantern leaves ~4!=4\\times3\\times2\\times1=24~ orders.",
  "Any of the five lanterns may come first. Thus ~5!=5\\times24=120~.","ordered");
ask("Audit a fixed opening","Five distinct scenes can be shown in any order except that scene B must open. An editor counted all 120 rows. Enter the number of valid rows, then the number to remove.",row,start(5,1),[24,96],
  "Only one starter list is allowed.","With B first there are ~4!=24~ valid rows. The other four starter lists each have 24 rows.",
  "Remove ~120-24=96~ rows. The 24 remaining rows all open with B.","ordered");

section("Read both halves of a pair grid",undefined,10,[11,12,14],
  "Write the first choice on a row and the second on a column. The diagonal repeats a person, so exclude it. If the positions mean different things, keep both AB and BA. If only membership matters, one triangle contains every pair once. Reflect across the diagonal to see the duplicate.",
  ["Four science stations","There are ~4\\times3=12~ possible journeys from one station to a different station. A cable with no direction between two stations represents the same link in reverse, giving ~12/2=6~ possible links."]);
ask("Sender and receiver","Five radio operators are available. One sends and a different one receives. How many assignments are possible?",grid,start(5,1,1),20,
  "A message from A to C has a different sender from one going from C to A.","Choose one of five senders. Each has four possible receivers.",
  "Both directions count, so the number is ~5\\times4=20~.");
ask("One link for both directions","Five research cabins are labelled A to E. A path connects two different cabins and works in either direction. How many different pairs of endpoints are possible?",grid,start(5,0,1),10,
  "Compare AC with CA. Do they describe different paths?","There are ~5\\times4=20~ ordered endpoint records. Each actual pair appears twice.",
  "Retain one record from each reflected pair. There are ~20/2=10~ possible paths.");
ask("Explain two kinds of removal","A complete six-by-six grid lists two-letter entries from six distinct letters. To count unordered pairs of different letters, how many diagonal entries must be removed, then how many additional mirror copies?",grid,start(6,0,3),[6,15],
  "First exclude equal letters. Pair up the surviving entries with their reversals.","There are six diagonal cells. Removing these from 36 leaves 30 entries with distinct letters.",
  "They form 15 mirror pairs. Removing one from each pair removes 15 additional entries and leaves 15 unordered pairs.","ordered");
ask("Compare opponents and venues","Eight teams play each other. Count the possible matchups if only the two opponents matter. Then count the fixtures if one team must be named as the host. Give the two counts in order.",grid,start(8,0,4),[28,56],
  "A change of host matters for a fixture. Check how many host choices each matchup has.","There are ~8\\times7=56~ choices of host followed by visitor. Each matchup occurs with two hosts.",
  "There are ~56/2=28~ matchups and 56 fixtures when the host is specified.","ordered");
ask("Recover the number of stations","A network can have 21 different two-way links, one for every pair of distinct stations. How many stations are there?",grid,start(6,0,2),7,
  "Double the link count. Look for a product of consecutive integers. Try changing the grid size.","Counting each direction gives ~2\\times21=42~. If there are n stations, this equals ~n(n-1)~.",
  "Since ~7\\times6=42~, there are seven stations. Check ~42/2=21~.");

section("List groups without duplicates",undefined,12,[16,17,19,20],
  "List the members of a group alphabetically so that the same group cannot appear in two different orders. A second way to identify a group is to record exactly who is left out. Every chosen group has one omitted group, and every omitted group determines one chosen group. Compare the counts for complementary sizes.",
  ["Choose three from four","With A, B, C and D available, the groups of three are ABC, ABD, ACD and BCD. They omit D, C, B and A respectively. There are four choices because deciding which one to leave out determines the entire group."]);
ask("Complete a list of teams","From A, B, C and D a student lists AB, AC, AD, BC and CD as pairs. Which option adds the missing group?",team,start(4,2),"BD",
  "Write the smaller letter first. Check the pairs that start with B.","A has been matched with B, C and D. B should then be matched with C and D. C still needs D.",
  "BD is missing. BA and CB are reversals of existing pairs, and DD repeats a member.",
  ["CB","BD","BA","DD"]);
ask("Survey every non-empty size","Four distinct badges are available. Enter the number of selections of size 1, size 2, size 3 and size 4, in that order. The display order is irrelevant.",team,start(4,1),[4,6,4,1],
  "For pairs, count alphabetical lists. For triples, identify the omitted badge.","There are four single badges. The pair list has ~3+2+1=6~ entries, grouped by first letter.",
  "Each triple omits one badge, giving four triples. Selecting all four is possible in one way. The counts are ~4,6,4,1~.","ordered");
ask("Check the ends of the list","A display can use any selection of five distinct samples, including no samples. How many selections have size 0, size 1 and size 5? Give the counts in order.",team,start(5,0),[1,5,1],
  "One empty display is an allowed result. Count displays, not objects on them.","Leaving every sample out gives one empty selection. Choosing one sample gives five possibilities.",
  "Taking all five gives one complete selection. Hence the counts are ~1,5,1~.","ordered");
ask("Go from four to five","Five volunteers are available. With no positions assigned, how many groups have sizes 2, 3, 4 and 5 respectively?",team,start(5,2),[10,10,5,1],
  "Each group of three can be labelled by the pair who stay out.","The pairs number ~4+3+2+1=10~. Leaving a pair out also gives ten groups of three.",
  "A group of four omits one of five people. There is one group of five. The four counts are ~10,10,5,1~.","ordered");
ask("Separate two cases","From six students, three are chosen as representatives with equal roles. Enter how many groups include A, how many omit A, then the total.",team,start(6,3),[10,10,20],
  "If A is present, choose two of the other five. If A is absent, choose three of the other five.","With A included there are ~5\\times4/2=10~ choices of partners. With A excluded there are ten triples because each omits a pair from the other five.",
  "The cases do not overlap and cover all groups. Their total is ~10+10=20~.","ordered");
ask("Use the list left behind","Six different tools are available. A technician packs four into one kit, with no assigned slots. How many possible kits are there?",team,start(6,4),15,
  "Try labelling each kit by the two tools left on the bench.","Omitting two tools gives ~6\\times5/2=15~ possible omitted pairs.",
  "Every omitted pair determines exactly one four-tool kit. There are 15 kits.");

section("Separate job assignments from membership",undefined,12,[22,23,25,26],
  "For distinct jobs, multiply the choices as each job is filled. For a team of r people with equal roles, the same people can appear in many orders. To count each team once, divide the ordered count by the number of ways to put just those r people in a row. Explain why each team has the same number of copies.",
  ["Four people, three cards","Three cards say camera, sound and lights. Assigning them to three different people from four gives ~4\\times3\\times2=24~ records. If the record only lists the crew, the same three people occur in ~3!=6~ orders. The number of crews is ~24/6=4~, matching the four possible omissions."]);
ask("Choose three named roles","A team of five needs a chair, a timekeeper and a reporter, all different people. How many assignments can be made?",roles,start(5,3,1),60,
  "The word ‘choose’ alone cannot tell you which method to use. Exchange the chair and reporter.","There are five possible chairs. Four people remain for timekeeper, and three for reporter.",
  "Each assignment records distinct jobs. There are ~5\\times4\\times3=60~ assignments.");
ask("Remove the job labels","Five candidates are available for three identical committee places. A list of ordered triples contains 60 entries. Give the number of copies of each committee, then the number of committees.",roles,start(5,3,0),[6,10],
  "Fix three names. Count how many times those names occur together in a full list of orders.","Three names can be written in ~3\\times2\\times1=6~ orders. Each committee therefore occurs six times.",
  "The count is ~60/6=10~ committees. Dividing by three would still count each committee twice.","ordered");
ask("Diagnose a faulty division","A curator chooses three distinct prints from six for an unordered loan. Which expression counts the possible loans?",roles,start(6,3,0),"~(6\\times5\\times4)/6~",
  "Count how many ways the same three prints can be reordered.","The ordered list has ~6\\times5\\times4=120~ entries. Each group occurs ~3!=6~ times.",
  "Divide by 6 to obtain 20 loans. Dividing by 3 only accounts for the choice of first print.",
  ["~6\\times5\\times4~","~(6\\times5\\times4)/3~","~(6\\times5\\times4)/6~","~6+5+4~"]);
ask("A larger team","Seven singers are available. Four are selected to sing together with no individual parts assigned. How many different groups can perform?",roles,start(7,4,0),35,
  "Count how many ways a fixed group of four could appear in a list of ordered names.","The ordered records number ~7\\times6\\times5\\times4=840~. Each singing group has ~4!=24~ orders.",
  "All 24 orders describe the same group. There are ~840/24=35~ groups.");
ask("A programme with time slots","Eight distinct short films are available. Four different films will be shown in four consecutive time slots. How many different programmes are possible?",roles,start(8,4,1),1680,
  "Check whether the audience sees the same programme if the first and last films exchange places.","The four slots have 8, 7, 6 and 5 choices in succession. Each change of running order produces a different programme.",
  "The count is ~8\\times7\\times6\\times5=1680~. Dividing by 24 would erase the time slots.");
ask("Award equal prizes","Nine different entries compete for three equal awards, at most one award per entry. Give the number of different sets of winners.",roles,start(9,3,0),84,
  "Check whether the order in which the winners are announced is part of the result.","A list recording the announcement order would give ~9\\times8\\times7=504~ possibilities.",
  "The same winners can be announced in six orders. The number of sets is ~504/6=84~.");

section("Exit check",undefined,7,[28,29,30],
  "State what a single outcome records. Test a swap, decide which repetitions of the record to merge and justify the count. Use a second method on a smaller case to check your reasoning.",
  ["A pair of book covers","Three covers A, B and C are on a shortlist. A first and second preference give AB, AC, BA, BC, CA and CB. If the designer simply keeps two covers, the complete outcomes are AB, AC and BC. The number falls from six to three."]);
ask("The collection is sorted automatically","A collector selects two of six distinct postcards. The app always sorts them by date, and all six dates differ. How many different final displays are possible?",grid,start(6,0,0),15,
  "Can the same chosen postcards appear in two final orders?","There are ~6\\times5=30~ ways to tap the postcards one after the other. The app puts the earlier postcard first every time.",
  "Both tap orders give the same display. Count ~30/2=15~ displays.");
ask("Design an itinerary","A guide selects three different stops from six as the start, middle and finish of a walk. The start and finish are distinct roles. How many itineraries are possible?",roles,start(6,3,1),120,
  "A walk in reverse begins somewhere else. Keep its order.","There are six choices of start, five choices for the middle and four choices of finish.",
  "The itinerary count is ~6\\times5\\times4=120~. Each row defines a route in the stated direction.");
ask("Correct the register","A club selects three equal delegates from eight members. Software saved 336 ordered triples. Enter the number of records per delegation, then the correct number of delegations.",roles,start(8,3,0),[6,56],
  "Fix one delegation and write every order of its three names.","The software counts ~8\\times7\\times6=336~ rows. A fixed group occurs in ~3\\times2\\times1=6~ orders.",
  "There are ~336/6=56~ delegations. Multiplying 56 by six recovers the original 336 records.","ordered");

export const amCountOrderDeck=assemble(additionalLessons[34],groups,cards,{model:swap,seed:start(3,1,0)},{
  hook:"A club records three names in six different orders. Has it chosen six teams, or just one?",
  objective:"Recognise when to use permutations or combinations by testing what a change of order does to an outcome.",
  success:"I can explain a swap, list distinct outcomes systematically and justify exactly how many records represent the same group.",
  codes:"0606 · 11.1 · Recognising permutations and combinations",
  homework:"Use cards A to E. List every pair in alphabetical order, then record the three cards left out beside each pair. How many pairs and triples are there? Separately, count possible first and second places in a race of seven runners with no ties. How would the answer change if two runners received equal awards?",
  examples,notes:[
    ["Test","Exchange two members. Would the requested record change?"],
    ["Permutation","Different positions, ranks or jobs distinguish the orders. Multiply the choices."],
    ["Combination","Record each membership list once. Sorting the names helps reveal duplicates."],
    ["Copies","Three distinct names have six orders. Four distinct names have 24 orders."],
    ["Complement","Choosing r from n determines exactly which ~n-r~ members are left out."]
  ]
});
