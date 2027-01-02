import { z } from "zod";
import type { Card } from "./public-lesson";
import type { TutorSample } from "./tutor-samples";
import { fp1VectorBasicsDeck } from "./public-fp1-vector-fundamentals-deck";
import { p1DiscriminantDeck } from "./public-p1-discriminant-deck";
import { createHash } from "node:crypto";

// Only public, independently authored self-check cards. A change to any part,
// including the answer or model, invalidates the review for BOTH entry points.
export const reviews = {
  fp1VectorBasics: {
    deck: fp1VectorBasicsDeck, number: 16, course: "9231", title: "9231 FP1 · Vectors",
    version: "6c09977bf5859e28c15e2c50a99a3dc9fcf450e820a16aa3c33e9c4241f54316",
    explain: String.raw`The scalar product equals the product of the lengths times the cosine of the angle. Neither vector is zero. What is the cosine of ~90^\circ~?`,
    hint: "Read the coefficients of the unit vectors in order. Multiply matching coefficients and add. What sign does the middle product have?",
    example: "For perpendicular vectors ~(1,2,3)~ and ~(4,k,2)~, the scalar product gives ~4+2k+6=0~, so ~k=-5~. Now identify the coefficient of ~t~ in your scalar product.",
    steps: {
      dot: { label: "I set the scalar product to zero.",
        check: "That condition works for perpendicular non-zero vectors. Multiply matching components. What is the middle product?",
        mistake: "The condition is correct. I would need another step to identify a mistake. Check the sign of the second component of the first vector." },
      cross: { label: "I set the vector product to zero.",
        check: "A zero vector product tests for parallel non-zero vectors. Which product uses the cosine of the angle?",
        mistake: "The length of the vector product involves sine. At a right angle the sine is one. Which product vanishes instead?" },
      sign: { label: "I used +t for the middle product.",
        check: String.raw`Check the coefficient of ~\mathbf j~ in ~\mathbf a~. Multiply that signed coefficient by ~t~.`,
        mistake: String.raw`The term ~-\mathbf j~ has coefficient ~-1~. What does ~(-1)t~ contribute to the sum?` },
    },
  },
  p1Discriminant: {
    deck: p1DiscriminantDeck, number: 2, course: "9709", title: "9709 P1 · Quadratics",
    version: "af53c94d3fe9423345b6280769f5c90134b65781e5f81b5c60e9ffd835d26778",
    explain: "The discriminant ~D=b^2-4ac~ sits under the square root in the quadratic formula. What must happen to the square root for the two branches to coincide?",
    hint: "Compare the equation with ~ax^2+bx+c=0~. Write each coefficient with its sign. What sign does the product ~ac~ have?",
    example: "For ~2x^2+8x+8=0~, the discriminant is ~64-64=0~ and the repeated root is ~-8/4=-2~. In your equation, what is the signed denominator ~2a~?",
    steps: {
      formula: { label: "I used b² − 4ac.",
        check: "That is the discriminant. Keep both negative coefficients in brackets. What is the sign of ~4ac~?",
        mistake: "Your formula is correct. I need a substitution to locate an error. Check the signs of ~a~ and ~c~." },
      sign: { label: "I used +3 as the constant term.",
        check: "Read the term with no variable, including the sign before it. Did you change every term or just the constant?",
        mistake: "In the equation as printed, the constant has a minus sign. If you multiply by ~-1~, change all three coefficients. Which equation are you using?" },
      denominator: { label: "I used −b/a for the repeated root.",
        check: "The quadratic formula divides the entire numerator by twice the leading coefficient. Write that denominator first.",
        mistake: "The square root disappears at a repeated root, but the factor of two in the denominator remains. Substitute into ~-b/(2a)~." },
    },
  },
} satisfies Record<string, Pick<TutorSample, "course" | "steps" | "hint" | "explain" | "example" | "title"> & {
  number: number; version: string; deck: typeof fp1VectorBasicsDeck | typeof p1DiscriminantDeck;
}>;

export type PilotId = keyof typeof reviews;
export type PilotItem = {
  uid: PilotId; version: string; surface: "lesson" | "practice"; ticket: string;
  mode: "simulation" | "openai"; title: string; card: Card; steps: { id: string; label: string }[]; lesson: string;
};

export function reviewedCard(uid: PilotId) {
  const { deck, number, version } = reviews[uid];
  const card = deck.fullLesson.find(q => q.n === number);
  if (deck.id !== uid || !card || !deck.hour.includes(number)) return;
  if (createHash("sha256").update(JSON.stringify(card)).digest("hex") === version) return card;
}

export const pilotRequest = z.object({
  uid: z.enum(["fp1VectorBasics", "p1Discriminant"]), surface: z.enum(["lesson", "practice"]),
  version: z.string().length(64), ticket: z.string().length(64), request: z.string().uuid(),
  action: z.enum(["hint", "explain", "step", "mistake", "example"]), step: z.string().max(16).optional(),
}).strict().refine(({ uid, version, action, step }) => {
  if (reviews[uid].version !== version) return false;
  if (action !== "mistake" && action !== "step") return step === undefined;
  return step === "unsure" || (step !== undefined && Object.hasOwn(reviews[uid].steps, step));
});

type Ask = z.infer<typeof pilotRequest>;
// The Responses client may select only a reviewed teaching move. Neither
// identifiers nor editable fields reach this boundary. Never render provider text.
type Move = "concept" | "hint" | "example" | "check" | "mistake" | "clarify";
const output = z.object({
  status: z.literal("completed"),
  output: z.array(z.discriminatedUnion("type", [
    z.object({ type: z.literal("reasoning") }),
    z.object({
      type: z.literal("message"), role: z.literal("assistant"),
      content: z.array(z.object({ type: z.literal("output_text"), text: z.string().max(80) })).length(1),
    }),
  ])).min(1).max(4),
});

export function coachingTurn({ uid, action, step }: Pick<Ask, "uid" | "action" | "step">) {
  const review = reviews[uid];
  const card = reviewedCard(uid);
  if (!card) throw new Error("Unreviewed card");
  const choices: TutorSample["steps"] = review.steps;
  const selected = step && step !== "unsure" && Object.hasOwn(choices, step) ? choices[step] : undefined;
  const moves: Partial<Record<Move, string>> = {
    concept: review.explain, hint: review.hint, example: review.example,
    check: selected?.check, mistake: selected?.mistake,
    clarify: "I need one step to check. Choose the line closest to your working, or ask for a hint.",
  };
  const primary: Move = action === "step" || action === "mistake"
    ? !selected ? "clarify" : action === "step" ? "check" : "mistake"
    : action === "explain" ? "concept" : action;
  const allowed = primary === "concept" || primary === "hint" ? [primary, primary === "hint" ? "concept" : "hint"]
    : selected ? [primary, primary === "check" ? "mistake" : "check", "clarify"] : [primary];
  const body = {
    store: false, max_output_tokens: 512,
    instructions: "Select one teaching move for the requested help. Use check for a sound mathematical step and mistake only for an identifiable error. Choose clarify if there is too little evidence. For hint or explain, choose between a concrete hint and a general concept. Never answer the problem.",
    input: JSON.stringify({ course: review.course, question: card.prompt, action, working: selected?.label }),
    text: { format: { type: "json_schema", name: "teaching_move", strict: true, schema: {
      type: "object", properties: { move: { type: "string", enum: allowed } }, required: ["move"], additionalProperties: false,
    } } },
  };
  return {
    body,
    simulate: () => ({ status: "completed", output: [{ type: "message", role: "assistant",
      content: [{ type: "output_text", text: JSON.stringify({ move: primary }) }] }] }),
    read(response: unknown) {
      const { output: messages } = output.parse(response);
      const replies = messages.filter(m => m.type === "message");
      if (replies.length !== 1) throw new Error("No unique tutor reply");
      const { move } = z.object({ move: z.string() }).strict().parse(JSON.parse(replies[0].content[0].text));
      if (!allowed.includes(move)) throw new Error("Unreviewed move");
      return moves[move as Move]!;
    },
  };
}
