import {additionalLessons} from "./public-additional-lessons";
import type {AmArrangementsModel} from "./public-am-arrangements-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmArrangementsModel>();
const pins="amRowPins",block="amRowBundle",distance="amRowDistance",spaces="amRowSpaces",pairs="amRowPairs";
const start=(...v:number[])=>[...v,0];

section("Which places are free?",undefined,9,[1,3,4],
  "Use each distinct object once. In a row the left and right ends are different, so reversing a row changes the arrangement. Mark the restricted places first. Multiply the number of ways to fill them by the number of ways to finish each row. If the number of possible endings changes, split the rows into separate cases.",
  ["A band of five","Five musicians stand in a line for a photograph. The drummer can stand at either end. After placing the drummer there are ~4!=24~ orders of the other musicians. Each order gives two photographs, one with the drummer on the left and one on the right. The total is ~2\\times24=48~."]);
ask("Reserve the opening slot","Six different short films are shown in a single sequence. Film A opens the show. How many running orders are possible?",pins,start(6,0,0),120,
  "Place A before filling the remaining five slots.","The first place is fixed. There are five choices for the next film, then four, three, two and one.",
  "The number of orders is ~5!=120~. As a check, the six possible openers share ~6!=720~ orders equally.");
ask("Move the label","Seven distinct signs stand in a row. The welcome sign must be second. Which count is correct?",pins,start(7,5,0),"~6!~",
  "Can a sign move from one side of the welcome sign to the other when a new row is made?","Only the second place is fixed. All six remaining signs are free to fill the first place and the last five places.",
  "There are ~6!=720~ rows. Reserving a middle place removes just as much freedom as reserving the first place.",
  ["~5!~","~2\\times5!~","~6!~","~7!~"]);
ask("Read the end conditions","Seven dancers stand in a row. First require A on the left end and B on the right end. Then allow A and B to swap ends. Enter the two numbers of rows in order.",pins,start(7,2,0),[120,240],
  "Count the orders in the five middle places. Decide how many end assignments each instruction permits.","For the specified ends there is one assignment. The other dancers give ~5!=120~ rows.",
  "With either end assignment there are ~2\\times5!=240~ rows. No row can have A at both ends.","ordered");
ask("Stay away from the edges","Eight different tiles form a strip. A marked tile cannot be at either end. Enter the number of places it can occupy, then the number of strips.",pins,start(8,4,0),[6,30240],
  "Try each inside place for the marked tile. Count the other seven tiles afresh each time.","The allowed places are 2 through 7. There are six choices, each with ~7!~ completions.",
  "This gives ~6\\times5040=30240~. Check by removing both end cases from ~8!~ to get ~40320-2\\times5040=30240~.","ordered");
ask("Test the shortest row","Two different flags A and B are displayed side by side. How many rows put A at an end, and how many put it away from both ends? Give the counts in order.",pins,start(2,4,0),[2,0],
  "List every row and mark the ends.","The rows are AB and BA. Both places are ends, so both rows have A at an end.",
  "No place lies between the two ends. The second count is zero, agreeing with ~(2-2)\\times1!=0~.","ordered");

section("Pack neighbours into one unit",undefined,12,[6,7,9,11],
  "When k specified objects must form one uninterrupted run, temporarily pack them into one block. The row now contains ~n-k+1~ units. For each outer order, count the allowed orders inside the block. A fixed sequence has just one inner order. With no internal restriction there are ~k!~.",
  ["A paired exhibit","Six distinct exhibits stand in a row. A and B must touch. Replace the pair by a star. The five units ★, C, D, E and F have ~5!~ orders. Expand the star to AB or BA. This gives ~5!\\times2=240~ rows. Packing a completed row recovers exactly one star position and inner order."]);
ask("Count units before rows","Seven different instruments are laid out in a line. A and B must be neighbours in either order. Enter the number of units after packing, then the number of layouts.",block,start(7,2,1,1,0),[6,1440],
  "Remove the two instruments and put one block in their place.","The block and five other instruments make ~7-2+1=6~ units. There are ~6!=720~ outer orders.",
  "The block can open as AB or BA. There are ~720\\times2=1440~ layouts.","ordered");
ask("Read the word immediately","Six different tests run one after the other. B must run immediately after A. How many schedules are possible?",block,start(6,2,0,0,0),120,
  "Check whether BA would satisfy the instruction.","There are five units once AB is packed. They have ~5!=120~ orders.",
  "The inside order is fixed as AB. Multiplying by 2 would also include the 120 schedules with B immediately before A.");
ask("Identify an uninterrupted run","Cards A to F are arranged in a row. Select all rows in which A, B and C form a single block in any order.",block,start(6,3,1,1,2),"DCABEF|FEBCAD",
  "Find the three places occupied by A, B and C. Look for three consecutive place numbers.","In DCABEF the places are 2, 3 and 4. In FEBCAD the places are 3, 4 and 5. Both runs are uninterrupted.",
  "ABDCFE has D between B and C. CADEBF has D and E between A and B. Neither row qualifies.",
  ["ABDCFE","DCABEF","CADEBF","FEBCAD"]);
ask("Turn a trio around","Eight different photographs hang in a line. Three named portraits must hang together. Enter the number of layouts if the trio has a prescribed order, then the number if any internal order is allowed.",block,start(8,3,2,0,0),[720,4320],
  "The number of outer units stays the same when the internal rule changes.","Pack the three portraits to obtain six units. A fixed order gives ~6!=720~ layouts.",
  "Free order gives ~3!=6~ expansions for every block. The total becomes ~720\\times6=4320~.","ordered");
ask("Diagnose a missing unit","Five different drums stand in a row. A, B and C must be together. A learner writes ~2!\\times3!~. What is the correct number of rows?",block,start(5,3,1,1,0),36,
  "What can sit between the two remaining drums?","The two remaining drums and the block make three units. Counting only the two drums misses the three possible places for the block.",
  "There are ~3!~ outer orders and ~3!~ inner orders, giving ~6\\times6=36~ rows.");
ask("Keep four cards in a run","Seven distinct cards include four named cards that must be consecutive, in any order. Which expressions give the correct count? Select all that apply.",block,start(7,4,1,1,0),"~4!\\times4!~|~3!\\times4\\times4!~",
  "Either arrange the block with the other cards, or arrange the other cards first and insert the block.","There are four units and four internal cards. This gives ~4!\\times4!=576~ arrangements.",
  "Alternatively the three outside cards have ~3!~ orders with four gaps for the block, including the ends. This gives ~3!\\times4\\times4!=576~.",
  ["~3!\\times4!~","~4!\\times4!~","~3!\\times4\\times4!~","~4!+4!~"]);

section("Specify the distance",undefined,11,[12,13,15,16],
  "With g other objects between A and B, the right member is ~g+1~ places after the left member. The left member has ~n-g-1~ possible starting places when ~0\\le g\\le n-2~. Decide which member is on the left, then fill the other places. Do not fix the identities of the intervening objects unless instructed.",
  ["A space for one","In a row of five, exactly one card lies between A and B. The position pairs are (1, 3), (2, 4) and (3, 5). Either A or B can come first. The other three cards have ~3!~ orders including the card in between. This gives ~3\\times2\\times3!=36~ rows."]);
ask("Slide a pair along the row","Six different people stand in line. Exactly two people must stand between A and B. Enter the number of possible starting places for the left member of this pair and the total number of lines.",distance,start(6,2,0,0),[3,144],
  "The two marked places differ by three. Slide them along until the second reaches place 6.","The pairs of places are (1, 4), (2, 5) and (3, 6). Each pair allows A and B in either order.",
  "Four people fill the remaining places. This gives ~3\\times2\\times4!=144~ lines.","ordered");
ask("Check adjacency a second way","Eight cards A to H are placed in a row. A and B must touch. Count the arrangements by choosing the starting place of the pair.",distance,start(8,0,0,1),10080,
  "A pair cannot start in the last place.","There are seven starts. Two directions and ~6!~ orders of the remaining cards give ~7\\times2\\times720=10080~ rows.",
  "Packing the cards gives the same answer, ~2\\times7!=10080~.");
ask("Allow only one direction","Seven different music tracks play once each. Track A must play earlier than B with exactly one other track between them. How many running orders are possible?",distance,start(7,1,0,2),600,
  "Use only examples with A to the left of B. How much of the two-direction count should remain?","A can be in places 1 to 5. Once its place is set, B is exactly two places later.",
  "There are ~5!~ ways to fill the other five places. This gives ~5\\times120=600~, half the unrestricted direction count.");
ask("Compare two separations","Seven different runners stand in a row. How many rows put three runners between A and B? How many put four between them? Enter the counts in order.",distance,start(7,3,0,0),[720,480],
  "An extra runner between A and B moves the last possible start one place to the left.","With three between, the left member can be in places 1 to 3. With four between only places 1 and 2 work.",
  "Each start contributes ~2\\times5!=240~ rows. The counts are ~3\\times240=720~ and ~2\\times240=480~.","ordered");
ask("Account for every row","Arrange four different cards A to D. Enter the counts for zero, one and two cards between A and B, in that order.",distance,start(4,0,0,0),[12,8,4],
  "Every row has one of these three separations. Check the sum against the full number of rows.","There are three, two and one possible starts respectively. Each gives ~2\\times2!=4~ rows after choosing a direction and filling the two other places.",
  "The counts are 12, 8 and 4. They sum to ~24=4!~, as required.","ordered");

section("Keep two objects apart",undefined,10,[17,19,21],
  "To keep A and B apart, count every row and subtract the rows with A and B next to each other. For a second method, arrange the other objects first and insert A and B into different gaps. Include the two end gaps when there are objects between them. Do not create an extra choice by treating A and B as interchangeable.",
  ["Two fragile pieces","Five distinct pieces travel in a row. Two fragile pieces must be apart. Out of ~5!=120~ orders, ~2\\times4!=48~ have them together, leaving 72. Alternatively, line up the other three in ~3!~ ways. Place A in one of four gaps and B in one of the three remaining gaps. The count is ~6\\times4\\times3=72~."]);
ask("Remove the neighbours","Six different books stand in a line on a shelf. Two named volumes cannot be side by side. Enter the number of forbidden orders and the number of allowed orders.",spaces,start(6,1,1),[240,480],
  "Treat the forbidden pair as one unit. It can face either way.","There are ~6!=720~ orders in total. The pair together gives five units and two internal orders, or ~5!\\times2=240~ forbidden orders.",
  "Subtract these once to obtain ~720-240=480~ allowed orders.","ordered");
ask("Count the end gaps","In a row of seven distinct cards, A and B must be apart. Arrange the other five first. Enter the number of possible gaps for A, then the number remaining for B.",spaces,start(7,2,4),[6,5],
  "There is a gap before the first card and another after the last card.","Five cards have four gaps between neighbours and two end gaps. A therefore has six choices.",
  "Inserting B into that same original gap would put the pair together. Only five original gaps remain available to B.","ordered");
ask("Make the two methods agree","Eight distinct badges are pinned in a line. A and B must be apart. How many rows can be made?",spaces,start(8,1,7),30240,
  "Arrange C to H, then choose different gaps for A and B. Check by subtraction.","The six other badges have ~6!~ orders. A has seven gaps and B has six. This gives ~720\\times7\\times6=30240~.",
  "Check by removing ~2\\times7!~ adjacent rows from ~8!~ to obtain ~40320-10080=30240~.");
ask("Spot the extra factor","Five different cards must be arranged with A and B apart. A learner writes ~3!\\times4\\times3\\times2~. By what factor is the answer too large?",spaces,start(5,1,3),2,
  "Does a choice of a gap for A followed by one for B already distinguish their positions?","There are ~3!~ orders for C, D and E. Four choices for A and then three for B already assign a gap to each named card.",
  "Swapping the two choices is already counted. The extra factor 2 doubles 72 to 144, more than the ~5!=120~ possible rows.");
ask("Reason from a fixed first place","Seven different actors line up. The lead actor must be first. Two other actors A and B must be apart. How many lines satisfy both conditions?",spaces,start(6,2,5),480,
  "Reserve the lead actor and use the model for the remaining six places. A and B are both in that shorter row.","Fixing the lead actor at the left end leaves ~6!=720~ rows of the other actors. Within those six places an AB or BA block gives ~2\\times5!=240~ rows.",
  "There are ~720-240=480~ lines. Fixing an end leaves the remaining places consecutive.");
ask("Examine a limiting case","Only three different objects A, B and C are available. Select all rows with A and B apart.",spaces,start(3,1,2),"ACB|BCA",
  "A and B must use the two different gaps around C.","With C in the middle there are exactly two orders of the end objects, ACB and BCA.",
  "In CAB and BAC the two named objects touch. Check ~3!-2\\times2!=2~.",
  ["CAB","ACB","BAC","BCA"]);

section("Sort two pairs into cases",undefined,11,[23,24,25,27],
  "Use two disjoint named pairs. Each pair is either together or apart. A row therefore belongs to exactly one of four cells. Count the cell with both pairs together first. When counting rows with just one specified pair together, remove that shared cell. Always allow either order inside a pair unless the question fixes it.",
  ["Four performers","For four performers A, B, C and D there are ~4!=24~ rows. Keeping both pairs AB and CD together gives ~2!\\times2\\times2=8~. Keeping A and B together gives ~2\\times3!=12~ including those eight, so four have just A and B together. Four more have just C and D together. The remaining ~24-8-4-4=8~ keep both pairs apart."]);
ask("Pack two pairs","Six different cards form a row. A and B must be neighbours, and C and D must also be neighbours. Enter the number of outer units and the number of complete rows.",pairs,start(6,0,0),[4,96],
  "There are two packed pairs and two single cards. Each pair can turn independently.","The units are the AB block, the CD block, E and F. They have ~4!=24~ orders.",
  "The two blocks allow ~2\\times2=4~ internal choices in total. This gives ~24\\times4=96~ rows.","ordered");
ask("Allow a specified pair only","Seven different students line up. A and B must be together while C and D must be apart. How many lines are possible?",pairs,start(7,1,1),960,
  "Start with every line where A and B are neighbours. Which of these also have C and D together?","The count with A and B together is ~2\\times6!=1440~. Packing both pairs gives ~4\\times5!=480~ lines.",
  "Subtract the lines with both pairs together to leave ~1440-480=960~ lines.");
ask("Read exactly one","Five different parcels stand in a row. How many rows have exactly one of the two named pairs touching, A with B or C with D?",pairs,start(5,2,2),48,
  "Count rows in which only the first statement is true. Use symmetry to count the other case.","There are ~2\\times4!=48~ rows with A and B together. Of these, ~4\\times3!=24~ also put C with D. That leaves 24 for A and B only.",
  "There are 24 for C and D only. These cases do not overlap, so the total is ~24+24=48~.");
ask("Exclude both adjacencies","Six people A to F queue for a lift. A and B must be apart and C and D must be apart. How many queues meet the rules?",pairs,start(6,3,3),336,
  "Draw four cells. Count the three cells that violate one or both rules before subtracting.","Both pairs together give ~4\\times4!=96~ queues. Each pair on its own gives ~2\\times5!-96=144~.",
  "The remaining cell contains ~6!-96-144-144=336~ queues. Subtracting both full pair counts would remove 96 queues twice.");
ask("Compare at least one and exactly one","Eight different photographs hang in a line. The named pairs are A with B and C with D. Count rows where at least one pair is together, then rows where exactly one pair is together.",pairs,start(8,4,0),[17280,14400],
  "The difference between the two answers is the cell with both pairs together.","Both pairs together give ~4\\times6!=2880~ rows. Each single pair alone gives ~2\\times7!-2880=7200~ rows.",
  "At least one pair gives ~2880+2\\times7200=17280~. Exactly one gives ~2\\times7200=14400~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Mark the positions first. Decide whether to pack a block, slide two fixed positions, count gaps or subtract a forbidden case. State what each factor counts. Check the result against the unrestricted number of rows.",
  ["An opening sequence","Seven different clips play once each. Clips A, B and C must be the first three in any order. There is just one possible position for the block. Arrange those three in ~3!~ ways, then the other four in ~4!~ ways. The total is ~3!\\times4!=144~."]);
ask("Inspect an internal order","Eight distinct song cards form a running order. A, B, C and D must occur consecutively in that exact order. How many rows are possible?",block,start(8,4,2,0,0),120,
  "Replace ABCD by one marker. Check the number of possible expansions.","Four other cards remain, so the marker is one of five units. There are ~5!~ outer orders.",
  "Only ABCD is allowed inside the marker. The count is ~5!\\times1=120~.");
ask("Keep a fixed separation","Eight different pots stand in a line. Exactly three pots must lie between A and B. How many arrangements satisfy this?",distance,start(8,3,1,0),5760,
  "The marked positions differ by four. Count the left positions before placing the other pots.","The left position can be 1, 2, 3 or 4. For each start there are two directions for A and B.",
  "The other six pots have ~6!=720~ orders, giving ~4\\times2\\times720=5760~ arrangements.");
ask("Verify the four cells","Seven different cards A to G stand in a row. For the pairs AB and CD, enter the number of rows with both pairs together, exactly one pair together and neither pair together, in that order.",pairs,start(7,3,0),[480,1920,2640],
  "Pack both pairs first. Then count each of the two single-pair cells and use the full total to find the last cell.","Both pairs together give ~4\\times5!=480~. Each single-pair cell has ~2\\times6!-480=960~, so exactly one pair gives ~1920~.",
  "Neither pair together gives ~7!-480-1920=2640~. Check ~480+1920+2640=5040~.","ordered");

export const amArrangementsDeck=assemble(additionalLessons[37],groups,cards,{model:block,seed:start(6,2,1,1,0)},{
  hook:"Two cards must touch. If you pack them as one object, what information must you keep to recover the original row?",
  objective:"Count rows of distinct objects with fixed places, adjacent blocks, specified separations or two pairs of restrictions.",
  success:"I can explain every factor, use gaps to check a subtraction and split competing conditions into cases that do not overlap.",
  codes:"0606 · 11.3 · Arrangements in a row",
  homework:"Eight different displays stand in a line. Count rows with A and B together, then apart. Check the second count by inserting them into gaps. Next require A and B to be together while C and D are apart. Finally count rows with exactly two displays between A and B, with A first of the two.",
  examples,notes:[
    ["Places","Reserve named positions first. Count the ways to arrange the free objects."],
    ["Block","Pack k neighbours into one of ~n-k+1~ units. Multiply by the allowed internal orders."],
    ["Distance","With g between A and B there are ~n-g-1~ starts and two directions, unless one is specified."],
    ["Apart","Subtract ~2(n-1)!~ from ~n!~. Check with ~(n-2)!(n-1)(n-2)~ for ~n\\ge2~."],
    ["Cases","Count both pairs together once. Remove that cell from each single-pair total before adding."]
  ]
});
