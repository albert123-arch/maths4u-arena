import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-probability-language",theory="lower-0862-s7-probability-experiments";

section("One outcome at a time",reader,8,[1,2,8,10],"List every possible result. Decide which events can occur together on a single trial.",
  ["An overlap is a witness","On a die, less than 4 and greater than 4 cannot happen together. They are mutually exclusive but miss the face 4. Less than 4 and even can happen together because 2 passes both tests."]);
ask("Never together","A fair six-sided die numbered 1 to 6 is rolled once. Select every pair of events that is mutually exclusive.","s7DieEvents",[4,0,0],"Odd and even|A 2 and a 5|Below 3 and above 4",
  "Find a face satisfying both tests to rule out a pair.","No single face is odd and even, shows two different numbers or lies both below 3 and above 4.","The face 6 is even and above 4. A 3 is odd and below 5.",
  ["Odd and even","Even and above 4","A 2 and a 5","Odd and below 5","Below 3 and above 4"]);
ask("Three colours on cards","A shuffled stack has 3 red, 4 gold and 5 blue cards. For a random card give the total count, then the probabilities of red, gold and blue.","s7GroupOdds",[3,4,5,0,1,0],[12,"1/4","1/3","5/12"],
  "Use each card once in the total.","There are 12 cards. Divide each colour count by twelve.","The probabilities are ~\\frac14~, ~\\frac13~ and ~\\frac5{12}~. The counts add to twelve.","ordered");
ask("Square labels","One card is chosen at random from cards numbered 1 to 10. Give the number of square numbers, the probability of a square number and the probability of any other number.","s7GroupOdds",[3,7,0,0,1,0],[3,"3/10","7/10"],
  "Start with one squared.","The squares in range are 1, 4 and 9. The next square is 16.","Three of the ten cards are squares and the other seven are not.","ordered");
ask("Common multiples","One card is chosen uniformly from 1 to 12. Give the counts of multiples of 2, multiples of 3 and numbers that pass both tests.","vpPick",[4,2,2,4,2,0],[6,4,2],
  "Draw a loop around each common multiple. In the model, A marks multiples of 2 and B marks multiples of 3.","The multiples of 2 are 2, 4, 6, 8, 10, 12. The multiples of 3 are 3, 6, 9, 12.","The two common multiples are 6 and 12. These events overlap.","ordered");
ask("A missing group","A bag contains only green, white and orange counters. There are 20 counters, including 6 green and 9 white. Give the orange count and the probabilities of orange and of green or white on a random draw.","s7GroupOdds",[6,9,5,0,1,0],[5,"1/4","3/4"],
  "Each counter is one colour.","The remaining count is ~20-6-9=5~.","Orange takes 5 out of 20 positions. Green or white takes the other 15.","ordered");
ask("One printed word","Choose one position at random from the word PENCIL. Give the number of vowels and the probabilities of a vowel and of a consonant.","s7GroupOdds",[2,4,0,0,1,0],[2,"1/3","2/3"],
  "Treat E and I as vowels.","Two vowel positions and four consonant positions cover all six letters.","The two probabilities are ~\\frac26=\\frac13~ and ~\\frac46=\\frac23~.","ordered");
ask("Equal groups","A rack has four cards of each of three designs. Give the total number of cards, the chance of the first design and the chance of either of the other two designs.","s7GroupOdds",[4,4,4,0,1,0],[12,"1/3","2/3"],
  "A fair draw gives one design per card.","Three groups of four give twelve cards.","Four favourable positions give one third. Eight give two thirds.","ordered");
ask("Split the scores","A fair die gives a low result on 1 or 2, middle on 3 and high otherwise. Give the probabilities of low, middle and high in order.","s7GroupOdds",[2,1,3,1,1,0],["1/3","1/6","1/2"],
  "Place every face into exactly one category.","Two scores are low, one is middle and three are high.","Divide by six to give ~\\frac13~, ~\\frac16~ and ~\\frac12~.","ordered");
ask("Before the first toss","A fair coin has heads on one face and tails on the other. Give the probability of heads, tails and both faces showing uppermost together on one flat landing.","s7GroupOdds",[1,1,0,0,1,0],["1/2","1/2",0],
  "Only one face can be uppermost.","There are two equally likely outcomes. Each has probability one half.","Both cannot occur on the same flat landing, so that event has probability zero.","ordered");
ask("Eight tails recorded","A fair coin just gave eight tails in a row. Give the observed proportion of heads, then the chances of heads and tails on the next independent toss.","chRun",[50,9,1],[0,.5,.5],
  "Use the stated record first. The model shows a separate trial.","The record has no heads among eight tosses.","The next toss has two equally likely outcomes. Each still has probability 0.5.","ordered");
ask("A mixed record","The last results were H, H, T, H, T, H. Give the fractions of heads and tails observed, then the probability of another head for a fair, independent toss.","chTally",[4,2],["2/3","1/3","1/2"],
  "Count six results, then switch from observation to theory.","The four heads and two tails give ~\\frac46~ and ~\\frac26~.","The fair coin has theoretical head probability ~\\frac12~.","ordered");

section("Do the labels overlap?",reader,9,[12,14,16,19],"Use a possible example to test overlap. Count positions rather than distinct names.",
  ["Repeated letters","Write the letters of PEPPER on six identical tiles. On a random draw P and E are mutually exclusive. The probabilities are ~\\frac36~ and ~\\frac26~. The remaining tile is R, so there are three possible letters with unequal chances."]);
ask("At the weather station","At noon a station records whether it is raining and whether the wind exceeds 20 km/h. Select every pair that cannot both be true at this observation.","s7DieEvents",[3,1,0],"Raining and not raining|Wind above 20 and wind at most 20|Wind exactly 20 and wind above 20",
  "Try describing one observation that would satisfy both descriptions. The die model lets you test the same idea with scores.","Rain can occur with strong wind. Dry weather can occur with weak wind.","An observation cannot be wet and dry at once, or satisfy opposite tests on the same wind reading.",
  ["Raining and not raining","Raining and wind above 20","Wind above 20 and wind at most 20","Not raining and wind below 20","Wind exactly 20 and wind above 20"]);
ask("Weather cards","Ten day cards show 3 wet and windy days, 1 wet only, 4 windy only and 2 neither. Select all true statements about a random card.","vpPick",[1,3,4,2,7,0],"Rain and wind overlap|Four cards show rain|Seven cards show wind",
  "Use A for rain and B for wind. The centre counts days with both conditions.","Three cards show both. Include these in the rain count to get four and in the wind count to get seven.","Only eight distinct cards show rain or wind, as three cards were in both counts.",
  ["Rain and wind overlap","Four cards show rain","Seven cards show wind","All ten cards show rain or wind"]);
ask("Three single colours","A random counter is taken from a bag containing 2 violet, 5 silver and 3 gold counters. Give the chance of silver, of violet or gold, and of silver and gold together.","s7GroupOdds",[2,5,3,0,1,0],["1/2","1/2",0],
  "A counter has only one colour.","Silver occupies five of ten positions. Violet or gold also occupies five.","No counter has both colours, so the third chance is zero.","ordered");
ask("Tiles in KAYAK","Choose one of the five letter positions in KAYAK at random. Give the probabilities of K, A and Y.","s7GroupOdds",[2,2,1,0,1,0],["2/5","2/5","1/5"],
  "Equal chances apply to positions.","There are two Ks, two As and one Y.","The probabilities are two fifths, two fifths and one fifth.","ordered");
ask("A longer word","A pointer lands uniformly on one of the letters of BALLOON. Give the probabilities of L, O and any letter other than L or O.","s7GroupOdds",[2,2,3,0,1,0],["2/7","2/7","3/7"],
  "Label the two L positions separately.","Each repeated letter occupies two of the seven positions.","The letters B, A and N account for the remaining three sevenths.","ordered");
ask("The final vowel","One position in BANANA is selected at random. Give the probabilities of A, N and B in that order.","s7GroupOdds",[3,2,1,0,1,0],["1/2","1/3","1/6"],
  "Count from left to right.","A occurs three times, N twice and B once.","Divide the counts by six and simplify.","ordered");
ask("Repeated digits","Choose one digit position from 4044401 at random. Give the number of positions with a 4 and the probabilities of 4, 0 and 1.","s7GroupOdds",[4,2,1,0,1,0],[4,"4/7","2/7","1/7"],
  "There are seven positions, including the zeros.","Four positions show 4, two show 0 and one shows 1.","All seven positions are equally likely, so the probabilities have denominator seven before any reduction.","ordered");
ask("Faces with duplicate symbols","A fair cube has three star faces, two dot faces and one blank face. Give the probability of a star, of a dot or blank, and of showing a dot and star together on top.","s7GroupOdds",[3,2,1,1,1,0],["1/2","1/2",0],
  "A single roll gives one top face.","There are three star faces and three other faces.","Both groups have probability one half. No face shows both symbols.","ordered");
ask("Missing digit","A pack contains one card for each digit from 0 to 9. Choose one at random. Give the probability of zero, of an odd digit and of a positive even digit.","s7GroupOdds",[1,5,4,0,1,0],["1/10","1/2","2/5"],
  "Separate zero from the positive evens.","The five odd digits are 1, 3, 5, 7, 9. The four positive evens are 2, 4, 6, 8.","Zero has one place. Divide the group counts by ten.","ordered");
ask("Primes in a row","Cards are numbered 1 to 15. Give the number of prime labels, then the chances of a prime and of a non-prime when one card is picked at random.","s7GroupOdds",[6,9,0,0,1,0],[6,"2/5","3/5"],
  "The number 1 is not prime.","The primes are 2, 3, 5, 7, 11 and 13.","The fractions are ~\\frac6{15}=\\frac25~ and ~\\frac9{15}=\\frac35~.","ordered");

section("Equal sections on a wheel",theory,7,[22,27,28],"Use equally likely positions to find chances. Check which areas carry each label.",
  ["Two names, unequal chances","A fair wheel has ten equal sectors, six marked A and four B. The chance of A is ~\\frac6{10}=\\frac35~. The two labels cannot occur together, yet one is more likely than the other."]);
ask("A festival wheel","On a fair wheel with 12 equal sectors, A labels five sectors and B labels three. C labels the rest. Give the number of C sectors and the probabilities of A, B and C.","s7GroupOdds",[5,3,4,1,1,0],[4,"5/12","1/4","1/3"],
  "Subtract the known counts from twelve.","Four sectors are C. Count the sectors rather than the names.","The fractions are ~\\frac5{12}~, ~\\frac3{12}~ and ~\\frac4{12}~.","ordered");
ask("No green sector","A fair eight-sector spinner has equal sectors with six blue, two orange and none green. Give the probabilities of green, orange and either blue or orange.","s7GroupOdds",[6,2,0,1,1,0],[0,"1/4",1],
  "How many of the eight sectors are in each event?","Green takes no sectors. Orange takes two eighths.","Every sector is blue or orange, so that event is certain.","ordered");
ask("Compare five and five","A fair wheel has 15 equal sectors. Five are stars, five circles and five squares. Give the probabilities of a circle, of a circle or square and of a circle and a square on one spin.","s7GroupOdds",[5,5,5,1,1,0],["1/3","2/3",0],
  "Each sector has exactly one symbol.","Five of fifteen sectors are circles. Ten are circles or squares.","No sector has both symbols, so both together has probability zero.","ordered");
ask("Sector widths matter","A fair pointer turns on a circle divided into sectors of 180°, 120° and 60°. Give the probabilities of these three sectors in order.","s7GroupOdds",[3,2,1,1,1,0],["1/2","1/3","1/6"],
  "Imagine dividing the circle into six slices of 60°.","The three angles cover three, two and one of the equal slices.","Their probabilities are one half, one third and one sixth.","ordered");
ask("One arc remains","Two sectors of a fair spinner have angles 90° and 150°. Give the angle of the remaining sector in degrees and the probabilities of the second and remaining sectors.","s7GroupOdds",[3,5,4,1,1,0],[120,"5/12","1/3"],
  "One complete turn is 360°.","The angles used total 240°, leaving 120°. Count in units of 30°.","The second sector covers five twelfths and the last four twelfths.","ordered");
ask("First turn of the pointer","A fair wheel has twenty equal sectors with probabilities 0.35 for A and 0.4 for B. All other sectors show C. Enter the counts of A, B and C sectors.","s7GroupOdds",[7,8,5,1,1,0],[7,8,5],
  "Multiply each probability by twenty.","The counts are ~0.35\\times20=7~ and ~0.4\\times20=8~.","The five remaining sectors are C. Check that five twentieths equals 0.25.","ordered");
ask("Move the boundary","A fair wheel has 6 equal sectors A, 8 equal sectors B and 2 equal sectors C, all of the same size. Two B sectors are relabelled A. Give the new probabilities of A, B and C.","s7GroupOdds",[6,8,2,1,1,0],["1/2","3/8","1/8"],
  "The number of positions stays fixed.","After relabelling, the counts are 8, 6 and 2 out of 16.","Divide each by sixteen and simplify.","ordered");
ask("A counter bag to match","A bag of 24 counters must match a wheel whose chances of red, blue and white are one half, one third and one sixth. Give the three counter counts in that order.","s7GroupOdds",[12,8,4,0,1,0],[12,8,4],
  "A sixth of 24 is four.","The fractions correspond to three, two and one groups of four.","There are 12 red, 8 blue and 4 white, covering all 24 positions.","ordered");

section("Are chances equal?",theory,8,[30,33,35,40],"Compare labelled groups and explain when counting names gives an invalid model.",
  ["One winning colour","One bag has 2 winning tickets among 5, another 3 among 10. Although 3 exceeds 2, the fractions are ~\\frac4{10}~ and ~\\frac3{10}~. Equal chances for individual tickets do not make all colours equally likely."]);
ask("Two trays of prizes","Tray A has 3 prize cards among 8 and tray B has 4 among 12. Draw randomly from the chosen tray. Give both probabilities, then the numbers of prizes for equivalent trays of 24 cards.","s7TicketBag",[3,5,0],["3/8","1/3",9,8],
  "Use a common denominator of twenty-four.","Three eighths becomes nine twenty-fourths. Four twelfths is one third or eight twenty-fourths.","Tray A gives the larger chance despite its smaller prize count.","ordered");
ask("Equal shares of different packs","Box X contains 6 winning tokens out of 15. Box Y contains 10 winners out of 25. Give the two chances in simplest terms and their difference.","chScale",[40,40],["2/5","2/5",0],
  "Reduce the first fraction by three and the second by five.","Both fractions reduce to two fifths.","The two points on the probability scale coincide, so the difference is zero.","ordered");
ask("Return to the alphabet","In the word LETTER, pick a position at random. Give the probabilities of E, of T and of either E or T.","s7GroupOdds",[2,2,2,0,1,0],["1/3","1/3","2/3"],
  "Count six positions.","Two letters are E and two are T. Each group has probability one third.","Four distinct positions give E or T, so the chance is two thirds.","ordered");
ask("Labels on a die","A fair die is labelled 1, 1, 2, 2, 2, 9. Give the probabilities of showing a 1, an even number and a number above 2.","s7GroupOdds",[2,3,1,0,1,0],["1/3","1/2","1/6"],
  "Six faces can give three possible labels.","Two faces show 1, three show 2 and one shows 9.","The probabilities follow the face counts divided by six.","ordered");
ask("Pick a day","Choose one day from a seven-day week uniformly. Saturday and Sunday are weekend days. Give the probabilities of a weekday, a weekend day and Sunday specifically.","s7GroupOdds",[5,1,1,0,1,0],["5/7","2/7","1/7"],
  "Each day has one place in the list.","There are five weekdays and two weekend days.","Sunday alone uses one of the seven positions.","ordered");
ask("Four weeks and two days","Choose a date at random from a 30-day month that starts on Saturday. Give the counts of Saturdays and Sundays and the probability of a weekend date.","s7GroupOdds",[5,5,20,0,1,0],[5,5,"1/3"],
  "Use four full weeks and two days.","The extra days are Saturday and Sunday. Each occurs five times.","Ten weekend days out of thirty gives one third.","ordered");
ask("Two equal arcs","A fair spinner has one half red, one quarter yellow and one quarter blue. Give the probabilities of red, of yellow or blue and of red or blue.","s7GroupOdds",[2,1,1,1,1,0],["1/2","1/2","3/4"],
  "Each complete quarter is one position in the model.","Red covers two quarters. Yellow or blue covers two quarters too.","Red or blue takes three quarters.","ordered");
ask("A number card game","From 1 to 20 on identical cards, one card is chosen at random. Give the chance of a multiple of 5, of a multiple of 10, and of a multiple of both.","vpPick",[2,2,0,16,2,0],["1/5","1/10","1/10"],
  "List 5, 10, 15 and 20. Which also pass the second test?","Four labels are multiples of 5. Two, 10 and 20, are multiples of 10.","The second event lies inside the first. Both together has probability two twentieths.","ordered");
ask("Add a prize","A bag contains 3 prize and 9 plain tokens. One prize token is added. Give the original probability of a prize, the new probability and the new total number of tokens.","s7TicketBag",[3,9,0],["1/4","4/13",13],
  "The added token also changes the denominator.","The original chance is ~\\frac3{12}=\\frac14~.","Now four of thirteen tokens are prizes, so the chance rises to ~\\frac4{13}~.","ordered");
ask("Close chances","A fair choice from 20 cards gives success on 11 cards. Another game gives success on 3 out of 5 equal positions. Give both chances as percentages and the difference in percentage points.","s7RankChance",[55,60,50,20,0],[55,60,5],
  "Write both chances in twentieths.","The fractions are eleven twentieths and twelve twentieths.","One twentieth is five percentage points. The percentages are 55 and 60.","ordered");
ask("Three possible scores","A team can win, draw or lose a match. Select every conclusion that follows from these labels alone.","s7GroupOdds",[6,3,1,0,1,0],"Winning and drawing are mutually exclusive|The three probabilities add to one|Equal probabilities would need further evidence",
  "Try assigning six possible cases to wins, three to draws and one to losses. These are illustrative counts.","Exactly one label applies at the end of the match, so the three chances add to one.","The list gives no reason to make all three equally likely.",
  ["Winning and drawing are mutually exclusive","Each probability must be one third","The three probabilities add to one","Equal probabilities would need further evidence"]);

section("Count each case once",reader,8,[41,43,47,53],"Check for overlap before adding. Read the four separate groups in a table of results.",
  ["A double count","Of ten cards, four have a star, five have a border and two have both. The sum ~4+5~ counts the two shared cards twice. There are ~4+5-2=7~ distinct cards with at least one feature. Three have neither."]);
ask("A choice of activities","Of 20 pupils, 7 play only chess, 5 play only tennis, 3 play both and 5 play neither. For a randomly chosen pupil give the probabilities of chess, tennis and at least one of these activities.","vpPick",[7,3,5,5,7,0],["1/2","2/5","3/4"],
  "Include the middle group in each single activity total.","Chess has 10 and tennis has 8 out of 20.","The union has 15 pupils because the 3 in both count just once.","ordered");
ask("Read two badges","In a stack of 18 badges, 10 have stripes, 7 have spots and 4 have both. Give the numbers with stripes only, spots only and neither.","vpSurvey",[18,10,7,4,7,0],[6,3,5],
  "Take the overlap out of each total.","There are six striped only and three spotted only.","The groups with a feature total ~6+4+3=13~. The remaining five have neither.","ordered");
ask("Two lists on one roll","A fair die gives event A on scores above 2 and B on odd scores. Give the probabilities of both, of A or B including both, and of neither.","s7DieEvents",[2,1,0],["1/3","5/6","1/6"],
  "Write each score once and mark the tests it passes.","Both accepts 3 and 5. The union accepts 1, 3, 4, 5 and 6.","Only 2 passes neither test. The required counts are 2, 5 and 1 out of 6.","ordered");
ask("A pair that misses one","A random number from 1 to 9 is selected. A means below 5 and B means above 5. Give the probabilities of both together, at least one and neither.","vpPick",[4,0,4,1,7,0],[0,"8/9","1/9"],
  "Test the score five separately.","The two groups have four outcomes each with no overlap.","Either group accounts for eight of nine outcomes. The score five is outside both.","ordered");
ask("An unfinished display","A game has just three mutually exclusive results A, B and C. The probabilities of A and B are 0.15 and 0.55. Give the probabilities of A or B, of C and of B or C as decimals.","s7GroupOdds",[3,11,6,0,1,0],[0.7,0.3,0.85],
  "The full column must add to one.","A and B together account for 0.70, leaving 0.30 for C.","Add 0.55 and 0.30 to get 0.85.","ordered");
ask("All the prizes","The only prizes are a badge, a pen or a bag. A draw awards exactly one. The chance of a badge is ~\\frac38~ and of a pen is ~\\frac14~. Give the probabilities of a bag and of either a pen or bag.","s7GroupOdds",[3,2,3,0,1,0],["3/8","5/8"],
  "Use eighths for every entry.","A pen takes two eighths. Five eighths are used by badge or pen.","The remaining three eighths are bags. Pen or bag takes five eighths.","ordered");
ask("Which total is wrong?","Three non-overlapping outcomes cover an experiment. A pupil enters percentages 35, 45 and 30. The first two are correct. Give the entered total, the corrected last percentage and the size of its correction in percentage points.","s7GroupOdds",[7,9,4,0,1,0],[110,20,10],
  "Compare the recorded total with one hundred.","The entered percentages total 110. The first two use 80.","The last should be 20%, ten percentage points lower.","ordered");
ask("Two equally likely winners","A game ends with a win for A, a win for B or a draw. A and B have equal win probabilities. A draw has probability 0.26. Give the probability of a win for either team combined, then for A and for B, as decimals.","chScale",[37,37],[0.74,0.37,0.37],
  "Remove the draw before sharing.","The probability of a win is ~1-0.26=0.74~.","Equal shares of 0.74 give 0.37 each.","ordered");
ask("Build the bag","One ticket among 18 is drawn at random. The chance of a star must be ~\\frac59~. Give the counts of stars and plain tickets.","s7TicketBag",[10,8,0],[10,8],
  "Eighteen is twice nine.","The star count is ~18\\times\\frac59=10~.","The other eight tickets are plain.","ordered");
ask("Replace a ticket","A bag holds 6 stars and 10 plain tickets. Replace two plain tickets with stars. Give the probabilities of a star before and after the exchange and the increase.","s7TicketBag",[6,10,0],["3/8","1/2","1/8"],
  "Keep the denominator sixteen.","The probability changes from six sixteenths to eight sixteenths.","The increase is ~\\frac2{16}=\\frac18~.","ordered");
ask("Exactly one club","Of 30 pupils, 16 sing, 14 dance and 6 do both. Give the counts for singing only and dancing only, then the probability that a random pupil does exactly one.","vpSurvey",[30,16,14,6,5,0],[10,8,"3/5"],
  "Remove the six shared pupils from each total.","The counts are ~16-6=10~ and ~14-6=8~.","The 18 in exactly one club give a probability of three fifths.","ordered");
ask("Double badges","Twelve badges are red only, eight striped only, five red and striped, and five neither. Give the probabilities of both, exactly one feature and at least one feature on a random badge.","vpPick",[12,5,8,5,5,0],["1/6","2/3","5/6"],
  "Use a total of thirty.","Both features occur on five badges. Exactly one occurs on twenty.","At least one includes both groups, giving 25 of 30 badges.","ordered");
ask("No space outside","A group has 24 learners. Each studies art or music or both. If 15 study art and 13 study music, give the number studying both and the probabilities of art only and music only for one random learner.","vpSurvey",[24,15,13,4,2,0],[4,"11/24","3/8"],
  "Every extra entry beyond 24 is a second appearance.","There are 28 entries, so four learners appear twice.","The exclusive counts are 11 and 9, giving ~\\frac{11}{24}~ and ~\\frac9{24}=\\frac38~.","ordered");

section("Complete a probability model",theory,9,[54,58,60,62,65],"Check each column totals one. Use a grid to separate codes and build a pack that gives exact probabilities.",
  ["A code can begin with zero","A ticket shows a two-digit code from 00 to 99. Place the tens digit in the row and the units digit in the column. The code 08 is distinct from 80. Each cell has probability ~\\frac1{100}~ if the code is chosen uniformly."]);
ask("The missing column","A game gives only scores 0, 1 and 2. Their probabilities are 0.32, an unknown value and 0.28. Give the missing probability and the probability of a positive score.","s7GroupOdds",[8,10,7,0,1,0],[0.4,0.68],
  "Subtract both known entries from one.","The known entries have sum 0.60. The missing probability is 0.40.","Positive scores have total probability ~0.40+0.28=0.68~.","ordered");
ask("A fraction left","Only three cards can be awarded. Gold has probability ~\\frac16~ and silver ~\\frac38~. Give their combined probability and the remaining bronze probability.","s7GroupOdds",[4,9,11,0,1,0],["13/24","11/24"],
  "Use a denominator of twenty-four.","The known values are four and nine twenty-fourths. They make thirteen twenty-fourths.","Subtract from one to leave eleven twenty-fourths.","ordered");
ask("A double chance","Three results cover all possibilities with no overlap. C has probability 0.25 and A is twice as likely as B. Give the probabilities of A and B, then of B or C.","s7GroupOdds",[2,1,1,0,1,0],[0.5,0.25,0.5],
  "Share what is left in the ratio two to one.","The remaining 0.75 splits into three parts of 0.25.","A takes 0.50 and B takes 0.25. B or C has probability 0.50.","ordered");
ask("Correct one count","A pack of 40 cards has A, B or C on each card. The chances of A and B are 0.45 and 0.3. Give the A, B and C counts.","s7GroupOdds",[18,12,10,0,1,0],[18,12,10],
  "First calculate the counts for the known probabilities.","A has ~40\\times0.45=18~ and B has ~40\\times0.3=12~.","The remaining ten cards carry C.","ordered");
ask("Double digits","Choose a code uniformly from 00 to 99. Give the number of codes with matching digits and the probabilities of matching and of different digits.","s7PairGrid",[1,0,0],[10,"1/10","9/10"],
  "Look along the diagonal from 00 to 99.","Each of ten first digits has just one matching second digit.","Ten codes match and ninety differ. Divide by 100.","ordered");
ask("Larger first digit","A random code from 00 to 99 has its first digit compared with its second. Give the count where the first is greater, the count where it is smaller and the probability of a greater first digit.","s7PairGrid",[2,0,0],[45,45,"9/20"],
  "Set aside the ten equal pairs and swap the digits of the others.","Every unequal pair has a partner in the opposite order. Each group has ~90\\div2=45~ codes.","The chance is ~\\frac{45}{100}=\\frac9{20}~.","ordered");
ask("The digit seven","For codes from 00 to 99, give the counts with at least one 7 and with exactly one 7, then the chance of neither digit being 7 for a uniform choice.","s7PairGrid",[4,7,0],[19,18,"81/100"],
  "The row and column for 7 meet at 77.","At least one gives ~10+10-1=19~. Exactly one excludes 77, leaving 18.","The other 81 codes contain no 7, giving ~\\frac{81}{100}~.","ordered");
ask("A smallest deck","A pack must give probabilities ~\\frac12~, ~\\frac13~ and ~\\frac16~ for A, B and C. Give the smallest possible pack size and the three counts.","s7GroupOdds",[3,2,1,0,1,0],[6,3,2,1],
  "Make every count whole with a common denominator.","The least common multiple of the denominators is six.","Three, two and one cards give the requested probabilities.","ordered");
ask("Twentieths or tenths?","A fair draw must give probabilities 0.35, 0.5 and 0.15. Give the smallest total number of cards and the counts in that order.","s7GroupOdds",[7,10,3,0,1,0],[20,7,10,3],
  "Reduce 35 hundredths first.","The values are ~\\frac7{20}~, ~\\frac{10}{20}~ and ~\\frac3{20}~. The first fraction needs a multiple of twenty.","A pack of twenty works with counts 7, 10 and 3.","ordered");
ask("More than thirty","A game needs two outcomes with probabilities ~\\frac38~ and ~\\frac58~. Give the smallest pack size strictly above 30 and the counts of the two outcomes.","s7GroupOdds",[12,20,0,0,1,0],[32,12,20],
  "The size must be a multiple of eight.","The first multiple of eight above 30 is 32.","Multiply both counts in the smallest pack by four to get 12 and 20.","ordered");
ask("Repair the order","A supplier offers 33 cards. The desired chances are ~\\frac25~, ~\\frac13~ and the remainder. Give the smallest number of extra cards to order and the three counts in the new pack.","s7GroupOdds",[18,15,12,0,1,0],[12,18,15,12],
  "Find a total divisible by five and by three.","The next multiple of fifteen after 33 is 45. Add twelve cards.","There are 18 in the first group and 15 in the second. The remaining 12 form the third.","ordered");
ask("A constrained design","A game needs a pack between 20 and 30 cards inclusive. A has probability ~\\frac14~ and B has probability ~\\frac16~. Give the only possible total and the numbers marked A, B and C, where C covers the rest.","s7GroupOdds",[6,4,14,0,1,0],[24,6,4,14],
  "List the multiples of twelve in the interval.","The pack size must be divisible by four and by six. Only 24 works.","A takes six cards and B takes four. Fourteen cards remain for C.","ordered");

section("Higher or lower?",theory,6,[66,68,70],"Use thirteen different cards numbered 1 to 13. Every hidden card is equally likely to be turned next. Do not put turned cards back.",
  ["The next rank","If the first card is 5, four ranks are lower and eight higher. The two chances are ~\\frac4{12}~ and ~\\frac8{12}~. If the next card is 6, only four lower ranks remain because 5 is already out. Check the denominator again after every turn."]);
ask("First guess","In a shuffled pack of ranks 1 to 13, a 9 appears first. Give the count of hidden cards and the probabilities of a lower and a higher rank next.","s7Ranks",[9,2,1,0],[12,"2/3","1/3"],
  "Exclude 9 itself.","The lower ranks are 1 to 8. The higher ranks are 10 to 13.","There are twelve remaining cards, giving chances eight twelfths and four twelfths.","ordered");
ask("The middle card","A shuffled pack of thirteen different ranks starts with 7. Give the hidden counts below and above 7 and the probability that the next rank is higher.","s7Ranks",[7,10,1,0],[6,6,"1/2"],
  "The middle rank has been removed.","Six lower and six higher remain.","The chance of a higher rank is ~\\frac6{12}=\\frac12~.","ordered");
ask("Second guess","From ranks 1 to 13, cards 7 then 3 have been turned. Give the remaining count and the probabilities of a lower and higher card than 3 on the next turn.","s7Ranks",[7,10,2,0],[11,"2/11","9/11"],
  "Seven was higher than 3 but can no longer be drawn.","Eleven cards remain. Only 1 and 2 are lower.","The other nine are higher, so the probabilities are two elevenths and nine elevenths.","ordered");
ask("Three turns in","Cards 9, 2 and 11 are already out of a shuffled pack numbered 1 to 13. Give the counts of hidden ranks below and above 11, then the probability of a lower card.","s7Ranks",[9,2,3,0],[8,2,"4/5"],
  "Remove the two earlier ranks from the lower list.","Of the ten ranks below 11, two have gone, leaving eight. The ranks 12 and 13 remain.","Eight of ten hidden cards are lower, giving four fifths.","ordered");
ask("Challenge the dealer","The ranks turned so far are 8, 13, 5 and 11 from a shuffled pack numbered 1 to 13. Select every true claim about the next card.","s7Ranks",[8,42,4,0],"Nine ranks are hidden|Only 12 can give a higher result|A lower result has probability 8/9",
  "The current rank is 11. Check which larger rank is already out.","Four cards have gone. The 13 is gone, leaving only 12 above 11.","The other eight hidden ranks are below 11. A lower guess is better but can still lose.",
  ["Nine ranks are hidden","Only 12 can give a higher result","Two higher ranks are still hidden","A lower result has probability 8/9","A lower guess is certain to win"]);

section("Exit check",reader,5,[71,72,73],"Separate overlap, unequal groups and a changing pack without using the hints.");
ask("Exit · the common face","On a fair die, A means above 4 and B means odd. Give the number of faces in both, the probability of both and the probability of A or B including both.","s7DieEvents",[4,1,0],[1,"1/6","2/3"],
  "List A as 5 and 6, then list B.","Only the 5 is common, giving one sixth.","The union is 1, 3, 5 and 6. Four sixths is two thirds.","ordered");
ask("Exit · complete the wheel","On a fair wheel of 16 equal sectors, A occurs on 5 and B on 7. Every remaining sector is C. Give the number of C sectors and the probabilities of C and of A or B.","s7GroupOdds",[5,7,4,1,1,0],[4,"1/4","3/4"],
  "All sixteen sectors are covered exactly once.","Subtracting 12 from 16 leaves four C sectors.","Four sixteenths gives a quarter, leaving three quarters for A or B.","ordered");
ask("Exit · top rank","A pack contains one of each rank from 1 to 13. The first rank turned is 13. Give the number of hidden cards, then the chances of a higher and a lower rank on the next turn.","s7Ranks",[13,3,1,0],[12,0,1],
  "Can any hidden card match the top rank?","Twelve cards remain, all below 13.","A higher card is impossible and a lower card is certain.","ordered");

export const exclusiveDeck=assemble(lowerLessons[64],groups,cards,{model:"s7DieEvents",seed:[3,0,0]},{
  hook:"A die can show an even score or a score above three. Could one roll satisfy both descriptions? Could it satisfy neither?",
  objective:"List possible outcomes, test mutual exclusivity and equal likelihood, and find exact chances by counting equally likely positions.",
  success:"I can use a counterexample to expose overlap, explain why a complete list of non-overlapping outcomes has total probability one and recalculate after a card is removed.",
  codes:"7Sp.03 · 7Sp.04 · TWM.02",
  homework:"Use cards 1 to 13. Make a table of the chance of higher and lower for each possible first card. Shuffle and play with a partner. Predict before each turn and stop on a wrong guess. Explain why a row of your starting table may need changing later.",
  examples,notes:[
    ["Mutually exclusive","Two events are mutually exclusive if they cannot happen together on the same trial."],
    ["Complete list","If exactly one outcome in a list must happen, their probabilities add to one."],
    ["Equally likely","Divide the number of favourable positions by the total number of equally likely positions."],
    ["Overlap","Count a shared outcome once when finding the chance of at least one event."],
    ["No replacement","Remove every turned card and count the hidden possibilities again."]
  ]
});
