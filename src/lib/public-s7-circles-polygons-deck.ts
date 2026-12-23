import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-shapes-lines",shapes="lower-0862-s7-polygons-symmetry";

section("Name the parts precisely",reader,10,[1,2,3,4],"Label a circle and distinguish straight joins from a curved boundary. Keep your labelled drawing for the next construction.",
  ["A string and a pencil","Fix one end of a 4 cm string at O. Move the other end with the string taut. The pencil traces the circumference. Each straight position of the string is a radius. Two opposite positions form an 8 cm diameter."]);
ask("A compass mark","The point of a compass stays fixed at O while the pencil travels all the way round. Which two names describe O and the complete curve drawn, in that order?","circleLines",[6,72],"Centre and circumference",
  "Separate the fixed point from the pencil path.","O is the centre. Every pencil position is the same distance from it.","The entire curved boundary is the circumference. The radius describes the straight distance from O to the curve.",["Centre and diameter","Radius and chord","Centre and circumference","Circumference and centre"]);
ask("Two jobs for one segment","Points A and C are on a circle and their straight join passes through its centre O. Select all the correct names for the full segment AC.","circleLines",[3,100],"Chord|Diameter",
  "First check both endpoints. Then check the centre.","A straight join between two points on the circumference is a chord.","Passing through O makes AC a diameter as well. OA is only half this segment.",["Radius","Chord","Diameter","Tangent","Circumference"]);
ask("A round window","The distance from the centre of a round window to its edge is 37 cm. Find the diameter and then the length of one radius of a different window whose diameter is 94 cm. Answer in cm.","circleLines",[1,125],[74,47],
  "A diameter consists of two radii end to end.","The first diameter is ~2\\times37=74~ cm.","The other radius is ~94\\div2=47~ cm.","ordered");
ask("As B slides","Keep A fixed on the circumference and move B along the top arc, never reaching A or its opposite point. Select everything that always describes straight segment AB.","circleDraw",[2,84],"It is a chord|Its endpoints lie on the circumference",
  "Does the straight segment really follow the curve?","A and B remain on the circle. Their straight join is always a chord.","Without opposite endpoints it cannot be a diameter. It meets the circle at two points and cannot be a tangent.",["It is a chord","It is a diameter","Its endpoints lie on the circumference","It is a tangent","It is part of the curved boundary"]);

section("Slide a straight line",reader,8,[5,6,7],"Test when a line crosses, touches or misses. Distinguish the complete line from the segment between two crossing points.",
  ["A moving ruler","Hold a ruler along the edge of a round lid. At the instant when its edge just touches the lid, the edge is tangent to the circle. Slide it a little inwards to see two crossing points."]);
ask("A single contact","An endless straight line meets a circle at exactly one point. Which word names this line?","circleContact",[10,35],"Tangent",
  "A chord needs two distinct endpoints on the circle.","The line touches the circle without passing through its interior.","A line with exactly one point in common with the circle is a tangent.",["Chord","Diameter","Tangent","Radius"]);
ask("Draw the three cases","Draw a circle of radius 10 cm with centre O. Draw three parallel lines with shortest distances 8 cm, 10 cm and 12 cm from O. Record the number of points on the circle met by each line, in order. Mark the tangent.","circleContact",[8,0],[2,1,0],
  "Compare each shortest distance with the radius.","At 8 cm the line passes through the inside and crosses twice. At 10 cm the line just touches and is the tangent.","At 12 cm every point on the line is outside the circle. The counts are 2, 1 and 0.","ordered");
ask("Complete the labelled diagram","Draw two different diameters AC and BD meeting at O. Join A to B and draw a tangent at C. Count the radii ending at the four labelled points, the full chords actually drawn, and the tangents, in order. Label the circumference too.","circleLines",[2,115],[4,3,1],
  "Include both diameters in your chord count. Count only drawn joins.","The radii are OA, OB, OC and OD. Chords AC and BD go through O, while AB does not.","There are four radii, three chords and one tangent. The circumference is the entire curved boundary.","ordered");

section("From points to polygons",reader,17,[8,9,10,11,12,13],"Use a ruler, compasses and a protractor. Number the points clockwise from 0 at the top. Draw each construction before using the model.",
  ["Equal steps","Mark eight points at equal intervals, with 45° between neighbours. Join 0 to 2, then 4, then 6 and back to 0. Four equal chords with a 90° step form a square."]);
ask("Build a square","Draw a circle of radius 4 cm. Draw two perpendicular diameters. Join neighbouring endpoints in order. Enter the number of sides, the angle at the centre between neighbouring endpoints in degrees, and the length of a diagonal in cm.","s7CircleSteps",[4,1,0,1],[4,90,8],
  "Look at the four angles around the centre. Which segments run between opposite vertices?","The two lines form four 90° angles. Neighbouring points are equally spaced. The four chords form a square.","Each diagonal of the square is a diameter, so it measures ~2\\times4=8~ cm.","ordered");
ask("Walk the compass","Draw a circle of radius 3 cm. Keep the same compass opening. Starting at 0, step along the rim in one direction until you return. Join consecutive marks. Give the number of steps, the length of one side in cm and the perimeter in cm.","s7CircleSteps",[6,1,0,0],[6,3,18],
  "Join two consecutive marks to the centre. Compare all three lengths.","Two radii and one compass step make an equilateral triangle, so each step turns through 60°. Six steps fill 360°.","The hexagon has six sides, each 3 cm long. Its perimeter is 18 cm.","ordered");
ask("A new shape on six marks","On a fresh copy of your six evenly spaced marks, join 0 to 2 and keep stepping by two intervals. Enter the next two point numbers, including the return to the start, then the number of sides in your shape.","s7CircleSteps",[6,2,1,0],[4,0,3],
  "There is no point numbered 6. Continue round the circle.","The route is ~0\\to2\\to4\\to0~. Each chord steps through two equal intervals.","The three equal chords form an equilateral triangle. The missing points in the route are 4 and 0.","ordered");
ask("When a walk collapses","With six evenly spaced points on a circle start at 0 and jump three intervals each time. Why does this fail to make a polygon?","s7CircleSteps",[6,3,0,1],"It retraces one diameter",
  "Find the mark opposite 0 and the mark opposite that one.","The first join goes from 0 to 3, passing through the centre. The next goes from 3 back to 0.","This retraces one diameter. Two points cannot enclose a polygon.",["Three intervals are too short","It retraces one diameter","The points are not on a circle","It draws a triangle with unequal sides"]);
ask("Construct an octagon","Draw two perpendicular diameters. Bisect each of the four angles at the centre. Join neighbouring marks on the circumference. Enter the angle between neighbouring radii in degrees, the number of vertices and the number of opposite vertex pairs.","s7CircleSteps",[8,1,0,1],[45,8,4],
  "Each right angle has been split equally.","A half right angle is 45°. Eight equal steps of 45° fill one turn.","There are eight vertices, paired across four diameters.","ordered");
ask("Choose the square route","There are 12 evenly spaced marks on a circle. Start at 0 and move clockwise by a fixed number of intervals. Which step below traces a square in exactly four joins?","s7CircleSteps",[12,1,0,1],"3 intervals",
  "A square needs a quarter-turn from one radius to the next.","Each interval is 30°. A 90° angle therefore contains three intervals.","The route is ~0\\to3\\to6\\to9\\to0~.",["2 intervals","3 intervals","4 intervals","6 intervals"]);

section("A gallery of three regular polygons",shapes,17,[14,15,16,17,18,19],"Sketch a triangle, a pentagon and a hexagon, each regular. Mark equal lengths, equal angles, mirrors, parallel pairs and the first matching turn.",
  ["A useful test","A regular polygon has equal sides and equal angles. In a regular octagon each step round the outside turns you through ~360/8=45~ degrees. The inside angle is ~180-45=135~ degrees."]);
ask("First sketch","For the regular triangle in your gallery give the number of equal sides, the size of each inside angle in degrees, the number of mirrors and the rotational order.","s7PolygonFacts",[3,0,0],[3,60,3,3],
  "A regular triangle is equilateral. Share its angle sum equally.","The three sides match. Each inside angle is ~180/3=60~ degrees, an acute angle.","Each vertex gives a mirror through the opposite midpoint. There are three mirrors and order 3.","ordered");
ask("Five sides","On the regular pentagon mark a mirror through each vertex. Enter the number of distinct mirrors, the first positive matching turn in degrees and the number of pairs of parallel sides.","s7PolygonFacts",[5,0,0],[5,72,0],
  "Trace each mirror from a vertex to the midpoint of an opposite side.","The five vertices give five mirrors. One turn between neighbours is ~360/5=72~ degrees.","An opposite parallel side would be halfway round the five sides. There is no whole number of side steps for this, so the count is zero.","ordered");
ask("Six sides","Select every property of the regular hexagon in your gallery. Mark evidence for each one on the sketch.","s7PolygonFacts",[6,0,0],"Six equal sides|Six obtuse inside angles|Three pairs of parallel sides|Six mirrors",
  "Each direction change at a vertex is 60°. The inside angle completes a straight angle with it.","Regularity gives six equal sides and six 120° angles. Each side is parallel to its opposite.","Three mirrors join opposite vertices and three join opposite side midpoints. The first matching turn is 60°, so the order is six.",["Six equal sides","Six obtuse inside angles","Three pairs of parallel sides","Six mirrors","Order three"]);
ask("Check what regular means","Select all the shapes that must be regular. Give a counterexample for each rejected rule.","syMirror",[4,0,0,0,0],"A square|A triangle with all three sides equal",
  "Check both side lengths and angles. For triangles one condition forces the other.","A square has four equal sides and four right angles. An equilateral triangle has three equal 60° angles.","A non-square rhombus has unequal angles. A non-square rectangle has unequal sides. Neither one test alone is enough for quadrilaterals.",["A square","Any quadrilateral with four equal sides","A triangle with all three sides equal","Any quadrilateral with four equal angles"]);
ask("Add an eight-sided border","A regular octagon has perimeter 68 cm. Enter one side length in cm, the number of pairs of parallel sides and the number of mirrors that pass through opposite side midpoints.","s7PolygonFacts",[8,0,0],[8.5,4,4],
  "Use equal sharing for the sides. Pair up the eight side midpoints.","Each side measures ~68/8=8.5~ cm. Each of four pairs of opposite sides is parallel.","The four pairs of midpoints give four mirrors. The other four mirrors pass through vertices.","ordered");
ask("Round is not a polygon","A regular 120-sided outline looks circular on a screen. Enter the number of straight sides on this polygon, the turning angle in degrees at one corner and the number of straight sides on a circle. Explain the difference.","polyChart",[120],[120,3,0],
  "A magnified view of a polygon still has a corner at every vertex.","The polygon has 120 straight sides with ~360/120=3~ degrees of turn each.","A circle has a curved boundary with no straight sides or vertices. It is not a polygon.","ordered");

section("Independent check",shapes,8,[20,21,22],"Name the object, predict a construction and use two different properties of a regular polygon.");
ask("Exit · two points on the circle","A segment joins two distinct points on a circle but misses its centre. An endless line meets the same circle once. Name the segment and then the line.","circleContact",[10,120],"Chord, tangent",
  "Check the number of endpoints on the circle for the segment and contact points for the line.","The segment is a chord but cannot be a diameter because the centre is not on it.","Exactly one meeting point makes the line a tangent.",["Radius, diameter","Diameter, chord","Chord, tangent","Tangent, chord"]);
ask("Exit · from ten marks","Start at 0 on ten equally spaced points, joining every second point. How many different points have you used on first returning to 0? Give this count, then the angle at the centre for a single step in degrees.","s7CircleSteps",[10,2,0,0],[5,72],
  "List the visited labels without repeating the starting label.","The five points are 0, 2, 4, 6 and 8. The last chord returns to 0.","Two intervals give ~2\\times36=72~ degrees. The shape is a regular pentagon.","ordered");
ask("Exit · recognise the shape","A regular polygon first matches after a 30° turn. Give the number of sides, the number of mirrors and the number of pairs of parallel sides.","s7PolygonFacts",[12,0,0],[12,12,6],
  "Divide the full turn into 30° steps.","Twelve steps fill 360°. The polygon is a regular dodecagon with twelve mirrors.","The sides pair up across the centre to make six parallel pairs.","ordered");

export const circlesPolygonsDeck=assemble(lowerLessons[40],groups,cards,{model:"s7CircleSteps",seed:[6,1,0,1]},{
  hook:"Mark six points equally around a circle. Can the same six marks produce a triangle, a hexagon and a single straight segment?",
  objective:"Identify six parts of a circle. Construct and describe regular polygons using sides, angles, parallel lines and symmetry.",
  success:"I can label a circle, use equal steps to construct polygons and explain why both equal sides and equal angles matter.",
  codes:"7Gg.03 · 7Gg.01 · TWM.05",
  homework:"Draw a circle and label its centre, radius, diameter, circumference, a different chord and a tangent. Draw three regular polygons beside it. Show a property shared by all three and one that distinguishes each. Explain why adding more sides never makes a polygon a circle.",
  examples,notes:[
    ["Circle","Every point on the circumference is one radius from the centre."],
    ["Chord","A chord has both endpoints on the circumference. A diameter is a chord through the centre and measures twice the radius."],
    ["Tangent","A tangent is a straight line with just one point in common with the circle."],
    ["Regular","All sides and all inside angles must be equal. A regular polygon with n sides has n mirror lines and rotational order n."],
    ["Turn","One step round the centre of a regular polygon turns through 360° divided by the number of sides."]
  ]
});
