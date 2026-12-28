import {advancedLessons} from "./public-advanced-lessons";
import type {P3RFormModel} from "./public-p3-r-form-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3RFormModel>();
const sine="p3SineCoefficients",cosine="p3CosineCoefficients",wave="p3PhaseWave",windowLab="p3RangeWindow",level="p3RLevelCrossings";
const start=(...v:number[])=>[...v,0];


section("Match a sine form",undefined,10,[1,3,4],
  "To write ~a\\sin x+b\\cos x=R\\sin(x+\\alpha)~, expand the target. Match ~R\\cos\\alpha=a~ and ~R\\sin\\alpha=b~. Squaring and adding gives ~R=\\sqrt{a^2+b^2}~ for a non-zero pair. Choose the phase using both signs.",
  ["Build a sine sum","For ~8\\sin x+15\\cos x~, ~R=\\sqrt{64+225}=17~. The phase is acute with ~\\tan\\alpha=15/8~, giving ~\\alpha\\approx61.93^\\circ~. Keep the exact ratios ~8/17,15/17~ to check the coefficients."]);
ask("Measure the amplitude","Find the positive R for ~3\\sin x+4\\cos x=R\\sin(x+\\alpha)~.",
  sine,start(2,0),5,"Square and add the matched coefficients.",
  "The expansion gives ~R\\cos\\alpha=3~ and ~R\\sin\\alpha=4~.",
  "Hence ~R^2=3^2+4^2=25~. Choose the positive root 5.");
ask("Read the phase ratio","For ~5\\sin x+12\\cos x=R\\sin(x+\\alpha)~ with R positive, find ~\\tan\\alpha~.",
  sine,start(0,3),"12/5","Divide the coefficient of cosine by the coefficient of sine.",
  "The matched values are ~R\\cos\\alpha=5~ and ~R\\sin\\alpha=12~.",
  "Divide the second by the first to give ~\\tan\\alpha=12/5~. Both signs place the phase in quadrant I.");
ask("A negative cosine term","Write ~4\\sin x-3\\cos x=5\\sin(x-\\alpha)~ for an acute phase. Find ~\\alpha~ in degrees to 2 decimal places.",
  sine,start(3,1),"36.87","The minus sign is already included in the target.",
  "Expansion gives ~5\\cos\\alpha=4~ and ~5\\sin\\alpha=3~. The quotient is ~3/4~.",
  "In degree mode ~\\alpha=\\tan^{-1}(3/4)=36.869897\\ldots^\\circ~. This gives 36.87 degrees.","precision");
ask("Identify the correct quadrant","For ~-3\\sin x+4\\cos x=5\\sin(x+\\alpha)~, where ~0^\\circ\\le\\alpha<360^\\circ~, select the quadrant of the phase.",
  sine,start(8,2),"II","Read the signs of cosine and sine of the phase in that order.",
  "Match ~\\cos\\alpha=-3/5~ and ~\\sin\\alpha=4/5~.",
  "Cosine is negative and sine positive, placing the phase in quadrant II.",
  ["I","II","III","IV"]);
ask("Match equal magnitudes","For ~2\\sin x-2\\cos x=R\\sin(x-\\alpha)~, R is positive and the phase is acute. Give ~R^2~ and ~\\alpha~ in degrees, in that order.",
  sine,start(3,6),[8,45],"Use the squares and the ratio of the positive magnitudes.",
  "We have ~R^2=2^2+(-2)^2=8~.",
  "Both matched magnitudes are two, so ~\\tan\\alpha=1~. The acute angle is ~45^\\circ~.","ordered");

section("Match a cosine form",undefined,11,[6,7,8,10],
  "Expand ~R\\cos(x-\\beta)=R\\cos\\beta\\cos x+R\\sin\\beta\\sin x~. The cosine coefficient is ~R\\cos\\beta~. For a plus inside the cosine, the sine coefficient changes sign. Test the result at zero and a right angle.",
  ["Use the correct order","For ~7\\cos x+24\\sin x~, take ~R=25~. In ~25\\cos(x-\\beta)~, set ~\\cos\\beta=7/25~ and ~\\sin\\beta=24/25~. The phase is ~\\tan^{-1}(24/7)~. At zero the value is 7 and at a right angle it is 24."]);
ask("Change the target form","For ~3\\sin x+4\\cos x=5\\cos(x-\\beta)~, find ~\\tan\\beta~.",
  cosine,start(3,0),"3/4","Identify the horizontal coefficient in a cosine difference.",
  "Matching gives ~5\\cos\\beta=4~ and ~5\\sin\\beta=3~.",
  "The ratio ~\\sin\\beta/\\cos\\beta~ is ~3/4~. The acute angle is the complement of the sine-form phase.");
ask("A cosine sum","For ~4\\cos x-3\\sin x=5\\cos(x+\\beta)~ with an acute phase, give ~\\cos\\beta~ then ~\\sin\\beta~.",
  cosine,start(0,2),["4/5","3/5"],"The sum expansion already subtracts its sine product.",
  "Expand to ~5\\cos\\beta\\cos x-5\\sin\\beta\\sin x~.",
  "Match 4 and ~-3~ to obtain ~\\cos\\beta=4/5~ and ~\\sin\\beta=3/5~.","ordered");
ask("Match a surd","Write ~\\sqrt3\\cos x+\\sin x=R\\cos(x-\\beta)~ with positive R and acute phase. Give R then ~\\beta~ in degrees.",
  cosine,start(2,0),[2,30],"Find the amplitude first and compare with familiar ratios.",
  "We have ~R^2=3+1=4~, so ~R=2~.",
  "Then ~\\cos\\beta=\\sqrt3/2~ and ~\\sin\\beta=1/2~, giving ~\\beta=30^\\circ~.","ordered");
ask("Two matching descriptions","For positive a and b, ~a\\sin x+b\\cos x~ is written as ~R\\sin(x+\\alpha)~ and ~R\\cos(x-\\beta)~ with acute phases. Find ~\\alpha+\\beta~ in degrees.",
  cosine,start(6,3),90,"Compare the ratios without rounding either angle.",
  "The sine form gives ~\\cos\\alpha=a/R~. The cosine form gives ~\\sin\\beta=a/R~.",
  "For acute phases this means ~\\beta=90^\\circ-\\alpha~. Their sum is 90 degrees.");
ask("Do not lose a negative sign","For ~4\\sin x-3\\cos x=5\\cos(x-\\beta)~ with ~0^\\circ<\\beta<180^\\circ~, find ~\\beta~ in degrees to 2 decimal places.",
  cosine,start(8,1),"126.87","The cosine coefficient is negative.",
  "We get ~\\cos\\beta=-3/5~ and ~\\sin\\beta=4/5~. Choose quadrant II.",
  "The reference angle is ~\\tan^{-1}(4/3)~. Subtract from ~180^\\circ~ to obtain ~126.869897\\ldots^\\circ~.","precision");

section("Amplitude, shift and full range",undefined,10,[11,12,14,15],
  "For ~c+R\\sin(x+\\alpha)~ with ~R>0~, the midline is ~y=c~. Across a full cycle the minimum is ~c-R~ and maximum ~c+R~. The phase changes the locations of those values. A multiplier of x changes the period.",
  ["Two kinds of shift","For ~6+10\\cos(x-40^\\circ)~, the midline is 6. The maximum is 16 at ~40^\\circ~ and the minimum is ~-4~ at ~220^\\circ~ in a full turn from zero. Moving the phase alone preserves both heights."]);
ask("Include the midline","Find the minimum then maximum of ~2+3\\sin x+4\\cos x~ for all real x.",
  wave,start(3,0,0,2),[-3,7],"Combine the two varying terms before adding the constant.",
  "Their positive amplitude is ~\\sqrt{9+16}=5~. The combined wave ranges from ~-5~ to 5.",
  "Add the midline value 2 to get ~2-5=-3~ and ~2+5=7~.","ordered");
ask("A negative vertical shift","Find the largest possible value of ~5\\sin x+12\\cos x-9~.",
  wave,start(2,3,1,-2),4,"Take the length of the coefficient pair.",
  "The amplitude is ~\\sqrt{25+144}=13~.",
  "Over all x the wave reaches 13, so the shifted maximum is ~13-9=4~.");
ask("Recover a coefficient from a range","The full range of ~c+8\\sin x+b\\cos x~ is ~[-7,13]~ with ~b>0~. Give c then b.",
  wave,start(0,0,0,1),[3,6],"Use the midpoint and half the width.",
  "The midline is ~c=(-7+13)/2=3~ and the amplitude is ~R=(13+7)/2=10~.",
  "Then ~64+b^2=100~. The positive root gives ~b=6~.","ordered");
ask("Reach a peak","At what first non-negative x in degrees does ~3\\sin x+4\\cos x~ attain its maximum? Give 2 decimal places.",
  wave,start(2,0,1,0),"36.87","Use a cosine difference and make its argument zero.",
  "Write ~5\\cos(x-\\beta)~ with ~\\tan\\beta=3/4~ and acute ~\\beta~.",
  "The first peak is at ~x=\\beta=36.869897\\ldots^\\circ~. It rounds to 36.87 degrees.","precision");
ask("Frequency affects the input","For ~y=4\\sin(2x)-3\\cos(2x)~, give the amplitude followed by the least positive period in degrees.",
  wave,start(4,1,0,0),[5,180],"Combine using the common argument 2x.",
  "The coefficients give ~R=\\sqrt{16+9}=5~. The phase is constant.",
  "The argument advances through ~360^\\circ~ when x advances through ~180^\\circ~, so the period is 180 degrees.","ordered");

section("Restrict the interval",undefined,10,[16,18,19],
  "The full amplitude bounds every value. On a shorter interval, test whether the peak and trough angles occur. Include the endpoints if permitted and compare all candidate heights.",
  ["The peak falls outside","For ~f(x)=5\\cos(x-60^\\circ)~ on ~0^\\circ\\le x\\le30^\\circ~, the argument runs from ~-60^\\circ~ to ~-30^\\circ~. Cosine increases there. The maximum is ~5\\sqrt3/2~ and the minimum ~5/2~. Neither endpoint gives 5."]);
ask("Trim the right-hand side","Find the maximum of ~3\\sin x+4\\cos x~ on ~0^\\circ\\le x\\le30^\\circ~ to 3 decimal places.",
  windowLab,start(2,0,3),"4.964","Locate the peak and compare with the endpoint of the interval.",
  "The cosine form is ~5\\cos(x-\\beta)~ with ~\\beta\\approx36.87^\\circ~. The argument stays negative and above ~-90^\\circ~, so the function increases.",
  "At ~30^\\circ~ the value is ~3/2+2\\sqrt3=4.964101\\ldots~. The restricted maximum is 4.964.","precision");
ask("Include the peak","Find the minimum then maximum of ~3\\sin x+4\\cos x~ for ~0^\\circ\\le x\\le90^\\circ~.",
  windowLab,start(6,0,1),[3,5],"Check both ends as well as the peak.",
  "The maximum 5 occurs at ~\\tan^{-1}(3/4)~ inside the interval. There is no trough here.",
  "The endpoint heights are 4 and 3. The smaller gives the minimum 3, while the maximum is 5.","ordered");
ask("One decreasing branch","For ~f(x)=3\\sin x+4\\cos x~ on ~90^\\circ\\le x\\le180^\\circ~, find the minimum then maximum.",
  windowLab,start(9,0,2),[-4,3],"Shift the interval by the acute cosine phase.",
  "The argument in ~5\\cos(x-36.87^\\circ)~ approximately runs from ~53.13^\\circ~ to ~143.13^\\circ~. Cosine decreases throughout.",
  "Direct substitution gives ~f(180^\\circ)=-4~ and ~f(90^\\circ)=3~. These are the minimum and maximum.","ordered");
ask("An interior trough","Find the minimum of ~4\\sin x-3\\cos x~ on ~270^\\circ\\le x\\le360^\\circ~.",
  windowLab,start(21,1,5),-5,"Use a sine difference and locate a shifted angle of 270 degrees.",
  "The function is ~5\\sin(x-\\alpha)~ with ~\\alpha=\\tan^{-1}(3/4)~ acute. The trough is at ~x=270^\\circ+\\alpha~.",
  "This input lies inside the interval, so the value ~-5~ is attained.");
ask("A shifted signal in radians","For ~0\\le t\\le\\pi/2~, find the maximum of ~2+\\sin t+\\cos t~ in the form ~2+\\sqrt k~. Give k.",
  windowLab,start(3,5,1),2,"Check the phase lies inside the interval.",
  "Combine to get ~2+\\sqrt2\\cos(t-\\pi/4)~.",
  "At ~t=\\pi/4~ the cosine reaches 1. The maximum is ~2+\\sqrt2~, so ~k=2~.");

section("Solve for a level",undefined,12,[21,22,24,26],
  "Isolate the combined wave and divide by R. A target outside ~[-1,1]~ after division gives no solution. Shift the entire angle interval and include both branches of the inverse relation. Check endpoints in the original equation.",
  ["Count a touching level","Solve ~\\sin x+\\cos x=\\sqrt2~ on ~0^\\circ\\le x<360^\\circ~. Write ~\\sqrt2\\cos(x-45^\\circ)=\\sqrt2~. Cosine must be 1. This gives just ~45^\\circ~ in the given interval."]);
ask("An impossible measurement","How many solutions does ~3\\sin x+4\\cos x=7~ have on ~0^\\circ\\le x<360^\\circ~?",
  level,start(3,0,3),0,"Find the amplitude before using an inverse function.",
  "The positive amplitude is 5. Dividing by it would require cosine equal to ~7/5~.",
  "Since ~7/5>1~, this is impossible. There are no solutions.");
ask("Cross the midline","Solve ~\\sin x+\\cos x=0~ on ~0^\\circ\\le x<360^\\circ~. Give the angles in degrees.",
  level,start(9,5,0),[135,315],"Combine to a cosine with a 45 degree shift.",
  "We have ~\\sqrt2\\cos(x-45^\\circ)=0~. The argument ranges from ~-45^\\circ~ up to but excluding ~315^\\circ~.",
  "The two zeros are at arguments 90 and 270 degrees. Adding 45 gives 135 and 315 degrees.");
ask("Retain the endpoint","Solve ~\\sin x+\\cos x=1~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  level,start(0,5,1),[0,90],"The shifted argument can be negative.",
  "Divide by ~\\sqrt2~ to get ~\\cos(x-45^\\circ)=1/\\sqrt2~. In the shifted interval the arguments are ~-45^\\circ~ and ~45^\\circ~.",
  "Adding 45 gives 0 and 90 degrees. The upper endpoint 360 degrees is excluded.");
ask("Two roots for a difference","Solve ~\\sin x-\\cos x=\\sqrt2/2~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  level,start(5,6,1),[75,195],"Use a sine difference with an acute phase.",
  "Write the left side as ~\\sqrt2\\sin(x-45^\\circ)~. After division the sine is ~1/2~.",
  "The arguments are ~30^\\circ,150^\\circ~ on the shifted interval. Adding 45 gives 75 and 195 degrees.");
ask("Find the second crossing","The equation ~3\\sin x+4\\cos x=4~ has a solution at zero. Find its other solution in ~0^\\circ\\le x<360^\\circ~ to 2 decimal places in degrees.",
  level,start(5,0,1),"73.74","The two equal heights are symmetric about the peak.",
  "In ~5\\cos(x-\\beta)=4~, ~\\beta=\\tan^{-1}(3/4)~ and ~\\cos\\beta=4/5~.",
  "The two arguments are ~-\\beta~ and ~\\beta~. Thus x is 0 or ~2\\beta=73.739795\\ldots^\\circ~, giving 73.74 degrees.","precision");
ask("Shift a restricted interval","How many solutions does ~3\\sin x+4\\cos x=5~ have on ~45^\\circ\\le x\\le270^\\circ~?",
  level,start(3,0,2),0,"Check if the only peak in the full turn is inside.",
  "A solution requires ~\\cos(x-\\beta)=1~ where ~\\beta=\\tan^{-1}(3/4)~.",
  "The only peak in the turn occurs at about ~36.87^\\circ~, below the lower limit. No solution remains.");
ask("A level in radians","Solve ~\\sqrt3\\sin t+\\cos t=2~ for ~0\\le t<2\\pi~. Give t as the coefficient of ~\\pi~.",
  level,start(4,3,2),"1/3","Find the phase of the sine form.",
  "The left side is ~2\\sin(t+\\pi/6)~. It reaches 2 only when the sine is one.",
  "The argument is ~\\pi/2~ in the shifted interval. Thus ~t=\\pi/3~ and the coefficient is ~1/3~.");

section("Check the representation",undefined,7,[28,29,30],
  "Expand the chosen form back to the original coefficients. Keep the phase unrounded until the end. Confirm that any proposed extreme actually occurs on the allowed interval.",
  ["Check at two inputs","The expression ~5\\cos(x+\\beta)~ with ~\\cos\\beta=4/5~ and ~\\sin\\beta=3/5~ gives 4 at zero and ~-3~ at a right angle. Its expansion is therefore ~4\\cos x-3\\sin x~."]);
ask("Exit · keep the sign","Write ~12\\sin x-5\\cos x=R\\sin(x-\\alpha)~ with positive R and acute phase. Give R then ~\\tan\\alpha~.",
  sine,start(2,4),[13,"5/12"],"The target has a minus inside.",
  "Squaring and adding gives ~R=\\sqrt{144+25}=13~.",
  "Both ~R\\cos\\alpha=12~ and ~R\\sin\\alpha=5~ are positive. Their ratio gives ~\\tan\\alpha=5/12~.","ordered");
ask("Exit · compare endpoints","Find the largest value of ~4\\sin x-3\\cos x~ for ~0^\\circ\\le x\\le90^\\circ~.",
  windowLab,start(6,1,1),4,"Test whether the full amplitude is attainable.",
  "In ~5\\sin(x-\\alpha)~, ~\\alpha=\\tan^{-1}(3/4)~. The argument stays between ~-90^\\circ~ and ~90^\\circ~ where sine increases.",
  "The maximum is at ~90^\\circ~, giving ~4(1)-3(0)=4~.");
ask("Exit · locate one trough","Find the unique solution in degrees of ~2\\sin x-2\\cos x=-2\\sqrt2~ on ~0^\\circ\\le x<360^\\circ~.",
  level,start(21,6,-2),315,"Use the negative amplitude to identify the trough.",
  "The equation reduces to ~\\sin(x-45^\\circ)=-1~.",
  "In the shifted interval the only suitable argument is ~270^\\circ~. Thus ~x=315^\\circ~.");

export const p3RFormDeck=assemble(advancedLessons.find(l=>l.id==="p3RForm")!,groups,cards,{model:sine,seed:start(3,0)},{
  hook:"A signal is the sum of two waves. Can the separate peaks happen together? Find the actual maximum, then check whether it lies in the observation window.",
  objective:"Express a sum as one shifted sine or cosine, identify the signed phase and use the form for ranges and equations on stated intervals.",
  success:"I can match both coefficients, recover a phase in the right quadrant and verify all candidate heights and angle solutions.",
  codes:"9709 P3 · 3.3 Trigonometry · The R form",
  homework:"Write ~9\\cos x-12\\sin x~ as a cosine sum with positive amplitude and acute phase. Find the range of ~5+4\\sin x-3\\cos x~ for ~0^\\circ\\le x\\le90^\\circ~. Solve ~\\sin x+\\cos x=-1~ on ~0^\\circ\\le x<360^\\circ~.",
  examples,notes:[
    ["Amplitude","Square both coefficients, add and take the positive square root."],
    ["Phase","Match both signs before using an inverse function."],
    ["Translation","A constant moves the midline and both extremes equally."],
    ["Restriction","Compare endpoints with the stationary values inside the interval."],
    ["Equations","Apply the phase to the whole interval and verify proposed solutions."]
  ]
});
