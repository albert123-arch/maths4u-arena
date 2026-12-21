import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {EquivalentModel} from "./public-equivalent-tools";

const {groups,cards,examples,section,ask}=lessonCards<EquivalentModel>();
const fractions="fdp-fraction-forms",decimal="fdp-terminating-decimals";

section("Choose the whole",fractions,6,[1,3,5],"Identify equal parts and distinguish a fraction from the amount it represents.",
  ["A part needs a whole","An 18 cm strip has six equal sections. Four shaded sections are ~4/6~ of the strip and have length 12 cm. Joining pairs of sections describes exactly the same length as ~2/3~."]);
ask("Shade and name","A strip has three shaded columns and four clear columns, all equally wide. Type the shaded fraction in lowest terms.","eqSplit",[3,4,1],"3/7",
  "The denominator counts every equal part.","The whole strip has ~3+4=7~ equal columns. The shaded count is 3.","The fraction is ~\\frac37~. Neither 3 nor 7 shares a factor greater than 1 with the other.","simplest");
ask("Repair the explanation","A pupil colours two of five pieces of a card and says that two fifths of its area is coloured. What condition would justify using the count of pieces alone?","eqSplit",[2,3,1],"All five pieces have equal area",
  "One piece could be much larger than another.","A fifth of the area must have one fifth of the total area, whatever its shape.","Equal areas make the five pieces interchangeable as units.",["All five pieces have equal area","The pieces have different colours","The pieces are numbered in order"]);
ask("Same fraction, longer ribbon","Ribbon A is 15 cm long and ribbon B is 25 cm long. Shade three fifths of each ribbon. Give the two shaded lengths in centimetres, A then B.","eqUnits",[3,2,3,5],[9,15],
  "Find the length of a fifth on each ribbon.","The fifths have lengths ~15/5=3~ cm and ~25/5=5~ cm.","Three parts give 9 cm and 15 cm. Equal fractions of different wholes need not give equal amounts.","ordered");
ask("Same length, different share","A 6 cm label covers part of a 12 cm strip and a second 6 cm label covers part of an 18 cm strip. Which label takes up the greater fraction of its strip?","eqCompare",[6,12,6,18],"The label on 12 cm",
  "Use the full strip lengths as denominators.","The first share is ~6/12=1/2~ and the second is ~6/18=1/3~.","A half is larger than a third. The physical labels are the same length.",["The label on 12 cm","The label on 18 cm","The fractions are equal"]);
ask("Where did the colour go?","Four of nine columns are shaded. Split every column into three equal cells. How many of the new cells are clear?","eqSplit",[4,5,1],15,
  "Count the original clear columns first.","Five of the nine columns are clear. Each one becomes three cells.","The clear count becomes ~5\\times3=15~. The area has stayed the same.");

section("Subdivide without changing the share",fractions,7,[6,9,10],"Predict the new counts, split the strip and explain why multiplying by a form of one preserves value.",
  ["Multiply by one","To change sevenths into twenty-eighths, split each part into four. Then ~\\frac37\\times\\frac44=\\frac{12}{28}~. The factor ~4/4~ is exactly 1."]);
ask("Split each fifth","Two fifths of a banner are shaded. Split each fifth into six equal regions. Enter the shaded count followed by the total number of new regions.","eqSplit",[2,3,1],[12,30],
  "Each original region makes six smaller ones.","Two shaded regions give ~2\\times6=12~ shaded pieces. Five original regions give thirty pieces.","The new fraction is ~12/30~. Enter 12 then 30.","ordered");
ask("A row of eighths","Read the equality ~\\frac58=\\frac{25}{d}~. What is the positive denominator ~d~?","eqSplit",[5,3,1],40,
  "Five becomes 25 by multiplication.","The multiplier is five. Apply it to all eight parts.","The new denominator is ~8\\times5=40~.");
ask("Enlarge both counts","A diagram represents ~7/12~. It is cut into 48 equal cells without changing the shaded area. How many cells are shaded?","eqSplit",[7,5,1],28,
  "Count the new cells inside one original part.","Since ~48/12=4~, each original part becomes four new cells.","The seven shaded parts become ~7\\times4=28~ shaded cells.");
ask("Explain the multiplier","Which two operations always preserve the value of a positive fraction?","eqSplit",[3,5,4],"Multiply both terms by 4|Divide both terms by a shared factor",
  "Look for a scale factor applied to both counts.","Multiplying both by 4 multiplies the fraction by ~4/4=1~. Dividing both by the same common factor reverses a subdivision.","Adding the same number or changing just the numerator need not preserve a fraction.",["Multiply both terms by 4","Add 4 to both terms","Double only the numerator","Divide both terms by a shared factor"]);
ask("Challenge an addition rule","A pupil adds 2 to both terms of ~3/5~ to obtain ~5/7~. By how many thirty-fifths does the new value exceed the original?","eqCompare",[3,5,5,7],4,
  "Write both fractions with denominator 35.","The original fraction is ~21/35~ and the proposed fraction is ~25/35~.","The increase is four thirty-fifths. Adding the same number to both terms changed the value.");

section("Recover a missing term",fractions,8,[11,13,15],"Use an intermediate fraction or common denominator to decide whether an exact match is possible.",
  ["Simplify before scaling","To express ~6/15~ in twenty-fifths, first write ~2/5~. Each fifth contains five twenty-fifths, so the answer is ~10/25~."]);
ask("Match the new scale","Find the whole number ~p~ for which ~\\frac{9}{12}=\\frac{p}{20}~.","eqMissing",[9,12,20],15,
  "Start with quarters.","Divide both terms of ~9/12~ by 3 to give ~3/4~.","Each quarter contains five twentieths, so ~p=3\\times5=15~.");
ask("An unfamiliar denominator","Write ~14/21~ with denominator 45. Enter the numerator only.","eqMissing",[14,21,45],30,
  "Find the smallest equivalent denominator first.","Dividing both terms by seven gives ~2/3~.","There are 15 forty-fifths in each third. The numerator is 30.");
ask("When a tick is missing","Can ~5/8~ be written as an exact number of thirtieths with a whole numerator?","eqMissing",[5,8,30],"No",
  "Calculate how many thirtieths the share requires.","The proposed numerator would be ~30\\times5/8=18.75~.","It lies between 18 and 19. Rounding would change the fraction.",["Yes, use 18","Yes, use 19","No"]);
ask("Which scales work?","Select every denominator on which ~10/16~ can be represented with an integer numerator.","eqMissing",[10,16,18],"24|40|56",
  "Simplify and look for multiples of the new denominator.","The fraction reduces to ~5/8~. The denominator must be divisible by 8.","The valid choices are 24, 40 and 56. Try each in the model.",["18","24","36","40","56"]);
ask("Check two large fractions","A pupil says ~18/27~ equals ~22/33~. What common numerator do you get when both are written with denominator ~27\\times33~?","eqCompare",[18,27,22,33],594,
  "Multiply each numerator by the other denominator.","The two products are ~18\\times33~ and ~22\\times27~.","Both products are 594. The common denominator is 891, so the fractions agree.");

section("Reach lowest terms",fractions,9,[16,18,20,21],"Test a divisor, finish simplifying and justify why no further reduction is possible.",
  ["One step or several","For ~54/72~, divide both terms by 6 to get ~9/12~. Divide again by 3 to get ~3/4~. Dividing once by 18 gives the same result. The final numbers share only 1."]);
ask("An efficient divisor","Find the highest common factor of 42 and 63. Use it to reduce ~42/63~ on the model. Enter the factor.","eqFactor",[42,63,3],21,
  "Compare the shared divisors. The largest one works in a single step.","Both numbers are multiples of 21, with quotients 2 and 3.","The quotients are coprime, so the highest common factor is 21.");
ask("A second reduction","A learner reduces ~36/60~ to ~18/30~. Finish the work and enter the fraction in lowest terms.","eqFactor",[18,30,2],"3/5",
  "Both remaining terms are even. Check whether a larger factor works.","Divide 18 and 30 by their highest common factor, 6.","This gives ~\\frac35~. Multiplying both terms by 12 recovers ~36/60~.","simplest");
ask("Not all odd pairs are coprime","Write ~77/121~ in lowest terms.","eqFactor",[77,121,7],"7/11",
  "Try factors of 121.","Since ~77=7\\times11~ and ~121=11\\times11~, both terms share 11.","Divide both by 11 to obtain ~7/11~. The remaining numbers are different primes.","simplest");
ask("A factor that fails","A pupil tries to reduce ~52/84~ by dividing both terms by 6. Which terms have a non-zero remainder?","eqFactor",[52,84,6],"Numerator only",
  "Use the nearest lower multiple of six.","The numerator satisfies ~52=8\\times6+4~. The denominator is ~14\\times6~.","Only the numerator has a remainder. Dividing by 4 instead gives ~13/21~.",["Numerator only","Denominator only","Both terms","Neither term"]);
ask("The last common factor","Reduce ~126/162~ to lowest terms. Check your result by multiplying back.","eqFactor",[126,162,9],"7/9",
  "Dividing by 9 is a useful first step.","The fraction becomes ~14/18~. Both terms still divide by two.","The answer is ~7/9~. Multiplying both terms by 18 restores the given fraction.","simplest");
ask("A proof of simplest form","Which statement proves that ~35/48~ is in lowest terms?","eqFactor",[35,48,1],"The only common factor is 1",
  "Test whether a number greater than 1 divides both terms.","The prime factors of 35 are 5 and 7. The only prime factors of 48 are 2 and 3.","No prime factor is shared, so the only positive common factor is 1.",["The numerator is smaller","The numbers have different parity","The only common factor is 1","The denominator is even"]);

section("Make and unmake a whole",fractions,7,[22,24,26],"Regroup equal pieces to switch between improper fractions, whole numbers and mixed numbers.",
  ["Use quotient and remainder","With 29 sixths, group 24 pieces into four wholes. Five sixths remain. Thus ~\\frac{29}{6}=4\\frac56~. Check by calculating ~4\\times6+5~."]);
ask("All the pieces count","A tray holds 17 quarter-slices. How many complete sets of four are there, and how many slices remain? Enter the two counts in that order.","eqMixed",[17,4],[4,1],
  "A complete set is four quarters.","Four full sets use 16 slices.","There are four sets and one quarter left. Thus ~17/4=4\\frac14~.","ordered");
ask("Name the form","How would you classify ~23/8~ as written?","eqMixed",[23,8],"Improper fraction",
  "Compare the two terms and inspect the written form.","The numerator is greater than the denominator.","It is an improper fraction. Its equivalent mixed number is ~2\\frac78~.",["Proper fraction","Improper fraction","Mixed number"]);
ask("Convert then reduce","Express ~30/8~ as a mixed number with the fractional part in lowest terms. Enter the whole number, then the new numerator and denominator.","eqMixed",[30,8],[3,3,4],
  "Make whole strips first and reduce the leftover part.","Three wholes use 24 eighths. The remainder is ~6/8=3/4~.","The mixed number is ~3\\frac34~. Enter 3, 3 and 4.","ordered");
ask("Rebuild the numerator","A roll contains ~5\\frac27~ metres of cloth. How many sevenths of a metre does it contain?","eqMixed",[35,7],37,
  "Convert only the five wholes first.","Each metre contains seven sevenths, giving 35 sevenths.","Add the remaining two sevenths to get ~37/7~ metres, so the count is 37.");
ask("Exactly on a whole","Select all the fractions that represent a whole number.","eqMixed",[32,8],"~24/6~|~32/8~|~45/9~",
  "Test the remainder when the numerator is divided by the denominator.","The exact quotients for ~24/6~, ~32/8~ and ~45/9~ are 4, 4 and 5.","The other two leave a remainder. A fraction can represent an exact whole.",["~24/6~","~31/5~","~32/8~","~45/9~","~47/6~"]);

section("Read a hundred square",decimal,7,[27,29,31],"Use place value and common factors to recognise the same share as a decimal, fraction and percentage.",
  ["From hundredths to fifths","For 60 coloured cells, ~0.60=60\\%=\\frac{60}{100}~. Group the cells in twenties to get three shaded groups out of five, or ~3/5~."]);
ask("Two digits after the point","Write 0.36 as a fraction in lowest terms.","eqHundred",[36,1],"9/25",
  "Thirty-six hundredths gives the starting fraction.","The numerator and denominator of ~36/100~ share a factor of 4.","The result is ~9/25~. Choose groups of four on the grid.","simplest");
ask("Shade the complement","A hundred square has 45 shaded cells. Express the unshaded share in lowest terms.","eqHundred",[45,4],"11/20",
  "Work with the complement of 45 hundredths.","There are 55 unshaded cells. Both 55 and 100 divide by five.","The unshaded share is ~55/100=11/20~.","simplest");
ask("Link the three forms","Choose all values equivalent to ~17/20~.","eqHundred",[85,4],"0.85|85%|~51/60~",
  "Scale twentieths to hundredths, then try another multiplier.","Multiplying both terms by five gives ~85/100~, which is 0.85 or 85%.","Multiplying both by three gives ~51/60~. The other choices change the share.",["0.085","0.85","85%","~51/60~","~34/60~"]);
ask("A missing percentage","A storage card has used ~13/25~ of its capacity. What percentage is used?","eqHundred",[50,3],52,
  "A percentage is a number of hundredths.","To turn 25 into 100 multiply by four. The same factor changes 13 to 52.","The share is ~52/100=52\\%~. Shade 52 cells to check.");
ask("Trailing zero","A pupil writes ~0.70=7/100~. Type the correct fraction in lowest terms.","eqHundred",[70,5],"7/10",
  "Check which digit is in the tenths column.","Seven tenths and zero hundredths means 70 out of 100.","Divide both terms by ten for ~7/10~. The fraction ~7/100~ would be 0.07.","simplest");

section("Decide and justify",fractions,10,[32,35,37],"Combine the size of the whole with a fraction. Use a restriction to find every possible equivalent form.",
  ["Do the ratios agree?","A group of 12 has 8 cyclists. A group of 30 has 20 cyclists. Although the counts differ, both fractions simplify to ~2/3~."]);
ask("An equal share of a larger group","In one class, 12 of 18 pupils play an instrument. Another class of 27 has the same fraction of musicians. How many musicians are in the second class?","eqMissing",[12,18,27],18,
  "Use an equivalent fraction with denominator 27.","The share of musicians is ~12/18=2/3~. A third of 27 is 9.","Two thirds of 27 gives 18 musicians.");
ask("Read the claim","Team A scores 15 times in 24 attempts. Team B scores 20 times in 32 attempts. Which team has the higher success rate?","eqCompare",[15,24,20,32],"The rates match",
  "Compare the fractions rather than the goal counts.","Divide 15 and 24 by 3, then divide 20 and 32 by 4.","Both fractions reduce to ~5/8~. The two rates match.",["Team A","Team B","The rates match"]);
ask("Two sizes of ribbon","Ribbons A and B each have seven equal sections, with four sections coloured. The ribbons are 28 cm and 49 cm long. Find the difference in coloured length in centimetres.","eqUnits",[4,3,4,7],12,
  "Find the difference between one section of each ribbon.","One section measures 4 cm on A and 7 cm on B. The difference is 3 cm per section.","Across four coloured sections the difference is ~4\\times3=12~ cm.");
ask("Restrict the denominator","Find all denominators strictly between 25 and 55 for which a fraction with an integer numerator equals ~15/24~. Enter the denominators in increasing order.","eqMissing",[15,24,32],[32,40,48],
  "Reduce first. The possible denominators are multiples of the simplified denominator.","The fraction reduces to ~5/8~. The multiples of 8 near the interval are 24, 32, 40, 48 and 56.","Only 32, 40 and 48 lie strictly inside the interval. Their numerators are 20, 25 and 30.","ordered");
ask("A fixed difference","A fraction with positive integer terms equals ~4/7~. Its denominator is 18 larger than its numerator. Find its numerator.","eqSplit",[4,3,1],24,
  "Track the difference between the two counts as both are scaled.","In ~4/7~ the difference is three. To make it 18, multiply both terms by 6.","The fraction becomes ~24/42~. The required numerator is 24.");
ask("A fixed sum","A fraction in positive integers is equivalent to ~6/10~. Its numerator and denominator add to 72. Give them in that order.","eqMissing",[6,10,40],[27,45],
  "The simplest pair has the smallest possible sum.","The simplest form is ~3/5~ with a sum of 8. The required multiplier is ~72/8=9~.","The terms are 27 and 45. Their sum is 72, and dividing both by 9 recovers ~3/5~.","ordered");

section("Exit check",fractions,6,[38,39,40],"Find an exact equivalent, reduce a fraction fully and test an explanation.");
ask("Exit · Complete the numerator","Find ~x~ if ~\\frac{8}{14}=\\frac{x}{35}~.","eqMissing",[8,14,35],20,
  "Look for a fraction in sevenths.","Dividing both terms by two gives ~4/7~.","Multiplying both by five gives ~20/35~, so ~x=20~.");
ask("Exit · Lowest terms","Give ~84/132~ in lowest terms.","eqFactor",[84,132,2],"7/11",
  "Check for a shared factor of 12.","Dividing 84 and 132 by 12 gives 7 and 11.","The answer is ~7/11~. The remaining terms have no common factor above 1.","simplest");
ask("Exit · Explain the match","Why do ~5/9~ and ~20/36~ represent the same share of a strip?","eqSplit",[5,4,1],"Every ninth is split into four equal parts",
  "Use the same whole for both descriptions.","Dividing every ninth into four equal pieces gives 36 pieces, of which 20 are shaded.","Both counts have grown by the same factor of four, so the shaded area stays fixed.",["The numerators are both multiples of 5","Every ninth is split into four equal parts","Both fractions are less than 1"]);

export const equivalentDeck=assemble(course[25],groups,cards,{model:"eqSplit",seed:[3,2,1]},{
  hook:"Three columns out of five are shaded. Add horizontal lines to make twenty cells. How can twelve shaded pieces cover exactly the same area as three?",
  objective:"Explain equivalent fractions using equal parts of a whole, find missing terms, simplify with common factors and connect improper fractions, mixed numbers and hundredths.",
  success:"I can justify an equivalent form, prove a fraction is in lowest terms and explain why equal fractions do not always mean equal amounts.",
  codes:"C1.4 / E1.4 · C1.6 / E1.6 · C1.13 / E1.13",
  homework:"Draw two equal strips for 18/30 and 12/20. Show a common simplified form, justify it using factors and describe the share as a percentage. Find an equivalent fraction whose terms add to 56. Explain how you checked it.",
  examples,
  notes:[
    ["Equal parts","The denominator names the number of equal parts in one whole. The numerator counts parts of that size. Name the reference whole before comparing amounts."],
    ["Equivalent forms","Multiply both terms by the same positive integer or divide both by a shared factor. Multiplying by ~k/k~ multiplies the value by one."],
    ["Lowest terms","Divide by the highest common factor. Check that the final numerator and denominator share no positive integer factor except 1."],
    ["Test a match","With positive denominators, ~a/b=c/d~ exactly when ~ad=bc~. These are the numerators obtained using the same denominator ~bd~."],
    ["Whole and part","A positive proper fraction is below one. In an improper fraction the numerator equals or exceeds the denominator. Divide to regroup. Keep the quotient as the whole part and simplify the fraction formed from the remainder."],
    ["Hundredths","A percentage gives parts per hundred. For example, ~0.45=45/100=9/20=45\\%~. Check the place value of zeros."]
  ]
});
