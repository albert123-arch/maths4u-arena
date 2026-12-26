import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amLogarithmsDeck} from "@/lib/public-am-logarithms-deck";

export const metadata:Metadata={
  title:amLogarithmsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Read a logarithm as a missing power, test the base and argument, and explore how the natural logarithm undoes an exponential.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amLogarithmsDeck}/>;
}
