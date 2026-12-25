import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-rotations-enlargements";

const sweep="s8RotationSweep",hunt="s8RotationHunt";
const pt=(x:number,y:number)=>"("+x+", "+y+")";
function rotate(title:string,x:number,y:number,h:number,k:number,angle:number,cw:number,a:number,b:number){
  const dir=cw?" clockwise":" anticlockwise";
  ask(title,"Rotate ~P"+pt(x,y)+"~ through "+angle+"°"+dir+" about ~"+pt(h,k)+"~. Give P′, x then y.",sweep,[x,y,h,k,angle,cw,0],[a,b],
    "Measure the displacement from the centre before turning it.",
    "From the centre to P the move is ~"+pt(x-h,y-k)+"~. Turning it gives ~"+pt(a-h,b-k)+"~.",
    "Add the new move to the centre. The image is ~P'"+pt(a,b)+"~.","ordered");
}
section("Pin the centre",reader,10,[1,2,3,5,6],
  "A rotation needs a centre, an angle and a direction. Place the pin at the centre. Trace the point and turn the paper through the required angle. The distance to the pin stays fixed.",
  ["Turn a ray","A point is four units to the right of (1, 2). Turn it 90° anticlockwise. It is now four units above (1, 2), at (1, 6)."]);
ask("A complete instruction","Which instruction locates the image of any labelled triangle uniquely?",sweep,[2,1,0,0,90,1,1],"90° clockwise about (0, 0)",
  "Look for the size and direction of the turn and the position of the pin.","A quarter-turn could be left or right and could use many different centres.","Only one instruction fixes all three choices.",["90° clockwise","90° about (0, 0)","90° clockwise about (0, 0)"]);
rotate("Quarter-turn from east",6,1,2,1,90,0,2,5);
ask("Compare radii","A rotates 90° clockwise about C(−2, 3). Its starting point is (−2, 8). Find the distance from C to its image.",sweep,[-2,8,-2,3,90,1,0],5,
  "Track the fixed radius.","The initial distance from C is ~8-3=5~ units.","Rotation preserves that distance, so the image is five units from C.");
rotate("From above to the right",-2,8,-2,3,90,1,3,3);
rotate("A half-turn around the origin",-3,7,0,0,180,0,3,-7);
rotate("Three quarters of a turn",4,2,0,0,270,0,2,-4);

section("Turn whole shapes",reader,13,[7,8,10,12,14,15],
  "Use the same centre, angle and direction for every vertex. For a 90° anticlockwise turn, a move of x across and y up becomes ~(-y,x)~. Clockwise it becomes ~(y,-x)~. Apply this to the displacement from the pin.",
  ["A pin away from zero","With centre (2, 1) the point (5, 3) is three right and two up. A clockwise quarter-turn changes that to two right and three down. Add the centre to reach (4, −2)."]);
rotate("Use a different pin",5,-1,2,-3,90,0,0,0);
const tri="Triangle ABC has A(1, 2), B(5, 2), C(1, 4). ";
for(const [i,[x,y,a,b]] of [[1,2,-2,1],[5,2,-2,5],[1,4,-4,1]].entries()){
  const l="ABC"[i];
  ask("Turn corner "+l,tri+"Rotate it 90° anticlockwise about the origin. Give the image of "+l+", x then y.",sweep,[1,2,0,0,90,0,1],[a,b],
    "Rotate the move from the origin. Right becomes up and up becomes left.",
    "The move "+x+" right and "+y+" up becomes "+y+" left and "+x+" up.",
    "Plot ~"+l+"'"+pt(a,b)+"~.","ordered");
}
ask("Where is the right angle?",tri+"Rotate 90° anticlockwise about (0, 0). The original right angle is at A. Which image vertex contains it?",sweep,[1,2,0,0,90,0,1],"A′",
  "The corner labels travel with the shape.","Rotation preserves the size of every angle.","The right angle at A moves to A′.",["A′","B′","C′"]);
ask("A fixed vertex",tri+"Rotate about B through 90° clockwise. Give B′, x then y.",sweep,[1,2,5,2,90,1,1],[5,2],
  "Which point holds the pin?","B is the centre, so its displacement from the pin is zero.","The vertex stays at (5, 2).","ordered");
ask("Rotate the opposite corner",tri+"Rotate about B through 90° clockwise. Give C′, x then y.",sweep,[1,2,5,2,90,1,1],[7,6],
  "Find the move from B to C.","From B, the displacement is (−4, 2). A clockwise quarter-turn gives (2, 4).","Add (2, 4) to (5, 2) to obtain (7, 6).","ordered");
ask("An equivalent instruction","Which turn about the same centre gives the same image as a 90° clockwise rotation?",sweep,[2,1,-1,1,90,1,2],"270° anticlockwise",
  "A complete revolution is 360°.","Turning one quarter clockwise reaches the same place as turning three quarters anticlockwise.","Three quarters of 360° is 270°.",["90° anticlockwise","180°","270° anticlockwise"]);
rotate("A fractional centre",1,-2,2.5,1.5,180,1,4,5);

section("Find a missing centre",reader,14,[16,18,19,20,22,23],
  "For a half-turn the centre is halfway between any point and its image. For a quarter-turn, draw the perpendicular bisector. Try a pin half the length of the join away from its midpoint along that bisector. Check the direction before choosing the side.",
  ["Two possible pins","A moves from (0, 0) to (4, 0). A half-turn uses (2, 0). For a quarter-turn try (2, 2) or (2, −2). The first gives an anticlockwise turn and the second a clockwise turn."]);
function centre(title:string,x:number,y:number,u:number,v:number,m:number,a:number,b:number){
  const dir=["90° anticlockwise","90° clockwise","180°"][m];
  ask(title,"A "+dir+" rotation sends ~"+pt(x,y)+"~ to ~"+pt(u,v)+"~. Give the centre, x then y.",hunt,[x,y,u,v,m,0],[a,b],
    x===u&&y===v?"In this quarter-turn the centre is the only fixed point.":m===2?"The centre is halfway along the join.":"Mark the midpoint. Try both sides of the perpendicular bisector.",
    "The join has midpoint ~"+pt((x+u)/2,(y+v)/2)+"~. "+(m===2?"This is the pin.":"Test the pin at ~"+pt(a,b)+"~ in the stated direction."),
    "From ~"+pt(a,b)+"~, turning the displacement ~"+pt(x-a,y-b)+"~ through "+dir+" gives ~"+pt(u-a,v-b)+"~. This lands on the required image.","ordered");
}
centre("A horizontal join",-2,4,8,4,2,3,4);
centre("A sloping join",-3,1,6,8,2,1.5,4.5);
centre("A right turn from a horizontal pair",1,3,7,3,1,4,0);
centre("Use the other side",1,3,7,3,0,4,6);
centre("A vertical pair",2,-3,2,5,0,-2,1);
centre("Find a pin off both axes",-1,3,5,1,0,3,5);
centre("Check a second direction",-1,3,5,1,1,1,-1);
centre("A fixed labelled point",3,-2,3,-2,0,3,-2);
ask("Confirm with another pair","A half-turn sends A(−2, 4) to A′(8, 4) and B(1, 0) to B′(5, 8). Which point is the common centre?",hunt,[1,0,5,8,2,1],"(3, 4)",
  "Compute the midpoint of each join.","The mean coordinates of A and A′ are 3 and 4.","The means for B and B′ are also 3 and 4, so the same centre works.",["(0, 0)","(3, 4)","(5, 4)"]);
ask("Two centres proposed","One pair of corresponding points requires centre (1, 3) for a half-turn. Another pair joins (0, 1) to (4, 5). Can one half-turn work for both?",hunt,[0,1,4,5,2,1],"No, the second centre is (2, 3)",
  "Check the midpoint of the second pair.","The second midpoint is ~((0+4)/2,(1+5)/2)=(2,3)~.","The centres differ. A single half-turn must use one centre.",["Yes, both have y = 3","No, the second centre is (2, 3)","Yes, the order can be reversed"]);

section("Describe a rotation completely",reader,11,[26,28,30,32],
  "Choose an original point and its labelled image. Follow the radius from one to the other and confirm the motion on a second point. If giving a half-turn, the centre and angle already determine the final image.",
  ["Read a quarter-turn","A radius pointing east finishes south. A second radius pointing north finishes east. Both agree with 90° clockwise. Add the centre to finish the description."]);
const named=(title:string,origin:string,from:string,to:string,seed:number[],answer:string)=>
  ask(title,"About "+origin+", a radius pointing "+from+" finishes pointing "+to+". Choose the smallest positive angle and direction.",sweep,seed,answer,
    "Trace the shorter circular route from the first ray to the second.",
    "Keep the pin at "+origin+" while the ray turns from "+from+" to "+to+".",
    "The required rotation is "+answer+" about "+origin+".",["90° clockwise","90° anticlockwise","180°"]);
named("Gallery · east to south","(1, 2)","east","south",[4,2,1,2,90,1,0],"90° clockwise");
named("Gallery · south to east","(−1, 0)","south","east",[-1,-4,-1,0,90,0,0],"90° anticlockwise");
named("Gallery · west to east","(3, 1)","west","east",[-2,1,3,1,180,0,0],"180°");
named("Gallery · north to west","(2, 2)","north","west",[2,6,2,2,90,0,0],"90° anticlockwise");
named("Gallery · west to north","(0, −3)","west","north",[-4,-3,0,-3,90,1,0],"90° clockwise");
ask("Complete the description","The point (4, 1) rotates to (1, 4) around (1, 1). Choose the full description of the shorter turn.",sweep,[4,1,1,1,90,0,0],"90° anticlockwise about (1, 1)",
  "Start from the pin and look along the initial radius.","The radius goes from three right to three up.","That is a 90° anticlockwise turn about (1, 1).",["90° clockwise about (1, 1)","90° anticlockwise about (1, 1)","90° anticlockwise about (0, 0)"]);
ask("A half-turn description","Which detail can be omitted when describing a 180° rotation of a labelled shape?",sweep,[1,2,-2,1,180,0,1],"Direction",
  "Compare clockwise and anticlockwise sweeps of 180°.","Both reach the point opposite the start.","The direction can be omitted for a half-turn. The centre still matters.",["Centre","Angle","Direction"]);

section("Sort by properties",reader,7,[33,34,35],
  "A rotation is a rigid motion. It preserves lengths, angles and the order around a polygon. A non-zero rotation of less than one full turn fixes its centre and moves every other point.",
  ["Check a false rotation","If one side has length 6 before and 7 after a proposed turn, there is no need to test centres. A turn cannot change the length."]);
ask("Rule out a candidate","A labelled triangle has side lengths 3, 4 and 5. A proposed image has side lengths 3, 4 and 6. Can a rotation give this image?",sweep,[0,0,0,0,90,1,1],"No, a side length changed",
  "Imagine tracing the original with rigid paper.","A rotation preserves the length of every edge.","The length 6 cannot come from a 5-unit side by rotation.",["Yes, with a different centre","No, a side length changed","Yes, by 180°"]);
ask("Distance from a proposed centre","A point starts 5 units east of the pin. It finishes 4 units north of the same pin. Can a rotation about that pin do this?",sweep,[5,0,0,0,90,0,0],"No, the radius changed",
  "Trace the circle followed by the starting point.","Every image of the starting point must stay exactly 5 units from the pin.","A point 4 units from the pin cannot be the image.",["Yes, by 90°","Yes, by 270°","No, the radius changed"]);
ask("Two turns about one pin","A logo is rotated 90° clockwise, then 180° clockwise about the same centre. What is the equivalent anticlockwise angle in degrees between 0 and 360?",sweep,[2,3,1,1,270,1,3],90,
  "Combine the clockwise angles first.","The clockwise turn totals ~90°+180°=270°~.","Subtract from a full turn to get 90° anticlockwise.");

section("Exit · pin, turn, verify",reader,5,[36,37,38],"Name the centre and angle. Check the direction and confirm that the distance to the pin is unchanged.");
rotate("Exit · around a new pin",-1,6,2,3,90,1,5,6);
centre("Exit · locate the centre",-7,4,3,-2,2,-2,1);
ask("Exit · reverse a rotation","A motif turns 270° clockwise about (2, −1). Choose the shortest rotation about that same centre that undoes the move.",sweep,[5,-1,2,-1,270,1,1],"90° clockwise",
  "The combined turn must be a full revolution.","Another clockwise quarter-turn gives ~270°+90°=360°~.","A 90° clockwise rotation about the same centre restores the motif.",["90° clockwise","90° anticlockwise","180°"]);

export const rotating8Deck=assemble(lowerLessons[155],groups,cards,{model:sweep,seed:[1,2,0,0,90,0,1]},{
  hook:"A point and its image are marked on tracing paper. How many pin positions could give the move if you know only that it was a quarter-turn?",
  objective:"Rotate a labelled shape about a chosen centre, locate a missing pin and describe an equivalent rotation.",
  success:"I can check a quarter-turn by following a radius and justify why a direction is unnecessary for a half-turn.",
  codes:"8Gp.05 · TWM.03 · TWM.04",
  homework:"Draw a triangle and obtain its image with a quarter-turn about a point away from the origin. Give the two triangles to a partner. Ask them to recover the pin and describe the turn in two ways. Verify every vertex using tracing paper.",
  examples,notes:[
    ["Centre","The fixed pin of a turn."],
    ["Description","Give centre, angle and direction. For 180° either direction gives the same image."],
    ["Displacement","A 90° clockwise turn sends a displacement ~(x,y)~ to ~(y,-x)~."],
    ["Distance","A point and its image are equally far from the centre."],
    ["Half-turn","The centre is the midpoint of any non-zero join."]
  ]
});
