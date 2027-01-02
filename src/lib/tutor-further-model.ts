import type { Card } from "./public-lesson";

export type FurtherSource =
  | { kind: "lesson" | "practice"; id: string }
  | { kind: "bank"; id: string; version: string }
  | { kind: "reader"; id: string; version: string; uid: string };

export type FurtherTicket = {
  ticket: string;
  mode: "openai" | "simulation";
  practice?: { cards: readonly Card[]; hour: number[] };
};

export type FurtherAction = "hint" | "concept" | "check" | "example";
