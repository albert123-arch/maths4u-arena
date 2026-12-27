import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSuppliedIntegralsDeck} from "@/lib/public-am-supplied-integrals-deck";

export const metadata:Metadata={
  title:amSuppliedIntegralsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Use supplied functions to recognise exact integrals, undo an extra term, test proposed derivatives and check endpoints on continuous intervals.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSuppliedIntegralsDeck}/>;
}
