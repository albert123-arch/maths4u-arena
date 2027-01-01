import {advancedLessons} from "./public-advanced-lessons";
import type {S2PopulationsModel} from "./public-s2-populations-and-samples-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2PopulationsModel>();
const a="s2PopulationsSample",b="s2PopulationsLabels",c="s2PopulationsFrame",d="s2PopulationsRepeat",e="s2PopulationsPairs";
const start=(...v:number[])=>[...v,0];

section("Decide who belongs",undefined,10,[1,2,4],
  "A population is the whole group about which we want information. A sample is the part we observe. Define a unit, a place and a time period before collecting data. A census observes every unit in the population. For n distinct units sampled from N units the sampling fraction is ~n/N~.",
  ["One batch of lamps","A factory packs 480 lamps on Tuesday. It chooses 24 of those lamps to test their lifetime. The target population is Tuesday's 480 lamps, one lamp is a unit and the sample has size 24. The sampling fraction is ~24/480=1/20~. The measurements are lifetimes."]);
ask("Define a population","A librarian wants the average mass of all science books on the shelves today. She weighs 35 titles, one copy each. What is the intended population?",
  a,start(0,0,0),"Every science book on the shelves today","Read the aim before the method.",
  "The aim refers to individual books present today, including books that were never weighed.",
  "All science books on the shelves today form the population. The 35 observed books form the sample.",["The 35 books weighed","Every science book on the shelves today","Everyone who borrows science books"]);
ask("Find the fraction","Four distinct tickets are drawn from a box of 24. What fraction of the tickets is selected?",
  a,start(3,0,0),"1/6","Use the number selected over the total.",
  "The sample size is 4 and the population size is 24.",
  "The fraction ~4/24~ simplifies to ~1/6~.");
ask("Units and measurements","Nine of 18 plants are selected. Heights are measured on each selected plant on three dates. How many distinct plants are in the sample?",
  a,start(8,1,0),9,"A plant is the sampling unit.",
  "There are ~9\\times3=27~ height records.",
  "These belong to only nine selected plants, so the sample contains 9 units.");
ask("Recover the population size","A sample of 36 different containers covers 12 percent of a shipment. How many containers are in the shipment?",
  a,start(11,0,1),300,"Write the sampling fraction as a decimal.",
  "Let N be the number in the shipment. Then ~36/N=0.12~.",
  "Rearranging gives ~N=36/0.12=300~.");
ask("Census or sample?","An engineer inspects every one of this month's 75 repairs and reports only on these repairs. What type of investigation is this?",
  a,start(16,1,1),"A census","Decide whether a unit of the target group was left unobserved.",
  "The target is all 75 repairs this month.",
  "All 75 were inspected. This is a census of that population, even though repairs occur in other months.",["A census","A sample of future repairs","A random draw of one repair"]);

section("Turn random digits into units",undefined,10,[6,7,9,10],
  "Give each unit a unique label of the same width. Read independent, equally likely digits in blocks of that width. Reject blocks outside the list. For a sample without replacement, skip an accepted label if it appears again. With replacement a label can be selected more than once.",
  ["Choose three lockers","Number 18 lockers from 01 to 18. The blocks 07, 31, 07, 19, 00, 03, 16 first give 07. Reject 31 and the repeated 07, then 19 and 00. Keep 03 and 16. The three lockers are 7, 3 and 16 in that order. No choice is made by eye."]);
ask("Choose a width","A list has labels 001 through 146. How many random digits should be read in each block?",
  b,start(0,0,0),3,"Match the width of one label.",
  "The largest label needs three digits. Use leading zeros for smaller labels.",
  "Read three digits at a time so that every listed label corresponds to one block.");
ask("A fourth block","Labels run from 01 to 24. Read 07, 31, 07, 19 without replacement. Which two labels are accepted, in order? Give them as numbers.",
  b,start(3,0,0),[7,19],"Skip an out-of-range block and a repeat.",
  "Accept 07, ignore 31 because it exceeds 24 and ignore 07 because it is already in the sample.",
  "Accept 19. The two labels are 7 and 19.","ordered");
ask("When to stop","From labels 01 to 18, read 07, 31, 07, 19, 00, 03, 16, 12 without replacement. How many blocks have been read when the third unit is selected?",
  b,start(6,1,0),7,"Count rejected blocks as steps.",
  "The valid new labels are 07 in position 1, 03 in position 6 and 16 in position 7.",
  "Stop after block 7. The final 12 is unused.");
ask("With replacement","For labels 01 to 18 read 07, 31, 07, 19, 00, 03 with replacement. How many distinct units occur among all accepted draws?",
  b,start(5,1,1),2,"With replacement a valid repeat counts as a draw.",
  "The accepted sequence is 07, 07, 03. The other blocks are outside the range.",
  "There are three draws but only two distinct units, 7 and 3.");
ask("One accepted label","A random block from 00 to 99 is read for labels 01 to 24. What is the probability that this first block can be used?",
  b,start(9,0,0),"6/25","Count all equally likely blocks, including 00.",
  "Exactly 24 of the 100 possible blocks are in range.",
  "The probability is ~24/100=6/25~.");

section("Check the list used for selection",undefined,11,[11,12,14,15],
  "A sampling frame lists the units available for selection. Ideally it contains each population member once. For a simple random sample of n different units from a complete list of N, every set of n has the same chance. Each unit then has inclusion probability ~n/N~.",
  ["A list with missing names","A club has 24 members but only 18 appear on a list. Four different names are drawn at random from it. A listed member has chance ~4/18=2/9~. An unlisted member has chance zero. The draw is random within the list, but the list fails to cover the club."]);
ask("A complete list","A simple random sample of 4 is chosen from a complete list of 24 members. Find the probability that member 24 is included.",
  c,start(0,0,0),"1/6","Each position in the shuffled list is equally likely.",
  "Member 24 can occupy any of the 24 positions with equal probability.",
  "Four positions are selected, so the chance is ~4/24=1/6~.");
ask("Missing labels","A survey draws four units from labels 1 to 18. The target group consists of labels 1 to 24. What is the chance that label 20 is drawn?",
  c,start(4,1,0),0,"First decide whether the unit is available.",
  "Label 20 belongs to the target population but has no entry in the list.",
  "No draw from the list can select it. Its inclusion probability is zero.");
ask("A larger draw","Eight different units are selected by a simple random sample from labels 1 to 18. What is the chance that label 10 occurs?",
  c,start(9,1,1),"4/9","Use the size of the actual list.",
  "Each of the 18 units has the same chance of appearing among the eight selected.",
  "The chance is ~8/18=4/9~.");
ask("A duplicated entry","A list has 25 rows for 24 people because one person appears twice. One row is chosen uniformly. What is the chance of selecting that person?",
  c,start(12,0,1),"2/25","The draw is from rows.",
  "Each row has chance ~1/25~. Two rows identify the same person.",
  "These outcomes cannot occur together in one draw, giving ~2/25~.");
ask("Repair the frame","A list of residents excludes those who joined in the last month. The target is all current residents. What should be done before a random draw?",
  c,start(16,1,0),"Update the list to include each current resident once","Check who has zero chance of being chosen.",
  "New residents are missing. Drawing more names from the same list still excludes them.",
  "A current list with one entry per resident makes the whole target group available.",["Double the number drawn from the old list","Choose only the earliest names","Update the list to include each current resident once"]);

section("See why a sample can change",undefined,10,[16,17,19],
  "A population characteristic such as its mean is a parameter. A value calculated from a sample is a statistic. Even from a fixed population, different random samples can give different values of a statistic. This sampling variation is expected.",
  ["Two samples from one rack","Five marked lengths are 10, 12, 14, 16 and 18 cm. Their population mean is ~70/5=14~ cm. The sample 10, 12 gives mean 11 cm while 14, 18 gives mean 16 cm. Their differences from 14 have opposite signs. Either sample could arise by chance."]);
ask("Find a statistic","Four randomly selected delivery times are 12, 16, 17 and 23 minutes. Find the sample mean in minutes.",
  d,start(0,0,0),17,"Add the observations before dividing.",
  "The four times total ~12+16+17+23=68~ minutes.",
  "Dividing by the sample size gives ~68/4=17~ minutes.");
ask("Identify the parameter","A store knows the mean value of all 900 orders last month and the mean of a random sample of 40 of them. Which is the population parameter for that month?",
  d,start(6,1,0),"The mean of all 900 orders","A parameter describes the entire target population.",
  "The population consists of all orders last month. The 40 selected orders are only a subset.",
  "The mean of all 900 is the parameter. The sample mean estimates it.",["The mean of all 900 orders","The mean of the 40 orders","The largest order among the 40"]);
ask("Signed error","A population mean is 22. A sample gives 16, 16, 16 and 40. Find the sample mean minus the population mean.",
  d,start(8,0,1),0,"Check whether a random sample can happen to match the population mean.",
  "The sample total is ~3(16)+40=88~, so its mean is ~88/4=22~.",
  "The signed difference is ~22-22=0~. Equality is possible for a particular sample.");
ask("Two trials","A first sample has size 12 and sum 240. A second sample has size 12 and sum 288. Find the increase in sample mean.",
  d,start(12,1,1),4,"Compare two means calculated with the same divisor.",
  "The first mean is ~240/12=20~. The second is ~288/12=24~.",
  "The increase is ~24-20=4~.");
ask("Different outcomes","Two simple random samples of the same size from one list have different means. What can explain this on its own?",
  d,start(16,0,0),"Different units can be drawn by chance","Consider what changes from one draw to the next.",
  "The population can stay fixed while the labels selected differ.",
  "If the values vary, these different selections can have different means through sampling variation.",["The population must have changed","Different units can be drawn by chance","Random selection forces the means to agree"]);

section("Compare possible pairs",undefined,12,[21,22,24,26],
  "Equal chances for individuals alone do not guarantee a simple random sample. For two units chosen without replacement check all unordered pairs. There are ~N(N-1)/2~ of them, since each ordered selection can also occur in reverse.",
  ["A pair selected by a coin","Four units have labels A, B, C, D. A fair coin selects AB or CD. Each unit has chance ~1/2~ of inclusion, but AC cannot occur. A simple random sample of two would give AC chance ~1/6~ because there are six possible pairs."]);
ask("Count pairs","How many unordered pairs of different units can be drawn from eight labels?",
  e,start(0,0,0),28,"Count ordered draws first.",
  "There are eight first choices and seven second choices, making 56 ordered pairs.",
  "Each pair has two orders. The number of unordered pairs is ~56/2=28~.");
ask("Fixed partners","One of the pairs (1,5), (2,6), (3,7), (4,8) is chosen uniformly. Find the chance that unit 1 is selected.",
  e,start(3,1,0),"1/4","Count pairs containing 1.",
  "Unit 1 occurs only in the pair (1,5).",
  "One of four equally likely pairs contains it, giving probability ~1/4~.");
ask("An impossible pairing","Under a uniform choice from (1,5), (2,6), (3,7), (4,8), what is the probability that 1 and 2 are both selected?",
  e,start(8,1,0),0,"Look for a pair containing both labels.",
  "Unit 1 is always partnered with 5. Unit 2 is always partnered with 6.",
  "There is no pair containing both 1 and 2, so the probability is zero.");
ask("An unrestricted pairing","A simple random sample of two different labels is taken from 1 through 8. What is the chance of the unordered pair (1,2)?",
  e,start(8,0,0),"1/28","Count both orders or count unordered pairs.",
  "There are ~8\\times7/2=28~ unordered pairs.",
  "Each has the same chance, so the specified pair has probability ~1/28~.");
ask("Change the partners","One pair is selected uniformly from (1,2), (3,4), (5,6), (7,8). What is the chance of selecting both 1 and 2?",
  e,start(5,1,1),"1/4","Compare with the four possible pair outcomes.",
  "Only the first pair contains both labels.",
  "Its probability is one quarter, much larger than ~1/28~ under unrestricted simple random sampling.");
ask("Any partner","A simple random pair is drawn from eight labels. Given that label 1 occurs, find the chance that label 5 is its partner.",
  e,start(12,0,0),"1/7","Restrict attention to pairs containing 1.",
  "There are seven such pairs, one with each remaining label. All are equally likely given that 1 occurs.",
  "Only one contains 5, so the conditional probability is ~1/7~.");
ask("Test a claim","A selection rule for two units gives every individual the same chance. What else must hold for a simple random sample without replacement?",
  e,start(15,1,0),"All distinct unordered pairs must be equally likely","Think about a rule with fixed partners.",
  "Fixed partners give equal individual chances while excluding some pairs entirely.",
  "A simple random sample requires every distinct pair to have the same probability.",["Adjacent labels must be avoided","Each pair must include the first label","All distinct unordered pairs must be equally likely"]);

section("Exit check",undefined,7,[28,29,30],
  "State the target group, give each unit one label and specify how repeats and invalid numbers are treated. Check what the procedure makes possible before interpreting a statistic.",
  ["Audit a short draw","A theatre has 50 rows. To sample three different rows, read 00, 18, 18, 53, 41, 06 from labels 01 to 50. Reject 00 and 53 and skip the second 18. The sample is 18, 41, 6 and the sampling fraction is ~3/50~."]);
ask("Exit · fraction","A random survey takes six distinct items from a batch of 24. Find the fraction left unselected.",
  a,start(5,0,0),"3/4","Count those outside the sample.",
  "There are ~24-6=18~ unselected items.",
  "The fraction is ~18/24=3/4~.");
ask("Exit · skip repeats","From labels 01 to 20, read 23, 08, 08, 00, 12, 16 without replacement. What is the third accepted label?",
  b,start(7,0,0),16,"Remove invalid blocks and repeated valid labels.",
  "The first 08 and the 12 are the first two accepted labels. Reject 23, the second 08 and 00.",
  "The next accepted label is 16.");
ask("Exit · inclusion","A complete list has 45 entries, one per person. Nine different people are chosen by simple random sampling. What is the probability of including any specified person?",
  c,start(12,0,1),"1/5","Every position is equally likely for this person.",
  "Nine of the 45 positions in a shuffle are used.",
  "The chance is ~9/45=1/5~.");

export const s2PopulationsDeck=assemble(advancedLessons.find(l=>l.id==="s2Populations")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If each name has the same chance, can some pairs of names still be impossible?",
  objective:"Define the population and sample, select units with random digits and evaluate a selection rule.",
  success:"I can explain which units and pairs can appear, and why two random samples can give different results.",
  codes:"9709 Probability & Statistics 2 · 6.4 · Sampling and estimation",
  homework:"A list contains 32 machines numbered 01 to 32. Select four different machines from blocks 33, 09, 04, 09, 28, 00, 12, 02. Give the sampling fraction. Find the inclusion probability of machine 32 under simple random sampling and compare it with a draw from the first 30 labels only.",
  examples,notes:[
    ["Population","Specify the full target group and the sampling unit."],
    ["Sample","Record which units were actually observed."],
    ["Frame","Check that the selection list covers every intended unit once."],
    ["Digits","Use equal-width blocks, reject invalid labels and specify replacement."],
    ["Randomness","Every set of the required size is equally likely in a simple random sample without replacement."]
  ]
});
