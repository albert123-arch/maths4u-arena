import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amVectorLinesDeck} from "@/lib/public-am-vector-lines-deck";

export const metadata:Metadata={
  title:amVectorLinesDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Compare directions and justify collinearity. Move two markers independently and test crossings on lines, rays and segments.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amVectorLinesDeck}/>;
}
