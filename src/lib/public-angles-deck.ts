import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {measured,type AnglesModel} from "./public-angles-tools";

const {groups,cards,examples,section,ask}=lessonCards<AnglesModel>();
const plane="geometry-plane-figures",construction="geometry-geometrical-constructions",facts="geometry-angle-facts",parallel="geometry-parallel-line-angles";

// 1–17
section("Read the diagram",plane,5,[1,5,8],"Name the arms and vertex and interpret the marks that guarantee a fact.",
  ["Read from the middle","In ~\\angle PQR~, the middle letter Q names the vertex. The arms are rays QP and QR. Reversing the order to RQP names the same marked angle."]);
ask("Find the vertex","Which point is the vertex of ~\\angle AOB~?","turnArms",[15,65,0],"O",
  "Follow the two rays back to their common endpoint.","Both OA and OB start at O.","The vertex is O, the middle letter in AOB.",["A","O","B"]);
ask("Find both arms","Which two rays form the marked angle AOB? Select both.","turnArms",[35,75,0],"OA|OB",
  "Start the name of each ray at the vertex.","The vertex is O. One ray runs from O through A.","The other runs from O through B. These rays are OA and OB.",["AO","OA","AB","OB"]);
ask("Name the same angle","Choose all three-letter names for the marked angle between OA and OB at O.","turnArms",[70,108,0],"AOB|BOA",
  "The vertex belongs in the middle.","Start at A and pass through O to B, or start at B and pass through O to A.","The names AOB and BOA both put O in the middle.",["AOB","ABO","BOA","OAB"]);
ask("Line, ray or segment?","A straight path starts at O, passes through A and continues indefinitely beyond A. What is it?","turnArms",[55,90,1],"Ray OA",
  "How many endpoints does the description give?","There is one endpoint and the direction is from O towards A.","This is ray OA. A segment has two endpoints and a whole line extends in both directions.",["Segment OA","Ray OA","Ray AO","Line OA"]);
ask("Matching arrowheads","In diagram 1 of the marks model, identical arrowheads appear on AB and CD. What fact do they record?","readMarks",[1,25],"The lines are parallel",
  "Look for repeated arrowheads on distinct lines.","The arrowheads are a parallel marking.","The two lines lie in the same plane and will never meet, even if extended.",["The segments are equal","The lines are parallel","The lines are perpendicular"]);
ask("A square in the corner","Diagram 2 shows a little square where two lines meet. Give the marked angle in degrees.","readMarks",[2,-20],90,
  "The square fixes a particular angle, whatever the orientation.","It is a right-angle mark.","A right angle measures 90°.");
ask("Equal strokes","On segment AB the matching strokes in diagram 4 show ~AM=MB~. If AB measures 17 cm, find AM in centimetres.","readMarks",[4,35],8.5,
  "M divides AB into two equal lengths.","The lengths AM and MB add to 17.","Each is ~17/2=8.5~ cm.");
ask("Enough evidence?","Which two facts together prove that CD is the perpendicular bisector of segment AB at M in diagram 3?","readMarks",[3,-15],"AM = MB|CD meets AB at 90°",
  "One fact concerns lengths and the other concerns angles.","Matching ticks put M at the midpoint. The square gives a right angle.","Both the equal halves and the perpendicular intersection are required.",["AM = MB","CD meets AB at 90°","AB = CD","CD is parallel to AB"]);

section("Compare turns",plane,4,[9,15],"Classify a directed turn using right, straight and complete turns as benchmarks.",
  ["Take the long way","Two rays make a smaller angle of 106°. A full turn is 360°, so the other angle is ~360-106=254~ degrees. It is reflex."]);
for(const [title,size,origin,kind,why] of [
  ["A small opening",38,40,"Acute","between 0° and 90°"],["Rotated square corner",90,35,"Right","exactly one quarter-turn"],
  ["Past a quarter-turn",121,85,"Obtuse","greater than 90° but less than 180°"],["Opposite directions",180,10,"Straight","exactly a half-turn"],
  ["Beyond straight",208,30,"Reflex","greater than 180° but less than 360°"],["A turn close to a circle",335,65,"Reflex","25° short of a complete turn"]
] as const){
  ask(title,"The marked turn from OA to OB is "+size+"°. How is this angle classified?","turnArms",[origin,size,0],kind,
    "Compare the turn with 90°, 180° and 360°.","The marked turn is "+why+".","It is a"+(kind==="Acute"||kind==="Obtuse"?"n ":" ")+kind.toLowerCase()+" angle.",
    ["Acute","Right","Obtuse","Straight","Reflex"]);
}
ask("Clockwise detour","A pointer travels 75° anticlockwise from A to B. How many degrees would take it clockwise from A to B instead, in less than one full turn?","turnArms",[15,75,0],285,
  "Both routes together make one turn.","Add the two turn sizes to get 360°.","The clockwise route measures ~360-75=285~ degrees.");
ask("Five eighths of a circle","A handle turns through five eighths of a complete revolution. How many degrees is this?","turnArms",[0,45,1],225,
  "Find one eighth of a turn.","One eighth gives ~360/8=45~ degrees.","Five of these make ~5\\times45=225~ degrees.");
ask("Tilt the drawing","A 63° angle is drawn on a transparent sheet. The whole sheet rotates clockwise through 40°. What is the new size of the marked angle in degrees?","turnArms",[70,63,0],63,
  "Both arms rotate through the same turn.","Rotating the sheet changes the directions of both rays equally.","The opening stays at 63°.");

// 18–54
section("Read from zero",construction,6,[18,21,25],"Estimate, centre the instrument and choose the scale beginning at OA.",
  ["Choose between two readings","A ray crosses the pair 56° and 124°. If your starting arm runs through the zero for the 124° scale and the opening is obtuse, record 124°."]);
ask("Set the instrument","Which actions prepare a protractor to measure AOB? Select both.","angleScale",[1,0,0,1],"Place its centre at O|Align a zero line with OA",
  "Match the centre to the vertex and one baseline to a ray.","The protractor centre belongs exactly at O.","Rotate the instrument until one of its zero directions lies on OA. The other ray determines the reading.",["Place its centre at O","Place its centre at A","Align a zero line with OA","Start at the 90° tick"]);
ask("Estimate before measuring","Before uncovering the scale in diagram 3, decide which interval contains the smaller angle between OA and OB.","angleScale",[3,0,0,0],"90° to 135°",
  "Compare the opening with a square corner.","The opening is larger than a right angle but less than halfway to a straight angle from 90°.","The scale confirms 113°, inside 90° to 135°.",["0° to 45°","45° to 90°","90° to 135°","135° to 180°"]);
ask("A wrong zero","An acute angle has paired protractor readings of 48° and 132°. What is the correct measurement in degrees?","angleScale",[10,0,1,1],48,
  "Use the estimate to check the chosen scale.","Only one reading is smaller than 90°.","The acute angle is 48°.");
for(const [i,name] of ["Right-hand start","Left-hand start","Wide opening","Close to straight","Just beyond a right angle","Just below a right angle","Narrow opening","A long sweep"].entries()){
  const n=measured[i],left=i%2;
  ask(name,"Use protractor diagram "+(i+1)+". Start at OA on the "+(left?"left":"right")+". Measure the smaller angle AOB to the nearest degree.","angleScale",[i+1,0,left,1],n,
    "Move the dotted pointer to OB. The arrows on the reading slider adjust it by one degree.",
    "Read the scale with its zero on OA. The two labels at OB would be "+Math.min(n,180-n)+"° and "+Math.max(n,180-n)+"°.",
    "The angle is "+(n>90?"obtuse":"acute")+", so the reading from OA is "+n+"°.");
}
ask("One small division","There are ten equal spaces from 70° to 80°. OB is three spaces beyond 70° on the correct scale. Give the reading in degrees.","angleScale",[12,70,1,1],73,
  "Divide the change in reading by the number of spaces.","Each space represents ~10/10=1~ degree.","Three such spaces after 70° give 73°.");
ask("Reflected instrument","In diagram 10 the left-hand zero gives a reading of 48°. Mirror the entire diagram, including OA. Give the angle in degrees after reflection.","angleScale",[10,48,1,1],48,
  "The baseline changes sides with the other ray.","A reflection preserves the angle between the arms.","Starting at the new zero still gives 48°.");

section("Two readings on one scale",construction,5,[31,37],"Compare readings on the same scale and account for a displaced starting arm.",
  ["Use a difference","If two rays pass through 32° and 109° on the same scale, the opening between them is ~109-32=77~ degrees. Both readings must start at the same zero."]);
for(const [title,start,end] of [
  ["A shifted baseline",19,124],["A small separation",46,94],["Compare two large readings",126,171],
  ["The labels run backwards",151,47],["Rays across the centre line",81,103],["Both ends tilted",174,11]
] as const){
  const lo=Math.min(start,end),hi=Math.max(start,end),gap=hi-lo;
  ask(title,"Using one fixed protractor scale, ray OA reads "+start+"° and ray OB reads "+end+"°. Find the smaller angle AOB in degrees.","turnArms",[start,gap,Number(end<start)],gap,
    "Measure the separation between the two scale positions.","The lower reading is "+lo+"° and the higher is "+hi+"°.",
    "Subtract on the same scale to get ~"+hi+"-"+lo+"="+gap+"~ degrees.");
}
ask("Check a classmate’s reading","A partner records 79° for an obtuse angle. They read from the wrong zero of a correctly aligned semicircular protractor. Find the intended angle.","angleScale",[14,79,0,1],101,
  "Opposite scales at one tick add to 180°.","The partner used the label for an acute angle.","The correct angle is ~180-79=101~ degrees.");
ask("What went wrong?","A pupil puts the midpoint of the straight edge at A to measure angle AOB. Which adjustment is needed first?","angleScale",[11,0,0,1],"Move the centre to O",
  "Find the vertex from the angle name.","The common endpoint is O, given by the middle letter.","Move the centre to O before aligning the baseline with OA.",["Move the centre to O","Swap 180° and 360°","Read the larger value"]);
ask("Rounding a reading","A digital gauge gives 56.7°. Report this angle to the nearest degree.","angleScale",[15,55,1,1],57,
  "Locate the half-degree boundary.","The reading lies above 56.5° and below 57.5°.","It rounds to 57°.");
ask("Nearly opposite","Inspect diagram 16 with OA starting on the left. How many more degrees would make the opening straight?","angleScale",[16,0,1,1],13,
  "Read from the left-hand zero, then compare with 180°.","The opening measures 167°.","Another ~180-167=13~ degrees completes a straight angle.");

section("Measure a reflex angle",construction,5,[41,48,54],"Calculate the long turn by subtraction or by adding a turn beyond 180°.",
  ["Two checks","A short angle measures 115°. The reflex angle is ~360-115=245~ degrees. Alternatively the long turn extends 65° past straight, giving ~180+65=245~ degrees."]);
for(const [i,n] of [37,68,113,146,92,84,25].entries()){
  const result=360-n;
  ask("Long turn · diagram "+(i+1),"Measure the smaller opening in protractor diagram "+(i+1)+". Find the reflex angle between those same rays in degrees.","angleScale",[i+1,0,1-i%2,1],result,
    "The instrument covers a half-turn. Measure the gap that is outside the requested reflex turn.",
    "The smaller angle measures "+n+"°. A complete turn is 360°.",
    "Subtract ~360-"+n+"="+result+"~ degrees. Check that it exceeds 180°.");
}
for(const [i,n] of [18,41,69,104,152].entries()){
  ask("Beyond a half-turn · "+(i+1),"A ray rotates through a straight angle and then "+n+"° further in the same direction. Find the total turn in degrees.","turnArms",[20,180+n,1],180+n,
    "A straight angle is half a revolution.","Start with 180° and include the extra turn.",
    "The total is ~180+"+n+"="+(180+n)+"~ degrees. The unused gap is "+(180-n)+"°.");
}
ask("Two observers","One observer measures a 132° short angle. Another measures 48° past the extended first arm on the long route. Which methods give the correct reflex angle?","angleScale",[13,0,1,1],"360° − 132°|180° + 48°",
  "Compare subtraction from a whole turn with addition to a half-turn.","Subtracting the short angle gives ~360-132=228~ degrees.","Adding the extension gives ~180+48=228~ degrees. Both agree.",["360° − 132°","180° + 132°","180° + 48°","360° − 48°"]);
ask("Reverse a reflex measurement","The reflex angle at a hinge is 293°. What is the smaller angle in degrees?","turnArms",[10,293,0],67,
  "The two openings complete one revolution.","The two angles must sum to 360°.","The smaller is ~360-293=67~ degrees.");

// 55–68
section("Construct and check",construction,6,[55,59,67],"Draw an angle from a chosen ray, then confirm it by a second measurement.",
  ["Construct a reflex angle","For 249° anticlockwise, draw OA. Measure ~360-249=111~ degrees clockwise from OA to locate B. Mark the long anticlockwise arc and check it passes 180°."]);
ask("Choose a starting point","You are drawing angle AOB of 62°. You have marked O and A. What should you do immediately before marking B?","sweepRay",[62,28,0],"Centre at O and align zero with OA",
  "O is the common endpoint.","Draw ray OA and put the protractor centre at O.","Align zero with OA. Mark the 62° tick on that scale, then draw OB.",["Centre at O and align zero with OA","Centre at A and start at 90°","Put B on the existing ray"]);
for(const [title,goal,now,origin] of [
  ["A small adjustment",43,31,0],["Turn further",118,83,25],["Go back a little",69,85,70],["A tilted half-turn",180,149,45]
] as const){
  const diff=goal-now;
  ask(title,"Draw a "+goal+"° turn anticlockwise from OA. The model starts at "+now+"°. Give the signed adjustment in degrees, positive for anticlockwise.","sweepRay",[goal,now,origin],diff,
    "Subtract the current turn from the target. Drag B and use the slider to finish accurately.",
    "The adjustment is ~"+goal+"-"+now+"="+diff+"~ degrees.",
    "Move "+Math.abs(diff)+"° "+(diff>0?"anticlockwise":"clockwise")+". Check that the marked turn now reads "+goal+"°.");
}
for(const [title,goal,origin] of [
  ["A gate opening",214,0],["A long arm rotation",269,30],["A robot pivot",318,60],["A stage light",192,105]
] as const){
  ask(title,"Construct a "+goal+"° anticlockwise turn. To locate the same final ray with a semicircular protractor, how many degrees clockwise should you measure from OA?","sweepRay",[goal,180,origin],360-goal,
    "Use the short way round for the construction, then mark the long arc.",
    "The two routes together make 360°. The missing angle is ~360-"+goal+"="+(360-goal)+"~ degrees.",
    "Mark the ray "+(360-goal)+"° clockwise from OA. Check that the other arc is "+goal+"°.");
}
ask("Assess the drawing","A partner estimates a turn as acute before drawing 128°. Which correction makes sense?","sweepRay",[128,52,0],"The target is obtuse",
  "Compare 128° with a right angle.","It exceeds 90° but is smaller than 180°.","The target is obtuse. A 52° drawing would indicate the wrong scale.",["The target is acute","The target is obtuse","The target is reflex"]);
ask("One degree either side","A 74° construction is accepted if it differs from the target by at most 1°. Choose every acceptable measurement.","sweepRay",[74,70,0],"73°|74°|75°",
  "Include the limits of the permitted difference.","Subtracting and adding 1° gives the interval from 73° to 75° inclusive.","The three accepted readings are 73°, 74° and 75°.",["72°","73°","74°","75°","76°"]);
ask("From a compass direction","A pointer faces east and turns anticlockwise until it faces north. How many degrees does it turn by the shortest route?","sweepRay",[90,45,0],90,
  "East and north are perpendicular directions.","The shorter turn is a quarter of a full turn.","A quarter of 360° is 90°.");
ask("One straight line","A, O and C are collinear with O between A and C. A new ray OB splits the straight angle into 74° and another angle. Which fact determines the other angle?","lineSectors",[74,20],"Adjacent angles on a straight line sum to 180°",
  "Look at the directions of the two outer rays.","OA and OC point in opposite directions, so the combined turn is straight.","The remaining sector is ~180-74=106~ degrees.",["Vertically opposite angles are equal","Adjacent angles on a straight line sum to 180°","A complete turn is 90°"]);
ask("No common arm","Two straight lines cross, making four angles labelled A, B, C, D in cyclic order. Which angle is vertically opposite A?","crossingPair",[57,20],"C",
  "Opposite sectors do not share a boundary ray.","The neighbours of A are B and D.","The sector across from A is C.",["B","C","D"]);

// 69–92
section("Explain a missing angle",facts,6,[69,75,80],"Choose a straight line, a point or vertically opposite angles as the reason.",
  ["Use two reasons","When two lines cross, an angle of 117° has an opposite angle of 117°. Each neighbour is ~180-117=63~ degrees because the adjacent pair forms a straight angle."]);
for(const [title,a,tilt] of [
  ["The upward ray",57,5],["An inclined straight line",136,35],["A narrow remaining gap",158,-25],["A nearly square split",89,40]
] as const){
  ask(title,"A, O and C lie on one straight line with O between A and C. Angle AOB is "+a+"°. Find angle BOC in degrees.","lineSectors",[a,tilt],180-a,
    "Identify the opposite rays.","The adjacent angles form a straight angle, so they sum to 180°.",
    "The unknown is ~180-"+a+"="+(180-a)+"~ degrees.");
}
ask("Three on a line","Three adjacent angles form a straight angle. The first is 26° and the second is 69°. Find the third in degrees.","lineSectors",[95,0],85,
  "Combine the two known parts first.","Together they use ~26+69=95~ degrees.","The straight angle gives the remainder ~180-95=85~ degrees.");
ask("A line and a perpendicular","One of two adjacent angles making a right angle is 34°. Find the other in degrees.","turnArms",[0,34,0],56,
  "The outside arms are perpendicular.","The two angles sum to 90°.","The second measures ~90-34=56~ degrees.");
for(const [title,a,b,c] of [
  ["At a junction",92,115,76],["Three equal sectors",82,82,82],["A reflex gap",42,31,58],["Almost a full turn",137,84,108]
] as const){
  const sum=a+b+c;
  ask(title,"Four non-overlapping angles fill the space around O. Three measure "+a+"°, "+b+"° and "+c+"°. Find the fourth in degrees.","fullPoint",[a,b,c],360-sum,
    "Use all four angles to make one complete turn.",
    "The given angles total ~"+a+"+"+b+"+"+c+"="+sum+"~ degrees.",
    "Angles at a point sum to 360°. The fourth is ~360-"+sum+"="+(360-sum)+"~ degrees.");
}
ask("Three angles at a crossing","Two lines meet with consecutive angles A, B, C and D. If A measures 71°, give B, C and D in degrees, in order.","crossingPair",[71,-15],[109,71,109],
  "Find one neighbour of A, then use both opposite pairs.","B is ~180-71=109~ degrees. C is vertically opposite A, so it is 71°.","D is vertically opposite B and equals 109°. The four angles total 360°.","ordered");
ask("Reject an impossible sketch","Three sectors of 140°, 119° and 112° are claimed to leave a fourth angle at a point. By how many degrees is the sum already too large?","fullPoint",[140,119,112],11,
  "Compare the sum with a full turn.","The given angles total ~140+119+112=371~ degrees.","They exceed 360° by 11°. The sectors cannot all be separate.");

// 81–92
section("Set up an angle equation",facts,8,[81,85,90],"Translate a geometric reason into an equation and verify the resulting angles.",
  ["Separate the unknown from the angle","Adjacent angles on a straight line are ~(2x+5)^\\circ~ and ~(x+10)^\\circ~. Solve ~3x+15=180~ to get ~x=55~. The angles are 115° and 65°, which add to 180°."]);
for(const [i,[title,relation,first,second,equation,x,p,q]] of ([
  ["Two adjacent labels","a straight angle","2x+12","x+18","3x+30=180",50,112,68],
  ["A subtraction in a label","a straight angle","3x-8","2x+13","5x+5=180",35,97,83],
  ["Inside a square corner","a right angle","x+15","2x","3x+15=90",25,40,50],
  ["Across the vertex","vertically opposite angles","4x+7","6x-15","4x+7=6x-15",11,51,51],
  ["A rotated crossing","vertically opposite angles","3x+9","x+53","3x+9=x+53",22,75,75],
  ["Two ways round a point","a full turn","5x+15","2x-5","7x+10=360",50,265,95],
  ["Constants cancel","a straight angle","2x-6","4x+6","6x=180",30,54,126],
  ["A split right angle","a right angle","3x+5","2x","5x+5=90",17,56,34],
  ["Two equal sectors","vertically opposite angles","2x+28","x+64","2x+28=x+64",36,100,100],
  ["Check the larger angle","a full turn","4x+20","x+15","5x+35=360",65,280,80]
] as const).entries()){
  const opposite=relation==="vertically opposite angles";
  const reason=opposite?"Vertically opposite angles are equal.":"The angles add to "+(p+q)+"°.";
  ask(title,"The angles ~("+first+")^\\circ~ and ~("+second+")^\\circ~ "+(opposite?"are ":"together form ")+relation+". Find x.","angleEquation",[i+1,10],x,
    reason+" Write an equation before substituting a trial value.",
    reason+" This gives ~"+equation+"~.",
    "Solving gives ~x="+x+"~. The angles are "+p+"° and "+q+"°. "+(opposite?"Both are equal.":"Their sum is "+(p+q)+"°."));
}
ask("Find the angle itself","At a crossing, vertically opposite angles are ~(4x+7)^\\circ~ and ~(6x-15)^\\circ~. Give the size of one of those angles in degrees.","angleEquation",[4,8],51,
  "The unknown x is only part of each angle label.","Equating the expressions gives ~2x=22~, so ~x=11~.","Substitute into ~4x+7~ to get ~44+7=51~ degrees.");
ask("Verify a proposed solution","Two adjacent angles on a straight line are ~(3x-8)^\\circ~ and ~(2x+13)^\\circ~. A student suggests ~x=30~. By how many degrees does the sum fall short?","angleEquation",[2,30],25,
  "Evaluate both expressions at the suggested input.","They give 82° and 73°, for a total of 155°.","The total falls short of a straight angle by ~180-155=25~ degrees.");

// 93–109
section("Follow a transversal",parallel,6,[93,96,101],"Identify a pair by position before using a parallel-line property.",
  ["Read the letters","In this model A to D run anticlockwise from the right at the top crossing. E to H follow the same order below. For parallel lines A and E correspond, C and E alternate, and C and F are co-interior."]);
ask("Matching corners","A transversal crosses two parallel lines. A and E occupy the same relative corner at their respective crossings. Name the relationship.","parallelTest",[56,0,1,1],"Corresponding",
  "Trace the same corner at each crossing.","The positions match relative to the transversal and the two lines.","These are corresponding angles. With parallel lines they are equal.",["Corresponding","Alternate interior","Co-interior","Vertically opposite"]);
ask("Inside on opposite sides","C and E lie between two parallel lines on opposite sides of the transversal. What type of pair do they form?","parallelTest",[65,0,3,1],"Alternate interior",
  "Use both the interior position and the change of side.","Both sectors are between the lines, with the transversal separating them.","They are alternate interior angles and have equal measure.",["Corresponding","Alternate interior","Co-interior"]);
ask("Inside on the same side","D and E lie between the parallel lines on the same side of the transversal. Which fact follows?","parallelTest",[68,0,4,1],"Their sum is 180°",
  "Name the pair before choosing a rule.","The two angles are co-interior.","For parallel lines co-interior angles are supplementary. Their sum is 180°.",["They are always equal","Their sum is 180°","Their sum is 360°"]);
ask("Transfer the same corner","Parallel lines are cut by a transversal. A measures 64°. E is its corresponding angle. Find E in degrees.","parallelTest",[64,0,1,1],64,
  "Check the matching arrowheads.","The equal positions give a corresponding pair on parallel lines.","Corresponding angles are equal, so E is 64°.");
ask("Alternate pair on a tilt","C measures 112°. The two lines are parallel and E is the alternate interior angle to C. Find E in degrees.","parallelTest",[112,0,3,1],112,
  "Follow the transversal across the interior strip.","Alternate interior angles are equal on parallel lines.","E therefore measures 112°.");
ask("A supplementary pair","On parallel lines C and F are co-interior angles. If C measures 73°, find F in degrees.","parallelTest",[73,0,3,2],107,
  "The two sectors lie on the same side inside the parallel strip.","Co-interior angles sum to 180°.","Thus ~F=180-73=107~ degrees.");
ask("Opposite, then corresponding","In the displayed parallel-line model B is 128°. Find D at the top crossing and H at the lower one, in degrees and in that order.","parallelTest",[52,0,4,4],[128,128],
  "Use one fact at the top crossing, then transfer the result.",
  "D is vertically opposite B, so D measures 128°.","D and H are corresponding angles on parallel lines. H also measures 128°.","ordered");
ask("An exterior route","The exterior sectors A and G are on opposite sides of a transversal of two parallel lines. A is 118°. Find G in degrees.","parallelTest",[118,0,1,3],118,
  "Use the corresponding sector E at the second crossing.","A and E are corresponding, so E is 118°.","G is vertically opposite E. It is also 118°.");
ask("Two reasons at once","A is 82° in the parallel-line model. Find B, then F, in degrees.","parallelTest",[82,0,2,2],[98,98],
  "B is next to A along a straight line. F corresponds to B.",
  "The straight angle gives ~B=180-82=98~ degrees.","Corresponding angles B and F are equal, so F is 98°.","ordered");
ask("An equation across the strip","The parallel lines make alternate interior angles C and E of ~(2x+10)^\\circ~ and ~(x+44)^\\circ~. Find x.","parallelTest",[78,0,3,1],34,
  "The two angle expressions must be equal.","Solve ~2x+10=x+44~.","Subtract x and then 10 to get ~x=34~. Both angles measure 78°.");

section("Can you prove parallelism?",parallel,5,[103,108],"Test the converse using the type of pair and its exact measurements.",
  ["Use the correct converse","Two corresponding angles are both 84°. Their equality establishes parallelism. Equal vertically opposite angles at one crossing give no information about a second line."]);
ask("A reliable test","Two coplanar lines are crossed by a transversal. Their corresponding angles A and E both measure 72°. What follows?","parallelTest",[72,0,1,1],"The lines are parallel",
  "Check that the two angles are corresponding.","Equality of corresponding angles is a sufficient test for parallel lines.","The lines are parallel by the converse of the corresponding-angle rule.",["The lines are parallel","The lines are perpendicular","There is too little information"]);
ask("Close but different","Corresponding angles are exactly 79° and 76°. Are the two lines parallel?","parallelTest",[79,3,1,1],"No",
  "Compare the exact values.","Parallel lines would require equal corresponding angles.","The measurements differ by 3°. The lines cannot be parallel.",["Yes","No","Only if the diagram is rotated"]);
ask("Check the sum","Two co-interior angles measure 104° and 76°. Which conclusion follows?","parallelTest",[104,0,3,2],"Parallel",
  "Add the two given measures.","The sum is ~104+76=180~ degrees.","The converse of the co-interior property proves the lines parallel.",["Parallel","Perpendicular","No conclusion possible"]);
ask("Too much turn","Co-interior angles are 86° and 99°. By how many degrees does their sum exceed the amount needed for parallel lines?","parallelTest",[86,5,3,2],5,
  "Compare the sum with a straight angle.","The sum is ~86+99=185~ degrees.","It exceeds 180° by 5°, so the two lines are not parallel.");
ask("One crossing is not enough","A and C at the top crossing are both 67°. Does this fact alone prove that the lower line is parallel to the top one?","parallelTest",[67,-13,3,1],"No",
  "Try tilting the lower line without moving A or C.","A and C are vertically opposite at a single crossing, so they are equal regardless of the other line.","This gives no parallelism test. The answer is no.",["Yes","No"]);
ask("Fit the lower line","A transversal makes an angle of 129° with the first line. The corresponding angle on the second line is ~(3x+6)^\\circ~. Find x for parallel lines.","parallelTest",[129,8,1,1],41,
  "Make the corresponding angles equal.","Set ~3x+6=129~ and subtract 6.","Dividing 123 by 3 gives ~x=41~.");
ask("Select sufficient evidence","For two distinct coplanar lines and a transversal, select every fact sufficient to prove the lines parallel.","parallelTest",[58,0,3,1],"Equal alternate interior angles|Corresponding angles both 58°|Co-interior angles of 58° and 122°",
  "Use conditions comparing the two different crossings.",
  "Equal alternate interior angles or equal corresponding angles establish parallelism. Co-interior angles with sum 180° do too.",
  "Here ~58+122=180~. Equality of opposite angles at a single crossing is automatic and proves nothing about the other line.",["Equal alternate interior angles","Corresponding angles both 58°","Co-interior angles of 58° and 122°","Equal vertically opposite angles"]);

// 110–112
section("Exit check",facts,4,[110,111,112],"Read a reflex turn, solve an angle equation and check a parallel pair.");
ask("Exit · Measure the longer route","Read the smaller angle from OA in protractor diagram 12, then give the reflex angle in degrees.","angleScale",[12,0,1,1],287,
  "The pointer measures the short opening. Complete a revolution.","The smaller angle is 73°.","Subtract ~360-73=287~ degrees.");
ask("Exit · Solve for x","Angles ~(2x-6)^\\circ~ and ~(4x+6)^\\circ~ are adjacent on a straight line. Find x.","angleEquation",[7,18],30,
  "Use a straight angle of 180°.","The constants cancel, so ~6x=180~.","This gives ~x=30~. The angles 54° and 126° sum to 180°.");
ask("Exit · Interior partners","The marked D and E sectors are co-interior angles on parallel lines. D measures 117°. Give E in degrees.","parallelTest",[63,0,4,1],63,
  "Decide whether to copy or subtract the given angle.","Co-interior angles on parallel lines sum to 180°.","Hence ~E=180-117=63~ degrees.");

export const anglesDeck=assemble(course[14],groups,cards,{model:"turnArms",seed:[25,120,0]},{
  hook:"One student measures 120° between two rays and a partner gives 240°. Could both be describing the same two rays?",
  objective:"Read diagram marks, measure and draw angles, form an angle equation and use geometric reasons to decide when lines are parallel.",
  success:"I can identify the vertex and arms, choose the starting zero, check a reflex angle and name the fact that justifies a calculation.",
  codes:"C4.1 / E4.1 · C4.2 / E4.2 · C4.6 / E4.6",
  homework:"Draw a 137° angle and mark its reflex partner. Ask someone to measure both using the opposite starting ray. Then draw a transversal crossing two parallel lines, label one angle 58° and justify the other seven.",
  examples,
  notes:[
    ["Name the angle","The middle letter names the vertex. Use the marked arc to distinguish the smaller angle from the reflex angle."],
    ["Read the marks","Identical arrow marks indicate parallel lines. Matching ticks indicate equal lengths. A corner square marks a right angle."],
    ["Measure and draw","Estimate the opening. Place the centre at the vertex. Start at zero on the baseline and read the scale that increases from there."],
    ["Reflex turn","Subtract the smaller angle from 360°. Alternatively extend the starting arm and add the turn beyond 180°."],
    ["Give a reason","Adjacent angles making a straight line sum to 180°. Angles around a point sum to 360°. Vertically opposite angles are equal."],
    ["Parallel tests","Corresponding angles are equal, alternate angles are equal and co-interior angles sum to 180°. For a transversal cutting two lines, each converse gives a test of parallelism."]
  ]
});
