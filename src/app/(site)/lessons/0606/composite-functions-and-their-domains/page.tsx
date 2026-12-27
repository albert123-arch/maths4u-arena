import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amCompositeFunctionsDeck} from "@/lib/public-am-composite-functions-deck";

export const metadata:Metadata={
  title:amCompositeFunctionsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare the order of composition, preserve restrictions through simplification and investigate when two functions commute.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amCompositeFunctionsDeck}/>;
}
