import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amExpEquationsDeck} from "@/lib/public-am-exp-equations-deck";

export const metadata:Metadata={
  title:amExpEquationsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Solve exponential equations using shared bases and logarithms. Compare two rates of growth and test which quadratic roots can represent powers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amExpEquationsDeck}/>;
}
