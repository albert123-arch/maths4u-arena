import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-factors-multiples",integer="lower-0862-s8-integer-calculations";

section("Find a complete list",reader,6,[1,4,5],"Match factors with their partners and distinguish a shared divisor from a shared multiple.",
  ["Tiles in rows","With 28 tiles, try row lengths 1, 2, 3, 4 and 5. Exact rows give pairs ~(1,28),(2,14),(4,7)~. As ~6^2>28~, every pair must already have appeared."]);
ask("Badge trays","A tray holds 26 badges in equal rows with no empty places. List all possible positive row lengths, including one full row.","s7Pairs",[26,13,1],[1,2,13,26],
  "A row length and the number of rows form a pair.","The pairs are 1 with 26 and 2 with 13. No integer from 3 to 5 divides 26.","Read both ends of each pair to find all four lengths.");
ask("A square arrangement","List the positive factors of 49. Include each factor just once.","s7Pairs",[49,7,1],[1,7,49],
  "Find a pair with two equal entries.","The exact pairs are ~(1,49)~ and ~(7,7)~.","The square arrangement gives just one new length, seven.");
ask("Possible team sizes","Two clubs have 32 and 48 members. They form teams of the same size within each club, with nobody left over. List all possible team sizes, including one.","s7Pairs",[32,48,2],[1,2,4,8,16],
  "Read both lists before choosing.","The factors of 32 are 1, 2, 4, 8, 16 and 32.","All except 32 divide 48.");
ask("Find the negative steps","A counter moves from zero to −18 in equal negative steps. It takes 2, 3 or 6 steps. Give the set of possible changes per step.","ipFacts",[-9,2,1],[-9,-6,-3],
  "Divide the final value by each possible number of steps.","Two steps give −9 per step. Three give −6 per step.","Six steps give −3 per step. Check each rate by multiplying back.");
ask("Ends of the lists","Find the largest positive factor shared by 14 and 21, then the smallest positive multiple shared by both.","overlap",[14,21],[7,42],
  "The first answer must divide both inputs. Both inputs must divide the second answer.","Write ~14=2\\times7~ and ~21=3\\times7~. Only seven is shared among the primes.","For the multiple use two, three and seven once each, giving 42.","ordered");
ask("One divides the other","For 13 and 65, give the highest common factor (HCF) and lowest common multiple (LCM), in that order.","overlap",[13,65],[13,65],
  "Check whether thirteen divides the larger number.","Since ~65=5\\times13~, the smaller number divides both.","The larger number is already a multiple of both. The answers are 13 and 65.","ordered");

section("Recall signs and powers",integer,5,[9,15,21],"Use inverse operations to check a signed result and keep brackets around a negative base.",
  ["A pair or a triple","~(-4)^2=16~ because two negative factors give a positive product. Multiplying once more by −4 gives ~(-4)^3=-64~. A square root symbol on its own means the non-negative root."]);
ask("A lift reverses","A lift starts at level −5, rises 12 levels and descends 9 levels. Give the level after each move.","s7Move",[-5,12,0,0],[7,-2],
  "Mark the starting level before moving.","The rise takes the lift to ~-5+12=7~.","Moving down nine gives ~7-9=-2~.","ordered");
ask("Undo a penalty","A score of −11 includes a penalty of −6. The penalty is removed and a bonus of 9 is then awarded. Give the two new scores in order.","s7Move",[-11,-6,1,0],[-5,4],
  "Subtracting the penalty adds six.","The revised score is ~-11-(-6)=-5~.","Add nine to reach four.","ordered");
ask("Depth change","A sensor descends 7 m per minute. With up positive, give the change in metres after 4 minutes, then the change if the rate is reversed for a fresh 4-minute trip.","ipTrail",[-7,4,0],[-28,28],
  "Use opposite signs for the two rates.","Four lots of −7 give −28.","Four lots of 7 give 28. These trips have equal lengths.","ordered");
ask("Recover the rate","Eight equal changes total −96. Give one change, then the number of such changes needed for a total of −60.","ipFacts",[-12,8,1],[-12,5],
  "Undo the eight equal changes with division.","Each change is ~-96\\div8=-12~.","To get −60, divide by −12. Five changes are needed.","ordered");
ask("A cooler warms","A cooler at −18 °C warms by 5 °C each hour. Give the temperature after three hours and after five hours, in °C.","s7Move",[-18,15,0,0],[-3,7],
  "Both times are measured from the start.","At three hours the rise is 15 degrees, giving −3 °C.","At five hours it is 25 degrees, giving 7 °C.","ordered");
ask("Subtract a loss","Evaluate ~9-(-13)~ and ~-13-9~ in that order.","s7Move",[9,-13,1,0],[22,-22],
  "Interchanging the numbers reverses the change.","The first calculation is ~9+13=22~.","The second moves nine below −13, giving −22.","ordered");
ask("Where is the sign?","Evaluate ~(-9)^2~ and ~-9^2~ in order.","signPower",[9,2,0],[81,-81],
  "Decide whether the minus sign belongs to the base.","Two copies of −9 give 81.","In the second expression the negative sign is applied after squaring, so the answer is −81.","ordered");
ask("Two powers of five","Find the square and then the cube of −5.","signPower",[5,3,0],[25,-125],
  "Multiply by −5 each time.","The square is ~(-5)(-5)=25~.","The cube is ~25(-5)=-125~.","ordered");
ask("Undo two powers","Evaluate ~\\sqrt{121}~ and ~\\sqrt[3]{-216}~ in order.","signPower",[6,3,0],[11,-6],
  "Check each proposed root by raising it to the matching power.","The non-negative number with square 121 is 11.","The cube of −6 is −216, giving a cube root of −6.","ordered");
ask("Difference of cubes","Give the value of ~4^3~, then the increase from ~4^3~ to ~5^3~.","s7PowerGap",[4,3],[64,61],
  "Calculate each cube before finding the difference.","Four cubed is 64 and five cubed is 125.","The increase is ~125-64=61~.","ordered");
ask("Fence a root","Give the two consecutive positive integers between which ~\\sqrt{138}~ lies, smaller first.","s7PowerGap",[11,2],[11,12],
  "Find square numbers on either side of 138.","We have ~121<138<144~.","Taking square roots gives ~11<\\sqrt{138}<12~.","ordered");
ask("Both solutions","Give the smaller and larger integer solutions of ~x^2=169~.","s7PowerGap",[12,2],[-13,13],
  "Squaring removes the sign.","Both 13 and −13 have a square of 169.","In increasing order these are −13 and 13.","ordered");
ask("A wider border","A square board grows from side 9 cm to side 10 cm. Give the old area and the extra area in square centimetres.","s7PowerGap",[9,2],[81,19],
  "Work with areas before subtracting.","The original area is ~9^2=81~.","The extra area is ~100-81=19~ square centimetres.","ordered");
ask("A negative cube","First give ~\\sqrt[3]{-343}~. Then square that result.","signPower",[7,3,0],[-7,49],
  "The cube root of a negative number is negative.","Three copies of −7 give −343.","Squaring −7 gives 49.","ordered");
ask("Choose the order","Evaluate ~3+2\\times(-6)^2~ and ~(3+2)\\times(-6)^2~, in order.","signPower",[6,2,0],[75,180],
  "Compute the square first. Look at the sum in brackets.","The square is 36. The first expression gives ~3+72=75~.","The second gives ~5\\times36=180~.","ordered");

section("Test a factor tree",reader,7,[22,24,25],"Split composite numbers until every leaf is prime and check the starting product.",
  ["Two routes to 60","Split 60 into ~6\\times10~ or ~3\\times20~. Both routes end in 2, 2, 3 and 5. The shorter record is ~2^2\\times3\\times5~. The index counts copies."]);
ask("An unfinished split","A tree for 78 starts with 6 and 13. Which leaf must still be split?","tree",[78,6,1],6,
  "A prime must have exactly two positive factors.","Thirteen is prime, but six has factors two and three.","Split the leaf labelled six to obtain three prime leaves.");
ask("A missing leaf","A prime product for 90 is ~2\\times3^2\\times p~. Find the missing prime ~p~.","tree",[90,9,1],5,
  "Multiply the known leaves before dividing.","Two threes and one two make 18.","The remaining factor is ~90\\div18=5~, a prime.");
ask("Read repeated leaves","A factor tree starts from ~72=8\\times9~. Give the number of twos and the number of threes at its prime leaves.","tree",[72,8,1],[3,2],
  "Split both branches fully.","Eight contributes three twos. Nine contributes two threes.","The check is ~2^3\\times3^2=72~.","ordered");

ask("Common prime copies","Write 20 and 50 as prime products. Give the number of twos they share, then the number of fives they share, matching each copy only once.","overlap",[20,50],[1,1],
  "Match a two on one side to a two on the other.","Twenty is ~2^2\\times5~. Fifty is ~2\\times5^2~.","Only one two and one five can be matched.","ordered");
ask("A change of branch","Two trees for 84 begin with ~6\\times14~ and ~7\\times12~. Give the total number of prime leaves in the first tree and the number of different primes in the second.","tree",[84,6,1],[4,3],
  "Compare the ends of the two trees.","Both lists are 2, 2, 3 and 7, in some order.","There are four leaves and three different primes. Count both copies of two as leaves, but list the prime two just once.","ordered");

section("Spot the unfinished work",reader,8,[29,32,36,40],"Use the original number to check a split, a missing leaf or a repeated prime.",
  ["A correct product can be unfinished","~105=5\\times21~ passes a multiplication check, but 21 still splits. Only ~3\\times5\\times7~ is a product entirely of primes."]);
ask("Two-digit partner","A first split of 102 uses 6. What is the other branch?","tree",[102,6,0],17,
  "Find a quotient.","Six lots of 15 give 90, leaving two more lots.","The partner is 17. Check ~6\\times17=102~.");
ask("A perfect square branch","A tree for 147 splits into 3 and 49. What prime appears twice?","tree",[147,3,1],7,
  "Split the larger branch.","The two equal factors of 49 are both prime.","There are two copies of seven.");
ask("Reject a short tree","A pupil writes ~154=2\\times77~ and stops. What is the smallest prime divisor of the unfinished branch?","tree",[154,2,1],7,
  "Test small primes in order against 77.","The branch 77 is divisible by none of 2, 3 and 5.","Seven works because ~7\\times11=77~.");
ask("Replace the composite leaf","A split of 114 ends in 3 and 38. Give the two prime factors of 38, smaller first.","tree",[114,3,1],[2,19],
  "Use the parity of 38.","An even number has a factor of two.","The quotient 19 is prime, so the two leaves are 2 and 19.","ordered");
ask("Recover the root","A finished tree has leaves 2, 2, 5 and 11. What number is at the top?","tree",[220,4,0],220,
  "Multiply in pairs.","The twos give four. Five times eleven is 55.","The root is ~4\\times55=220~.");
ask("A prime product for 126","Start from ~126=9\\times14~. Type the full product of primes for 126, keeping every repeated factor.","tree",[126,9,1],126,
  "Open each branch into two primes.","Nine gives two threes. Fourteen gives two and seven.","Collect the factors as ~2\\times3^2\\times7~.","product");
ask("Separate names from copies","For 198, list each different prime factor just once.","tree",[198,9,1],[2,3,11],
  "Start with nine times 22.","The full list of leaves is 3, 3, 2 and 11.","Only 2, 3 and 11 are distinct.");
ask("An omitted factor","A learner writes ~2^2\\times3\\times5~ for 180. By which prime must the expression be multiplied to fix it?","tree",[180,12,1],3,
  "Compare the product with 180.","The written product gives 60.","The missing multiplier is ~180\\div60=3~.");
ask("Inspect an odd square","How many prime leaves, counting repetitions, are in a complete tree for 225?","tree",[225,15,1],4,
  "Use two equal branches.","Each 15 gives one three and one five.","Two lots of two leaves give four.");
ask("First branches for 66","List all possible smaller factors in a split of 66 into two whole numbers greater than one.","tree",[66,3,0],[2,3,6],
  "The smaller factor cannot exceed eight.","The possible pairs are ~(2,33),(3,22),(6,11)~.","Each other integer from 2 to 8 leaves a remainder. The smaller entries are 2, 3 and 6.");
ask("Follow the ladder","Start with 252. Divide successively by 2, 2 and 3. What number remains to be split?","ladder",[252,0],21,
  "Record each quotient on a new line.","The first two quotients are 126 and 63.","Dividing by three now gives 21.");
ask("Keep the last prime","Start with 286. Divide first by 2 and then by 11. Give the two quotients in order.","ladder",[286,0],[143,13],
  "Use the new quotient for the second division.","Half of 286 is 143.","Eleven goes into 143 exactly thirteen times.","ordered");
ask("Repeated division by two","How many times can you divide 224 by two before first getting an odd whole number?","ladder",[224,1],5,
  "Stop when the quotient is odd.","The quotients are 112, 56, 28, 14 and 7.","Five exact divisions remove all the twos.");
ask("The remaining possibilities","The primes 2, 3, 5, 7 and 11 are available. Which of these divide 330? List all that work.","tree",[330,10,1],[2,3,5,11],
  "Split into 10 and 33.","Ten supplies 2 and 5. The other branch supplies 3 and 11.","These four primes already multiply to 330, so seven is excluded.");

section("Read the structure",reader,7,[41,46,51,55],"Use exponents to record repeated leaves and distinguish a count of leaves from a list of prime divisors.",
  ["Count every leaf","For ~108=4\\times27=2^2\\times3^3~, the counts in order are 2 and 3. There are five leaves but only two different prime divisors."]);
// Each row specifies an initial split and the prime bases whose multiplicities are requested.
const records:[number,number,number[],number[]][]=[
  [40,5,[2,5],[3,1]],[54,6,[2,3],[1,3]],[98,7,[2,7],[1,2]],[121,11,[2,11],[0,2]],
  [135,9,[3,5],[3,1]],[168,12,[2,3,7],[3,1,1]],[200,10,[2,5],[3,2]],
  [243,9,[2,3],[0,5]],[294,14,[2,3,7],[1,1,2]],[360,18,[2,3,5],[3,2,1]]
];
const joinFactors=(values:number[])=>values.join("\\times ");
for(const [n,d,bases,counts] of records){
  const leaves=bases.flatMap((p,i)=>Array<number>(counts[i]).fill(p));
  ask("Prime counts in "+n,"For "+n+", give the numbers of copies of the following primes, in this order — "+bases.join(", ")+". Use zero for a missing prime.",
    "tree",[n,d,1],counts,"Split both "+d+" and "+n/d+" into primes, leaving any prime branch alone.",
    "Expanding ~"+n+"="+d+"\\times "+n/d+"~ gives ~"+joinFactors(leaves)+"~.",
    "Count each requested prime in order to get "+counts.join(", ")+". Check by multiplying the leaves.","ordered");
}
const leafSets:[number,number,number[],string][]=[
  [44,4,[2,11],"Split 44 into 4 and 11. Which different primes appear at the ends?"],
  [75,5,[3,5],"Which prime numbers divide 75? List each once."],
  [112,7,[2,7],"Which primes can be used as the first divisor in a division ladder for 112?"],
  [156,12,[2,3,13],"A tree for 156 has two equal prime leaves. List all the different prime labels, including the repeated label once."],
  [231,11,[3,7,11],"A box contains 231 counters. Which prime numbers of equal groups can use every counter?"],
  [350,14,[2,5,7],"Give all possible prime row lengths for a rectangular array of 350 dots."]
];
for(const [n,d,primes,prompt] of leafSets){
  const rest=n/d;
  ask("Distinct divisors of "+n,prompt,"tree",[n,d,1],primes,"Look for prime divisors of both branches.",
    "Start from ~"+n+"="+d+"\\times "+rest+"~. Split each composite branch until only primes remain.",
    "The separate prime labels are "+primes.join(", ")+". Repeated copies give the same divisor.");
}

section("Use powers as a record",reader,7,[58,65,70,72],"Interpret positive and zero indices and complete groups of equal prime factors.",
  ["One copy is missing","~45=3^2\\times5~. Another five completes the pair and makes ~225=15^2~. A missing prime has exponent zero, so a factor such as ~2^0=1~ does not change the product."]);
ask("Rebuild an indexed product","Find the number represented by ~2^4\\times3^0\\times5~.","powers",[4,0,1,2],80,
  "A non-zero number to power zero gives one.","Four twos make 16 and ~3^0=1~.","The product is ~16\\times1\\times5=80~.");
ask("Remove two copies","Start with ~2^5\\times3^2~. Divide by ~2^2~. Give the remaining exponent of two, then the value of the quotient.","powers",[5,2,0,2],[3,72],
  "Cancel only the matching copies.","Three twos remain and both threes stay.","This gives ~2^3\\times3^2=72~.","ordered");
ask("Which leaves repeat?","For 300, list the primes that occur at least twice in its prime product.","tree",[300,10,1],[2,5],
  "Try 10 times 30.","The complete product is ~2^2\\times3\\times5^2~.","Two and five appear twice. Three appears once.");
ask("Single copies","Which primes occur exactly once among the prime leaves of 132?","tree",[132,11,1],[3,11],
  "Split 132 into 11 and 12.","The leaves are 2, 2, 3 and 11.","Three and eleven occur just once.");
ask("Odd leaves only","List the different odd prime factors of 210.","tree",[210,14,1],[3,5,7],
  "Separate the only even prime.","The branches 14 and 15 give 2, 7, 3 and 5.","Omit two to keep the odd prime factors 3, 5 and 7.");
ask("Prime factors above three","Find the prime factors of 286 that are greater than three.","tree",[286,13,1],[11,13],
  "Remove a factor of two.","The remaining 143 is ~11\\times13~.","Both 11 and 13 meet the condition.");
ask("Can the split begin here?","Which of 4, 6, 8, 9 and 10 can start an exact division of 216?","tree",[216,8,1],[4,6,8,9],
  "Compare the prime factors of each choice with three twos and three threes.","The quotients for 4, 6, 8 and 9 are 54, 36, 27 and 24.","Ten requires a five. Only 4, 6, 8 and 9 work.");
ask("Recover a pair of primes","Two different primes multiply to 221. Give both primes.","tree",[221,13,0],[13,17],
  "Try small primes up to the square root.","None of 2, 3, 5, 7 or 11 divides 221. Thirteen does.","The partner is seventeen, itself prime.");

ask("Square factors of 180","A prime square is the square of a prime number. List all prime squares that divide 180.","tree",[180,10,1],[4,9],
  "Look for pairs in the full product.","We have ~180=2^2\\times3^2\\times5~.","Only the twos and threes can be paired. Their squares are 4 and 9.");
ask("Odd powers","For ~120=2^3\\times3\\times5~, list the primes whose exponents are odd.","powers",[3,1,1,2],[2,3,5],
  "A prime written on its own has exponent one.","The exponents in order are 3, 1 and 1.","All three are odd. The requested primes are 2, 3 and 5.");
ask("Missing partners","To make 150 a square using the smallest positive integer multiplier, which different prime factors must you supply?","powers",[1,1,2,2],[2,3],
  "A square needs pairs of equal primes.","In ~150=2\\times3\\times5^2~, only the fives are paired.","Supply a two and a three. The check is ~150\\times6=900=30^2~.");
ask("Make groups of three","In ~360=2^3\\times3^2\\times5~, which primes are in incomplete groups of three?","powers",[3,2,1,3],[3,5],
  "Treat each prime separately.","The three twos already make a complete group.","The two threes and single five still need more copies. The primes are 3 and 5.");
ask("Powers of two in a tree","List all powers of two greater than one that divide 240.","tree",[240,15,1],[2,4,8,16],
  "Separate the twos from the odd part.","The split ~240=16\\times15~ gives exactly four twos.","Use one to four copies to make 2, 4, 8 and 16.");
ask("Which squares fit?","From 4, 9, 16, 25 and 36, select every number that divides 144.","powers",[4,2,0,2],[4,9,16,36],
  "Multiple pairs of primes can be used together.","The product ~2^4\\times3^2~ allows 4, 9, 16 and also ~4\\times9=36~.","There are no fives, so 25 does not fit.");
ask("Smallest cube multiplier","Find the smallest positive whole number by which to multiply 72 to obtain a cube.","powers",[3,2,0,3],3,
  "Complete the groups of three.","There are three twos but only two threes.","One more three gives ~72\\times3=216=6^3~.");
ask("Read the index change","For ~2^3\\times3^2~ multiplied by ~2^2\\times3~, give the new exponents of two and three in order.","powers",[3,2,0,3],[5,3],
  "The bases stay the same.","For two, add three and two copies. For three, add two and one.","The new product is ~2^5\\times3^3~.","ordered");

section("Match prime copies",reader,6,[73,76,78],"For positive whole numbers, keep the smaller exponent of each prime for the HCF and the larger exponent for the LCM.",
  ["Compare 24 and 36","~24=2^3\\times3~ and ~36=2^2\\times3^2~. Their HCF is ~2^2\\times3=12~. The LCM needs every copy required by either number, giving ~2^3\\times3^2=72~."]);
const comparisons:[number,number,string,string,number,number][]=[
  [18,30,"2\\times3^2","2\\times3\\times5",6,90],
  [27,45,"3^3","3^2\\times5",9,135],
  [22,35,"2\\times11","5\\times7",1,770],
  [32,48,"2^5","2^4\\times3",16,96],
  [16,112,"2^4","2^4\\times7",16,112],
  [84,126,"2^2\\times3\\times7","2\\times3^2\\times7",42,252]
];
for(const [a,b,left,right,h,l] of comparisons){
  ask("Match "+a+" with "+b,"For "+a+" and "+b+", give the HCF and then the LCM. Check each result against both numbers.",
    "overlap",[a,b],[h,l],"Count matching copies first. Include all unmatched copies when building the LCM.",
    "Compare ~"+a+"="+left+"~ with ~"+b+"="+right+"~. "+(h===1?"No prime is shared. The only common positive factor is one.":"The shared copies multiply to "+h+"."),
    "Using the larger count for each prime gives "+l+". This is "+l/a+" times "+a+" and "+l/b+" times "+b+".","ordered");
}

section("Choose a method and convince",reader,9,[81,84,90,94,97],"Choose between equal groups and repeating events. Test an example and explain why a claim always holds or find a counterexample.",
  ["From an example to a reason","For 15 and 25, the HCF is 5 and the LCM is 75. This example fits the claim that the HCF divides the LCM. For any pair, the HCF divides the first number and the first number divides the LCM. Following both steps proves the claim for every positive pair."]);
ask("Which sizes work?","A craft box has 36 blue beads and 54 green beads. Can you make 3, 4, 6, 9 or 12 identical packs using all the beads? Give all suitable pack counts.","common",[36,54,4],[3,6,9],
  "Both colours must divide exactly.","Only 3, 6 and 9 from the list divide 54.","All three also divide 36. Each gives a whole number of beads of each colour per pack.");
ask("Coincidences in one minute","Two lights first flash together at time zero. They repeat every 6 and 10 seconds. List every positive time in seconds up to and including 60 when they coincide.","cycles",[6,10,0],[30,60],
  "Find the first positive time in both lists.","The LCM is ~2\\times3\\times5=30~ seconds.","Subsequent meetings occur every 30 seconds, so include 30 and 60.");
ask("Cut two rolls","A shop divides 72 m and 108 m rolls into equal whole-metre lengths, using both rolls completely. Give the longest possible length in metres and the total number of pieces.","cuts",[72,108,12],[36,5],
  "The length divides both rolls.","The HCF is 36. The rolls supply two and three pieces.","The longest length is 36 m and the total is five pieces.","ordered");
ask("Paired alarms","Two timers sound together at zero, then every 12 and 18 minutes. Give the next meeting time in minutes and the number of 12-minute intervals in that time.","cycles",[12,18,0],[36,3],
  "The next time is the least positive common multiple.","The first common positive time is 36 minutes.","There are ~36\\div12=3~ shorter intervals.","ordered");
ask("Pack a kit","A coach uses 40 cones and 56 markers to make as many identical kits as possible with no leftovers. Give the number of kits, cones per kit and markers per kit.","kits",[40,56,2],[8,5,7],
  "A kit count divides both stocks.","The HCF is eight. Divide each stock by eight.","Each of the eight kits has five cones and seven markers.","ordered");
ask("Two paths at a junction","A pupil wants the first positive distance marked on both a 15 m interval scale and a 20 m interval scale starting at zero. Which calculation finds it?","overlap",[15,20],"Find the LCM of 15 and 20",
  "Each scale must divide the distance exactly.","The first shared mark is at 60 m.","Taking the smallest positive shared multiple gives this distance.",["Find the HCF of 15 and 20","Find the LCM of 15 and 20","Add the two intervals"]);
ask("Useful square tiles","A rectangle measures 48 cm by 60 cm. From 3, 4, 5, 6 and 8 cm, list every side length of square tiles that can cover it in straight rows without cutting.","common",[48,60,5],[3,4,6],
  "Check the two sides separately.","Five does not divide 48 and eight does not divide 60.","The lengths 3, 4 and 6 cm divide both sides.");
ask("Possible shared marks","Which of 24, 36, 48, 60 and 72 are multiples of both 8 and 12?","cycles",[8,12,0],[24,48,72],
  "Locate every multiple of the LCM.","The LCM is 24.","The listed multiples of 24 are 24, 48 and 72.");
ask("Change just one number","Keep 18 fixed. Give the HCF of 18 and 24, then the HCF of 18 and 25.","overlap",[18,24],[6,1],
  "Change the second slider by one and look for lost matches.","At 24 the shared factors include two and three, giving six.","At 25 the only prime is five, which does not divide 18. The HCF falls to one.","ordered");
ask("Double both inputs","The HCF of 15 and 21 is 3 and their LCM is 105. Double both inputs. Find the HCF and LCM of the new pair.","overlap",[30,42],[6,210],
  "Each side has one additional two.","This extra copy is shared by 30 and 42, so the HCF is six.","It is also needed once more in the LCM, giving 210.","ordered");
ask("Three display boards","Three boards refresh together and then every 8, 12 and 18 seconds. Give the first positive meeting time of just the 8 and 12 second schedules considered as a pair, then the first positive meeting of all three, in seconds.","overlap",[8,12],[24,72],
  "Combine two schedules before including the third.","The first two meet every 24 seconds.","The LCM of 24 and 18 is 72. Check that eight, twelve and eighteen all divide it.","ordered");
ask("Test a claim","Try 28 and 42. Give their HCF, their LCM and the result of dividing the LCM by the HCF.","overlap",[28,42],[14,84,6],
  "Compare both lists of prime factors.","The common product is ~2\\times7=14~. The least complete product is ~2^2\\times3\\times7=84~.","The quotient is six. This example supports the claim that the quotient is a whole number.","ordered");
ask("What has been proved?","A pupil finds a whole-number LCM divided by HCF for three chosen pairs. What has this shown?","overlap",[20,28],"The claim works for the three pairs tested",
  "Could there be other pairs?","Checking three examples establishes three individual results.","A general reason is still needed for a statement about every positive pair.",["All positive pairs have been checked","The claim works for the three pairs tested","The HCF must always be one"]);
ask("A product check","For 12 and 50, give the product of the two numbers and then the product of their HCF and LCM.","overlap",[12,50],[600,600],
  "Compute the two products independently.","Twelve times fifty is 600. The HCF is two and the LCM is 300.","The second product is also 600, as all prime copies have been counted once across the two results.","ordered");
ask("Find a missing input","Two positive integers have HCF 6 and LCM 180. One number is 30. Use the product rule to find the other number, then check by giving its HCF with 30.","overlap",[30,36],[36,6],
  "For two numbers, their product equals HCF times LCM.","The missing number is ~6\\times180\\div30=36~.","The HCF of 30 and 36 is six. Their LCM is 180 as required.","ordered");
ask("Challenge an equality","Someone says that the LCM always equals the product of two positive integers. Which pair disproves this?","overlap",[8,14],"8 and 14",
  "Look for a shared prime.","Pairs without a shared prime have an LCM equal to their product.","Eight and fourteen have HCF two. Their LCM is 56, half of 112.",["5 and 12","8 and 14","7 and 9"]);
ask("Two equal inputs","Give the HCF and LCM of 39 and 39.","overlap",[39,39],[39,39],
  "All the prime copies are shared.","The largest divisor of both numbers is 39.","The first positive multiple of both is also 39.","ordered");
ask("Three numbers, one group size","A teacher has 42 pens, 63 pencils and 84 cards. What is the greatest number of identical packs using everything?","overlap",[42,63],21,
  "Find the HCF of the first two counts and test it on the third.","The HCF of 42 and 63 is 21.","Since 84 is four lots of 21, all three stocks allow 21 packs.");
ask("Give a general reason","For any two positive whole numbers, why must their HCF divide their LCM?","overlap",[32,56],"The HCF divides the first number, which divides the LCM",
  "Follow a chain of exact divisions.","The first number is a whole multiple of the HCF. The LCM is a whole multiple of that number.","Multiplying those two whole multipliers makes the LCM a multiple of the HCF.",["The HCF is smaller, so it divides the LCM","The HCF divides the first number, which divides the LCM","Both numbers must be even"]);
ask("Extend the argument","For 10, 15 and 25, give the HCF of all three, their LCM and the LCM divided by the HCF.","overlap",[10,15],[5,150,30],
  "Combine 10 and 15, then include both fives needed by 25.","All three share five. The LCM is ~2\\times3\\times5^2=150~.","Dividing 150 by five gives 30. The same chain of exact divisions still applies.","ordered");

section("Exit · explain your choice",reader,5,[99,100,101],"Check that each leaf is prime, then justify the choice of HCF or LCM.");
ask("Exit · keep every copy","Type the full prime factorisation of 234. You may use indices.","tree",[234,9,0],234,
  "Split into nine equal groups.","We have ~234=9\\times26~. Split both factors.","The result is ~2\\times3^2\\times13~.","product");
ask("Exit · design the packs","Make the largest possible number of identical packs using all 45 green tiles and 75 white tiles. Give the number of packs and the white tiles per pack.","kits",[45,75,3],[15,5],
  "The pack count divides both stocks.","The HCF of 45 and 75 is 15.","There are ~75\\div15=5~ white tiles in each pack.","ordered");
ask("Exit · meet again","Two signals start together, then repeat every 14 and 20 seconds. Give their first positive meeting time in seconds and explain to a partner why a common factor would not work.","cycles",[14,20,0],140,
  "Both periods have to fit into the elapsed time.","Fourteen is ~2\\times7~ and twenty is ~2^2\\times5~.","The LCM is ~2^2\\times5\\times7=140~ seconds. The HCF is only two seconds, shorter than either period.");

export const stageEightFactorsDeck=assemble(lowerLessons[88],groups,cards,{model:"overlap",seed:[24,36]},{
  hook:"Two machines run in cycles of 24 and 36 seconds. Why does 12 work as a cut length for strips of 24 and 36 cm, but fail as the next meeting time in seconds?",
  objective:"Connect prime factorisation to factors and multiples, use the HCF and LCM to solve problems and justify a general claim.",
  success:"I can explain why different trees end in the same prime copies and why the HCF always divides the LCM of positive integers.",
  codes:"8Ni.03 · TWM.01 · TWM.04",
  homework:"Choose one pair with no shared prime and one pair with a repeated shared prime. Draw two different factor trees where possible. Calculate both HCFs and LCMs. Explain why the HCF must divide the LCM, even for three numbers.",
  examples,notes:[
    ["Factor pairs","For each exact division keep the divisor and quotient. Count a repeated factor in a square pair once in a list of distinct factors."],
    ["Prime leaves","Every split preserves the product. Continue to prime leaves. Different starting pairs change the shape of the tree but give the same prime factorisation."],
    ["Indices","For a prime p, the index in ~p^n~ counts copies. A missing prime can be recorded with index zero."],
    ["HCF","Use the smaller count for each prime. The result divides both numbers and fits equal groups."],
    ["LCM","Use the larger count for each prime. The first positive time on both schedules is a common multiple."],
    ["Convincing","An example tests a statement. For a proof, follow the exact divisions from HCF to one input to LCM."]
  ]
});
