import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {monomials9Deck} from "@/lib/public-s9-simplifying-algebraic-expressions-deck";

export const metadata:Metadata={
  title:monomials9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Apply index laws to signed products and quotients, compare powered lengths and simplify four area formulae.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={monomials9Deck}/>;
}
