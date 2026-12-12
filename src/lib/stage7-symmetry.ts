import type { AuthoredCheck } from "./authored-study";
import type { StudySection } from "./study-lesson-model";
import { stageSevenPath } from "./stage-seven-navigation";

const choice = (key: string, label: string, options: string[], expected: string) => ({
  key, label, type: "choice", expected,
  options: Object.fromEntries(options.map((text, i) => [String.fromCharCode(65 + i), text])),
});

type Section = Omit<StudySection, "blocks"> & { blocks: AuthoredCheck[] };

// Original, formative checks. Keep the three bank questions on their existing practice routes.
export const symmetryTrail: Section[] = [
  {
    id: "symmetry-trail", label: "Six challenges", title: "Symmetry challenges", minutes: 18, level: "core",
    intro: "<p>Try each challenge before asking for a hint. For a prediction, explain your idea aloud or on paper before you check.</p>",
    blocks: [
      {
        kind: "check", id: "s7-symmetry-fold", title: "3 · Test Sam’s fold",
        workspace: { kind: "symmetry", figure: "fold" },
        prompt: "<p>Sam says AC is a mirror line because it cuts the rectangle into two equal triangles. If you fold along AC, will B land on D? Explain how you know.</p>",
        fields: [
          choice("fold", "Fold along AC. Will B land on D?", ["Yes", "No"], "B"),
          choice("turn", "Now try a half turn about the centre of the rectangle. Where will B land?", ["A", "C", "D", "Back at B"], "C"),
        ],
        hint: "<p>Which corners stay still when you fold? What happens to the distance from a fixed corner?</p>",
        solution: "<p><strong>Fold.</strong> A stays still. B must land 6 cm from A, but D is only 4 cm from A. The gap between D and B′ rules out AC as a mirror line.</p><p><strong>Turn.</strong> The centre is halfway between B and D. A half turn swaps these opposite corners and matches the whole rectangle.</p>",
      },
      {
        kind: "check", id: "s7-symmetry-tiles", title: "4 · Finish the mosaic",
        workspace: { kind: "symmetry", figure: "tiles" },
        prompt: "<p>The thick line is a mirror. Tap squares on the right to reflect the pattern on the left. Tap again to remove a mark.</p>",
        field: { key: "tiles", label: "Marked squares", type: "set", expected: "2,4,5,9" },
        hint: "<p>Start next to the mirror. Count outwards on the same row.</p>",
        solution: "<p>Read from the mirror outwards. Mark the second square in the top row, the first two in the middle row and the third in the bottom row. Each pair is the same distance from the mirror.</p>",
      },
      {
        kind: "check", id: "s7-symmetry-badges", title: "5 · Match the badges",
        workspace: { kind: "symmetry", figure: "badges" },
        prompt: "<p>Both badges have four equal sides. The top and bottom angles are wider than a right angle. Imagine sliding the left badge over the right one so their centres meet. Which move will match both marks?</p>",
        fields: [
          choice("move", "Choose one move.", ["Reflect in the vertical diagonal", "Turn halfway around the centre", "Reflect in the horizontal diagonal"], "B"),
          choice("regular", "Is the outline a regular polygon?", ["No", "Yes"], "A"),
        ],
        hint: "<p>Follow the dot and the bar separately. For a regular polygon, check both side lengths and angles.</p>",
        solution: "<p>A half turn takes the dot from upper left to lower right and the bar from right to left. A vertical reflection leaves the dot above the middle. A horizontal reflection leaves the bar on the right.</p><p>The outline is a rhombus. Its wide and narrow angles differ, so it is not regular. A square has four equal angles as well as four equal sides.</p>",
      },
      {
        kind: "check", id: "s7-symmetry-flag", title: "6 · Challenge the claim",
        workspace: { kind: "symmetry", figure: "flag" },
        prompt: "<p>The dashed line cuts this flag into two parts of equal area. Jo says any line that does this must be a mirror line.</p><p>Decide whether Jo is right. Point to a corner and explain what happens when you fold the flag. Tell a partner before you check.</p>",
        field: choice("corner", "Where does the top left corner land?", ["On the top right corner", "Beyond the right edge", "On the top edge, short of the right corner"], "C"),
        hint: "<p>Count the grid spaces on either side of the fold along the top edge.</p>",
        solution: "<p>The top left corner is two squares from the fold. It lands two squares to the right. The top right corner is four squares away, leaving two squares unmatched.</p><p>One missed corner disproves Jo’s claim. Equal areas alone do not guarantee a mirror line.</p>",
      },
    ],
  },
  {
    id: "symmetry-week", label: "One week later", title: "One week later", minutes: 4, level: "extension",
    intro: "<p>Try both tasks without opening your notes. Start with the new design, then follow the link to 7.2.</p>",
    blocks: [{
      kind: "check", id: "s7-symmetry-kite", title: "1 · A new kite design",
      workspace: { kind: "symmetry", figure: "kite" },
      prompt: "<p>Include the spot on the kite. Imagine folding the design, then turning it about O. How many mirror lines does it have? How many times does it match in one full turn? Count the final position once.</p>",
      fields: [
        { key: "lines", type: "number", label: "Number of mirror lines", expected: "1" },
        { key: "order", type: "number", label: "Order of rotational symmetry", expected: "1" },
      ],
      hint: "<p>Track the spot. Which folds or turns put it back in the same place?</p>",
      solution: "<p>Only the vertical fold matches both halves and keeps the spot in place. A half turn moves the spot below O. It first returns after a full turn, so the order is 1.</p>",
    }],
    practiceLinks: [{
      title: "2 · Turn a point about O in 7.2",
      href: stageSevenPath + "/topics/lower-0862-s7-transformations?item=s7-rotation-quarter-turn#practice",
    }],
  },
];
