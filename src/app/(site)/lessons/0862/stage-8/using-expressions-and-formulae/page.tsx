import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {applyFormulaeDeck} from "@/lib/public-s8-using-expressions-and-formulae-deck";

export const metadata:Metadata={
  title:applyFormulaeDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Substitute signed numbers, work backwards from known outputs and rotate a triangular prism to compare volumes.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={applyFormulaeDeck}/>;
}
