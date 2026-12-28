import {advancedLessons} from "./public-advanced-lessons";
import type {S1AllocationsModel} from "./public-s1-allocations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1AllocationsModel>();
const reserve="s1ReserveGroup",groupsLab="s1EqualGroups",anchor="s1AnchorTeam",seats="s1SeatPairs",spaces="s1EmptyPlaces";
const start=(...v:number[])=>[...v,0];


section("Name the destinations",undefined,9,[1,2,4],
  "For distinct people going into named groups, each person has a destination. Choose the first group, reduce the available pool and choose the next. If the group sizes are a, b and c, with total n, the count is ~\\binom na\\binom{n-a}b=n!/(a!b!c!)~. A reserve list without positions is one such group.",
  ["Two shifts and a reserve","From seven volunteers choose two for the morning and two for the afternoon. The other three are reserves. There are ~\\binom72\\binom52=21(10)=210~ allocations. The shifts have names so exchanging their members changes the result."]);
ask("Fill two desks","Eight different assistants are available. Choose three for the east desk and two for the west desk. Keep the rest in a single reserve pool. How many allocations are possible?",
  reserve,start(3,8,2),560,"Count members without ordering the people within a desk.",
  "The east group can be selected in ~\\binom83=56~ ways. Five assistants remain.",
  "The west pair has ~\\binom52=10~ choices, leaving the reserves fixed. The count is ~56(10)=560~.");
ask("Equal sizes with labels","Choose a morning crew of three and an evening crew of three from eight people. Nobody works twice. How many allocations are there?",
  reserve,start(3,8,3),560,"Changing the shifts of both crews changes the outcome.",
  "Choose the morning crew in ~\\binom83=56~ ways and the evening crew from the remaining five in ~\\binom53=10~ ways.",
  "The two reserves are forced. The count is 560. Equal crew sizes do not make the two shifts interchangeable.");
ask("Use the whole pool","Seven people are split between named desks East and West, with three at East and four at West. Count the allocations.",
  reserve,start(3,7,4),35,"After choosing East, everyone else goes to West.",
  "East has ~\\binom73=35~ possible sets of members.",
  "All four remaining people must serve at West. This gives ~35\\binom44=35~ allocations.");
ask("Three named rooms","Nine different students go to three named studios with exactly three students in each. Count the allocations without seating positions.",
  reserve,start(3,9,3),1680,"Choose for two studios and let the remaining people fill the third.",
  "The first studio has ~\\binom93=84~ choices. The second has ~\\binom63=20~.",
  "The third group is forced, so the count is ~84(20)=1680~. Each studio has a distinct identity.");
ask("Spot a spare factorial","Eight people supply an east pair and a west trio. Three others are unassigned. An organiser multiplies the count of assignments by ~3!~ for the unassigned people. By what factor is the resulting count too large?",
  reserve,start(2,8,3),6,"The reserve list has no ranked positions.",
  "Once the pair and trio are fixed, the reserve membership is determined.",
  "The same outcome has been counted in all ~3!=6~ reserve orders, so the overcount factor is 6.");

section("Remove only interchangeable labels",undefined,10,[6,7,8,10],
  "Imagine labelling the groups temporarily. When labels are removed, divide by the number of temporary labellings of each finished division. Equal-sized unnamed groups can exchange labels. Groups of different sizes are already identifiable by size. Apply a separate factorial to each set of interchangeable non-empty groups.",
  ["Two pairs and a single","Five distinct entries are divided into two unnamed pairs and one single. Labelling the pairs gives ~\\binom52\\binom32=30~. Only the two pairs exchange labels, giving ~30/2!=15~ divisions."]);
ask("Three pairs","Divide six different players into three unnamed pairs. Give the number when the pairs have three different labels and then the number after removing those labels.",
  groupsLab,start(2,2,2),[90,15],"How many ways can one partition into three pairs receive the three labels?",
  "With labels the count is ~\\binom62\\binom42=15(6)=90~.",
  "Each division has ~3!=6~ assignments of labels to its pairs. There are ~90/6=15~ unnamed divisions.","ordered");
ask("Two equal groups and a third","Divide seven different actors into two unnamed pairs and one trio. How many divisions are possible?",
  groupsLab,start(2,2,3),105,"Choose the trio first. Only the pair labels can be exchanged.",
  "The trio has ~\\binom73=35~ choices. From the four others, temporarily choose the first pair in six ways.",
  "The two pair labels are interchangeable, giving ~35(6)/2=105~ divisions. The trio cannot exchange places with a pair.");
ask("Three different sizes","Six readers are divided into unnamed groups of sizes 1, 2 and 3. Count the divisions.",
  groupsLab,start(1,2,3),60,"Identify the groups by their sizes.",
  "Choose the single reader in six ways, then choose the pair from the other five in ten ways. The trio is determined.",
  "Every division identifies its own single, pair and trio. The total is ~6(10)=60~ with no further division.");
ask("Erase three studio names","Nine students are divided into three unnamed study groups of three. A labelled allocation count is 1680. Find the number of different divisions.",
  groupsLab,start(3,3,3),280,"One allocation of labels is equivalent to all permutations of the three names.",
  "Every division has three distinct member sets, each of size three. The three labels can be assigned in ~3!=6~ ways.",
  "The unlabelled count is ~1680/6=280~.");
ask("One pair and two trios","Eight people are divided into an unnamed pair and two unnamed trios. Give the number of divisions.",
  groupsLab,start(2,3,3),280,"Select the pair, then split the six others into two equal teams.",
  "The pair has ~\\binom82=28~ choices. One temporary trio has ~\\binom63=20~ choices.",
  "Remove the two labels of the trios only. There are ~28(20)/2=280~ divisions.");

section("Identify a team by a person",undefined,10,[11,12,13,15],
  "For two unnamed equal teams, the team containing A is uniquely identified. Choose its other members and let the remaining people form the second team. No group label remains to remove. Membership conditions on B or C change the number of open places or the number of eligible people.",
  ["Two unnamed teams of three","Six people include Lee. Exactly one team contains Lee. Choose two teammates from the other five, giving ~\\binom52=10~ divisions. This agrees with ~\\binom63/2=10~."]);
ask("Start with A","Eight players including A are divided into two unnamed teams of four. Count the divisions by choosing A’s teammates.",
  anchor,start(0,4,0),35,"One of the two teams is already identified by A.",
  "Choose three of the remaining seven people to join A. This gives ~\\binom73=35~ choices.",
  "Each choice forces the other team. Dividing again by two would remove valid divisions.");
ask("A and B together","Eight distinct players include A and B. Count divisions into two unnamed teams of four with A and B on the same team.",
  anchor,start(1,4,0),15,"Place A and B first and fill just the remaining places on their team.",
  "There are six unrestricted players and two places on the team containing A and B.",
  "Choosing these two gives ~\\binom62=15~ divisions. The other four go together.");
ask("A and B separated","Eight distinct players include A and B. How many divisions into two unnamed teams of four put them on different teams?",
  anchor,start(2,4,0),20,"Choose A’s three teammates from everyone except B.",
  "Six players can join A. There are ~\\binom63=20~ choices.",
  "The rest automatically include B. The count also follows from ~35-15=20~ using the complement.");
ask("Two people must avoid A","Ten different players include A, B and C. Divide them into two unnamed teams of five with both B and C on the team opposite A. Count the divisions.",
  anchor,start(3,5,0),35,"Remove all three named players from the free pool.",
  "A needs four teammates chosen from the seven unnamed players.",
  "The three other unnamed players join B and C. There are ~\\binom74=35~ possible divisions.");
ask("Restore the colours","Eight people are allocated to teams Red and Blue of size four. A and B must be in different teams. Count the allocations.",
  anchor,start(2,4,1),40,"After forming the team of A, choose its colour.",
  "A has ~\\binom63=20~ possible sets of three teammates excluding B.",
  "The team containing A can be Red or Blue. This gives ~20(2)=40~ allocations.");

section("Move from membership to seats",undefined,11,[16,17,19],
  "Numbered seats are distinct positions, even when the rows have the same length. Choosing who sits in a row does not yet determine the order within it. To restrict A and B, count ordered seat pairs for those two people, then seat everyone else. Horizontal adjacency stops at the end of each row.",
  ["Two rows of two","Four people fill four numbered seats in two rows. If A and B share a row, choose the row in two ways, their order in two ways and the other pair’s order in two ways. This gives eight arrangements."]);
ask("Share a row","Six different people fill two labelled rows of three numbered seats. A and B must be in the same row. Give the number of ordered seat pairs for A and B and the total number of seatings.",
  seats,start(0,3,2),[12,288],"Choose A’s seat first, then a different seat in the same row for B.",
  "There are six choices for A and two for B, hence 12 ordered pairs.",
  "The other four people fill the remaining places in ~4!=24~ ways. There are ~12(24)=288~ seatings.","ordered");
ask("Require neighbours","Six different people fill two labelled rows of three numbered seats. How many seatings put A and B next to each other horizontally?",
  seats,start(2,3,2),192,"Count the neighbouring seat pairs within each row.",
  "Each row has two horizontal pairs. Across the two rows there are four pairs with two orders of A and B each.",
  "Fill the remaining seats in ~4!~ ways. The total is ~4(2)(24)=192~. Seats 3 and 4 are in different rows.");
ask("Share a row without touching","Eight different people fill two rows of four numbered seats. A and B share a row with at least one other person between them. Count the seatings.",
  seats,start(5,4,2),8640,"Find the allowed seat pairs in a specific row.",
  "In one row the possible column pairs are (1, 3), (1, 4) and (2, 4). Two rows and two orders give ~3(2)(2)=12~ ordered seat pairs.",
  "The other six people can be seated in 720 ways. The count is ~12(720)=8640~.");
ask("Same column in three rows","Nine people fill a square array of three labelled rows and three columns of numbered seats. A and B must be in the same column, with any separation. Count the seatings.",
  seats,start(3,3,3),90720,"Each seat for A leaves two seats in the same column for B.",
  "There are ~9(2)=18~ ordered pairs. The top and bottom seats of a column are allowed together.",
  "The other seven people have ~7!=5040~ orders. Multiply to get ~18(5040)=90720~.");
ask("Avoid horizontal neighbours","Six people occupy two rows of three numbered seats. How many arrangements keep A and B from being horizontal neighbours, allowing different rows?",
  seats,start(4,3,2),528,"Subtract the adjacent arrangements from all assignments to the six seats.",
  "There are ~6!=720~ arrangements. A and B can use four horizontal pairs in either order, with ~4!~ orders of the others.",
  "Remove ~4(2)(24)=192~ to obtain 528. This includes the two ends of one row as well as different rows.");

section("Leave spaces without naming them",undefined,13,[21,22,24,26],
  "If p distinct people use N numbered seats, choose the ~N-p~ empty positions, then assign the people to the remaining seats in ~p!~ ways. Swapping two vacancies changes nothing. For a restriction across rows, split by the number of vacancies in the first row. For separated spaces use the gaps around occupied positions within each row.",
  ["Leave one gap per row","Four people occupy two rows of three with one empty seat per row. The empty positions can be selected in ~3(3)=9~ ways. The four people then occupy the other seats in ~4!=24~ ways, giving 216 arrangements."]);
ask("Two empty seats","Six distinct people occupy eight numbered seats in two rows of four. Give the number of vacancy patterns and then the number of seatings with no further restriction.",
  spaces,start(2,4,0),[28,20160],"Choose a set of two empty positions.",
  "The empty seats form an unordered pair, giving ~\\binom82=28~ patterns.",
  "Each pattern leaves six distinct seats for six people. This gives ~28(6!)=20160~ seatings.","ordered");
ask("Distribute the gaps evenly","Six people occupy two rows of four numbered seats. Each row has one empty seat. Count the arrangements.",
  spaces,start(2,4,2),11520,"Choose a vacancy in each row before seating the people.",
  "There are four choices in front and four behind, giving 16 vacancy patterns.",
  "Every pattern permits ~6!=720~ orders of the six people. The total is ~16(720)=11520~.");
ask("Only the front may have vacancies","Six different people occupy two rows of four numbered seats. The back row must be full. Count the arrangements.",
  spaces,start(2,4,1),4320,"Choose both vacant seats in the front row.",
  "There are ~\\binom42=6~ vacancy patterns. Both empty positions must be at the front.",
  "The six people fill the remaining positions in ~6!~ ways, giving ~6(720)=4320~ arrangements.");
ask("Separate the vacancies","Six people sit in two rows of four numbered seats. The two empty seats must not be horizontally adjacent. Count the seatings.",
  spaces,start(2,4,3),15840,"Find the forbidden pairs of empty seats.",
  "There are 28 vacancy pairs. Each row has three adjacent pairs, so ~28-6=22~ vacancy pairs qualify.",
  "The six people can be placed in ~6!=720~ ways. Multiply to obtain ~22(720)=15840~.");
ask("Check the row boundary","Four people occupy two rows of three numbered seats. Empty seats may not be horizontal neighbours. Give the number of allowed vacancy patterns and the total number of seatings.",
  spaces,start(2,3,3),[11,264],"Seats 3 and 4 are on opposite sides of a row break.",
  "There are ~\\binom62=15~ pairs of vacancies. The two rows contribute two forbidden pairs each, leaving 11.",
  "The four people have ~4!=24~ orders, giving ~11(24)=264~ seatings.","ordered");
ask("Three separated vacancies","Five people sit in two rows of four numbered seats. No two vacant seats may be side by side within a row. Count the seatings.",
  spaces,start(3,4,3),2880,"A row of four can contain at most two separated vacancies.",
  "Choose the row with two vacancies in two ways. Its vacancy column pairs are (1, 3), (1, 4), (2, 4). The other row has four choices for its one vacancy.",
  "There are ~2(3)(4)=24~ patterns. Multiply by ~5!=120~ to obtain 2880 seatings.");
ask("Keep both rows occupied","Three different people take seats in two rows of three numbered seats. Each row must have at least one person. Count the arrangements.",
  spaces,start(3,3,4),108,"Exclude one completely vacant row.",
  "There are ~\\binom63=20~ vacancy patterns. Two patterns leave an entire row empty.",
  "The 18 valid patterns each allow six orders of the three people. The total is ~18(6)=108~.");

section("Name what changes the result",undefined,7,[28,29,30],
  "Use a swap test. Exchanging two people in distinct seats changes the outcome. Exchanging the temporary names of two equal unnamed groups does not. Exchanging two vacancies has no effect. These decisions determine the factors to keep and the factors to divide out.",
  ["Two routes to the same count","Five people occupy six numbered seats. Choose the single vacancy and order the five people, giving ~6(5!)=720~. Alternatively the five successive seat choices number ~6(5)(4)(3)(2)=720~."]);
ask("Different sizes need no labels","Nine different volunteers are divided into unnamed groups of sizes 2, 3 and 4. How many divisions are possible?",
  groupsLab,start(2,3,4),1260,"Identify the smallest group first and then the middle group.",
  "Select the pair in ~\\binom92=36~ ways. The trio can be chosen from seven people in ~\\binom73=35~ ways.",
  "The group of four is fixed. Each group is recognisable by size, so the answer is ~36(35)=1260~.");
ask("Separate two people by row","Eight different people occupy two rows of four numbered seats. A and B must be in different rows. Count the seatings.",
  seats,start(1,4,2),23040,"For every choice of A there are four seats in the other row.",
  "A and B have ~8(4)=32~ ordered pairs of seats.",
  "The remaining six people have 720 orders, giving ~32(720)=23040~ seatings.");
ask("Combine a pair and vacancies","Six people, including A and B, sit in two rows of four numbered seats. A and B must be horizontal neighbours. The other two seats are vacant. Count the arrangements.",
  seats,start(6,4,2),4320,"Place the named pair first. Treat the six unfilled seats as a new pool.",
  "There are six horizontal seat pairs and two orders of A and B, giving 12 placements.",
  "Choose the two vacancies among the six remaining seats and arrange the other four people. The total is ~12\\binom62(4!)=12(15)(24)=4320~.");

export const s1AllocationsDeck=assemble(advancedLessons.find(l=>l.id==="s1Allocations")!,groups,cards,{model:seats,seed:start(2,3,2)},{
  hook:"When does swapping two groups make a new outcome, and why can swapping two empty seats never do so?",
  objective:"Count named allocations and unnamed divisions, then distinguish row membership, seat positions and vacancies.",
  success:"I can justify a symmetry factor, identify a team by a fixed member and test adjacency within separate rows.",
  codes:"9709 S1 · 5.2 Permutations and combinations · Groups and seats",
  homework:"Split eight people into unnamed groups of sizes 2, 2 and 4. Divide ten players into two unnamed teams of five with A and B together. Finally seat four different visitors in two rows of four numbered seats with exactly two empty seats per row.",
  examples,notes:[
    ["Named groups","Choose successive memberships from a decreasing pool."],
    ["Unnamed groups","Divide only for exchanges between equivalent groups."],
    ["Anchor","A team containing a fixed person can be identified without naming it."],
    ["Numbered rows","Horizontal neighbours never cross a row boundary."],
    ["Vacancies","Choose the empty positions as a set and arrange only the people."]
  ]
});
