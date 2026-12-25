import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-compound-rates";

const plot="s9ContextPlot",fan="s9Cooling";
const hire=(h:number)=>[0,5*h,0],equipment=(y:number)=>[1,10*y,0],pool=(m:number)=>[2,3*m,0],columns=(m:number)=>[3,5*m,0];
section("Choose a hire plan",reader,11,[1,2,3,4],
  "For a line graph the starting value and the rate of change have different meanings. Plan A costs $6 plus $3 per hour. Plan B costs $18 plus $1 per hour. Plot both for 0 to 12 hours and compare at the same input.",
  ["A price crossing","A club charges $10 plus $2 per hour. A second club charges $4 per hour. At 5 hours both cost $20. For longer sessions the first club saves $2 for each extra hour."]);
ask("Read the starting cost","Plan A costs $6 plus $3 per hour. What value in dollars does its graph have at zero hours?",plot,hire(0),6,
  "Find where the line meets the vertical axis.","No hourly charge has yet been added.","Only the $6 starting cost remains.");
ask("Short booking","Compare A at $6 plus $3 per hour and B at $18 plus $1 per hour. Which costs less for 4 hours?",plot,hire(4),"A",
  "Read both heights at 4 hours.","A costs 6 + 3 × 4 = 18 dollars. B costs 18 + 4 = 22 dollars.","A saves $4.",["A","B","Same cost"]);
ask("Where fees agree","After how many hours do A at $6 plus $3 per hour and B at $18 plus $1 per hour have the same cost?",plot,hire(5),6,
  "How quickly does the original $12 gap close?","A increases by $2 more per hour. It takes 12 ÷ 2 = 6 hours to close the gap.","Both then cost $24. The graph crossing is (6, 24).");
ask("Long booking","For 10 hours, how many dollars does B at $18 plus $1 per hour save compared with A at $6 plus $3 per hour?",plot,hire(10),8,
  "Subtract B’s total from A’s.","A costs $36 and B costs $28.","B saves $36 − $28 = $8.");
section("Depreciation",reader,13,[5,6,8,9,10],
  "Depreciation is a fall in value. In this six-year model X falls linearly from $2400 to $600 and Y from $2000 to $800. Draw the segments. Keep signed gradients distinct from positive amounts lost.",
  ["A machine loses value","A machine valued at $900 is worth $540 after 3 years. The signed average rate is (540 − 900)/3 = −120 dollars per year. The annual loss is $120 if the fall is linear."]);
ask("Initial difference","Machines X and Y start at $2400 and $2000. How many dollars more is X worth initially?",plot,equipment(0),400,
  "Compare the vertical intercepts.","At year zero the values are 2400 and 2000 dollars.","Their difference is $400.");
ask("Signed rate","The value of X falls steadily from $2400 to $600 in 6 years. Give the signed gradient in dollars per year.",plot,equipment(3),-300,
  "Use final value minus initial value.","The change is 600 − 2400 = −1800 dollars.","Divide by 6 years to get −300 dollars per year.");
ask("Annual loss for Y","Y falls steadily from $2000 to $800 in 6 years. How many dollars does it lose per year?",plot,equipment(2),200,
  "Use the positive amount lost.","The total loss is 2000 − 800 = 1200 dollars.","Divide by 6 to get $200 per year.");
ask("Value after three years","X starts at $2400 and loses $300 per year. Y starts at $2000 and loses $200 per year. Give the values of X then Y after 3 years in dollars.",plot,equipment(3),[1500,1400],
  "Subtract three annual losses from each starting value.","X is worth 2400 − 900 = 1500 dollars.","Y is worth 2000 − 600 = 1400 dollars.","ordered");
ask("Depreciation crossing","X starts at $2400 and falls $300 per year. Y starts at $2000 and falls $200 per year. Give the year when values match and that common value in dollars.",plot,equipment(4),[4,1200],
  "The $400 initial gap narrows by $100 per year.","After 4 years X is worth 2400 − 1200 = 1200 dollars.","Y is also worth 2000 − 800 = 1200 dollars.","ordered");
ask("Question an extension","Extending the line for X, starting at $2400 with a $300 yearly loss, to year 10 would imply a negative resale value. Is this a reliable resale prediction from the six-year model alone?",plot,equipment(6),"No",
  "Compare the proposed year with the observed interval.","The extension gives 2400 − 3000 = −600 dollars.","The rule was supplied for six years. A resale price beyond that range needs new evidence.",["Yes","No"]);

section("Water levels and exchange rates",reader,17,[11,12,13,14,16,17,18,19],
  "Read the height and the change in height separately. The units of a gradient are the vertical units per horizontal unit. Equal heights can occur at one instant even when the rates are different.",
  ["A rising level","The water level goes from 14 cm at minute 3 to 38 cm at minute 9. The gradient is (38 − 14)/(9 − 3) = 4 cm/min. Without information about the container, this alone does not give litres per minute."]);
ask("A rising pool","A pool depth rises steadily from 20 cm to 80 cm in 8 minutes. Find the rate of rise in cm/min.",plot,pool(4),7.5,
  "The change in depth is less than the final depth.","The rise is 80 − 20 = 60 cm.","Divide by 8 to obtain 7.5 cm/min.");
ask("Stable level","A pool stays at 80 cm from minute 8 to minute 12. Which conclusion follows from this alone?",plot,pool(10),"No net change in depth",
  "Ask whether water might be entering and leaving together.","A horizontal line shows a zero rate of change in depth.","Equal inflow and outflow are possible. We know only that the depth is unchanged.",["No water enters","No net change in depth","The pool is empty"]);
ask("Drain the pool","A pool falls steadily from 80 cm at minute 12 to 40 cm at minute 20. What is its depth at minute 18 in cm?",plot,pool(18),50,
  "Calculate the drop per minute.","The fall is 40 cm over 8 minutes, or 5 cm/min.","After 6 minutes of draining the level is 80 − 6 × 5 = 50 cm.");
ask("Compare initial heights","Column P starts at 12 cm and Q starts at 72 cm. How many centimetres higher is Q at the start?",plot,columns(0),60,
  "Read the two heights at time zero.","Subtract P’s initial height from Q’s.","The difference is 72 − 12 = 60 cm.");
ask("Column rates","P rises from 12 to 84 cm while Q falls from 72 to 24 cm over 12 minutes. Give the signed rates of P then Q in cm/min.",plot,columns(8),[6,-4],
  "Keep the direction of each change.","P changes by 72 cm and Q by −48 cm.","Divide each by 12 minutes to obtain 6 and −4 cm/min.","ordered");
ask("Equal water heights","P starts at 12 cm and rises 6 cm/min. Q starts at 72 cm and falls 4 cm/min. After how many minutes are the heights equal?",plot,columns(5),6,
  "The gap shrinks from both ends.","An initial 60 cm gap closes at 6 + 4 = 10 cm/min.","It closes after 60 ÷ 10 = 6 minutes.");
ask("Read the meeting height","At minute 6, P has risen from 12 cm at 6 cm/min and Q has fallen from 72 cm at 4 cm/min. What common height in cm do the graphs show?",plot,columns(6),48,
  "Start with either initial value.","P reaches 12 + 6 × 6 = 48 cm.","Q reaches 72 − 4 × 6 = 48 cm as well.");
ask("Exchange graph","A model exchange gives 150 tokens for $120 with no fee at a constant rate. Read the number of tokens for $80.",plot,[4,40,0],100,
  "Read the solid line or use the rate per dollar.","The gradient is 150/120 = 1.25 tokens per dollar.","At $80 the output is 80 × 1.25 = 100 tokens.");
ask("Compare two desks","Desk A gives 150 tokens per $120 and B gives 180 per $120. Both rates are constant. How many more tokens does B give for $60?",plot,[4,30,0],15,
  "Use half the quoted dollar amount.","At $60 the desks give 75 and 90 tokens.","The difference is 90 − 75 = 15 tokens.");
section("Run a cooling experiment",reader,12,[20,21,22],
  "A fan cools a test fluid through a radiator. Starting from rest, it reaches 150, 300 and 450 revolutions per minute in three successive 12-minute stages. In each stage it ramps uniformly for 3 minutes and holds for 9. The fluid measures 36°C initially and 24°C at 36 minutes.",
  ["Interpret the gradient","A fan climbing from 100 to 220 rev/min over 4 minutes gains 30 rev/min each minute. This is a rate of change of speed. It does not tell us the rate of temperature change."]);
ask("Sketch the controller","Sketch the three stages. The fan ramps from 150 to 300 rev/min in the first 3 minutes of stage two. What is the gradient in rev/min per minute on this ramp?",fan,[14,3,450,0,0],50,
  "The interval runs from minute 12 to minute 15.","The speed rises by 150 rev/min in 3 minutes.","The gradient is 150 ÷ 3 = 50 rev/min per minute. After the ramp the gradient is zero.");
ask("Two cooling predictions","A steady prediction goes from 36°C at 0 minutes to 24°C at 36 minutes. A staged prediction gives 34°C at 12 minutes and 30°C at 24 minutes, with the same endpoints. How many degrees warmer is the staged prediction at 12 minutes?",fan,[12,3,450,1,0],2,
  "Read a third of the way along the steady line.","The steady prediction has lost 12 ÷ 3 = 4 degrees at minute 12, reaching 32°C.","The staged prediction is 34°C, which is 2 degrees higher. An extra reading could test these models.");
ask("Try a faster final setting","Change the last target to 540 rev/min. Can we use the original fluid temperatures at 0 and 36 minutes alone to determine the exact new final temperature?",fan,[30,3,540,0,0],"No",
  "Separate a fan setting from its observed effect.","The speed graph changes. The reference temperature predictions describe the original trial.","Repeat the test under controlled conditions or obtain a supported cooling model. The new temperature cannot be deduced exactly.",["Yes","No"]);
section("Exit check",reader,7,[23,24,25],"Read intercepts, interpret rates and distinguish predictions from observations.");
ask("Exit · Compare costs","For 8 hours, give the cost in dollars of plan A ($6 plus $3 per hour) then B ($18 plus $1 per hour).",plot,hire(8),[30,26],
  "Use each fixed fee exactly once.","A costs 6 + 24 = 30 dollars.","B costs 18 + 8 = 26 dollars.","ordered");
ask("Exit · Rate of fall","A water level drops from 80 cm to 40 cm in 8 minutes. Give its signed gradient in cm/min.",plot,pool(16),-5,
  "Put the final reading first in the subtraction.","The change is 40 − 80 = −40 cm.","Divide by 8 for −5 cm/min.");
ask("Exit · Choose evidence","Two cooling curves agree at minutes 0 and 36 but differ at minute 12. Which single extra temperature reading would distinguish their predictions?",fan,[12,3,450,1,0],"Minute 12",
  "Choose a time when the two predicted values differ.","Repeating an endpoint checks a value shared by both models.","Minute 12 tests the different predictions of 32°C and 34°C.",["Minute 0","Minute 12","Minute 36"]);
export const realGraphs9Deck=assemble(lowerLessons[244],groups,cards,{model:fan,seed:[12,3,450,0,0]},{
  hook:"What can a graph tell us about a cost, a falling level or an experiment we have not run yet?",
  objective:"Compare changing quantities using graph heights, gradients, units and evidence from measurements.",
  success:"I can justify a comparison, sketch a programme from words and test a prediction with a new reading.",
  codes:"9As.07 · TWM.07",
  homework:"Draw the fan programme, then sketch two possible cooling graphs with the known endpoints. Choose an intermediate measurement and explain how it could challenge one model. Change a ramp duration and calculate the new speed gradient.",
  examples,notes:[
    ["Intercept","Read the starting value at input zero."],
    ["Gradient","State vertical units per horizontal unit."],
    ["Intersection","The outputs agree at a common input."],
    ["Limits","Check how far the supplied model applies."],
    ["Evidence","Different predictions can fit identical endpoints."]
  ]
});
