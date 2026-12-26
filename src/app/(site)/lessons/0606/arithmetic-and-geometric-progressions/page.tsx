import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amRecogniseProgressionsDeck} from "@/lib/public-am-recognise-progressions-deck";

export const metadata:Metadata={
  title:amRecogniseProgressionsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare equal differences and equal ratios, recover missing terms and test competing predictions for a sequence.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amRecogniseProgressionsDeck}/>;
}
