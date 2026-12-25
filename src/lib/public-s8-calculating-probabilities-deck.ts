import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-probability-models";

const wheel="s8EventWheel",scale="s8EventScale",grid="s8PairGrid",bars="s8SumBars",coin="s8CoinDie",tree="s8FlipPaths",draw="s8DigitDraw";
section("Getting started · what is equally likely?",reader,6,[1,7,10],
  "An outcome is one possible result. An event is a collection of outcomes. When each outcome has the same chance, divide the number in the event by the total number of outcomes.",
  ["A choice of badges","A bag holds five identical discs with a star and two identical discs with a moon. Mix and draw one without looking. There are seven equally likely discs. The probability of a moon is ~2/7~, even though there are only two symbols."]);
ask("Pointer on a dot","A fair spinner has three marked and five plain sectors of equal size. What is the probability of a marked sector?",wheel,[3,5,1],"3/8",
  "Count all the sectors before choosing a denominator.","Each of eight equal sectors has chance ~1/8~.","Three sectors show a dot, giving ~3/8~.");
ask("One more mark","A wheel has three marked and five plain equal sectors. Mark one of the plain sectors. What is the new probability of a mark?",wheel,[4,4,3],"1/2",
  "The number of sectors stays fixed.","Four sectors now have marks and four are plain.","The marked chance is ~4/8=1/2~.");
ask("Two blue faces","A fair cube has two blue faces, one gold and three white. Find the chance of blue.",wheel,[2,4,4],"1/3",
  "Count faces, not colour names.","Six faces have equal chances.","Blue occupies two, so ~P(\\text{blue})=2/6=1/3~.");
ask("Choose a colour fairly","A fair six-faced die has two blue faces, one gold and three white. Which events have the same probability?",wheel,[3,3,2],"White and non-white",
  "Compare the face counts for each claim.","The three white faces match the two blue and one gold together.","White and non-white each have probability ~1/2~.",["Blue and gold","White and blue","White and non-white"]);
ask("Faces with numbers","A fair cube shows 2, 2, 3, 5, 5 and 5. Give the probability of a prime number.",scale,[1000,0],1,
  "Check whether 2 is prime.","Every face is 2, 3 or 5. Each has exactly two positive factors.","All six faces qualify, so the event is certain.");
ask("Labels hide the weights","A fair cube shows 2, 2, 3, 5, 5 and 5. Find the probabilities of 2 and of 3 in that order.",wheel,[2,4,6],["1/3","1/6"],
  "Count how often each number occurs.","Two faces show 2 and one face shows 3.","The chances are ~2/6=1/3~ and ~1/6~.","ordered");
ask("Select a courier","A team has seven cyclists and five runners. Each name goes into a hat once. One name is drawn fairly. Find the chance of choosing a runner.",wheel,[5,7,7],"5/12",
  "There are twelve different names.","The five runners occupy five of the twelve equal chances.","The probability is ~5/12~.");
ask("Choose a move","A player uses a six-sector fair spinner to pick a move. Three sectors say jump, two say turn and one says wait. Which is more likely, jump or either of the other moves together?",wheel,[3,3,1],"Equal chances",
  "Combine the two smaller groups.","Turn and wait together occupy three sectors.","Jump also has three sectors. Both have chance ~1/2~.",["Jump","Turn or wait","Equal chances"]);
ask("What the record tells you","A fair spinner has five equal sectors, one with a key. Four of the last ten spins gave a key. Give the theoretical probability and the observed fraction, in order.",wheel,[1,4,5],["1/5","2/5"],
  "The model uses sectors. The record uses spins.","One of five sectors gives the theoretical probability ~1/5~.","The recorded fraction is ~4/10=2/5~. Short runs can differ from the model.","ordered");
ask("What the record cannot tell you","A fair wheel has one key sector out of five equal sectors. It just missed the key eight times. The spins are independent. What is the probability of a key next?",wheel,[1,4,3],"1/5",
  "Does a previous spin change the wheel?","Independent means that knowing those results does not change the next chance.","There is still one key sector out of five, giving ~1/5~.");

section("Use the missing part",reader,5,[11,14,17],
  "The complement of an event contains every outcome outside it. Exactly one of the event and its complement happens, so their probabilities add to 1.",
  ["Booking a court","The probability that a court is free is ~0.64~. Free and occupied cover all cases with no overlap. The chance that it is occupied is ~1-0.64=0.36~."]);
ask("Miss the ferry","The probability of catching a ferry is 0.83. Find the probability of missing it.",scale,[830,0],"0.17",
  "Catching and missing fill one whole.","Write one as 100 hundredths.","Subtract 83 hundredths to leave 17 hundredths, or ~0.17~.");
ask("A working light","The probability of a faulty light is 0.007. What is the probability it works?",scale,[7,1],"0.993",
  "Keep three decimal places.","There are seven faulty parts in a thousand on the probability scale.","The working part is ~1-0.007=0.993~.");
ask("A late bus","A bus has probability ~7/11~ of being on time or early. Find the probability it is late.",wheel,[7,4,2],"4/11",
  "Early is already included.","The whole is ~11/11~.","The remaining chance is ~11/11-7/11=4/11~.");
ask("Is winning enough?","A match can end in a win, draw or loss. Which event is the complement of a win?",wheel,[5,4,1],"Draw or loss",
  "Include every result that is not a win.","A draw rules out a win just as a loss does.","Together draw and loss cover every non-win without overlap.",["Loss","Draw","Draw or loss"]);
ask("Find the missing probability","A delivery is early with probability 0.18 and late with probability 0.09. It is otherwise on time. Find the probability of being on time.",scale,[270,0],"0.73",
  "Early and late cannot occur together.","The chance of missing the agreed time is ~0.18+0.09=0.27~.","The chance of being on time is ~1-0.27=0.73~.");
ask("Second attempt","A sensor works with probability 0.94 on each independent attempt. It failed on the first attempt. Find the probability that it fails on the second.",scale,[940,0],"0.06",
  "The first failure does not change the second trial.","Each attempt has failure probability ~1-0.94~.","Independence keeps that probability at ~0.06~.");
ask("The halfway point","An event is as likely as its complement. Find its probability.",scale,[500,1],"1/2",
  "Split one whole into two equal parts.","If each chance is ~p~, then ~2p=1~.","Dividing by two gives ~p=1/2~.");

section("A place for every pair",reader,8,[18,20,23,32],
  "Independent choices leave each other's probabilities unchanged. For two independent fair devices, put the first result down the side and the second across the top. The cells are equally likely, and only one cell occurs.",
  ["Two gates and five lanes","Choose a gate and then a lane independently and uniformly. Each gate gives five choices. There are ~2\\times5=10~ ordered pairs. The chance of gate 2 and lane 4 is ~1/10~."]);
ask("Route through two doors","A robot independently chooses one of three entrances and one of four exits, each choice fair. How many entrance–exit pairs are there?",grid,[3,4,4,2,0],12,
  "Give each entrance its own row.","Each of three rows contains four available exits.","The grid contains ~3\\times4=12~ pairs.");
ask("One special route","A fair selector picks one of three entrances and independently one of four exits. Find the chance of entrance 3 followed by exit 4.",grid,[3,4,1,12,0],"1/12",
  "A particular pair occupies one cell.","There are ~3\\times4=12~ equally likely cells. Find row 3, column 4.","Just one cell gives the requested route, so its chance is ~1/12~.");
ask("The order matters","Two independent fair spinners both show 1, 2, 3 in equal sectors. Find the probability of getting a 1 and a 3 in either order.",grid,[3,3,2,2,0],"2/9",
  "Label the devices A and B.","Both ~ (1,3) ~ and ~ (3,1) ~ qualify.","There are two qualifying cells in the nine-cell grid, giving ~2/9~.");
ask("The repeated pair","Two independent fair spinners each have equal sectors 1, 2 and 3. What is the probability of two 2s?",grid,[3,3,1,4,0],"1/9",
  "Swapping identical scores does not make a different pair.","Row 2 meets column 2 in just one cell.","With nine equally likely pairs the chance is ~1/9~.");
ask("Only the first matters","Two independent uniform choices give a row from 1 to 4 and a column from 1 to 5. Find the probability that the row is 3.",grid,[4,5,4,3,0],"1/4",
  "Include every column in row 3.","Five cells in the selected row qualify out of twenty.","The probability is ~5/20=1/4~.");
ask("Same number in both","Choose a row from 1 to 4 and a column from 1 to 5 independently and uniformly. Find the probability that the numbers match.",grid,[4,5,2,1,1],"1/5",
  "The largest possible match is 4.","Only ~(1,1),(2,2),(3,3),(4,4)~ match.","There are four matches out of twenty pairs, so ~4/20=1/5~.");
ask("No match","Choose independently and uniformly from 1 to 4 and from 1 to 5. What is the probability of different numbers?",grid,[4,5,2,1,1],"4/5",
  "Count equal numbers first.","Four of the twenty ordered pairs have the same number.","The other sixteen give a probability of ~16/20=4/5~.");
ask("Two columns remain","A game chooses a row from 1 to 4 and a column from 1 to 5 fairly and independently. Find the probability of column 4 or 5.",grid,[4,5,5,3,2],"2/5",
  "Each column has four possible rows.","The two columns have eight pairs between them.","Divide by the twenty cells to get ~8/20=2/5~.");
ask("Select a blank tile","A sack has five triangle tiles, seven circles and four blanks. One of the sixteen tiles is drawn uniformly. Find the chance of a blank.",wheel,[4,12,5],"1/4",
  "Keep all three groups in the denominator.","Four out of the sixteen tiles are blank.","Divide both parts of ~4/16~ by four to get ~1/4~.");
ask("Draw a symbol","From a set of five triangle tiles, seven circles and four blanks, choose one tile uniformly. Find the probability of getting a symbol.",wheel,[12,4,5],"3/4",
  "Triangle or circle is the complement of blank.","There are twelve symbol tiles and sixteen tiles altogether.","The probability is ~12/16=3/4~.");
ask("Add blank tiles","A bag holds twelve symbol tiles and four blank tiles. How many extra blanks make a symbol and a blank equally likely on a uniform draw?",wheel,[12,4,2],8,
  "The number of symbols stays at twelve.","A fair split needs twelve blanks too.","The bag already has four, so add ~12-4=8~.");
ask("Strict or inclusive?","One ticket is chosen uniformly from 1 to 12. Which event is the complement of getting a number below 5?",wheel,[4,8,6],"At least 5",
  "Decide which side contains 5.","The first event contains 1, 2, 3 and 4.","The complement starts with 5 and continues up to 12.",["Above 5","At least 5","At most 5"]);
ask("Include the end point","A ticket is drawn fairly from 1 to 12. Give the probabilities of a number below 5 and a number at most 5, in order.",wheel,[5,7,6],["1/3","5/12"],
  "One event includes 5.","Below 5 covers four tickets, so ~4/12=1/3~.","At most 5 adds one ticket and gives ~5/12~.","ordered");
ask("Which partition works?","A fair die has faces numbered from 1 to 6. Which pair of events covers the die with no overlap?",wheel,[2,4,1],"Below 3 and at least 3",
  "Each number must occur once.","Below 3 gives 1 and 2. At least 3 gives 3, 4, 5 and 6.","The sets do not overlap and leave no gaps.",["Even and above 4","Below 3 and at least 3","Below 3 and above 3"]);
ask("Same total, wrong conclusion","On a fair six-sided die the events even and above 3 each have probability one half. Are they complementary?",wheel,[3,3,4],"No, they overlap",
  "Check what happens to 4.","Both events contain 4 and 6. Neither contains 1 or 3.","Adding to one alone is insufficient. The two events must cover each outcome once.",["Yes, they add to 1","No, they overlap","Yes, both are possible"]);
ask("Find the common outcomes","A fair die is numbered 1 to 6. Find the probability that the score is both even and above 3.",wheel,[2,4,2],"1/3",
  "Apply both conditions to each face.","Only 4 and 6 meet both conditions.","Two of six faces give ~2/6=1/3~.");
ask("Avoid double counting","A fair die is numbered 1 to 6. Find the probability that the score is even or above 3, including scores that meet both conditions.",wheel,[4,2,4],"2/3",
  "List the faces once each.","Combine 2, 4, 6 with 4, 5, 6 to obtain 2, 4, 5, 6.","There are four distinct faces, giving ~4/6=2/3~.");
ask("Neither event","A fair die is numbered 1 to 6. Find the probability that the result is neither even nor above 3.",wheel,[2,4,1],"1/3",
  "Keep odd faces at most 3.","Only 1 and 3 remain.","They have probability ~2/6=1/3~. This completes the whole with ~2/3~.");

section("Read two dice as a grid",reader,10,[36,39,42,50,54],
  "Two fair dice rolled independently give 36 equally likely ordered pairs. The totals do not have equal chances. Each total runs along a diagonal of the addition grid.",
  ["A total of five","Start the first die at 1 and increase it. The pairs ~(1,4),(2,3),(3,2),(4,1)~ each give five. The chance is ~4/36=1/9~. A zero on a die would be impossible."]);
const dice="Roll two independent fair dice numbered 1 to 6. ";
ask("Count the cells",dice+"How many ordered pairs are possible?",grid,[6,6,0,5,0],36,
  "Use a row for each result on the first die.","There are six possible second results for each first result.","The product ~6\\times6=36~ counts the cells.");
ask("The smallest total",dice+"Find the smallest total and its probability, in order.",bars,[6,6,2],[2,"1/36"],
  "Start both dice at their minimum.","Only ~(1,1)~ gives the smallest total, 2.","One pair out of 36 gives ~1/36~.","ordered");
ask("The largest total",dice+"How many pairs give the maximum total? Give the total and then the count.",bars,[6,6,12],[12,1],
  "Each score is at most 6.","The sum cannot exceed ~6+6=12~.","Only the pair ~(6,6)~ achieves 12.","ordered");
const totalChance=(title:string,target:number,count:number,prob:string,range:string)=>
  ask(title,dice+"Find the probability of a total of "+target+".",grid,[6,6,0,target,0],prob,
    "Choose a first score, then subtract it from the required total.","The first score can be "+range+". Each of these gives exactly one valid second score.",
    "There are "+count+" suitable pairs out of 36, so the chance is ~"+prob+"~.");
totalChance("A short diagonal",4,3,"1/12","1, 2 or 3");
totalChance("Over the middle",9,4,"1/9","3, 4, 5 or 6");
totalChance("A full diagonal",7,6,"1/6","any integer from 1 to 6");
ask("One total or eleven",dice+"There are eleven totals from 2 to 12. Why is the chance of 11 different from one eleventh?",bars,[6,6,11],"Totals use different numbers of pairs",
  "Count the pairs giving 11.","Only ~(5,6)~ and ~(6,5)~ give 11. Six pairs give 7.","It is the pairs that are equally likely. The chance of 11 is ~2/36=1/18~.",["Totals use different numbers of pairs","The dice must be biased","Eleven cannot occur"]);
ask("Below five",dice+"Find the chance that the sum is below 5.",grid,[6,6,0,5,1],"1/6",
  "Use totals 2, 3 and 4.","They have one, two and three pairs.","The six favourable cells give ~6/36=1/6~.");
ask("At least ten",dice+"Find the probability that the total is at least 10.",grid,[6,6,0,9,2],"1/6",
  "Start the list at 10.","Totals 10, 11 and 12 have three, two and one pairs.","Thus ~P=6/36=1/6~.");
ask("From six to eight",dice+"Find the chance of a total from 6 to 8 inclusive.",bars,[6,6,7],"4/9",
  "Use the three central bars.","Totals 6, 7, 8 occur in five, six and five ways.","Their combined probability is ~16/36=4/9~.");
ask("Outside the middle three",dice+"Find the probability of a sum below 6 or above 8.",bars,[6,6,7],"5/9",
  "Use the complement of totals 6, 7 and 8.","The three middle totals use ~5+6+5=16~ cells.","The other twenty cells give ~20/36=5/9~.");
ask("Even sum",dice+"What is the chance of an even sum?",grid,[6,6,0,2,3],"1/2",
  "An even sum has two odd scores or two even scores.","Odd–odd gives nine pairs. Even–even gives another nine.","The probability is ~18/36=1/2~.");
ask("Doubles",dice+"Find the chance of equal scores.",grid,[6,6,2,1,1],"1/6",
  "Look along the main diagonal.","There are six possibilities from ~(1,1)~ to ~(6,6)~.","Their combined probability is ~6/36=1/6~.");
ask("One apart",dice+"Find the probability that the scores differ by exactly 1.",grid,[6,6,2,1,0],"5/18",
  "Count both orders for each adjacent pair of numbers.","There are five consecutive pairs from 1 and 2 through 5 and 6.","Ten ordered pairs give ~10/36=5/18~.");
ask("A disputed prize",dice+"Red wins on 7. Blue wins on 4 or 10. Compare their chances.",bars,[6,6,7],"Equal",
  "Count cells for each prize.","Seven uses six pairs. Four and ten each use three.","Both prizes have probability ~6/36=1/6~. The game can also have no winner.",["Red higher","Blue higher","Equal"]);
ask("A round without a winner",dice+"A prize is won only for 4, 7 or 10. What is the chance of no prize?",grid,[6,6,0,7,0],"2/3",
  "Add the three winning counts first.","There are ~3+6+3=12~ winning pairs.","The other 24 pairs give ~24/36=2/3~.");
ask("Repair the rule",dice+"Red wins on 7. Blue already wins on 11. Which extra total would make their chances equal?",bars,[6,6,11],"9",
  "Blue needs four more cells.","Seven has six pairs and eleven has two.","Nine has four pairs, so eleven and nine together have six.",["6","8","9","12"]);
ask("Mirror a total",dice+"Replace each score by 7 minus that score. What total does a pair adding to 3 become?",bars,[6,6,3],11,
  "Write the new total before substituting.","The new sum is ~(7-a)+(7-b)=14-(a+b)~.","If ~a+b=3~, the new sum is 11. This pairs up the two ends of the chart.");
ask("Test the generalisation",dice+"If total 6 has five pairs, what is the probability of total 8? Use the reflection in 7.",bars,[6,6,8],"5/36",
  "Matching totals add to 14.","Turning each face into 7 minus itself sends every pair with sum 6 to one pair with sum 8.","Reversing the change is possible, so both have five pairs and probability ~5/36~.");
ask("At least one six",dice+"Find the chance of at least one 6.",grid,[6,6,3,6,0],"11/36",
  "Count pairs with no six first.","There are ~5\\times5=25~ pairs with no six.","The remaining ~36-25=11~ give ~11/36~. The double six is included only once.");

section("Cross two different devices",reader,6,[56,59,63],
  "Use one row for heads and one for tails. Each column is a die face. For the complement of a combined event, keep every cell outside the entire selected region.",
  ["A coin and a four-sector wheel","The independent fair devices give eight pairs. Heads with a number above 2 covers two pairs. Its complement includes all four tails pairs plus heads with 1 or 2, so its probability is ~6/8=3/4~."]);
const toss="Toss a fair coin and independently roll a fair die numbered 1 to 6. ";
ask("Two rows",toss+"How many equally likely joint results are there?",coin,[0,1,6],12,
  "Use two rows and six columns.","Heads can accompany each face and tails can accompany each face.","The grid contains ~2\\times6=12~ outcomes.");
ask("Tails with a five",toss+"Find the chance of tails and a 5.",coin,[2,5,5],"1/12",
  "Only one cell has both labels.","Cross the tails row with column 5.","One cell out of twelve gives ~1/12~.");
ask("The coin is free",toss+"Find the probability of a 5 with either coin result.",coin,[0,5,5],"1/6",
  "Allow both rows.","There are two cells in the column for 5.","The chance is ~2/12=1/6~.");
ask("A high score with heads",toss+"Find the probability of heads and a number greater than 3.",coin,[1,4,6],"1/4",
  "Keep one row and the last three columns.","The favourable results are H4, H5 and H6.","The probability is ~3/12=1/4~.");
ask("A low score with tails",toss+"Find the probability of tails and a number below 3.",coin,[2,1,2],"1/6",
  "Exclude 3 itself.","T1 and T2 are the only favourable outcomes.","Two cells give ~2/12=1/6~.");
ask("An even face with tails",toss+"What is the probability of tails and an even face?",coin,[2,1,6],"1/4",
  "Select alternate columns in the tails row.","The three results T2, T4 and T6 qualify.","Three cells give ~3/12=1/4~.");
ask("Both middle columns",toss+"Find the chance that the face is 3 or 4.",coin,[0,3,4],"1/3",
  "Each selected column contains two pairs.","H3, T3, H4 and T4 qualify.","The chance is ~4/12=1/3~.");
ask("Outside a rectangle",toss+"A point is won for heads and at least 4. What is the chance of no point?",coin,[1,4,6],"3/4",
  "Keep all the tails outcomes as well as low scores with heads.","Only H4, H5 and H6 win.","Nine of the twelve outcomes do not win, so ~P=3/4~.");
ask("Check an alleged complement",toss+"Sam says tails with a score below 4 is the complement of heads with 4 or more. Which result below shows that both descriptions can fail?",coin,[1,4,6],"H2",
  "Here low means below 4. Look for an outcome outside both groups.","H2 is heads with a low score.","It is in neither group, so the proposed complement misses a case.",["H5","H2","T1","T3"]);
ask("A row or a column",toss+"Find the probability of heads or a 6, including both.",coin,[1,6,6],"7/12",
  "Start with all the heads cases. Which extra cell is needed?","Six heads results qualify. H6 is already among them.","Add T6 to get seven different outcomes, giving ~7/12~.");
ask("Neither heads nor six",toss+"What is the probability of neither heads nor a 6?",coin,[2,1,5],"5/12",
  "Exclude the heads row and the last column.","The remaining results are T1 to T5.","Their combined probability is ~5/12~.");
ask("A fair scoring rule",toss+"Win on H1, H2 and on tails with a number at least k. Which integer k from 1 to 6 gives a chance of winning of one half?",coin,[2,3,6],3,
  "A fair chance needs six winning cells.","The two heads cells leave four tails cells to find.","The four largest faces are 3, 4, 5 and 6. Thus ~k=3~.");

section("Keep the pairs, change the score",reader,8,[68,74,77],
  "With two fair independent spinners the chance of each ordered pair stays fixed. Changing addition to multiplication changes which pairs score the same value. Keep the same row and column labels.",
  ["A two by three game","Choose a number from 1 to 2 and independently another from 1 to 3, uniformly. Sum 4 occurs for ~(1,3),(2,2)~. Product 4 occurs only for ~(2,2)~. The probabilities are ~2/6~ and ~1/6~."]);
const spin="Spin two independent fair wheels A (1, 2, 3) and B (1, 2, 3, 4) with equal sectors. ";
ask("A rectangular sample space",spin+"How many ordered pairs are equally likely?",grid,[3,4,0,3,0],12,
  "Place the A values down the side.","Each of three rows has four columns.","Multiplying gives twelve cells.");
ask("Smallest sum",spin+"Find the probability that the sum is 2.",grid,[3,4,0,2,0],"1/12",
  "Both scores must be as small as possible.","Only ~(1,1)~ works.","The chance is ~1/12~.");
ask("Two central sums",spin+"Give the probabilities of sum 4 and sum 5, in that order.",bars,[3,4,4],["1/4","1/4"],
  "Try each A score in turn.","Sum 4 uses ~(1,3),(2,2),(3,1)~. Sum 5 uses ~(1,4),(2,3),(3,2)~.","Each has three ways out of twelve, giving ~1/4~ each.","ordered");
ask("Sum above five",spin+"Find the chance that the sum exceeds 5.",grid,[3,4,0,5,2],"1/4",
  "Include only totals 6 and 7.","The pairs are ~(2,4),(3,3),(3,4)~.","The three pairs have combined chance ~3/12=1/4~.");
ask("Sum divisible by three",spin+"Find the probability that the sum is divisible by 3.",grid,[3,4,0,3,3],"1/3",
  "Check the sums 3 and 6.","Sum 3 occurs twice. Sum 6 also occurs twice.","Four of twelve pairs give ~1/3~.");
ask("How many different totals?",spin+"How many distinct sums occur?",bars,[3,4,5],6,
  "Read from the lowest sum to the highest.","The sums are 2, 3, 4, 5, 6 and 7.","There are six different totals, from twelve ordered pairs.");
ask("Swap to multiplication",spin+"How many pairs give a product of 4?",grid,[3,4,1,4,0],2,
  "Check the factors of 4 and the labels on A.","The pairs are ~(1,4)~ and ~(2,2)~.","The reverse ~(4,1)~ is impossible because A ends at 3. There are two pairs.");
ask("Product of six",spin+"Find the probability of a product of 6.",grid,[3,4,1,6,0],"1/6",
  "Neither spinner shows 6.","The pairs ~(2,3)~ and ~(3,2)~ both work.","The chance is ~2/12=1/6~.");
ask("A missing factor",spin+"Find the probability of a product of 5.",grid,[3,4,1,5,0],0,
  "Five is prime.","The only positive factors are 1 and 5. Neither wheel contains 5.","No cell works, so the probability is 0.");
ask("An even product",spin+"Find the chance that the product is even.",grid,[3,4,1,2,3],"2/3",
  "It is quicker to count the odd products.","Both numbers must be odd for an odd product. There are two odd choices on each wheel.","Four pairs are odd, leaving eight even products. The chance is ~8/12=2/3~.");
ask("A product above six",spin+"What is the probability of a product greater than 6?",grid,[3,4,1,6,2],"1/4",
  "Read across each row of the multiplication grid.","The products above 6 are 8, 9 and 12, each in one cell.","Three cells give ~3/12=1/4~.");
ask("Count the product labels",spin+"How many different products occur?",grid,[3,4,1,4,0],8,
  "Make a list and cross out each repeated product.","Row 1 gives 1, 2, 3 and 4. Row 2 adds 6 and 8. Row 3 adds 9 and 12.","There are eight different products.");
ask("A choice of scoring rule",spin+"You win by scoring 4. Which rule gives a higher chance?",grid,[3,4,0,4,0],"Addition",
  "Compare the counts in the same grid.","Addition gives three pairs. Multiplication gives two pairs.","Both denominators are 12. Addition has the higher chance.",["Addition","Multiplication","Equal"]);
ask("An unchanged result",spin+"Which pair gives the same score when added or multiplied?",grid,[3,4,1,4,0],"(2, 2)",
  "Compare sum and product within each cell.","For ~(2,2)~, both scores equal 4. With a 1 the sum always exceeds the product.","The remaining pairs with both numbers above 1 all give a larger product.",["(1, 3)","(2, 2)","(2, 4)","(3, 3)"]);
ask("Higher by multiplying",spin+"Find the probability that the product is greater than the sum.",grid,[3,4,1,4,2],"5/12",
  "Eliminate all pairs containing 1. Check the tie.","The pairs with both scores above 1 form a two-by-three rectangle. Only ~(2,2)~ ties.","Five pairs remain, giving ~5/12~.");
ask("One point for a match",spin+"Find the probability that A and B show different numbers.",grid,[3,4,2,1,1],"3/4",
  "Count equal pairs in the short diagonal.","Only ~(1,1),(2,2),(3,3)~ match.","Nine of twelve differ, giving ~3/4~.");
ask("Build a balanced game",spin+"Win when the total is at most k. Which integer k gives probability one half?",grid,[3,4,0,5,1],4,
  "Choose six of the twelve pairs, starting with the lowest sums.","Sums 2, 3, 4 occur in one, two and three cells.","The running total reaches six at ~k=4~.");

section("Lists, grids and trees",reader,8,[85,88,92,99],
  "Write H for heads and T for tails. A tree adds two branches for each independent toss of a fair coin. Its leaves are complete sequences. Count leaves before grouping them by the number of heads.",
  ["A list for two tosses","Keep the first letter fixed while listing the second. HH, HT, TH and TT are four equally likely paths. Exactly one head has probability ~2/4=1/2~."]);
const three="Toss a fair coin independently three times. ";
ask("Grow the tree",three+"How many different sequences can occur?",tree,[3,1,0],8,
  "Each branch splits in two again.","The counts after one, two and three tosses are 2, 4 and 8.","There are ~2^3=8~ equally likely sequences.");
ask("A specified order",three+"Find the probability of HTH in that exact order.",tree,[3,2,4],"1/8",
  "Read one path from left to right.","There is only one path with H first, T second and H last.","One path out of eight gives ~1/8~.");
ask("No heads",three+"Find the probability of no heads.",tree,[3,0,0],"1/8",
  "No heads means tails every time.","Only TTT has zero heads.","The chance is ~1/8~.");
ask("Exactly one head",three+"Find the probability of exactly one head.",tree,[3,1,0],"3/8",
  "Try each possible position for H.","HTT, THT and TTH are the three ways.","The probability is ~3/8~.");
ask("Exactly two heads",three+"Find the probability of exactly two heads.",tree,[3,2,0],"3/8",
  "Place the single tail.","THH, HTH and HHT are three distinct paths.","They give probability ~3/8~.");
ask("Include the third head",three+"Find the chance of at least two heads.",tree,[3,2,1],"1/2",
  "Add the case HHH to the two-head paths.","There are three ways to have two heads and one way to have three.","Four paths out of eight give ~1/2~.");
ask("At least one tail",three+"Find the chance of at least one tail.",tree,[3,3,0],"7/8",
  "Count its complement.","The only path with no tail is HHH.","Subtract ~1/8~ from 1 to obtain ~7/8~.");
ask("A missing leaf",three+"A list reads HHH, HHT, HTH, HTT, THH, THT, TTT. Which path is missing?",tree,[3,1,0],"TTH",
  "Group the paths by their first two letters.","The prefixes HH, HT and TH each have both endings. TT has only T.","TTH is missing.",["THT","TTH","HTT","HHT"]);
ask("First and last agree",three+"Find the probability that the first and last faces match.",tree,[3,1,3],"1/2",
  "Keep the middle face free.","HHH, HTH, THT and TTT have matching ends.","Four of eight paths give ~1/2~.");
ask("A change every time",three+"Find the probability that consecutive faces always differ.",tree,[3,1,4],"1/4",
  "Choose the first face. The other two are then fixed.","HTH and THT are the only alternating paths.","The probability is ~2/8=1/4~.");
ask("Match the representation",three+"Which record keeps all the information needed to decide whether the first and last faces agree?",tree,[3,2,3],"Ordered sequences",
  "Compare HHT and HTH.","Each has two heads, but only HTH has matching ends.","A count of heads loses the positions. Ordered sequences keep them.",["Number of heads","Number of tails","Ordered sequences"]);
ask("One more toss","Four independent tosses of a fair coin give how many paths and how many with heads first?",tree,[4,1,2],[16,8],
  "Fix the first branch for the second count.","Four tosses give ~2^4=16~ paths.","After a first H, three choices remain to be made, giving ~2^3=8~ paths.","ordered");
ask("Four tosses and a pair","Toss a fair coin four times independently. Find the probability of exactly two heads.",tree,[4,2,0],"3/8",
  "List the possible positions of the heads.","The pairs of positions are 12, 13, 14, 23, 24 and 34.","Six paths out of sixteen give ~6/16=3/8~.");
ask("A strict majority","Toss a fair coin four times independently. What is the probability of more heads than tails?",tree,[4,3,1],"5/16",
  "An equal split does not count.","Three heads have four possible orders, and four heads have one.","Five of the sixteen paths qualify, giving ~5/16~.");
ask("Critique a shortcut","A pupil says the chance of two heads in four independent fair tosses is one fifth because 0, 1, 2, 3 or 4 heads are possible. How many paths give 0 heads and how many give 2?",tree,[4,2,0],[1,6],
  "Compare the sizes of two groups of leaves.","Only TTTT gives zero heads. Choosing two head positions gives six sequences.","The counts 1 and 6 are different. The five possible head counts are not equally likely.","ordered");

section("Draw digits without replacement",reader,6,[100,104,113],
  "Picking a card changes the next choices. Choose uniformly among the remaining cards at every step. All complete arrangements of the same length have equal chances because each follows the same pattern of choices.",
  ["Digits 2, 5 and 7","Draw two different cards in order. The possible numbers are 25, 27, 52, 57, 72 and 75. There are ~3\\times2=6~. Only 52 and 72 are even, so the chance is ~2/6=1/3~."]);
const pick="Draw from 1, 3, 4, 8 without replacement, choosing uniformly each time. ";
const twoDigits=pick+"Read two cards in order as a number. ",threeDigits=pick+"Read three cards in order as a number. ";
ask("Leave one place empty",twoDigits+"How many choices are there for the first digit and then for the second?",draw,[2,6,30],[4,3],
  "Put the first card aside.","All four cards are available at the first draw.","One card is used, leaving three choices for the second.","ordered");
ask("All two-digit numbers",twoDigits+"How many different numbers are possible?",draw,[2,6,45],12,
  "List by tens digit.","Each of the four possible tens digits has three different endings.","There are ~4\\times3=12~ numbers.");
ask("Begin with four",twoDigits+"Find the probability that the number starts with 4.",draw,[2,6,40],"1/4",
  "Look at the row beginning with 4.","The three numbers are 41, 43 and 48.","Three of twelve give ~1/4~.");
ask("An even ending",twoDigits+"Find the probability of an even number.",draw,[2,0,50],"1/2",
  "Fix the last digit first.","Ending with 4 gives three numbers. Ending with 8 gives three more.","Six of twelve are even, so the chance is ~1/2~.");
ask("Cross a threshold",twoDigits+"Find the probability that the number is above 43.",draw,[2,3,43],"1/3",
  "Exclude 43. Check the rest of the forties and all the eighties.","The numbers are 48, 81, 83 and 84.","Four of twelve give ~1/3~.");
ask("Factor test",twoDigits+"Find the chance that the number is a multiple of 3.",draw,[2,1,50],"1/3",
  "Check digit sums for divisibility by 3.","The pairs of digits 1 and 8, or 4 and 8, each work in both orders.","The four numbers 18, 81, 48 and 84 give ~4/12=1/3~.");
ask("A particular digit",twoDigits+"Find the probability that the number contains 1.",draw,[2,5,50],"1/2",
  "Allow 1 in either position.","There are three possibilities beginning with 1 and three ending with 1.","No number appears in both groups. The chance is ~6/12=1/2~.");
ask("Three places",threeDigits+"How many different numbers are possible?",draw,[3,6,400],24,
  "Use another factor for the final draw.","The first two positions give twelve ordered pairs. Each has two remaining choices.","The count is ~4\\times3\\times2=24~.");
ask("Below four hundred",threeDigits+"Find the chance that the number is less than 400.",draw,[3,2,400],"1/2",
  "Identify the possible hundreds digits.","Hundreds digits 1 and 3 give six numbers each.","Twelve of the 24 numbers qualify, giving ~1/2~.");
ask("Over eight hundred and thirty",threeDigits+"Find the probability of a number above 830.",draw,[3,3,830],"1/6",
  "Only the row beginning with 8 can help.","The numbers are 831, 834, 841 and 843.","The four possibilities give ~4/24=1/6~.");
ask("Divisible by four",threeDigits+"Find the probability of a multiple of 4.",draw,[3,4,400],"1/6",
  "Look only at the final two digits.","Possible endings divisible by 4 are 48 and 84. Each allows 1 or 3 in front.","This makes four numbers out of 24, giving ~1/6~.");
ask("Contains one",threeDigits+"Find the chance that 1 appears in the number.",draw,[3,5,400],"3/4",
  "Count the numbers made from 3, 4 and 8 alone.","There are ~3\\times2\\times1=6~ arrangements omitting 1.","The other eighteen contain 1, giving ~18/24=3/4~.");
ask("Multiple of three",threeDigits+"Find the probability that the number is divisible by 3.",draw,[3,1,400],"1/2",
  "The sum of all four cards is 16. Which omitted card leaves a multiple of 3?",
  "Omitting 1 gives a sum of 15. Omitting 4 gives 12. Each choice leaves six arrangements.",
  "Twelve of 24 qualify, giving ~1/2~.");
ask("The next draw changes",pick+"The first card was 4. Give the probability of 4 on the next draw and then the probability of 8.",draw,[2,6,40],[0,"1/3"],
  "Keep only the three possible numbers starting with 4.","Four is gone. The possible second cards are 1, 3 and 8.","Repeating 4 is impossible, and drawing 8 has chance ~1/3~.","ordered");
ask("Could a square grid work?",twoDigits+"A pupil uses all 16 cells of a four-by-four grid. How many cells must be crossed out, and what is the probability of each remaining ordered pair?",draw,[2,0,40],[4,"1/12"],
  "Look at the diagonal of repeated digits.","Remove 11, 33, 44 and 88. Four choices followed by three give twelve equally likely pairs.","Four cells are removed and each possible number has probability ~1/12~.","ordered");

section("Exit · explain the denominator",reader,3,[115,116,117],"State what one outcome is. Check that the outcomes are equally likely and that the event and its complement account for all of them.");
ask("Exit · delivery","A packet arrives intact with probability 0.985. What is the probability that it does not arrive intact?",scale,[985,1],"0.015",
  "Write one as 1.000.","The two chances add to one.","The missing part is ~1-0.985=0.015~.");
ask("Exit · two fair scores","Choose independently and uniformly from 1 to 3 and from 1 to 5. Find the probability that the sum is 6.",grid,[3,5,0,6,0],"1/5",
  "Find one partner for each first score.","The three pairs are ~(1,5),(2,4),(3,3)~.","The probability is ~3/15=1/5~.");
ask("Exit · a missing path","Toss a fair coin independently four times. What is the probability of at least one head?",tree,[4,1,1],"15/16",
  "Count paths with no head.","Only TTTT has no head, out of sixteen paths.","The complement gives ~1-1/16=15/16~.");

export const calculateProbabilities8Deck=assemble(lowerLessons[147],groups,cards,{model:wheel,seed:[3,5,1]},{
  hook:"A seven and a twelve are both possible totals on two dice. Which would you back, and how could you convince a friend?",
  objective:"Find a complementary probability and calculate the chance of a combined event by listing equally likely outcomes.",
  success:"I can explain what one cell represents, check whether a list is complete and defend a comparison using exact probabilities.",
  codes:"8Sp.01 · 8Sp.02 · 8Sp.03 · TWM.02 · TWM.03 · TWM.04 · TWM.07",
  homework:"Design a game using a fair coin and a four-sector fair spinner. Make two different winning rules with the same chance. List the outcomes to prove it. Play twelve rounds and record each winner or draw. Bring your prediction and record to compare in the next lesson.",
  examples,notes:[
    ["Outcome","One possible result of a trial. An event may contain many outcomes."],
    ["Complement","~P(\\text{not }A)=1-P(A)~. Check that there is no overlap and no gap."],
    ["Independent events","Knowing the result of one does not change the probability of the other."],
    ["Sample space","The complete collection of possible outcomes. Every ordered pair has a place."],
    ["Count","Divide favourable outcomes by the total only when the individual outcomes are equally likely."],
    ["Without replacement","Update the available choices after every draw."]
  ]
});
