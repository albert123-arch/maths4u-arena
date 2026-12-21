// Independent Arena investigations for 0580 C1.1 / E1.1. These are ungraded teaching cards.
import {assemble,course,type Card,type PrimeModel,type Section} from "./public-lesson";
import {isPrime,powerText,primeList,trials,matches,product} from "./public-prime-tools";

const groups:Section[]=[
  {title:"Testing primes",min:8,start:1,picks:[1,5,9],aim:"Count positive factors and decide how far to test."},
  {title:"Prime sieve",min:6,start:11,picks:[11,16],aim:"Remove composites without losing any primes."},
  {title:"Two squares",min:4,start:20,picks:[20],aim:"Investigate prime areas and explain a parity pattern."},
  {title:"Factor trees",min:9,start:26,picks:[26,30,35],aim:"Compare splits and stop only at prime leaves."},
  {title:"Division ladder",min:6,start:38,picks:[38,44],aim:"Recover the same prime product by repeated division."},
  {title:"Prime powers",min:6,start:47,picks:[47,51],aim:"Count repeated factors and complete a square."},
  {title:"HCF and LCM",min:9,start:57,picks:[57,61,68],aim:"Match prime copies to find the highest common factor and lowest common multiple."},
  {title:"Divisibility",min:6,start:70,picks:[70,77],aim:"Test a large number and find a missing digit."},
  {title:"Exit check",min:6,start:80,picks:[80,81,82],aim:"Justify a prime test, decompose a number and solve a timing problem."}
];

const cards:Card[]=[];
function add(title:string,prompt:string,model:PrimeModel,seed:number[],answer:number|string|number[],
  hint:string,first:string,second:string,options?:string[]|"product"|"ordered"){
  const choices=Array.isArray(options)?options:undefined;
  cards.push({n:cards.length+1,title,prompt,model,seed,answer:String(answer),hint,steps:[first,second],choices,
    format:typeof options==="string"?options:choices?"pick":Array.isArray(answer)?"set":"value"});
}
const productTex=(n:number)=>powerText(primeList(n));
const primesIn=(a:number,b:number)=>Array.from({length:b-a+1},(_,i)=>i+a).filter(isPrime);
const verdict=["Prime","Composite","Neither"];

// 1–10. Check every necessary divisor, including the square-root boundary.
add("Who stays standing?","One pupil holds each card from 1 to 15. Only pupils whose numbers divide 13 exactly stand up. Enter their two card numbers.","trial",[13,2],[1,13],
  "Look for whole pairs with product 13.","Only ~1\\times13~ works. Neither 2 nor 3 divides 13, and ~4^2>13~.","The cards are 1 and 13. Exactly two distinct positive factors make 13 prime.");
add("A single card","Classify 1 as prime, composite or neither.","trial",[1,2],"Neither",
  "Count distinct factors, even when a pair repeats a number.","The only positive factor is 1. Writing ~1\\times1~ does not create a second factor.","A prime needs exactly two positive factors. A composite positive integer has more than two. So 1 is neither.",verdict);
add("The even exception","Which even positive integer is prime?","trial",[2,2],2,
  "Think about the factor 2 in an even number greater than 2.","Any even number greater than 2 has at least the factors 1, 2 and itself.","The number 2 has only 1 and 2 as factors, so 2 is the unique even prime.");
add("Odd is not enough","Which of these odd numbers are composite?","trial",[51,2],"33|51|77",
  "One exact pair with both factors above 1 settles each composite case.","~33=3\\times11~, ~51=3\\times17~ and ~77=7\\times11~.","For 31 test 2, 3 and 5. For 53 add 7. None divides, so both are prime.",["31","33","51","53","77"]);
add("How far is far enough?","A pupil checks whether 83 is prime by trying every prime up to its square root. Which divisors should be tested?","trial",[83,3],"2|3|5|7",
  "Find the consecutive squares on either side of 83.","~9^2<83<10^2~. If both factors exceeded 9, their product would be at least 100.","The necessary primes are 2, 3, 5 and 7. None divides 83, so it is prime.",["2","3","5","7","9","11","13"]);
for(const n of [91,109,143,169]){
  const tests=trials.filter(p=>p*p<=n),p=tests.find(p=>n%p===0);
  add("Investigate "+n,"Decide whether "+n+" is prime, composite or neither. Give a factor pair or explain why no further tests are needed.","trial",[n,3],p?"Composite":"Prime",
    "Include a prime whose square equals the number.","The primes up to the square root are "+tests.join(", ")+".",
    p?"~"+n+"="+p+"\\times "+n/p+"~. Both factors exceed 1, so "+n+" is composite.":
    "The remainders in order are "+tests.map(d=>n%d).join(", ")+". None is zero. Any composite pair would have a prime divisor in that list, so "+n+" is prime.",verdict);
}
add("The shortest certificate","Enter the smallest prime divisor of 187. Explain why one exact division is enough to reject primality.","trial",[187,5],11,
  "The number is odd, its digits sum to 16 and it ends in 7.","The primes 2, 3 and 5 fail. Also ~7\\times26=182~ and ~7\\times27=189~.","~187=11\\times17~. Both factors exceed 1, so this single pair proves the number composite.");

// 11–19. A survivor is a candidate until the sieve is complete.
add("The first pass","Cross out every multiple of 2 greater than 2 on a grid from 1 to 100. How many numbers are crossed out on this pass alone?","sieve",[0,2],49,
  "Count the even numbers, then protect the prime itself.","The 50 even numbers are 2, 4, 6, …, 100.","Keep 2. The pass removes ~50-1=49~ numbers.");
add("Keep the base","Which numbers are crossed out for the first time on the pass for 3, after the pass for 2?","sieve",[1,15],"9|15|27",
  "Keep 3 and ignore numbers already removed.","The even multiples 6 and 18 have gone. The number 3 is the prime leading the pass.","The odd multiples 9, 15 and 27 are newly crossed out.",["3","6","9","15","18","27"]);
add("A late survivor","The sieve has completed passes for 2, 3 and 5. What is the smallest composite number still present?","sieve",[3,47],49,
  "Both factors of a remaining composite must be at least 7.","If any prime factor were below 7, the number would have gone already.","The first remaining composite is ~7\\times7=49~.");
add("Save a pass","What is the smallest prime whose square is greater than 100? Use it to explain why the grid needs no more passes after 7.","sieve",[3,77],11,
  "Find the next prime after 7.","The next prime is 11 and ~11^2=121>100~.","Every composite up to 100 has a prime factor smaller than 11. The passes for 2, 3, 5 and 7 cover them all.");
for(const [a,b] of [[21,39],[60,79],[81,100]]){
  const primes=primesIn(a,b);
  add("Prime window "+a+"–"+b,"List all primes from "+a+" to "+b+" inclusive.","sieve",[2,a],primes,
    "Remove even numbers, then multiples of 3, 5 and 7.","Every composite in this interval has a prime factor at most 10. Strike out the multiples of 2, 3, 5 and 7.",
    "The survivors are "+primes.join(", ")+". Each has exactly two positive factors.");
}
add("A pair with a gap","Two primes differ by 2. Their sum is 120. Give the smaller prime first and then the larger.","sieve",[3,60],[59,61],
  "The midpoint is half the sum.","The midpoint is 60, so the values must be 59 and 61.","Neither has a divisor among 2, 3, 5 and 7. They are both prime and differ by 2.","ordered");
add("Consecutive composites","List all the consecutive composite numbers strictly between the primes 23 and 29.","sieve",[1,25],[24,25,26,27,28],
  "Check the endpoints and count all the integers in the gap.","There are ~29-23-1=5~ integers. The even numbers are 24, 26 and 28.","Also ~25=5^2~ and ~27=3^3~. The full run is 24, 25, 26, 27, 28.");

// 20–25. Explore a pattern, then check whether the converse is true.
add("A prime mosaic","Two squares have side lengths 4 and 5 units. Find their combined area in square units. Explain whether this number is prime.","twoSquares",[4,5],41,
  "Square each length before adding.","~4^2+5^2=16+25=41~.","Since ~6^2<41<7^2~, test 2, 3 and 5. None divides 41, so the area is prime.");
add("Same parity","Two positive odd side lengths give a prime sum of square areas. What must this prime be?","twoSquares",[3,5],2,
  "What is the parity of an odd square?","Two odd squares add to an even number. The only even prime is 2.","This happens for ~1^2+1^2=2~. Larger odd sides give a composite sum.");
add("Which tiles make 53?","Two square tiles with positive integer sides have combined area 53. Give their side lengths, smaller first.","twoSquares",[3,6],[2,7],
  "Take the largest square below 53 away from 53.","~53-7^2=4=2^2~.","The sides are 2 and 7. Other possible shorter sides 1, 3, 4 and 5 leave 52, 44, 37 and 28, none square.","ordered");
add("Test the converse","Choose all side pairs with one even and one odd side whose two square areas have a composite sum.","twoSquares",[1,8],"1 and 8|3 and 4|2 and 9",
  "An odd total can still have a factor pair.","The totals are 65, 17, 25, 29 and 85 in order.","~65=5\\times13~, ~25=5^2~ and ~85=5\\times17~. The other two totals are prime.",["1 and 8","1 and 4","3 and 4","2 and 5","2 and 9"]);
add("A prime that will not fit","Can 19 be written as the sum of two positive integer squares?","twoSquares",[3,3],"No",
  "List the positive squares below 19.","Subtract 1, 4, 9 and 16 from 19. The remainders are 18, 15, 10 and 3.","None is a square. No pair works.",["Yes","No"]);
add("One more square","One tile has side 6. The second side is a positive integer below 6. Which second sides give a prime combined area?","twoSquares",[6,2],[1,5],
  "Even sides give an even total larger than 2.","Try sides 1, 3 and 5. The totals are 37, 45 and 61.","The middle total is divisible by 5. The other two are prime, giving sides 1 and 5.");

// 26–37. Distinguish a valid first split from a finished prime factorisation.
add("Two ways into 84","Split 84 first as 6 × 14, then as 7 × 12. Finish both trees. Enter the common product of primes.","tree",[84,6,1],84,
  "A branch stops only when its value is prime.","~6=2\\times3~ and ~14=2\\times7~. Alternatively, keep 7 and split ~12=3\\times4~ and ~4=2\\times2~.","Both trees give ~84=2^2\\times3\\times7~. The order of the leaves can change.","product");
add("Choose the first branches","Which pairs can start a factor tree for 90? Use positive factors greater than 1.","tree",[90,5,1],"2 and 45|5 and 18|9 and 10",
  "Multiply each proposed pair.","~2\\times45=5\\times18=9\\times10=90~.","The pair with 1 makes no progress and ~6\\times14=84~.",["1 and 90","2 and 45","5 and 18","6 and 14","9 and 10"]);
add("Close the open branch","A tree for 132 ends in 2, 2 and 33. One leaf still needs splitting. Enter the two prime factors of that leaf.","tree",[132,4,2],[3,11],
  "The digits of 33 sum to 6.","~33=3\\times11~ and both factors are prime.","The missing factors are 3 and 11. Check ~2^2\\times3\\times11=132~.");
for(const [n,a] of [[98,7],[150,10],[216,12],[231,11],[280,14]]){
  const b=n/a;
  add("Branches of "+n,"Use "+a+" × "+b+" as the first split. Write "+n+" as a product of prime factors.","tree",[n,a,1],n,
    "Break down every composite branch and keep repeated leaves.",
    [a,b].map(x=>isPrime(x)?x+" is prime.":"~"+x+"="+productTex(x)+"~.").join(" "),
    "Collect every copy to obtain ~"+n+"="+productTex(n)+"~.","product");
}
add("How many leaves?","A factor tree for 144 is complete. How many prime leaves does it have? Count repeated copies separately.","tree",[144,12,1],6,
  "Start with two identical branches.","~144=12\\times12~ and each 12 gives 2, 2 and 3.","There are ~3+3=6~ leaves, even though only two distinct primes occur.");
add("A torn label","A complete tree for 198 has leaves 2, 3, 3 and one unreadable prime. Find the missing prime.","tree",[198,9,1],11,
  "Multiply the surviving leaves and divide the root by the product.","~2\\times3\\times3=18~.","~198\\div18=11~. The missing leaf is prime.");
add("Correct value, unfinished tree","Select every expression that equals 180 and is written entirely as a product of primes or prime powers.","tree",[180,10,1],"~2^2\\times3^2\\times5~|~5\\times3\\times2\\times3\\times2~",
  "Check the product and every base separately.","~180=18\\times10=(2\\times3^2)(2\\times5)~.","The expanded and index forms both work. The base 9 is composite. A product with just one 3 gives 60.",
  ["~2^2\\times3^2\\times5~","~2^2\\times9\\times5~","~5\\times3\\times2\\times3\\times2~","~2^2\\times3\\times5~"]);
add("Rebuild the root","Two branches end in prime leaves 2, 2, 7 and 3, 3, respectively. Find the number at the top of the tree.","tree",[28,4,2],252,
  "Multiply within each branch first.","The left branch has value 28. The right branch has value 9.","The root is ~28\\times9=252~. Set Number to 252 and First divisor to 28 to check.");

// 38–46. Record each division, including the final step down to 1.
for(const n of [126,175,248,324,385,648]){
  const list=primeList(n);
  add("Divide down from "+n,"Starting with "+n+", divide repeatedly by the smallest possible prime until you reach 1. Enter the resulting prime product.","ladder",[n,0],n,
    "After each division test the same prime again before trying a larger one.",
    "Divide by "+list.join(", ")+" in order. The successive results are "+list.map((_,i)=>product(list.slice(i+1))).join(", ")+".",
    "Read the divisors and collect equal factors. ~"+n+"="+productTex(n)+"~.","product");
}
add("Two records disagree","One pupil splits 234 as 13 × 18. Another divides 234 by 2 and then by 3, reaching 39. Which prime divisors are still needed to reach 1?","ladder",[234,2],[3,13],
  "Keep dividing 39 by its smallest prime factor.","~39\\div3=13~ and ~13\\div13=1~.","The missing divisors are 3 and 13. Both records give ~234=2\\times3^2\\times13~.");
add("Missing division","A ladder shows 330, 165, 55, 11, 1. Enter the four prime divisors in this order.","ladder",[330,1],[2,3,5,11],
  "Divide each entry by the one below it.","~330\\div165=2~ and ~165\\div55=3~.","~55\\div11=5~ and ~11\\div1=11~. The divisors are 2, 3, 5 and 11.","ordered");
add("Where did the ladder start?","A complete ladder divides by 2, 3, 3 and 17 and finishes at 1. Find the starting number.","ladder",[51,1],306,
  "Reverse the divisions using multiplication.","From 1, multiply by 17 and then by 3 to reach 51.","Multiply by 3 and then by 2. The starting value is ~51\\times3\\times2=306~.");

// 47–56. Powers describe multiplicity, including unpaired factors in a square.
add("Read an index","A number is ~2^3\\times3^2\\times5~. How many copies of 2, 3 and 5 does it contain? Give the counts in that order.","powers",[2,2,1,2],[3,2,1],
  "A prime without a written power occurs once.","Expand to ~2\\times2\\times2\\times3\\times3\\times5~.","The counts are 3, 2 and 1.","ordered");
for(const [a,b,c] of [[4,1,1],[2,3,2],[5,2,0]]){
  const n=2**a*3**b*5**c;
  add("Count the twos in "+n,"In the prime factorisation of "+n+", what is the index of 2?","powers",[1,b,c,2],a,
    "Divide by 2 until the quotient is odd.","The quotients are "+Array.from({length:a},(_,i)=>n/2**(i+1)).join(", ")+".",
    "There are "+a+" exact divisions, so ~"+n+"="+productTex(n)+"~.");
}
for(const [n,m] of [[108,3],[200,2],[270,30]]){
  const list=primeList(n);
  add("Complete a square from "+n,"Find the smallest positive integer that multiplies "+n+" to make a square number.","powers",[...[2,3,5].map(p=>list.filter(x=>x===p).length),2],m,
    "A square has an even number of copies of each prime.","~"+n+"="+productTex(n)+"~. The primes with odd indices are "+primeList(m).join(", ")+".",
    "Supply one of each. The smallest multiplier is "+m+", giving ~"+n+"\\times "+m+"="+Math.sqrt(n*m)+"^2~.");
}
add("One factor too many","The number ~2^5\\times3^2~ is divided by a prime to leave a square. Which prime is removed?","powers",[5,2,0,2],2,
  "Identify the odd exponent.","Removing one 2 changes the exponent from 5 to 4.","This leaves ~2^4\\times3^2=12^2~. Removing a 3 would leave both indices odd.");
add("Complete a cube","Find the smallest positive integer that multiplies ~2^2\\times3\\times5^3~ to give a perfect cube.","powers",[2,1,3,3],18,
  "For a cube, count groups of three equal primes instead of pairs.","The powers of 2 and 3 need one and two extra copies respectively. The power of 5 already fits.","Multiply by ~2\\times3^2=18~. The result is ~2^3\\times3^3\\times5^3=30^3~.");
add("A missing exponent","~2^a\\times3^2\\times5=720~. Find the non-negative integer ~a~.","powers",[1,2,1,2],4,
  "Divide out the known factors first.","~2^a=720\\div45=16~.","~16=2^4~, so ~a=4~.");

// 57–69. Match copies, then distinguish equal shares from common periods.
add("Match the copies","Write 72 and 90 as products of primes. Which prime factors occur in both numbers? Enter the shared prime copies in order from smallest to largest, including repeats.","overlap",[72,90],[2,3,3],
  "Cross out matching primes in pairs, one from each number.","~72=2^3\\times3^2~ and ~90=2\\times3^2\\times5~.","The shared copies are 2, 3 and 3. Their product, 18, is the highest common factor (HCF).","ordered");
for(const [a,b] of [[84,126],[96,160],[75,110],[48,72],[105,154],[108,180],[56,135]]){
  const columns=matches(a,b),h=product(columns[1]),m=product(columns.flat());
  add("Compare "+a+" and "+b,"Find the highest common factor (HCF) and lowest common multiple (LCM) of "+a+" and "+b+". Enter the HCF first.","overlap",[a,b],[h,m],
    "Use the smaller index of each prime for the HCF and the larger for the LCM. An absent prime has index zero.",
    "~"+a+"="+productTex(a)+"~ and ~"+b+"="+productTex(b)+"~.",
    (h===1?"No prime is shared, so the HCF is 1.":"The HCF is ~"+productTex(h)+"="+h+"~.")+" The LCM is ~"+productTex(m)+"="+m+"~.","ordered");
}
add("A factor shared three ways","The three orders contain 84, 126 and 210 items. What is the largest whole number of items per carton that packs every order separately with no leftovers?","overlap",[84,126],42,
  "Find the common primes of the first two totals, then check the third.","~84=2^2\\times3\\times7~ and ~126=2\\times3^2\\times7~. Their HCF is 42.","~210=5\\times42~, so 42 works for all three. No larger size fits the first two.");
add("Three alarms","Three alarms sound together and repeat every 12, 18 and 30 minutes. How many minutes pass before all three sound together again?","overlap",[12,18],180,
  "Take enough copies of each prime for every period.","~12=2^2\\times3~, ~18=2\\times3^2~ and ~30=2\\times3\\times5~.","The LCM is ~2^2\\times3^2\\times5=180~ minutes. The alarms complete 15, 10 and 6 periods.");
add("What changed?","Both 42 and 70 are multiplied by 3. By what factor does their highest common factor increase?","overlap",[42,70],3,
  "Try the original numbers and the scaled numbers.","The HCF of 42 and 70 is 14. The scaled pair is 126 and 210.","The new HCF is 42. The factor is ~42\\div14=3~ because both numbers gained the same prime copy.");
add("Two jobs for the same numbers","A club has 60 flags and 84 pins. Make the greatest possible number of identical sets using everything. Two signs flash together now and repeat every 60 and 84 seconds. Give the number of sets and then the wait in seconds until the signs next flash together.","overlap",[60,84],[12,420],
  "The set count divides both stocks. The waiting time must be divisible by both periods.","~60=2^2\\times3\\times5~ and ~84=2^2\\times3\\times7~. Shared copies give ~2^2\\times3=12~ sets.","The LCM is ~2^2\\times3\\times5\\times7=420~ seconds. This is 7 periods of 60 and 5 of 84.","ordered");
add("A claim about the LCM","A student finds the LCM of 45 and 75 by multiplying the numbers. By what factor is that answer too large?","overlap",[45,75],15,
  "Which prime copies have been counted twice?","~45=3^2\\times5~ and ~75=3\\times5^2~. The LCM is ~3^2\\times5^2=225~.","The product is 3375, which is ~15\\times225~. The shared 3 and 5 were counted twice.");

// 70–79. The information carried by digits.
add("Which rules agree?","Which of the numbers on the cards divide 43128 exactly?","divisibility",[43128,3],"2|3|4|6|8|9|12",
  "Compare the digit sum, the last two digits and the last three digits.","The total of the digits is 18. The number is even, so 2, 3, 6 and 9 divide it. The ending 28 is divisible by 4 and 128 is divisible by 8.","It is divisible by both 3 and 4, so 12 also works. The last digit rules out 5 and 10.",["2","3","4","5","6","8","9","10","12"]);
add("One small change","What is the least positive integer to add to 7214 to make it divisible by 9?","divisibility",[7214,9],4,
  "Use the remainder of the digit sum on division by 9.","The digit sum is 14, leaving a remainder of 5.","Add ~9-5=4~. The new number 7218 has digit sum 18.");
add("Four, but not eight","Choose every number divisible by 4 but not by 8.","divisibility",[3164,4],"3164|5100|7220",
  "Test the last two digits first. Then test the last three.","Each last pair is divisible by 4. The endings 128 and 240 divide exactly by 8.","The endings 164, 100 and 220 each leave remainder 4 on division by 8.",["2128","3164","4240","5100","7220"]);
add("The final digit","Which digits can replace the box in ~378\\square~ to make a multiple of 6?","divisibility",[3780,6],[0,6],
  "The digit must be even and the digit sum must be divisible by 3.","The fixed digits sum to 18. The missing digit is one of 0, 3, 6 or 9.","Only 0 and 6 are even, so the numbers are 3780 and 3786.");
add("An alternating test","A number is divisible by 11 if the alternating sum of its digits is a multiple of 11, including zero. Find the digit in ~4\\square73~ that makes it divisible by 11.","divisibility",[4073,11],8,
  "Write the alternating sum as an expression in the missing digit.","For digit ~d~, the sum is ~4-d+7-3=8-d~.","It ranges from −1 to 8. Only 0 is a multiple of 11, so ~d=8~. Check ~4873=11\\times443~.");
add("Force a zero","A five-digit number ~56\\square20~ is divisible by both 9 and 10. Find the missing digit.","divisibility",[56020,9],5,
  "The final zero already takes care of 10.","The known digit sum is 13. Adding a digit gives a sum from 13 to 22.","The only multiple of 9 in this range is 18. The missing digit is 5.");
add("A test for seven","Remove the final digit of 1764 and subtract twice that digit from the remaining number. Enter the result, then the quotient when that result is divided by 7.","divisibility",[1764,7],[168,24],
  "Separate 176 from the units digit 4.","~176-2\\times4=168~ and ~168\\div7=24~.","The original number is divisible by 7 too. It equals ~10\\times168+21\\times4~, a sum of two multiples of 7.","ordered");
add("Find every missing digit","The number ~53\\square4~ is divisible by 12. Find every possible missing digit.","divisibility",[5304,12],[0,6],
  "Divisibility by 12 needs both 3 and 4. Start with the last two digits.","An ending of 04, 24, 44, 64 or 84 is divisible by 4, so the digit is even. The digit sum is 12 plus the missing digit.","It must also be a multiple of 3. The even choices that fit are 0 and 6, giving 5304 and 5364.");
add("A rule with a missing condition","Which numbers disprove the claim that every even number with a digit sum divisible by 3 must be divisible by 12?","divisibility",[246,12],"246|438|654",
  "Look for multiples of 6 that fail the test for 4.","All four numbers are even and their digit sums are divisible by 3.","The endings 46, 38 and 54 are not divisible by 4, so 246, 438 and 654 disprove the claim. The ending 72 passes.",["246","372","438","654"]);
add("The smallest repair","A ticket number is 18325. What is the smallest positive integer to add for it to be divisible by both 5 and 8?","divisibility",[18325,8],35,
  "Find the smallest shared positive step for 5 and 8.","The numbers 5 and 8 have no shared prime factor, so the step is ~5\\times8=40~. Now ~18325=40\\times458+5~.","Add ~40-5=35~. The first possible ticket is 18360.");

// 80–82. Exit.
add("Exit · Decide and justify","Is 157 prime, composite or neither? Give the full set of tests needed to justify your choice.","trial",[157,2],"Prime",
  "Compare 157 with 12 squared and 13 squared.","~144<157<169~. Test the primes 2, 3, 5, 7 and 11.","The remainders are 1, 1, 2, 3 and 3 respectively. None divides, so 157 is prime.",verdict);
add("Exit · Finish the branches","Write 264 as a product of prime factors.","tree",[264,8,0],264,
  "Start with a factor of 8.","~264=8\\times33~, with ~8=2^3~ and ~33=3\\times11~.","All bases are prime. The complete product is ~2^3\\times3\\times11~.","product");
add("Exit · Meet at the gate","Two runners start together and pass a gate once per lap. Their laps take 54 and 72 seconds. Find the first positive time in seconds when both are at the gate together, then give the number of laps run by the faster runner.","overlap",[54,72],[216,4],
  "The time must be a multiple of both lap times. Which lap is shorter?","~54=2\\times3^3~ and ~72=2^3\\times3^2~. The LCM is ~2^3\\times3^3=216~ seconds.","The faster runner takes 54 seconds per lap, so completes ~216\\div54=4~ laps. The other completes 3.","ordered");

export const primesDeck=assemble(course[2],groups,cards,{model:"sieve",seed:[2,49]},{
  hook:"49 has survived two passes of the sieve. Does that make it prime?",
  objective:"Test for primality, build a prime factorisation in two ways and use the factors to solve sharing and timing problems.",
  success:"I can justify when to stop a test, keep every repeated prime and explain which factors belong in an HCF or LCM.",
  codes:"C1.1 / E1.1",
  homework:"Choose a number below 200 with three different prime factors. Draw two trees with different first splits. Check with a division ladder and find the smallest multiplier that makes a square.",
  examples:[
    ["Where to stop","To test 47, note that ~6^2<47<7^2~. Try 2, 3 and 5. They leave remainders 1, 2 and 2. No pair greater than 1 works, so 47 is prime."],
    ["Why start at the square?","For the pass for 5, keep 5. The multiples 10, 15 and 20 have gone on earlier passes. Start crossing out at 25."],
    ["Try a pair","Sides 2 and 3 give area ~2^2+3^2=13~. The only primes to test are 2 and 3. Neither divides, so 13 is prime."],
    ["Change the first split","~66=6\\times11=2\\times3\\times11~. Starting with ~3\\times22~ gives 3, 2 and 11. The leaves agree after sorting."],
    ["Read the ladder","~68\\div2=34~, ~34\\div2=17~ and ~17\\div17=1~. Record each divisor, including the last one. This gives ~68=2^2\\times17~."],
    ["Look for pairs","~80=2^4\\times5~. The twos make two pairs but the 5 has no partner. Multiply by 5 to get ~400=20^2~."],
    ["Shared and unmatched","~28=2^2\\times7~ and ~70=2\\times5\\times7~. A 2 and a 7 are shared, giving HCF 14. Include the spare 2 and 5 to get LCM 140."],
    ["Use two tests","To test 342 for divisibility by 6, check the final digit 2 and the digit sum 9. It is even and divisible by 3, so it is divisible by 6."]
  ],
  notes:[
    ["Prime or composite?","A prime is a positive integer with exactly two different positive factors, 1 and itself. A composite positive integer has more than two. The number 1 is neither. The only even prime is 2."],
    ["Justify the stopping point","If ~n=ab~ and ~1<a\\leq b~, then ~a^2\\leq n~. A prime dividing a is no larger than ~\\sqrt n~. Test all primes up to and including this boundary before declaring a number prime."],
    ["Two ways to factorise","Keep splitting composite factors into a pair greater than 1, or divide by one prime at a time until you reach 1. Keep every copy. In ~3^2\\times7~ the index 2 records two copies of 3."],
    ["HCF and LCM","Match one copy of a prime in one list to one copy in the other. Multiply the shared copies to get the highest common factor. Multiply the shared and all unmatched copies to get the lowest common multiple. No shared prime means HCF 1."],
    ["Digit tests","For 2, 5 or 10 check the last digit. For 4 use the final two digits and for 8 use the final three. For 3 or 9 test the digit sum. For 6 test both 2 and 3. For 12 test both 3 and 4."]
  ]
});
