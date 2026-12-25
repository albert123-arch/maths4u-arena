import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {expandAreas9Deck} from "@/lib/public-s9-expanding-the-product-of-two-algebraic-expressions-deck";

export const metadata:Metadata={
  title:expandAreas9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Build products with four regions and a signed grid, then write and verify five area formulae.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={expandAreas9Deck}/>;
}
