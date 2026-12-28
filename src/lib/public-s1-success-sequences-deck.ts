import {advancedLessons} from "./public-advanced-lessons";
import type {S1SuccessSequencesModel} from "./public-s1-success-sequences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1SuccessSequencesModel>();
const finish="s1FinishIndex",pair="s1TwoTimes",clocks="s1MeetingClocks",bag="s1FiniteBag",race="s1StopRace";
const start=(...v:number[])=>[...v,0];


section("Fix the last success",undefined,10,[1,3,5],
  "Let ~S_j~ denote the trial on which success number j occurs. For independent trials with fixed success chance p, ~S_j=t~ requires exactly ~j-1~ successes among the first ~t-1~ trials and a success on trial t. For ~S_j\\le t~ simply count at least j successes in the first t trials.",
  ["A second goal on shot four","Each shot independently scores with probability 0.4. Exactly one of shots 1 to 3 must score, then shot 4 must score. The probability is ~3(0.4)(0.6)^2(0.4)=0.1728~."]);
ask("A second head on toss five","Toss a fair coin independently until the second head. Find the probability that this happens on toss 5.",
  finish,start(5,2,0),"1/8","Reserve the final position for a head.",
  "There must be one head among the first four tosses. There are four choices for its position.",
  "The fifth toss is a head. Each full path has probability ~1/32~, giving ~4/32=1/8~.");
ask("By toss five","Independent fair tosses continue until two heads have occurred. What is the probability that at most five tosses are required?",
  finish,start(5,2,0),"13/16","Imagine five tosses have been prepared, even when play stops earlier.",
  "At least two heads in those five tosses are needed. The excluded cases have zero or one head.",
  "Subtract ~1/32+5/32~ from one to give ~26/32=13/16~.");
ask("A rare second hit","Each independent shot hits with probability ~1/4~. Give the probability that the second hit occurs on shot 5, then the probability it occurs by shot 5.",
  finish,start(5,1,0),["27/256","47/128"],"The first calculation fixes shot five. The second permits earlier finishes.",
  "Exactly on 5 gives ~4(1/4)^2(3/4)^3=27/256~.",
  "By 5, subtract zero and one hit from one. This gives ~1-(243+405)/1024=47/128~.","ordered");
ask("A third success","Trials are independent and fair. Give the number of possible histories ending with the third success on trial 5, then their combined probability.",
  finish,start(5,2,1),[6,"3/16"],"Two earlier successes must be allocated.",
  "Choose two successes among the first four positions in ~\\binom42=6~ ways. Trial 5 is a success.",
  "Each history has probability ~1/32~. Together they give ~6/32=3/16~.","ordered");
ask("Exactly on, given by","For independent fair attempts, what is the chance of the second success on attempt 5 given that it occurs by attempt 5?",
  finish,start(5,2,0),"2/13","The event of an exact finish is contained in the reported event.",
  "Of 32 equally likely five-trial strings, 26 have two or more successes. Four have one success among the first four trials and the second on trial 5.",
  "The conditional chance is ~4/26=2/13~.");

section("Locate both successes",undefined,11,[6,7,8,10],
  "Knowing the first and second success times fixes every trial through the second success. Given only the second time t, each of the ~t-1~ positions for the first has equal probability. A fresh sequence after a success has its own geometric waiting time if trials stay independent with the same p.",
  ["The first two signals","A signal appears independently with chance ~1/3~. First on scan 1 and second on scan 4 fixes SFFS, with probability ~(1/3)^2(2/3)^2=4/81~. If only scan 4 is given for the second signal, the first is equally likely on 1, 2 or 3."]);
ask("Two named positions","On independent fair trials, give the probability of the first success on trial 2 and the second on trial 5.",
  pair,start(2,5,2),"1/32","Write the whole string through trial 5.",
  "The required string is FSFFS. No earlier success or extra success is allowed.",
  "Multiply the five factors of ~1/2~ to obtain ~1/32~.");
ask("Which earlier position?","The second success of independent trials with success chance ~1/4~ is known to occur on trial 5. What is the probability that the first was on trial 2?",
  pair,start(2,5,1),"1/4","Compare the four possible places for the earlier success.",
  "Each allowed string has two successes and three failures. All four possible strings have the same probability.",
  "Only one places the first success on trial 2, giving ~1/4~.");
ask("The next wait after a hit","Attempts independently succeed with probability ~1/4~. Given that the first success was on attempt 2, find the probability that the second is on attempt 5.",
  pair,start(2,5,1),"9/64","The information is about the first success, so start with trial 3.",
  "Attempts 3 and 4 must fail and attempt 5 must succeed.",
  "The conditional chance is ~(3/4)^2(1/4)=9/64~. Trials 1 and 2 are already known.");
ask("Mean completion time","Each independent shot scores with probability ~1/4~. Give the expected shot number of the first goal and of the second goal.",
  pair,start(1,4,1),[4,8],"Add the first wait and the fresh wait following the first goal.",
  "The first waiting time is geometric with mean ~1/(1/4)=4~.",
  "The additional wait for the second goal also has mean 4, so the expected total is ~4+4=8~.","ordered");
ask("A gap between the hits","In independent trials with success probability ~3/4~, the second success occurs on trial 6. Given this, find the probability that at least two failures separate the successes.",
  pair,start(3,6,3),"3/5","Work out the latest possible first success that leaves two failures between.",
  "The first success can occupy any one of the five earlier positions with equal conditional probability.",
  "Positions 1, 2 and 3 leave at least two intervening failures. The probability is ~3/5~.");

section("Compare two independent clocks",undefined,10,[11,12,14,15],
  "Let A and B count trials to the first successes in two independent processes. For one specified pair of finish times multiply the two point probabilities. To tie by a deadline, sum the disjoint diagonal cells. To condition on both finishing, divide by the probability of the entire retained rectangle.",
  ["A tie within two rounds","Two independent fair coins are tossed until their respective first heads. The chance both finish on toss 1 is ~1/4~. The chance both finish on toss 2 is ~(1/4)^2=1/16~. A tie by round 2 has probability ~5/16~."]);
ask("A specified pair of times","Independent waiting times A and B are geometric with parameters ~1/2~ and ~1/4~ respectively. Find ~P(A=1,B=2)~.",
  clocks,start(2,2,1),"3/32","Only clock B must fail once.",
  "The point probabilities are ~P(A=1)=1/2~ and ~P(B=2)=(3/4)(1/4)=3/16~.",
  "Independence gives ~(1/2)(3/16)=3/32~.");
ask("Tie before the bell","Two independent clocks have geometric finish times with success chances ~1/2~ and ~1/4~. Find the probability that both finish on the same round by the end of round 2.",
  clocks,start(2,2,1),"11/64","List the pairs (1, 1) and (2, 2).",
  "The first pair contributes ~(1/2)(1/4)=1/8~. The second contributes ~(1/4)(3/16)=3/64~.",
  "The disjoint chances add to ~8/64+3/64=11/64~.");
ask("Both inside the window","Independent geometric clocks have chances ~1/2~ and ~1/4~. Find the probability both finish by round 2, then the probability of a tie given that both finish by then.",
  clocks,start(2,2,1),["21/64","11/21"],"The first answer supplies the denominator of the second.",
  "Each finishes by round 2 with probability ~3/4~ and ~7/16~ respectively. Their product is ~21/64~.",
  "The tie weight is ~1/8+3/64=11/64~. Divide by ~21/64~ to get ~11/21~.","ordered");
ask("Three diagonal cells","Two independent geometric clocks each have success probability ~1/2~. Given both finish by round 3, find the chance of a tie.",
  clocks,start(3,2,2),"3/7","List the first three point probabilities for either clock.",
  "Each list is ~1/2,1/4,1/8~. The diagonal sum is ~1/4+1/16+1/64=21/64~.",
  "Both finish with probability ~(7/8)^2=49/64~. Divide to obtain ~21/49=3/7~.");
ask("Who finished earlier?","Independent geometric times A and B have success probabilities ~1/4~ and ~3/4~. Given both finish by round 2, find the probability A finishes strictly before B.",
  clocks,start(2,1,3),"4/35","Only the pair (1, 2) has A earlier in this window.",
  "The joint probability is ~(1/4)(1/4)(3/4)=3/64~.",
  "Both finish by 2 with probability ~(7/16)(15/16)=105/256~. The ratio is ~12/105=4/35~.");

section("Draw from a finite bag",undefined,10,[16,17,19],
  "When an unmarked item stays out of the bag, the success chance changes after each failure. Multiply the actual successive chances or place the marks among equally likely position subsets. A first mark on draw r fixes one marked position and leaves the other marks strictly after r.",
  ["One mark among four","A random order of four cards contains one marked card. Each of positions 1, 2, 3, 4 is equally likely for the first mark. The expected position is ~(1+2+3+4)/4=5/2~. Independent replacement draws would give a mean of 4."]);
ask("Third draw, first mark","Six tickets include two marks. Draw uniformly without replacement. Give the chance the first mark appears on draw 3.",
  bag,start(3,2,0),"1/5","Start with two unmarked draws.",
  "The blank probabilities are ~4/6~ then ~3/5~. After those blanks the chance of a mark is ~2/4~.",
  "Multiply to obtain ~(4/6)(3/5)(2/4)=1/5~.");
ask("Given two blanks","A box of six counters contains two marked counters. Draw uniformly without replacement. Given that the first two were blank, find the probability the next is marked.",
  bag,start(3,2,0),"1/2","The first two results have already been observed.",
  "There are four counters left. Both marks remain.",
  "The conditional chance is ~2/4=1/2~. The chance of drawing the first two blanks is outside this conditional calculation.");
ask("Compare a returned counter","Draw uniformly with replacement and remix independently from six counters with two marks. Find the probability of the first mark on draw 3 and the expected draw of the first mark.",
  bag,start(3,2,1),["4/27",3],"Replacement restores the original chance each time.",
  "The constant chance is ~2/6=1/3~. The first mark on draw 3 has probability ~(2/3)^2(1/3)=4/27~.",
  "The wait is geometric, with mean ~1/(1/3)=3~.","ordered");
ask("Position weights give a mean","Six cards, two marked, are shuffled uniformly. Let T denote the position of the first mark. Give the largest possible T and its mean.",
  bag,start(5,2,0),[5,"7/3"],"List the choices of the later mark once the first is placed.",
  "The later mark needs one position, so the first can be no later than 5. The numbers of pairs at positions 1 to 5 are 5, 4, 3, 2 and 1.",
  "There are 15 pairs. The mean is ~(5+8+9+8+5)/15=7/3~.","ordered");
ask("Three marks","A uniform shuffle places three marks among six positions. Give the probability the first mark is at position 3.",
  bag,start(3,3,0),"3/20","Leave two more marked positions after 3.",
  "Choose three marked positions out of six in ~\\binom63=20~ ways.",
  "Fix the first mark at 3. The other two use two of positions 4, 5, 6. This gives ~\\binom32/20=3/20~.");

section("Stop as soon as either side wins",undefined,12,[21,22,24,27],
  "In a race, each independent trial gives S with probability p or F otherwise. Stop on the second S or the second F, whichever comes first. A win means S reaches two first. The only terminal histories are SS, FF, SFS, SFF, FSS and FSF. A completed history receives no extra factor.",
  ["Two or three trials","Take ~p=1/3~. Only SF and FS need another trial, with combined probability ~2(1/3)(2/3)=4/9~. The probability of stopping after two is ~5/9~. The mean length is ~2(5/9)+3(4/9)=22/9~."]);
ask("Find complete histories","A race stops immediately on two successes or two failures. Select every complete history from this list.",
  race,start(4,0,0),"FF|SFS|FSF","Read left to right. End the path as soon as either count reaches two.",
  "FF stops after two. SFS ends with two successes and FSF with two failures, both on trial three.",
  "SF has no winner yet. SSF continues after SS has already stopped the race.",
  ["FF","SF","SFS","SSF","FSF"]);
ask("A fair race","Each independent trial is fair. Stop when S or F reaches two. Give the probability of three trials and the expected number of trials.",
  race,start(4,0,2),["1/2","5/2"],"A third trial is used only after different first results.",
  "SF and FS together have probability ~2(1/2)^2=1/2~.",
  "The other half of the runs end after two. The mean is ~2(1/2)+3(1/2)=5/2~.","ordered");
ask("Win in three","Success has probability ~1/4~ on each independent trial. Stop on two successes or two failures. Find the probability of a success win on trial 3.",
  race,start(2,1,2),"3/32","List terminal strings with a mixed start and an S at the end.",
  "The two histories SFS and FSS each have probability ~(1/4)^2(3/4)=3/64~.",
  "They are disjoint, so their combined probability is ~6/64=3/32~.");
ask("All winning routes","In a race to two successes or two failures, independent success chance is ~1/4~. Find the probability of a success win.",
  race,start(2,1,0),"5/32","Count the two-trial win as well as the wins on trial three.",
  "SS has probability ~1/16~. SFS and FSS together have probability ~2(1/4)^2(3/4)=3/32~.",
  "The total is ~2/32+3/32=5/32~.");
ask("A quick win given victory","Each independent trial succeeds with probability ~1/4~. The race ends at two successes or two failures. Given a success win, what is the probability the race lasted two trials?",
  race,start(2,1,1),"2/5","Compare SS with all three winning paths.",
  "The two-trial win contributes ~1/16~ and the three-trial wins contribute ~3/32~.",
  "Divide the first by their sum to get ~(1/16)/(5/32)=2/5~.");
ask("Reach trial three","In a race to two successes or two failures with independent success chance ~3/4~, find the expected length.",
  race,start(6,0,2),"19/8","Everyone uses two trials. Count the chance of one more.",
  "A third trial occurs with probability ~2(3/4)(1/4)=3/8~.",
  "The expected number of trials is ~2+3/8=19/8~.");
ask("Win given a long race","A race to two successes or two failures uses independent trials with success chance ~3/4~. Given that three trials are needed, what is the chance of a success win?",
  race,start(6,1,2),"3/4","The first two results must be different.",
  "Conditional on reaching trial 3 the counts are tied, one each. The third trial is independent of the earlier results.",
  "S wins exactly when the third result is S. Its chance is ~3/4~.");

section("Check the endpoint",undefined,7,[28,29,30],
  "Before multiplying, mark the last trial required by the event. For a conditional question write down the denominator. Check whether restoring the original sample or changing a stopping rule would change your answer.",
  ["A race ends immediately","For independent trials of success chance 0.6, SS has probability 0.36. In a race to two successes or two failures, the recorded outcome is SS as soon as it occurs. The probability of a two-trial success win is exactly 0.36."]);
ask("Exit · success number three","Fair independent trials continue until three successes have occurred. Find the probability of finishing exactly on trial 6.",
  finish,start(6,2,1),"5/32","Reserve the sixth trial for success.",
  "Among the first five trials there must be exactly two successes. Their positions have ~\\binom52=10~ choices.",
  "Each six-trial path has chance ~1/64~. The probability is ~10/64=5/32~.");
ask("Exit · conditional tie","Independent geometric clocks A and B have success chances ~1/4~ and ~3/4~. Given both finish by round 2, what is the probability they tie?",
  clocks,start(2,1,3),"19/35","Keep the two diagonal weights and divide by the full two-by-two grid.",
  "The ties have chances ~(1/4)(3/4)=48/256~ and ~(3/16)(3/16)=9/256~.",
  "The chance both finish is ~(7/16)(15/16)=105/256~. Divide ~57/256~ by this to obtain ~19/35~.");
ask("Exit · verify the winner","Each independent trial succeeds with chance ~3/4~. Play ends on the second success or second failure. Give the probability of a success win and the probability of a failure win.",
  race,start(6,1,0),["27/32","5/32"],"Add the winning paths, then use the complementary result.",
  "SS, SFS and FSS have combined probability ~(3/4)^2+2(3/4)^2(1/4)=27/32~.",
  "A race always ends by trial three. A failure win has probability ~1-27/32=5/32~.","ordered");

export const s1SuccessSequencesDeck=assemble(advancedLessons.find(l=>l.id==="s1SuccessSequences")!,groups,cards,{model:race,seed:start(4,0,0)},{
  hook:"If a race has already ended after two trials, what goes wrong when we count one more outcome?",
  objective:"Locate a repeated success, combine two independent clocks and construct complete paths for finite draws and competing stopping rules.",
  success:"I can fix the terminal trial, use the correct conditional sample and avoid extending a finished path.",
  codes:"9709 S1 · 5.4 Discrete random variables · Success sequences",
  homework:"Independent shots score with chance 0.3. Find the chance of a second score on shot 6. Three marks are shuffled uniformly among six positions. Find the mean first marked position. A race ends at two successes or two failures with independent success chance 0.6. Find the chance of a success win.",
  examples,notes:[
    ["Finish time","Use the earlier count and fix the final success."],
    ["Positions","A specified first and second time fix the complete history."],
    ["Clocks","Add the diagonal cells for a tie and check the conditioning window."],
    ["Finite bags","Removing an item changes the next chance."],
    ["Races","Stop a path as soon as a target is reached."]
  ]
});
