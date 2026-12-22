import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {formulaDeck} from "@/lib/public-formula-deck";

export const metadata:Metadata={
  title:formulaDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore both formula branches, exact surds and the permitted roots of real problems.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={formulaDeck}/>;
}
