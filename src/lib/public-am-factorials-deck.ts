import {additionalLessons} from "./public-additional-lessons";
import type {AmFactorialsModel} from "./public-am-factorials-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmFactorialsModel>();
const insert="amInsertCard",steps="amFactorSteps",cancel="amCancelTail",slots="amOrderedSlots",prefix="amPrefixRows";
const start=(...v:number[])=>[...v,0];

section("Grow a row by one card",undefined,9,[1,3,4],
  "For a positive integer n, ~n!~ is the product of the whole numbers from n down to 1. It counts all orders of n distinct cards. Insert a new card into a row of ~n-1~ cards. There are n gaps, including the two ends. Removing the new card recovers a unique old row and gap, so ~n!=n\\times(n-1)!~.",
  ["One new card, four gaps","Keep ABC in order. Adding D gives DABC, ADBC, ABDC and ABCD. There are ~3!=6~ possible old rows and each admits four insertions. All the resulting rows differ, so ~4!=4\\times6=24~."]);
ask("Count the available gaps","Five different cards are already in a fixed row. A sixth card is inserted while keeping the original five in their current order. How many positions can it occupy?",insert,start(6,0),6,
  "Count the spaces between cards and remember both ends.","There are four internal spaces between five cards. The new card could also go before the first card or after the last.",
  "The total is ~4+2=6~. Only one original row is being used here.");
ask("Trace a single insertion","Start with ABCDE. Insert F after exactly two old cards, keeping the old order. Which row results?",insert,start(6,2),"ABFCDE",
  "The first two cards stay in place. Remove F from your proposed answer to check it.","The initial block is AB. Place F immediately after B and follow it with the unchanged block CDE.",
  "This gives ABFCDE. Deleting F restores ABCDE, and precisely two cards precede F.",
  ["AFBCDE","ABFCDE","ABCFDE","ABFCED"]);
ask("Count every order of six","Six different illustrated covers will be shown in a row. The first five covers can be arranged in 120 ways. How many rows are possible when all six are used?",insert,start(6,3),720,
  "Each of the 120 old rows allows the same number of insertions.","For each arrangement of the five covers, the sixth cover has six possible places.",
  "Thus ~6!=6\\times120=720~. Removing the sixth cover from any finished row shows exactly how it was obtained.");
ask("Predict the seventh step","A seventh performer joins six distinct performers in a straight line. Enter the factor by which the number of line-ups increases, then the new total.",insert,start(7,4),[7,5040],
  "The newcomer can occupy any gap in each old line-up.","Six performers have ~6!=720~ line-ups. The new performer can stand in five internal gaps or at either end.",
  "The multiplier is 7 and the count is ~7!=7\\times720=5040~.","ordered");
ask("Undo an insertion","There are 40,320 complete orders of eight distinct flags. One particular flag is removed from every row. How many distinct orders of the remaining flags survive?",insert,start(8,6),5040,
  "Several complete rows give the same shorter row. Count the original positions of the removed flag.","Each shorter order has eight possible insertion gaps for the missing flag. It was counted eight times in the original list.",
  "There are ~40320/8=5040~ different shorter orders. This agrees with ~7!~.");

section("Follow the recurrence down to zero",undefined,8,[6,7,10],
  "The step from ~(n-1)!~ to ~n!~ multiplies by n. To go down one step from a positive index, divide by that index. Since ~1!=1\\times0!~, the value of ~0!~ is 1. There is one way to leave every position empty when no objects are required. The factorial sign applies to the number or bracket immediately before it.",
  ["Walk down from 24","From ~4!=24~ divide by 4 to find ~3!=6~, by 3 to find ~2!=2~, by 2 to find ~1!=1~ and by 1 to find ~0!=1~. Stop there. No division by zero is involved."]);
ask("An empty arrangement","A robot must place every available card in order. Its tray is empty. How many completed rows are possible, counting the empty row?",steps,start(0),1,
  "There is no card to choose, but the task of using every available card is already complete.","With one card there is exactly one row. Removing that sole card leaves the empty row.",
  "The recurrence gives ~0!=1!/1=1~. There is one completed empty arrangement.");
ask("Place the brackets carefully","Evaluate ~3!+0!~ and ~(3+0)!~, in that order.",steps,start(3),[7,6],
  "Decide whether the addition is inside or outside the factorial.","The first expression is ~3\\times2\\times1+1=6+1=7~.",
  "In the second, add inside the bracket first. This gives ~3!=6~.","ordered");
ask("Which equalities survive?","Select all true factorial equalities.",steps,start(2),"~0!=1!~|~2!=2\\times1!~",
  "Check the base value and multiply by the index to go up one step.","Both ~0!~ and ~1!~ are 1. Also ~2!=2\\times1!=2~.",
  "The value of ~0!~ cannot be zero. The proposed ~4\\times2!~ is 8, whereas ~4!=24~.",
  ["~0!=0~","~0!=1!~","~4!=4\\times2!~","~2!=2\\times1!~"]);
ask("Use a common factorial","Calculate ~6!-5!~ by taking out a common factor.",steps,start(6),600,
  "Write the larger factorial using the smaller one.","Use ~6!=6\\times5!~. Hence ~6!-5!=(6-1)5!~.",
  "Since ~5!=120~, the difference is ~5\\times120=600~. Check directly with ~720-120~.");
ask("Find both possible indices","Find every non-negative integer n satisfying ~n!=1~. Enter the indices in any order.",steps,start(1),[0,1],
  "Examine the first two indices. What happens once a factor of 2 appears?","Both ~0!=1~ and ~1!=1~. The next term is ~2!=2~.",
  "Every later factorial is larger because each new multiplier exceeds 1. The complete set of indices is 0 and 1.");

section("Stop expanding at a common factorial",undefined,12,[11,12,14,15],
  "When dividing factorials, expand only the larger one until the smaller factorial appears as a factor. Cancel the common non-zero factor. If the larger factorial is underneath the fraction bar, the uncancelled factors stay underneath. For letters, make sure every factorial index is a non-negative integer.",
  ["Shorten a long product","For ~\\frac{8!}{5!}~, write ~8!=8\\times7\\times6\\times5!~. Cancelling ~5!~ gives ~8\\times7\\times6=336~. Reversing the fraction gives ~1/336~."]);
ask("Leave just two factors","Evaluate ~\\frac{9!}{7!}~.",cancel,start(9,7,0),72,
  "Stop the expansion of the numerator as soon as it contains ~7!~.","We have ~9!=9\\times8\\times7!~. The factor ~7!~ appears in both numerator and denominator.",
  "Cancel it to leave ~9\\times8=72~. The 7 is part of the cancelled factorial.");
ask("Avoid a large intermediate value","Compute ~\\frac{12!}{9!}~ without evaluating either factorial in full.",cancel,start(12,9,0),1320,
  "There should be exactly three surviving factors.","Write ~12!=12\\times11\\times10\\times9!~ and divide by ~9!~.",
  "The remaining product is ~12\\times11\\times10=1320~.");
ask("Keep the factors below the bar","Give ~\\frac{6!}{8!}~ as an exact fraction.",cancel,start(8,6,1),"1/56",
  "The numerator is smaller than the denominator. Your answer should be less than 1.","Use ~8!=8\\times7\\times6!~. Dividing the numerator and denominator by ~6!~ leaves ~1/(8\\times7)~.",
  "The exact result is ~1/56~. Its reciprocal is 56.");
ask("Cancel with letters","For every integer ~n\\ge0~, which expression equals ~\\frac{(n+2)!}{n!}~?",cancel,start(7,5,0),"~(n+2)(n+1)~",
  "Take two steps down from ~n+2~. You can test your expression with ~n=5~.","Expand ~(n+2)!=(n+2)(n+1)n!~. The common factor ~n!~ is positive, even when ~n=0~.",
  "The quotient is ~(n+2)(n+1)~. For ~n=5~ this gives ~7\\times6=42~.",
  ["~2!~","~(n+2)n~","~(n+2)(n+1)~","~n+2~"]);
ask("Recover a hidden index","For a non-negative integer k, ~\\frac{(k+1)!}{k!}=9~. Find k.",cancel,start(7,6,0),8,
  "The quotient of consecutive factorials leaves a single factor. Try moving both indices up together.","The numerator is ~(k+1)k!~. After cancelling ~k!~, the equation becomes ~k+1=9~.",
  "Hence ~k=8~. Check ~9!/8!=9~.");
ask("Keep the second divisor","Evaluate ~\\frac{10!}{8!\\times3!}~.",cancel,start(10,8,0),15,
  "Use the model to simplify ~10!/8!~. The additional division by ~3!~ is still required.","Cancelling ~8!~ gives ~\\frac{10\\times9}{3!}~. The numerator is 90.",
  "The denominator is ~3!=6~. Therefore the result is ~90/6=15~.");

section("Fill r labelled places from n",undefined,13,[17,18,20,22],
  "Write ~{}^nP_r~ for the number of ways to fill r ordered positions using different objects from a pool of n. For ~1\\le r\\le n~, multiply r factors starting at n and ending at ~n-r+1~. Continuing to 1 would include the unused factors, so ~{}^nP_r=n!/(n-r)!~. This also gives ~{}^nP_0=1~.",
  ["Six designs, two positions","A cover and a back page need different designs from six available. The cover has six choices and the back has five. The count is ~{}^6P_2=6\\times5=30~. Equivalently, ~6!/(6-2)!=6!/4!=30~."]);
ask("Count the unused designs","Seven different designs are available for three labelled panels. Use a different design on each. Enter how many designs stay unused, then the number of ordered displays.",slots,start(7,3),[4,210],
  "The unused count gives the index of the denominator factorial.","There are ~7-3=4~ unused designs. The panel choices are 7, then 6, then 5.",
  "The count is ~{}^7P_3=7!/4!=7\\times6\\times5=210~.","ordered");
ask("Choose the denominator","Which factorial quotient counts the ways to award first, second and third places to different runners in a field of eight, with no ties?",slots,start(8,3),"~8!/5!~",
  "After all three awards, count the runners whose order is irrelevant.","The podium has three places. Five runners are left over, so the product stops after ~8\\times7\\times6~.",
  "The quotient ~8!/5!~ leaves exactly these factors. Dividing by ~3!~ would leave five factors.",
  ["~8!/3!~","~8!/6!~","~8!/5!~","~5!/3!~"]);
ask("Read a permutation symbol","Evaluate ~{}^9P_4~.",slots,start(9,4),3024,
  "Start with nine choices and use exactly four factors.","The last factor is ~9-4+1=6~. Thus ~{}^9P_4=9!/5!=9\\times8\\times7\\times6~.",
  "Pairing factors gives ~72\\times42=3024~.");
ask("Test the limits of the formula","Six different cards are available. How many ordered selections can fill zero places, six places and seven places, respectively, with no card reused?",slots,start(6,0),[1,720,0],
  "Compare each request with the available pool. Use the factorial quotient only when the number requested is at most six.","There is one empty selection, ~6!/6!=1~. Using all cards gives ~6!/0!=720~.",
  "Seven places require an unavailable seventh card. There are zero such selections. A factorial of a negative integer would be invalid here.","ordered");
ask("Recover the notation","A student writes ~8\\times7\\times6\\times5\\times4~ as the full descending product for ~{}^nP_r~. Enter n then r.",slots,start(8,5),[8,5],
  "Identify the first factor and count the number of factors, including both endpoints.","The first position has eight choices. The factors 8, 7, 6, 5 and 4 correspond to five positions.",
  "Thus ~n=8~ and ~r=5~. The last factor checks as ~8-5+1=4~.","ordered");
ask("Add one more position","Eight finalists can fill three ranked places in 336 ways. A fourth rank is added. Enter the multiplier for the old count, then the new count.",slots,start(8,3),[5,1680],
  "Fix one old result. How many finalists have not yet been given a rank?","After assigning the first three places, ~8-3=5~ people remain eligible for fourth.",
  "Every old result has five extensions. The new total is ~336\\times5=1680~. Check ~{}^8P_4=8!/4!~.","ordered");

section("Explain the factorial underneath",undefined,11,[23,24,25,27],
  "Imagine writing every complete row, then covering all but its first r positions. A particular visible start occurs once for every order of its ~n-r~ unused objects. Each start therefore occurs ~(n-r)!~ times. Divide ~n!~ by that number of copies. The positions that stay visible retain their order.",
  ["Hide three endings","For five letters, fix AB at the start. The remaining letters C, D and E have ~3!=6~ orders, so AB occurs in six complete rows. Every other two-letter start has the same number of endings. There are ~5!/3!=20~ different starts."]);
ask("How often does one start occur?","All rows of six distinct cards A to F are written down. How many start with ABC? How many different ordered starts of length three occur? Answer in order.",prefix,start(6,3,0),[6,120],
  "Leave ABC fixed and arrange D, E and F. Then compare with all complete rows.","The three remaining cards can finish ABC in ~3!=6~ ways. Every other start has six endings too.",
  "All ~6!=720~ rows split into groups of six. There are ~720/6=120~ distinct starts.","ordered");
ask("Correct a mistaken divisor","Seven flags are arranged in a row. A camera records just the first two positions. A student divides ~7!~ by ~2!~. Which divisor should replace ~2!~?",prefix,start(7,2,0),"~5!~",
  "Look at the flags outside the picture. Those flags can change order without changing the photograph.","The camera fixes two positions, leaving five unseen flags. They can be arranged in ~5!~ ways for the same photograph.",
  "Divide by ~5!~. This gives ~7!/5!=42~ different photographs, in agreement with ~7\\times6~.",
  ["~2!~","~5!~","~7!~","~6!~"]);
ask("Read only the opening five","A playlist uses all eight distinct recordings once. Only the first five titles are saved in order. Enter the number of full playlists behind one saved record, then the number of distinct saved records.",prefix,start(8,5,1),[6,6720],
  "For any one saved record, count the titles still free to move.","There are three unheard titles after the opening five. The last three can be arranged in ~3!=6~ ways.",
  "Every start has six endings. The number of starts is ~8!/3!=40320/6=6720~.","ordered");
ask("Why does one more place add no choices?","With seven available cards, evaluate ~{}^7P_6~ and ~{}^7P_7~ in that order.",prefix,start(7,6,0),[5040,5040],
  "Once six cards are fixed, how many choices are left for the last card?","For six places the quotient is ~7!/1!=5040~. For seven it is ~7!/0!=5040~.",
  "The last card is forced. Both denominators equal 1, so the counts coincide.","ordered");
ask("Recover the visible length","Every complete row uses six different symbols. Each visible start of a fixed length occurs in exactly 24 complete rows. Enter the number of visible places, then the number of distinct starts.",prefix,start(6,3,2),[2,30],
  "The 24 copies come from permuting only the hidden symbols.","Since ~4!=24~, there are four hidden places. Thus ~6-4=2~ positions are visible.",
  "There are ~6!/24=720/24=30~ different starts. This agrees with ~6\\times5~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Expand only as far as necessary. For a permutation, identify the available count and the ordered length, then check a factorial quotient against the product of choices. Say which positions were ignored.",
  ["Two ways to verify a count","Four labelled positions use different cards from six. Directly, ~6\\times5\\times4\\times3=360~. Alternatively, the two hidden cards have two orders, giving ~6!/2!=720/2=360~."]);
ask("Cancel across a sum correctly","Evaluate ~\\frac{7!+6!}{5!}~.",cancel,start(7,5,0),48,
  "Factor the numerator or divide both terms separately. You can edit the first index to check each quotient.","Use ~7!+6!=7\\times6!+6!=8\\times6!~.",
  "After cancelling ~5!~, the result is ~8\\times6=48~. Separately, ~7!/5!+6!/5!=42+6=48~.");
ask("Four delivery windows","Seven different parcels are available. A courier allocates a different parcel to each of four labelled delivery windows. How many allocations are possible?",slots,start(7,4),840,
  "Exchanging two parcels changes the schedule. Count four positions.","The window choices decrease from 7 to 4, so the count is ~7\\times6\\times5\\times4~.",
  "This gives 840 allocations. The factorial check is ~{}^7P_4=7!/3!=5040/6=840~.");
ask("Separate full rows from recorded starts","Eight different contestants finish a race without ties. Only the first three names are retained in order. Enter the number of full finishing orders for one retained result, then the number of different retained results.",prefix,start(8,3,0),[120,336],
  "The five people outside the recorded places can finish in any order.","Fixing the top three leaves ~5!=120~ possible endings. These are the copies of a single record among the complete rows.",
  "The number of records is ~8!/5!=40320/120=336~. Directly, ~8\\times7\\times6=336~.","ordered");

export const amFactorialsDeck=assemble(additionalLessons[35],groups,cards,{model:insert,seed:start(4,1)},{
  hook:"Seven cards give the same number of ordered starts of length six as complete rows of length seven. Why?",
  objective:"Use factorial notation, explain zero factorial and derive the number of ordered selections from n distinct objects.",
  success:"I can cancel factorials exactly, choose the correct denominator and explain what happens when all or none of the positions are filled.",
  codes:"0606 · 11.2 · Factorials and permutations",
  homework:"Compare ~11!/8!~ and ~8!/11!~ using cancellation. Then use nine different cards. How many full rows start with one particular sequence of five cards? Count all ordered starts of length five in two ways. Finally explain why ~{}^9P_8={}^9P_9~.",
  examples,notes:[
    ["Factorial","For positive n, ~n!=n(n-1)!~. One empty arrangement gives ~0!=1~."],
    ["Cancel","Expand the larger factorial only to the smaller one. Keep any remaining divisors."],
    ["Order","For ~0\\le r\\le n~, ~{}^nP_r=\\frac{n!}{(n-r)!}~ with integer n and r."],
    ["Product","For positive r there are r descending factors. The last is ~n-r+1~."],
    ["Copies","Each visible start has ~(n-r)!~ complete endings. No places gives one empty start."]
  ]
});
