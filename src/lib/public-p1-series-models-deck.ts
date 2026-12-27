import {advancedLessons} from "./public-advanced-lessons";
import type {P1SeriesModelsModel} from "./public-p1-series-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1SeriesModelsModel>();
const plans="p1PlanChange",contract="p1ContractTotals",deposit="p1DepositTiming",path="p1RepeatedPath",adjust="p1LinkedStages";
const start=(...v:number[])=>[...v,0];


section("Choose a rule and a time origin",undefined,8,[1,3,5],
  "An arithmetic progression (AP) adds a fixed amount. A geometric progression (GP) applies a fixed multiplier to the previous amount. Label the time of the first observation. If it is year one, the amount in year n follows ~n-1~ changes. If it is time zero, the value after n periods follows n changes. Check whether a model remains physically possible.",
  ["Two observations, two forecasts","A gallery logs 50 visits in week one and 60 in week two. A fixed increase of 10 gives 70 for week three. A fixed 20% increase gives ~60(1.2)=72~. A third observation can distinguish the rules if one of them describes the data exactly."]);
ask("Two rules that start together","A club has 80 members in year one and 100 in year two. Predict the year-three number first with a fixed increase and then with a fixed percentage increase.",
  plans,start(2,1,0),[120,125],"Both rules fit the first jump. Apply each rule to 100.",
  "The fixed change is ~100-80=20~, giving ~100+20=120~. The multiplier is ~100/80=1.25~.",
  "The percentage model gives ~100(1.25)=125~. Thus the predictions are 120 and 125 in the requested order.","ordered");
ask("The initial reading is at time zero","A sample starts with a mass of 200 g and loses 10% of its current mass every hour. Find the mass in grams after three complete hours.",
  plans,start(1,2,0),"145.8","Position one on the graph is the initial reading. Three changes take you to position four.",
  "The retained fraction each hour is ~1-0.10=0.9~. Starting at time zero gives three multiplications.",
  "The mass is ~200(0.9)^3=145.8~ g. A fixed reduction of 20 g each hour would model a different rule.");
ask("The first salary is already year one","A contract pays 32000 units in year one. At the start of each later year the annual pay rises by 5%. What is the pay in year five, in units?",
  plans,start(3,3,0),"38896.2","Use four increases between the first and fifth salaries.",
  "The multiplier is ~1.05~. Since the first salary is already in year one, the fifth salary is ~32000(1.05)^4~.",
  "Evaluating without intermediate rounding gives 38896.2 units. A fifth multiplication would give year six.");
ask("A row and a whole section","The first row of a display uses 640 lights. Each following row uses 80 more. Give the number in row seven and then the total number in rows one to seven.",
  plans,start(7,4,0),[1120,6160],"Use the additive model. Switch from an individual amount to the total.",
  "Six increases give ~u_7=640+6(80)=1120~.",
  "The total is ~S_7=7(640+1120)/2=6160~. The requested pair is 1120, 6160.","ordered");
ask("Stop a stock model","At the first check there are 120 blank sheets. A model subtracts 30 sheets between checks with no deliveries. What is the last positive integer check number at which this rule predicts a non-negative stock?",
  plans,start(4,5,0),5,"Zero sheets is possible. A negative stock is outside this model.",
  "The count at check n is ~120-30(n-1)~. Requiring it to be non-negative gives ~n-1\\le4~.",
  "Check 5 predicts zero. Check 6 predicts ~-30~, so the last permitted check is 5.");

section("Compare amounts and running totals",undefined,10,[6,7,10],
  "A larger annual amount does not guarantee a larger accumulated total. Use separate term and sum formulae for each plan. Compare corresponding years, retain full precision and check every earlier position when a first crossing is required. These models assume that the stated rules continue unchanged.",
  ["An annual lead and a narrow total lead","A pays 100 units per year. B starts at 64 and increases by 50% each year. The annual amounts of B are 64, 96, 144. B first pays more in year three. Its totals are 64, 160, 304, so it also passes the cumulative amount of A in year three, by only 4 units."]);
ask("Which year has the first higher payment?","Plan A pays 22000 units in year one and adds 1500 each year. B starts at 20480 and rises by 12.5% each year. In which year is the annual amount of B first larger?",
  contract,start(2,1,0),3,"Compare the annual amounts in order. No totals are needed yet.",
  "A pays 22000, 23500, 25000 in the first three years. Multiplying by ~1.125~ gives B payments of 20480, 23040, 25920.",
  "B is behind in years one and two. In year three ~25920>25000~, so the answer is 3.");
ask("When is the earlier shortfall recovered?","A starts at 22000 units and adds 1500 each year. B starts at 20480 and increases by 12.5% each year. Give the first year when B leads in cumulative pay and then the size of its lead at that point.",
  contract,start(3,1,1),[4,1600],"Compare all payments received by the same closing date.",
  "A leads in each of the first two years. After three years A has ~22000+23500+25000=70500~, while B has ~20480+23040+25920=69440~.",
  "Year four adds 26500 to A and 29160 to B. The totals become 97000 and 98600. The first lead is in year 4 and is ~98600-97000=1600~.","ordered");
ask("Compare four-year totals","Plan A starts at 24000 units and adds 1200 annually. B starts at 22500 and grows by 10% annually. Calculate the total for B minus the total for A over the first four years.",
  contract,start(4,2,1),"1222.5","Use an arithmetic sum for A and a geometric sum for B. Keep the subtraction in the stated order.",
  "The fourth payment of A is ~24000+3(1200)=27600~. Its total is ~4(24000+27600)/2=103200~.",
  "B gives ~22500(1.1^4-1)/0.1=104422.5~. The difference is ~104422.5-103200=1222.5~ units.");
ask("One large final payment","A project receives 50 units in its first month and 15 more each month. A second project receives 40 units in month one and 50% more each month. How much larger is the second project's total over four months?",
  contract,start(4,4,0),35,"Check the individual receipts before comparing their sums.",
  "The first project receives ~50+65+80+95=290~. The second receives ~40+60+90+135=325~.",
  "The difference in totals is ~325-290=35~. Comparing only the fourth payments would give 40.");
ask("Identify what the graph measures","Plan A pays 27000 units in year one and adds 1000 each year. B starts at 25000 and rises by 8% annually. At the end of year four, which statement is true?",
  contract,start(4,5,0),"B pays more in year four, but A has paid more in total.","Read the same year twice, first as a single payment and then as a total.",
  "Year four gives ~30000~ for A and ~25000(1.08)^3=31492.8~ for B, so B pays more that year.",
  "The totals are ~4(27000+30000)/2=114000~ for A and ~25000(1.08^4-1)/0.08=112652.8~ for B. A is still ahead overall.",
  ["A leads on both measures.","B leads on both measures.","B pays more in year four, but A has paid more in total.","The two totals are equal."]);

section("Put deposits on a timeline",undefined,11,[11,12,14,15],
  "For a model account beginning at zero, let each deposit be P and let the growth multiplier per period be q. Measure the balance at time n. Deposits at times ~1,2,\\ldots,n~ earn ~n-1,\\ldots,0~ growth periods. Deposits at times ~0,1,\\ldots,n-1~ each earn one more. Assume growth is applied before any deposit at the closing instant, with no rounding along the way.",
  ["Count the powers from the end","Pay 40 at the end of each of two periods with multiplier ~1.25~. At time two the balance is ~40(1.25)+40=90~. For two start payments it is ~40(1.25)^2+40(1.25)=112.5~. Both timelines contain just two payments."]);
ask("The last contribution earns nothing yet","A model account starts empty and grows by 10% per period. Deposit 100 at the end of each of three periods. Find the balance just after the third deposit.",
  deposit,start(3,1,0),331,"Label the payments at times one, two and three. Count full periods to time three.",
  "The deposits earn two, one and zero periods of growth. Their final values are ~100(1.1)^2=121~, ~100(1.1)=110~ and 100.",
  "The balance is ~121+110+100=331~. The last payment has just arrived.");
ask("Move every payment earlier","An empty account receives 80 at the start of each of three periods. It grows by 25% each period. Find its value at the end of period three.",
  deposit,start(3,2,1),"381.25","Every payment earns at least one period. The first earns three.",
  "Deposits at times 0, 1 and 2 are worth ~80(1.25)^3~, ~80(1.25)^2~ and ~80(1.25)~ at time three.",
  "The total is ~156.25+125+100=381.25~. There is no payment at time three.");
ask("Separate the growth from the contributions","A model account receives 200 at each period end for four periods, with 5% growth per period. It starts at zero. Find the exact amount of growth alone by the fourth closing time.",
  deposit,start(4,3,0),"62.025","Sum the final values of the four payments and remove the amount deposited.",
  "The balance is ~200(1+1.05+1.05^2+1.05^3)=862.025~. The last contribution earns zero periods.",
  "The four payments total ~4(200)=800~. Growth alone is ~862.025-800=62.025~.");
ask("An unknown start payment","Two equal payments P enter an empty account at the start of successive periods. It grows by 2% each period. At the end of the second period it contains 1030.2. Find P.",
  deposit,start(2,4,1),500,"The powers of 1.02 are two and one at the valuation time.",
  "The equation is ~P(1.02^2+1.02)=1030.2~, giving ~2.0604P=1030.2~.",
  "Division gives ~P=500~. Check the final values ~520.2+510=1030.2~.");
ask("When the timing makes no difference","Six payments of 60 enter an empty account with zero growth. Select every true statement about its value at the end of period six.",
  deposit,start(6,5,0),"Both schedules give 360.|The growth multiplier is 1.","Check the ratio before using a formula that divides by the ratio minus one.",
  "A zero growth rate gives ~q=1~. Every payment retains its value whether it arrives at the start or the end of a period.",
  "Both totals equal ~6(60)=360~. The expression with denominator ~q-1~ would divide by zero, so use direct addition.",
  ["Both schedules give 360.","The growth multiplier is 0.","The growth multiplier is 1.","The start schedule gives 420."]);

section("Count each leg of a repeated journey",undefined,10,[16,17,18,20],
  "A ball falls from height h. Each rebound rises to a fixed fraction r of the preceding height, with ~0<r<1~. The first fall contributes h once. Each completed rebound adds an upward and a downward distance. A stop at the top of a rebound adds only its upward leg. The infinite model is an idealisation of repeated motion.",
  ["Name the impact first","Drop from 9 m with rebound fraction ~1/3~. The first impact follows 9 m of travel. The first rebound reaches 3 m and the second reaches 1 m. At the third impact, travel is ~9+2(3+1)=17~ m. At the preceding peak it was 16 m."]);
ask("At the third floor contact","A ball falls from 8 m. Each rebound reaches half the last height. How far in metres has it travelled on its third floor contact, counting the initial landing as the first?",
  path,start(2,1,0),20,"The third impact follows exactly two complete rebounds.",
  "The initial fall is 8 m. The first two rebounds rise to ~8/2=4~ m and ~4/2=2~ m.",
  "Each rebound has two legs. The total distance is ~8+2(4+2)=20~ m.");
ask("Stop at the highest point","A ball falls from 12 m and rebounds to two thirds of each previous height. Find the exact distance in metres travelled when it reaches the peak of its third rebound.",
  path,start(3,2,1),"380/9","The first two rebounds have been completed. The third downward leg has not started.",
  "The rebound heights are ~8,16/3,32/9~ metres. Count the initial 12 m and both directions for the first two heights.",
  "The distance is ~12+2(8+16/3)+32/9=(108+240+32)/9=380/9~ m.");
ask("All vertical travel","A ball drops 10 m and repeatedly rises to 60% of the preceding height. Find its limiting total vertical distance in metres.",
  path,start(4,3,0),40,"First find the sum of the rebound heights. Double only that sum.",
  "The rising heights start at 6 m and form a GP with ratio ~0.6~. Their sum is ~6/(1-0.6)=15~ m.",
  "The corresponding downward legs also contribute 15 m. The total is ~10+2(15)=40~ m.");
ask("Infer the rebound fraction","A ball dropped from 16 m travels a limiting vertical distance of 112 m. Each rebound height is the same fraction r of its previous height. Find r.",
  path,start(2,4,0),"3/4","Remove the initial drop. The remaining distance is twice the sum of all rebound heights.",
  "All rising heights sum to ~(112-16)/2=48~ m. Their first term is ~16r~, so ~16r/(1-r)=48~.",
  "Rearrange ~16r=48-48r~ to get ~r=48/64=3/4~. It lies between zero and one.");
ask("Less than a metre remains","An 8 m drop is followed by rebounds to half the preceding height. At which floor contact does the remaining total travel first fall below 1 m? Count the initial landing as contact one.",
  path,start(4,1,0),6,"After contact k the next rise has height ~8(1/2)^k~. Include all future downward legs.",
  "The remaining travel is ~2[8(1/2)^k]/(1-1/2)=32/2^k~. It halves after every contact.",
  "Contact five leaves exactly 1 m. Contact six leaves ~1/2~ m. The first strict success is contact 6, after five complete rebounds.");

section("Change one entry and link the models",undefined,15,[21,23,25,27],
  "Write three consecutive AP terms as ~a,a+d,a+2d~. Apply the requested change to just one entry. For the new ordered list ~p,q,z~, test ~q^2=pz~ and verify that the same multiplier works twice. Check any sign or convergence condition in the correct progression. The graph marks integer trials, so the algebra must justify the full solution set.",
  ["An adjustment to the last term","The AP ~3,3+d,3+2d~ becomes a GP when 3 is added to the last term. We need ~(3+d)^2=3(6+2d)~, giving ~d^2=9~. At ~d=3~ the new triple is ~3,6,12~. At ~d=-3~ it is ~3,0,0~. Both are valid."]);
ask("Two possible starting steps","An AP starts at 2. Adding 2 to its third term makes its first three entries a GP. Find every real value of the original difference d.",
  adjust,start(0,1,0),[-2,2],"Keep the first two AP terms fixed. Write the new third term before taking products.",
  "The new entries are ~2,2+d,4+2d~. The condition ~(2+d)^2=2(4+2d)~ reduces to ~d^2=4~.",
  "At ~d=2~ the entries ~2,4,8~ have ratio 2. At ~d=-2~ the entries ~2,0,0~ have ratio zero. Both work.");
ask("Impose an increasing original order","An increasing AP has first term 12. Increasing its third term by 3 makes the first three terms geometric. Give the original difference and then the new ratio.",
  adjust,start(-6,2,0),[6,"3/2"],"The increasing condition applies to the original difference.",
  "The equation ~(12+d)^2=12(15+2d)~ gives ~d^2=36~. Only ~d=6~ is positive.",
  "The new triple is ~12,18,27~. The common ratio is ~18/12=3/2~. The pair is ~6,3/2~.","ordered");
ask("Use convergence instead of increasing order","An AP begins at 12. Adding 3 to the third term gives the start of a convergent GP. Find the original difference and then the sum to infinity of the GP.",
  adjust,start(6,2,2),[-6,24],"The new ratio must have magnitude below one. Check both possible original steps.",
  "The equation ~(12+d)^2=12(15+2d)~ reduces to ~d^2=36~. At ~d=6~ the ratio is ~3/2~, so the series diverges.",
  "At ~d=-6~ the new entries are ~12,6,3~. Ratio ~1/2~ gives sum ~12/(1-1/2)=24~. Enter −6, 24.","ordered");
ask("Alter just the middle entry","An AP starts at 8. Reducing the second term by 1 changes the first three entries into a GP. Find every possible original common difference.",
  adjust,start(1,3,0),[-3,5],"Square the altered middle term. The third term still has its original value.",
  "We need ~(7+d)^2=8(8+2d)~, so ~d^2-2d-15=(d-5)(d+3)=0~.",
  "At 5 the new triple ~8,12,18~ has ratio ~3/2~. At −3 the triple ~8,4,2~ has ratio ~1/2~. Both values qualify.");
ask("Change the first entry","An AP starts at 6 with difference d. Adding 2 to its first term alone makes the first three terms a GP. Calculate every possible d.",
  adjust,start(0,4,0),[-2,6],"The original second and third terms do not change when the first entry is edited.",
  "The new ordered entries are ~8,6+d,6+2d~. The condition ~(6+d)^2=8(6+2d)~ becomes ~(d-6)(d+2)=0~.",
  "For ~d=6~ the new values ~8,12,18~ have ratio ~3/2~. For ~d=-2~ the values ~8,4,2~ have ratio ~1/2~.");
ask("An impossible adjustment","The first term of an AP is 5. How many real differences d allow the first three entries to form a GP after subtracting 1 from the third term?",
  adjust,start(0,5,0),0,"Expand both sides. Decide whether a real square can have the resulting value.",
  "The new entries are ~5,5+d,4+2d~. We need ~25+10d+d^2=20+10d~.",
  "This gives ~d^2=-5~, which has no real solution. The count is zero.");
ask("Compare a finite and an infinite total","A decreasing AP starts at 8. Reducing its second term by 1 makes the first three entries the start of a GP. Find the sum to infinity of the GP minus the sum of the first three original AP terms.",
  adjust,start(-3,3,0),1,"Recover the negative step, then compute the two totals in their own progressions.",
  "From ~(7+d)^2=8(8+2d)~ we obtain ~d=5~ or ~d=-3~. Decreasing order selects ~-3~. The original total is ~8+5+2=15~.",
  "The GP begins ~8,4,2~ and has sum ~8/(1-1/2)=16~. The requested difference is ~16-15=1~.");

section("Exit check",undefined,6,[28,29,30],
  "Mark the first event, the valuation time and the last included contribution. If changing a term, keep the original and revised lists separate. Verify that the final value answers the question in the stated units.",
  ["One extra period for each deposit","Two payments of 50 at period ends with 10% growth give ~50(1.1)+50=105~. Moving both to period starts gives ~105(1.1)=115.5~. The increase is 10.5 units."]);
ask("The value of an earlier start","An empty account grows by 10% per period. Three deposits of 100 are made either at the start of each period or at its end. At the end of period three, how much more does the start schedule give?",
  deposit,start(3,1,1),"33.1","Moving every payment back one time step gives every payment one extra factor.",
  "The end schedule gives ~100(1+1.1+1.1^2)=331~. The start schedule gives ~331(1.1)=364.1~.",
  "The difference is ~364.1-331=33.1~ units. The contributions themselves are equal.");
ask("A shorter trip to a peak","A ball falls through 6 m. It rebounds each time to 40% of its previous height. Find the total vertical travel in metres up to the top of the second rebound.",
  path,start(2,5,1),"11.76","Count one initial drop, one full rebound and one further rise.",
  "The first rebound height is ~6(0.4)=2.4~ m. The second is ~2.4(0.4)=0.96~ m.",
  "The travel is ~6+2(2.4)+0.96=11.76~ m. The last downward leg has not yet happened.");
ask("Select the valid linked model","An AP begins at 6. Increasing only its first term by 2 makes its first three entries the start of a convergent GP. Give the original difference and then the limiting sum.",
  adjust,start(6,4,2),[-2,16],"Solve the new middle-square equation and apply the magnitude condition to each ratio.",
  "The equation ~(6+d)^2=8(6+2d)~ gives ~d=6~ or ~-2~. The first gives ratio ~12/8=3/2~, which fails.",
  "At ~d=-2~ the new triple is ~8,4,2~. The sum is ~8/(1-1/2)=16~. The requested pair is −2, 16.","ordered");

export const p1SeriesModelsDeck=assemble(advancedLessons.find(l=>l.id==="p1SeriesModels")!,groups,cards,{model:plans,seed:start(2,1,0)},{
  hook:"Two models agree on the first two readings. Move one step forwards. What information would let you choose between their forecasts?",
  objective:"Choose a progression, count the correct time intervals and check each constraint in a linked model.",
  success:"I can justify a starting index, compare totals at the same time and explain exactly which contributions are included.",
  codes:"9709 P1 · 1.6 Series · Models and applications",
  homework:"Compare five end payments of 100 with five start payments of 100 at 10% growth per period, valued at the end of period five. A ball falls 14 m with rebound fraction ~1/2~. Find the total travel to the fourth impact and the limiting travel. An AP starts at 9. Find all differences for which adding 4 to the third term makes the first three terms geometric.",
  examples,notes:[
    ["Choose","Fixed changes give an AP. A fixed fractional change gives a GP."],
    ["Index","Year n follows ~n-1~ annual changes from year one. Time n follows n periods from time zero."],
    ["Value","Count the growth periods for each payment from its deposit time to the final time."],
    ["Travel","Include the initial fall once. Count the upward and downward legs separately."],
    ["Link","Retain both lists. Impose each restriction on the correct progression."]
  ]
});
