import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sequences";

section("Record both trails",reader,11,[1],"Two animals leave marks on a numbered path. Both start in round 1 and move forward once between rounds. Compare finished rounds only.",
  ["A shared place, different visits","Mole starts at 0 and adds 4 each round. Goose starts at 2 and adds 2 each round. At mark 4 both arrive in round 2. Both also visit 8, but Mole gets there in round 3 and Goose in round 4."]);
ask("Where do their trails cross?","In round 1 Mole is at 1 and Goose is at 3. Mole moves 4 units per round and Goose moves 3. Make a table for rounds 1 to 7. Enter the first shared mark, the round when both are there together and their next shared mark. Do they reach that second shared mark together?","s7TrailMarks",[1,4,3,3,2,0],[9,3,21],
  "Compare entries within each row, then compare all entries across the two columns.","Mole visits 1, 5, 9, 13, 17, 21, 25. Goose visits 3, 6, 9, 12, 15, 18, 21. Both reach 9 in round 3.","The next shared mark is 21. Mole gets there in round 6 and Goose in round 7. This visit is shared but not simultaneous.","ordered");

section("Change one condition",reader,16,[2,3],"Keep one set of jumps fixed. Predict the effect of moving a start. Then look for an argument that applies to all later rounds.",
  ["A closing gap","If Mole starts 8 behind and gains 2 on Goose after each move, it takes four moves to close the gap. The meeting is in round 5, since the positions before any moves are round 1."]);
ask("Pass without meeting","Mole starts at 2 and moves 5 units. Goose starts at 9 and moves 2 units. Make a table until Mole passes Goose. Give the first round when Mole is ahead, then the two marks in Mole, Goose order. Explain why they cannot finish any round together.","s7SameRound",[2,5,9,2,1,1],[4,17,15],
  "Record Goose’s lead as a signed number. How does it change?","The lead starts at 7 and falls by 3 each move. It takes values 7, 4, 1 and −2. It skips zero.","In round 4 the two marks are 17 and 15. Mole is now ahead and continues to gain, so there is no same-round meeting.","ordered");
ask("A one-unit repair","Keep Mole at 2 moving 5 and Goose moving 2. Move Goose’s starting mark down by exactly one from 9. Predict the first round together, the shared mark and how much sooner Mole reaches that mark than Goose, measured in rounds. Explain why the one-unit change matters.","s7SameRound",[2,5,8,2,1,0],[3,12,0],
  "The new gap is a whole number of closing steps.","Goose starts at 8, so the new gap is 6. Mole gains 3 per move, closing the gap in two moves.","In round 3, Mole is at ~2+2\\times5=12~ and Goose is at ~8+2\\times2=12~. Neither arrives sooner, so the difference is zero rounds.","ordered");

section("Look for the first shared mark",reader,11,[4],"Compare the lists even if the animals never finish a round together. Give evidence that no earlier number is common.",
  ["The first shared mark repeats","Starting at 1 and jumping by 3 gives 1, 4, 7, 10, 13. Starting at 0 and jumping by 4 gives 0, 4, 8, 12, 16. Both visit 4. The smallest positive jump common to the two step sizes is 12, so both visit 16 next."]);
ask("Different arrival times","Mole starts at 2 and adds 6. Goose starts at 5 and adds 9. Find their first shared mark and each arrival round in Mole, Goose order. Enter those three numbers and the next shared mark. Justify the gap between shared marks.","s7TrailMarks",[2,6,5,9,1,0],[14,3,2,32],
  "A place can appear in two different rows. The gap to the next shared place must be a multiple of both jumps.","Mole starts 2, 8, 14, 20. Goose starts 5, 14, 23. The first overlap is 14 in rounds 3 and 2 respectively.","The smallest positive multiple of both 6 and 9 is 18. Both visit ~14+18=32~ next.","ordered");

section("Test a conjecture",reader,14,[5,6],"Choose examples systematically, change only one property and try to disprove your own prediction. Show the results in a two-column table.",
  ["Explain a failure","One trail begins at 1 and adds 6. Another begins at 2 and adds 4. The first always visits odd marks and the second always visits even marks. Looking at a longer list cannot create a match."]);
ask("How long should we search?","Mole starts at 4 and adds 8. Goose starts at 7 and adds 6. A partner finds no shared mark in twelve rounds. Which argument settles whether there will ever be a shared mark? Change the start of Goose to 8 and test what happens to the argument.","s7TrailMarks",[4,8,7,6,6,0],"One trail is always even and the other always odd",
  "Ask what adding an even number does to an odd or even start.","Mole stays even while Goose stays odd. That prevents a shared mark in every round. Twelve rows alone would not prove it.","After changing 7 to 8 both starts are even. The old argument no longer works. The trails now both include 20.",["Twelve rounds are always enough","One trail is always even and the other always odd","Different steps can never share a mark","The longer step must eventually reach every mark"]);
ask("Equal jumps","Both move 5 units. Mole starts at 2 and Goose starts at 12. Select every correct statement. Now vary the difference between their starts. Write a rule for when equal jumps give shared marks.","s7SameRound",[2,5,12,5,2,0],"They share mark 12|Goose stays 10 ahead|They never finish a round together",
  "Write the first four entries of each list. Compare both values and round numbers.","Mole visits 2, 7, 12, 17. Goose visits 12, 17, 22, 27. They share 12 but Goose is always 10 ahead at the end of the same round.","With equal jumps, shared marks occur exactly when the starting gap is a whole multiple of the jump, including zero. Arrival in the same round requires equal starts.",["They share mark 12","Goose stays 10 ahead","They never finish a round together","Every mark on either trail is shared"]);

section("Independent check",reader,8,[7,8,9],"Keep track of whether the question asks about a common mark or a meeting in one round.");
ask("Exit · catch up","In round 1 Mole starts at 0 and Goose at 12. Their jumps are 7 and 3 respectively. Enter the number of moves until they are level, the meeting round and the mark where they meet.","s7SameRound",[0,7,12,3,1,0],[3,4,21],
  "A move happens between two numbered rounds.","The gap closes by 4 per move, so it takes three moves.","Three moves from round 1 give round 4. Both are at ~3\\times7=12+3\\times3=21~.","ordered");
ask("Exit · two common marks","Mole starts at 1 and adds 4. Goose starts at 3 and adds 6. Enter their first two shared marks and the distance between them.","s7TrailMarks",[1,4,3,6,3,0],[9,21,12],
  "Read both lists past the first shared mark.","The first trail begins 1, 5, 9, 13, 17, 21. The second begins 3, 9, 15, 21.","The first two common marks are 9 and 21, separated by 12 units.","ordered");
ask("Exit · design a meeting","Mole starts at 1 and adds 5. Goose adds 2. Choose Goose’s starting mark so they meet in round 4. Enter the start and the meeting mark.","s7SameRound",[1,5,6,2,1,0],[10,16],
  "Find where Mole lands after three moves. Work backwards along the other trail.","Mole reaches ~1+3\\times5=16~. Goose needs to reach the same mark after moving three times.","The required start is ~16-3\\times2=10~. The first three gaps are 9, 6 and 3.","ordered");

export const moleGooseDeck=assemble(lowerLessons[49],groups,cards,{model:"s7TrailMarks",seed:[1,4,3,3,2,0]},{
  hook:"Two animals have both visited mark 21. Does that tell you they were there at the end of the same round?",
  objective:"Generate and compare two integer sequences. Use systematic examples and reasoning to distinguish shared marks from simultaneous arrival.",
  success:"I can identify a first shared mark, explain a meeting using a closing gap and give a reason why two trails cannot intersect.",
  codes:"7As.01 · TWM.01 · TWM.03",
  homework:"Design three pairs of trails. One pair must meet in round 5. Another pair must share a mark in different rounds only. The third must never share a mark. Provide starts, jumps, a table of evidence and a short argument for each.",
  examples,notes:[
    ["Start","The starting marks are in round 1. After k moves the round number is k + 1."],
    ["Shared mark","A value can appear in both lists at different positions. Check both columns, including the starts."],
    ["Meeting","Only equal values in the same row give a same-round meeting. Consider the signed gap between the trails."],
    ["Prediction","One counterexample disproves a universal claim. A short table alone cannot show a future match is impossible."]
  ]
});
