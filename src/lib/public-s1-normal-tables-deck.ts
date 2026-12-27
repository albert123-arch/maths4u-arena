import {advancedLessons} from "./public-advanced-lessons";
import type {S1NormalTablesModel} from "./public-s1-normal-tables-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1NormalTablesModel>();
const cell="s1CdfCell",mirror="s1ReflectArea",scale="s1ScaleArea",band="s1BandArea",tails="s1TailPair";
const start=(...v:number[])=>[...v,0];


section("Read a cumulative table",undefined,10,[1,2,4,5],
  "Sketch a bell curve centred on zero and shade from the left to z. For a standard normal variable Z the table gives ~\\Phi(z)=P(Z\\le z)~. Use the row for units and tenths, then the column for hundredths. In this lesson calculate with the four-place entries supplied. Keep all their digits.",
  ["One address for each boundary","At z = 1.24 use row 1.2 and column 0.04. In row 1.2 the entries under 0.03, 0.04 and 0.05 are 0.8907, 0.8925 and 0.8944. Thus the area to the left of 1.24 is approximately 0.8925."]);
ask("Find the right column","In row 1.3, columns 0.06, 0.07, 0.08 contain 0.9131, 0.9147, 0.9162 respectively. Use the table to find ~P(Z<1.37)~.",
  cell,start(13,6),.9147,"Separate the last digit of 1.37.",
  "Split 1.37 as 1.3 + 0.07. The required entry is the second of the three values.",
  "Its area is 0.9147. The probability at exactly 1.37 is zero, so a strict inequality uses the same entry.");
ask("A zero in the units place","A table uses hundredths across the top. Which row and column give ~\\Phi(0.14)~?",
  cell,start(1,0),"0.1 and 0.04","Read tenths down the page.",
  "The tenths digit is 1 and the hundredths digit is 4. Use ~0.14=0.1+0.04~.",
  "Choose row 0.1 and column 0.04. Row 1.4 would be ten times too far from zero.",
  ["1.4 and 0.00","0.1 and 0.04","0.4 and 0.01","0.0 and 0.04"]);
ask("Rebuild the input","The entry 0.9564 is in row 1.7 and column 0.01. Give the corresponding z-score.",
  cell,start(17,0),1.71,"Add the two headings, leaving the probability alone.",
  "Row 1.7 establishes the first two digits. Column 0.01 adds one hundredth.",
  "The boundary is ~1.7+0.01=1.71~. The number 0.9564 is the area on its left.");
ask("Choose the correct sketch","A lookup gives ~\\Phi(0.52)=0.6985~. Select all features of a sketch showing this entry for a standard normal variable.",
  cell,start(5,2),"Peak at zero|Shade left of 0.52|More than half shaded","Mark the centre before deciding how much is shaded.",
  "A standard normal curve has its peak at zero. Mark 0.52 to its right and shade from the far left up to that mark.",
  "The area 0.6985 exceeds one half. The vertical height at the boundary is not the probability.",
  ["Peak at zero","Shade left of 0.52","Shade right of 0.52","More than half shaded","Peak at 0.52"]);
ask("An extra hundredth","Use ~\\Phi(1.16)=0.8770~ and ~\\Phi(1.17)=0.8790~. By how much does the left area grow as the cut moves from 1.16 to 1.17? Give four decimal places.",
  cell,start(11,6),"0.0020","Only the narrow strip between the marks is new.",
  "The larger left region contains all the original shading. Remove the old left area from the new one.",
  "The extra area is ~0.8790-0.8770=0.0020~. A horizontal move of 0.01 does not add 0.01 of probability.","precision");

section("Reflect or take a complement",undefined,10,[6,7,9,10],
  "For a negative cut, reflect both the boundary and its shading across zero. For the other side of a fixed boundary, subtract the shaded area from 1. Try Reflect and Switch side in the lab. Predict which operation changes the area.",
  ["Two routes to a small area","To find ~P(Z<-0.67)~, reflect to ~P(Z>0.67)~. With ~\\Phi(0.67)=0.7486~, the right area is ~1-0.7486=0.2514~. The original left tail has this same area."]);
ask("Small right tail","Use ~\\Phi(1.45)=0.9265~. What is the table estimate of ~P(Z>1.45)~?",
  mirror,start(14,5,3),.0735,"Check that the area should be less than 0.5.",
  "The entry 0.9265 covers everything to the left of 1.45. The two sides have total area 1.",
  "The right tail has area ~1-0.9265=0.0735~.");
ask("A negative left boundary","Given ~\\Phi(0.82)=0.7939~, use the table to find ~P(Z\\le-0.82)~.",
  mirror,start(8,2,1),.2061,"Reflect to the far side of +0.82.",
  "Reflection gives ~P(Z\\le-0.82)=P(Z\\ge0.82)~. We need the side opposite the table entry.",
  "The probability is approximately ~1-0.7939=0.2061~.");
ask("Right of a negative number","Use ~\\Phi(1.04)=0.8508~. Find ~P(Z>-1.04)~ from this entry.",
  mirror,start(10,4,3),.8508,"The shaded region includes the centre and the whole positive half.",
  "After reflecting, the area to the right of −1.04 lies to the left of +1.04.",
  "Read the given value directly, ~P(Z<1.04)\\approx0.8508~. Subtracting again would give the small tail.");
ask("Match the regions","Select all expressions equal to ~P(Z<-1.32)~.",
  mirror,start(13,2,0),"~P(Z>1.32)~|~1-\\Phi(1.32)~|~\\Phi(-1.32)~","Start with a small left tail.",
  "The left area is ~\\Phi(-1.32)~. Reflecting the entire shaded region gives ~P(Z>1.32)~.",
  "Subtracting the positive left area from 1 gives ~1-\\Phi(1.32)~. Both remaining choices describe large areas.",
  ["~P(Z>1.32)~","~\\Phi(1.32)~","~1-\\Phi(1.32)~","~P(Z>-1.32)~","~\\Phi(-1.32)~"]);
ask("How much lies just below zero?","Use ~\\Phi(0.38)=0.6480~ to estimate ~P(-0.38<Z<0)~. Give four decimal places.",
  mirror,start(3,8,0),"0.1480","The region reflected to the right starts at the centre.",
  "Symmetry maps this strip to ~0<Z<0.38~. The table entry includes the entire left half as well.",
  "Subtract that half to leave ~0.6480-0.5000=0.1480~.","precision");
ask("Audit a proposed answer","A student says ~P(Z\\ge-1.96)=0.0250~ because ~\\Phi(1.96)=0.9750~. Give the corrected table answer to four decimal places.",
  mirror,start(19,6,0),"0.9750","Test the claim against a sketch containing zero.",
  "The proposed 0.0250 is the area to the left of −1.96. We require everything from −1.96 to the right.",
  "Reflection gives ~P(Z\\le1.96)\\approx0.9750~. Including the boundary makes no difference.","precision");

section("Label both measurement scales",undefined,11,[12,13,14,16],
  "Write ~X\\sim N(\\mu,\\sigma^2)~. Mark the mean below the peak and the cut on the original scale. Write ~Z=(X-\\mu)/\\sigma~ and show the numerical substitution. Put zero under the mean on the z-scale. The order of the cuts stays the same because the standard deviation is positive.",
  ["Two different rulers","A length L in mm has distribution ~N(70,36)~. Then ~Z=(L-70)/6~. At 77.2 mm, ~z=(77.2-70)/6=1.2~. Given ~\\Phi(1.2)=0.8849~, the probability of exceeding 77.2 mm is about ~1-0.8849=0.1151~."]);
ask("What goes below the line?","A reading has distribution ~X\\sim N(48,25)~. On a standard normal sketch where should the cut at 41 appear? Give z.",
  scale,start(0,1,0),-1.4,"Take the positive square root of the variance.",
  "Here ~\\sigma=\\sqrt{25}=5~. Use ~Z=(X-48)/5~.",
  "The cut is at ~z=(41-48)/5=-1.4~, to the left of zero.");
ask("A high temperature","A process temperature T in °C follows ~N(82,100)~. Estimate ~P(T>95)~ using ~\\Phi(1.3)=0.9032~.",
  scale,start(13,2,0),.0968,"On the sketch shade beyond 95.",
  "Use ~Z=(T-82)/10~ because the standard deviation is 10. Then ~z=(95-82)/10=1.3~.",
  "The required region is ~Z>1.3~. Its area is approximately ~1-0.9032=0.0968~.");
ask("Below the fill line","Volume V in ml has distribution ~N(120,16)~. Estimate the fraction below 116.8 ml using ~\\Phi(0.8)=0.7881~.",
  scale,start(-8,3,1),.2119,"The fill line is below the mean.",
  "Write ~Z=(V-120)/4~. The line gives ~z=(116.8-120)/4=-0.8~.",
  "Use ~P(Z<-0.8)=1-\\Phi(0.8)~. The estimated fraction is ~1-0.7881=0.2119~.");
ask("A wide region","A pulse lasts T seconds, with ~T\\sim N(30,4)~. Use ~\\Phi(1.6)=0.9452~ to estimate the probability that it lasts at least 26.8 seconds.",
  scale,start(-16,4,0),.9452,"Choose the side containing the mean.",
  "Use ~Z=(T-30)/2~. At the cut ~z=(26.8-30)/2=-1.6~.",
  "Reflect ~Z\\ge-1.6~ to ~Z\\le1.6~. The table gives 0.9452.");
ask("Move the scale, keep the area","A standard normal cut of 1.5 marks the upper tail of a score ~S\\sim N(65,64)~. What original score marks this tail?",
  scale,start(5,5,1),77,"Move one and a half standard deviations above 65.",
  "The standard deviation is 8, so ~Z=(S-65)/8~. Solve ~(s-65)/8=1.5~.",
  "This gives ~s=65+8(1.5)=77~. The cut lies on the high side of 65.");

section("Isolate a strip",undefined,12,[17,19,21],
  "Shade only between the two cuts. The region below the upper boundary includes the region below the lower one. Hence ~P(a<Z<b)=\\Phi(b)-\\Phi(a)~ for a < b. In the lab slide one boundary past the other. The sketch always puts the smaller cut first.",
  ["Both cuts above the mean","Given ~\\Phi(0.4)=0.6554~ and ~\\Phi(1.7)=0.9554~, the band ~0.4<Z<1.7~ has estimated area ~0.9554-0.6554=0.3000~. Both marks are to the right of zero, so the area must be below one half."]);
ask("Across the centre","Estimate ~P(-0.6<Z<1.2)~ from ~\\Phi(0.6)=0.7257~ and ~\\Phi(1.2)=0.8849~.",
  band,start(-6,12),.6106,"Convert the lower boundary to a left area first.",
  "The left area at −0.6 is ~1-0.7257=0.2743~. The area up to +1.2 is 0.8849.",
  "Remove the smaller region to obtain ~0.8849-0.2743=0.6106~.");
ask("Both marks on the left","Find the table estimate of ~P(-1.8<Z<-0.5)~ using ~\\Phi(0.5)=0.6915~ and ~\\Phi(1.8)=0.9641~.",
  band,start(-18,-5),.2726,"Reflect the whole strip and reorder its ends.",
  "After reflection the event has the same area as ~0.5<Z<1.8~.",
  "Subtract the corresponding left areas, ~0.9641-0.6915=0.2726~.");
ask("A useful range of widths","A width W in mm follows ~N(48,25)~. Estimate ~P(44<W<55)~ from ~\\Phi(0.8)=0.7881~ and ~\\Phi(1.4)=0.9192~.",
  band,start(-8,14),.7073,"Mark 48 inside the strip, then transform each width.",
  "Use ~Z=(W-48)/5~. The two cuts are ~(44-48)/5=-0.8~ and ~(55-48)/5=1.4~.",
  "Calculate ~\\Phi(1.4)-\\Phi(-0.8)~. This is approximately ~0.9192-(1-0.7881)=0.7073~.");
ask("Compare mirrored strips","Choose every interval with the same probability as ~0.3<Z<1.1~.",
  band,start(3,11),"~{-1.1}<Z<{-0.3}~|~0.3\\le Z\\le1.1~","Reflect in zero or change only endpoint inclusion.",
  "Symmetry gives ~-1.1<Z<-0.3~. Each individual point has probability zero, so inclusive endpoints give the same area too.",
  "Moving the strip to 1.1 through 1.9 moves it farther from the peak. A strip from −0.3 to 1.1 adds positive area.",
  ["~{-1.1}<Z<{-0.3}~","~1.1<Z<1.9~","~0.3\\le Z\\le1.1~","~{-0.3}<Z<1.1~"]);
ask("A late arrival window","Arrival time A, measured in minutes after noon, has distribution ~N(30,4)~. Estimate ~P(31<A<32.4)~ using ~\\Phi(0.5)=0.6915~ and ~\\Phi(1.2)=0.8849~.",
  band,start(5,12),.1934,"Both times are later than the mean.",
  "Use ~Z=(A-30)/2~. At the endpoints, ~(31-30)/2=0.5~ and ~(32.4-30)/2=1.2~.",
  "Both marks lie above zero. The estimate is ~0.8849-0.6915=0.1934~.");
ask("Two limits meet","A continuous normal reading is accepted if it is at least 64 and at most 64. What is its probability of acceptance?",
  band,start(7,7),0,"Measure the width of the shaded band.",
  "Both inequalities hold only when the reading is exactly 64. There is a single vertical line and no strip of positive width.",
  "The two cumulative areas cancel. Even at the peak the probability of one exact value is 0.");

section("Check both tails",undefined,10,[23,25,27],
  "Shade the two pieces outside a tolerance band. Add the left tail to the complement of the upper table entry. You may double one tail only for equal distances from the mean. Decide from the sketch whether the two pieces should have the same size.",
  ["An unequal tolerance","Use ~\\Phi(0.7)=0.7580~ and ~\\Phi(1.5)=0.9332~. Below −0.7 the area is about 0.2420. Above 1.5 it is about 0.0668. Together these tails have probability about 0.3088. Doubling either one would give a different result."]);
ask("Two equal tails","Estimate the probability that Z is more than 1.6 units from zero. Use ~\\Phi(1.6)=0.9452~.",
  tails,start(-16,10),.1096,"Express the distance as one left and one right inequality.",
  "The event is ~Z<-1.6~ or ~Z>1.6~. Each tail has area about ~1-0.9452=0.0548~.",
  "These events cannot overlap. Add their probabilities to get ~2(0.0548)=0.1096~.");
ask("Keep the centre","Use ~\\Phi(0.9)=0.8159~ to estimate ~P(-0.9\\le Z\\le0.9)~.",
  tails,start(-9,9),.6318,"Remove both end pieces from 1.",
  "Each outer piece is about ~1-0.8159=0.1841~. Together the tails cover 0.3682.",
  "The central area is about ~1-0.3682=0.6318~.");
ask("Reject at either end","A thickness H in micrometres follows ~N(82,100)~. Reject items below 70 or above 100. Estimate the rejection probability using ~\\Phi(1.2)=0.8849~ and ~\\Phi(1.8)=0.9641~.",
  tails,start(-12,18),.151,"The distances from 82 are different.",
  "Use ~Z=(H-82)/10~. The cuts are ~(70-82)/10=-1.2~ and ~(100-82)/10=1.8~.",
  "The two tails give ~(1-0.8849)+(1-0.9641)=0.1510~. Do not double the smaller one.");
ask("Equal distances on which scale?","For ~X\\sim N(65,64)~ which pair of limits leaves equal probabilities below the smaller limit and above the larger one?",
  tails,start(-15,10),"53 and 77","The mean must be the midpoint of the limits.",
  "For equal tails the cuts on the scale ~Z=(X-65)/8~ must be opposites. This requires the limits to sum to 130.",
  "Only 53 and 77 do so. The scores are ~(53-65)/8=-1.5~ and ~(77-65)/8=1.5~.",
  ["51 and 77","53 and 77","53 and 81","57 and 75"]);
ask("How much does a change save?","A lower cut stays at −1.2. The upper cut moves from 1.0 to 1.4. Use ~\\Phi(1.0)=0.8413~ and ~\\Phi(1.4)=0.9192~. By how much does the probability outside the limits decrease?",
  tails,start(-12,10),.0779,"Only the right tail changes.",
  "The old right tail is ~1-0.8413=0.1587~. The new one is ~1-0.9192=0.0808~.",
  "Subtract to obtain ~0.1587-0.0808=0.0779~. The unchanged left tail cancels.");

section("Exit check",undefined,7,[28,29,30],
  "Sketch, label, standardise and read. Before calculating, estimate the scale of the answer. Afterwards test whether the number agrees with the shading and check that a variance was converted to a standard deviation.",
  ["Detect a reversed tail","Given ~\\Phi(1.1)=0.8643~, a proposed value of 0.8643 for ~P(Z>1.1)~ cannot fit the small right tail. Use the complement to obtain ~1-0.8643=0.1357~."]);
ask("Exit · use a table backwards in sign","Row 2.0, columns 0.00 and 0.05 give 0.9772 and 0.9798. Estimate ~P(Z<-2.05)~.",
  mirror,start(20,0,0),.0202,"Use the entry for the positive magnitude.",
  "For 2.05 take row 2.0 and column 0.05, giving 0.9798 on the left.",
  "Reflect the negative left tail to the positive right tail. The required probability is about ~1-0.9798=0.0202~.");
ask("Exit · a narrow strip above average","A distance D in metres has distribution ~N(120,16)~. Use ~\\Phi(0.3)=0.6179~ and ~\\Phi(1.1)=0.8643~ to estimate ~P(121.2<D<124.4)~.",
  band,start(3,11),.2464,"First calculate the standard deviation in metres.",
  "Write ~Z=(D-120)/4~. At the cuts, ~(121.2-120)/4=0.3~ and ~(124.4-120)/4=1.1~.",
  "Subtract the two left areas. The estimate is ~0.8643-0.6179=0.2464~.");
ask("Exit · outside the calibration band","A sensor has reading ~R\\sim N(30,4)~. Find the table probability of a reading outside 28 to 33. Use ~\\Phi(1)=0.8413~ and ~\\Phi(1.5)=0.9332~.",
  tails,start(-10,15),.2255,"One limit is closer to the mean. Shade both tails before adding.",
  "Use ~Z=(R-30)/2~. The lower limit gives ~(28-30)/2=-1~ and the upper gives ~(33-30)/2=1.5~.",
  "Below 28 the estimate is 0.1587 and above 33 it is 0.0668. The combined estimate is ~0.1587+0.0668=0.2255~.");

export const s1NormalTablesDeck=assemble(advancedLessons.find(l=>l.id==="s1NormalTables")!,groups,cards,{model:cell,seed:start(12,4)},{
  hook:"A table has no row for −1.37. How can a positive entry tell us the size of either tail at this negative cut?",
  objective:"Read standard normal tables, show each standardisation and turn a shaded sketch into a probability.",
  success:"I can distinguish reflection from a complement, use the standard deviation on a second scale and combine unequal tails.",
  codes:"9709 S1 · 5.5 The normal distribution · Tables and sketches",
  homework:"Let ~X\\sim N(50,25)~. Use ~\\Phi(0.4)=0.6554~, ~\\Phi(1.3)=0.9032~ and ~\\Phi(2)=0.9772~. Sketch and estimate the probability of each event. X is below 43.5. X lies between 52 and 60. X lies outside the interval 43.5 to 52. Label both scales.",
  examples,notes:[
    ["Normal model","Use a smooth symmetric curve for a continuous measurement clustered around its mean. A sketch must show the scale, centre, limits and required region."],
    ["Row and column","Add the headings for z. The entry is the cumulative probability to its left."],
    ["Original units","Write ~Z=(X-\\mu)/\\sigma~ and substitute every boundary. Take the positive square root of the variance."],
    ["Left or right","Reflection changes the sign and reverses the inequality. The two sides at a single boundary sum to one."],
    ["Inside or outside","Subtract cumulative areas for a strip. For two separate tails add their areas, checking symmetry first."]
  ]
});
