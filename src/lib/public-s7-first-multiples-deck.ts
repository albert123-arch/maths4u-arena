import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-factors-multiples";

section("Follow a step size",reader,8,[1,2,4],"A multiple of a number is the result of multiplying it by a whole number. Our lists begin at the first positive multiple. The word common means that the same value appears in both lists.",
  ["Equal jumps","For a step of 6 the first four positive landings are 6, 12, 18, 24. Landing 4 is 24, not 4. To check, ~24\\div6=4~."]);
ask("Follow a ribbon","A ribbon has a mark every 8 cm, starting at 0. Give the first four positive positions in centimetres in increasing order.",
  "track",[8,1],[8,16,24,32],"Start at 8 and keep adding the same length.",
  "One and two steps give 8 and 16.","The next two marks are ~3\\times8=24~ and ~4\\times8=32~ cm.","ordered");
ask("Missing landing numbers","A frog jumps in equal steps of 7 from zero. Give the fourth landing position, then the number of jumps needed to land on 63.",
  "track",[7,4],[28,9],"The second answer is a count of jumps.",
  "Four jumps land at ~4\\times7=28~.","To recover the jump count divide ~63\\div7=9~.","ordered");
ask("Longer list","List the first ten positive multiples of 9 on paper. Enter the fifth, eighth and tenth in order.",
  "track",[9,5],[45,72,90],"Add 9 at each step. Check with multiplication.",
  "The list begins 9, 18, 27, 36, 45.","Continue with 54, 63, 72, 81, 90. The requested values are 45, 72 and 90.","ordered");
ask("Same number, different jumps","A green token jumps in sixes. An orange token jumps in nines. Each starts at zero. How many jumps does green need to reach 36, then how many does orange need?",
  "s7Board",[6,9,36],[6,4],"Test whether 36 is on each list by division.",
  "Green uses ~36\\div6=6~ jumps and orange uses ~36\\div9=4~.","Both quotients are whole numbers, so 36 is a common multiple. It need not be the first.","ordered");

section("Find the very first match",reader,10,[5,6,8],"The lowest common multiple (LCM) is the smallest positive number that is a multiple of both numbers. Zero is a common starting point. It cannot be the first positive match.",
  ["Start on the longer step","For 6 and 10 try 10, 20, 30. Only 30 divides exactly by 6. There is no smaller positive multiple of 10 left to test, so the LCM is 30."]);
ask("Two beat lists","Write the first ten positive multiples of 4 and of 6. Read off the first three shared values in increasing order.",
  "s7Board",[4,6,6],[12,24,36],"Read the sixes first. Check each against the fours.",
  "The fours reach 40 and the sixes reach 60. The matches within both lists are ~12=3\\times4=2\\times6~, 24 and 36.","They are 12 apart. The next shared value 48 is beyond the first ten fours.","ordered");
ask("What makes it lowest?","For steps of 8 and 12, give the LCM followed by how many steps of 8 make it. Tell a partner why 12 cannot be the answer.",
  "s7Board",[8,12,12],[24,3],"The only smaller positive multiple of 12 to try is 12 itself.",
  "12 is between 8 and 16. The next multiple of 12 is 24, which is a multiple of 8.","The first match is ~24=3\\times8~. It takes three steps of 8.","ordered");
ask("Five and seven","Find the first positive multiple shared by 5 and 7. Give this number, then the number of sevens and the number of fives in it.",
  "s7Board",[5,7,7],[35,5,7],"Look for a multiple of 7 ending in 0 or 5.",
  "The sevens begin 7, 14, 21, 28, 35. Only 35 in this list is a multiple of 5.","There are ~35\\div7=5~ sevens and ~35\\div5=7~ fives.","ordered");
ask("One list inside another","Find the first two positive common multiples of 6 and 18. Explain why every positive multiple of 18 works.",
  "cycles",[6,18,0],[18,36],"How many sixes make one block of 18?",
  "One block of 18 contains three sixes, so any number of blocks is a multiple of 6.","The first two blocks end at 18 and 36. No smaller positive number is a multiple of 18.","ordered");

section("Collect all the matches",reader,9,[9,10,12],"Once you know the LCM, its positive multiples give every positive match. Start at the LCM and check the ends of the requested interval carefully.",
  ["An interval with endpoints","The LCM of 3 and 8 is 24. From 24 to 75 inclusive the shared multiples are 24, 48 and 72. The next match 96 is too large."]);
ask("Inside a window","Give every common multiple of 4 and 10 strictly between 15 and 75. Enter the set in any order.",
  "s7Board",[4,10,15],[20,40,60],"Which tens are also multiples of 4?",
  "The first positive match is 20. Repeating that gap gives 40, 60, 80.","The first three fit the window and 80 is beyond it.");
ask("Include the end marks","Which numbers from 30 to 90 inclusive are multiples of both 6 and 15? Give the full set.",
  "s7Board",[6,15,30],[30,60,90],"Inclusive means you can use either boundary.",
  "15 does not divide exactly by 6. The next multiple of 15 is 30 and is the first match.","In this interval 30, 60 and 90 all work, including the two end marks.");
ask("One match beyond the board","Find the LCM of 9 and 12, then the first shared multiple greater than 100.",
  "s7Board",[9,12,12],[36,108],"Continue the pattern even after the hundred board ends.",
  "Try multiples of 12. The first two, 12 and 24, fail the test for 9. The third, 36, works.","The next matches are 72 and 108. The first above 100 is 108.","ordered");
ask("Between the flashes","Two lamps flash every 8 and 10 seconds from a shared flash at time 0. Give the times of their first two shared flashes after 0, then the gap between those flashes, all in seconds.",
  "cycles",[8,10,0],[40,80,40],"Try 10, 20, 30 and 40 against the list of eights.",
  "The first positive match is 40. Both lamps now begin the same pattern again.","They next flash together at 80. The gap is ~80-40=40~ seconds.","ordered");

section("What are we counting?",reader,8,[13,15,16],"Look for the smallest total made of complete packs of either size. If the question asks for packs, divide the total by the size of one pack.",
  ["Wheels and axles","Wheels come in packs of 8. Axles come in packs of 6 and each needs two wheels. One pack of axles needs 12 wheels. The LCM of 8 and 12 is 24 wheels. Buy three wheel packs and two axle packs."]);
ask("Pin badges","Pins come in bags of 9 and badge fronts in bags of 15. One of each makes a badge. Give the smallest positive number of badges with no parts left over, then the bags of pins and bags of fronts needed.",
  "s7Board",[9,15,15],[45,5,3],"Try the totals from one, two and three bags of fronts.",
  "Of 15, 30 and 45 only 45 is a multiple of 9. That gives the smallest total.","Use ~45\\div9=5~ bags of pins and ~45\\div15=3~ bags of fronts.","ordered");
ask("Two reels","A display must be exactly covered either by ribbons of 12 cm or by ribbons of 16 cm, with no cuts. Give the shortest possible positive length in cm, then the number of 12 cm ribbons needed.",
  "s7Board",[12,16,16],[48,4],"Which of the sixteens is also on the twelves list?",
  "16 and 32 fail. The length 48 cm can be made using three ribbons of 16 cm.","The same length uses ~48\\div12=4~ ribbons of 12 cm.","ordered");
ask("A minimum order","A school orders one pencil and one eraser per child. Pencils come in packs of 6 and erasers in packs of 8. At least 50 sets are needed. Give the least possible number of sets with no leftovers and the number of eraser packs.",
  "s7Board",[6,8,50],[72,9],"The very first match may be too small.",
  "The shared multiples are 24, 48, 72 and so on. The first at least 50 is 72.","Order ~72\\div8=9~ eraser packs. Check that 12 pencil packs give 72 pencils too.","ordered");
ask("Return to the gate","Two riders leave a gate together and take 6 and 14 minutes per lap. Give the first time in minutes when both are back at the gate together, then the laps each has completed in the same order.",
  "cycles",[6,14,0],[42,7,3],"Both need a whole number of laps. A meeting elsewhere on the track does not count.",
  "The first multiples of 14 are 14, 28 and 42. Only 42 is divisible by 6.","They return together after 42 minutes. The lap counts are 7 and 3.","ordered");

section("Challenge a claim",reader,8,[17,18,20],"A common multiple passes both division tests. To prove it is the lowest, rule out smaller positive multiples. Test any shortcut on a pair where the lists overlap early.",
  ["Check a product","Multiplying 4 by 14 gives 56. This is common, but the smaller number 28 is also on both lists. The product alone cannot prove a lowest value."]);
ask("A product is not a proof","Mira says the LCM is always the product of the two numbers. Which pair gives a counterexample?",
  "s7Board",[6,10,10],"6 and 10","Find a pair for which a smaller positive match exists.",
  "The product of 6 and 10 is 60, but ~30=5\\times6=3\\times10~.","For 2 and 5, 3 and 7, and 4 and 9, the first matches are the products 10, 21 and 36.",["2 and 5","3 and 7","6 and 10","4 and 9"]);
ask("The starting flash","Two lights flash together at zero and then every 4 and 9 seconds respectively. Why is zero excluded from the LCM?",
  "cycles",[4,9,0],"The LCM must be positive","Zero belongs to both lists if you allow zero steps.",
  "Both ~0\\times4~ and ~0\\times9~ equal zero, so it is a common multiple.","The LCM asks for the smallest positive one. The next meeting is 36 seconds later.",["Zero is odd","The LCM must be positive","Zero cannot be a multiple"]);
ask("Large steps, quick check","Find the LCM of 24 and 48, then the LCM of 24 and 72. Explain the shortcut you used.",
  "s7Board",[24,48,48],[48,72],"Check whether each larger number is already a multiple of 24.",
  "Since ~48=2\\times24~, the first pair matches at 48.","Since ~72=3\\times24~, the second pair matches at 72. Neither pair can meet before its larger step.","ordered");
ask("A hidden step","A step of 12 and a hidden step have LCM 36. The hidden step is 6, 8 or 9. Find it, then give the number of hidden steps to the first shared mark.",
  "s7Board",[12,6,36],[9,4],"Eliminate steps with a match too early or which never land on 36.",
  "Step 6 meets 12 at 12. Step 8 misses 36. Step 9 skips 12 and 24, then meets the twelves at 36.","The hidden step is 9 and it takes ~36\\div9=4~ jumps.","ordered");

section("Add a third rhythm",reader,10,[21,22,24],"First match two rhythms. Treat their repeating meeting time as one new rhythm and compare it with the third. Always check the start time in the story.",
  ["A third bell","Bells ring every 3, 4 and 8 minutes from a shared start. The first pair meets every 12 minutes. Of 12 and 24, only 24 is divisible by 8. All three first repeat together at 24 minutes."]);
ask("Does the third row matter?","Start with periods of 6 and 8 seconds from time zero. Select every third period that leaves the first positive shared time unchanged.",
  "s7Beats",[6,8,3,0],"3 s|4 s|6 s","Which proposed periods divide the first pair's LCM?",
  "The first two signals meet at 24 seconds. A third signal must also flash at 24 to keep this time.","Periods of 3, 4 and 6 seconds divide 24. Periods of 5 and 7 seconds do not.",["3 s","4 s","5 s","6 s","7 s"]);
ask("Three drum loops","Loops begin together and repeat every 4, 6 and 9 beats. A musician marks beat 12 as their next joint start. Which statement is correct?",
  "s7Beats",[4,6,9,12],"They first meet again at beat 36","Test multiples of the first pair's meeting time against the nines.",
  "The first two return together at beats 12, 24 and 36. The third returns at 9, 18, 27 and 36.","The first shared positive beat is 36.",["Beat 12 works for all","They first meet again at beat 18","They first meet again at beat 36"]);
ask("Set the clock","Three clocks chime every 5, 6 and 10 minutes. They chime together at 09:45. At what time do they next chime together?",
  "s7Beats",[5,6,10,0],"10:15","Find the waiting time before adding it to the clock time.",
  "A 10-minute chime is always also a 5-minute chime. The first positive match of 10 and 6 is 30 minutes.","Add 15 minutes to reach 10:00 and another 15 to reach 10:15.",["09:55","10:00","10:15","10:45"]);
ask("Count only new meetings","Signals repeat every 3, 5 and 6 seconds from a shared start. Give the first positive meeting time in seconds, then the number of shared flashes after the start up to and including 95 seconds.",
  "s7Beats",[3,5,6,0],[30,3],"A flash every 6 seconds already covers the period of 3.",
  "The first multiple of 6 divisible by 5 is 30. This is also a multiple of 3.","The flashes after zero are at 30, 60 and 90 seconds. The next, 120, is too late. Count three.","ordered");

section("Exit check",reader,7,[25,26,27],"Find a first match, use the meaning of lowest and choose a matching total in a real situation.");
ask("Exit · two steps","Give the smallest positive multiple common to 10 and 14, then the number of jumps of 14 needed to reach it.",
  "s7Board",[10,14,14],[70,5],"Test the fourteens for a last digit of zero.",
  "The first fourteens are 14, 28, 42, 56 and 70. The first match is 70.","It takes ~70\\div14=5~ jumps of 14.","ordered");
ask("Exit · a convincing check","Which reason proves that 24 is the LCM of 3 and 8?",
  "s7Board",[3,8,8],"8 and 16 fail the threes test and 24 passes it","You need to rule out all smaller possible matches.",
  "The positive multiples of 8 up to 24 are 8, 16 and 24.","Only 24 is divisible by 3. A shared value alone would not establish that it is the first.",["24 is bigger than 8","24 is a multiple of 3","8 and 16 fail the threes test and 24 passes it"]);
ask("Exit · theatre seating","Chairs must fill whole rows of either 9 or 12. What is the smallest number of chairs that works if more than 40 chairs are needed?",
  "s7Board",[9,12,40],72,"Find the LCM and keep going until the requirement is met.",
  "The LCM of 9 and 12 is 36. One block is too small.","Two blocks give 72 chairs. These form 8 rows of 9 or 6 rows of 12.");

export const firstMultiplesDeck=assemble(lowerLessons[2],groups,cards,{model:"s7Board",seed:[4,6,4]},{
  hook:"One lamp flashes every four seconds, another every six. They flash together now. How soon will you see a double flash again? How can you be sure you did not miss one?",
  objective:"Make lists of multiples, identify the lowest common multiple of numbers below 100 and use it to find when groups or cycles match.",
  success:"I can prove a match is the first positive one and decide whether my answer should be a total, a count or a time.",
  codes:"7Ni.04 · Lowest common multiple",
  homework:"Choose two periods below 15 with a first meeting between 30 and 60 beats. Make a timeline and prove it. Add a third period that keeps the same first meeting, then one that delays it. Explain both choices.",
  examples,notes:[
    ["Multiple","A positive multiple is made of one or more whole copies. For example ~18=3\\times6~, so 18 is a multiple of 6 and 6 is a factor of 18."],
    ["Common","A common multiple belongs to both lists. Divide by each step size to check that the number of jumps is whole."],
    ["Lowest","LCM means lowest common multiple. Start with the larger step and test its positive multiples in order. The first that passes both tests is the LCM."],
    ["More matches","Repeat the first shared block. The positive common multiples are the LCM, twice the LCM, three times the LCM and so on."],
    ["Three numbers","Find the LCM of two numbers first. Then find the LCM of that answer and the remaining number."],
    ["Read the question","A required minimum can rule out the first match. A count of packs or laps needs a division. A clock time needs the waiting time added to the starting time."]
  ]
});
