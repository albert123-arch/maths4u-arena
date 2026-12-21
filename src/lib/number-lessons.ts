import { numberPilots, type NumberTopic, type NumberPrompt } from "./number-lesson-index";

// Public, authored scaffolding only. No answer keys, attempts or private resources.
type Sequence = {
  opening:string; vocabulary:string; predict:string; choices:string[];
  investigate:string; fact:string; example:string; working:[string,string][];
  misconception:string; guide:string; apply:string; hints:[string,string,string]; exit:string;
  transfer:[problem:string,tex:string];
  prompts:Record<NumberPrompt,[label:string,placeholder:string]>;
};

export const numberLessons: Record<NumberTopic,Sequence> = {
  classify: {
    opening:"A lift starts at level 2 and goes down 6 levels. Ground level is 0. Sketch the journey before naming the final level.",
    vocabulary:"Natural numbers here start at 1. Integers include zero and the negative whole numbers too. A rational number is a ratio of integers with a non-zero denominator. All other real numbers are irrational.",
    predict:"One marker is at the square root of 25. Another is at the square root of 26. How many of these positions are rational?",
    choices:["Neither","Exactly one","Both"],
    investigate:"Record the square roots of 25 and 26. Compare the exact values with their positions. Now try zero and a negative integer. Which number types can overlap?",
    fact:"Only the root of 25 is rational here. A whole number is rational because it can be written over 1. The square root of a positive integer is rational exactly when that integer is a perfect square.",
    example:"A counter reads two billion, forty thousand and seventy-three. A pupil writes 2 040 073. Which group disappeared?",
    working:[
      ["Name the groups from right to left. The counter needs four groups.","\\text{bn}\\mid\\text{m}\\mid\\text{th}\\mid\\text{units}"],
      ["There are no millions. Keep their three places.","2\\mid000\\mid040\\mid073"],
      ["Check the size by expanding the groups.","2\\,000\\,000\\,000+40\\,000+73"],
      ["Read it back. The leading 2 counts billions.","2\\,000\\,040\\,073"],
    ],
    misconception:"A group can be silent when you read a number aloud. Dropping its digits can move a whole group three places to the right.",
    guide:"Read 3 006 000 052 aloud. Write the words, then explain the value of the 6 to a partner.",
    apply:"The archive holds eight billion, seventy-two million and nine records. A screen shows 872 000 009. Explain why that cannot be right.",
    hints:["Which group holds the single 8?", "Give each group after billions exactly three places. Which group is completely empty?", "For four billion and sixty thousand, write 4 | 000 | 060 | 000. Now identify the silent group in the archive count."],
    exit:"A classmate thinks every decimal is irrational. Use 0.375 as a counterexample. Then explain why rounding an irrational root on a calculator does not make the exact root rational.",
    transfer:["Five cards show exact values. Which positions, counting from the left, contain irrational numbers? Explain why a repeating decimal belongs with the fractions.","-3,\\quad\\sqrt{17},\\quad0.\\overline{2},\\quad\\sqrt{121},\\quad\\sqrt{125}"],
    prompts:{
      recall:["Which level does the lift reach?","Integer"],
      first:["Write 3 006 000 052 in words.","Use English words"],
      second:["What is the value of the digit 6?","Digits"],
      apply:["Write the correct record count in digits.","Digits, with or without groups"],
      exit:["Write 0.375 as a fraction in lowest terms.","a/b"],
      transfer:["Give all the irrational card positions.","Separate positions with commas"],
    },
  },
  factors: {
    opening:"A tray holds seven tiles in a row. Explain the difference between saying that 7 is a factor of 42 and that 42 is a multiple of 7.",
    vocabulary:"A positive factor divides a whole number exactly. Its positive multiples are found by multiplying it by 1, 2, 3 and so on. A prime has exactly two positive factors. A composite number has more than two.",
    predict:"Try to arrange 35 tiles and then 37 tiles in equal rows. The rectangle must have more than one row and more than one column. Which counts will work?",
    choices:["35 only","37 only","Both","Neither"],
    investigate:"Set the row width to 5 and record the results for 35 and 37 tiles. For 37, test each smaller side from 2 to 6. Why would a width of 7 or more only repeat a pair or leave gaps?",
    fact:"Five rows of seven fit 35. No prime up to 6 divides 37, so 37 is prime. In any factor pair, the smaller factor cannot exceed the square root of the total. Otherwise the product would exceed the total. One non-trivial pair proves a number is composite.",
    example:"A mosaic uses 77 identical tiles. Without listing every division up to 77, find all rectangular arrangements, ignoring rotations.",
    working:[
      ["Start with one row. Bound the smaller side.","8^2<77<9^2"],
      ["Test prime divisors up to 8. The last one works.","77=7\\times11"],
      ["Every smaller side from 2 to 8 except 7 contains a factor of 2, 3 or 5. None divides 77.","1\\times77,\\quad 7\\times11"],
      ["Read both sides of both rectangles.","1,7,11,77"],
    ],
    misconception:"A gap at one width rules out only that width. To prove primality you need to rule out every possible smaller prime divisor.",
    guide:"A tray holds exactly 81 counters. Its width and height are whole numbers. List the factor pairs and mark the one that makes a square.",
    apply:"A rail inspector places a marker every 17 metres, starting at metre 0. A crew checks only markers strictly between metres 58 and 115.",
    hints:["Are you dividing a fixed total or counting repeated steps?", "Find the first multiple above the lower bound, then add the same distance until the next stop is outside.", "With spacing 8 and limits 19 and 38, the stops are 24 and 32. Use the inspector’s spacing and limits now."],
    exit:"Two pupils disagree about 1. One says it is prime because it has no other positive factor. Use the definition of a prime to settle this.",
    transfer:["Three display boards have these tile counts. Only boards with a prime number of tiles go on sale. Choose the counts and justify when you stopped dividing.","91,\\quad97,\\quad119"],
    prompts:{
      recall:["How many complete rows can 42 tiles fill?","Whole number"],
      first:["What is the side length of the square tray?","Whole number"],
      second:["List all positive factors of 81, each once.","Separate values with commas"],
      apply:["Which metre marks does the crew check?","Separate values with commas"],
      exit:["How many distinct positive factors does 1 have?","Whole number"],
      transfer:["Which tile counts are prime?","Separate values with commas"],
    },
  },
  "prime-products": {
    opening:"A tree begins with 132 at its root. A pupil chooses 12 for the left branch. Decide how to find the right branch, then check the split by multiplying.",
    vocabulary:"An end point of a branch is a leaf. A prime factor tree is complete when every leaf is prime. In index form the exponent is the small raised number. It tells you how many copies of the base to multiply.",
    predict:"Start a tree for 84 with either 2 times 42 or 7 times 12. Compare the final leaves, counting every repeated prime. What will change?",
    choices:["Only the branching","The primes","The number of copies of a prime"],
    investigate:"Grow a tree one level at a time and record its prime product. Keep 84 fixed. Change the first split to 7 times 12, finish the second tree and compare the two products. Repeat for 60.",
    fact:"Only the branching changes. Each split replaces a whole number by two factors with the same product. When every leaf is prime, sorting the leaves gives the same list for every valid tree of that number.",
    example:"A seed library holds 252 packets. Organise the count as a product of prime powers, starting with 9 shelves.",
    working:[
      ["Find the packets per shelf.","252=9\\times28"],
      ["Split both composite factors.","9=3\\times3,\\quad28=4\\times7"],
      ["Split 4. Collect all prime leaves.","2\\times2\\times3\\times3\\times7"],
      ["Count each prime, then multiply back to check.","2^2\\times3^2\\times7=252"],
    ],
    misconception:"A product can give the right total and still contain a composite base. A power of 4 still needs to be expressed using prime factors.",
    guide:"A student splits 396 into 36 and 11. Split the 36 into two sixes. Sketch both branches before collecting the leaves.",
    apply:"A packing plan uses a power of 2, a power of 3 and one factor of 5. It packs exactly 1 080 items. The exponent on 2 is 3. Find the missing exponent on 3.",
    hints:["What part of the total is already accounted for?", "Divide out all the known factors, then count the remaining divisions by the missing prime.", "For 700 with known factors 4 and 25, the quotient is 7. Its exponent is 1. Now use the known factors of the packing plan."],
    exit:"A tree for 450 stops at 18 and 25. Explain what still needs splitting. Write the final product using each prime base once.",
    transfer:["Find the smallest positive whole number that can multiply 300 to give a perfect square. Draw a tree first. Which prime leaves have no partner?","300\\times n=k^2"],
    prompts:{
      recall:["What number belongs on the right branch?","Whole number"],
      first:["How many leaves labelled 3 will there be for 396?","Count"],
      second:["Write 396 as a product of prime powers. Use * and ^.","Example 2^3*5"],
      apply:["What is the index on 3?","Index"],
      exit:["Write 450 as a product of prime powers.","Use * and ^"],
      transfer:["What is the smallest possible n?","Whole number"],
    },
  },
  "hcf-lcm": {
    opening:"Two strips measure 18 cm and 30 cm. Cut each into 6 cm lengths without waste. Explain why 6 is a common factor.",
    vocabulary:"The highest common factor (HCF) is the greatest whole number that divides both totals exactly. The lowest common multiple (LCM) is the least positive whole number that both divide exactly.",
    predict:"Compare 6 and 8 with 12 and 8. What doubles when you change only the first number from 6 to 12?",
    choices:["Only the HCF","Only the LCM","Both","Neither"],
    investigate:"Compare 6 and 8 with 12 and 8. Record both pairs. Look for the longest cut that fits both strips. On the time lines, look for the first shared flash after zero. Try 6 and 12 too. Does your first rule always hold?",
    fact:"For 6 and 8 compared with 12 and 8, only the HCF doubles, from 2 to 4. Both waits are 24 seconds. A shared piece must fit inside both lengths a whole number of times. A shared time must contain a whole number of both periods. The zero flash is the start, so it cannot be the next meeting.",
    example:"For 72 and 90, find both the longest common unit and the smallest positive common total. Explain which prime powers are needed.",
    working:[
      ["Write the two prime products.","72=2^3\\times3^2,\\quad90=2\\times3^2\\times5"],
      ["Use only copies that both can supply.","\\mathrm{HCF}=2\\times3^2=18"],
      ["Include enough copies to cover either number.","\\mathrm{LCM}=2^3\\times3^2\\times5=360"],
      ["Check divisibility in the correct direction.","72/18=4,\\quad360/90=4"],
    ],
    misconception:"Multiplying the periods gives a common multiple. It can be too late if the periods share a factor. Check that no smaller positive time works.",
    guide:"A prop maker cuts two rods of lengths 78 cm and 130 cm into identical pieces. Use both rods completely and make each piece as long as possible. Ignore the width of each cut.",
    apply:"Blue and amber lamps flash together at 09:58:50. They then flash every 16 seconds and 28 seconds respectively. Find their first shared flash after the start. Say the clock time aloud.",
    hints:["Does the waiting time have to divide each period or contain it?", "Write the periods as prime products. Keep enough copies of each prime for both periods.", "For 9 s and 12 s, keep two 3s and two 2s. The first repeat is after 36 s. Try that method with the lamp periods."],
    exit:"A print shop has 114 red cards and 171 blue cards. Make as many identical packs as possible, with equal contents from pack to pack and no leftovers. What does the common factor count here?",
    transfer:["Two bells ring every 10 and 15 minutes. The first starts at minute 0. The second starts at minute 5. Compare the two lists below. Why would using only the LCM give the wrong first meeting?","0,10,20,\\ldots\\qquad 5,20,35,\\ldots"],
    prompts:{
      recall:["How many 6 cm pieces come from the longer strip?","Pieces"],
      first:["What is the longest possible piece in centimetres?","Length in cm"],
      second:["How many pieces are made altogether?","Pieces"],
      apply:["How many seconds pass before the shared flash?","Seconds"],
      exit:["What is the greatest possible number of packs?","Packs"],
      transfer:["How many minutes after minute 0 do both ring for the second time?","Minutes"],
    },
  },
  "powers-and-reciprocals": {
    opening:"A builder makes a square layer of unit cubes with seven cubes along each edge. Draw an array. What would you multiply by to turn that layer into a full cube?",
    vocabulary:"A square uses two copies of the same factor. A cube uses three. A reciprocal is a multiplier that gives a product of 1 with the original number.",
    predict:"Build a complete cube of edge 2. Double the edge to 4. By what factor will the total number of unit cubes change?",
    choices:["2","4","6","8"],
    investigate:"Save the full cube of edge 2. Choose edge 4 and build up from one layer. Rotate the model to see the hidden rows. Record the full cube and compare both layer counts and totals.",
    fact:"Changing the full cube edge from 2 to 4 raises the total from 8 to 64. Doubling both dimensions of a square multiplies its count by 4. Doubling the number of layers as well multiplies the total by 8. A stack with a square base is a cube only when its height equals the side of the base.",
    example:"A puzzle contains 216 unit blocks. Could all of them build a solid cube? Compare this with a square made from the same number of tiles.",
    working:[
      ["Bracket 216 between nearby square numbers.","14^2=196<216<225=15^2"],
      ["Try six layers of six rows of six.","6^3=6\\times36=216"],
      ["Undo cubing by finding the cube root.","\\sqrt[3]{216}=6"],
      ["A negative number can also be a cube.","(-6)^3=-216"],
    ],
    misconception:"A square root symbol gives the non-negative root. The equation asking which numbers square to 36 has two solutions, 6 and −6.",
    guide:"Without a calculator, locate the square root of 149 between consecutive integers. Now look for the signed integer whose cube is −343.",
    apply:"A number machine multiplies its input by negative fourteen ninths. Choose a second multiplier that restores every input. Check by multiplying the two fractions together.",
    hints:["What combined multiplier leaves every input unchanged?", "Interchange the numerator and denominator of the non-zero fraction and keep its sign.", "For negative five halves, multiplying by negative two fifths gives positive ten tenths, or 1. Apply the same test to the machine."],
    exit:"Another machine always multiplies by zero. Explain why no second multiplier can restore every input. Then decide what happens when the first multiplier is one quarter instead.",
    transfer:["A square and a cube each use exactly 64 blocks. Someone says the two side lengths must be the same. Find the side lengths and compare them.","a^2=64,\\quad b^3=64,\\quad a,b>0"],
    prompts:{
      recall:["How many cubes are in the single layer?","Count"],
      first:["Which whole number lies immediately below the square root of 149?","Integer"],
      second:["What is the cube root of −343?","Signed integer"],
      apply:["Give the restoring multiplier as a fraction in lowest terms. Put the sign first.","Signed fraction"],
      exit:["Which multiplier reverses multiplication by one quarter?","Number"],
      transfer:["What is the square side divided by the cube edge?","Ratio as a number"],
    },
  },
};

// Only return the fragment requested for this edition of a public teaching step.
// Future callers must check access before requesting a fragment. No learner data here.
export function numberSupport(lessonId:string, version:string, step:string, level=1) {
  const pilot=numberPilots.find(item=>item.id===lessonId && item.version===version);
  if (!pilot || !Number.isInteger(level) || level<1 || level>(step==="apply"?3:1)) return;
  const lesson=numberLessons[pilot.topic];
  const scope={source:"public-lesson",lessonId,version,step,objectives:pilot.objectives};
  switch(step) {
    case "recall": return {...scope,kind:"vocabulary",text:lesson.vocabulary};
    case "test": return {...scope,kind:"prediction",text:lesson.fact};
    case "apply": return {...scope,kind:level===3?"analogy":"hint",text:lesson.hints[level-1]};
    case "exit": return {...scope,kind:"misconception",text:lesson.misconception};
  }
}
