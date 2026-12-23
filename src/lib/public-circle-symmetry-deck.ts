import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const chord="geometry-circle-chords-tangents",radii="geometry-circle-core-theorems",right="trigonometry-pythagoras";

section("Drop a perpendicular",chord,10,[1,2,3,4],"A perpendicular from the centre O to a chord AB bisects the chord at M. Use one half in the right triangle OMA. The perpendicular bisector of AB passes through O.",
  ["A circular frame","A frame has radius 10 cm. A horizontal bar lies 8 cm from its centre. Half the bar measures ~\\sqrt{10^2-8^2}=6~ cm. The full length is 12 cm."]);
ask("Match the halves","A chord AB is 18 cm long. The line OM from the centre is perpendicular to AB at M. Give AM and MB in cm.",
  "csChord",[15,12,0,0,0],[9,9],"Reflect the circle across OM and track A and B.",
  "The reflection sends A to B, so M is the midpoint.","Each half is 18 ÷ 2 = 9 cm.","ordered");
ask("Measure the opening","A chord in a circle of radius 13 cm is 5 cm from O. Give its half-length and then its full length in cm.",
  "csChord",[13,5,0,0,1],[12,24],"The radius is the hypotenuse. The other known side is 5.",
  "The half-length is ~\\sqrt{13^2-5^2}=\\sqrt{144}=12~ cm.",
  "Double the result for the chord, giving 24 cm.","ordered");
ask("Move a second chord","AB and CD are equal parallel chords on opposite sides of O. AB is 7 cm from O. Give the distance of CD from O and then the gap between the chords, both in cm.",
  "csChord",[25,7,7,1,0],[7,14],"Use equality of the chords before adding any distances.",
  "Equal chords of the same circle are equally distant from the centre. Both distances are 7 cm.",
  "The chords are on opposite sides, so the gap is 7 + 7 = 14 cm.","ordered");
ask("Two chords on a wheel","Each of two equal chords has length 16 cm in a circle of radius 17 cm. Give the half-chord and the perpendicular distance from O to each chord in cm.",
  "csChord",[17,15,15,1,1],[8,15],"Bisect 16 before using Pythagoras.",
  "Half a chord is 8 cm. The distance is ~\\sqrt{17^2-8^2}=\\sqrt{225}=15~ cm.",
  "Both chords have this distance because they have equal lengths in the same circle.","ordered");

section("Join the contact points",radii,10,[5,6,7,8],"Tangents PA and PB from the same external point P have equal length. OA and OB meet the tangents at right angles. OP is a mirror of this arrangement.",
  ["Explain the equality","Triangles OAP and OBP are right-angled. They have a common hypotenuse OP and equal radii OA and OB. Pythagoras gives ~PA^2=OP^2-OA^2=PB^2~. As both lengths are positive, PA = PB."]);
ask("A loop of cord","From P, tangents PA and PB touch a circle with centre O. PA = 12 cm and OA = 5 cm. Give PB, then the perimeter of OAPB in cm.",
  "csTangent",[5,12,0,1],[12,34],"Walk round the boundary. OP and AB are not boundary edges.",
  "Equal tangents give PB = 12 cm and both radii are 5 cm.","The perimeter is 5 + 12 + 12 + 5 = 34 cm.","ordered");
ask("Find the external distance","A circle has radius 8 cm and its tangents from P have length 15 cm each. Give the angle OAP in degrees, then OP in cm.",
  "csTangent",[8,15,1,0],[90,17],"A is a point of contact, so OA is perpendicular to AP.",
  "The angle OAP is 90°. The side opposite is OP.",
  "Use ~OP=\\sqrt{8^2+15^2}=17~ cm.","ordered");
ask("Angle at the meeting point","PA and PB are tangents. Angle APB is 64°. Find angle APO and then the smaller angle AOB, both in degrees.",
  "csAngle",[64,1,0],[32,116],"OP divides the angle between the tangents into two equal parts.",
  "Angle APO is 64° ÷ 2 = 32°. In right triangle OAP, angle AOP is 58°.",
  "Double 58° by symmetry to get angle AOB = 116°.","ordered");
ask("Recover the outside angle","Tangents at A and B meet at P. The smaller angle AOB is 108°. Give angle AOP and then angle APB in degrees.",
  "csAngle",[72,0,1],[54,72],"Use the mirror line OP and the two right angles at contact.",
  "The angle AOP is 108° ÷ 2 = 54°. Angle APO is 90° − 54° = 36°.",
  "Angle APB is twice 36°, which gives 72°.","ordered");

section("Locate the centre",chord,11,[9,10,11,12,13],"Two distinct non-parallel chords give two perpendicular bisectors. Their intersection locates the centre even if the circle is incomplete.",
  ["A damaged plate","Three rim points A, B and C remain. Construct the perpendicular bisectors of AB and BC. Their intersection O is equally far from all three rim points. Use OA as the radius to restore the circle."]);
ask("Rebuild a circle","A chord AB has length 30 mm. Its midpoint M is 8 mm from centre O. Give the radius and then the diameter in mm.",
  "csChord",[17,8,0,0,0],[17,34],"Join O to A. The legs of the right triangle are OM and half of AB.",
  "AM is 15 mm. The radius is ~\\sqrt{15^2+8^2}=17~ mm.",
  "The diameter is twice this distance, 34 mm.","ordered");
ask("A second mark","A different chord CD of the same circle has the same length as AB. The midpoint of AB lies 8 mm from O. Give the perpendicular distance from O to CD and the angle in degrees at which its perpendicular bisector meets CD.",
  "csChord",[17,8,8,1,0],[8,90],"The result does not require the chords to be parallel.",
  "Equal chords are equidistant from the centre. The required distance is 8 mm.",
  "The line from O to the midpoint of this non-diameter chord is perpendicular to it, giving 90°.","ordered");
ask("Where can the centre lie?","A horizontal chord has endpoints (−5, 4) and (11, 4). Give the x-coordinate of its midpoint and then the x-coordinate of the circle’s centre.",
  "csChord",[10,6,0,0,1],[3,3],"The perpendicular bisector of a horizontal segment is vertical.",
  "The midpoint has x-coordinate (−5 + 11) ÷ 2 = 3.",
  "The centre lies somewhere on the perpendicular bisector x = 3. Its height needs more information.","ordered");
ask("Choose sufficient evidence","O is the centre and AB is a chord that is not a diameter. M lies strictly between A and B. Which facts would each be sufficient on their own to prove AM = MB? Select all that apply.",
  "csChord",[10,6,0,0,0],"OM is perpendicular to AB|OM bisects angle AOB","OA and OB are always equal. Decide what each extra fact tells you about M.",
  "A perpendicular from the centre bisects the chord. Also OAB is isosceles, so its internal angle bisector from O meets the base at its midpoint.",
  "Knowing only that M is on the chord or that OA equals OB does not locate M.",
  ["OM is perpendicular to AB","OA equals OB","OM bisects angle AOB","M is on the chord"]);
ask("Compare two positions","In one circle, chord AB is 4 cm from O and chord CD is 7 cm from O. The circle has radius 10 cm. Select every correct claim.",
  "csChord",[10,4,7,1,1],"AB is longer than CD|Both perpendicular bisectors contain O","Compare the two right triangles using the same hypotenuse.",
  "The half-lengths squared are 100 − 16 = 84 and 100 − 49 = 51. AB is longer.",
  "Both perpendicular bisectors pass through O. The given distances are different, so the chords are unequal.",
  ["AB is longer than CD","CD is longer than AB","Both perpendicular bisectors contain O","The chords are equal"]);

section("Recover a missing diameter",right,12,[14,15,16,17],"A circular arc rises a measured depth above the middle of its chord. On a minor arc, subtract this depth from the radius to find the distance of the chord from the centre.",
  ["A measuring jig","A chord is 12 cm and the minor arc rises 2 cm. Half the chord is 6 cm. Then ~r^2=(r-2)^2+6^2~. Cancelling the squared terms gives ~4r=40~, hence the radius is 10 cm."]);
ask("Set up the triangle","AB is 16 cm long. M is its midpoint. The minor arc rises 4 cm above M to S, with O, M and S on one line. Give AM in cm and the number to subtract from the radius in cm to find OM.",
  "csDepth",[8,4,0],[8,4],"The centre is on the perpendicular bisector. Use OS = OM + MS.",
  "Half of 16 gives AM = 8 cm. The distance OS is one radius.",
  "As MS = 4 cm, OM is the radius minus 4 cm.","ordered");
ask("Survey a door arch","A circular arch has chord 24 cm and rise 3 cm to the minor arc. Find the radius and then the diameter in cm.",
  "csDepth",[12,3,0],[25.5,51],"Use the legs 12 and r − 3, with hypotenuse r.",
  "The equation ~r^2=144+(r-3)^2~ simplifies to ~6r=153~.",
  "The radius is 25.5 cm and the diameter is 51 cm.","ordered");
ask("Restore the rim","A rim has a chord of 18 cm and depth to its minor arc of 3 cm. Give the distance of the chord from the centre, then the diameter in cm.",
  "csDepth",[9,3,1],[12,30],"Recover the radius first. The first requested answer is shorter than the radius.",
  "Solve ~r^2=9^2+(r-3)^2~ to get ~6r=90~, so r = 15 cm.",
  "The distance is 15 − 3 = 12 cm and the diameter is 30 cm.","ordered");
ask("Two shelves","In a circular display of radius 25 cm, two parallel chords on the same side of O are 40 cm and 48 cm long. Give their distances from O in the stated order, then the gap between them in cm.",
  "csChord",[25,15,7,0,1],[15,7,8],"For each length separately, move AB to its distance. The same-side gap is a difference.",
  "The half-lengths are 20 and 24 cm. The distances are ~\\sqrt{625-400}=15~ and ~\\sqrt{625-576}=7~ cm.",
  "The longer chord lies closer to O. The gap is 15 − 7 = 8 cm.","ordered");

section("Use the mirror in a proof",chord,11,[18,19,20],"Explain why a right angle or equal length is available before using it. Distinguish a radius, a tangent and the hypotenuse.",
  ["A chord between contacts","For tangents PA and PB, both O and P are equidistant from A and B. They therefore lie on the perpendicular bisector of AB. Consequently OP is perpendicular to AB and bisects it."]);
ask("Two identical braces","Tangents PA and PB run from a point 25 cm from the centre of a circle of radius 7 cm. Give PA and then PA + PB in cm.",
  "csTangent",[7,24,1,0],[24,48],"The radius and tangent are perpendicular at contact. OP is opposite the right angle.",
  "Use ~PA=\\sqrt{25^2-7^2}=24~ cm.",
  "The tangents from P are equal, so PA + PB = 48 cm.","ordered");
ask("Find an angle at contact","Tangents PA and PB enclose angle APB = 76°. Join AB. Give angles PAB and OAB in degrees, in this order.",
  "csAngle",[76,1,1],[52,38],"Use equal tangents in triangle PAB. Then split the right angle OAP.",
  "PA equals PB, so the equal base angles are (180° − 76°) ÷ 2 = 52°.",
  "The radius OA is perpendicular to AP. Subtract 52° from 90° to get angle OAB = 38°.","ordered");
ask("A common radius","A chord AB of length 24 cm is 9 cm from O. A second chord CD lies 12 cm from O. Give the radius and then the length of CD in cm.",
  "csChord",[15,9,12,1,0],[15,18],"Use half of AB to find the radius. Use the same radius for CD.",
  "The radius is ~\\sqrt{12^2+9^2}=15~ cm.",
  "Half of CD is ~\\sqrt{15^2-12^2}=9~ cm, giving CD = 18 cm.","ordered");

section("Independent check",chord,6,[21,22,23],"Check a chord, a pair of tangents and an arc depth.");
ask("Exit · short chord","A circle has radius 20 cm. A chord lies 16 cm from the centre. Give the half-chord and then the whole chord in cm.",
  "csChord",[20,16,0,0,0],[12,24],"Find the missing leg of the right triangle.",
  "The half-chord is ~\\sqrt{400-256}=12~ cm.","The full chord is 2 × 12 = 24 cm.","ordered");
ask("Exit · tangent pair","Two tangents from P have total length 32 cm. Their circle has radius 12 cm. Give the length of one tangent and the distance OP in cm.",
  "csTangent",[12,16,0,0],[16,20],"Split the total equally. Find the hypotenuse last.",
  "The tangent lengths are equal, so each is 16 cm.","The centre distance is ~\\sqrt{12^2+16^2}=20~ cm.","ordered");
ask("Exit · arc measurement","A 20 cm chord has a rise of 2 cm to the minor arc above its midpoint. Give the radius and the distance from centre to chord in cm.",
  "csDepth",[10,2,0],[26,24],"Use half the chord and subtract 2 from r to get the other leg.",
  "From ~r^2=100+(r-2)^2~ we get ~4r=104~ and r = 26 cm.",
  "The remaining distance is 26 − 2 = 24 cm.","ordered");

export const circleSymmetryDeck=assemble(course[108],groups,cards,{model:"csTangent",seed:[6,8,1,1]},{
  hook:"How could you find the diameter of a circular window if only a short piece of its rim survives?",
  objective:"Explain circle symmetries and use perpendicular bisectors, equal chords and tangent pairs to find lengths and angles.",
  success:"I can justify my right triangle, choose the correct half-length and recover the diameter from a measured arc.",
  codes:"Extended · E4.8 · C4.1 / E4.1 · C4.7 / E4.7 · C6.1 / E6.1",
  homework:"Draw a circle of radius 5 cm and a chord of length 8 cm. Construct its perpendicular bisector. Put P 13 cm from the centre on that line, draw both tangents and calculate each length. Give a reason for every equality.",
  examples,notes:[
    ["Chords","The perpendicular bisector of a chord contains O. The perpendicular from O to a non-diameter chord bisects it. Equal chords in one circle have equal perpendicular distances from O."],
    ["Pythagoras","For radius r, chord length c and perpendicular distance d, ~r^2=d^2+(c/2)^2~. Restore the whole length after finding the half."],
    ["Tangents","For tangents PA and PB from P, PA = PB. Each tangent is perpendicular to its radius. OP bisects both the angle at P and the smaller central angle AOB."],
    ["Measured arc","With half-chord h and minor-arc depth s, ~r^2=h^2+(r-s)^2~. Expanding cancels the squared radius. A diameter is twice the resulting radius."],
    ["Readings","Lengths in the models are rounded to three decimal places where needed. Use the exact given data in calculations."]
  ]
});
