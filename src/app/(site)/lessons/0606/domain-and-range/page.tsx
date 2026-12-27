import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amFunctionRangesDeck} from "@/lib/public-am-function-ranges-deck";

export const metadata:Metadata={
  title:amFunctionRangesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Find every allowed input and output. Explore endpoints, square roots, reciprocal gaps and turning points.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amFunctionRangesDeck}/>;
}
