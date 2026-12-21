import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {CirclesModel} from "./public-circles-tools";

const {groups,cards,examples,section,ask}=lessonCards<CirclesModel>();
const terms="geometry-solids-circle-terms",theorems="geometry-circle-core-theorems";
const names=["Radius","Diameter","Chord","Arc","Circumference"];
const regions=["Minor sector","Major sector","Minor segment","Major segment"];

// 1–4
section("From the centre to the edge",terms,8,[1,2,4],"Read endpoints and distinguish a line segment from a curved boundary.",
  ["A straight path","A wheel has centre O. A spoke from O to its rim is a radius. Continuing the same line to the opposite rim gives a diameter, which has two radii end to end."]);
ask("One endpoint at O","A is on the circle and O is its centre. What is the straight line segment OA called?","circleLines",[1,70],"Radius",
  "Identify which endpoint is on the circumference.","O is the centre and A lies on the boundary.","A line segment from the centre to the circumference is a radius.",names);
ask("Two descriptions","The straight segment AC passes through O and both A and C lie on the circle. Select every name that applies to AC.","circleLines",[3,112],"Diameter|Chord",
  "Use the endpoints first, then the position of O.","AC is a chord because it joins two points on the circle.","It passes through the centre, so it is also a diameter. A radius would stop at O.",names);
ask("The whole boundary","A circular sign needs a thin strip all the way round its edge. Which term describes the length to measure?","circleLines",[5,58],"Circumference",
  "Follow the edge until you return to the starting point.","The strip follows the complete curved boundary.","The distance around a circle is its circumference. An arc is a portion of that boundary.",names);
ask("Across a dial","A circular dial has diameter 13.6 cm. The pointer reaches from its centre to the rim. How long is the pointer in cm?","circleLines",[3,84],6.8,
  "The pointer is one radius.","The diameter is made of two radii of equal length.","Each radius measures ~13.6\\div2=6.8~ cm.");

// 5–8
section("Draw with endpoints",terms,9,[5,6,8],"Draw a chord and an arc with the same endpoints, then close the arc in two different ways.",
  ["Choose a path","On paper, mark two points on a circle. Use a ruler for the chord. Trace the circumference between the same points for an arc. The endpoints agree but the paths differ."]);
ask("Draw a chord","Mark A and B on a circle with centre O. Draw the chord AB in the model or on paper. Which instruction gives the required mark?","circleDraw",[0,108],"Join A straight to B",
  "Both endpoints of a chord are on the boundary.","Start at A and use a straight edge to reach B.","Join AB gives a chord. It does not have to go through O.",["Join A straight to B","Join A straight to O","Trace the shorter curve from A to B"]);
ask("Same endpoints, new path","Trace the shorter curved route from A to B along the circle. The points are not at opposite ends of a diameter. What did you draw?","circleDraw",[0,80],"Minor arc",
  "Compare the two routes along the circumference.","A and B split the circumference into two arcs.","The shorter path is the minor arc. The longer path is the major arc.",["Minor arc","Major arc","Chord","Diameter"]);
ask("Close through the centre","Trace the minor arc AB and close it using two radii. Which two straight segments must you draw?","circleDraw",[3,134],"OA and OB",
  "Each radius has one endpoint at O.","Choose one radius for each endpoint of the arc.","OA and OB meet at O and close the arc to form a sector.",["OA and AB","AB and OB","OA and OB","AB alone"]);
ask("Close directly","Start with the minor arc AB. Close it with one straight line to shade the smaller region cut off by the chord AB. What is this region?","circleDraw",[3,120],"Minor segment",
  "Which straight boundary joins the endpoints without visiting O?","The chord AB and the minor arc AB enclose the smaller region.","A region bounded by a chord and its arc is a segment. Here it is the minor segment.",regions);

// 9–12
section("Compare major and minor regions",terms,10,[9,10,12],"Decide whether a boundary uses a chord or two radii. Use the indicated turn to choose the intended arc.",
  ["A larger slice","Two radii make a smaller angle of 74°. The smaller sector uses the 74° arc. The larger sector uses the other ~360^\\circ-74^\\circ=286^\\circ~ turn. Both sectors have two radii on their boundary."]);
ask("Beyond the half-turn","Trace 235° anticlockwise from A to B. The highlighted region closes from B to O and then from O to A. Name the region.","circleBoundary",[235,3],"Major sector",
  "Count the straight parts of the boundary.","The sides OA and OB are radii, so the region is a sector.","The indicated arc covers more than 180°, so this is the major sector.",regions);
ask("Keep the long arc","The highlighted curve from A to B corresponds to a 251° turn. Join B straight back to A. Which region is enclosed?","circleBoundary",[251,4],"Major segment",
  "Decide whether the straight part goes through the centre.","A chord together with an arc bounds a segment.","The 251° turn gives the longer arc. This is the major segment and it contains O.",regions);
ask("Two arcs, one circle","A and B split a circle into two arcs. The minor arc corresponds to a central angle of 96°. Find the reflex central angle of the major arc in degrees.","circleBoundary",[96,1],264,
  "Think of the whole revolution at O.","The angles corresponding to the two arcs sum to 360°.","The reflex angle is ~360-96=264~ degrees.");
ask("The half-turn case","In the model set the turn to 180°. Close the arc via O and then via AB. Why do both methods enclose the same semicircular region?","circleBoundary",[127,3],"AB is a diameter",
  "Look at the position of O relative to A and B.","A half-turn puts A and B at opposite ends of a diameter.","The two radii OA and OB together form exactly the chord AB. Both boundaries are identical.",["The arc is straight","AB is a diameter","A and B coincide","Every segment is a sector"]);

// 13–16
section("A line moves past the circle",terms,9,[13,15],"Count the intersection points of a straight line and a circle. Locate the instant of contact.",
  ["Compare two distances","If a circle has radius 6 cm, a line whose nearest point is 5 cm from the centre cuts the circle twice. At 6 cm it touches once. At 7 cm the line is entirely outside."]);
ask("One common point","Slide the line until it shares exactly one point with the circle. Which word describes this line?","circleContact",[6,15],"Tangent",
  "A line crossing the circle normally meets it at two distinct points.","As the line moves outwards, its two intersections come together.","A line that touches the circle at exactly one point is a tangent.",["Chord","Radius","Diameter","Tangent"]);
ask("Through the disc","A circle has radius 10 units. A straight line passes at a perpendicular distance of 7 units from O. How many points does the line share with the circumference?","circleContact",[7,35],2,
  "Compare the shortest distance with the radius.","Since 7 is less than 10, the line goes through the inside of the circle.","It meets the circumference once on the way in and once on the way out, at two points.");
ask("Find the stopping distance","The radius is 10 units. A rail is 13 units from O. How many units must you move the rail directly towards O for it to become tangent?","circleContact",[13,0],3,
  "A tangent is exactly one radius from the centre.","The perpendicular distance must decrease from 13 to 10.","Move the rail ~13-10=3~ units.");
ask("Rotate the construction","A line is tangent to a circle. Rotate the whole drawing through 65° about the centre. How many common points will the new line and circle have?","circleContact",[10,0],1,
  "Does a rotation change the perpendicular distance?","The rotation preserves both the radius and the perpendicular distance from O to the line.","The new line is still tangent. It has one point of contact.");

// 17–20
section("At the point of contact",theorems,11,[17,18,20],"Draw the correct radius and give a geometric reason before calculating an angle.",
  ["Use the point named in the question","PT is tangent at T. Join O to T. Angle OTP is 90° because a tangent is perpendicular to the radius at contact. If TOP is 36°, triangle OTP gives OPT = 54°."]);
ask("Where is the right angle?","PT is tangent at T to a circle with centre O. Which angle must be a right angle?","circleTangent",[52,0],"OTP",
  "Look for the middle letter naming the contact point.","OT is the radius ending at T. TP is the tangent through T.","These lines are perpendicular at T, so angle OTP is 90°.",["TOP","OPT","OTP"]);
ask("Find the angle at P","PT is tangent at T and angle TOP is 58°. Find angle OPT in degrees.","circleTangent",[58,0],32,
  "Mark the angle between the radius and the tangent.","Angle OTP is 90° by the radius and tangent property.","In triangle OTP the angles add to 180°, giving ~180-90-58=32~ degrees.");
ask("Check a pupil's claim","A pupil says that angle OPT is 90° because OP goes through the centre and PT is tangent at T. What is wrong with this argument?","circleTangent",[47,0],"The radius must end at T",
  "Where do the two lines in the radius and tangent rule meet?","A line through the centre need not be perpendicular to the tangent. The perpendicular radius must reach the contact point.","The radius OT, together with TP, makes the right angle at T. OP goes to P instead.",["The radius must end at T","A tangent never makes a right angle","The circle needs a larger radius"]);
ask("A pair of expressions","PT is tangent at T. Angles TOP and OPT measure ~(2x+6)^\\circ~ and ~(x+9)^\\circ~. Find x.","circleTangent",[56,0],25,
  "The two angles away from T are complementary.","Since OTP = 90°, the other two give ~2x+6+x+9=90~.","Solve ~3x=75~ to get ~x=25~. The angles are 56° and 34°.");

// 21–23
section("A moving point on a semicircle",theorems,8,[21,23],"Explain why a diameter gives a right angle at a third point on the circle.",
  ["Draw a radius to C","AB is a diameter. Draw OC. Let the base angles at A and B be x and y. Equal radii give matching angles at C, so angle ACB is x + y. In triangle ABC, ~2(x+y)=180^\\circ~, so angle ACB is 90°."]);
ask("A right angle without a tangent","AB is a diameter and C is any other point on the upper semicircle. Drag C twice. What is the size of angle ACB in degrees?","circleSemi",[112,0],90,
  "Join C to the centre O. Compare the two pairs of equal radii.","OA = OC and OB = OC. The two angles at C together equal the sum of the angles at A and B.","Those two equal totals add to 180°. Thus angle ACB is 90°, the angle in a semicircle.");
ask("Complete the triangle","AB is a diameter and C lies on the circle. Angle CAB is 37°. Give angle ABC in degrees.","circleSemi",[74,1],53,
  "The angle at C stands on a diameter.","Angle ACB is 90° by the angle in a semicircle theorem.","Hence ~ABC=180^\\circ-90^\\circ-37^\\circ=53^\\circ~.");
ask("Which reason works?","AB is a diameter, O its midpoint and C is another point on the circle. A pupil says ACB is 90° because CA is tangent at A. Replace this with a correct reason.","circleSemi",[128,0],"ACB is an angle in a semicircle",
  "A and C both lie on the circle. Does AC touch the circle at only one point?","CA is a chord. The tangent explanation cannot apply to this line.","A and B are the ends of a diameter and C is on the circumference. Angle ACB is in a semicircle and therefore measures 90°.",["ACB is an angle in a semicircle","CA and CB are always equal","Every chord is a diameter"]);

// 24–26
section("Exit check",theorems,5,[24,25,26],"Read the boundary, identify a tangent and justify one last angle.");
ask("Exit · Read the boundary","A small shaded region is enclosed by the shorter arc AB and the straight segment AB. Give its name.","circleBoundary",[76,4],"Minor segment",
  "Count the number of straight edges on the shaded region.","There is one chord and one arc, so the region is a segment.","The shorter arc gives the minor segment.",regions);
ask("Exit · A 20 cm disc","A circular disc has diameter 20 cm. A line is 10 cm from the centre at its nearest point. How many points does it share with the circumference?","circleContact",[10,48],1,
  "Convert the given diameter to a radius.","The radius is ~20\\div2=10~ cm. This equals the distance from the centre to the line.","The line is tangent, so the number of common points is one.");
ask("Exit · Angle at the centre","PT is tangent to the circle at T. O is the centre and angle OPT is 41°. Find angle TOP in degrees.","circleAtP",[41,0],49,
  "The right angle is at T, not at P.","The tangent is perpendicular to OT at T, so OTP is 90°.","Subtract the other two angles from 180° to get ~180-90-41=49~ degrees.");

export const circlesDeck=assemble(course[18],groups,cards,{model:"circleDraw",seed:[3,110]},{
  hook:"A and B stay fixed on a circle. How many ways can you connect them? Which of those paths could enclose a shaded region together?",
  objective:"Name and draw the parts of a circle, compare their boundaries, investigate tangency and use two circle facts to justify right angles.",
  success:"I can distinguish a chord from an arc and a segment from a sector. I can say exactly why a right angle is at a point of contact or on a semicircle.",
  codes:"C4.1 / E4.1 · C4.7 / E4.7",
  homework:"Draw a circle with centre O and radius 4 cm. Label a diameter AB and a point C elsewhere on the circle. Draw a tangent at C and mark its right angle. In a second copy shade the minor segment cut off by AC. Explain the difference between the two right-angle rules.",
  examples,
  notes:[
    ["Straight lines","A radius joins the centre to a point on the circle. A chord joins two points on the circle. A diameter is a chord through the centre and is twice the radius."],
    ["Curved paths","The circumference is the boundary of the circle or the distance round it. An arc is part of this boundary. A diameter separates two equal semicircular arcs."],
    ["Shaded regions","A sector has an arc and two radii. A segment has an arc and its chord. Use the indicated arc to distinguish the smaller (minor) from the larger (major) region."],
    ["Contact","A tangent has exactly one point in common with the circle. A secant crosses the circle at two distinct points."],
    ["Right angle at contact","Join the centre to the point of contact. This radius is perpendicular to the tangent there."],
    ["Right angle on the circle","If AB is a diameter and C is a third point on the circumference, angle ACB is 90°. The two arms of this angle are chords."]
  ]
});
