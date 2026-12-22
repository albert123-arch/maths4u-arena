import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SetsModel} from "./public-sets-tools";

const {groups,cards,examples,section,ask}=lessonCards<SetsModel>();
const notation="sets-notation",two="sets-two-regions",survey="sets-two-counts",three="sets-three-regions";
const range="seWindow",rule="seRule",shade="seShade2",trio="seShade3",counts="seCounts",total="seTriple",lists="seLists",compare="seCompare",point="sePoint";
const bits=(...items:number[])=>items.reduce((s,x)=>s|(1<<(x-1)),0);

section("Describe a collection",notation,4,[1,5],"A set records which distinct objects belong. Braces enclose a list and n(A) counts its members. Reordering a list leaves its set unchanged.",
  ["A report with repeats","A sensor sends codes 3, 1, 3, 2 and 1. The set of different codes is A = {1, 2, 3}. Five readings give n(A) = 3."]);
ask("Read the distinct codes","A device prints 5, 3, 1, 1, 5, 3, 5. List the elements of the set of printed numbers.",lists,[bits(1,3,5),0,1],[1,3,5],
  "Tick each value the first time it appears.","The first three readings give 5, 3 and 1. Later readings add no other value.","The set is {1, 3, 5}.");
ask("Letters on a sign","Let A be the set of different letters in LEVELS. Find n(A).",lists,[bits(1,2,3,4),0,1],4,
  "Count L and E once each.","The letters present are L, E, V and S.","There are four different letters.");
ask("Equal collections","Select every list representing the same set as {4, 6, 2}.",lists,[bits(2,4,6),0,1],"{2, 4, 6}|{6, 2, 4}",
  "Compare membership, ignoring order.","The set must contain 2, 4 and 6 and no other elements.","Both {2, 4, 6} and {6, 2, 4} have those members.",["{2, 4, 6}","{4, 6}","{6, 2, 4}","{2, 4, 6, 8}"]);
ask("Between neighbours","Let B be the set of integers strictly between 5 and 6. Find n(B).",range,[5,6,0,0],0,
  "Both boundary integers are excluded.","There is no integer after 5 and before 6.","B has zero elements.");
ask("A set containing zero","Let C be the set of integers x satisfying −1 < x < 1. How many elements does C contain?",range,[-1,1,0,0],1,
  "Zero is an integer.","The only possible value is 0.","The set {0} has one element.");
ask("A duplicated result","An editor changes the list {1, 2, 2, 6} to {1, 2, 6}. Why does this keep the same set?",lists,[bits(1,2,6),0,1],"A set has no repeated elements",
  "Check whether the number 2 still belongs.","All three original values remain.","The repeated 2 gave no extra member.",["The number 2 has been removed completely","A set has no repeated elements","Only even numbers may be repeated"]);
ask("Digits of an integer","List the different digits in 6026069 on paper. Enter the size of that set.",range,[0,9,1,1],4,
  "Treat zero as a digit.","The digits present are 0, 2, 6 and 9.","The size is 4.");
ask("Two remaining places","A is a set of four distinct positive integers less than 6. It contains 1 and 4 but excludes 3. List its other two elements.",lists,[bits(1,4),bits(3,6),7],[2,5],
  "Start from the five allowed positive integers.","The numbers from 1 to 5 other than 1, 4 and 3 are 2 and 5.","Both are needed to reach four elements.");
ask("Two-digit codes","A two-digit code uses two different digits chosen from 1, 2 and 3. How many elements are in the set of possible codes? Different orders give different codes.",rule,[3,1,1],6,
  "List the codes beginning with each first digit.","The possible codes are 12, 13, 21, 23, 31 and 32.","The set contains six codes.");

section("Apply a number rule",notation,4,[11,17],"Work inside the stated universe. Distinguish factors from multiples and check both ends of the range.",
  ["Keep the universe in view","In the positive integers up to 12, the positive factors of 18 are 1, 2, 3, 6 and 9. The factor 18 falls outside the universe."]);
ask("Multiples in range","List the positive multiples of 4 that are at most 18.",rule,[18,1,4],[4,8,12,16],
  "Start at 4 and add 4.","The successive multiples are 4, 8, 12, 16 and then 20.","Stop before 20 to obtain {4, 8, 12, 16}.");
ask("Factor pairs","List every positive factor of 15.",rule,[15,2,15],[1,3,5,15],
  "Find pairs with product 15.","The pairs are 1 × 15 and 3 × 5.","All the factors are 1, 3, 5 and 15.");
ask("Small primes","List the primes less than 13.",rule,[12,3,2],[2,3,5,7,11],
  "A prime has exactly two positive factors.","One is excluded. Two is the only even prime.","The set is {2, 3, 5, 7, 11}.");
ask("Positive squares","Find the set of positive perfect squares less than 23.",rule,[22,4,2],[1,4,9,16],
  "Square successive positive integers.","The squares of 1, 2, 3 and 4 lie below 23.","The next square is 25. The required values are 1, 4, 9 and 16.");
ask("Positive cubes","List the perfect cubes in the universe of integers from 1 to 35 inclusive.",rule,[35,5,2],[1,8,27],
  "Cube the smallest positive integers.","1³ = 1, 2³ = 8 and 3³ = 27.","Since 4³ = 64 exceeds 35, the set is {1, 8, 27}.");
ask("Count the factors","A is the set of positive factors of 28. Find n(A).",rule,[28,2,28],6,
  "Check pairs up to the square root of 28.","The pairs are (1, 28), (2, 14) and (4, 7).","There are six distinct factors.");
ask("A restricted universe","Let A be the set of multiples of 7 among the integers 1 through 31. Find n(A).",rule,[31,1,7],4,
  "Stop at the last multiple below 32.","The allowed multiples are 7, 14, 21 and 28.","There are four.");
ask("Two divisibility tests","List the positive integers at most 20 that are divisible by both 2 and 3.",compare,[20,1,2],[6,12,18],
  "A number must pass both tests.","The smallest positive common multiple of 2 and 3 is 6.","The multiples of 6 in range are 6, 12 and 18.");
ask("Odd factors","How many positive factors of 36 are odd?",rule,[36,2,36],3,
  "Ignore powers of 2 when forming an odd factor.","36 = 4 × 9, so the odd factors are exactly the positive factors of 9.","These are 1, 3 and 9. There are three.");
ask("Choose the description","The universe is the integers 1 to 22. Which rule gives exactly {5, 10, 15, 20}?",rule,[22,1,5],"Multiples of 5 in the universe",
  "Check that the description produces all four numbers and no extras.","The numbers are 5 × 1 to 5 × 4. The next multiple is outside the universe.","They are all the multiples of 5 in this universe.",["Factors of 20","Multiples of 5 in the universe","All multiples of 10","All numbers ending in 5"]);

section("Boundary values",notation,3,[20,25],"In {x : condition}, the colon means such that. Decide which universe is being used and which endpoints are included.",
  ["Read the two symbols","For integer x, the set {x : −2 < x ≤ 2} contains −1, 0, 1 and 2. Equality is allowed only on the right."]);
ask("An inclusive right end","List the integers x for which −3 < x ≤ 1.",range,[-3,1,0,1],[-2,-1,0,1],
  "Try the number immediately after −3.","The strict sign removes −3, but equality is allowed at 1.","The set is {−2, −1, 0, 1}.");
ask("An inclusive left end","List every integer x satisfying 4 ≤ x < 8.",range,[4,8,1,0],[4,5,6,7],
  "Which endpoint may be included?","Four is allowed, while eight is excluded.","The values are 4, 5, 6 and 7.");
ask("Include both ends","For integer x, let A = {x : −5 ≤ x ≤ 6}. Find n(A).",range,[-5,6,1,1],12,
  "Include zero and count both endpoints.","There are five negative integers, zero and six positive integers.","The total is 5 + 1 + 6 = 12.");
ask("No equality","How many integers are strictly between −7 and −1?",range,[-7,-1,0,0],5,
  "The endpoints themselves are outside the set.","The integers are −6, −5, −4, −3 and −2.","The size is 5.");
ask("Equal bounds","For integer x, list every member of {x : 3 ≤ x ≤ 3}.",range,[3,3,1,1],3,
  "Both comparisons allow equality.","No smaller or larger number satisfies the two comparisons.","The set is {3}.");
ask("One changed symbol","For integer x, compare {x : 1 ≤ x ≤ 9} with {x : 1 < x ≤ 9}. Which value is lost and how many elements remain? Enter the value then the count.",range,[1,9,1,1],[1,8],
  "Switch off Include left in the model.","The lower boundary changes from included to excluded. The lost value is 1.","The eight integers 2 through 9 remain.","ordered");
ask("Reverse the bounds","How many integer solutions does 6 ≤ x < 4 have?",range,[6,4,1,0],0,
  "Can a number be at least six and less than four?","The lower requirement already exceeds the allowed upper limit.","The set has no members.");
ask("Fractional endpoints","List the integers strictly between −2.6 and 1.2.",range,[-2,1,1,1],[-2,-1,0,1],
  "Choose the first integer greater than the lower endpoint.","The first possible value is −2 and the last is 1.","Include all integers between them to get −2, −1, 0 and 1.");
ask("A natural-number universe","The universal set contains the positive integers. List the members of {x : −4 ≤ x < 5} in this universe.",range,[1,5,1,0],[1,2,3,4],
  "Apply the universal-set restriction as well as the inequality.","Zero and negative integers are excluded by the universe.","The values are 1, 2, 3 and 4.");
ask("A bound inside a square","List all integers x satisfying x² < 5.",range,[-2,2,1,1],[-2,-1,0,1,2],
  "Try integers of both signs.","The squares 0, 1 and 4 qualify. The next square is 9.","Their integer inputs are −2, −1, 0, 1 and 2.");
ask("Choose a bound","For integer x, which condition gives exactly {−1, 0, 1, 2}?",range,[-2,2,0,1],"−2 < x ≤ 2",
  "Test both the first included values and the excluded neighbours.","The range must allow −1 and 2 but exclude −2 and 3.","The condition −2 < x ≤ 2 works.",["−2 ≤ x ≤ 2","−2 < x ≤ 2","−1 < x < 2","−2 < x < 2"]);

section("Read a description critically",notation,3,[33],"Decide whether a condition gives a precise set. Distinguish a finite list from a rule with no last element.",
  ["How far does it go?","The even integers from 2 through 20 form a finite set. The positive even integers {2, 4, 6, …} have no largest member because adding 2 always gives another."]);
ask("An objective rule","Which descriptions define sets without needing anyone’s opinion? Select all that apply.",rule,[20,3,2],"Positive primes below 20|Integers from 1 to 6",
  "Two people applying a precise rule must agree on membership.","Primality and integer bounds can be checked.","Favourite and attractive depend on the person.",["Positive primes below 20","Attractive numbers","Integers from 1 to 6","Everyone’s favourite digits"]);
ask("An endless set","Which collection has infinitely many elements?",rule,[30,1,3],"All positive multiples of 3",
  "Look for a rule that can always give a larger value.","A factor of 30 cannot exceed 30. Digits and months have fixed lists.","Any positive multiple of 3 can be increased by 3 to give another.",["Positive factors of 30","All positive multiples of 3","Decimal digits","Months in a year"]);
ask("Change the universe","For 1 < x < 4, enter the number of solutions when x is an integer. Explain to a partner why the count changes for real x.",range,[1,4,0,0],2,
  "The lab displays integers. Imagine points between them as well.","Only 2 and 3 are integer solutions.","There are two integers. The real interval contains infinitely many points, such as 1.5, 1.55 and further values.");
ask("A unique description?","Which descriptions give {1, 2, 4, 8}? Select all that apply.",rule,[8,2,8],"Positive factors of 8|Powers of 2 from 2⁰ through 2³",
  "Test whether each rule includes 1.","The positive factors of 8 are 1, 2, 4 and 8. They also equal 2⁰, 2¹, 2² and 2³.","The other lists either omit 1 or add an extra member.",["Positive factors of 8","Even positive integers up to 8","Powers of 2 from 2⁰ through 2³","Multiples of 2 below 9"]);
ask("A restricted prime list","The universe is {1, 4, 5, 7, 9, 13, 14}. List all its prime elements.",rule,[14,3,2],[5,7,13],
  "Filter the prime list in the model by the given universe.","Discard 1, 4, 9 and 14. Primes such as 2 and 11 are outside the universe.","Only 5, 7 and 13 remain.");
ask("Exactly one factor pair","How many positive integers up to 12 have exactly two distinct positive factors?",rule,[12,3,2],5,
  "The rule defines prime numbers.","The primes up to 12 are 2, 3, 5, 7 and 11.","There are five such integers.");
ask("Values or inputs?","Let A be the set of square values obtained by squaring −2, −1, 0, 1 and 2. List A.",range,[-2,2,1,1],[0,1,4],
  "Different inputs can give the same output.","The five outputs are 4, 1, 0, 1 and 4.","As a set they give {0, 1, 4}.");
ask("Two possible signs","List every integer satisfying x² = 16.",range,[-4,4,1,1],[-4,4],
  "Try both an integer and its opposite.","4² = 16 and (−4)² = 16.","The set is {−4, 4}.");
ask("Count a step pattern","How many distinct values occur in {2n + 1 : n is an integer and 1 ≤ n ≤ 10}?",range,[1,10,1,1],10,
  "Check whether two inputs can give the same output.","The outputs increase by 2 at every step, so none repeat.","The ten inputs give ten distinct values.");
ask("Describe the missing digit","The digits 1 to 6 form a universe. A set has all these digits except the only even prime. Which digit is absent?",rule,[6,3,2],2,
  "An even number greater than two has a factor other than itself and 1.","Two is even and has exactly the two positive factors 1 and 2.","The missing digit is 2.");

section("Shade by testing a point",two,4,[41,45],"The rectangle is the universal set. Union means in at least one circle and intersection means in both. A prime mark means outside that set but still in the rectangle.",
  ["A region at a time","To shade A ∩ B′, first find A. Keep the part outside B. A point in the overlap fails the second test, so only A alone remains."]);
ask("Shade a union","Use the model to shade A ∪ B. Which separate regions must be shaded? Select all that apply.",shade,[1,0],"A only|Both|B only",
  "A point needs at least one membership.","Points in A only and B only each satisfy the rule. Points in both also qualify.","Leave only the area outside both circles clear.",["A only","Both","B only","Neither"]);
ask("Common membership","Which expression shades exactly the overlap of two circles?",shade,[2,0],"A ∩ B",
  "A point must satisfy both membership conditions.","A union also includes single memberships.","Intersection A ∩ B keeps only the shared region.",["A ∩ B","A ∪ B","A′","(A ∩ B)′"]);
ask("Outside A","Select every region of A′ in a two-circle diagram.",shade,[3,0],"B only|Neither",
  "Check the rectangle as well as the circles.","A only and the overlap are in A and must be excluded.","B only and neither are outside A.",["A only","Both","B only","Neither"]);
ask("An untouched overlap","The only unshaded region is the overlap. Which expression describes the shaded part?",shade,[6,0],"(A ∩ B)′",
  "Write the set left clear first.","The unshaded set is A ∩ B.","The shaded set is its complement (A ∩ B)′.",["(A ∩ B)′","A ∪ B","A′ ∩ B′"]);
ask("Two ways to shade neither","Select every expression describing the area inside the rectangle but outside both circles.",shade,[5,0],"(A ∪ B)′|A′ ∩ B′",
  "A point is outside the union exactly when it is in neither set.","Outside the union gives (A ∪ B)′. Being outside A and outside B gives A′ ∩ B′.","The two expressions select the same region.",["(A ∪ B)′","A′ ∩ B′","A′ ∪ B′","A ∩ B"]);
ask("Except for one part","Select all the regions of A′ ∪ B.",shade,[7,0],"B only|Both|Neither",
  "Test A only against both alternatives.","All of B qualifies, including the overlap. Neither is also outside A.","A only is the single region left clear.",["A only","B only","Both","Neither"]);
ask("Same answer to both questions","A person answers either yes to both membership questions or no to both. Which regions represent the possible answers?",shade,[8,0],"Both|Neither",
  "A mixed answer is not allowed.","Yes to both belongs to A ∩ B. No to both belongs to A′ ∩ B′.","Select Both and Neither.",["Both","A only","Neither","B only"]);
ask("Extended · three circles","Shade A ∩ (B ∪ C). Which regions qualify? A pair marked only excludes the centre.",trio,[1,0],"A and B only|A and C only|All three",
  "Keep points of A that also lie in B or C.","A only fails. A with B and A with C qualify.","The centre qualifies too because it belongs to all three sets.",["A only","A and B only","A and C only","B and C only","All three"]);

section("Can the counts work?",survey,4,[53],"Start with the overlap and use counts in separate regions. Reject a report if even one region would contain a negative number.",
  ["An impossible overlap","Of 22 people, 15 join A and 12 join B. A reported overlap of 3 would give 24 people in the union. The smallest possible overlap is 15 + 12 − 22 = 5."]);
ask("Too many names","Of 30 people, 21 attend A and 17 attend B. A report says 5 attend both. How many more people would the reported union contain than the survey total?",counts,[30,21,17,5],3,
  "Subtract the overlap once.","The reported union has 21 + 17 − 5 = 33 names.","That is three more than the survey total. The data are impossible.");
ask("A subset of each list","A survey lists 18 people in A and 9 in B out of 36. It claims 12 belong to both. Which statement proves the claim impossible?",counts,[36,18,9,12],"The overlap exceeds the size of B",
  "Every person in the overlap must be in B.","B only would contain 9 − 12 = −3 people.","An overlap cannot exceed either circle total.",["The overlap exceeds the size of B","The total is even","The two circle totals differ"]);
ask("Smallest shared group","Among 50 visitors, 33 saw exhibit A and 29 saw exhibit B. What is the smallest possible number who saw both?",counts,[50,33,29,10],12,
  "A smaller overlap makes a larger union.","The union 62 − x cannot exceed 50, so x ≥ 12.","An overlap of 12 leaves nobody outside and is possible.");
ask("Largest shared group","Among 70 employees, 22 use bus A and 34 use bus B. Give the greatest possible number who use both and the corresponding number who use neither.",counts,[70,22,34,22],[22,36],
  "Place all members of the smaller set inside the larger one.","The overlap can be 22. Then the union has 34 members.","There are 70 − 34 = 36 outside.","ordered");
ask("Range of overlaps","For 40 names with n(A) = 25 and n(B) = 23, select every possible overlap size.",counts,[40,25,23,8],"8|15|23",
  "Find both the lower and upper limits.","The union limit requires at least 25 + 23 − 40 = 8 in both. At most 23 can be in both.","Every integer from 8 through 23 works. The offered values in range are 8, 15 and 23.",["7","8","15","23","24"]);
ask("Extended · the centre is included","In a three-set survey the A and B intersection has 6 members including the centre. The report gives 8 in all three. Which count becomes negative?",total,[60,25,28,21,6,12,11,8],"A and B only",
  "Remove the centre from each pair intersection.","A and B only would be 6 − 8 = −2.","The centre must be contained in every pair intersection.",["A and B only","B and C only","C only","None"]);
ask("Extended · check the single region","A survey reports 19 in A, 13 in A ∩ B, 12 in A ∩ C and 4 in all three. The pair counts include the centre. By how many does the number in A with at least one other membership exceed 19?",total,[60,19,22,24,13,12,8,4],2,
  "When adding the pair totals the centre is counted twice.","The number in A and at least one other group would be 13 + 12 − 4 = 21.","That exceeds 19 by two, so A only would have count −2.");

section("Inside a universe",two,4,[62],"The universal set, written ξ, contains all the objects under discussion. A complement depends on this choice.",
  ["Same list, different complement","Let A = {1, 3}. In ξ = {1, 2, 3, 4} its complement is {2, 4}. Add 5 to the universe while keeping A fixed and the complement gains 5."]);
ask("Take the complement","In ξ = {1, 2, 3, 4, 5, 6}, A = {1, 2, 5}. List A′.",lists,[bits(1,2,5),0,3],[3,4,6],
  "Start with all six elements.","Remove the elements 1, 2 and 5.","The complement is {3, 4, 6}.");
ask("Recover the original set","The universe contains the integers 1 through 6. B′ = {1, 3, 4, 6}. Find B.",lists,[0,bits(2,5),4],[2,5],
  "An element belongs to B or to its complement, never both.","Remove all four members of B′ from the universe.","B = {2, 5}.");
ask("A complement with a zero","The universe is {0, 1, 2, 3, 4, 5}. A is the set of multiples of 2 in this universe. List A′.",range,[0,5,1,1],[1,3,5],
  "Zero equals 2 × 0.","A contains 0, 2 and 4.","The complement is {1, 3, 5}.");
ask("Complement twice","In the universe of integers 1 to 6, A = {2, 3, 6}. Find (A′)′.",lists,[bits(2,3,6),0,3],[2,3,6],
  "List the complement first.","A′ = {1, 4, 5}. Taking its complement returns all other elements.","The original set {2, 3, 6} is recovered.");
ask("All of the universe","If A equals the universal set of 17 people, find n(A′).",range,[1,17,1,1],0,
  "Can anybody be outside A but still inside the survey?","All 17 people belong to A.","There are zero people in the complement.");
ask("Two separate counts","A rectangle contains 63 distinct objects and 29 are in set D. Find n(D′).",counts,[63,29,0,0],34,
  "The two parts have no overlap.","There are 29 inside D and the remaining objects are outside D.","63 − 29 = 34.");
ask("Enlarge a universe","A is the set of primes in the universe of positive integers up to 10. Enlarge the universe to the positive integers up to 14 and apply the same prime rule. List the new members of A′.",rule,[14,3,2],[12,14],
  "Only check the four newly admitted numbers.","11 and 13 are prime, so they enter A.","12 and 14 are composite and join A′.");
ask("A word as the universe","The universe is the set of distinct letters in PLANET. A is the set of vowels in the word. Which elements form A′?",lists,[bits(3,5),0,3],"P|L|N|T",
  "Locate A and E in the six letter positions.","A and E are the vowels.","The other four letters are P, L, N and T.",["P","L","A","N","E","T"]);
ask("An impossible complement","A set X has 14 elements and X′ has 9 elements. How many elements does their intersection contain?",counts,[23,14,9,0],0,
  "A complement reverses the membership test.","Membership in X and X′ would require belonging to X and also being outside X.","No element passes both tests, so the count is zero.");

section("Combine lists",two,3,[70],"Use union for elements in either list, including both. Use intersection for elements in every named list.",
  ["One element in both","For A = {1, 2, 5} and B = {2, 4}, the union is {1, 2, 4, 5} and the intersection is {2}. The 2 is written once in the union."]);
ask("A union without duplicates","For A = {2, 3, 6} and B = {1, 2, 6}, list A ∪ B.",lists,[bits(2,3,6),bits(1,2,6),1],[1,2,3,6],
  "Copy A first and then add only new elements from B.","Both 2 and 6 are already present. Only 1 needs adding.","The union is {1, 2, 3, 6}.");
ask("Common values","A = {1, 3, 4, 6} and B = {2, 3, 5, 6}. List A ∩ B.",lists,[bits(1,3,4,6),bits(2,3,5,6),2],[3,6],
  "Keep a number only if it appears in both lists.","Three and six appear in both.","The intersection is {3, 6}.");
ask("A alone","Within the integers 1 through 6, A = {1, 2, 4, 6} and B = {2, 3, 6}. Find A ∩ B′.",lists,[bits(1,2,4,6),bits(2,3,6),5],[1,4],
  "Delete from A every member of B.","Both 2 and 6 must go.","The remaining members of A are 1 and 4.");
ask("B alone","The sets are A = {2, 4, 6} and B = {1, 2, 3, 5, 6} inside the integers 1 through 6. Find A′ ∩ B.",lists,[bits(2,4,6),bits(1,2,3,5,6),6],[1,3,5],
  "The prime mark belongs to A.","A′ contains 1, 3 and 5. All three also belong to B.","The required set is {1, 3, 5}.");
ask("Neither list","The universe is {1, 2, 3, 4, 5, 6}. A = {1, 5} and B = {3, 5, 6}. Find (A ∪ B)′.",lists,[bits(1,5),bits(3,5,6),7],[2,4],
  "Take the union before applying the complement.","A ∪ B = {1, 3, 5, 6}.","The missing numbers are 2 and 4.");
ask("All except the shared elements","In the universe 1 through 6, A = {1, 3, 4} and B = {1, 2, 4, 5}. List (A ∩ B)′.",lists,[bits(1,3,4),bits(1,2,4,5),8],[2,3,5,6],
  "Find the shared elements, then take the complement.","The two shared elements are 1 and 4.","Exclude those two from the universe to obtain {2, 3, 5, 6}.");
ask("Intersection with a larger set","A = {1, 4} and B = {1, 2, 4, 6}. Give n(A ∩ B) and n(A ∪ B), in order.",lists,[bits(1,4),bits(1,2,4,6),2],[2,4],
  "Every element of A already lies in B.","The intersection is A and the union is B.","Their sizes are 2 and 4.","ordered");
ask("A disjoint pair","A is the set of even numbers from 1 to 12 and B is the set of odd numbers in the same range. Enter n(A ∪ B) then n(A ∩ B).",compare,[12,1,5],[12,0],
  "Each integer belongs to exactly one of the two lists.","The union covers all twelve numbers.","No integer is both odd and even, so the intersection count is 0.","ordered");
ask("Recover an unknown element","A = {1, 2, 5}, B = {2, k} and A ∪ B = {1, 2, 4, 5}. Find k.",lists,[bits(1,2,5),bits(2),1],4,
  "Which member of the union is missing from A?","The only missing element is 4.","B must supply it, so k = 4.");
ask("A pair of identities","Which expressions equal A for every set A in a universal set ξ? Select all that apply.",lists,[bits(1,3),63,2],"A ∪ A|A ∩ ξ",
  "Test a set that is smaller than the universe.","Repeating A in a union adds nothing. Intersecting with the whole universe keeps every member of A.","A ∩ A′ is empty and A ∪ A′ is the whole universe. Neither equals A in every case.",["A ∪ A","A ∩ ξ","A ∩ A′","A ∪ A′"]);

section("Extended · members and subsets",notation,3,[75,79],"Use ∈ or ∉ for an element. Use ⊆ when every member of one set belongs to another. A single exception proves ⊈. The symbol ∅ denotes the empty set.",
  ["Number or set?","For A = {2, 5}, write 2 ∈ A and {2} ⊆ A. The first statement tests a number. The second tests every element inside a set."]);
ask("Braces matter","A = {1, 3, 5}. Which statements are true? Select all that apply.",lists,[bits(1,3,5),0,1],"3 ∈ A|{3} ⊆ A|2 ∉ A",
  "Decide whether the left side is a number or a set.","The number 3 belongs and the number 2 does not. The one-member set {3} is a subset.","The elements listed in A are numbers, so the set {3} itself is not a member.",["3 ∈ A","{3} ∈ A","{3} ⊆ A","2 ∉ A"]);
ask("Find a counterexample","In the positive integers up to 12, A contains the primes and B the odd numbers. List every member of A that shows A ⊈ B.",compare,[12,4,5],2,
  "Check whether all primes are odd.","The primes are 2, 3, 5, 7 and 11.","The only prime missing from the odd numbers is 2.");
ask("Multiples inside multiples","The universe is the positive integers up to 24. A contains multiples of 6 and B contains multiples of 3. Which statements are true?",compare,[24,7,2],"A ⊆ B|B ⊈ A",
  "Test 3 and 6 against both rules.","Every multiple of 6 is also a multiple of 3. The number 3 belongs to B but not A.","Thus A ⊆ B and B ⊈ A.",["A ⊆ B","B ⊆ A","B ⊈ A","A = B"]);
ask("Test equality","Within ξ = {1, 2, 3}, A is the set of even numbers and B the set of primes. Is B a subset of A?",compare,[3,4,1],"No, 3 belongs to B but not A",
  "List the two sets before comparing.","A = {2} and B = {2, 3}.","The member 3 disproves B ⊆ A.",["Yes, they have a common member","No, 3 belongs to B but not A","No, 2 is not prime"]);
ask("An empty subset","Which statements are always true, including when A is empty?",compare,[10,9,4],"∅ ⊆ A|A ⊆ A",
  "A subset statement fails only if you can find a counterexample.","The empty set has no member that can fail the test. Every member of A lies in A.","Both ∅ ⊆ A and A ⊆ A hold. The empty set need not itself be an element of A.",["∅ ⊆ A","A ⊆ A","∅ ∈ A","A ⊈ A"]);
ask("Different empty-looking objects","Enter n(∅) and n({0}) in that order.",range,[0,0,1,1],[0,1],
  "Identify whether anything is written inside the set.","The empty set contains no element.","The set {0} contains one number. The counts are 0 and 1.","ordered");
ask("Two-way inclusion","If A ⊆ B and B ⊆ A, what must be true?",compare,[12,3,3],"A = B",
  "Can either set have an extra element?","The first inclusion rules out elements in A alone and the second rules out elements in B alone.","All memberships match, so A = B.",["A = B","Both sets must be empty","Only their sizes must match"]);
ask("A change in the universe","For positive integers at most 3, set A contains the even numbers and B contains the primes. Increase the upper limit one integer at a time. At what limit does A ⊆ B first fail?",compare,[3,1,4],4,
  "Watch the first composite even number.","Initially A = {2}. Raising the limit to 4 admits another even number.","Four is not prime. It is the first counterexample.");
ask("Subsets of a pair","Let A = {2, 5}. Count all subsets, including the empty set and A itself.",lists,[bits(2,5),0,1],4,
  "For each element decide independently whether to include it.","The possibilities are ∅, {2}, {5} and {2, 5}.","There are four subsets.");
ask("A missing inclusion","Let A = {2, 4, 6} and B = {1, 2, 3, 4, 5}. What is the smallest number of elements that must be added to B to make A ⊆ B?",lists,[bits(2,4,6),bits(1,2,3,4,5),5],1,
  "Find all the members of A that B lacks.","Both 2 and 4 are already in B. Only 6 is missing.","Adding that one element is necessary and sufficient.");

section("Construct two circles",two,3,[85],"A number written as an element labels an object. A region count tells how many objects are there. Put shared elements in the overlap first.",
  ["Elements and counts","If the overlap lists 4 and 9, its count is 2. A count diagram shows a single 2 in that region. It does not say the number 2 is a shared element."]);
ask("Place the six elements","In ξ = {1, 2, 3, 4, 5, 6}, A = {1, 2, 4} and B = {2, 4, 5}. Give the counts for A only, both, B only and neither in that order.",lists,[bits(1,2,4),bits(2,4,5),2],[1,2,1,2],
  "Start with 2 and 4 in the middle.","A only contains 1. B only contains 5. The elements 3 and 6 lie outside.","The four region counts are 1, 2, 1 and 2.","ordered");
ask("A number in the overlap","An element diagram lists 3, 8 and 12 inside both circles. No other elements lie there. Find n(A ∩ B).",counts,[12,6,7,3],3,
  "The labels are elements, so count them.","The distinct elements are 3, 8 and 12.","There are three elements in the intersection.");
ask("Build set A","An element diagram has A only {2, 5}, both {3} and B only {1, 6}. List all elements of A.",lists,[bits(2,3,5),bits(1,3,6),2],[2,3,5],
  "Include both parts of circle A.","Take 2 and 5 from the single part and 3 from the overlap.","The set is {2, 3, 5}.");
ask("Which region?","A is the set of multiples of 4 and B the set of factors of 36. The universe is the positive integers up to 36. Where does 12 belong?",rule,[36,2,36],"Both",
  "Check the two divisibility directions.","12 = 4 × 3 and 36 = 12 × 3.","The number passes both tests and belongs in the overlap.",["A only","B only","Both","Neither"]);
ask("Outside both circles","A contains the primes and B the even numbers from 1 to 10 inclusive. Which elements of that universe are outside both?",compare,[10,4,1],[1,9],
  "Look for odd numbers that are not prime.","The odd numbers are 1, 3, 5, 7 and 9.","Remove 3, 5 and 7. The remaining values are 1 and 9.");
ask("Read four counts","A count diagram has 8 in A only, 5 in the overlap, 7 in B only and 4 outside. Give n(A), n(B) and n(ξ), in order.",counts,[24,13,12,5],[13,12,24],
  "A circle includes its part of the overlap.","A has 8 + 5 = 13. B has 7 + 5 = 12.","Add the four separate regions once for a total of 24.","ordered");
ask("A single shaded band","In a count diagram A only contains 6, the overlap contains 9, B only contains 8 and 5 are outside. Find n(A′ ∩ B).",counts,[28,15,17,9],8,
  "The shaded band must be in B but outside A.","Remove the overlap from B.","Only the B-only count remains, which is 8.");
ask("Reconstruct the outside","A diagram contains 14 in A only, 6 in both and 12 in B only. The universal set has 50 members. How many go outside?",counts,[50,20,18,6],18,
  "All three named regions are disjoint.","There are 14 + 6 + 12 = 32 people in the union.","Outside both circles there are 50 − 32 = 18.");
ask("Which count is missing?","A has 19 members, including 8 also in B. The B-only region has 10 members. Give the A-only count, then the size of the union.",counts,[35,19,18,8],[11,29],
  "Separate the 8 shared members from the 19 in A.","A only has 19 − 8 = 11 members.","The union has 11 + 8 + 10 = 29 members.","ordered");
ask("Two disjoint circles","Two groups have no common member. There are 12 in A, 15 in B and 4 in neither. Give n(A ∩ B) and the universal total.",counts,[31,12,15,0],[0,31],
  "No common member means zero in the middle.","The groups contribute 12 + 15 = 27 different people.","The intersection has size 0 and the full total is 27 + 4 = 31.","ordered");

section("Reason from survey totals",survey,4,[101],"Use the union count to find an unknown overlap. Distinguish exactly one group from at least one in a word problem.",
  ["One hidden value","In a survey of 55, 8 choose neither activity, 27 choose A and 31 choose B. The union has 47, so 27 + 31 − 47 = 11 choose both."]);
ask("Basketball and running","Of 48 pupils, 26 play basketball, 21 run and 9 do neither. Find the number who do both.",counts,[48,26,21,8],8,
  "Find the number in the union first.","The union contains 48 − 9 = 39 pupils.","The shared group is 26 + 21 − 39 = 8.");
ask("A language survey","Among 65 readers, 37 read in French, 29 read in Spanish and 13 read in both. How many read in neither language?",counts,[65,37,29,13],12,
  "Add the two totals, then correct for the overlap.","37 + 29 − 13 = 53 read at least one.","There are 65 − 53 = 12 who read neither.");
ask("Exactly one workshop","There are 42 participants in design and 35 in coding, including 17 in both. Find the number in exactly one workshop.",counts,[80,42,35,17],43,
  "Remove the shared participants from each total.","There are 25 in design only and 18 in coding only.","Exactly one accounts for 25 + 18 = 43 people.");
ask("No duplicates in the total","A library has 22 books marked A only, 18 marked B only and 11 with both labels. Seven have no label. Give the union count, then the total number of books.",counts,[58,33,29,11],[51,58],
  "The word only means that the first two counts exclude the shared books.","The union is 22 + 18 + 11 = 51.","The complete collection contains 51 + 7 = 58.","ordered");
ask("Find the second group","Of 90 entries, 74 have at least one of two tags. Tag A appears on 45 entries and both tags appear on 19. How many entries have tag B?",counts,[90,45,48,19],48,
  "First find B only.","The 74 tagged entries include all 45 with A. That leaves 29 with B only.","Adding 19 with both tags gives 48 with B.");
ask("At most one team","Of 72 athletes, 18 are on both teams. How many are on at most one of the teams?",counts,[72,41,32,18],54,
  "At most one allows zero memberships.","The only excluded group is the overlap.","Subtract 18 from 72 to get 54.");
ask("A ratio of single groups","In a survey of 68, 8 people choose neither option and 12 choose both. The numbers choosing A only and B only are in the ratio 5 to 3. Give the two single counts in that order.",counts,[68,42,30,12],[30,18],
  "Find the number choosing exactly one before applying the ratio.","68 − 8 − 12 = 48. The ratio has 8 parts, so each part has size 6.","A only has 5 × 6 = 30 and B only has 3 × 6 = 18.","ordered");
ask("Where do the new people go?","Initially 11 people are in both groups. Three B-only members also join A and two A-only members also join B. Nobody leaves. Find the new overlap.",counts,[50,22,24,11],16,
  "Each person moves from one single region into the intersection.","Five different people gain a second membership.","The overlap rises to 11 + 3 + 2 = 16.");
ask("A percentage survey","Among 120 people, 60% choose A, 45% choose B and 20% choose both. Find the number who choose neither.",counts,[120,72,54,24],18,
  "Combine the percentages using the overlap once.","The union is 60% + 45% − 20% = 85%.","The remaining 15% of 120 is 18.");
ask("Separate a double count","In two teams there are 84 memberships altogether but only 63 different members. Nobody has more than one membership per team. How many members are on exactly one team?",counts,[63,45,39,21],42,
  "Every extra membership above 63 belongs to someone on both teams.","The overlap is 84 − 63 = 21.","The number on exactly one team is 63 − 21 = 42.");
ask("A hidden total","In a survey, 32 people use a bus, 28 use a train and 10 use both. Those who use neither make up one sixth of all respondents. Find the total surveyed.",counts,[60,32,28,10],60,
  "The union represents five sixths of the respondents.","The union has 32 + 28 − 10 = 50 members.","Five sixths is 50, so one sixth is 10 and the total is 60.");

section("Extended · three sets",three,5,[106,111],"Fill the common centre first. A pair intersection includes the centre unless the question explicitly says only. Check all eight regions.",
  ["A pair without the centre","A survey reports 14 in A ∩ C and 6 in all three groups. The part in A and C but outside B contains 14 − 6 = 8."]);
ask("The centre counts","In a three-set diagram, which regions form A ∩ B? Select all that apply.",trio,[7,0],"A and B only|All three",
  "The condition says nothing about C.","Keep all points in both A and B, whether inside or outside C.","Include the centre as well as A and B only.",["A and B only","A only","B and C only","All three"]);
ask("Exclude the centre","Which expression means in both A and B but outside C?",trio,[2,0],"A ∩ B ∩ C′",
  "Use a complement for the excluded circle.","The point must belong to A and B and satisfy the condition outside C.","The intersection of the three conditions is A ∩ B ∩ C′.",["A ∩ B ∩ C","A ∩ B ∩ C′","(A ∩ B)′ ∩ C"]);
ask("C alone","Select every expression describing the part of C outside both A and B.",trio,[3,0],"(A ∪ B)′ ∩ C|A′ ∩ B′ ∩ C",
  "The point belongs to C and to neither A nor B.","Outside the union of A and B is equivalent to outside A and outside B.","Both (A ∪ B)′ ∩ C and A′ ∩ B′ ∩ C work.",["(A ∪ B)′ ∩ C","(A ∩ B)′ ∩ C","A′ ∩ B′ ∩ C","A ∪ B ∪ C"]);
ask("Count one narrow overlap","In a survey 15 people belong to A and B, including 5 who belong to all three groups. How many are in A and B only?",total,[100,42,38,30,15,13,12,5],10,
  "Remove people in the third group.","All 5 centre members are included in the 15.","The pair-only count is 15 − 5 = 10.");
ask("Only A from pair totals","There are 34 in A, 12 in A ∩ B and 10 in A ∩ C. Four are in all three. Find the count in A only.",total,[80,34,29,24,12,10,9,4],16,
  "Subtract each pair-only region and the centre from A.","The A and B only count is 8. The A and C only count is 6.","A only contains 34 − 8 − 6 − 4 = 16.");
ask("Exactly two groups","The three pair intersections in a survey contain 12, 10 and 9 people. Each includes the 4 people in all three groups. How many are in exactly two groups?",total,[80,34,29,24,12,10,9,4],19,
  "Remove the centre from every pair count.","The pair-only counts are 8, 6 and 5.","Their sum is 19.");
ask("At least two groups","In a survey the counts in A ∩ B, A ∩ C and B ∩ C are 15, 13 and 12, including 5 in all three. How many people belong to at least two groups?",total,[100,42,38,30,15,13,12,5],30,
  "Each centre member occurs three times in the sum of the pair totals.","First find exactly two, giving 10 + 8 + 7 = 25.","Now include the five from the centre once to get 30.");
ask("Find the outside region","Of 60 pupils, 30 belong to A, 24 to B and 22 to C. The pair counts AB, AC and BC are 12, 10 and 9 respectively, including 5 in all three. How many belong to none?",total,[60,30,24,22,12,10,9,5],10,
  "AB means the intersection of A and B. Correct the three set totals for all overlaps.","The union count is 30 + 24 + 22 − 12 − 10 − 9 + 5 = 50.","The number outside is 60 − 50 = 10.");
ask("Reconstruct the centre","There are 80 people in total and 20 in none of three sets. The three circle totals are 34, 29 and 24. Pair intersections, including the centre, are 12, 10 and 9. Find the centre count.",total,[80,34,29,24,12,10,9,0],4,
  "Calculate the size of the union two ways.","The union has 60 members. From the listed totals it also equals 34 + 29 + 24 − 12 − 10 − 9 + x = 56 + x.","The centre has x = 60 − 56 = 4 people.");
ask("Remove one triple region","Select all the parts of (A ∩ B)′ ∩ C.",trio,[4,0],"C only|A and C only|B and C only",
  "First restrict attention to circle C.","Within C, exclude the part belonging to both A and B. This removes only the centre.","The three remaining parts are C only, A and C only and B and C only.",["C only","A and C only","B and C only","All three","A and B only"]);

section("Translate a condition",notation,3,[118],"Read the expression on each side of the colon. Check whether the task asks for permitted inputs or for the resulting outputs.",
  ["A list from a formula","For x = 1, 2, 3 the values of 2x − 1 are 1, 3, 5. Thus {2x − 1 : x is an integer, 1 ≤ x ≤ 3} = {1, 3, 5}."]);
ask("Read the colon","List {x : x is a positive factor of 18 and x > 4}.",rule,[18,2,18],[6,9,18],
  "Write down the positive factor pairs.","The full set is {1, 2, 3, 6, 9, 18}.","Keep the factors above four to obtain {6, 9, 18}.");
ask("A strict multiple condition","List {x : x is a positive multiple of 6 and x < 30}.",rule,[29,1,6],[6,12,18,24],
  "The upper endpoint is a multiple but is excluded.","The multiples below 30 start at 6 and rise by 6.","Stop at 24 to get {6, 12, 18, 24}.");
ask("Outputs of a rule","List {3x + 1 : x is an integer, −1 ≤ x ≤ 2}.",range,[-1,2,1,1],[-2,1,4,7],
  "Substitute each permitted input.","The four inputs −1, 0, 1 and 2 give −3 + 1, 1, 3 + 1 and 6 + 1.","The set of outputs is {−2, 1, 4, 7}.");
ask("Repeated outputs","Let S = {x² − 1 : x is an integer, −3 ≤ x ≤ 3}. List the elements of S.",range,[-3,3,1,1],[-1,0,3,8],
  "Use the distinct square values.","The squares of the allowed inputs are 0, 1, 4 and 9.","Subtract 1 from each to give {−1, 0, 3, 8}.");
ask("Endpoints for a worded rule","Give the smallest and largest integers that are greater than −9 but no greater than −2.",range,[-9,-2,0,1],[-8,-2],
  "No greater than allows equality.","The first permitted integer is −8.","The last permitted integer is −2.","ordered");
ask("Choose a verbal description","Which wording gives exactly {x : x is an integer, 2 ≤ x < 7}?",range,[2,7,1,0],"Integers from 2 through 6 inclusive",
  "Test membership of 2, 6 and 7.","The set includes 2 and 6, while 7 is outside.","It contains the integers from 2 through 6 inclusive.",["Integers strictly between 2 and 7","Integers from 2 through 6 inclusive","Integers from 3 through 7 inclusive"]);
ask("Odd squares","List all odd square numbers greater than zero and less than 30.",rule,[29,4,2],[1,9,25],
  "Square positive odd integers.","The odd inputs 1, 3 and 5 give 1, 9 and 25.","Seven squared exceeds 30, so the list is complete.");
ask("A difference of sets in words","List the positive integers up to 15 that are multiples of 3 but are not multiples of 2.",compare,[15,2,1],[3,9,15],
  "Keep only the odd multiples of 3.","The multiples are 3, 6, 9, 12 and 15. Exclude 6 and 12.","The set is {3, 9, 15}.");
ask("A double inequality","List all integers x satisfying 1 < 2x + 3 ≤ 9.",range,[-1,3,0,1],[0,1,2,3],
  "Subtract 3 from all three parts.","−2 < 2x ≤ 6 becomes −1 < x ≤ 3.","The integer solutions are 0, 1, 2 and 3.");
ask("A number between two squares","List the positive integers x such that 20 < x² < 50.",range,[4,8,0,0],[5,6,7],
  "Compare nearby squares with both bounds.","The squares 25, 36 and 49 are strictly inside the interval.","The requested elements are the inputs 5, 6 and 7.");

section("Extended · ordered pairs",notation,3,[131],"A point (x, y) belongs when both coordinates satisfy the given conditions in that order. Check the domain as well as the equation.",
  ["Use both coordinates","In the set of integer pairs with −4 ≤ x ≤ 4 and y = 2x + 3, (1, 5) belongs because 2 × 1 + 3 = 5. The reversed pair (5, 1) fails even the x restriction."]);
ask("Select the points","Which pairs satisfy y = 2x − 1? Select all that apply.",point,[2,-1,1,1],"(1, 1)|(−2, −5)|(3, 5)",
  "Use the first number as x and check the second.","At x = 1, −2 and 3 the required y values are 1, −5 and 5.","At x = 0 the value is −1, so (0, 1) does not belong.",["(1, 1)","(−2, −5)","(0, 1)","(3, 5)"]);
ask("A missing second coordinate","The pair (−3, y) belongs to the set defined by y = −2x + 4. Find y.",point,[-2,4,-3,0],10,
  "Include brackets around negative x.","Substitution gives y = −2 × (−3) + 4.","The required value is 6 + 4 = 10.");
ask("A missing first coordinate","The point (x, 11) belongs to the set with y = 3x + 2. Find x.",point,[3,2,1,11],3,
  "Here the given value is the output.","3x + 2 = 11 gives 3x = 9.","The input is x = 3.");
ask("Axis crossing","For y = 2x + 4, find the point with y = 0. Enter x and y in order.",point,[2,4,0,0],[-2,0],
  "Set the rule equal to zero.","The equation 2x + 4 = 0 gives x = −2.","The point is (−2, 0).","ordered");
ask("A restricted line","A set contains pairs (x, 3x − 1) for integer x from −2 to 2 inclusive. How many ordered pairs does it contain?",point,[3,-1,2,5],5,
  "Each allowed x has exactly one y.","The allowed inputs are −2, −1, 0, 1 and 2.","They give five different ordered pairs.");
ask("Test the domain first","For the set of integer pairs with y = x + 2 and −1 ≤ x < 3, select all members.",point,[1,2,3,5],"(−1, 1)|(2, 4)",
  "The model shows a wider range of x values. Keep only the stated interval.","Both (−1, 1) and (2, 4) satisfy the rule inside the domain. At x = 1 the required y is 3.","The pair (3, 5) follows the equation but fails the strict upper bound.",["(−1, 1)","(1, 2)","(2, 4)","(3, 5)"]);
ask("One horizontal set","For all integer pairs with y = 5 and −4 ≤ x ≤ 4, how many members have a negative x-coordinate?",point,[0,5,-1,5],4,
  "The value of y is fixed.","The allowed negative inputs are −4, −3, −2 and −1.","These produce four pairs.");
ask("A point in both sets","Find the ordered pair belonging to both y = 2x + 1 and y = −x + 4. Enter x then y.",point,[2,1,1,3],[1,3],
  "The same y must be given by both expressions.","Equate 2x + 1 and −x + 4. Solving 3x = 3 gives x = 1.","Substitute back to obtain y = 3. The pair is (1, 3).","ordered");
ask("Reverse the pair","A point (2, 3) and its reverse both lie on which line?",point,[-1,5,2,3],"y = 5 − x",
  "Check both (2, 3) and (3, 2).","Both pairs have coordinate sum 5.","The line y = 5 − x contains both points.",["y = 2x − 1","y = x + 1","y = 5 − x","y = x"]);
ask("Outputs in a narrow range","For integers −4 ≤ x ≤ 4, y = 2x + 1. List every x for which −2 ≤ y ≤ 4.",point,[2,1,0,1],[-1,0,1],
  "Solve the double inequality for x.","−2 ≤ 2x + 1 ≤ 4 gives −1.5 ≤ x ≤ 1.5.","The allowed integers are −1, 0 and 1.");

section("From a list back to a rule",notation,3,[136],"Test the first allowed element, the last one and at least one element between them. For infinite sets explain why no finite list can be complete.",
  ["Avoid an extra endpoint","For {3, 6, 9, 12}, use positive multiples of 3 below 15. The rule at most 15 would add another member."]);
ask("Two accurate descriptions","Which descriptions give exactly {2, 4, 6, 8, 10}? Select all that apply.",rule,[10,7,2],"Positive even integers below 12|Twice the integers 1 to 5 inclusive",
  "Test 0, 2, 10 and 12.","Positive even numbers below 12 run from 2 to 10. Doubling 1 through 5 gives the same list.","The other rules include zero or omit ten.",["Positive even integers below 12","Non-negative even integers below 12","Twice the integers 1 to 5 inclusive","Positive even integers below 10"]);
ask("A finite piece of an infinite set","There is no upper bound in the rule positive multiples of 8. Which statement explains why {8, 16, 24, 32} is incomplete?",rule,[36,1,8],"Another member can always be obtained by adding 8",
  "Apply the rule to the displayed last member.","32 + 8 = 40 is a new member. The process can be repeated for any proposed last value.","The set is infinite.",["A set cannot contain four numbers","Another member can always be obtained by adding 8","The number 8 is not a multiple of 8"]);
ask("An exact restriction","A set is defined by {x : x is an integer, −2 < x < k}. If the set is {−1, 0, 1, 2, 3}, find the integer k.",range,[-2,4,0,0],4,
  "The upper bound is strict.","The greatest included integer is 3.","The first excluded integer above it must be k = 4.");
ask("A largest member","What is the largest positive multiple of 7 strictly less than 35?",rule,[34,1,7],28,
  "Check the strict upper bound.","7 × 4 = 28 and 7 × 5 = 35.","Since 35 is excluded, the largest allowed value is 28.");
ask("A finite set of negatives","List {x : x is an integer, −10 < x ≤ −4 and x is even}.",range,[-10,-4,0,1],[-8,-6,-4],
  "Identify the included integers, then keep the even ones.","−10 is excluded and −4 included.","The even members are −8, −6 and −4.");
ask("Same size, different contents","A = {1, 2, 3} and B = {1, 2, 4}. Select all the correct statements.",lists,[7,11,1],"n(A) = n(B)|A and B are different|n(A ∩ B) = 2",
  "Compare the sizes and the actual members separately.","Both sets have three members. The values 3 and 4 distinguish the sets.","Only 1 and 2 are shared, so n(A ∩ B) = 2.",["n(A) = n(B)","A = B","A and B are different","n(A ∩ B) = 2"]);
ask("Different-looking rules","For positive integers x, how many members are in {x : x² ≤ 30} but outside {1, 2, 3, 4}?",range,[1,5,1,1],1,
  "The first set stops before the first square above 30.","The inputs 1 to 5 satisfy the inequality, while 6² exceeds 30.","Only 5 is outside the second set. The requested count is one.");
ask("Which list proves a claim false?","A student says every positive square is odd. List all the counterexamples less than 30.",rule,[29,4,2],[4,16],
  "Counterexamples are positive even squares.","The positive squares below 30 are 1, 4, 9, 16 and 25.","Both 4 and 16 disprove the claim.");
ask("A rule with no members","Which descriptions give an empty set of integers? Select all that apply.",range,[2,3,0,0],"2 < x < 3|x² = −4|x < 0 and x > 1",
  "Test whether a single integer can satisfy the whole condition.","No integer lies strictly between 2 and 3. A real square cannot be negative. No number can be both below 0 and above 1.","The equation x² = 0 has the integer solution 0, so that set is non-empty.",["2 < x < 3","x² = −4","x² = 0","x < 0 and x > 1"]);

section("Exit check",two,7,[145,146,147],"Apply the endpoints, interpret a set expression and reconstruct an overlap.");
ask("Exit · list the members","List {x : x is an integer, −4 ≤ x < 1 and x is even}.",range,[-4,1,1,0],[-4,-2,0],
  "Include the left boundary before applying the parity test.","The integers in the interval are −4, −3, −2, −1 and 0.","The even members are −4, −2 and 0.");
ask("Exit · read the symbols","Inside ξ = {1, 2, 3, 4, 5, 6}, A = {2, 3, 4, 6} and B = {1, 4, 6}. List A ∩ B′.",lists,[bits(2,3,4,6),bits(1,4,6),5],[2,3],
  "Take only those elements of A that lie outside B.","The shared numbers 4 and 6 must be removed from A.","The remaining members are 2 and 3.");
ask("Exit · find the overlap","In a group of 75, 46 have a pass for A, 32 have a pass for B and 12 have neither. Find n(A ∩ B).",counts,[75,46,32,12],15,
  "First find the number with at least one pass. Adjust Both in the model until there are 12 outside.","There are 75 − 12 = 63 in the union.","The overlap is 46 + 32 − 63 = 15.");

export const setsDeck=assemble(course[49],groups,cards,{model:shade,seed:[1,0]},{
  hook:"A list of 30 pupils and a list of 25 pupils come from a class of 40. What do you already know about their overlap?",
  objective:"Describe sets with rules, lists and Venn diagrams. Check membership, set operations and the feasibility of survey totals.",
  success:"I can test a boundary or a region with one element, count each object once and explain an impossible count.",
  codes:"C1.2 / E1.2 · C1.1 / E1.1",
  homework:"Create two sets of integers in the universe 1 to 20. Give a rule and a list for each. Draw the Venn diagram, then check the union and complement counts. For Extended, add a third rule and identify every member belonging to exactly two sets.",
  examples,
  notes:[
    ["Language","The set {x : condition} contains every x satisfying that condition in the stated universe. A list has no duplicate members. The notation n(A) counts elements of A."],
    ["Universe","The rectangle ξ contains everything under consideration. The complement A′ contains the members of ξ outside A."],
    ["Operations","A ∪ B contains members of A or B or both. A ∩ B contains members common to A and B. To count the union, add the two set totals and subtract the intersection once."],
    ["Extended · inclusion","Use ∈ for a member and ∉ for a non-member. A ⊆ B means every member of A belongs to B. A ⊈ B requires a counterexample. The empty set ∅ has no members."],
    ["Extended · three sets","Fill the central region first. Each pair intersection includes this centre. Find the pair-only regions, then each single region, then the area outside all three."],
    ["Checking","All region counts must be non-negative integers. Their sum across the rectangle must equal the universal count. For ordered pairs, check the input restriction as well as the equation."]
  ]
});
