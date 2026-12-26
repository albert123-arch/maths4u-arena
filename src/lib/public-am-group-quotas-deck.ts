import {additionalLessons} from "./public-additional-lessons";
import type {AmGroupQuotasModel} from "./public-am-group-quotas-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmGroupQuotasModel>();
const names="amReserveSet",exact="amExactSplit",range="amRangeSplit",pair="amPairPolicy",three="amThreePools";
const start=(...v:number[])=>[...v,0];

section("Reserve the required places",undefined,10,[1,2,4,5],
  "A group is identified by its members. Listing them in another order gives the same group. Begin with everyone who must be included. Remove those names from the pool and subtract their places from the target size. Remove anyone excluded from the pool only. For r free places among n eligible people use ~{}^nC_r~. Check that the number of free places is possible.",
  ["A field trip","Three of eight students will visit a reserve. A must go and H cannot go. A already uses one place. Six other students can take the remaining two places, giving ~{}^6C_2=15~ groups. Counting A again would allow the same person to occupy two places."]);
ask("Include the guide","Nine walkers, including a guide, are available for a trip. Choose four walkers with the guide included. Enter the number still available to choose from, the number of free places and the number of groups.",names,start(9,4,1,0),[8,3,56],
  "Remove the guide's name and the place the guide occupies.","After reserving the guide there are eight available names and three places to fill.",
  "Order is irrelevant, so the count is ~{}^8C_3=8\\times7\\times6/6=56~.","ordered");
ask("Handle both instructions","Choose a group of four from ten people A to J. A and B must attend and J is unavailable. How many groups are possible?",names,start(10,4,2,1),21,
  "Three names have a fixed status. How many of the four places have they used?","A and B fill two places. Remove all three names A, B and J, leaving ~10-2-1=7~ candidates.",
  "Choose two from seven in ~{}^7C_2=21~ ways. J takes no place in the group.");
ask("Remove two unavailable people","Seven volunteers include F and G, who are both away. Choose three volunteers for a survey. How many teams are possible?",names,start(7,3,0,2),10,
  "No place has been filled yet.","Five eligible people remain. All three places must still be filled.",
  "The count is ~{}^5C_3={}^5C_2=10~. The two not selected from the five determine each team.");
ask("Inspect possible teams","Select three of A to F. A must join and F cannot join. Which lists describe allowed teams? Select all that apply.",names,start(6,3,1,1),"A, C, E|D, A, B",
  "Check each name against the two instructions. The position of A in a list is irrelevant.","A, C, E includes A and omits F. D, A, B also satisfies both instructions.",
  "B, C, D omits A. A, D, F includes F. Neither satisfies both conditions.",
  ["A, C, E","B, C, D","A, D, F","D, A, B"]);
ask("Distinguish one way from no way","A and B must both be selected from eight people. Enter the number of possible groups of two and then the number of possible groups of one.",names,start(8,2,2,0),[1,0],
  "Check the capacity before writing a formula.","A group of two is already complete. There is one way to choose nobody else, ~{}^6C_0=1~.",
  "A group of one cannot hold the two required people. There are zero such groups.","ordered");

section("Multiply within an exact split",undefined,10,[6,8,9,11],
  "A quota specifies how many to choose from a category. With disjoint categories, each choice from one category can be paired with every allowed choice from the other. Multiply those counts. Use distinct items even when they have the same colour. In the model red and blue stand for the two categories.",
  ["Six strings and three winds","Choose four musicians with exactly two string players from six and two wind players from three. There are ~{}^6C_2=15~ string pairs. Each goes with any of ~{}^3C_2=3~ wind pairs. This gives ~15\\times3=45~ groups."]);
ask("Complete a balanced display","A gallery has five different paintings and four different photographs. Select two paintings and two photographs. Enter the two separate counts and then the number of displays, ignoring layout.",exact,start(5,4,4,2,0),[10,6,60],
  "Each pair of paintings goes with every pair of photographs.","The painting count is ~{}^5C_2=10~ and the photograph count is ~{}^4C_2=6~.",
  "Multiply to obtain ~10\\times6=60~ displays. Adding would count a choice of just one type of artwork.","ordered");
ask("Infer the second quota","Seven junior and five senior players volunteer for a group of five. Exactly three must be juniors. How many groups meet the rule?",exact,start(7,5,5,3,0),350,
  "Once three juniors are selected, how many places remain?","The junior choices number ~{}^7C_3=35~. The other two places go to seniors, giving ~{}^5C_2=10~ choices.",
  "Each junior selection can accompany every senior pair. The product is ~35\\times10=350~.");
ask("Apply the quota after reserving","Choose three of six violinists and one of four pianists for a recording. One named violinist must be included. How many groups are possible?",exact,start(6,4,4,3,1),40,
  "The named player uses a violin place. Leave the pianist pool unchanged.","Five violinists remain for two violin places, giving ~{}^5C_2=10~ choices.",
  "Choose one of the four pianists. The result is ~10\\times4=40~ groups.");
ask("Choose the correct operation","There are five distinct red samples and six distinct blue samples. A test needs exactly two of each. Which expression counts possible sets?",exact,start(5,6,4,2,0),"~{}^5C_2\\times{}^6C_2~",
  "Ask whether one complete test needs both colours or just one of them.","Choose the two red samples in ~{}^5C_2=10~ ways and two blue samples in ~{}^6C_2=15~ ways.",
  "Every red pair works with every blue pair. This gives ~10\\times15=150~ sets. Choosing any four from eleven would admit other colour splits.",
  ["~{}^5C_2+{}^6C_2~","~{}^{11}C_4~","~{}^5C_2\\times{}^6C_2~","~{}^5C_2\\times{}^4C_2~"]);
ask("Test whether a split is possible","A bag contains three different red counters and five different blue counters. A group of six must contain exactly four red counters. How many groups meet the rule?",exact,start(3,5,6,4,0),0,
  "Compare each requirement with its own pool before multiplying.","Although eight counters are available overall, only three are red. Four distinct red counters cannot be chosen.",
  "No blue choice can repair this shortage. The number of groups is zero.");
ask("Check a compulsory choice by symmetry","Choose two of four designers and three of six engineers. First count all such panels, then those including a particular designer.",exact,start(4,6,5,2,1),[120,60],
  "Keep the number of engineering choices the same in both counts.","All panels number ~{}^4C_2\\times{}^6C_3=6\\times20=120~. With the designer fixed, choose one of three other designers.",
  "This gives ~3\\times20=60~. Each designer occurs in half the panels because every panel includes two of the four designers.","ordered");

section("Add disjoint cases",undefined,11,[12,14,16],
  "Build one case for each allowed number of red items. No selection can have two different red counts, so add the case totals. ‘At least’ and ‘at most’ include their endpoints. If very few cases fail, count all groups first and subtract only those that fail.",
  ["Two colours in a pair","There are three different red tiles and four different blue tiles. Pairs with at least one red consist of one red and one blue or two red. The count is ~3\\times4+{}^3C_2=15~. Check by subtracting all-blue pairs, ~{}^7C_2-{}^4C_2=21-6=15~."]);
ask("Subtract the missing colour","Choose three distinct badges from four red and five blue badges, all different. At least one red badge is required. Enter the count with no red and the count meeting the rule.",range,start(4,5,3,1,3),[10,74],
  "Only one colour split fails. Identify that split before subtracting.","With no red, choose three from five blue badges, giving ~{}^5C_3=10~ choices.",
  "There are ~{}^9C_3=84~ groups. Subtracting gives ~84-10=74~ with at least one red.","ordered");
ask("Include the zero case","Choose four people from five adults and four children. At most one adult may join. How many groups are possible?",range,start(5,4,4,0,1),21,
  "At most one allows both zero and one.","With no adults, take all four children in one way. With one adult, choose one of five adults and three of four children.",
  "The second case gives ~5\\times4=20~ groups. Add the cases to obtain ~1+20=21~.");
ask("Use two checks for a minimum","Choose four students from six in club R and four in club B. Nobody belongs to both. At least two must be from R. Enter the counts with exactly two, three and four from R, then their sum.",range,start(6,4,4,2,4),[90,80,15,185],
  "The B counts must be two, one and zero in the three cases.","The products are ~{}^6C_2\\times{}^4C_2=90~, ~{}^6C_3\\times4=80~ and ~{}^6C_4\\times1=15~.",
  "Add to get 185. A check is to remove zero or one from R, giving ~{}^{10}C_4-1-6\\times4=185~.","ordered");
ask("Use an inclusive range","Choose five different songs from five in one playlist and six in another, with no overlap. Either two or three songs must come from the first playlist. How many sets can be chosen?",range,start(5,6,5,2,3),350,
  "The two permitted splits are (2, 3) and (3, 2).","Two from the first playlist give ~{}^5C_2\\times{}^6C_3=10\\times20=200~ sets. Three from it give ~{}^5C_3\\times{}^6C_2=10\\times15=150~.",
  "The cases cannot overlap. Their sum is ~200+150=350~.");
ask("Represent both colours","There are five distinct green cards and five distinct orange cards. Choose four with both colours present. How many choices are there?",range,start(5,5,4,1,3),200,
  "Remove the two single-colour cases. A group of four cannot belong to both of them.","All groups number ~{}^{10}C_4=210~. Only green gives ~{}^5C_4=5~, and only orange also gives five.",
  "There are ~210-5-5=200~ mixed groups. The allowed green counts are one, two and three.");

section("Read a rule about two people",undefined,11,[17,18,19,20],
  "For two named people A and B, classify each group as both, A only, B only or neither. ‘A only’ means A is present and B is absent, while other members are allowed. If A and B must stay together whenever selected, include both or neither. If they cannot serve together, exclude only the case with both.",
  ["Three from six","Choose three from A to F. With both A and B present there are four choices for the last member. A only gives ~{}^4C_2=6~ and B only gives another six. Neither gives ~{}^4C_3=4~. The four cells total ~4+6+6+4=20={}^6C_3~."]);
ask("Travel together or stay behind","Two of five researchers can visit a site. A and B will either both travel or both stay behind. Enter the count with both, the count with neither and the total allowed.",pair,start(5,2,3),[1,3,4],
  "The two researchers need not be selected. They must have the same travel status.","If both go, the pair AB fills both places. There is one such group. If neither goes, choose two of the other three in ~{}^3C_2=3~ ways.",
  "The cases are disjoint. Add ~1+3=4~. The six pairs containing exactly one of A and B are excluded.","ordered");
ask("Keep two members off the same panel","Choose three from seven students, including A and B in the available pool. They cannot both sit on the panel. How many panels are possible?",pair,start(7,3,5),30,
  "Include groups with neither person. Subtract only groups with both.","There are ~{}^7C_3=35~ panels before the restriction. With both A and B fixed, choose one of the other five.",
  "Remove these five panels to get ~35-5=30~. Each panel containing just A or just B remains allowed.");
ask("Compare two similar rules","Eight candidates include A and B. Select four without assigning jobs. Enter the count with exactly one of A and B, then the count with at least one of them.",pair,start(8,4,2),[40,55],
  "The two instructions differ only in whether both people can be chosen.","With exactly one, choose which person in two ways and three more from the other six, giving ~2\\times{}^6C_3=40~.",
  "Both together give ~{}^6C_2=15~ further panels, so at least one gives ~40+15=55~. Check ~{}^8C_4-{}^6C_4=55~.","ordered");
ask("Test a one-way condition","Nine staff members include A and B. Select four. If A attends, B must also attend. B may attend without A. How many groups satisfy the rule?",pair,start(9,4,6),91,
  "Which single cell breaks the rule?","Only groups with A but without B break it. Choose the other three members from the seven outside the pair, giving ~{}^7C_3=35~.",
  "Subtract these from all ~{}^9C_4=126~ groups. The answer is ~126-35=91~. Both together, B only and neither are allowed.");
ask("Check who must accompany whom","Choose three from A to F. If A is chosen, B must be chosen too. Select every valid group.",pair,start(6,3,6),"A, B, E|B, D, F|C, D, E",
  "Look first for groups containing A. What must be true of those groups?","A, B, E contains the required pair. B, D, F is allowed because B does not require A. C, D, E has neither and is also allowed.",
  "A, C, F contains A without B, so this is the only forbidden group.",
  ["A, B, E","A, C, F","B, D, F","C, D, E"]);
ask("Check equal case sizes","Choose five of ten musicians. A and B must either both be in the group or both be out. Enter the counts with both, with neither and in total.",pair,start(10,5,3),[56,56,112],
  "There are eight people outside the pair. Compare choosing three of them with choosing five.","With A and B, choose three others in ~{}^8C_3=56~ ways. Without A and B choose five others in ~{}^8C_5=56~ ways.",
  "The counts agree because three and five are complementary sizes from eight. Their sum is ~56+56=112~.","ordered");

section("Account for three categories",undefined,11,[23,24,25],
  "Use the same category order throughout. Write a split as (red, blue, green). To include all three colours, list positive counts adding to the group size. A split contributes zero if any pool is too small. Multiply the three counts for one split. Add only the splits permitted by the question. The model shows the selected split and the total across all positive splits.",
  ["All colours among four","Take four from three red, two blue and two green tokens, all distinct. For (2, 1, 1) there are ~{}^3C_2\\times2\\times2=12~ choices. For (1, 2, 1) there are ~3\\times1\\times2=6~. For (1, 1, 2) there are ~3\\times2\\times1=6~. The total is 24."]);
ask("Evaluate one exact split","Choose two of four red, one of three blue and two of five green flags. Every flag is different. How many sets meet these exact quotas?",three,start(4,3,5,5,3),180,
  "Read the highlighted split (2, 1, 2). Use only this split.","The counts for red, blue and green are ~{}^4C_2=6~, ~{}^3C_1=3~ and ~{}^5C_2=10~.",
  "Each red choice works with every blue and green choice, so there are ~6\\times3\\times10=180~ sets.");
ask("Find the doubled colour","Four red, three blue and two green badges are all different. Select four with every colour present. Enter the counts when red, blue and green respectively are doubled, then the total.",three,start(4,3,2,4,2),[36,24,12,72],
  "Four badges across three represented colours give exactly one doubled colour.","Red doubled gives ~{}^4C_2\\times3\\times2=36~. Blue doubled gives ~4\\times{}^3C_2\\times2=24~. Green doubled gives ~4\\times3\\times{}^2C_2=12~.",
  "These three splits cover all possibilities. Add ~36+24+12=72~.","ordered");
ask("Work with a small pool","There are two red, one blue and four green cards, all different. Choose five with every colour present. How many groups are possible?",three,start(2,1,4,5,0),14,
  "The blue card must be included. The red count is either one or two.","For (1, 1, 3) there are ~2\\times1\\times{}^4C_3=8~ choices. For (2, 1, 2) there are ~1\\times1\\times{}^4C_2=6~.",
  "No other positive split fits the pools. Add ~8+6=14~. Any split with a second blue card contributes zero.");
ask("Use equal pool sizes","There are three distinct objects in each of three colours. Choose five objects with every colour represented. Enter the total for splits like (3, 1, 1), then for splits like (2, 2, 1), then the overall total.",three,start(3,3,3,5,5),[27,81,108],
  "In the first type identify the colour used three times. In the second identify the colour used once.","Each split of the first type gives ~1\\times3\\times3=9~ choices. Three possible triple colours give 27. Each split of the second type gives ~3\\times3\\times3=27~ choices.",
  "There are three choices for the single colour, so the second type gives 81. Together the types give ~27+81=108~.","ordered");
ask("Filter the splits before adding","Five red, two blue and three green tiles are all distinct. Choose five with every colour present and exactly two red. How many sets are permitted?",three,start(5,2,3,5,3),90,
  "Only the highlighted split and one other split start with two red tiles.","The remaining three tiles can be one blue and two green or two blue and one green. The counts are ~{}^5C_2\\times2\\times{}^3C_2=60~ and ~{}^5C_2\\times1\\times3=30~.",
  "Add these two cases only, giving ~60+30=90~. The model's all-splits total includes sets with other red counts.");

section("Exit check",undefined,7,[28,29,30],
  "Mark required names, write the quotas and decide what makes cases disjoint. Before adding, check that the cases cover the question exactly. Look for an independent check by subtraction or symmetry.",
  ["A compulsory red item","Choose two red and one blue item from five red and four blue items. One particular red item must be present. Choose its partner in four ways and the blue item in four ways. This gives 16. Check by removing groups without that red item, ~{}^5C_2\\times4-{}^4C_2\\times4=40-24=16~."]);
ask("Meet both requirements","A workshop draws three of seven painters and two of five sculptors. Nobody belongs to both pools. One particular painter must attend. How many groups can attend?",exact,start(7,5,5,3,1),150,
  "Reserve the painter before applying the two quotas.","Six other painters remain for two places, giving ~{}^6C_2=15~ choices. The sculptors can be chosen in ~{}^5C_2=10~ ways.",
  "Multiply the counts for the two pools to obtain ~15\\times10=150~.");
ask("Keep a pair together","Choose four people from nine. A and B must both be selected or both be left out. Enter the count with both, the count with neither and the total.",pair,start(9,4,3),[21,35,56],
  "There are seven people other than A and B. Check how many of the seven to choose in each case.","With both selected, take two of the remaining seven in ~{}^7C_2=21~ ways. With neither selected, take four in ~{}^7C_4=35~ ways.",
  "These cases do not overlap. The total is ~21+35=56~. Check by removing the exactly-one case, ~{}^9C_4-2\\times{}^7C_3=56~.","ordered");
ask("Verify every colour split","Choose five of four red, three blue and three green counters, all distinct. Every colour must be represented. Enter the numbers of groups with one, two and three red counters, then the total.",three,start(4,3,3,5,0),[60,108,36,204],
  "Fix the red count. For each red choice, list the positive blue and green counts that fill the remaining places.","With one red the other counts are (1, 3), (2, 2) or (3, 1), giving ~4(3+9+3)=60~. With two red the other counts are (1, 2) or (2, 1), giving ~6(9+9)=108~.",
  "With three red take one of each other colour, giving ~4\\times3\\times3=36~. More red would leave out a colour. The sum is ~60+108+36=204~.","ordered");

export const amGroupQuotasDeck=assemble(additionalLessons[39],groups,cards,{model:names,seed:start(8,3,1,1)},{
  hook:"A and B agree to go together or stay behind together. Does every allowed group have to include them?",
  objective:"Choose unordered groups subject to required names, exact quotas, ranges and conditions on pairs of people.",
  success:"I can multiply choices inside one split, add disjoint cases, detect impossible quotas and check a count by its complement.",
  codes:"0606 · 11.3 · Selections with restrictions",
  homework:"There are six distinct red and five distinct blue stamps. Choose five with exactly three red. Recount when one red stamp is compulsory. Then remove both restrictions and require at least two red instead. Separately, choose five from ten people when A requires B but B can attend without A. Compare with the both-or-neither rule.",
  examples,notes:[
    ["Names","A compulsory name uses a place. An excluded name only reduces the pool."],
    ["Exact split","Multiply the numbers of choices from separate pools."],
    ["Range","Add non-overlapping cases or subtract every excluded case once."],
    ["Pairs","Classify groups as both, A only, B only or neither."],
    ["Three pools","Write quotas in a fixed order. Check their sum and the capacity of every pool."]
  ]
});
