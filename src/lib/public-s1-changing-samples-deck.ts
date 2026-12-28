import {advancedLessons} from "./public-advanced-lessons";
import type {S1ChangingSamplesModel} from "./public-s1-changing-samples-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1ChangingSamplesModel>();
const pair="s1OrderedDraws",subset="s1SelectThree",transfer="s1TransferBack",selective="s1ColourReturn",stop="s1SecondRed";
const start=(...v:number[])=>[...v,0];


section("Update the bag after each draw",undefined,10,[1,2,4],
  "Draw uniformly from the tokens actually present. Without replacement the total falls by one. The count of the colour drawn falls too. For an ordered event, multiply along its path. If either order is allowed, add the two disjoint colour orders.",
  ["Green then white","A tray holds 3 green and 5 white discs. Take two uniformly without replacement. Green then white has probability ~(3/8)(5/7)=15/56~. The reverse gives ~(5/8)(3/7)=15/56~. One of each therefore has probability ~15/28~."]);
ask("Two red counters","A bag contains 4 red and 3 blue counters. Draw two uniformly without replacement. Give the chance of red on the second draw given a first red, then the probability of two reds.",
  pair,start(4,3,0),["1/2","2/7"],"Write the contents after taking out one red.",
  "After a red there are 3 red and 3 blue left. The conditional chance is ~3/6=1/2~.",
  "To obtain two reds include the first draw, giving ~(4/7)(3/6)=2/7~.","ordered");
ask("One of each colour","Four red and three blue tokens are mixed. Two are drawn uniformly without replacement. Find the probability of red then blue, then the probability the colours differ.",
  pair,start(4,3,4),["2/7","4/7"],"Keep RB separate from BR until both products are known.",
  "RB has probability ~(4/7)(3/6)=2/7~. BR has probability ~(3/7)(4/6)=2/7~.",
  "Different colours allow either order, so the probability is ~4/7~.","ordered");
ask("At least one red","From 4 red and 3 blue beads choose two at random without replacement. What is the probability of at least one red?",
  pair,start(4,3,6),"6/7","The complement contains only blue beads.",
  "The chance of two blue beads is ~(3/7)(2/6)=1/7~.",
  "Subtract from one to obtain ~6/7~. This includes both reds as well as mixed colours.");
ask("The effect of replacement","A box holds 3 red and 2 blue discs. Draw two uniformly. By how much does the probability of two reds increase if the first disc is replaced and the box remixed instead of keeping it out?",
  pair,start(3,2,0),"3/50","Compare the two conditional probabilities after a first red.",
  "Without replacement the probability is ~(3/5)(2/4)=3/10~. With replacement it is ~(3/5)^2=9/25~.",
  "The increase is ~9/25-3/10=3/50~.");
ask("A single red","A bag has one red and five blue tokens. Draw two uniformly without replacement. Select all true statements.",
  pair,start(1,5,4),"Two reds are impossible.|The probability of different colours is 1/3.|A first red guarantees a second blue.","Follow the effect of removing the only red.",
  "After a red, every remaining token is blue. Thus RR has zero probability. RB and BR each have probability ~1/6~.",
  "Their sum is ~1/3~. If blue came first, the second red chance would be ~1/5~, so it depends on the first colour.",
  ["Two reds are impossible.","The probability of different colours is 1/3.","A first red guarantees a second blue.","The two colours drawn are independent."]);

section("Count unordered samples",undefined,11,[6,7,8,10],
  "For a uniformly random set of three distinct tokens, order does not distinguish outcomes. Write ~\\binom nr~ for the number of ways to choose ~r~ objects from ~n~. In particular ~\\binom n2=n(n-1)/2~ and ~\\binom n3=n(n-1)(n-2)/6~. Choosing none has one possibility. Choosing more than are available has zero.",
  ["One blue in a sample","With 5 red and 3 blue discs, choose 3 uniformly without replacement. Exactly one blue requires one of 3 blue discs and two of 5 red discs. There are ~3\\binom52=30~ suitable sets among ~\\binom83=56~, giving ~15/28~."]);
ask("Count sets before dividing","A bowl contains 4 red and 5 blue beads. Three are chosen uniformly as a set. Give the total number of three-bead sets, then the number with exactly two red.",
  subset,start(4,5,2),[84,30],"Choose the red pair and the blue singleton.",
  "The nine distinct beads give ~\\binom93=9\\times8\\times7/6=84~ sets.",
  "Choose two of four reds in ~\\binom42=6~ ways and a blue in 5 ways. Multiply to obtain 30 sets.","ordered");
ask("Exactly one red in three","Three tokens are chosen uniformly without replacement from 4 red and 5 blue. Find the probability that exactly one is red.",
  subset,start(4,5,1),"10/21","Choose two blue tokens without regard to order.",
  "There are ~4\\binom52=4\\times10=40~ suitable sets.",
  "There are ~\\binom93=84~ sets in all. The probability is ~40/84=10/21~.");
ask("Red majority","Choose three discs uniformly without replacement from 4 red and 5 blue. Find the probability that more reds than blues are chosen.",
  subset,start(4,5,2),"17/42","A majority can have two reds or three.",
  "Two reds give ~\\binom42\\binom51=30~ sets. Three reds give ~\\binom43=4~ sets.",
  "The cases are disjoint. Divide by ~\\binom93=84~ to obtain ~34/84=17/42~.");
ask("Translate to ordered draws","Among 4 red and 5 blue beads there are 30 unordered three-bead sets with exactly two reds. Give the number of ordered triples of distinct beads with exactly two reds and the total number of ordered triples.",
  subset,start(4,5,2),[180,504],"Each set contains three distinguishable beads.",
  "Each set has ~3!=6~ orders, giving ~30\\times6=180~ favourable triples.",
  "The total is ~9\\times8\\times7=504~. Both counts have gained the same factor, so ~180/504=30/84~.","ordered");
ask("Find a hidden colour count","A bag contains 8 distinct tokens of two colours, red and blue. Exactly 20 of the three-token sets are all red. How many red tokens are there?",
  subset,start(5,3,3),6,"The count of all-red sets increases with the available red count once three are available.",
  "For ~r~ red tokens the count is ~r(r-1)(r-2)/6~. A count of 20 requires three consecutive factors with product 120.",
  "Since ~6\\times5\\times4=120~, there are 6 red tokens and 2 blue. The count strictly increases from three red tokens onwards.");

section("Transfer a token and draw again",undefined,10,[11,12,13,15],
  "For each possible transfer from bag A, record the new contents of bag B before drawing from it. A uniformly selected return token might have the transferred colour without being the same individual. Distinguish colour, identity and the updated counts for any later draw.",
  ["Mark the arrival","Bag B starts with 2 red and 1 blue. A red token marked with a star is added. A uniform draw from the new bag gives red with probability ~3/4~, the star with probability ~1/4~ and the star given red with probability ~1/3~."]);
ask("The next bag changes","A has 3 red and 2 blue tokens. B has 1 red and 3 blue. Transfer one uniformly from A to B, then return one uniformly from B to A. Give the chance of returning red after a red transfer, then after a blue transfer.",
  transfer,start(3,1,0),["2/5","1/5"],"B always contains five tokens before the return.",
  "After a red transfer B contains 2 red and 3 blue, giving ~2/5~ for red on return.",
  "After a blue transfer B contains 1 red and 4 blue, giving ~1/5~.","ordered");
ask("Return a red token","A contains 3 red and 2 blue tokens, B contains 1 red and 3 blue. Move a random token from A to B, then a random token from B to A. Find the probability the returning token is red.",
  transfer,start(3,1,0),"8/25","Both possible transfer colours can lead to a red return.",
  "A red transfer followed by red has probability ~(3/5)(2/5)=6/25~.",
  "A blue transfer followed by red has probability ~(2/5)(1/5)=2/25~. Their sum is ~8/25~.");
ask("Counts or identities?","A has 3 red and 2 blue tokens. B has 1 red and 3 blue. Move one random token from A to B, then one random token back. Find the probability of restoring the original colour counts and the probability of returning the exact token transferred.",
  transfer,start(3,1,1),["14/25","1/5"],"Matching colours suffice for the first event. Track a single object for the second.",
  "The colour counts are restored on RR or BB. Their combined chance is ~(3/5)(2/5)+(2/5)(4/5)=14/25~.",
  "Whatever arrived, it is one of five tokens in B before the return. Choosing that individual has probability ~1/5~.","ordered");
ask("Identify the arrival","A has 3 red and 2 blue tokens. B has 1 red and 3 blue. A uniform transfer from A to B is followed by a uniform return. Given the returned token is red, find the probability it was the actual transferred token.",
  transfer,start(3,1,0),"3/8","The numerator requires a red transfer and a specific return.",
  "The probability of moving a red and returning that same token is ~(3/5)(1/5)=3/25~.",
  "A red return through either transfer has probability ~(3/5)(2/5)+(2/5)(1/5)=8/25~. The ratio is ~3/8~.");
ask("Carry the change into the next cycle","A starts with 3 red and 2 blue and B with 1 red and 3 blue. A blue goes from A to B, then a red goes back. A new transfer is made uniformly from A to B, followed by a uniform return. Find the new probability of a red return.",
  transfer,start(4,0,0),"4/25","Record both bags after the known transfers.",
  "A now has 4 red and 1 blue. B has 4 blue and no reds. The new transfer must bring a red for a red return to be possible.",
  "A red transfer has probability ~4/5~. It gives B just one red among five, so the probability of a red return is ~(4/5)(1/5)=4/25~.");

section("Return just one colour",undefined,10,[16,17,19],
  "A rule can depend on the first draw. If only a red is returned, the second draw has the original total after red but one fewer token after blue. The separate paths may need different denominators. The overall chance of a second red comes from RR and BR.",
  ["Only blue is replaced","A bag has 2 red and 2 blue counters. Draw uniformly, replace only a blue, mix and draw again. The chance of second red is ~(2/4)(1/3)+(2/4)(2/4)=1/6+1/4=5/12~. The order of the denominators follows the rule."]);
ask("Two possible second denominators","There are 3 red and 2 blue discs. Take one uniformly, return it only if red and mix. Give the probability the second disc is red after a first red, then after a first blue.",
  selective,start(3,2,1),["3/5","3/4"],"A first red is returned and a first blue stays out.",
  "After red all five discs are available. The red chance is ~3/5~.",
  "After blue there are 3 red and 1 blue, so the chance rises to ~3/4~.","ordered");
ask("The second colour overall","A bag contains 3 red and 2 blue discs. Choose uniformly, replace only a red, mix and draw again. Find the probability the second disc is red.",
  selective,start(3,2,1),"33/50","Use RR and BR with their own second denominators.",
  "RR has probability ~(3/5)(3/5)=9/25~. BR has probability ~(2/5)(3/4)=3/10~.",
  "Add the two paths to get ~18/50+15/50=33/50~.");
ask("Two orders with unequal chances","From 3 red and 2 blue discs choose uniformly, returning only a red before the next uniform draw. Find the probability the two colours differ.",
  selective,start(3,2,1),"27/50","The two colour orders no longer have the same probability.",
  "RB contributes ~(3/5)(2/5)=6/25~. BR contributes ~(2/5)(3/4)=3/10~.",
  "The sum is ~12/50+15/50=27/50~.");
ask("Look back at the first draw","There are 3 red and 2 blue tokens. Draw uniformly, return a red but keep a blue out, mix and draw again. Given the second token is red, find the probability the first was blue.",
  selective,start(3,2,1),"5/11","Use the BR path within all paths ending in red.",
  "BR has probability ~(2/5)(3/4)=3/10~. RR has probability ~(3/5)(3/5)=9/25~.",
  "Divide ~3/10~ by ~3/10+9/25=33/50~. This gives ~15/33=5/11~.");
ask("Reverse the return rule","A bag holds 3 red and 2 blue discs. Draw uniformly and replace only a blue. After mixing, draw again. What is the probability of red on the second draw?",
  selective,start(3,2,2),"27/50","A first red now leaves just two red discs.",
  "After red there are 2 red out of 4. After blue there are 3 red out of 5.",
  "Weight the two routes to get ~(3/5)(2/4)+(2/5)(3/5)=3/10+6/25=27/50~.");

section("Stop at the second red",undefined,12,[21,22,24,26],
  "Imagine shuffling all tokens, then revealing them only until the second red. Let ~T~ be its position. To have ~T=t~, there must be just one red among the earlier positions and a red at ~t~. Equally likely complete colour orders let us count these possibilities. Later positions describe the unseen remainder.",
  ["Two reds among five","With 2 red and 3 blue tokens, the red positions form one of ~\\binom52=10~ equally likely pairs. To stop at position four the pairs are (1, 4), (2, 4) and (3, 4), giving probability ~3/10~. No draw after the fourth is needed."]);
ask("First possible stop","A bag holds 3 red and 4 blue tokens. Draw uniformly without replacement until a second red appears. Give the earliest and latest possible stopping positions.",
  stop,start(3,4,2),[2,6],"Delay the second red by putting every blue before it.",
  "Two initial reds stop the game at position 2. The first five positions can contain all 4 blues and just 1 red.",
  "The next token must then be red, giving the latest position 6. The third red can remain unseen.","ordered");
ask("Stop on draw three","With 3 red and 4 blue tokens, draw uniformly without replacement until the second red. Find the probability of stopping on draw three.",
  stop,start(3,4,3),"8/35","Exactly one of the first two positions must be red.",
  "The three red positions form one of ~\\binom73=35~ equally likely sets. Fix red at position 3.",
  "Choose one earlier red in 2 ways and the last red from positions 4 to 7 in 4 ways. The chance is ~2\\times4/35=8/35~.");
ask("Stop on draw four","Shuffle 3 red and 4 blue tokens and reveal them until two reds appear. Find the probability of stopping on the fourth draw.",
  stop,start(3,4,4),"9/35","One red comes before position four and the third red comes after it.",
  "Choose one red position from the first three. Fix the next red at position four, then choose the last red from the remaining three.",
  "These ~3\\times3=9~ sets out of ~\\binom73=35~ give ~9/35~.");
ask("Finish by four","There are 3 red and 4 blue beads. Draw uniformly without replacement until two reds have appeared. Find the probability of finishing by draw four.",
  stop,start(3,4,4),"22/35","Use all possible stopping positions up to four.",
  "Among 35 red-position sets, stopping at 2 has 5 possibilities for the final red. Stopping at 3 has ~2\\times4=8~. Stopping at 4 has ~3\\times3=9~.",
  "The disjoint sum is ~(5+8+9)/35=22/35~. This includes an early finish.");
ask("Given the game is still going","Draw uniformly without replacement from 3 red and 4 blue tokens until the second red. After draw four the game has not stopped. Find the probability it ends on draw five.",
  stop,start(3,4,5),"8/13","The second red must be in position five or six.",
  "A stop at 5 has ~4\\times2=8~ possible red-position sets. A stop at 6 has ~5\\times1=5~.",
  "Given that play continues past four, only these 13 sets remain. The probability is ~8/13~.");
ask("Keep only terminal strings","From a bag with 3 red and 4 blue counters, draw without replacement and stop on the second red. R means red and B means blue. Select all valid complete records of the draws made.",
  stop,start(3,4,4),"RR|RBBR|BBBRR","A record must end exactly on the second R.",
  "RR, RBBR and BBBRR each have exactly two reds, end on red and use at most four blues.",
  "RRB continues after the stop. BR contains only one red and cannot be a completed record.",["RR","RBBR","BBBRR","RRB","BR"]);
ask("Two reds left to find","A shuffled pack has 2 red and 5 blue cards. Reveal cards up to the second red. Find the probability that exactly seven cards are revealed.",
  stop,start(2,5,7),"2/7","The last card must be red.",
  "There are ~\\binom72=21~ equally likely red-position pairs. Fix one red at 7 and place the other in one of six earlier positions.",
  "This gives ~6/21=2/7~, also the probability that the final position is red.");

section("Exit check",undefined,7,[28,29,30],
  "Track the stock before every draw, including after a return. Distinguish the colour of an object from its identity and an exact stopping time from a cumulative one. When counting sets, use sets for the numerator and denominator together.",
  ["A quick cross-check","Choose two tokens from 2 red and 4 blue without replacement. One of each gives ~2\\times4=8~ unordered pairs out of ~\\binom62=15~. Counting both colour orders gives ~16~ ordered pairs out of ~30~, the same probability."]);
ask("A mixed trio","Choose three discs uniformly without replacement from 5 red and 3 blue. Find the probability of getting both colours in the sample.",
  subset,start(5,3,2),"45/56","Remove the two single-colour cases.",
  "There are ~\\binom83=56~ sets. All red accounts for ~\\binom53=10~ and all blue for one.",
  "Thus ~56-10-1=45~ sets have both colours. The probability is ~45/56~.");
ask("Trace a return","A contains 2 red and 3 blue tokens. B contains 3 red and 1 blue. Move one uniform random token from A to B and then one uniformly back. Find the probability of a red return and the probability the original colour counts are restored.",
  transfer,start(2,3,0),["17/25","14/25"],"The two possible new red counts in B are 4 and 3.",
  "A red return has probability ~(2/5)(4/5)+(3/5)(3/5)=17/25~.",
  "Restoring colours needs RR or BB. These give ~(2/5)(4/5)+(3/5)(2/5)=14/25~.","ordered");
ask("The second red in a shorter game","A bag contains 3 red and 3 blue tokens. Draw uniformly without replacement until the second red. Give the probabilities of stopping exactly at position three and of stopping by position three, in order.",
  stop,start(3,3,3),["3/10","1/2"],"Count the red-position sets for stops at two and three.",
  "Among ~\\binom63=20~ sets, stopping at 3 allows ~2\\times3=6~, hence ~6/20=3/10~.",
  "Stopping at 2 allows four sets. The cumulative probability is ~(6+4)/20=1/2~.","ordered");

export const s1ChangingSamplesDeck=assemble(advancedLessons.find(l=>l.id==="s1ChangingSamples")!,groups,cards,{model:transfer,seed:start(3,1,0)},{
  hook:"A red token goes into a bag and a red token comes back. How can the colour counts be unchanged while the bags contain different objects?",
  objective:"Track a changing sample through transfers, selective returns and stopping rules, and reconcile ordered paths with unordered sets.",
  success:"I can update the denominator on each route, follow an individual object and count only valid stopping paths.",
  codes:"9709 S1 · 5.3 Probability · Sampling and transfers",
  homework:"From 5 red and 4 blue tokens choose three uniformly without replacement. Find the chance of exactly two blue. From 2 red and 3 blue draw twice uniformly, replacing only a red before the second draw. Find the chance of red second. Shuffle 2 red and 4 blue tokens. Find the probability that the second red occurs at position five.",
  examples,notes:[
    ["Without replacement","After each draw reduce the total and the selected colour count by one."],
    ["Unordered choices","Use the same convention for favourable and total selections."],
    ["Transfers","Write the destination contents before a return. Track a named token separately."],
    ["Conditional return","The two second-draw denominators can differ."],
    ["Stopping","To end at the second red, require exactly one earlier red."]
  ]
});
