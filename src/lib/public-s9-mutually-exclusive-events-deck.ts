import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-outcomes";

const table="s9ShareTable",wheel="s7GroupOdds",venn="peVenn",sieve="s9PrimeBands",count="s9RecoverCount";
section("Can both happen?",reader,13,[1,3,4,6,7,9],
  "Describe one trial. Two events are mutually exclusive if no outcome belongs to both. Add the probabilities of disjoint events to find the probability of any of them. For a list of disjoint events to have total probability 1 it must also cover every possible result. Such a split is called a partition.",
  ["One fair eight-sided die","Rolling 1 or 2 and rolling 7 or 8 are disjoint events. Their union has probability ~2/8+2/8=1/2~. The missing half comes from 3, 4, 5 and 6. A partition needs these results too."]);
ask("A delivery window","A parcel arrives early with probability 0.18, on time with probability 0.73 or late. These are the only possibilities. What is the chance it is late?",table,[18,73,0,0,0],0.09,
  "Add the two known shares.","Early or on time has probability ~0.18+0.73=0.91~.","Late is the complement. Its probability is ~1-0.91=0.09~.");
ask("The pin lands once","A drawing pin can land point up, point down or on its side. The first two probabilities are 0.31 and 0.24. Find the probability that it lands point up or point down.",table,[31,24,0,0,0],0.55,
  "A single resting position cannot have the point both up and down.","The two named outcomes are mutually exclusive.","Their probability sum is ~0.31+0.24=0.55~. The side outcome accounts for 0.45.");
ask("Order matters","Two independent fair coins are tossed in order. Select all events that are mutually exclusive with ‘exactly one head’.","s8FlipPaths",[2,1,0],"Two heads|Two tails",
  "Write the four ordered outcomes.","Exactly one head means HT or TH. A head first can occur in HT and a head last in TH.","HH and TT fall outside the event. Each is mutually exclusive with exactly one head.",["Two heads","First toss heads","Two tails","Last toss heads"]);
ask("Even or larger than four","A fair six-sided die is rolled. Find the probability of an even score or a score above 4, including a score that does both.",venn,[2,1,1,2,1],"2/3",
  "Which single face would be counted twice?","The even faces are 2, 4 and 6. The high faces are 5 and 6. The overlap is 6.","There are four distinct hits, so the probability is ~4/6=2/3~.");
ask("Not in the first two groups","A random draw assigns a ticket to A, B or C with probabilities 0.27, 0.38 and 0.35. Find the probability of neither A nor B.",table,[27,38,35,0,0],0.35,
  "These groups are disjoint and cover the draw.","The probability of A or B is ~0.27+0.38=0.65~.","The remaining probability is ~1-0.65=0.35~, which is the C share.");
ask("A numbered wheel","A fair wheel has twelve equal sectors numbered 1 to 12. A covers 1–5, B covers 6–9 and C covers 10–12. Find the probability of A or C. Then give an example of a numbered event that overlaps A.",wheel,[5,4,3,1,4,0],"2/3",
  "Count the sectors in each label.","The labels are disjoint, so add ~5/12+3/12=8/12~.","The chance is ~2/3~. An example of overlap is an even score, since 2 and 4 are in A.");
const pouch="A pouch holds 7 jade, 5 copper and 8 white beads. Choose one uniformly. ";
ask("Bag · One colour",pouch+"Find the chance that the bead is copper.",wheel,[7,5,8,0,3,0],"1/4",
  "Count beads, rather than colour names.","There are ~7+5+8=20~ beads, of which 5 are copper.","The probability is ~5/20=1/4~.");
ask("Bag · Two colours",pouch+"Find the probability of jade or white.",wheel,[7,5,8,0,7,0],"3/4",
  "Each bead has a single colour.","There are ~7+8=15~ favourable results out of 20.","This gives ~15/20=3/4~, also the complement of copper.");
ask("Bag · Change the mix",pouch+"Before drawing, add only copper beads until jade or white has probability ~3/5~. How many must be added?",wheel,[7,5,8,0,9,0],5,
  "Which count stays at 15?","The required total N satisfies ~15/N=3/5~. Therefore ~3N=75~.","There must be 25 beads. Adding 5 to the original 20 is sufficient.");

section("Balance the probability table",reader,14,[10,11,13,15,17],
  "Check two conditions before using a total of 1. Every outcome must be listed and every outcome must occur exactly once in the list. If a group falls into two events, draw separate regions for the overlap and both outside parts.",
  ["An unknown total","A box has brass, silver and gold counters. The first two shares are 0.35 and 0.45. The gold share is 0.20. If 16 counters are gold, the total is ~16/0.20=80~. Check by calculating the other counts, 28 and 36."]);
ask("Over budget","Three supposedly mutually exclusive results have exact probabilities 0.42, 0.37 and 0.26. By how many percentage points do they exceed the possible maximum?",table,[42,37,26,0,0],5,
  "Express the total as a percentage.","The sum is ~0.42+0.37+0.26=1.05~, or 105%.","That is 5 percentage points over 100%. The proposed exact disjoint shares are impossible.");
ask("Rebuild the overlap","Out of 40 readers, 24 follow sport, 21 follow art and 9 follow both. Find the number following neither, then the probability that one randomly chosen reader follows at least one.",venn,[15,9,12,4,1],[4,"9/10"],
  "Place the 9 in the middle first.","There are 15 sport only, 9 both and 12 art only. That gives 36 different readers.","Four follow neither. The union has probability ~36/40=9/10~.","ordered");
ask("A fourth section","Four single-colour sections fill a spinner. Three have probabilities 0.16, 0.24 and 0.27. Find the missing probability.",table,[16,24,27,0,0],0.33,
  "Add the three known shares exactly.","The known sum is 0.67.","Subtracting from 1 gives 0.33 for the last section.");
ask("Recover a batch size","A factory sorts every tile into just one grade. Grade probabilities for a uniformly selected tile are 0.16, 0.24, 0.27 and 0.33. Exactly 99 tiles are in the last grade. How many tiles are in the batch?",table,[16,24,27,0,0],300,
  "The 99 tiles account for 33%.","If there are N tiles then ~0.33N=99~.","So ~N=300~. The other counts are 48, 72 and 81, which add with 99 to give 300.");
const roll="A six-sided die is biased. On one roll, faces 1, 2 and 3 each have probability 0.12. Face 4 has probability 0.24. Faces 5 and 6 are equally likely. ";
ask("Three small scores",roll+"Find the probability of scoring less than 4.",table,[12,12,12,0,0],0.36,
  "There are three possible successful faces.","The faces cannot occur together.","Add their probabilities to get ~3\\times0.12=0.36~.");
ask("Split the remaining share",roll+"Find the probability of scoring exactly 6.",table,[36,24,0,0,0],0.2,
  "Group faces 1 to 3 as one event.","The first four faces use ~0.36+0.24=0.60~.","The remaining 0.40 is split equally. Each of 5 and 6 has probability 0.20.");
ask("Even on a biased die",roll+"Find the chance of an even score.",table,[12,24,20,0,0],0.56,
  "List even faces with their actual probabilities.","The probabilities of 2, 4 and 6 are 0.12, 0.24 and 0.20 respectively.","Their sum is 0.56. Three even faces alone would only justify a half for a fair die.");
ask("Linked colours","The probabilities for a single random flag are x for amber, ~3x~ for blue and ~x+0.10~ for coral. There are no other colours and every flag is plain. Find x and then the probability of any colour except blue.",table,[14,0,0,1,0],[0.18,0.46],
  "Use the linked bar and aim for exactly 100%.","The total gives ~5x+0.10=1~, so ~x=0.18~.","Blue has probability ~3(0.18)=0.54~. The complement is 0.46, also ~0.18+0.28~.","ordered");

section("Challenge the categories",reader,12,[18,20,22,23],
  "A sum of 1 on its own cannot certify a partition. An overlap may hide a missing category. Challenge the description with an example of one outcome that fits two labels or one outcome that fits none.",
  ["A misleading total","Among 30 people, 12 like chess, 18 like tennis and 5 like both. The two fractions add to 1 but only ~12+18-5=25~ people are represented. Five are missing and five were counted twice."]);
ask("Which pair partitions?", "One pupil is chosen. There are four clubs and pupils may join any number, including none. Which pair always divides the school into two mutually exclusive and exhaustive events?",venn,[5,3,4,6,4],"At least one club or no club",
  "Try a pupil who joined no club, then a pupil in all four.","A pupil in two clubs would fit both of those club names. Some pupils may have no club at all.","Every pupil has either zero memberships or at least one. These possibilities cannot overlap.",["Music or drama","At least one club or no club","Exactly one or exactly two clubs","At most two or at least two clubs"]);
ask("The double count","Of 60 pupils, 26 choose music, 34 choose drama and 8 choose both. Find the probability that a randomly chosen pupil chooses neither of those two clubs.",venn,[18,8,26,8,4],"2/15",
  "The probabilities for the two clubs add to 1. Test whether they cover all 60.","Exactly ~26+34-8=52~ choose music or drama.","The remaining 8 give ~8/60=2/15~. The total of 1 hid the overlap.");
const cars="Of 80 cars, 30 are electric and 32 are silver. Twelve cars are both. Choose one car uniformly. ";
ask("Two properties",cars+"What is the chance of electric or silver, counting a car with both properties once?",venn,[18,12,20,30,1],"5/8",
  "Remove the duplicated twelve cars.","The union contains ~30+32-12=50~ cars.","Its probability is ~50/80=5/8~.");
ask("Only one property",cars+"What is the probability that the car has exactly one of these properties?",venn,[18,12,20,30,3],"19/40",
  "Exclude the intersection altogether.","The electric-only group has 18 cars. The silver-only group has 20.","The probability is ~38/80=19/40~. The twelve shared cars contribute nothing.");
ask("Two sizes of ball","A box contains only large and small balls. Each ball is striped or plain. Of the 50 balls, 18 are large, 23 striped and 7 both. Find the probability that one random ball is small and plain.",venn,[11,7,16,16,4],"8/25",
  "Small and plain means neither large nor striped.","The number large or striped is ~18+23-7=34~.","The other 16 are small and plain, so the probability is ~16/50=8/25~.");
ask("Lake zones","Every tagged fish is in exactly one zone. The north, central and south probabilities are x, ~2x~ and ~2x+0.15~. Find the probability that a randomly selected tag is in the north or south. Explain why addition works.",table,[12,0,0,2,0],0.66,
  "Solve for x, then exclude the central zone.","The equation ~5x+0.15=1~ gives ~x=0.17~. The central probability is 0.34.","The two outside zones are disjoint. Their probabilities add to ~0.17+0.49=0.66~.");

const bands="Cards numbered 1 to 72 are split into A (1–24), B (25–48) and C (49–72). ";
section("Read rounded probabilities backwards",reader,13,[24,26,27,29],
  "Distinguish a draw from all cards, a draw from just one band and a draw from the primes only. The denominator depends on the experiment. To check a displayed probability, divide an integer count by the sample size and round. Here an exact halfway value rounds up.",
  ["An exact count from a short display","A group of 30 has a share shown as 0.23 to two decimal places. The original share is at least 0.225 and less than 0.235. Multiplying by 30 puts the count from 6.75 up to, but excluding, 7.05. Only 7 fits."]);
ask("Two outer bands",bands+"Choose one of all 72 uniformly. What is the probability of A or C?",sieve,[24,0,2,0,0],"2/3",
  "Count the endpoints of each band as well.","Each band contains 24 numbers. A and C have no shared card.","Their probability is ~48/72=2/3~.");
ask("Do the endpoints meet?",bands+"A pupil replaces the split by 1–24, 24–48 and 48–72, including both ends. How many cards are counted twice, and what is the sum of the three new counts?",sieve,[24,0,2,0,0],[2,74],
  "Check the first and last number of the middle band.","Both 24 and 48 occur twice.","The counts are now 24, 25 and 25, giving 74 entries for only 72 cards.","ordered");
ask("Sieve the original bands",bands+"Count the primes in each original band. Give A, B and C in that order. Explain why checking divisors 2, 3, 5 and 7 is enough for numbers above 7.",sieve,[24,1,2,0,0],[9,6,5],
  "First exclude 1. Keep the small primes themselves.","A contains 2, 3, 5, 7, 11, 13, 17, 19, 23. B contains 29, 31, 37, 41, 43, 47. C contains 53, 59, 61, 67, 71.","The counts are 9, 6 and 5. A composite up to 72 has a prime factor at most ~\\sqrt{72}<9~.","ordered");
ask("Recover the first count","In a band of 24 equally likely cards the chance of a prime is displayed as 0.38 to two decimal places. How many cards in this band are prime?",count,[24,38,8,0],9,
  "Check both rounding boundaries.","The exact probability lies from 0.375 inclusive to 0.385 exclusive. Multiplying by 24 gives ~9\\le n<9.24~.","Only 9 fits. The fraction ~9/24=0.375~ rounds up to 0.38.");
ask("Could two counts fit?","A group of 200 equally likely cards gives the same displayed share 0.38 to two decimal places. List all whole counts that could give this display.",count,[200,38,74,0],[75,76],
  "Use the same interval but change the sample size.","Multiply the interval ~0.375\\le p<0.385~ by 200 to get ~75\\le n<77~.","Both 75 and 76 fit. A count of 77 would round to 0.39.");
ask("A total above one",bands+"Draw uniformly from the 20 prime cards only. Their band counts are 9, 6 and 5. Round each band probability to one decimal place and add the rounded values. What is the sum? Explain how the table can still be valid.",sieve,[24,2,1,1,0],1.1,
  "Round each entry separately, including both halfway cases.","The exact probabilities 0.45, 0.30 and 0.25 sum to 1.","The entries become 0.5, 0.3 and 0.3. They sum to 1.1 because two upward rounding errors accumulate.");

section("Exit check",reader,8,[30,31,32],
  "Name the sample space first. Justify addition, remove any duplicated outcomes and check a rounded share against an integer count.");
ask("Exit · Complete the wheel","A spinner has four regions, one per colour. Their probabilities are 0.19, 0.28, 0.32 and w. Find w and then the probability of a colour other than the last.",table,[19,28,32,0,0],[0.21,0.79],
  "Add the first three probabilities.","They are disjoint and sum to 0.79.","The missing probability is ~1-0.79=0.21~. Its complement is 0.79.","ordered");
ask("Exit · A shared activity","In a group of 25, ten swim, eleven run and four do both. What is the probability that a random group member swims or runs?",venn,[6,4,7,8,1],"17/25",
  "Count the intersection exactly once.","Six only swim, four do both and seven only run.","The union has 17 members. The probability is ~17/25~.");
ask("Exit · The display test","A shelf contains 36 books. The chance of choosing a mystery uniformly from the shelf is shown as 0.28 to two decimal places. Find the number of mysteries.",count,[36,28,8,0],10,
  "The true share is at least 0.275 and below 0.285.","Multiplication by 36 gives ~9.9\\le n<10.26~.","The sole possible count is 10. Checking gives ~10/36=0.2777\\ldots~.");

export const exclusive9Deck=assemble(lowerLessons[195],groups,cards,{model:wheel,seed:[5,4,3,1,4,0]},{
  hook:"Can three correct probability displays add up to 1.1? Decide what the numbers refer to and how they were recorded.",
  objective:"Recognise mutually exclusive events, add their probabilities and use a complete partition to find missing values.",
  success:"I can check overlap, solve for linked shares, change the sample space and explain a rounding discrepancy.",
  codes:"9Sp.01",
  homework:"Design a wheel with 15 equally likely numbered sectors in three colours. Give three mutually exclusive events and three events that overlap. Choose colour counts whose probabilities rounded to one decimal place sum to something other than 1. Show the exact check.",
  examples,notes:[
    ["One trial","Decide what counts as one possible outcome."],
    ["Mutually exclusive","If events cannot happen together, add their probabilities for ‘or’."],
    ["Partition","Disjoint events covering every possible outcome have total probability 1."],
    ["Overlap","Count shared outcomes once for ‘or’. Omit them entirely for ‘exactly one’."],
    ["Rounding","Check totals with exact fractions. Separate rounding errors may accumulate."]
  ]
});
