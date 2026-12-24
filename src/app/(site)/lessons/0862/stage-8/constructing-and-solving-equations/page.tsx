import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {formEquationsDeck} from "@/lib/public-s8-constructing-and-solving-equations-deck";

export const metadata:Metadata={
  title:formEquationsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Age, angle and length experiments with equations, brackets, fractions and solutions on both sides of a balance.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={formEquationsDeck}/>;
}
