import {advancedLessons} from "./public-advanced-lessons";
import type {S1SelectionsModel} from "./public-s1-selections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1SelectionsModel>();
const roles="s1AssignRoles",split="s1CategorySplit",tail="s1SelectionTail",named="s1NamedMembers",copies="s1CountCopies";
const start=(...v:number[])=>[...v,0];


section("Select a group, then give roles",undefined,9,[1,3,4],
  "A combination is an unordered choice of r different members from n. Each selection has ~r!~ orders, giving ~{}^nC_r=\\binom nr=n!/[r!(n-r)!]~. A team is also determined by who stays behind. This gives ~\\binom nr=\\binom n{n-r}~. Assign any named roles only after the group itself has been counted.",
  ["A two-person interview panel","Five tutors can form ~\\binom52=10~ pairs. Giving one member the role of interviewer and the other the role of observer gives ~10(2)=20~ assignments. Choosing the two roles directly gives the same ~5(4)=20~."]);
ask("An unlabelled panel","How many panels of three different readers can be chosen from eight volunteers if every member has the same role?",
  roles,start(3,8,0),56,"Three choices in order count every panel six times.",
  "An ordered list of three has ~8(7)(6)=336~ possibilities.",
  "Divide by the ~3!=6~ orders of each panel. This gives ~\\binom83=56~ panels.");
ask("Choose the people left out","Nine different musicians are available and six go on tour. Give the number of possible touring groups and the number of possible groups staying behind, in order.",
  roles,start(6,9,0),[84,84],"Each group of six determines the other three.",
  "Choose the three staying behind in ~\\binom93=9(8)(7)/6=84~ ways.",
  "Taking the complement matches each such group to exactly one touring group. Both counts are 84.","ordered");
ask("Add a chair","A panel of four is chosen from eight people. One panel member must be named chair. How many outcomes are possible if the other positions are identical?",
  roles,start(4,8,1),280,"Every panel offers the same number of possible chairs.",
  "There are ~\\binom84=70~ four-person panels.",
  "Choose any of the four as chair. The count is ~70(4)=280~. Choosing the chair first gives ~8\\binom73=280~ too.");
ask("Two different posts","From ten distinct candidates choose a committee of five with a chair and a different deputy. Give the number of committees without roles and then the number of outcomes including the two posts.",
  roles,start(5,10,2),[252,5040],"The two posts are different and cannot be held by one person.",
  "Ignoring roles gives ~\\binom{10}5=252~ committees.",
  "Each committee has five choices of chair and four remaining choices of deputy. There are ~252(5)(4)=5040~ outcomes.","ordered");
ask("An empty selection","A form allows a user to choose exactly zero of six optional features. How many valid selections are there?",
  roles,start(0,6,0),1,"Imagine listing every possible set of chosen features.",
  "The only allowed set is the empty set. There is exactly one submitted pattern with no feature chosen.",
  "The formula agrees, since ~\\binom60=6!/(0!6!)=1~.");

section("Fix the composition",undefined,10,[6,7,8,10],
  "Suppose separate groups A and B have a and b members. For a team of size r with exactly x from A, the number from B is forced to be ~r-x~. Count ~\\binom ax\\binom b{r-x}~ teams. Multiply because each A selection can be paired with every permitted B selection. An impossible requirement contributes zero.",
  ["Fieldwork partners","A team needs one of four guides and two of five researchers. Choose the guide in four ways and the researchers in ~\\binom52=10~ ways. Each team has just one description in these choices, giving 40 teams."]);
ask("Balance the delegation","Five artists and four designers are all different. Choose two artists and two designers. How many delegations are possible?",
  split,start(2,4,0),60,"Count the choices from each category separately.",
  "There are ~\\binom52=10~ artist pairs and ~\\binom42=6~ designer pairs.",
  "Any two such pairs from the different categories combine into exactly one delegation, giving ~10(6)=60~.");
ask("Fill five places","A pool contains four coaches and six athletes. Select five people including exactly three coaches. How many groups qualify?",
  split,start(3,5,1),60,"After selecting three coaches, exactly two athletes are needed.",
  "Choose the coaches in ~\\binom43=4~ ways and the athletes in ~\\binom62=15~ ways.",
  "The number of groups is ~4(15)=60~. The order of choosing the athletes does not create different teams.");
ask("Restrict the role","Six engineers and six illustrators are available. Choose two engineers and three illustrators, then appoint an engineer on the team to lead. Give the counts before and after appointing the lead.",
  split,start(2,5,2),[300,600],"Only members of one selected category may lead.",
  "There are ~\\binom62\\binom63=15(20)=300~ teams.",
  "Each team has two eligible leaders, so there are ~300(2)=600~ outcomes including a leader.","ordered");
ask("A shortage in one category","Five writers and four editors are available. A group of five must consist entirely of editors. How many groups are possible?",
  split,start(0,5,0),0,"Compare the number of required editors with the number available.",
  "Choosing no writers forces five editors. Only four exist.",
  "No subset can satisfy both conditions, so this composition contributes zero groups.");
ask("Extend to three categories","Five coders, four designers and three testers are all different. Choose two coders, one designer and two testers. Count the teams.",
  split,start(2,3,0),120,"Choose the coders and designer as a three-person group first.",
  "The first two categories give ~\\binom52\\binom41=10(4)=40~ choices.",
  "There are ~\\binom32=3~ tester pairs for every choice. The total is ~40(3)=120~.");

section("Sum disjoint compositions",undefined,11,[11,12,13,15],
  "For a requirement such as at least two members of A, list the possible final counts from A. Different counts give disjoint cases. If fewer cases fail the rule, subtract those cases from all selections. Always keep the full team size fixed while changing its composition.",
  ["At least one pilot","Three pilots and five observers are available for a group of three. There are ~\\binom83=56~ groups in all. The ten groups of three observers fail the rule. Exactly ~56-10=46~ groups include a pilot."]);
ask("At least two artists","Select four people from five artists and four designers. How many teams contain at least two artists?",
  tail,start(2,4,0),105,"Count the cases with two, three and four artists.",
  "The case counts are ~\\binom52\\binom42=60~, ~\\binom53\\binom41=40~ and ~\\binom54\\binom40=5~.",
  "Each team occurs in just one case. The count is ~60+40+5=105~.");
ask("Check the excluded teams","Five artists and four designers form a pool. How many teams of four contain at most one artist?",
  tail,start(1,4,1),21,"Include the possibility of no artists.",
  "Four designers give one team. One artist with three designers gives ~5\\binom43=20~ teams.",
  "There are ~1+20=21~. Together with the 105 teams having two or more artists this accounts for all ~\\binom94=126~ teams.");
ask("Both categories represented","Four coaches and six athletes are available. How many five-person groups contain at least one coach and at least one athlete?",
  tail,start(1,5,2),246,"Which single-category team can reach five people?",
  "There are ~\\binom{10}5=252~ groups altogether. Five coaches are impossible.",
  "The ~\\binom65=6~ groups of athletes alone are the only exclusions. There are ~252-6=246~ mixed groups.");
ask("A strict majority","Six engineers and six illustrators form a pool. How many teams of five have more engineers than illustrators?",
  tail,start(3,5,4),396,"Use the symmetry of the two pools and the odd team size.",
  "There are ~\\binom{12}5=792~ teams. Pair each engineer with a different illustrator and exchange partners in a selected team.",
  "This gives a reversible match between the two kinds of majority. A tie is impossible, so exactly ~792/2=396~ teams have an engineering majority.");
ask("Two lower bounds","From five writers and four editors select five people. At least two writers and at least two editors must be included. How many teams are possible?",
  tail,start(2,5,6),100,"The editor minimum gives an upper bound on the number of writers.",
  "There must be either two writers and three editors, or three writers and two editors.",
  "The disjoint totals give ~\\binom52\\binom43+\\binom53\\binom42=40+60=100~. Four or five writers would leave too few editors.");

section("Handle named candidates",undefined,10,[16,17,18],
  "Separate two named candidates A and B from the others. Count teams including neither, exactly one, or both. For exactly one, choose which person serves and then fill the remaining places from the unnamed pool. A ban on serving together allows either one to serve alone. A both-or-neither rule excludes the single-member cases.",
  ["Two friends in a team","Choose three of seven people including two named friends in the pool. Neither friend gives ~\\binom53=10~ teams. Exactly one gives ~2\\binom52=20~. Both give ~\\binom51=5~. The total 35 agrees with ~\\binom73~."]);
ask("Partition by membership","From eight people including A and B choose four. Give the numbers of teams containing neither, exactly one and both of A and B, in order.",
  named,start(1,4,8),[15,40,15],"There are six other candidates.",
  "Neither gives ~\\binom64=15~. Exactly one gives two choices of name and ~\\binom63=20~ choices of teammates, making 40.",
  "Both give ~\\binom62=15~. These counts add to 70, the unrestricted number of teams.","ordered");
ask("Cannot serve together","Choose four people from eight including A and B. A and B must not both serve. How many teams are possible?",
  named,start(3,4,8),55,"Only teams containing both named members are forbidden.",
  "There are ~\\binom84=70~ unrestricted teams. Fixing A and B together leaves ~\\binom62=15~ choices.",
  "Subtract 15 from 70 to get 55. This includes teams with neither person.");
ask("Serve as a pair or stay out","A and B are among eight people. Choose four with the condition that A and B either both serve or neither serves. How many teams qualify?",
  named,start(4,4,8),30,"Choose the other members separately for the two possibilities.",
  "When both serve, choose two of the other six in 15 ways. When neither serves, choose four of six in 15 ways.",
  "These cases are disjoint. The total is ~15+15=30~.");
ask("At least one named speaker","Choose three speakers from nine people including A and B. The group must include at least one of A or B. How many groups are possible?",
  named,start(5,3,9),49,"Exclude the groups drawn entirely from the other seven.",
  "There are ~\\binom93=84~ groups of three. Omitting both named people gives ~\\binom73=35~ groups.",
  "The count is ~84-35=49~. This includes the seven groups with both named speakers.");
ask("One compulsory and one unavailable","From nine people including A and B choose four. A must serve and B cannot serve. Count the possible teams.",
  named,start(6,4,9),35,"The name in the exactly-one case is already fixed.",
  "Remove the two named candidates from the free pool and reserve A a place.",
  "Choose the other three from seven in ~\\binom73=35~ ways. There is no choice between A and B.");

section("Detect a variable overcount",undefined,13,[21,22,24,27],
  "Suppose a mixed team must contain a member from each category. Choosing one from A and one from B first marks a starting pair inside the team. A finished team with x from A and y from B occurs ~xy~ times in that construction. A single division is justified only if the multiplicity is the same for every allowed team.",
  ["A reliable division","Choose a mixed team of three from four adults and four juniors. Choosing one of each first and a third person gives ~4(4)(6)=96~ constructions. Every mixed team has composition (1, 2) or (2, 1), so each appears twice. There are ~96/2=48~ mixed teams."]);
ask("One starting choice on one side","A completed group contains one artist and three designers. A counting method starts by naming an artist and a designer from the group. How many possible starting pairs does this group have?",
  copies,start(1,4,0),3,"Keep the final group fixed.",
  "There is only one choice of artist and three choices of designer.",
  "The resulting ~1(3)=3~ pairs lead to the same group once the other two members are added.");
ask("Compare a balanced group","A final team contains two artists and two designers. A method chooses one member of each category first and then adds the remaining two as an unordered pair. How many times does it generate this team?",
  copies,start(2,4,0),4,"Count the possible choices of the initial artist and designer.",
  "There are two choices of artist and two of designer.",
  "The last pair is forced once the first pair is named. This team occurs ~2(2)=4~ times.");
ask("Count the constructions","From five artists and four designers, choose one artist, one designer and an unordered pair from all remaining people. How many constructions does this procedure give?",
  copies,start(2,4,0),420,"Do not merge constructions that lead to the same final group.",
  "Choose the initial pair in ~5(4)=20~ ways. There are now seven unused people.",
  "The last two can be chosen in ~\\binom72=21~ ways. This gives ~20(21)=420~ constructions.");
ask("Count the actual mixed teams","How many four-person teams from five artists and four designers contain at least one member of each category?",
  copies,start(2,4,0),120,"Count the final teams directly by removing the two unmixed compositions.",
  "The unrestricted count is ~\\binom94=126~. All-artist teams number ~\\binom54=5~ and all-designer teams number 1.",
  "The result is ~126-5-1=120~. The 420 starting-pair constructions count some teams three times and others four times.");
ask("When a divisor works","From five artists and four designers, choose a mixed group of three. A method names an artist and a designer before choosing the third member. Give the common multiplicity and the number of different groups, in order.",
  copies,start(2,3,0),[2,70],"Only the compositions (1, 2) and (2, 1) can occur.",
  "Both compositions have two choices of initial pair. There are ~5(4)(7)=140~ constructions.",
  "The multiplicity is always 2, so the group count is ~140/2=70~.","ordered");
ask("Fix a composition again","A panel has two of five artists and three of four designers. Give the number of panels and then the number of constructions if an initial artist and designer within each panel are marked.",
  copies,start(2,5,0),[40,240],"Distinguish between panels and panels with a marked pair.",
  "The distinct panels number ~\\binom52\\binom43=10(4)=40~.",
  "Each has ~2(3)=6~ possible marked pairs, so there are ~40(6)=240~ marked constructions.","ordered");
ask("Combine a category and a named restriction","A group needs two of five artists and two of four designers. One particular artist and one particular designer refuse to serve together. How many groups remain?",
  split,start(2,4,0),48,"Count the forbidden groups with the two named people already selected.",
  "Without restrictions there are ~\\binom52\\binom42=60~ groups.",
  "With the named pair included, four other artists and three other designers supply one of each in ~4(3)=12~ ways. The allowed count is ~60-12=48~.");

section("Check the final outcome",undefined,7,[28,29,30],
  "A correct count describes a finished outcome once. Fixed composition, a named condition and an appointment may all occur in one question. Count the eligible groups before roles unless a role is more restrictive. Test a proposed divisor against two different groups.",
  ["A named captain","Select four of seven players, including exactly one of Kim and Jo. That person must captain the team. There are ~2\\binom53=20~ choices. There is no additional captain factor because the named member already has the role."]);
ask("Appoint an unnamed chair","Ten people include A and B. A committee of four must contain exactly one of them. The chair must be one of the other three committee members. Count the outcomes including the chair.",
  named,start(1,4,10),336,"First decide which named person serves.",
  "The committee count is ~2\\binom83=112~. In each committee three unnamed members can chair.",
  "Multiply by 3 to get ~112(3)=336~ outcomes. Multiplication by four would allow the named person to chair.");
ask("A strong majority","Six engineers and six illustrators are available for five places. How many teams contain at most one illustrator?",
  tail,start(4,5,4),96,"Translate the rule to a minimum number of engineers.",
  "The team needs four or five engineers. Four engineers with one illustrator give ~\\binom64\\binom61=90~ teams.",
  "Five engineers give ~\\binom65=6~ more. The total is ~90+6=96~.");
ask("Reject a constant divisor","A mixed team of four is selected from five artists and four designers by marking one artist and one designer first, then adding two people as an unordered pair. Select every correct statement.",
  copies,start(3,4,0),"A balanced team occurs four times.|A team with three artists occurs three times.|Counting by final composition avoids this overcount.","Look at the number of marked pairs inside each final team.",
  "A balanced team permits ~2(2)=4~ marked pairs. A team with three artists permits ~3(1)=3~.",
  "The multiplicity changes. Counting by final composition instead assigns each team to one case and counts the two categories separately.",
  ["A balanced team occurs four times.","Every team occurs three times.","A team with three artists occurs three times.","Counting by final composition avoids this overcount."]);

export const s1SelectionsDeck=assemble(advancedLessons.find(l=>l.id==="s1Selections")!,groups,cards,{model:copies,seed:start(2,4,0)},{
  hook:"If the same finished committee can be built three ways or four ways, what should you count first?",
  objective:"Choose unordered groups with category and membership restrictions, then identify when an overcount factor is valid.",
  success:"I can separate disjoint cases, check a complement and justify exactly how often a team appears.",
  codes:"9709 S1 · 5.2 Permutations and combinations · Selections",
  homework:"A club has six junior and five senior members. Count four-person teams with two of each. Count all four-person teams with exactly one of two named juniors and no other restriction. Finally count mixed four-person teams and explain why choosing a starting pair gives no common divisor.",
  examples,notes:[
    ["Select","Divide an ordered count by ~r!~ for an unordered group of r distinct people."],
    ["Compose","Choose each category separately for one fixed composition."],
    ["Range","Add disjoint final compositions or remove the complement."],
    ["Named people","Separate neither, exactly one and both before combining cases."],
    ["Overcount","A first pair in a mixed team can be chosen in ~xy~ ways."]
  ]
});
