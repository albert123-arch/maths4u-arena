import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SpacesModel} from "./public-spaces-tools";

const {groups,cards,examples,section,ask}=lessonCards<SpacesModel>();
const grid="psGrid",event="psEvent",faces="psFaces",sample="psSample";
const reader="prob-sample-spaces";

section("One cell per outcome",reader,8,[1,3,5],"Write the first result down the side and the second across the top. Check that each ordered pair appears once.",
  ["A rectangular diagram","Two independent fair spinners have labels 1 to 2 and 1 to 3. Their six pairs are (1, 1), (1, 2), (1, 3), (2, 1), (2, 2) and (2, 3). Two pairs sum to 3, giving probability 2/6 = 1/3."]);
ask("Match the axes","The first fair spinner has labels 1 to 3. An independent fair spinner has labels 1 to 5. Draw a row for each first result. Enter the numbers of rows, columns and outcome cells, in order.",grid,[3,5,1,4],[3,5,15],
  "Leave the headings out of your count.","There are 3 possible first results. Each pairs with each of the 5 second results.","The grid has 3 rows, 5 columns and 3 × 5 = 15 equally likely cells.","ordered");
ask("Read one cell","A row label gives the first die score and a column label gives the second. For the pair (4, 2), enter the sum, the product and the absolute difference.",grid,[6,6,1,6],[6,8,2],
  "Keep the same row and column as you change the rule.","The sum is 4 + 2 = 6 and the product is 4 × 2 = 8.","The gap is the positive difference 4 − 2 = 2.","ordered");
ask("Reverse the order","A blue and a gold fair die numbered 1 to 6 are rolled independently. How many ordered pairs contain exactly one 2 and one 5? Enter the count, then the probability.",grid,[6,6,1,7],"2,1/18",
  "Record blue first, including when blue shows the larger number.","The possible pairs are (2, 5) and (5, 2). Other ways of making 7 do not count.","Two cells out of 36 give 1/18.","ordered");
ask("A repeated value","A fair four-sided die numbered 1 to 4 is thrown twice independently. Which statement explains why a sum of 5 is more likely than a sum of 8?",grid,[4,4,1,5],"Four cells make 5 and one makes 8",
  "Count the cells on each diagonal.","The pairs for 5 are (1, 4), (2, 3), (3, 2) and (4, 1).","Only (4, 4) gives 8. Each cell has the same chance.",["All sums are equally likely","Four cells make 5 and one makes 8","Two cells make 5 and two make 8","The larger total is always rarer"]);
ask("Short row, long column","A first spinner numbered 1 to 3 and a second numbered 1 to 5 are fair and independent. Find the probability that their sum is 6.",grid,[3,5,1,6],"1/5",
  "Look for a partner for each row label.","The pairs are (1, 5), (2, 4) and (3, 3).","Three out of 15 equally likely pairs give 1/5.");
ask("Can the first score be larger?","Two independent fair spinners give integers 1 to 2 and 1 to 4 respectively. Give the probability that the first score exceeds the second.",event,[2,4,5,1],"1/8",
  "A first score of 1 can never win.","Only (2, 1) has the first number greater.","The chance is one out of 2 × 4 = 8 pairs.");

section("Follow the diagonals",reader,9,[7,9,12],"Use independent fair dice numbered 1 to 6. Compare equal sums, gaps and diagonal regions.",
  ["A fixed difference","For a gap of 4 the smaller die can be 1 or 2. The pairs (1, 5), (2, 6) and their reversals give 4 favourable cells out of 36."]);
ask("Central total","Roll two ordinary fair dice independently. List the ways to make 7, then give the probability of this total.",grid,[6,6,1,7],"1/6",
  "Every first score has exactly one partner.","The pairs start at (1, 6) and end at (6, 1). There are 6 in all.","6/36 simplifies to 1/6.");
ask("At either end","Two independent fair dice are numbered 1 to 6. Find the probability of obtaining a total of either 3 or 11.",grid,[6,6,1,3],"1/9",
  "Reflect the low total into the opposite corner.","A total of 3 has (1, 2) and (2, 1). A total of 11 has (5, 6) and (6, 5).","Four of the 36 cells give 1/9.");
ask("Cross the threshold","Two ordinary fair dice are thrown independently. Find the probability that their sum is at least 10.",event,[6,6,1,10],"1/6",
  "Include 10 itself.","Totals of 10, 11 and 12 occur in 3, 2 and 1 cells.","There are 6 favourable cells out of 36, giving 1/6.");
ask("Identical scores","Two independent fair dice each show one of 1 to 6. Give the probabilities of a double and of two different scores, in order.",event,[6,6,6,3],"1/6,5/6",
  "The main diagonal contains every double.","There are 6 doubles among the 36 pairs, giving 1/6.","The other 30 pairs give 5/6.","ordered");
ask("Gap of two","Two ordinary fair dice are thrown independently. Find the probability that the larger score exceeds the smaller by exactly 2.",grid,[6,6,3,2],"2/9",
  "Use both sides of the diagonal.","There are 4 choices for the smaller value, from 1 to 4. Each can occur on either die.","The probability is 8/36 = 2/9.");
ask("First die wins","Two ordinary fair dice are rolled independently. Find the probability that the first shows a strictly larger score.",event,[6,6,5,1],"5/12",
  "Remove the doubles before using symmetry.","Of 36 cells, 6 are ties. The other 30 split equally between first-die wins and second-die wins.","15/36 = 5/12.");

section("Products and other scores",reader,8,[13,15,17],"Change the scoring rule without changing the pair of dice. List factor pairs inside the grid only.",
  ["Bound both factors","For a product of 18 on dice numbered 1 to 6, the pairs (1, 18) and (2, 9) are impossible. Only (3, 6) and (6, 3) belong to the grid."]);
ask("Product twelve","Two independent fair dice numbered 1 to 6 are rolled. Find the probability of a product of 12.",grid,[6,6,2,12],"1/9",
  "Both factors must be at most 6.","The four cells are (2, 6), (3, 4), (4, 3) and (6, 2).","The probability is 4/36 = 1/9.");
ask("Impossible product","Two ordinary dice each show 1 to 6. Select all products that cannot appear.",grid,[6,6,2,14],"14|22|28",
  "Look for a pair of allowed factors for each product.","15 = 3 × 5 and 24 = 4 × 6 can appear.","Each factorisation of 14, 22 or 28 needs a number greater than 6.",["14","15","22","24","28"]);
ask("Even product","Two ordinary fair dice are rolled independently. Give the probability that their product is even.",event,[6,6,2,2],"3/4",
  "The product is odd only when both factors are odd.","There are 3 × 3 = 9 odd products in the 36 cells.","The 27 remaining cells have even product. Their chance is 3/4.");
ask("Square-score trap","Two ordinary fair dice are thrown independently. A player says that a product of 16 can be made in two orders using 4 and 4. Find the actual probability of product 16.",grid,[6,6,2,16],"1/36",
  "Reversing a double gives the same cell.","The only valid factor pair is (4, 4).","One of 36 equally likely cells qualifies.");
ask("Keep the larger","Two ordinary fair dice are thrown independently. Keep the larger score or the common score on a double. Find the probability that the value kept is 4.",grid,[6,6,4,4],"7/36",
  "Start with the square containing pairs with both scores at most 4.","There are 4² = 16 pairs with neither score above 4. Of these, 3² = 9 have neither score above 3.","The difference leaves 7 out of 36 cells.");
ask("Two rules, one cell","Two ordinary dice give a total of 8 and a product of 15. Give the two scores in increasing order.",grid,[6,6,2,15],[3,5],
  "Find factors of 15, then check their sum.","The only allowed pair of factors is 3 and 5.","They add to 8. In increasing order the scores are 3, 5.","ordered");

section("Check both labels",reader,9,[19,21,23],"Trace the union of one row and one column. Test whether a score alone settles the event.",
  ["A shared cell","On two independent fair six-sided dice, a first score of 3 occupies a row of six cells and a second score of 3 occupies a column of six. Count (3, 3) once for at least one 3, or leave it out for exactly one 3."]);
ask("One or more","Two independent ordinary fair dice are thrown. Enter the probability of at least one 5 and then the probability of exactly one 5.",event,[6,6,3,5],"11/36,5/18",
  "Switch between the two rules. Track (5, 5).","The row and column together contain 6 + 6 − 1 = 11 cells.","Exclude (5, 5) for exactly one. The chances are 11/36 and 10/36 = 5/18.","ordered");
ask("One repeated label","Two independent spinners are numbered 1 to 4 and 1 to 5. Every sector on each spinner has equal chance. Find the probability that exactly one result is 2.",event,[4,5,4,2],"7/20",
  "Exclude the crossing of row 2 and column 2.","Four cells have only the first score equal to 2. Three have only the second score equal to 2.","The chance is 7 out of 20.");
ask("What does a seven tell you?","Two ordinary dice give a sum of 7. Which facts can you deduce from that sum alone?",grid,[6,6,1,7],"One score is odd and the other is even|The scores are different",
  "Test a double and compare (1, 6) with (3, 4).","An odd total requires opposite parities, so a double is impossible.","The two example pairs have different products and only one contains 6.",["One score is odd and the other is even","The scores are different","One die shows 6","The product is 12"]);
ask("Product and factor","Two ordinary fair dice are rolled independently. Find the probability that their product is 12 and that one die shows 4.",grid,[6,6,2,12],"1/18",
  "Inspect the labels of the cells giving 12.","The pairs (2, 6) and (6, 2) have no 4. Keep only (3, 4) and (4, 3).","Two pairs out of 36 give 1/18.");
ask("A factor of four","Two independent ordinary fair dice are rolled. Find the probability that the product is divisible by 4.",event,[6,6,2,4],"5/12",
  "A 4 is sufficient. Two factors of 2 can also combine.","At least one 4 occurs in 11 cells. With no 4, both scores must come from 2 and 6, giving 4 more cells.","The probability is 15/36 = 5/12.");
ask("Compare two events","For two independent ordinary fair dice, which event has the greater probability, a sum of 6 or a product of 6?",grid,[6,6,1,6],"Sum of 6",
  "Compare the cell counts on the same grid.","A sum of 6 has 5 pairs. A product of 6 has (1, 6), (2, 3), (3, 2) and (6, 1).","Five out of 36 exceeds four out of 36.",["Sum of 6","Product of 6","Equal probabilities"]);

section("Change the dice",reader,9,[25,27,29],"Read the face lists, including repeated labels. Each die has six equally likely physical faces, and the rolls are independent.",
  ["Two copies of a face label","On a die labelled 1, 1, 2, 2, 3, 3, there are two ways to roll a 2. Paired with an ordinary die, this gives two cells for the ordered result (2, 5)."]);
ask("Repeated rows","A fair die labelled 1, 1, 2, 2, 3, 3 is thrown independently with an ordinary fair die. Find the probability that the sum is 5.",faces,[2,1,1,5],"1/6",
  "List the possible second labels for first scores 1, 2 and 3.","The pairs of labels are (1, 4), (2, 3) and (3, 2). Each occurs in two rows.","Six out of 36 cells give 1/6.");
ask("Different labels, same number","Two independent fair dice each have faces labelled 1, 1, 2, 2, 3, 3. Give the probability that the scores match.",faces,[2,2,3,0],"1/3",
  "A matching pair has gap zero.","For each common label, two rows meet two columns. Each label gives 4 matches.","There are 12 matches altogether. 12/36 = 1/3.");
ask("Zero product","Two fair dice are rolled independently. Each has labels 0, 1, 1, 2, 2, 3. Find the probability of a zero product.",faces,[3,3,2,0],"11/36",
  "Locate the zero row and the zero column.","There are six zero products across the row and six down the column. The pair (0, 0) belongs to both.","Count 6 + 6 − 1 = 11 cells out of 36.");
ask("All even faces","A die labelled 2, 2, 4, 4, 6, 6 and an ordinary die numbered 1 to 6 are fair and rolled independently. What is the probability that their sum is odd?",faces,[4,1,1,7],"1/2",
  "The first score is always even.","The sum is odd exactly when the second score is 1, 3 or 5.","Three of six columns qualify, giving 18/36 = 1/2.");
ask("Choose a winning pair","A win requires a sum of 4. First use two independent ordinary fair dice. Then use two independent fair dice each labelled 1, 1, 2, 2, 3, 3. Enter the win probabilities in that order.",faces,[1,1,1,4],"1/12,1/3",
  "Keep the target at 4 and change both lists of faces.","The ordinary dice have just three winning pairs. Their probability is 3/36 = 1/12.",
  "Each pair of labels (1, 3), (2, 2) and (3, 1) now occurs four times. The probability rises to 12/36 = 1/3.","ordered");

section("Compare with a sample","prob-relative-frequency",9,[30,31,34],"Predict counts from the grid for two ordinary fair dice. Compare with repeated independent throws without replacing the model by the latest result.",
  ["A prediction for a total","A sum of 4 has three pairs. In 120 throws its expected count is ~120\\times3/36=10~. More or fewer than ten may appear."]);
ask("A small run","In 36 independent throws of two ordinary fair dice, the simulated Run 1 records nine totals of 7. Give the expected count of sevens and then their observed relative frequency.",sample,[7,36,1],"6,1/4",
  "The two counts have different sources.","Six of the 36 ordered pairs sum to 7, giving an expected count of 6.","The observed share is 9/36 = 1/4.","ordered");
ask("Sample winner","In Run 1 the first 36 throws give nine totals of 7 and ten totals of 8. Which conclusion is justified for these two ordinary fair dice?",sample,[8,36,1],"Eight leads in this sample but seven has more ordered pairs",
  "Separate the model bars from the observation bars.","There are six ways to make 7 and five to make 8.","In this run 8 occurs more often. The theoretical chance is still higher for 7.",["Eight must be more likely on the next throw","Eight leads in this sample but seven has more ordered pairs","The next total must be 7"]);
ask("A longer run","Over 360 independent throws of two ordinary fair dice, Run 1 records 49 totals of 7. By how many does this fall short of the expected number?",sample,[7,360,1],11,
  "Use probability 1/6.","360 ÷ 6 = 60 expected sevens.","60 − 49 = 11 fewer than expected.");
ask("Far corner","How many totals of 12 are expected when a pair of independent ordinary fair dice is thrown 180 times?",sample,[12,180,3],5,
  "Both faces must show a 6.","Only one of the 36 equally likely pairs works.","180 × 1/36 = 5.");
ask("Reconstruct the sample size","Two ordinary fair dice are thrown independently and repeatedly. The expected number of totals of 9 is 32. How many throws of the pair are planned?",sample,[9,36,2],288,
  "Count the cells making 9 before dividing.","The four pairs are (3, 6), (4, 5), (5, 4) and (6, 3). The probability is 1/9.","If one ninth of the planned total is 32, the total is 288.");

section("Exit check",reader,8,[35,36,37],"Build a rectangular grid, test a rule on both labels and predict a frequency.");
ask("Exit · rectangular grid","Two independent fair spinners have labels 1 to 4 and 1 to 6. Give the probability of a sum of 8.",grid,[4,6,1,8],"1/8",
  "There are only four possible first scores.","The successful pairs are (2, 6), (3, 5) and (4, 4).","3/24 simplifies to 1/8.");
ask("Exit · one four","A pair of ordinary fair dice is rolled independently. Find the probability that exactly one die shows 4.",event,[6,6,4,4],"5/18",
  "Exclude (4, 4) from both counts.","There are 5 ways with the first die showing 4 and 5 with the second.","10/36 = 5/18.");
ask("Exit · predict from a grid","How many sums of 5 are expected from 225 independent throws of two ordinary fair dice?",sample,[5,225,2],25,
  "Count the pairs before scaling.","There are four pairs for 5 out of 36. The chance is 1/9.","225 ÷ 9 = 25 expected totals of 5.");

export const spacesDeck=assemble(course[44],groups,cards,{model:grid,seed:[6,6,1,7]},{
  hook:"The totals 2 and 7 each have one name. Why might the same pair of dice produce one of them six times as often as the other?",
  objective:"Build a possibility diagram for two independent devices, count ordered pairs and compare theoretical and experimental frequencies.",
  success:"I can justify a denominator, select every qualifying cell once and check both labels when the score alone is inconclusive.",
  codes:"C8.3 / E8.3 · C8.2 / E8.2",
  homework:"Invent two six-faced dice using labels 1 to 6, allowing repeats. Choose a target sum. Draw the full grid and predict the number of wins in 72 throws. Change one face and explain exactly which cells change.",
  examples,
  notes:[
    ["Axes","The first result chooses a row. The second chooses a column. The pair (2, 5) is distinct from (5, 2)."],
    ["Equal shares","For independent devices with equally likely positions, each pair of positions has the same probability. An m by n diagram contains mn cells."],
    ["Scores","Many pairs can share a sum, product or difference. A gap is the absolute difference. A double occupies just one cell for each matching pair of face positions."],
    ["Ordinary dice","An ordinary fair die here has six faces numbered 1 to 6. The model for a pair of such dice assumes independent rolls."],
    ["Compare","Multiply the share of favourable pairs by the number of throws for the expected count. Changing the run number changes the simulated sample. Extending one run preserves its earlier throws."]
  ]
});
