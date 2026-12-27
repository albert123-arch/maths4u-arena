import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amMappingFunctionsDeck} from "@/lib/public-am-mapping-functions-deck";

export const metadata:Metadata={
  title:amMappingFunctionsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Connect arrow diagrams, sets and graphs. Test inverses and follow the order of two functions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amMappingFunctionsDeck}/>;
}
