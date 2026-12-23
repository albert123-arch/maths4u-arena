import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {usingFormulaeDeck} from "@/lib/public-using-and-rearranging-formulae-deck";

export const metadata:Metadata={
  title:usingFormulaeDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Rearrange formulae using exact expressions, test principal square roots and restrictions, rotate five solid models and recover lengths from measurements.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={usingFormulaeDeck}/>;
}
