import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDataModelsDeck} from "@/lib/public-am-data-models-deck";

export const metadata:Metadata={
  title:amDataModelsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Transform readings, fit a straight line, check another observation and predict an input or output using the original model.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDataModelsDeck}/>;
}
