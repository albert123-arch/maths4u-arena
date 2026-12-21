"use client";

import { createContext, useContext } from "react";
import type { Deck } from "@/lib/public-lesson";

export const DeckContext=createContext<Deck|null>(null);
export function useDeck(){
  const deck=useContext(DeckContext);
  if(!deck)throw new Error("A public lesson must have its own deck.");
  return deck;
}
