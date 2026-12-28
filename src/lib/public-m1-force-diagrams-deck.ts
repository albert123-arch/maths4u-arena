import {advancedLessons} from "./public-advanced-lessons";
import type {M1ForceDiagramsModel} from "./public-m1-force-diagrams-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1ForceDiagramsModel>();
const weight="m1Weight",contact="m1Contact",link="m1Connection",balance="m1Balance",pair="m1ThirdLaw";
const start=(...v:number[])=>[...v,0];

section("Choose the body and mark its weight",undefined,10,[1,2,4],
  "A force diagram shows the external forces acting on one chosen body. Mark the body as a particle, with all arrows starting there. Label each force and identify what exerts it. Weight acts vertically downwards and has magnitude ~W=mg~. Measure mass in kilograms, gravitational acceleration in ~\\mathrm{m\\,s^{-2}}~ and force in newtons. A particle model ignores size and rotation.",
  ["A suspended sensor","A sensor of mass 1.8 kg hangs at rest from one vertical string. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, draw its weight ~1.8\\times10=18\\,\\mathrm N~ down and tension T up. Vertical balance gives ~T=18\\,\\mathrm N~. The pull the sensor exerts on the string belongs on the string’s diagram."]);
ask("Label the downward arrow","Draw the forces on a 6 kg case resting on a horizontal shelf. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, find the magnitude in newtons of its weight.",
  weight,start(4,0,0),60,"Earth pulls down and the shelf pushes up.",
  "Label the downward force W and the upward reaction R. The mass alone is not a force.",
  "The weight is ~W=mg=6\\times10=60\\,\\mathrm N~.");
ask("Convert before drawing","A small hanging instrument has mass 740 g. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find its weight in newtons.",
  weight,start(1,0,1),"37/5","Convert grams to kilograms first.",
  "The mass is ~\\frac{740}{1000}=0.74\\,\\mathrm{kg}~.",
  "The downward force is ~0.74\\times10=7.4\\,\\mathrm N~.");
ask("Recover the mass","The weight of a parcel is 34.3 N where ~g=9.8\\,\\mathrm{m\\,s^{-2}}~. Find its mass in kilograms.",
  weight,start(2,0,0),"7/2","Rearrange the weight equation.",
  "From ~W=mg~ the mass is ~m=\\frac Wg~.",
  "Thus ~m=\\frac{34.3}{9.8}=3.5\\,\\mathrm{kg}~.");
ask("Keep only forces on the lamp","A lamp hangs at rest from a single taut vertical cable. Air resistance is negligible. Which arrows belong on the lamp’s diagram? Select all that apply.",
  weight,start(2,0,1),"Earth pulls the lamp down|The cable pulls the lamp up","For each description, identify which body receives the force.",
  "The lamp experiences a downward gravitational force from Earth and an upward tension from the cable.",
  "The forces that the lamp exerts on the cable and Earth act on those other bodies.",
  ["Earth pulls the lamp down","The lamp pulls the cable down","The cable pulls the lamp up","The lamp pulls Earth up"]);
ask("Change the field","A 9 kg package moves from a place where ~g=10\\,\\mathrm{m\\,s^{-2}}~ to one where ~g=5\\,\\mathrm{m\\,s^{-2}}~. Give its new mass in kilograms and its new weight in newtons.",
  weight,start(7,1,0),[9,45],"Which property of the package stays the same?",
  "The mass remains 9 kg when the gravitational field changes.",
  "The new weight is ~9\\times5=45\\,\\mathrm N~, one half of its original value.","ordered");

section("Separate the two parts of contact",undefined,10,[6,7,9,10],
  "Resolve a contact force into a normal reaction R perpendicular to the surface and friction F parallel to it. A smooth contact has no friction. At a rough contact, friction can oppose slipping or the tendency to slip. It can be zero. A normal contact can push but cannot pull the bodies together.",
  ["A smooth ramp","A puck is released on a smooth ramp rising to the right at ~25^\\circ~. Draw weight vertically down and reaction perpendicular to the ramp, pointing up and left. The reaction is ~25^\\circ~ left of vertical. With no friction, part of the weight acts unopposed down the ramp."]);
ask("Turn the normal","A smooth plane rises to the right at ~20^\\circ~ to the horizontal. Measure angles anticlockwise from the right. What is the direction in degrees of the normal force on a particle on the upper surface?",
  contact,start(4,0,0),110,"Turn through a right angle from the uphill direction.",
  "The uphill direction is ~20^\\circ~. A normal is perpendicular to this line.",
  "The surface pushes outwards, so choose ~20^\\circ+90^\\circ=110^\\circ~.");
ask("Reverse the slope","A rough ramp rises to the left. A small block would slip downhill without friction. It stays at rest under gravity and contact alone. In which direction does friction act on the block?",
  contact,start(5,1,1),"Up the slope to the left","First predict the motion if the surface were smooth.",
  "Gravity tends to move the block down the ramp to the right.",
  "Static friction opposes this tendency along the ramp, so it acts uphill to the left.",
  ["Down the slope to the right","Vertically upwards","Up the slope to the left","Perpendicular to the slope"]);
ask("Rough but level","A box rests on a rough horizontal floor with no force except weight and contact. How large is the friction force in newtons?",
  contact,start(0,1,0),0,"Look for any force tending to slide the box.",
  "Weight and the normal force are both vertical. No other horizontal force acts.",
  "Horizontal balance requires zero friction even though the floor is rough.");
ask("Test the smooth model","Which assumptions or conclusions are valid for a particle in contact with a smooth plane? Select all that apply.",
  contact,start(6,0,0),"The frictional component is zero|Any contact force is perpendicular to the plane","Smoothness controls the tangential part of contact.",
  "A smooth plane exerts no friction. Its contact force has only a normal component.",
  "The normal need not be vertical or equal to the weight. The particle can move along a smooth plane.",
  ["The frictional component is zero","The normal must equal the weight","Any contact force is perpendicular to the plane","The particle must remain at rest"]);
ask("Count separate contact arrows","A crate is at rest on a rough slope under gravity and contact alone. The slope is inclined at ~15^\\circ~. Draw normal reaction and friction separately. How many non-zero force arrows are needed altogether?",
  contact,start(3,1,0),3,"Separate the perpendicular and parallel parts of the contact.",
  "Draw the weight vertically down and the normal reaction perpendicular to the slope.",
  "A non-zero friction force acts uphill to prevent sliding. This gives three arrows. Do not also draw their resultant as an extra force.");

section("Choose a pull or a push",undefined,10,[11,12,14,15],
  "A taut string pulls along its length towards the other end. A slack string transmits no force. A light string has negligible mass, and a smooth pulley allows the tension in one continuous light string to be the same on both sides. A compressed strut pushes away from its other end. Always state which body receives the force.",
  ["Follow one connection","An anchor lies up and to the left of a pin, at ~40^\\circ~ above the leftward horizontal. The string pulls the pin at ~180^\\circ-40^\\circ=140^\\circ~ from the right. A compressed strut in the same position would push at ~140^\\circ+180^\\circ=320^\\circ~."]);
ask("Tension at an upper anchor","A string from a bead to its anchor slopes upwards to the right at ~30^\\circ~. The string is taut. Which direction describes the tension on the bead?",
  link,start(3,0,0),"Up and right towards the anchor","Start the arrow on the bead.",
  "Tension acts along the taut string and pulls the bead towards its other end.",
  "The anchor is above and to the right, so the arrow points up and right.",
  ["Up and right towards the anchor","Down and left away from the anchor","Vertically upward","Horizontally to the right"]);
ask("Reverse a link in compression","A strut points from a joint towards an anchor ~20^\\circ~ above the leftward horizontal. It is in compression. Find its force direction on the joint in degrees anticlockwise from the right, between 0 inclusive and 360 exclusive.",
  link,start(2,1,1),340,"Find the direction to the anchor before reversing it.",
  "The direction towards the anchor is ~180^\\circ-20^\\circ=160^\\circ~.",
  "Compression pushes away, so add ~180^\\circ~ to get ~340^\\circ~.");
ask("Recognise a slack cord","A parcel rests on the ground. A cord attached to it hangs loose with no tensioning device. Find the magnitude in newtons of the force exerted by the cord on the parcel.",
  link,start(5,0,0),0,"Decide whether the cord can transmit a pull.",
  "The loose cord is slack, so there is no pull along it.",
  "A cord cannot transmit a compressive push either. Its force is zero.");
ask("Pass over a pulley","One continuous light string passes over a smooth fixed pulley. In one straight part the tension is 36 N. Give the tension in newtons in the other straight part.",
  link,start(6,1,0),36,"Identify both assumptions that carry tension around the pulley.",
  "The string has negligible mass and the pulley offers no frictional resistance.",
  "The pulley changes the direction of the string. The magnitude of the tension remains 36 N.");
ask("Balance a suspended load","A 4.2 kg load hangs at rest from one vertical light string. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the tension in newtons.",
  weight,start(2,0,1),42,"Draw only the two forces acting on the load.",
  "The downward weight is ~4.2\\times10=42\\,\\mathrm N~.",
  "The vertical resultant must be zero, so ~T-42=0~ and ~T=42\\,\\mathrm N~.");

section("Test equilibrium on one body",undefined,11,[16,18,20],
  "For a particle in equilibrium, the signed force components along any direction sum to zero. Choose a positive direction before forming an equation. A pair of balancing forces on one body can come from different interactions. A support may exert less or more than the weight when other vertical forces act.",
  ["A handle takes part of the load","A case of weight 75 N rests on a horizontal bench. A hand pulls the handle vertically upwards with 18 N. Taking upwards as positive gives ~R+18-75=0~. Thus ~R=57\\,\\mathrm N~. The contact remains possible because this is positive."]);
ask("Find the horizontal resultant","On a smooth level table a particle is pulled 40 N left and 70 N right. Taking right as positive, find the signed horizontal resultant in newtons.",
  balance,start(6,0,0),30,"Omit vertical forces from the horizontal sum.",
  "The two signed contributions are ~-40\\,\\mathrm N~ and ~+70\\,\\mathrm N~.",
  "The sum is ~70-40=30\\,\\mathrm N~ to the right. The particle is not in equilibrium.");
ask("Supply the missing pull","A bead is pulled 60 N left and 35 N right. An extra horizontal force puts it in equilibrium. Taking right as positive, find this extra signed force in newtons.",
  balance,start(5,1,0),25,"The new force must cancel the existing horizontal resultant.",
  "The two known pulls give ~35-60=-25\\,\\mathrm N~.",
  "Write ~P-25=0~. Thus ~P=25\\,\\mathrm N~ to the right.");
ask("Press on a parcel","A 3.6 kg parcel rests on a horizontal counter while a hand presses vertically down with 11 N. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~. Find the magnitude in newtons of the normal reaction.",
  weight,start(2,0,0),47,"Draw the hand force and weight as two separate downward forces.",
  "The weight is 36 N. The downward forces total ~36+11=47\\,\\mathrm N~.",
  "The counter supplies the only upward force, so ~R=47\\,\\mathrm N~.");
ask("Two shared supports","A sign weighing 96 N hangs at rest from two vertical cords. The left cord pulls upwards with 39 N. Find the tension in newtons in the right cord.",
  weight,start(8,0,1),57,"Both cords pull up on the same sign.",
  "With upwards positive, equilibrium gives ~39+T-96=0~.",
  "Hence ~T=96-39=57\\,\\mathrm N~. The two upward forces together balance the weight.");
ask("Check whether support is possible","A case of weight 54 N rests on a level floor. The only other forces are the normal reaction and a steadily increasing upward pull. What pull in newtons makes the reaction just zero?",
  weight,start(4,0,0),54,"Consider the instant just before contact is lost.",
  "While supported and in equilibrium, ~R+P-54=0~, so ~R=54-P~.",
  "At the threshold ~R=0~, giving ~P=54\\,\\mathrm N~. A larger pull would require a negative reaction to maintain rest, which the floor cannot supply.");

section("Match action and reaction",undefined,12,[21,22,24,27],
  "Newton’s third law relates the force of A on B to the force of B on A. They are equal in magnitude, opposite in direction and act on different bodies. This holds even while the bodies accelerate. To find a partner, exchange the two bodies and keep the interaction the same.",
  ["Separate the two diagrams","A book of weight 14 N rests on a horizontal desk. The desk pushes the book up with 14 N. The partner is the 14 N downward force of the book on the desk. The weight acts on the book and is paired with the gravitational pull of the book on Earth."]);
ask("Isolate the second magnet","Magnet A is left of magnet B. B repels A with 50 N to the left. Taking right as positive, find the signed force in newtons exerted by A on B.",
  pair,start(4,0,0),50,"Exchange the magnets and reverse the direction.",
  "The force of B on A is ~-50\\,\\mathrm N~.",
  "The force of A on B is equal and opposite, giving ~+50\\,\\mathrm N~.");
ask("Change to attraction","With right positive, a magnet attracts another so that the force on the left magnet is ~+30\\,\\mathrm N~. Find the signed force in newtons on the right magnet due to the left one.",
  pair,start(2,1,1),-30,"Attraction makes each magnet pull the other towards itself.",
  "The left magnet feels a rightward pull of 30 N.",
  "The right magnet feels the opposite pull, so its signed force is ~-30\\,\\mathrm N~.");
ask("Pair a gravitational force","A ball falls freely near Earth. Which force is the third-law partner of its weight?",
  pair,start(1,1,0),"The gravitational pull of the ball on Earth","Name the source and receiver of the weight.",
  "Weight is the gravitational force of Earth on the ball.",
  "The partner is the gravitational force of the ball on Earth, present even when there is no contact.",
  ["An upward normal reaction on the ball","The gravitational pull of the ball on Earth","The pull of Earth on the ball","Air resistance on the ball"]);
ask("Separate balance from a pair","A tile is stationary on a horizontal bench. Its weight and the normal force of the bench on it have equal magnitudes. Why do they fail the third-law test?",
  pair,start(5,0,1),"Both act on the tile","Identify the receiving body for each arrow.",
  "The weight and the upward support both act on the tile. Their cancellation explains its vertical equilibrium.",
  "Third-law partners act on different bodies. The bench force is paired with the tile’s force on the bench.",
  ["They have opposite directions","Both act on the tile","They have equal sizes","The tile is at rest"]);
ask("Follow a friction force","A moving belt exerts 16 N of friction to the right on a box. Taking right as positive, find the signed friction force in newtons exerted by the box on the belt.",
  pair,start(1,0,0),-16,"Keep the contact the same and exchange the two bodies.",
  "The belt’s force on the box is ~+16\\,\\mathrm N~.",
  "The force on the belt from the box must be leftward with the same magnitude, giving ~-16\\,\\mathrm N~.");
ask("Unequal masses","A 2 kg trolley pushes an 8 kg trolley to the right with 24 N during a collision. What is the magnitude in newtons of the contact force exerted by the heavier trolley on the lighter one?",
  pair,start(3,0,0),24,"The masses do not set the ratio of the forces in an interaction.",
  "The lighter trolley exerts 24 N to the right on the heavier trolley.",
  "The heavier trolley exerts 24 N to the left on the lighter one. The requested magnitude is 24 N.");
ask("Trace a contact through two bodies","A 5 kg crate rests on a horizontal platform. A cable lifts vertically with 12 N while the crate remains at rest. With ~g=10\\,\\mathrm{m\\,s^{-2}}~, find the signed force in newtons of the crate on the platform, taking upwards as positive.",
  weight,start(3,0,0),-38,"First use equilibrium on the crate, then exchange the receiver of the contact force.",
  "On the crate, ~R+12-50=0~, so the platform pushes upwards with 38 N.",
  "The crate pushes downwards on the platform with the same magnitude. The signed force is ~-38\\,\\mathrm N~.");

section("Audit a force diagram",undefined,7,[28,29,30],
  "Check each arrow by naming its source, its receiver and its direction. Use balance only when equilibrium is given or established. To change the receiving body, draw a second diagram. Label forces in newtons.",
  ["A stack on a shelf","A 12 N box sits on a 25 N box. The upper box receives 12 N upwards from the lower one. It therefore pushes down on the lower box with 12 N. For the lower box, the shelf reaction balances ~25+12=37\\,\\mathrm N~."]);
ask("Exit · name the external forces","A particle slides down a smooth fixed incline under gravity, with no air resistance or other applied force. How many force arrows should its diagram contain?",
  contact,start(7,0,0),2,"Motion along the plane does not introduce a separate driving force.",
  "Draw weight vertically downwards and normal reaction perpendicular to the plane.",
  "Smoothness removes friction. The downhill component is already part of the weight, giving two arrows altogether.");
ask("Exit · choose the link","A compressed strut joins a pin to an anchor ~60^\\circ~ above the rightward horizontal. Find the direction of its force on the pin, measured in degrees anticlockwise from the right, between 0 inclusive and 360 exclusive.",
  link,start(6,0,1),240,"A compressed link pushes along its axis.",
  "The direction towards the anchor is ~60^\\circ~.",
  "The force on the pin points away, so the direction is ~60^\\circ+180^\\circ=240^\\circ~.");
ask("Exit · write both contact forces","A 2.5 kg block rests on a level table under an additional 7 N vertical downward push. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ and take upwards as positive. Give the signed vertical forces in newtons of the table on the block and then the block on the table.",
  pair,start(2,0,0),[32,-32],"Balance the block before reversing the interaction.",
  "The block’s weight is 25 N, so the table exerts ~25+7=32\\,\\mathrm N~ upwards on the block.",
  "The block exerts 32 N downwards on the table. The ordered signed forces are ~32,-32~.","ordered");

export const m1ForceDiagramsDeck=assemble(advancedLessons.find(l=>l.id==="m1ForceDiagrams")!,groups,cards,{model:pair,seed:start(5,0,0)},{
  hook:"Two magnets repel with equal and opposite forces. Why can both start moving if the two forces have equal sizes?",
  objective:"Draw the external forces on a particle, use the assumptions of simple contact and link models, and identify both members of a third-law pair.",
  success:"I can distinguish forces that balance on one body from the forces that two bodies exert on each other.",
  codes:"9709 Mechanics · 4.1 Forces and equilibrium · Force diagrams and models",
  homework:"Draw the forces on a 3 kg parcel hanging at rest and calculate its tension using ~g=10\\,\\mathrm{m\\,s^{-2}}~. Sketch a smooth plane rising left at ~35^\\circ~ and give the direction of the normal from the right anticlockwise. A 68 N box rests on a table as a hand pulls up with 19 N. Find both signed vertical contact forces, taking upwards as positive.",
  examples,notes:[
    ["Body","Choose one receiver for all arrows."],
    ["Weight","Convert mass to kilograms before multiplying by g."],
    ["Contact","Separate the normal reaction and friction."],
    ["Connection","Check for tension, slackness or compression."],
    ["Third law","Exchange the bodies and reverse the same interaction."]
  ]
});
