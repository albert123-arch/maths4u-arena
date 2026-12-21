import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sequencesDeck} from "@/lib/public-sequences-deck";

export const metadata:Metadata={
  title:sequencesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore number patterns, growing figures, nth terms, differences and subscript notation with interactive sequence models and worked solutions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sequencesDeck}/>;
}
