import {advancedLessons} from "./public-advanced-lessons";
import type {S1HistogramsModel} from "./public-s1-histograms-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1HistogramsModel>();
const round="s1RoundClass",stretch="s1StretchBar",scale="s1PaperBar",cut="s1AreaCut",mean="s1GroupMean";
const start=(...v:number[])=>[...v,0];


section("Find the true class boundaries",undefined,9,[1,2,4],
  "A recorded limit may represent a whole interval of true values. Move out by half the recording step at each end of an inclusive class. Here halfway values round up. A continuous class already written with inequalities uses its stated boundaries directly.",
  ["Loads recorded to 0.2 kg","A class runs from 6.0 to 7.8 kg inclusive on the display. Half a step is 0.1 kg, so the true mass satisfies ~5.9\\le m<7.9~. Its width is ~7.9-5.9=2~ kg. The next displayed value 8.0 starts at the same boundary, 7.9 kg."]);
ask("Whole seconds","A stopwatch records to the nearest second. A class includes readings from 10 to 15 seconds. Give the lower and upper boundaries in seconds, in that order.",
  round,start(1,1,6),[9.5,15.5],"Use half a second at each outer edge.",
  "The smallest reading 10 includes true times from 9.5 s. The largest reading 15 continues up to 15.5 s.",
  "Thus ~9.5\\le t<15.5~. The boundary 15.5 s belongs to the next class.","ordered");
ask("Tenths of a millimetre","A gauge rounds to the nearest 0.1 mm. The display class is 10.0 through 10.7 mm. Give the two boundaries and then the width, in millimetres.",
  round,start(17,2,8),[9.95,10.75,.8],"A half step is 0.05 mm.",
  "Subtract 0.05 from 10.0 and add 0.05 to 10.7. The boundaries are 9.95 and 10.75 mm.",
  "Subtract the boundaries to get ~10.75-9.95=0.80~ mm. There are eight recorded values.","ordered");
ask("A halfway case","An instrument rounds to the nearest 0.5 kg and sends ties upwards. A group includes displayed masses 10.0, 10.5, 11.0, 11.5 kg. Which true masses belong to the group?",
  round,start(9,3,4),"9.75 kg|11.74 kg","Find both boundaries before deciding whether to include equality.",
  "Half a step is 0.25 kg, giving ~9.75\\le m<11.75~.",
  "The lower boundary rounds to 10.0 and 11.74 rounds to 11.5. The upper boundary 11.75 rounds to 12.0.",
  ["9.74 kg","9.75 kg","11.74 kg","11.75 kg"]);
ask("No adjustment needed","A continuous time class is defined by ~6.5\\le t<13.5~ seconds. Find its width in seconds.",
  round,start(13,1,7),7,"Decide whether the figures are limits on readings or on true times.",
  "The inequalities already specify the true class boundaries. Use them directly.",
  "The width is ~13.5-6.5=7~ seconds.");
ask("Join neighbouring groups","Temperatures are recorded to the nearest 2 degrees. The first group ends with a reading of 18 and the next begins at 20. Find the common true boundary in degrees.",
  round,start(8,1,5),19,"Find the halfway point between adjacent recorded values.",
  "The rounding step is 2, so one half step is 1 degree.",
  "Both ~18+1~ and ~20-1~ give 19. With ties rounded upwards, exactly 19 goes into the second group.");

section("Let area carry the frequency",undefined,11,[6,7,9,10],
  "Mark the class boundaries along a continuous horizontal scale. Draw touching rectangles. A frequency density axis uses ~d=f/w~, where f is the frequency and w the class width. The area in axis units is ~wd=f~. Compare densities for concentration and areas for counts.",
  ["A longer interval, a lower bar","There are 15 deliveries from 0 to under 3 minutes and 21 from 3 to under 10. The widths are 3 and 7. The heights are ~15/3=5~ and ~21/7=3~ per minute. The shorter bar represents six more deliveries."]);
ask("Compute two heights","In a histogram of loading times, 16 readings lie in ~0\\le t<4~ and 18 in ~4\\le t<10~ seconds. Give their frequency densities in that order.",
  stretch,start(6,2,10),[4,3],"Divide by each interval's own width.",
  "The first width is 4 s and the density is ~16/4=4~ per second.",
  "The next width is ~10-4=6~ s. Its density is ~18/6=3~ per second.","ordered");
ask("Tallest or most frequent?","Bar A has width 4 and density 5. Bar B has width 9 and density 3. Select every correct statement.",
  stretch,start(9,3,12),"A is taller.|B contains seven more observations.","Check the two products of height and width.",
  "A is taller because its density 5 exceeds 3. Its frequency is ~4(5)=20~.",
  "B has frequency ~9(3)=27~, which exceeds 20 by seven. Bar height measures concentration per unit.",
  ["A is taller.","A contains more observations.","B contains seven more observations.","The two areas are equal."]);
ask("Find a missing boundary","A bar begins at 12 minutes, has density 2.5 per minute and contains 20 observations. Find its upper boundary in minutes.",
  stretch,start(8,2,12),20,"Divide the area by the height to find the width.",
  "The width is ~20/2.5=8~ minutes.",
  "Add the width to the lower boundary to obtain ~12+8=20~ minutes.");
ask("Redistribute the width","A class width increases from 4 to 10 units while its frequency stays at 20. Give the new density and the factor by which the old density is multiplied.",
  stretch,start(10,2,12),[2,.4],"Hold the area fixed and compare new height with old height.",
  "The old density is ~20/4=5~. The new density is ~20/10=2~.",
  "The multiplier is ~2/5=0.4~. A wider rectangle must have a smaller height for the same frequency.","ordered");
ask("Recover the last bar","A sample of 60 times has three adjacent classes of widths 4, 6 and 10 s. The first two densities are 4 and 3 per second. Find the missing frequency and then the missing density.",
  stretch,start(6,2,10),[26,2.6],"Subtract two known areas from the total.",
  "The known frequencies are ~4(4)=16~ and ~6(3)=18~. Together they account for 34.",
  "The last frequency is ~60-34=26~. Divide by width 10 to obtain 2.6 per second.","ordered");

section("Decode scales on paper",undefined,10,[11,12,14],
  "Separate centimetres on the page from units on each axis. Convert a printed width using the horizontal scale. Convert a printed height using the density scale. Their product gives the frequency. Alternatively, use a known frequency to calibrate one square centimetre of area.",
  ["A drawing scale","On paper, 1 cm horizontally is 3 seconds and 1 cm vertically is 2 density units. A bar 4 cm wide and 2.5 cm high has class width 12 s and density 5 per second. It represents ~12(5)=60~ readings."]);
ask("Convert both dimensions","Each horizontal centimetre means 2 s and each vertical centimetre means 3 density units. A bar is 4 cm wide and 3 cm high. Give its width in seconds, density per second and frequency in order.",
  scale,start(3,3,4),[8,9,72],"Read one axis at a time.",
  "The class width is ~4(2)=8~ s and the frequency density is ~3(3)=9~ per second.",
  "The frequency is the product ~8(9)=72~.","ordered");
ask("Find the printed height","A class is 10 s wide and contains 80 observations. One vertical centimetre represents 2 density units. Find the height of its bar in centimetres.",
  scale,start(4,2,5),4,"First find the density, then convert it to centimetres.",
  "Frequency density is ~80/10=8~ per second.",
  "At two density units per centimetre, the printed height is ~8/2=4~ cm.");
ask("One known area","A bar measuring 6 square centimetres represents 42 observations. The same histogram has a second bar of area 11 square centimetres. Find the second frequency.",
  scale,start(3,1,2),77,"The number of observations per square centimetre is constant.",
  "The calibration is ~42/6=7~ observations per square centimetre.",
  "Multiply by 11 to obtain ~7(11)=77~ observations.");
ask("A lost vertical label","A bar 5 cm wide and 4 cm high represents 120 observations. Each horizontal centimetre means 2 seconds. How many density units does one vertical centimetre represent?",
  scale,start(4,3,5),3,"The axis width is 10 seconds.",
  "The density needed for frequency 120 is ~120/10=12~ per second.",
  "The printed height is 4 cm, so the scale is ~12/4=3~ density units per centimetre.");
ask("Resize the page","A histogram is enlarged so every printed length doubles. The axis labels and data stay the same. By what factor does the printed area of a bar change, and by what factor does its represented frequency change?",
  scale,start(6,1,6),[4,1],"Distinguish physical area from area measured in axis units.",
  "Doubling each dimension multiplies printed area by ~2\\times2=4~.",
  "Each centimetre now represents half as much on either axis. The class width and density in data units are unchanged, so the frequency factor is 1.","ordered");

section("Shade and estimate a count",undefined,11,[16,17,19,20],
  "A cut at a class boundary gives an exact total from the frequencies. For a cut inside a bar, an estimate uses the fraction of its width included. State the assumption that observations are spread uniformly within the class. Keep a count separate from a proportion.",
  ["An afternoon delay","There are 9 delays below 5 minutes and 28 from 5 to under 12. To estimate the count below 8, use 3 of the 7 minutes in the second class. Assuming uniform spread, the estimate is ~9+(3/7)28=21~. Without that assumption the total could be anywhere from 9 to 37."]);
ask("A cut at a boundary","A histogram uses boundaries 0, 4, 10, 16, 24 seconds and successive frequencies 12, 24, 12, 8. Each lower boundary belongs to its class. How many times are below 10 seconds?",
  cut,start(10,1,0),36,"The cut includes two complete bars.",
  "All 12 times from 0 to under 4 and all 24 from 4 to under 10 qualify.",
  "The total is ~12+24=36~. No within-class estimate is needed.");
ask("A cut inside a bar","There are 12 observations below 4 s, then 24 in ~4\\le t<10~. Estimate how many are below 7 s, assuming uniform spread within the class.",
  cut,start(7,1,0),24,"Use the first three seconds of a six-second class.",
  "The fraction of the second width used is ~(7-4)/(10-4)=1/2~.",
  "Add half the second frequency to the first, giving ~12+12=24~ observations.");
ask("Use two partial bars","The class boundaries in seconds are 0, 4, 10, 16, 24 and frequencies are 12, 24, 12, 8. Estimate the count with ~2\\le t<13~ under a uniform within-class model.",
  cut,start(13,1,0),36,"Include a half bar, a whole bar and a half bar.",
  "From 2 to 4 use ~12(2/4)=6~. From 4 to 10 include all 24.",
  "From 10 to 13 use ~12(3/6)=6~. The estimated count is ~6+24+6=36~.");
ask("A right-hand proportion","Times have boundaries 0, 4, 10, 16, 24 and frequencies 8, 12, 30, 16. Estimate the proportion at least 13 s. Assume uniform spread within each class.",
  cut,start(13,2,1),"31/66","Include the entire final bar and part of the previous one.",
  "From 13 to 16 take half of 30. Add all 16 from the last class to estimate 31.",
  "The sample size is ~8+12+30+16=66~. Divide to get ~31/66~.");
ask("What is certain?","A histogram has 24 observations below 4 s and 18 from 4 to under 10 s. Without a within-class assumption, give the smallest and largest possible counts below 6 s.",
  cut,start(6,3,0),[24,42],"All or none of the second group could lie below the cut.",
  "All of the first 24 must qualify. All 18 in the next class could be at least 6 s, giving a minimum of 24.",
  "They could instead all lie below 6 s, giving a maximum of ~24+18=42~.","ordered");

section("Use midpoints and test the loss of detail",undefined,11,[21,22,24,26],
  "A class midpoint m stands in for every value in the class. The estimated mean is ~\\sum fm/\\sum f~. The descriptive variance estimate is ~\\sum fm^2/\\sum f-\\bar x^2~ using that same estimated mean. For the standard deviation take the square root. Check the model by moving the hidden observations inside their classes.",
  ["Two speed bands","Three speeds in the interval 0 to under 4 and five from 4 to under 8 have midpoints 2 and 6. Estimate the mean by ~(3(2)+5(6))/8=4.5~. The estimated mean square is ~(3(4)+5(36))/8=24~. Subtract ~4.5^2~ to get variance 3.75."]);
ask("Two unequal classes","The intervals ~0\\le t<4~ and ~4\\le t<10~ have frequencies 6 and 14. Estimate the mean time in seconds from the midpoints.",
  mean,start(5,1,0),5.5,"The second midpoint is 7, not its width 6.",
  "Use midpoints 2 and 7. The estimated total is ~6(2)+14(7)=110~ s.",
  "Divide by the 20 observations to estimate ~110/20=5.5~ s.");
ask("Recover the midpoint total","A set of times in seconds has boundaries 0, 4, 10, 16, 24 with frequencies 12, 24, 12, 8. Find the midpoint estimate for the total and then for the mean. Give the mean as a fraction.",
  mean,start(5,1,0),[508,"127/14"],"Assign the four midpoints 2, 7, 13 and 20.",
  "The estimated total is ~12(2)+24(7)+12(13)+8(20)=508~ s.",
  "There are 56 observations. Divide to obtain ~508/56=127/14~ s.","ordered");
ask("A correction within a class","A sample contains 40 readings. One recorded value is corrected from 11 to 15, both in the same class from 10 to under 16. Give the change in the exact mean and then the change in the midpoint mean.",
  mean,start(8,3,0),[.1,0],"Compare the change in the raw sum with any change in frequency.",
  "The exact total increases by 4, so the exact mean increases by ~4/40=0.1~.",
  "The frequency of each class is unchanged. The midpoint total and midpoint mean therefore change by 0.","ordered");
ask("A variance estimate","Classes with midpoints 2, 6, 10 have frequencies 4, 8, 4. Give the estimated mean and then the estimated descriptive variance.",
  mean,start(5,2,1),[6,8],"Use the squared distances of the midpoints from the mean.",
  "There are 16 observations. The estimated mean is ~(8+48+40)/16=6~.",
  "The outer midpoints differ from 6 by 4. The estimated variance is ~(4(16)+8(0)+4(16))/16=8~.","ordered");
ask("Standard deviation from grouped totals","A grouped sample has ~\\sum f=25~, ~\\sum fm=250~ and ~\\sum fm^2=2725~. Estimate the descriptive standard deviation.",
  mean,start(3,1,1),3,"The mean square and the square of the mean differ.",
  "The estimated mean is 10 and the estimated mean square is ~2725/25=109~.",
  "Subtract 100 to get variance 9. Take the positive square root to get standard deviation 3.");
ask("Test a claim about recovery","Two samples give the same histogram with the same classes and the same calibrated density axis. Which of these must agree?",
  mean,start(9,2,1),"Number of observations|Midpoint estimate of the mean|Midpoint estimate of the standard deviation","Separate the information in each rectangle from the values hidden inside it.",
  "Equal bars give the same area and frequency in each class. The sample size and all midpoint totals agree.",
  "The estimated mean and SD are therefore the same. Actual values can move within their own classes, changing the exact mean.",
  ["Number of observations","Exact raw mean","Midpoint estimate of the mean","Midpoint estimate of the standard deviation"]);
ask("How far could the mean move?","All classes have width 6 s and include their lower endpoint. Find the greatest possible amount by which the midpoint mean can exceed the true mean in seconds.",
  mean,start(1,3,0),3,"Place every value as far below its own midpoint as possible.",
  "Each observation can be at most 3 seconds below its class midpoint. The average shortfall is at most 3 seconds.",
  "Putting each observation at its included lower boundary attains that shortfall. The maximum is 3 s.");

section("Exit check",undefined,8,[28,29,30],
  "Check the measurement step before finding widths. Label the axes and compare areas. Justify any estimate that divides a class or replaces raw observations by midpoints.",
  ["An area check","A bar covering 8 to under 18 minutes has density 1.8 per minute. Its area gives 18 cases. With uniform spread, the part above 13 minutes accounts for half of the width and an estimated nine cases."]);
ask("From rounded scores to density","Recorded lengths 24 through 33 mm inclusive, measured to the nearest millimetre, occur 35 times. Give the true lower boundary, true upper boundary and density per millimetre in order.",
  round,start(21,1,10),[23.5,33.5,3.5],"Include half a millimetre at each edge.",
  "The true class is ~23.5\\le x<33.5~ mm. Its width is 10 mm.",
  "Divide frequency by width to obtain ~35/10=3.5~ per millimetre.","ordered");
ask("Read the cut on paper","One printed centimetre means 2 seconds horizontally and 2 density units vertically. A bar from 8 to under 18 s is 3 cm high. Assuming uniform spread, estimate how many observations in this bar are at least 14 s.",
  scale,start(3,2,5),24,"Convert the height and use only the width above the cut.",
  "The density is ~3(2)=6~ per second. The part used has width ~18-14=4~ seconds.",
  "Its area gives ~4(6)=24~ observations. The whole bar would contain 60.");
ask("Two answers from one histogram","Bars on ~0\\le t<4~, ~4\\le t<10~ and ~10\\le t<16~ have densities 3, 2 and 1 per second. Find the sample size, the estimated count below 7 s with uniform spread, and the midpoint estimate of the mean in seconds, in order.",
  cut,start(7,1,0),[30,18,6.2],"Calculate all three frequencies before using the cut or the midpoints.",
  "The areas give 12, 12 and 6 observations, a total of 30. Below 7 s take all 12 and half the next 12, estimating 18.",
  "Use midpoints 2, 7 and 13. The mean estimate is ~(24+84+78)/30=6.2~ s.","ordered");

export const s1HistogramsDeck=assemble(advancedLessons.find(l=>l.id==="s1Histograms")!,groups,cards,{model:stretch,seed:start(6,2,10)},{
  hook:"The tallest bar covers just a few seconds. Could a shorter bar hold more of the observations?",
  objective:"Draw and interpret histograms with unequal widths, calibrate scales and evaluate estimates from grouped data.",
  success:"I can recover counts from area, justify a partial count and explain why a midpoint calculation can miss the raw result.",
  codes:"9709 S1 · 5.1 Representation of data · Histograms",
  homework:"Draw a histogram with boundaries 0, 4, 12, 20 seconds and frequencies 12, 16, 8. Estimate the number below 10 seconds, stating your assumption. Find the midpoint mean and show how a different raw sample could give the same histogram.",
  examples,notes:[
    ["Boundaries","For rounded limits move outwards by half one recording step. Use true boundaries directly."],
    ["Histogram","Label the continuous axis with units and the vertical axis with frequency density. Use adjacent bars and ~f=wd~."],
    ["Printed scale","Convert both lengths before multiplying. One known area can calibrate the rest."],
    ["Partial bars","A width fraction estimates a count fraction when values are spread uniformly inside the class."],
    ["Midpoints","Use grouped frequencies as weights. Individual values and exact raw moments are generally unknown."]
  ]
});
