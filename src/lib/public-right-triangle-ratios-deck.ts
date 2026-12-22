import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {rad,roles,type RightTriangleRatiosModel} from "./public-right-triangle-ratios-tools";

const {groups,cards,examples,section,ask}=lessonCards<RightTriangleRatiosModel>();
const ratio="trigonometry-right-triangle-ratios",square="trigonometry-pythagoras",exact="trigonometry-exact-values";
const sides=["AB","BC","AC"];
const degree="^\\circ";

section("Which sides belong to this angle?",ratio,4,[2,4],"Identify the hypotenuse first. The other two names depend on the chosen acute angle.",
  ["Look across the triangle","In triangle PQR with right angle at Q, PR faces Q and is the hypotenuse. From P, QR is opposite and PQ is adjacent. Move to R and PQ becomes opposite. PR is still the hypotenuse."]);
ask("A larger guide triangle","A right triangle has perpendicular sides 8 cm and 6 cm. An enlargement doubles all lengths. Give the new base and height in cm, then the new height divided by the new base.",
  "rtSimilar",[8,6,2,0],["16","12","3/4"],"Scale both sides before dividing.","The new lengths are 2 × 8 = 16 cm and 2 × 6 = 12 cm.","Their ratio 12/16 reduces to 3/4, the same as 6/8.","ordered");
ask("The one fixed side","ABC is right-angled at B. Select the hypotenuse, whether you mark angle A or angle C.",
  "rtSides",[8,6,0,0],"AC","Look across the right angle.","AB and BC meet at the right angle B.","AC lies opposite B, so it is always the hypotenuse.",sides);
function identify(mark:"A"|"C",role:0|1|2,a:number,b:number){
  const answer=sides[role===2?2:mark==="A"?role:1-role];
  const rule=["Choose the touching side other than the hypotenuse.","Find the side that does not touch the marked vertex.","Find the side opposite the right angle."][role];
  ask("From "+mark+" · "+roles[role],"In right triangle ABC, B = 90°, AB = "+a+" cm and BC = "+b+" cm. With angle "+mark+" marked, which side is the "+roles[role]+(role===2?"?":" side?"),
    "rtSides",[a,b,Number(mark==="C"),0],answer,rule,"The right angle fixes AC as the hypotenuse.",
    role===2?"Changing the marked angle leaves AC opposite B.":answer+(role?" does not meet ":" is the leg touching ")+mark+(role?".":", which makes it adjacent."),sides);
}
identify("A",1,12,5);
identify("A",0,7,24);
identify("A",2,9,12);
identify("C",0,15,8);
identify("C",1,5,12);
identify("C",2,20,21);
ask("Order the legs from A","AB = 15 cm and BC = 8 cm meet at a right angle B. From A, enter the lengths of the opposite leg and adjacent leg in cm, in that order.",
  "rtSides",[15,8,0,0],[8,15],"Read the reference letter first.","BC does not meet A, so BC = 8 cm is opposite.","AB meets A and is not the hypotenuse. The adjacent length is 15 cm.","ordered");
ask("Change the viewpoint","In triangle ABC, B = 90°, AB = 15 cm and BC = 8 cm. Mark C. Give the opposite, adjacent and hypotenuse lengths in cm in that order.",
  "rtSides",[15,8,1,0],[15,8,17],"The two leg names swap when you move from A to C.","AB is opposite C and BC is adjacent.","AC is ~\\sqrt{15^2+8^2}=17~ cm. The order is 15, 8, 17.","ordered");
ask("Diagnose the label","ABC has a right angle at B and AB < BC. A learner labels AB as the hypotenuse because it touches angle A. Select all correct statements.",
  "rtSides",[7,10,0,0],"AC is longest|AB is adjacent to A","The longest side must face 90°.","AC faces B, so AC is longest. AB touches A and is a leg.","Therefore AB is adjacent to A. BC is opposite A, regardless of its length.",["AB is longest","AC is longest","BC is adjacent to A","AB is adjacent to A"]);

section("Investigate similar copies",ratio,4,[14,18],"Use the same acute angle on similar triangles. Compare ratios before and after rescaling.",
  ["One steepness","A ramp rises 5 units in a horizontal run of 12. In a model three times as large, the rise is 15 and the run is 36. Since 15/36 = 5/12, the angle is unchanged. We call this ratio the tangent of the angle."]);
ask("Run the enlargement experiment","Set a base of 9 and height of 6 in the lab. Change the scale factor from 1 to 3. Select everything that remains unchanged.",
  "rtSimilar",[9,6,1,1],"Angle at A|Height divided by base","Only distances are multiplied by 3.","The legs become 27 and 18. Both ratios reduce to 2/3.","The angle at A and the height divided by the base stay fixed. Length and area both change.",["Angle at A","Height divided by base","Base length","Area"]);
ask("Trace the first copy","A guide triangle has base 10 cm and height 4 cm. Give the height divided by the base as a fraction in lowest terms.",
  "rtSimilar",[10,4,1,0],"2/5","Keep the vertical length above the fraction bar.","The fraction is 4/10.","Divide both parts by 2 to give 2/5.","simplest");
ask("Trace the second copy","The base and height of a triangle are 10 cm and 4 cm. Enlarge by 2.5. Enter the new height in cm, then the ratio of height to base as a single number.",
  "rtSimilar",[10,4,2.5,0],[10,0.4],"An enlargement may have a non-integer scale factor.","The height becomes 4 × 2.5 = 10 cm and the base 10 × 2.5 = 25 cm.","The ratio is 10 ÷ 25 = 0.4, the same as before.","ordered");
ask("Detect a mismatch","A ramp rises 3 units for every 8 horizontal units. Choose all pairs (run, rise) with exactly the same angle of climb.",
  "rtSimilar",[8,3,2,0],"(16, 6)|(28, 10.5)","Compare each rise divided by its run with 3/8.","6/16 and 10.5/28 are both 3/8.","4/10 is 0.4 and 8/3 is the reciprocal. Neither matches.",["(10, 4)","(16, 6)","(28, 10.5)","(3, 8)"]);
ask("Complete the model","The angle at the foot of a 12 by 5 right triangle is kept fixed while the horizontal base grows from 12 to 42. Find the new rise.",
  "rtSimilar",[12,5,3.5,0],17.5,"Compute the scale factor from the bases.","The multiplier is 42 ÷ 12 = 3.5.","The rise is 5 × 3.5 = 17.5.");
ask("A thirty-degree investigation","Draw a ray at 30° above a baseline. The perpendicular at a run of 8 cm measures about 4.6 cm. At a run of 12 cm, use this measured ratio to predict the height in cm.",
  "rtSimilar",[8,4.6,1.5,0],6.9,"Use the stated measurement, even if your drawing differs slightly.","The run grows by 12 ÷ 8 = 1.5. Both right triangles contain the same 30° angle.","The predicted height is 4.6 × 1.5 = 6.9 cm. A rounded starting length gives an estimate.");
ask("A controlled comparison","A right triangle has run 7 and rise 4. Which changes increase the angle above the horizontal? Choose all that work.",
  "rtSimilar",[7,4,2,0],"Keep run 7, raise height to 5|Keep height 4, shorten run to 6","A larger rise per unit of run makes a steeper line.","5/7 and 4/6 exceed 4/7.","Doubling both lengths keeps the ratio fixed. Doubling the run alone makes the line less steep.",["Keep run 7, raise height to 5","Double both lengths","Keep height 4, shorten run to 6","Double only the run"]);
ask("Scale a road sign","Two similar right triangles have a rise-to-run ratio of 7/24. The larger has rise 21 cm. Find its run and then its hypotenuse in cm.",
  "rtSimilar",[24,7,3,1],[72,75],"The rise is three times 7.","The run is 3 × 24 = 72 cm.","Pythagoras gives ~\\sqrt{72^2+21^2}=75~ cm.","ordered");
ask("Same shape, different corner","B is the right angle. AB = 9 and BC = 12. Give opposite divided by adjacent for angle A, then for angle C.",
  "rtSides",[9,12,0,0],["4/3","3/4"],"Change the marked corner in the model.","From A the ratio is BC/AB = 12/9 = 4/3.","From C it is AB/BC = 9/12 = 3/4. These are reciprocals.","ordered");

type Side=0|1|2;
const trig=(a:Side,b:Side)=>a+b===1?"tan":a+b===2?"cos":"sin";
const word=["adjacent leg","opposite leg","hypotenuse"];
const unitAngle=(n:number)=>n+degree;
function length(title:string,d:number,given:Side,value:number,wanted:Side,context="",u="cm"){
  const fn=trig(given,wanted),top=fn==="cos"?0:1,multiply=wanted===top;
  const k=Math[fn](d*rad),result=multiply?value*k:value/k;
  const lhs="~\\"+fn+" "+unitAngle(d)+"=";
  const task=context||"A right triangle has a marked angle of "+d+"°. Its "+word[given]+" measures "+value+" "+u+". Find the "+word[wanted]+".";
  ask(title,task+" Give the length in "+u+" to 1 decimal place.",
    "rtLength",[d,given,value,0],result.toFixed(1),"Use degree mode. The "+word[top]+" goes in the numerator of "+fn+".",
    "Let the required length be x. "+lhs+(multiply?"\\frac{x}{"+value+"}":"\\frac{"+value+"}{x}")+"~.",
    "Hence ~x="+(multiply?value+"\\times\\"+fn+" "+unitAngle(d):"\\frac{"+value+"}{\\"+fn+" "+unitAngle(d)+"}")+"~. Rounding only at the end gives "+result.toFixed(1)+" "+u+".","precision");
}

section("Use tangent to find a leg",ratio,6,[21,24,31],"Use degree mode. Multiply to find the opposite leg and divide to find the adjacent leg.",
  ["How high is the ramp?","A 27° ramp has a horizontal run of 8 m. Its rise x satisfies ~\\tan27^\\circ=x/8~, so ~x=8\\tan27^\\circ\\approx4.1~ m. Use the unrounded tangent in the multiplication."]);
ask("Write a tangent","AB = 20 and BC = 21 meet at a right angle at B. Write tan A as a fraction in lowest terms.",
  "rtSides",[20,21,0,0],"21/20","Tangent means opposite divided by adjacent.","Looking from A, BC is opposite and AB is adjacent.","~\\tan A=21/20~. A tangent can exceed 1.","simplest");
ask("A calculator check","With the calculator in degree mode, evaluate ~\\tan38^\\circ~ to three decimal places.",
  "rtLength",[38,0,1,0],"0.781","With adjacent length 1, the opposite length equals the tangent.","~\\tan38^\\circ=0.781285\\ldots~.","The fourth decimal digit is 2. The answer is 0.781.","precision");
ask("Roof panel · set up","The top of a panel is vertically above its right end. The sloping edge rises at 34° to a horizontal base 11 m long. Select the correct equation for its vertical rise x in metres.",
  "rtLength",[34,0,11,0],"tan 34° = x/11","The rise lies opposite the angle at the left end.","The known base is adjacent. The sloping edge is the hypotenuse.","Only tan 34° = x/11 uses the opposite and adjacent legs in that order.",["tan 34° = 11/x","tan 34° = x/11","sin 34° = x/11","cos 34° = 11/x"]);
length("Roof panel · calculate",34,0,11,1,"A roof slopes upwards at 34° from the horizontal across a horizontal run of 11 m. Find the vertical rise.","m");
length("A shadow on level ground",52,0,7.5,1,"A vertical post casts a 7.5 m shadow on flat ground. The ray from the shadow tip to the top is inclined at 52° to the ground. Find the height of the post.","m");
length("Recover the run",28,1,6,0,"A test track gains 6 m vertically on a straight incline at 28° above the horizontal. Find its horizontal run.","m");
length("Short strut",17,0,18,1);
length("Paper wedge",25,0,9.6,1);
length("Triangular badge",42,0,5.5,1);
length("An equal pair",45,0,13,1);
length("Beyond a half right angle",48,0,6.4,1);
length("Steep brace",57,0,14,1);
length("Workshop jig",68,0,4.8,1);
length("Fine adjustment",9,0,21.2,1);

section("Choose a tangent equation",ratio,2,[36],"Locate the marked corner before placing a number in the numerator.",
  ["The other angle","B is the right angle, AB = 4 and BC = 9. Relative to C, AB is opposite. Then tan C = 4/9. Using 9/4 instead would give the tangent of the complementary angle A."]);
function tangentRatio(title:string,a:number,b:number,fromC:boolean){
  const [o,g]=fromC?[a,b]:[b,a],mark=fromC?"C":"A";
  function gcd(x:number,y:number):number{return y?gcd(y,x%y):x;}
  const f=gcd(o,g),answer=o/f+"/"+(g/f);
  ask(title,"In triangle ABC, B = 90°, AB = "+a+" and BC = "+b+". Give tan "+mark+" as a fraction in lowest terms.",
    "rtSides",[a,b,Number(fromC),0],answer,"Which leg does not touch "+mark+"?",
    "From "+mark+", the opposite leg is "+o+" and the adjacent leg is "+g+".",
    "Divide "+o+" by "+g+". The reduced fraction is "+answer+".","simplest");
}
tangentRatio("Reduce both lengths",14,10,false);
tangentRatio("Use the upper corner",18,30,true);
tangentRatio("Tangent above one",16,28,false);
tangentRatio("A short adjacent side",27,12,true);
ask("An unknown below the bar","A right triangle has opposite length 15 and adjacent length x, measured from angle θ. Select both equations that follow.",
  "rtSides",[8,15,0,0],"tan θ = 15/x|x = 15/tan θ","Multiply each proposed equation by x.","Tangent is opposite divided by adjacent, so tan θ = 15/x.","Multiplying by x gives x tan θ = 15. Divide by tan θ to find x = 15/tan θ.",["tan θ = x/15","tan θ = 15/x","x = 15 tan θ","x = 15/tan θ"]);
ask("Two valid statements","ABC is right-angled at B. AB = 12, BC = 35 and AC = 37. Select all true statements.",
  "rtSides",[12,35,1,0],"tan A = 35/12|tan C = 12/35","AC cannot appear in a tangent ratio here.","At A, divide BC by AB. At C, divide AB by BC.","The two tangents are 35/12 and 12/35. Their product is 1.",["tan A = 35/12","tan C = 12/35","tan A = 35/37","tan C = 37/12"]);
ask("Test the rearrangement","A learner has ~\\tan\\theta=x/14~ and ~\\tan\\theta=0.75~. Find x.",
  "rtSides",[14,10.5,0,0],10.5,"Undo the division by 14.","Multiply both sides of x/14 = 0.75 by 14.","The length is x = 14 × 0.75 = 10.5. Check that x is shorter than 14 because the ratio is less than 1.");

section("Find the missing horizontal",ratio,4,[47,52],"Check whether the unknown lies above or below the fraction bar. Estimate which leg should be longer.",
  ["A rise is known","A ramp rises 2.4 m at 12°. With horizontal run x, ~\\tan12^\\circ=2.4/x~. Multiply by x and then divide by the tangent. The run is ~2.4/\\tan12^\\circ\\approx11.3~ m."]);
length("Flat taper",14,1,3.5,0);
length("Reversed cut",29,1,18,0);
length("Machine template",36,1,12.6,0);
length("Half a right angle",45,1,8.2,0);
length("A narrow base",64,1,11,0);
length("An almost vertical face",78,1,24,0);
length("A slide platform",33,1,2.3,0,"A straight slide starts 2.3 m above level ground and descends at 33° to the horizontal. Find the horizontal distance from the point below its top to its foot.","m");
length("Shed roof",23,0,3.7,1,"A roof rises at 23° over a horizontal distance of 3.7 m. Find the change in height.","m");
length("Harbour embankment",18,1,4.1,0,"A straight embankment gains 4.1 m in height at an angle of 18° to the horizontal. Find the horizontal width it occupies.","m");
length("Photograph stand",62,0,16,1,"The support rod of a photograph stand meets a level table at 62°. Its ends are 16 cm apart horizontally. Find the vertical separation of the ends.");
length("Find the shadow",51,1,12,0,"A vertical tree is 12 m tall. A line from the tip of its shadow to the treetop makes 51° with level ground. How long is the shadow?","m");
length("Painted arrow",12,0,64,1,"A line on a sign rises at 12° to its horizontal bottom edge. Its horizontal span is 64 cm. Find its vertical span.");
length("Canal towpath",4,0,80,1,"A straight path climbs at 4° to the horizontal. Over a horizontal run of 80 m, how much height does it gain?","m");
length("Wooden ramp",15,1,8.4,0,"A model ramp rises 8.4 cm at 15° to the horizontal. Find its horizontal run.");
length("Survey board",73,1,26,0,"A straight mark rises 26 cm and makes an angle of 73° with a horizontal line. Find the horizontal distance between its ends.");

section("Check the model",square,4,[58,63],"Use the correct height difference. Check a perpendicular distance with a second method.",
  ["A rail and a peg","A peg is 6 m from a straight rail, measured perpendicular to it. A ribbon is attached 8 m along the rail from that nearest point. The ribbon is ~\\sqrt{6^2+8^2}=10~ m. The shortest possible ribbon is 6 m."]);
length("Tower · above eye level",37,0,32,1,"A surveyor stands 32 m horizontally from a tower. The line to its top rises 37° from eye level. Find how far the top is above the observer’s eyes.","m");
ask("Extended · include the instrument","A surveyor’s instrument is 1.6 m above level ground, 32 m horizontally from a vertical tower. The angle of elevation of the top is 37°. Find the tower height in metres to 1 decimal place.",
  "rtLength",[37,0,32,0],(32*Math.tan(37*rad)+1.6).toFixed(1),"The tangent calculation starts at the instrument.","The vertical rise above the instrument is ~32\\tan37^\\circ~ m.",
  "The full height is ~1.6+32\\tan37^\\circ\\approx25.7~ m. Keep the unrounded rise until you add 1.6.","precision");
length("An angle at the top",31,0,9,1,"A support slopes at 31° to a vertical wall. It meets the wall 9 m above horizontal ground. Find the distance of the foot of the support from the wall.","m");
ask("Runway lights · the rise","Two lights on an incline are separated horizontally by 28 m. The gradient is 3 in 4, meaning rise divided by run is 3/4. Find the rise in metres.",
  "rtSimilar",[4,3,3,1],21,"Apply the ratio to the horizontal length.","For every 4 m of run, the lights gain 3 m in height.","28 ÷ 4 = 7 groups. The rise is 7 × 3 = 21 m.");
ask("Runway lights · the cable","Two lights are 28 m apart horizontally and 21 m apart vertically. Find the length in metres of a straight cable joining them.",
  "rtSides",[28,21,0,0],35,"Identify the hypotenuse.","The squared length is 28² + 21² = 784 + 441 = 1225.","The positive square root gives a cable length of 35 m.");
length("Half a gable",39,0,4.5,1,"A symmetric roof spans 9 m. Each slope makes an angle of 39° with the horizontal. Find the rise from the eaves to the central ridge.","m");
ask("Test a ribbon claim","A peg is 12 cm from a straight rail measured perpendicularly. A ribbon runs from the peg to a point 9 cm along the rail from the nearest point. How many centimetres shorter would it be if attached at the nearest point?",
  "rtRibbon",[12,9,0],3,"Compare the diagonal with the perpendicular, keeping the peg fixed.","The first ribbon has length ~\\sqrt{12^2+9^2}=15~ cm.","The shortest path is perpendicular to the rail. The saving is 15 − 12 = 3 cm.");
ask("Check an estimate before calculating","A triangle has opposite leg 18 cm and reference angle 61°. Choose both true statements about its adjacent leg x.",
  "rtLength",[61,1,18,0],"x = 18/tan 61°|x is below 18 cm","At angles above 45° the opposite leg is longer.","From tan 61° = 18/x, rearrange to get x = 18/tan 61°.","The tangent exceeds 1, so x is below 18 cm.",["x = 18 tan 61°","x = 18/tan 61°","x is below 18 cm","x exceeds 18 cm"]);

type Ratio=0|1|2;
function angle(title:string,mode:Ratio,n:number,d:number,task="",setup=""){
  const fn=(["tan","sin","cos"] as const)[mode];
  const r=n/d,a=Math[("a"+fn) as "atan"|"asin"|"acos"](r)/rad;
  const first=mode===2?"adjacent leg":"opposite leg",second=mode===0?"adjacent leg":"hypotenuse";
  const prompt=task||"In a right triangle, the "+first+" is "+n+" cm and the "+second+" is "+d+" cm relative to θ. Find the acute angle θ.";
  ask(title,prompt+" Give the angle in degrees to 1 decimal place.","rtAngle",[mode,n,d,0],a.toFixed(1),
    "Use inverse "+fn+" in degree mode. Keep the exact quotient.",
    (setup?setup+" ":"")+"The "+first+" divided by the "+second+" gives ~\\"+fn+"\\theta=\\frac{"+n+"}{"+d+"}~.",
    "Applying the inverse function gives ~\\theta=\\"+fn+"^{-1}\\!\\left(\\frac{"+n+"}{"+d+"}\\right)\\approx "+unitAngle(Number(a.toFixed(1)))+"~. Enter "+a.toFixed(1)+".","precision");
}
section("Recover an angle from a gradient",ratio,5,[66,72],"Use inverse tangent with a rise and a horizontal run. Distinguish a gradient from the angle itself.",
  ["Gradient to angle","A path rises 2 m for every 7 m of horizontal run. With the calculator in degree mode, ~\\theta=\\tan^{-1}(2/7)\\approx15.9^\\circ~. The quotient 2/7 gives the gradient."]);
ask("Name the inverse operation","A right triangle has opposite leg 9 and adjacent leg 14. Which calculator expression returns the marked angle in degrees when degree mode is on?",
  "rtAngle",[0,9,14,0],"atan(9/14)","Here atan is the inverse tangent key.","The relation is tan θ = 9/14.","Use atan(9/14) to recover θ. Taking the reciprocal would change the reference angle.",["atan(14/9)","tan(9/14)","atan(9/14)","asin(9/14)"]);
angle("Loading ramp · ground angle",0,1.8,7.5,"A loading ramp rises 1.8 m over a horizontal run of 7.5 m. Find its angle above the horizontal.");
ask("Loading ramp · complementary angle","A ramp rises 1.8 m over a horizontal run of 7.5 m. Find the angle between the ramp and a vertical support in degrees to 1 decimal place.",
  "rtAngle",[0,7.5,1.8,0],"76.5","Look from the acute angle at the upper end.","Relative to the vertical, the opposite length is 7.5 m and the adjacent length is 1.8 m.","The angle is ~\\tan^{-1}(7.5/1.8)\\approx76.5^\\circ~. Together with the ground angle it makes 90°.","precision");
ask("Loading ramp · percentage gradient","The same ramp has a rise of 1.8 m and a run of 7.5 m. Express rise divided by run as a percentage. Enter only the number.",
  "rtAngle",[0,1.8,7.5,0],24,"Do not use an inverse function for a percentage.","The gradient is 1.8 ÷ 7.5 = 0.24.","Multiply by 100 to get 24%. This is not a 24° angle.");
angle("A flag · the sight line",0,12,17,"The top of a flagpole is 12 m above a camera and 17 m away horizontally. Find the angle above the camera’s horizontal.");
angle("A flag · move the camera",0,12,24,"The top of the flagpole stays 12 m above the camera. The horizontal separation increases to 24 m. Find the new angle above the horizontal.");
ask("A flag · compare positions","A camera views a point 12 m above it. It moves horizontally away from the point from a run of 17 m to a run of 24 m. Give the decrease in viewing angle in degrees to 1 decimal place.",
  "rtAngle",[0,12,24,0],((Math.atan2(12,17)-Math.atan2(12,24))/rad).toFixed(1),"Subtract the two unrounded angles.",
  "The decrease is ~\\tan^{-1}(12/17)-\\tan^{-1}(12/24)~.",
  "The first angle is about 35.218° and the second about 26.565°. Their difference rounds to 8.7°.","precision");
angle("Compare two legs",0,5,13);
angle("The longer leg is opposite",0,14,6);
angle("Near the diagonal",0,19,20);
angle("A shallow slope",0,2.5,31);

section("Look for the hidden right angle",square,4,[82,88],"Form an angle from a gradient, then use perpendiculars to split a circle or recover a missing leg.",
  ["A chord and its centre","A chord is 16 cm long. Its midpoint is 6 cm from the centre. Joining the centre to the endpoints makes two congruent right triangles. Half the central angle is ~\\tan^{-1}(8/6)~. The full angle is about 106.3°."]);
angle("Gradient 1 in 8",0,1,8,"A path rises 1 m for every 8 m of horizontal travel. Find its inclination above the horizontal.");
angle("Gradient 1 in 2.5",0,1,2.5,"A conveyor rises 1 m for each 2.5 m of horizontal travel. Find its angle of climb.");
angle("A marked slope",0,9,40,"A ramp label gives a 22.5% gradient, meaning a rise of 22.5 per 100 horizontal units. Find its angle above the horizontal.","Write 22.5/100 as 9/40.");
angle("A steep descent",0,13,7,"A hillside drops 13 m over a horizontal run of 7 m. Find its acute angle below the horizontal.");
angle("Model railway",0,1.2,45,"A model track rises 12 mm over 45 cm horizontally. Use matching units to find the angle above the horizontal.","12 mm is 1.2 cm, so use 1.2 and 45.");
angle("Sight along a wall",0,6.5,8,"A wall is 6.5 m high. From a point on level ground 8 m from its base, find the angle from the ground to the top.");
angle("Join two grid points",0,7,10,"On axes with equal scales, a segment runs from (−3, 1) to (7, 8). Find its angle above the positive horizontal.","The rise is 8 − 1 = 7. The run is 7 − (−3) = 10.");
angle("Square grid diagonal",0,4,4,"A line rises four squares while moving four squares right on squared paper. Find its angle above the horizontal.");
angle("Camera at the top",0,9.4,3.1,"The lens is 9.4 m above a target and 3.1 m away horizontally. Looking from the target, find the angle of the lens above the horizontal.");
angle("A string and a post",0,7.2,4.5,"A string from the top of a 4.5 m vertical post is attached to level ground 7.2 m from the foot. Find the angle between string and post.");
angle("Extended · depression to a boat",0,23,64,"A cliff platform is 23 m above the water. A boat is 64 m away horizontally. Find the angle of depression from the platform to the boat.");
ask("Circle · half a chord","In a circle of radius 13 cm, a straight chord is 5 cm from the centre. Find the length of the whole chord in cm.",
  "rtChord",[13,5,0],24,"The perpendicular from the centre bisects the chord.","A radius, the 5 cm perpendicular and half the chord form a right triangle. Half the chord is ~\\sqrt{13^2-5^2}=12~ cm.","The complete chord measures 2 × 12 = 24 cm.");
ask("Circle · central angle","A chord of length 24 cm is 5 cm from the centre of a circle of radius 13 cm. Find the smaller central angle subtended by the chord in degrees to 1 decimal place.",
  "rtChord",[13,5,1],"134.8","The perpendicular bisects the central angle too.","Each half-chord is 12 cm. Half the required angle is ~\\tan^{-1}(12/5)~.","Double the unrounded angle to obtain ~2\\tan^{-1}(12/5)\\approx134.8^\\circ~.","precision");
ask("Find the leg before the angle","ABC is right-angled at B. AB = 40 cm and AC = 41 cm. Find angle A in degrees to 1 decimal place using Pythagoras and tangent.",
  "rtMissing",[40,41,0,0,0],"12.7","Use AC as the hypotenuse.","~BC=\\sqrt{41^2-40^2}=9~ cm.","~A=\\tan^{-1}(9/40)\\approx12.7^\\circ~.","precision");
angle("Tilt a drawing board",0,15,42,"The two ends of a drawing board differ in height by 15 cm and are 42 cm apart horizontally. Find the angle of tilt.");

section("Bring in sine and cosine",ratio,4,[91,96],"Choose the function that uses the two relevant sides. Decide whether the hypotenuse is given or required.",
  ["Three ratios for one angle","A triangle has opposite length 5, adjacent length 12 and hypotenuse 13. For this angle sin θ = 5/13, cos θ = 12/13 and tan θ = 5/12. Only tangent leaves out the hypotenuse."]);
ask("A ratio with the hypotenuse","ABC is right-angled at B. From A, which function is BC divided by AC?",
  "rtSides",[15,8,0,0],"sin A","Locate the opposite side.","BC is opposite A and AC is the hypotenuse.","Opposite divided by hypotenuse is sin A.",["sin A","cos A","tan A"]);
ask("Shift the marked corner to C","B is the right angle of ABC. The expression BC/AC uses which function of angle C?",
  "rtSides",[15,8,1,0],"cos C","BC touches angle C.","BC is the adjacent leg at C. AC remains the hypotenuse.","Adjacent divided by hypotenuse is cos C.",["sin C","cos C","tan C"]);
ask("Leave the diagonal out","B is the right angle. Select both expressions equal to tan A.",
  "rtSides",[12,5,0,0],"BC/AB|sin A / cos A","Write sine and cosine using the same hypotenuse.","At A the opposite leg is BC and the adjacent leg is AB.","Dividing BC/AC by AB/AC cancels AC. This gives BC/AB, which equals tan A.",["BC/AB","AB/BC","sin A / cos A","cos A / sin A"]);
length("Moving arm · rise",32,2,18,1,"A straight arm 18 cm long pivots to 32° above the horizontal. Find the vertical rise of its tip above the pivot.");
length("Moving arm · reach",32,2,18,0,"An 18 cm arm is inclined at 32° above the horizontal. Find the horizontal distance from the pivot to its tip.");
ask("Moving arm · select a check","An arm of length 18 cm has horizontal reach r and vertical rise h. It makes a 32° angle with the horizontal. Select all equations that must hold.",
  "rtLength",[32,2,18,0],"r² + h² = 324|h/r = tan 32°","One relation checks length and one checks direction.","The arm is the hypotenuse, so r² + h² = 18² = 324.","The rise is opposite 32°, giving h/r = tan 32°. The horizontal reach uses cosine.",["r² + h² = 324","r + h = 18","r/18 = sin 32°","h/r = tan 32°"]);
ask("Switch sides · sine","In a right triangle with right angle B, AB = 12, BC = 5 and AC = 13. Find sin C as a fraction in lowest terms.",
  "rtSides",[12,5,1,0],"12/13","Look across from C.","The opposite leg is AB and the hypotenuse is AC.","Hence sin C = AB/AC = 12/13.","simplest");
ask("Switch sides · cosine","In triangle ABC, B = 90°, AB = 12, BC = 5 and AC = 13. Find cos A as a fraction in lowest terms.",
  "rtSides",[12,5,0,0],"12/13","Identify the adjacent leg for A.","AB is adjacent and AC is the hypotenuse.","cos A = 12/13. This equals sin C because A and C are complementary.","simplest");
length("Recover a strut from the rise",47,1,12,2,"A strut set at 47° to the horizontal reaches 12 cm above the bench. Find the length of the strut.");
length("Recover a strut from the base",26,0,15,2,"A strut is inclined at 26° to the horizontal. Its horizontal reach is 15 cm. Find the strut length.");

section("Compare all three ratios",ratio,3,[106,119],"Use exact fractions for a given triangle, including cases where the marked corner changes.",
  ["Reduce only common factors","For legs 18 and 24 and hypotenuse 30, mark the angle opposite 18. Sine is 18/30 = 3/5. Cosine is 24/30 = 4/5. Tangent is 18/24 = 3/4. Each ratio uses its own pair of sides."]);
function triple(name:string,a:number,b:number,h:number,fromC:boolean,answers:[string,string,string]){
  const mark=fromC?"C":"A",opp=fromC?"AB":"BC",adj=fromC?"BC":"AB";
  const order=[["sin",opp,"AC"],["cos",adj,"AC"],["tan",opp,adj]];
  const lengths:Record<string,number>={AB:a,BC:b,AC:h};
  order.forEach(([fn,n,d],i)=>{
    ask(name+" · "+fn+" "+mark,"Triangle ABC has B = 90°, AB = "+a+", BC = "+b+" and AC = "+h+". Give "+fn+" "+mark+" as a fraction in lowest terms.",
      "rtSides",[a,b,Number(fromC),0],answers[i],"At "+mark+", "+opp+" is opposite and "+adj+" is adjacent.",
      "Use "+fn+" "+mark+" = "+n+"/"+d+" = "+lengths[n]+"/"+lengths[d]+".",
      "In lowest terms, the required fraction is "+answers[i]+".","simplest");
  });
}
triple("Small frame",4,3,5,false,["3/5","4/5","3/4"]);
triple("Long frame",8,15,17,true,["8/17","15/17","8/15"]);
triple("Enlarged frame",10,24,26,false,["12/13","5/13","12/5"]);
triple("Square grid",21,20,29,true,["21/29","20/29","21/20"]);
triple("Narrow plate",40,9,41,false,["9/41","40/41","9/40"]);
triple("Mirrored bracket",30,16,34,true,["15/17","8/17","15/8"]);
triple("Survey frame",45,28,53,false,["28/53","45/53","28/45"]);

section("Choose a projection",ratio,2,[123],"Identify the projection next to the angle and the one across from it. Recover a missing side if necessary.",
  ["Two projections","A beam 10 m long is 41° above a horizontal line. Its vertical projection is ~10\\sin41^\\circ\\approx6.6~ m and the horizontal projection is ~10\\cos41^\\circ\\approx7.5~ m. Check the squared sum with unrounded values."]);
length("Wall ladder",68,2,4.8,1,"A ladder of length 4.8 m is inclined at 68° to level ground. Find the height reached on a vertical wall.","m");
length("Aerial support",53,2,13,0,"A straight support cable of length 13 m runs from a mast to the ground at 53° to the horizontal. Find the horizontal distance from the foot of the mast to its anchor.","m");
length("Climbing track",16,2,78,1,"A straight track rises for 78 m along a slope inclined at 16° to the horizontal. Find the gain in height.","m");
length("Shadow of a rod",38,2,15.5,0,"A 15.5 cm rod is held at 38° to a horizontal surface. Find its horizontal projection.");
length("Roof slat",22,2,19,1);
length("Table stand",71,2,32,0);
length("Diagonal rod",54,2,26.5,1);
length("Hinged lid",12,2,43,0);

function missing(name:string,a:number,b:number,h:number,fromC:boolean,cos:boolean,fraction:string){
  const mark=fromC?"C":"A",fn=cos?"cos":"sin",needAB=fromC!==cos;
  const side=needAB?"AB":"BC",known=needAB?"BC":"AB",n=needAB?b:a,m=needAB?a:b;
  ask(name,"B is the right angle of ABC, AC = "+h+" and "+known+" = "+n+". Give "+fn+" "+mark+" as a fraction in lowest terms.",
    "rtMissing",[n,h,Number(needAB),Number(fromC),0],fraction,"Use Pythagoras to find "+side+" first.",
    "~"+side+"=\\sqrt{"+h+"^2-"+n+"^2}="+m+"~.",
    "For "+mark+", "+side+" is "+(cos?"adjacent":"opposite")+". Divide it by AC to obtain "+m+"/"+h+" = "+fraction+".","simplest");
}
missing("A hidden rise",24,7,25,false,false,"7/25");
missing("A hidden base",16,30,34,false,true,"8/17");
missing("Top angle and a short leg",12,35,37,true,false,"12/37");
missing("Switch at the top",9,40,41,true,true,"40/41");
missing("Reduced sine",20,15,25,false,false,"3/5");
missing("Reduced cosine",36,27,45,true,true,"3/5");
missing("A narrow right triangle",11,60,61,false,true,"11/61");
missing("Use the longer leg",48,14,50,true,false,"24/25");
ask("Choose two exact ratios","A right triangle has its right angle at B. The legs AB and BC measure 20 and 21 respectively. Give sin A and cos A in that order, using exact fractions.",
  "rtSides",[20,21,0,0],["21/29","20/29"],"Find the length facing B.","~AC=\\sqrt{20^2+21^2}=29~.","Opposite over hypotenuse gives sin A = 21/29. Adjacent over hypotenuse gives cos A = 20/29.","ordered");

section("Find unknown sides and angles",ratio,4,[142,152],"Choose a ratio from the known pair of sides. Use an inverse function to find an angle.",
  ["Inverse or reciprocal?","The opposite side is 11 cm and the hypotenuse is 15 cm. Then ~\\sin\\theta=11/15~. Use ~\\theta=\\sin^{-1}(11/15)\\approx47.2^\\circ~. The reciprocal 15/11 is a number greater than one and does not give the angle."]);
length("High window",65,1,5.6,2,"A straight ladder reaches a window 5.6 m above level ground and makes 65° with the ground. How long is the ladder?","m");
length("Stair rail",35,0,3.2,2,"A straight rail is inclined at 35° to the horizontal. The horizontal distance between its ends is 3.2 m. Find its length.","m");
length("A sloping shelf",19,2,57,1,"A shelf slopes at 19° to the horizontal. It is 57 cm long along the slope. Find the vertical drop.");
length("A leaning flagpole",8,0,11.2,2,"A straight pole leans 8° from the vertical. Its top is 11.2 m above its foot vertically. Find the pole length.","m");
length("A hinge at the wall",39,2,24,1,"A 24 cm bar forms a 39° angle with a vertical wall. How far does its free end project horizontally from the wall?");
length("A kite in still air",63,2,42,0,"A taut line 42 m long runs to a kite at 63° above the horizontal. Find the kite’s horizontal displacement from the hand holding the line.","m");
length("A vertical panel",72,1,19,2);
length("A projected edge",41,0,23.4,2);
length("A diagonal cut",27,2,44,1);
length("Frame diagonal",57,2,26,0);
length("Upper support",38,1,15.6,2);
length("Arch profile",24,0,31,2);
angle("Rise and span",1,8.4,15,"A cable 15 m long rises 8.4 m. Find its angle with the horizontal.");
angle("Adjacent and sloping sides",2,7.5,12,"The horizontal projection of a 12 cm rod is 7.5 cm. Find the acute angle between the rod and the horizontal.");
angle("Descending walkway",1,3.7,22,"A straight walkway 22 m long drops by 3.7 m. Find its angle below the horizontal.");
angle("A rod against glass",2,14,16,"A 16 cm rod touches a vertical glass pane. The vertical separation of its ends is 14 cm. Find its acute angle with the pane.");
function legsAngle(name:string,a:number,b:number,fromC:boolean,fn:"sine"|"cosine"){
  const h=Math.hypot(a,b),corner=fromC?"C":"A",sin=fn==="sine";
  const leg=fromC===sin?a:b,ans=(Math.atan2(fromC?a:b,fromC?b:a)/rad).toFixed(1);
  ask(name,"ABC is right-angled at B. AB = "+a+" cm, BC = "+b+" cm and AC = "+h+" cm. Use "+fn+" to find angle "+corner+" in degrees to 1 decimal place.",
    "rtSides",[a,b,Number(fromC),0],ans,"AC is the hypotenuse. Find the "+(sin?"opposite":"adjacent")+" leg for angle "+corner+".",
    "The "+fn+" of angle "+corner+" is "+leg+"/"+h+".",
    "Taking the inverse "+fn+" in degrees gives "+ans+"° to 1 decimal place.","precision");
}
legsAngle("A shallow corner",24,7,false,"sine");
legsAngle("A broad corner",12,16,false,"cosine");
legsAngle("Look from C",21,28,true,"sine");
legsAngle("A near-vertical side",36,15,true,"cosine");
legsAngle("A long baseline",63,16,false,"cosine");
legsAngle("A shorter baseline",20,48,true,"sine");
length("Divide to find a diagonal",56,0,7.3,2,"A moving arm reaches 7.3 m horizontally at 56° above the horizontal. Find its full length.","m");

section("Link the triangles",ratio,4,[165],"Use the first result without rounding as an input to the second calculation.",
  ["A shared height","A triangular canopy has a vertical height of 6 m. Its two base angles are 35° and 53°. The foot of the height is between the ends. The width is ~6/\\tan35^\\circ+6/\\tan53^\\circ\\approx13.1~ m."]);
ask("Light on a stand","A spotlight is 2.2 m above level ground. It shines upwards along a straight beam of length 14 m at 27° above the horizontal to a screen. Find the height of the spot above ground in metres to 1 decimal place.",
  "rtLength",[27,2,14,0],(2.2+14*Math.sin(27*rad)).toFixed(1),"Find the rise starting at the light source.","The vertical part of the beam is ~14\\sin27^\\circ~ m.","Add 2.2 m to the full-precision rise. The spot is 8.6 m above the ground.","precision");
ask("Walk · eastward change","A scout walks 12 km on a bearing of 030°. How many kilometres east of the starting point does the scout finish?",
  "rtJourney",[30,12,0],6,"The bearing starts at north. The eastward part is opposite the 30° angle.","Draw a right triangle with hypotenuse 12. The eastward part is ~12\\sin30^\\circ~.","Since sin 30° = 1/2, the displacement is 6 km east.");
ask("Walk · northward change","A scout walks 12 km on 030°. Find the northward displacement in km to 1 decimal place.",
  "rtJourney",[30,12,0],"10.4","North is adjacent to the bearing angle.","The northward part is ~12\\cos30^\\circ=6\\sqrt3~ km.","The result is 10.4 km to 1 decimal place. Check that it is longer than the eastward part.","precision");
ask("Symmetric roof · ridge height","A symmetric roof is 16 m wide. Both slopes make 31° with the horizontal. Find the vertical rise from the eaves to the ridge in metres to 1 decimal place.",
  "rtLength",[31,0,8,0],"4.8","The central perpendicular splits the span into two equal runs.","Each horizontal run is 16 ÷ 2 = 8 m.","The rise is ~8\\tan31^\\circ\\approx4.8~ m.","precision");
ask("Symmetric roof · two rafters","A symmetric roof spans 16 m and both slopes make 31° with the horizontal. Find the combined length of the two sloping rafters in metres to 1 decimal place.",
  "rtLength",[31,0,8,0],(16/Math.cos(31*rad)).toFixed(1),"Work with one 8 m horizontal run and double at the end.","One rafter has length ~8/\\cos31^\\circ~ m.","The combined length is ~16/\\cos31^\\circ\\approx18.7~ m.","precision");
ask("Bridge over a stream","Two straight ramps meet at a point 5 m above level ground. They rise from opposite sides at angles 24° and 42° to the horizontal. Find the distance between their feet in metres to 1 decimal place.",
  "rtLinked",[24,42,5,0],(5/Math.tan(24*rad)+5/Math.tan(42*rad)).toFixed(1),"The vertical height is opposite each base angle.","The two runs are ~5/\\tan24^\\circ~ and ~5/\\tan42^\\circ~ m.","Add the unrounded runs to obtain 16.8 m to 1 decimal place.","precision");
ask("Tent · left run","The vertical height PF of a tent is 3 m. Both ends L and R are on level ground with F between them. The left and right base angles are 35° and 50° respectively. Find LF in metres to 1 decimal place.",
  "rtLinked",[35,50,3,0],"4.3","Use the triangle on the left.","~\\tan35^\\circ=3/LF~.","The left run is ~3/\\tan35^\\circ\\approx4.3~ m.","precision");
ask("Tent · right run","A 3 m high tent has a right-hand slope at 50° to the horizontal. Find the horizontal distance from the foot of the central height to the right edge in metres to 1 decimal place.",
  "rtLinked",[35,50,3,0],"2.5","Use the triangle with a 50° base angle.","The tangent is 3 divided by the right run.","The right run is ~3/\\tan50^\\circ\\approx2.5~ m.","precision");
ask("Tent · fabric length","The tent is 3 m high. Two fabric panels slope down from the ridge at 35° and 50° to the ground. Find the combined length down both slopes in metres to 1 decimal place.",
  "rtLinked",[35,50,3,0],(3/Math.sin(35*rad)+3/Math.sin(50*rad)).toFixed(1),"Each sloping edge is a hypotenuse.","The lengths in metres are ~3/\\sin35^\\circ~ and ~3/\\sin50^\\circ~.","Add before rounding. The combined length is 9.1 m to 1 decimal place.","precision");
ask("Tent · ridge angle","A triangular tent profile has two base angles of 35° and 50°. What angle in degrees do the two sloping panels enclose at the ridge?",
  "rtLinked",[35,50,3,0],95,"Use the complete triangle.","The base angles sum to 85°.","The ridge angle is 180° − 85° = 95°. It need not be a right angle.");
ask("A westward component","A boat travels 18 km on a bearing of 300°. Give the distance it has moved west, as a positive number of km to 1 decimal place.",
  "rtJourney",[300,18,0],"15.6","The angle west of north is 60°.","The signed eastward component is negative. Its magnitude is ~18\\sin60^\\circ~ km.","The boat moves 15.6 km west to 1 decimal place.","precision");

section("Extended · read the unit circle",ratio,2,[175],"Rotate a unit radius anticlockwise from positive x. Its endpoint is (cos θ, sin θ).",
  ["Reflect a radius","The point at 40° and its reflection at 320° have the same x-coordinate and opposite y-coordinates. So cos 320° = cos 40°, while sin 320° = −sin 40°. Test this with the projection switch."]);
ask("Across the vertical axis · sine","A radius at 38° is reflected in the y-axis. Give the new angle between 0° and 360° with the same sine.",
  "rtUnit",[38,1,0],142,"Reflection in the y-axis keeps the height fixed.","The two angles add to 180°.","The reflected direction is 180° − 38° = 142°.");
ask("Across the vertical axis · cosine","If cos θ = 0.6 for an acute θ, find the cosine of 180° − θ.",
  "rtUnit",[53,1,0],-0.6,"The lab uses the nearest degree. Use the exact x-coordinate in the question.","Reflection in the y-axis changes x to −x.","The cosine becomes −0.6. The sign changes while its magnitude stays fixed.");
ask("Across the horizontal axis · cosine","Find the angle other than 64° between 0° and 360° with cosine equal to cos 64°.",
  "rtUnit",[64,1,0],296,"Reflect in the x-axis.","The horizontal coordinate stays the same. The new ray is 64° below the positive horizontal.","360° − 64° = 296°.");
ask("Across the horizontal axis · sine","An acute angle has sine 5/13. Find the sine of its reflection in the x-axis as a fraction in lowest terms.",
  "rtUnit",[23,1,1],"-5/13","Use the model to check the sign. Its angle is rounded to the nearest degree.","Reflection sends (x, y) to (x, −y).","The reflected sine is −5/13.","simplest");
ask("Half a turn · angle","A unit radius starts at 26° and turns a further 180°. At what angle in degrees does it finish?",
  "rtUnit",[26,1,0],206,"Add a half revolution.","A half revolution is 180°.","26° + 180° = 206°. Both coordinates reverse sign.");
ask("Half a turn · tangent","The point for angle θ has coordinates (4/5, 3/5). Find tan(θ + 180°) as a fraction in lowest terms.",
  "rtUnit",[217,1,0],"3/4","Divide the exact vertical coordinate by the horizontal one. The lab uses a rounded angle.","A half turn gives (−4/5, −3/5).","The quotient (−3/5) ÷ (−4/5) is 3/4. Both signs cancel.","simplest");
ask("On a vertical radius","At a turn of 270°, give the horizontal and vertical coordinates of the unit point, in that order.",
  "rtUnit",[270,0,0],[0,-1],"The radius points directly down.","A vertical radius has no horizontal component.","The point is one unit below the origin, so its coordinates are (0, −1).","ordered");
ask("Undefined tangent","Select every angle from 0° to 360° at which tan θ has no value.",
  "rtUnit",[90,1,0],"90°|270°","Look for a zero x-coordinate.","Tangent is y/x. The denominator vanishes on the vertical axis.","At 90° and 270° the radius is vertical. At 0°, 180° and 360° the tangent is zero.",["0°","90°","180°","270°","360°"]);
ask("Optional enrichment · a conserved sum","For any angle θ, find the constant value of ~\\sin^2\\theta+\\cos^2\\theta~.",
  "rtUnit",[52,1,0],1,"Use the radius as the hypotenuse.","The endpoint (x, y) lies on the circle x² + y² = 1.","As x = cos θ and y = sin θ, the squared components sum to 1.");
ask("Solve by matching heights","Give both solutions in degrees of ~\\sin x=\\sin 17^\\circ~ for ~0^\\circ\\leq x\\leq360^\\circ~.",
  "rtUnit",[17,1,0],[17,163],"A positive height occurs above the horizontal axis.","The first solution is 17°. Reflect the point in the y-axis for the second.","180° − 17° = 163°. The two solutions are 17° and 163°.");
ask("Solve by matching widths","Find both angles in degrees between 0° and 360° satisfying ~\\cos x=\\cos 128^\\circ~.",
  "rtUnit",[128,1,0],[128,232],"A negative x-coordinate puts both points left of the origin.","Reflect the radius at 128° in the x-axis.","The other angle is 360° − 128° = 232°. Both 128° and 232° give the required cosine.");
ask("Solve by matching gradients","For ~0^\\circ\\leq x\\leq360^\\circ~, find both values of x in degrees with ~\\tan x=\\tan 117^\\circ~.",
  "rtUnit",[117,0,0],[117,297],"A line through the origin meets the circle at opposite points.","The gradient is unchanged when both coordinates change sign.","The second direction is 117° + 180° = 297°. The pair is 117°, 297°.");
ask("Optional enrichment · missing projection","The point (x, 12/13) lies on the unit circle to the left of the y-axis. Find x as a fraction in lowest terms.",
  "rtUnit",[113,1,0],"-5/13","Use the unit radius and the exact fraction. The model uses a rounded angle.","~x^2=1-(12/13)^2=25/169~.","The x-coordinate must be negative, so x = −5/13.","simplest");

section("Extended · build exact values",exact,3,[188,193],"Halve an equilateral triangle and draw a square diagonal. Use the two triangles without a calculator.",
  ["Two source triangles","Bisect an equilateral triangle of side 2. The legs are 1 and ~\\sqrt3~ with hypotenuse 2. For 45°, take legs 1 and 1 with hypotenuse ~\\sqrt2~. These lengths determine all three ratios at 30°, 45° and 60°."]);
ask("First special angle","Halving an equilateral triangle of side 2 gives a leg of length 1 opposite 30°. Give sin 30° as a fraction in lowest terms.",
  "rtExact",[1,0],"1/2","Use the side across from 30°.","The original side of length 2 is the hypotenuse.","The ratio is 1/2.","simplest");
const half="~\\frac12~",r2="~\\frac{\\sqrt2}{2}~",r3="~\\frac{\\sqrt3}{2}~",third="~\\frac{\\sqrt3}{3}~",root="~\\sqrt3~";
ask("The longer half-triangle leg","Choose the exact value of cos 30°.",
  "rtExact",[1,0],r3,"Find the longer leg using Pythagoras.","Its length is ~\\sqrt{2^2-1^2}=\\sqrt3~.","The ratio of adjacent to hypotenuse is "+r3+".",[half,r2,r3,root]);
ask("A rationalised quotient","Select both exact forms of tan 30°.",
  "rtExact",[1,0],"~\\frac{1}{\\sqrt3}~|"+third,"The adjacent length is √3 and the opposite length is 1.","Tangent is ~1/\\sqrt3~. Multiply numerator and denominator by ~\\sqrt3~.","This gives "+third+", an equivalent exact form.",["~\\frac{1}{\\sqrt3}~",r3,third,root]);
ask("The diagonal of a square","Select every expression equal to ~\\sin45^\\circ~.",
  "rtExact",[2,0],r2+"|cos 45°","A unit square has diagonal √2.","The two legs are equal, so both sine and cosine are ~1/\\sqrt2~.","Rationalising gives "+r2+". The tangent equals 1.",[r2,"cos 45°",half,"1"]);
ask("Equal legs","Evaluate ~\\tan45^\\circ+\\cos0^\\circ~ exactly.",
  "rtExact",[2,0],2,"The tangent of 45° compares equal legs.","tan 45° = 1 and cos 0° = 1.","Their sum is 2.");
ask("Change the reference corner","Give cos 60° as an exact fraction in lowest terms.",
  "rtExact",[3,0],"1/2","Use the 60° corner of half an equilateral triangle.","The shorter leg is adjacent to 60°. Its length is 1 when the hypotenuse is 2.","The ratio is 1/2.","simplest");
ask("A pair of complements","Select both expressions equal to ~\\sin60^\\circ~.",
  "rtExact",[3,0],r3+"|cos 30°","The longer leg faces 60°.","The ratio of that leg to the hypotenuse is "+r3+".","The same leg is adjacent to 30°, so cos 30° has this value too.",[r3,"cos 30°",third,"sin 30°"]);
ask("A steep special angle","Which expression gives the exact value of tan 60°?",
  "rtExact",[3,0],root,"The result exceeds 1.","The opposite and adjacent legs have lengths √3 and 1.","The tangent is ~\\sqrt3/1=\\sqrt3~.",[r2,third,root,"1"]);
ask("An endpoint test","Select all true statements for 90°.",
  "rtExact",[4,0],"sin 90° = 1|cos 90° = 0|tan 90° is undefined","Think of the unit radius pointing up.","The endpoint is (0, 1). The vertical and horizontal projections give sine and cosine.","Division by zero is impossible. The tangent has no value.",["sin 90° = 1","cos 90° = 0","tan 90° = 0","tan 90° is undefined"]);
ask("A horizontal radius","Select the two expressions with value zero when the radius points along positive x at 0°.",
  "rtUnit",[0,0,0],"sin 0°|tan 0°","Use the point (1, 0).","The horizontal component equals 1, while the vertical component is zero.","sin 0° = 0 and tan 0° = 0/1 = 0. The cosine is 1.",["sin 0°","cos 0°","tan 0°","1 + sin 0°"]);
ask("Combine without a calculator","Evaluate ~2\\sin30^\\circ+\\cos0^\\circ-\\tan45^\\circ~ exactly.",
  "rtUnit",[30,1,0],1,"Substitute exact values before calculating.","The three values in the expression are 1/2, 1 and 1.","The result is 2 × 1/2 + 1 − 1 = 1.");

section("Independent check",ratio,5,[197,198,199],"Identify the right ratio, rearrange it and recover an angle.");
ask("Exit · use a cosine","ABC is right-angled at B. AB = 28, BC = 45 and AC = 53. Give cos C as a fraction in lowest terms.",
  "rtSides",[28,45,1,0],"45/53","The hypotenuse is AC.","BC is the adjacent leg for C.","Divide 45 by 53 to obtain 45/53.","simplest");
length("Exit · reverse the projection",43,1,9.5,2,"A cable makes a 43° angle with a horizontal floor and reaches a height of 9.5 m. Find its length.","m");
angle("Exit · inverse tangent",0,11,23,"A straight path rises 11 m over a horizontal run of 23 m. Find the angle it makes with the horizontal.");

export const rightTriangleRatiosDeck=assemble(course[85],groups,cards,{model:"rtSimilar",seed:[12,5,2,1]},{
  hook:"If a ramp is enlarged, what stays the same? Try scaling both legs, then just one.",
  objective:"Identify relative side names, calculate sides and angles in degree mode and connect exact ratios to a unit circle.",
  success:"I can justify a choice of ratio, check the result against the triangle and keep full precision until the final step.",
  codes:"C6.2 / E6.2 · C6.1 / E6.1 · E6.3 · E6.4 (unit-circle connections)",
  homework:"A 6 m ladder makes an angle of 68° with level ground. Draw and label a right triangle, calculate both projections and verify with Pythagoras. For Extended, place the top on a unit circle after rescaling and give the other angle with the same sine.",
  examples,notes:[
    ["Reference angle","The hypotenuse faces 90°. The opposite leg faces the chosen acute angle. The adjacent leg touches that angle."],
    ["Choose the sides","Use O for opposite, A for adjacent and H for hypotenuse. ~\\sin\\theta=O/H~, ~\\cos\\theta=A/H~, ~\\tan\\theta=O/A~."],
    ["Calculator","Use degrees. A known angle gives a ratio. For an unknown angle use an inverse function. Keep the calculator value until the final rounding."],
    ["Linked lengths","Mark the perpendicular distance and find a shared side. For a bearing measured from north, the northward component uses cosine."],
    ["Extended","Rotate anticlockwise from the positive x-axis. The unit point is ~(\\cos\\theta,\\sin\\theta)~. Use symmetry for further solutions. Questions 181 and 185 are optional enrichment."],
    ["Exact values","Use side lengths 1, 1, √2 at 45° and 1, √3, 2 at 30° and 60°. On the axes use the unit point. Never divide by zero."]
  ]
});
